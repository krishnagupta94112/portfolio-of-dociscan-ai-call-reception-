import {
  CallStatus,
  DEMO_MAX_SECONDS,
  DemoBooking,
  TranscriptEntry,
  computeRmsLevel,
  downsampleFloat32ToInt16Pcm,
  getDemoWsUrl,
  parseDemoWsMessage,
  pcm16ToFloat32,
} from './demoProtocol';

export interface LiveDemoCallbacks {
  onStatusChange: (status: CallStatus) => void;
  onTranscript: (entry: TranscriptEntry) => void;
  onBookingConfirmed: (booking: DemoBooking) => void;
  onVisitorLevel: (level: number) => void;
  onAgentLevel: (level: number) => void;
  onElapsedChange: (seconds: number) => void;
  onErrorMessage: (message: string | null) => void;
}

export class DociscanLiveDemoClient {
  private ws: WebSocket | null = null;
  private audioCtx: AudioContext | null = null;
  private micStream: MediaStream | null = null;
  private processorNode: ScriptProcessorNode | null = null;
  private sourceNode: MediaStreamAudioSourceNode | null = null;
  private nextPlaybackTime = 0;
  private timerInterval: number | null = null;
  private connectTimeout: number | null = null;
  private startedAt = 0;
  private closed = false;
  private callbacks: LiveDemoCallbacks;

  constructor(callbacks: LiveDemoCallbacks) {
    this.callbacks = callbacks;
  }

  public async start(wsUrlOverride?: string): Promise<void> {
    this.closed = false;
    this.callbacks.onErrorMessage(null);
    this.callbacks.onStatusChange('connecting');

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      this.callbacks.onStatusChange('error');
      this.callbacks.onErrorMessage(
        'Browser microphone API is unavailable in this window. Please use Chrome, Safari, or Edge over HTTPS.',
      );
      return;
    }

    try {
      this.micStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
    } catch (err) {
      const name = err instanceof DOMException ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        this.callbacks.onStatusChange('mic_blocked');
      } else {
        this.callbacks.onStatusChange('mic_blocked');
      }
      return;
    }

    if (this.closed) {
      this.cleanupMedia();
      return;
    }

    const wsUrl = getDemoWsUrl(wsUrlOverride);
    try {
      this.ws = new WebSocket(wsUrl);
      this.ws.binaryType = 'arraybuffer';
    } catch {
      this.cleanupMedia();
      this.callbacks.onStatusChange('error');
      this.callbacks.onErrorMessage(
        'Demo line is busy right now — please call 94104 60640 to hear the agent on a real call.',
      );
      return;
    }

    let opened = false;
    this.connectTimeout = window.setTimeout(() => {
      if (!opened && !this.closed) {
        this.stop('error');
        this.callbacks.onErrorMessage(
          'Demo line is busy right now — please call 94104 60640 to hear the agent on a real call.',
        );
      }
    }, 8000);

    this.ws.onopen = () => {
      opened = true;
      if (this.connectTimeout !== null) {
        window.clearTimeout(this.connectTimeout);
        this.connectTimeout = null;
      }
      if (this.closed) return;

      this.ws?.send(
        JSON.stringify({
          type: 'start_demo',
          mode: 'demo',
          hospitalName: 'Dociscan Demo Hospital',
          sampleRate: 16000,
          encoding: 'pcm_s16le',
        }),
      );

      this.startAudioCapture();
      this.startCallTimer();
      this.callbacks.onStatusChange('listening');
    };

    this.ws.onmessage = (event) => {
      if (this.closed) return;
      const parsed = parseDemoWsMessage(event.data as string | ArrayBuffer);

      switch (parsed.kind) {
        case 'audio_pcm16': {
          this.playPcm16(parsed.pcm, parsed.sampleRate);
          break;
        }
        case 'transcript': {
          this.callbacks.onTranscript({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            speaker: parsed.speaker,
            text: parsed.text,
            timestamp: new Date().toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            }),
          });
          break;
        }
        case 'state': {
          this.callbacks.onStatusChange(parsed.state);
          if (parsed.state === 'ended') {
            this.stop('ended');
          }
          break;
        }
        case 'booking_confirmed': {
          this.callbacks.onBookingConfirmed(parsed.booking);
          break;
        }
        case 'busy': {
          this.callbacks.onErrorMessage(parsed.message);
          this.stop('busy');
          break;
        }
        case 'call_ended': {
          this.stop('ended');
          break;
        }
        case 'error': {
          this.callbacks.onErrorMessage(parsed.message);
          this.stop('error');
          break;
        }
        default:
          break;
      }
    };

    this.ws.onerror = () => {
      if (this.closed) return;
      this.callbacks.onErrorMessage(
        'Demo line is busy right now — please call 94104 60640 to hear the agent on a real call.',
      );
      this.stop('error');
    };

    this.ws.onclose = (ev) => {
      if (this.closed) return;
      if (!opened || (ev.code !== 1000 && ev.code !== 1001)) {
        this.callbacks.onErrorMessage(
          'Demo line is busy right now — please call 94104 60640 to hear the agent on a real call.',
        );
        this.stop('error');
      } else {
        this.stop('ended');
      }
    };
  }

  private startAudioCapture(): void {
    if (!this.micStream) return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.audioCtx = new AudioCtx();
    void this.audioCtx.resume();
    this.nextPlaybackTime = this.audioCtx.currentTime;

    this.sourceNode = this.audioCtx.createMediaStreamSource(this.micStream);
    this.processorNode = this.audioCtx.createScriptProcessor(2048, 1, 1);

    this.processorNode.onaudioprocess = (e) => {
      if (this.closed || !this.audioCtx) return;
      const input = e.inputBuffer.getChannelData(0);
      const level = computeRmsLevel(input);
      this.callbacks.onVisitorLevel(level);

      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        const pcm16 = downsampleFloat32ToInt16Pcm(input, this.audioCtx.sampleRate, 16000);
        this.ws.send(pcm16.buffer as ArrayBuffer);
      }
    };

    // Route through zero-gain node so ScriptProcessor fires without mic feedback
    const silentGain = this.audioCtx.createGain();
    silentGain.gain.value = 0;
    this.sourceNode.connect(this.processorNode);
    this.processorNode.connect(silentGain);
    silentGain.connect(this.audioCtx.destination);
  }

  private playPcm16(pcm: Int16Array, sampleRate: number): void {
    if (!this.audioCtx || pcm.length === 0) return;

    const floatSamples = pcm16ToFloat32(pcm);
    const level = computeRmsLevel(floatSamples);
    this.callbacks.onAgentLevel(level);
    this.callbacks.onStatusChange('agent_speaking');

    const buffer = this.audioCtx.createBuffer(1, floatSamples.length, sampleRate);
    buffer.getChannelData(0).set(floatSamples);

    const src = this.audioCtx.createBufferSource();
    src.buffer = buffer;
    src.connect(this.audioCtx.destination);

    const now = this.audioCtx.currentTime;
    const startAt = Math.max(now + 0.02, this.nextPlaybackTime);
    src.start(startAt);
    this.nextPlaybackTime = startAt + buffer.duration;

    src.onended = () => {
      if (this.audioCtx && this.audioCtx.currentTime >= this.nextPlaybackTime - 0.05) {
        this.callbacks.onAgentLevel(0);
        if (!this.closed) {
          this.callbacks.onStatusChange('listening');
        }
      }
    };
  }

  private startCallTimer(): void {
    this.startedAt = Date.now();
    this.callbacks.onElapsedChange(0);

    this.timerInterval = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - this.startedAt) / 1000);
      this.callbacks.onElapsedChange(elapsed);
      if (elapsed >= DEMO_MAX_SECONDS) {
        this.callbacks.onTranscript({
          id: `auto-end-${Date.now()}`,
          speaker: 'agent',
          text: 'धन्यवाद! आपके डेमो कॉल का 3 मिनट का समय पूरा हो गया है। अधिक जानकारी के लिए 94104 60640 पर कॉल करें।',
          timestamp: new Date().toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }),
        });
        this.stop('ended');
      }
    }, 500);
  }

  public stop(finalStatus: CallStatus = 'ended'): void {
    if (this.closed) return;
    this.closed = true;

    if (this.connectTimeout !== null) {
      window.clearTimeout(this.connectTimeout);
      this.connectTimeout = null;
    }
    if (this.timerInterval !== null) {
      window.clearInterval(this.timerInterval);
      this.timerInterval = null;
    }

    if (this.ws) {
      try {
        if (this.ws.readyState === WebSocket.OPEN) {
          this.ws.send(JSON.stringify({ type: 'end_demo' }));
          this.ws.close(1000, 'Call ended by visitor');
        } else if (this.ws.readyState === WebSocket.CONNECTING) {
          this.ws.close();
        }
      } catch {
        // Ignore close race
      }
      this.ws = null;
    }

    this.cleanupMedia();
    this.callbacks.onVisitorLevel(0);
    this.callbacks.onAgentLevel(0);
    this.callbacks.onStatusChange(finalStatus);
  }

  private cleanupMedia(): void {
    if (this.processorNode) {
      this.processorNode.disconnect();
      this.processorNode.onaudioprocess = null;
      this.processorNode = null;
    }
    if (this.sourceNode) {
      this.sourceNode.disconnect();
      this.sourceNode = null;
    }
    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => t.stop());
      this.micStream = null;
    }
    if (this.audioCtx) {
      void this.audioCtx.close().catch(() => undefined);
      this.audioCtx = null;
    }
  }
}

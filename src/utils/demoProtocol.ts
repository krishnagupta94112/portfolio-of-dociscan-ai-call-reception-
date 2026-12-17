export type CallStatus =
  | 'idle'
  | 'connecting'
  | 'agent_speaking'
  | 'listening'
  | 'ended'
  | 'mic_blocked'
  | 'busy'
  | 'error';

export interface TranscriptEntry {
  id: string;
  speaker: 'agent' | 'visitor' | 'system';
  text: string;
  timestamp: string;
}

export interface DemoBooking {
  appointmentId: string;
  patientName: string;
  age?: string | number;
  phone?: string;
  problem?: string;
  doctor: string;
  date: string;
  time: string;
  hospitalName?: string;
}

export interface LiveCallDetails {
  intent?: string;
  name?: string;
  age?: string | number;
  phone?: string;
  service?: string;
  doctor_name?: string;
  date?: string;
  time?: string;
  matchedBookingId?: string;
  appointmentId?: string;
  confirmed?: boolean;
}

export const DEMO_MAX_SECONDS = 180;
export const DEMO_WARNING_SECONDS = 30;
export const DEFAULT_DEMO_WS_URL = 'wss://voice.dociscan.in/ws/demo';

export function getDemoWsUrl(envUrl?: string): string {
  const trimmed = envUrl?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : DEFAULT_DEMO_WS_URL;
}

export function formatCallTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getRemainingDemoSeconds(elapsedSeconds: number): number {
  return Math.max(0, DEMO_MAX_SECONDS - Math.max(0, Math.floor(elapsedSeconds)));
}

export function isCountdownWarningActive(elapsedSeconds: number): boolean {
  const remaining = getRemainingDemoSeconds(elapsedSeconds);
  return remaining > 0 && remaining <= DEMO_WARNING_SECONDS;
}

export function formatInr(amount: number): string {
  return `₹${new Intl.NumberFormat('en-IN').format(amount)}`;
}

/**
 * Downsamples Float32 PCM audio from the browser AudioContext sampleRate
 * to 16 kHz Int16 PCM suitable for real-time voice WebSocket streaming.
 */
export function downsampleFloat32ToInt16Pcm(
  input: Float32Array,
  inputSampleRate: number,
  targetSampleRate = 16000,
): Int16Array {
  if (input.length === 0) {
    return new Int16Array(0);
  }

  if (inputSampleRate <= 0 || targetSampleRate <= 0) {
    throw new Error('Sample rates must be positive numbers.');
  }

  if (inputSampleRate === targetSampleRate) {
    const out = new Int16Array(input.length);
    for (let i = 0; i < input.length; i++) {
      const clamped = Math.max(-1, Math.min(1, input[i]));
      out[i] = clamped < 0 ? Math.round(clamped * 32768) : Math.round(clamped * 32767);
    }
    return out;
  }

  const ratio = inputSampleRate / targetSampleRate;
  const outputLength = Math.max(1, Math.floor(input.length / ratio));
  const out = new Int16Array(outputLength);

  for (let i = 0; i < outputLength; i++) {
    const srcIndex = i * ratio;
    const low = Math.floor(srcIndex);
    const high = Math.min(input.length - 1, low + 1);
    const frac = srcIndex - low;
    const sample = input[low] * (1 - frac) + input[high] * frac;
    const clamped = Math.max(-1, Math.min(1, sample));
    out[i] = clamped < 0 ? Math.round(clamped * 32768) : Math.round(clamped * 32767);
  }

  return out;
}

export function int16ArrayToBase64(pcm: Int16Array): string {
  if (pcm.length === 0) return '';
  const bytes = new Uint8Array(pcm.buffer, pcm.byteOffset, pcm.byteLength);
  if (typeof btoa === 'function') {
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }
  return Buffer.from(bytes).toString('base64');
}

export function pcm16ToFloat32(pcm: Int16Array): Float32Array {
  const out = new Float32Array(pcm.length);
  for (let i = 0; i < pcm.length; i++) {
    out[i] = pcm[i] < 0 ? pcm[i] / 32768 : pcm[i] / 32767;
  }
  return out;
}

export function computeRmsLevel(samples: Float32Array): number {
  if (samples.length === 0) return 0;
  let sumSq = 0;
  for (let i = 0; i < samples.length; i++) {
    sumSq += samples[i] * samples[i];
  }
  const rms = Math.sqrt(sumSq / samples.length);
  return Math.min(1, rms * 3.2);
}

export function base64ToInt16Array(base64: string): Int16Array {
  const clean = base64.trim();
  if (!clean) return new Int16Array(0);
  const binary =
    typeof atob === 'function'
      ? atob(clean)
      : Buffer.from(clean, 'base64').toString('binary');
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Int16Array(bytes.buffer, bytes.byteOffset, Math.floor(bytes.byteLength / 2));
}

function normalizeSpeaker(rawSpeaker: unknown): 'agent' | 'visitor' | 'system' {
  const val = String(rawSpeaker ?? '').toLowerCase();
  if (val === 'visitor' || val === 'user' || val === 'caller' || val === 'patient') {
    return 'visitor';
  }
  if (val === 'system') {
    return 'system';
  }
  return 'agent';
}

export type ParsedWsEvent =
  | { kind: 'ready'; sessionId?: string; hospitalName?: string; model?: string }
  | { kind: 'audio_pcm16'; pcm: Int16Array; sampleRate: number }
  | {
      kind: 'transcript';
      id?: string;
      speaker: 'agent' | 'visitor' | 'system';
      text: string;
      timestamp?: string;
      isFinal: boolean;
    }
  | { kind: 'transcript_remove'; id: string }
  | { kind: 'details'; details: LiveCallDetails }
  | { kind: 'interrupted' }
  | { kind: 'agent_turn_complete' }
  | { kind: 'booking_updated' }
  | { kind: 'state'; state: 'agent_speaking' | 'listening' | 'connecting' | 'ended' }
  | { kind: 'booking_confirmed'; booking: DemoBooking }
  | { kind: 'busy'; message: string }
  | { kind: 'call_ended'; reason?: string; message?: string }
  | { kind: 'error'; message: string }
  | { kind: 'unknown' };

export function parseDemoWsMessage(raw: string | ArrayBuffer): ParsedWsEvent {
  if (raw instanceof ArrayBuffer) {
    if (raw.byteLength < 2) return { kind: 'unknown' };
    const evenBytes = raw.byteLength - (raw.byteLength % 2);
    return {
      kind: 'audio_pcm16',
      pcm: new Int16Array(raw.slice(0, evenBytes)),
      sampleRate: 24000,
    };
  }

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return { kind: 'unknown' };
  }

  const msgType = String(data.type ?? data.event ?? '').toLowerCase();

  if (msgType === 'ready') {
    return {
      kind: 'ready',
      sessionId: typeof data.sessionId === 'string' ? data.sessionId : undefined,
      hospitalName: typeof data.hospitalName === 'string' ? data.hospitalName : undefined,
      model: typeof data.model === 'string' ? data.model : undefined,
    };
  }

  if (msgType === 'busy' || data.busy === true || data.code === 'DEMO_BUSY') {
    return {
      kind: 'busy',
      message:
        typeof data.message === 'string' && data.message.trim()
          ? data.message
          : 'Another visitor is on a demo call. Please try again in a minute.',
    };
  }

  if (msgType === 'error') {
    return {
      kind: 'error',
      message:
        typeof data.message === 'string' && data.message.trim()
          ? data.message
          : 'Demo line is busy right now — please call 94104 60640 to hear the agent on a real call.',
    };
  }

  if (msgType === 'audio' || msgType === 'audio_delta' || msgType === 'agent_audio') {
    const encoded =
      typeof data.data === 'string'
        ? data.data
        : typeof data.audio === 'string'
          ? data.audio
          : '';
    if (!encoded) return { kind: 'unknown' };
    const sampleRate =
      typeof data.sampleRate === 'number' && data.sampleRate > 0 ? data.sampleRate : 24000;
    return {
      kind: 'audio_pcm16',
      pcm: base64ToInt16Array(encoded),
      sampleRate,
    };
  }

  if (msgType === 'interrupted') {
    return { kind: 'interrupted' };
  }

  if (msgType === 'agent_turn_complete') {
    return { kind: 'agent_turn_complete' };
  }

  if (msgType === 'booking_updated') {
    return { kind: 'booking_updated' };
  }

  if (msgType === 'transcript_remove') {
    const id = typeof data.id === 'string' ? data.id : '';
    return id ? { kind: 'transcript_remove', id } : { kind: 'unknown' };
  }

  if (
    msgType === 'transcript' ||
    msgType === 'agent_transcript' ||
    msgType === 'user_transcript' ||
    msgType === 'visitor_transcript'
  ) {
    // Support both flat { text, speaker } and voice.dociscan.in { entry: { id, speaker, text, timestamp } }
    const entry =
      data.entry && typeof data.entry === 'object'
        ? (data.entry as Record<string, unknown>)
        : data;
    const text = typeof entry.text === 'string' ? entry.text.trim() : '';
    if (!text) return { kind: 'unknown' };

    const speaker =
      msgType === 'user_transcript' || msgType === 'visitor_transcript'
        ? 'visitor'
        : normalizeSpeaker(entry.speaker ?? entry.role ?? data.speaker ?? data.role);

    return {
      kind: 'transcript',
      id: typeof entry.id === 'string' ? entry.id : undefined,
      speaker,
      text,
      timestamp: typeof entry.timestamp === 'string' ? entry.timestamp : undefined,
      isFinal: entry.final !== false && entry.isFinal !== false,
    };
  }

  if (msgType === 'details' && data.details && typeof data.details === 'object') {
    const d = data.details as Record<string, unknown>;
    return {
      kind: 'details',
      details: {
        intent: typeof d.intent === 'string' ? d.intent : undefined,
        name: typeof d.name === 'string' ? d.name : undefined,
        age: typeof d.age === 'string' || typeof d.age === 'number' ? d.age : undefined,
        phone: typeof d.phone === 'string' ? d.phone : undefined,
        service: typeof d.service === 'string' ? d.service : undefined,
        doctor_name: typeof d.doctor_name === 'string' ? d.doctor_name : undefined,
        date: typeof d.date === 'string' ? d.date : undefined,
        time: typeof d.time === 'string' ? d.time : undefined,
        matchedBookingId:
          typeof d.matchedBookingId === 'string' ? d.matchedBookingId : undefined,
        appointmentId: typeof d.appointmentId === 'string' ? d.appointmentId : undefined,
        confirmed: Boolean(d.confirmed),
      },
    };
  }

  if (msgType === 'state' || msgType === 'status') {
    const rawState = String(data.state ?? data.status ?? '').toLowerCase();
    if (
      rawState === 'agent_speaking' ||
      rawState === 'speaking' ||
      rawState === 'assistant_speaking'
    ) {
      return { kind: 'state', state: 'agent_speaking' };
    }
    if (rawState === 'listening' || rawState === 'user_turn' || rawState === 'ready') {
      return { kind: 'state', state: 'listening' };
    }
    if (rawState === 'connecting') {
      return { kind: 'state', state: 'connecting' };
    }
    if (rawState === 'ended' || rawState === 'call_ended') {
      return { kind: 'state', state: 'ended' };
    }
  }

  if (
    msgType === 'booking_confirmed' ||
    msgType === 'booking' ||
    msgType === 'appointment_booked'
  ) {
    const payload =
      (data.booking as Record<string, unknown> | undefined) ??
      (data.appointment as Record<string, unknown> | undefined) ??
      data;
    const appointmentId = String(
      payload.appointmentId ?? payload.appointment_id ?? payload.id ?? '',
    ).trim();
    const patientName = String(
      payload.patientName ?? payload.patient_name ?? payload.name ?? '',
    ).trim();
    const doctor = String(payload.doctor ?? payload.doctorName ?? payload.doctor_name ?? '').trim();
    const date = String(payload.date ?? payload.appointmentDate ?? '').trim();
    const time = String(payload.time ?? payload.appointmentTime ?? '').trim();

    if (appointmentId && patientName && doctor) {
      return {
        kind: 'booking_confirmed',
        booking: {
          appointmentId,
          patientName,
          age:
            typeof payload.age === 'string' || typeof payload.age === 'number'
              ? payload.age
              : undefined,
          phone: typeof payload.phone === 'string' ? payload.phone : undefined,
          problem: typeof payload.problem === 'string' ? payload.problem : undefined,
          doctor,
          date: date || 'Today',
          time: time || 'Confirmed slot',
          hospitalName:
            typeof payload.hospitalName === 'string'
              ? payload.hospitalName
              : 'Dociscan Demo Hospital',
        },
      };
    }
  }

  if (
    msgType === 'auto_hangup' ||
    msgType === 'call_ended' ||
    msgType === 'ended' ||
    msgType === 'hangup' ||
    msgType === 'closed'
  ) {
    return {
      kind: 'call_ended',
      reason: typeof data.reason === 'string' ? data.reason : undefined,
      message: typeof data.message === 'string' ? data.message : undefined,
    };
  }

  return { kind: 'unknown' };
}

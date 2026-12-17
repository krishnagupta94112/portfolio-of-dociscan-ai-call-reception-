import {
  AlertCircle,
  CheckCircle2,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Radio,
  Volume2,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { DEMO_HOSPITAL_DOCTORS } from '../data/dociscanContent';
import {
  CallStatus,
  DEMO_MAX_SECONDS,
  DemoBooking,
  TranscriptEntry,
  formatCallTimer,
  getRemainingDemoSeconds,
  isCountdownWarningActive,
} from '../utils/demoProtocol';
import { VoiceOrbCanvas } from './VoiceOrbCanvas';

interface LiveDemoSectionProps {
  callStatus: CallStatus;
  elapsedSeconds: number;
  visitorLevel: number;
  agentLevel: number;
  transcript: TranscriptEntry[];
  confirmedBooking: DemoBooking | null;
  errorMessage: string | null;
  wsUrl: string;
  onStartCall: () => void;
  onEndCall: () => void;
}

function getStatusDisplay(status: CallStatus) {
  switch (status) {
    case 'connecting':
      return { label: 'Connecting to Dociscan AI…', icon: Radio };
    case 'agent_speaking':
      return { label: 'Agent speaking', icon: Volume2 };
    case 'listening':
      return { label: 'Listening — speak in Hindi or English', icon: Mic };
    case 'ended':
      return { label: 'Call ended', icon: PhoneOff };
    case 'mic_blocked':
      return { label: 'Microphone blocked', icon: MicOff };
    case 'busy':
      return { label: 'Demo line busy', icon: AlertCircle };
    case 'error':
      return { label: 'Demo line unavailable', icon: AlertCircle };
    default:
      return { label: 'Ready for live voice call', icon: Mic };
  }
}

export function LiveDemoSection({
  callStatus,
  elapsedSeconds,
  visitorLevel,
  agentLevel,
  transcript,
  confirmedBooking,
  errorMessage,
  wsUrl,
  onStartCall,
  onEndCall,
}: LiveDemoSectionProps) {
  const transcriptContainerRef = useRef<HTMLDivElement | null>(null);
  const isCallActive =
    callStatus === 'connecting' || callStatus === 'agent_speaking' || callStatus === 'listening';
  const remainingSeconds = getRemainingDemoSeconds(elapsedSeconds);
  const showWarning = isCallActive && isCountdownWarningActive(elapsedSeconds);
  const statusInfo = getStatusDisplay(callStatus);
  const StatusIcon = statusInfo.icon;

  useEffect(() => {
    if (transcript.length === 0) return;
    const container = transcriptContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [transcript]);

  return (
    <section
      id="demo"
      data-testid="live-demo-section"
      data-call-status={callStatus}
      className="scroll-mt-16 border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
            Live Interactive Voice Demo
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Talk to the real Dociscan receptionist in your browser
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
            Speak in Hindi or switch to Indian English anytime. Watch the 3D orb react to both
            voices, follow the live transcript, and complete a real demo booking with{' '}
            <span className="font-medium text-white">Dociscan Demo Hospital</span>.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left column: 3D Voice Orb + Controls + Seeded Demo Doctors */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#09090b] p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5 text-sm font-medium text-white">
                  <StatusIcon className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                  <span>{statusInfo.label}</span>
                </div>
                <div
                  data-testid="call-timer"
                  className="font-mono text-sm font-semibold text-neutral-200 tabular-nums"
                >
                  {formatCallTimer(elapsedSeconds)} / {formatCallTimer(DEMO_MAX_SECONDS)}
                </div>
              </div>

              {showWarning && (
                <div
                  role="status"
                  className="mt-3 rounded-lg border border-white/25 bg-white/[0.08] px-3.5 py-2 text-xs font-medium text-white"
                >
                  Gentle reminder: demo call closes automatically in{' '}
                  <span className="font-mono font-semibold tabular-nums">
                    {formatCallTimer(remainingSeconds)}
                  </span>
                  .
                </div>
              )}

              {/* Dedicated 3D WebGL stage with zero backdrop-blur overlays */}
              <div className="relative my-4 h-[250px] w-full sm:h-[290px]">
                <VoiceOrbCanvas
                  visitorLevel={visitorLevel}
                  agentLevel={agentLevel}
                  callStatus={callStatus}
                  size="demo"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {!isCallActive ? (
                  <button
                    type="button"
                    onClick={onStartCall}
                    className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                  >
                    <Mic className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {callStatus === 'ended' || callStatus === 'error'
                        ? 'Start New Demo Call'
                        : 'Start Live Demo Call'}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onEndCall}
                    className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                  >
                    <PhoneOff className="h-4 w-4" aria-hidden="true" />
                    <span>End Call</span>
                  </button>
                )}
              </div>
            </div>

            {/* Seeded Demo Hospital Doctor Directory */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-xs font-semibold tracking-wider text-neutral-300 uppercase">
                  Dociscan Demo Hospital · Doctors
                </h3>
                <span className="text-xs text-neutral-500">3-min max · 1 active call</span>
              </div>
              <ul className="mt-3 space-y-2.5">
                {DEMO_HOSPITAL_DOCTORS.map((doc) => (
                  <li
                    key={doc.id}
                    className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-white">{doc.name}</span>
                      <span className="text-xs text-neutral-400">{doc.specialty}</span>
                    </div>
                    <p className="mt-1 text-xs text-neutral-400">
                      {doc.timings} · Keywords: {doc.hindiKeywords}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: Live Transcript + Fallback States + Booking Confirmed Card */}
          <div className="glass-surface flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-1 flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-base font-semibold text-white">Live Call Transcript</h3>
                  <p className="mt-0.5 text-xs text-neutral-400">
                    Connected endpoint:{' '}
                    <span className="font-mono text-neutral-300">{wsUrl}</span>
                  </p>
                </div>
                <span className="text-xs text-neutral-400">
                  Hindi default · Auto-switches to English
                </span>
              </div>

              {/* Error / Mic-Blocked / Busy Friendly Fallback Banners */}
              {callStatus === 'mic_blocked' && (
                <div
                  role="alert"
                  data-testid="mic-blocked-banner"
                  className="mt-4 rounded-xl border border-white/25 bg-white/[0.07] p-4"
                >
                  <div className="flex items-start gap-3">
                    <MicOff className="mt-0.5 h-5 w-5 shrink-0 text-white" aria-hidden="true" />
                    <div className="space-y-1.5 text-sm">
                      <p className="font-semibold text-white">
                        माइक्रोफ़ोन की अनुमति बंद है (Microphone permission blocked)
                      </p>
                      <p className="text-neutral-200">
                        कृपया ब्राउज़र के एड्रेस बार में लॉक या माइक आइकन पर क्लिक करके{' '}
                        <span className="font-semibold text-white">Microphone Allow</span> करें,
                        फिर दोबारा &ldquo;Start Live Demo Call&rdquo; दबाएँ।
                      </p>
                      <p className="text-xs text-neutral-300">
                        Click the lock or microphone icon in your browser&apos;s address bar, allow
                        Microphone access, and press Start Live Demo Call again.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {(callStatus === 'busy' || callStatus === 'error') && (
                <div
                  role="alert"
                  data-testid="demo-fallback-banner"
                  className="mt-4 rounded-xl border border-white/25 bg-white/[0.07] p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-white"
                        aria-hidden="true"
                      />
                      <p className="text-sm leading-relaxed text-neutral-100">
                        {callStatus === 'busy'
                          ? 'Another visitor is on a demo call. Please try again in a minute.'
                          : errorMessage ||
                            'Demo line is busy right now — please call 94104 60640 to hear the agent on a real call.'}
                      </p>
                    </div>
                    <a
                      href="tel:+919410460640"
                      className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-neutral-200"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="font-mono tabular-nums">94104 60640</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Transcript Feed */}
              <div
                ref={transcriptContainerRef}
                aria-live="polite"
                aria-label="Live call transcript"
                className="mt-4 flex-1 min-h-[290px] max-h-[380px] space-y-3 overflow-y-auto rounded-xl border border-white/10 bg-black/40 p-4"
              >
                {transcript.length === 0 ? (
                  <div className="flex h-full flex-col justify-between text-sm text-neutral-400">
                    <div className="space-y-3">
                      <p className="font-medium text-neutral-200">
                        What happens when you press &ldquo;Start Live Demo Call&rdquo;:
                      </p>
                      <ol className="list-decimal space-y-2 pl-4 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                        <li>
                          Your browser requests microphone access and streams 16 kHz PCM audio to
                          Dociscan’s live voice agent.
                        </li>
                        <li>
                          The agent greets you as{' '}
                          <span className="text-neutral-200">Dociscan Demo Hospital</span> and
                          discloses that it is an AI assistant and the call may be recorded.
                        </li>
                        <li>
                          Say something like{' '}
                          <span className="text-neutral-200">
                            &ldquo;Mujhe pet dard ke liye doctor se milna hai&rdquo;
                          </span>{' '}
                          or speak in English to switch languages instantly.
                        </li>
                        <li>
                          Provide your name, age, 10-digit phone number, and preferred time (e.g.,{' '}
                          <span className="text-neutral-200">&ldquo;dopahar ke 12 baje&rdquo;</span>
                          ), then say yes to confirm your booking.
                        </li>
                      </ol>
                    </div>
                    <p className="border-t border-white/10 pt-3 text-xs text-neutral-500">
                      Transcript updates live as you and the agent speak—readable even with audio
                      muted.
                    </p>
                  </div>
                ) : (
                  transcript.map((item) => (
                    <div
                      key={item.id}
                      className={`rounded-xl border px-3.5 py-2.5 text-sm ${
                        item.speaker === 'agent'
                          ? 'border-white/15 bg-white/[0.06] text-white'
                          : 'ml-6 border-white/10 bg-black/50 text-neutral-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-neutral-400">
                        <span className="font-medium text-neutral-300">
                          {item.speaker === 'agent' ? 'Dociscan AI' : 'You (Caller)'}
                        </span>
                        <span className="font-mono tabular-nums">{item.timestamp}</span>
                      </div>
                      <p className="mt-1 leading-relaxed">{item.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Booking Confirmed Glass Card (appears when backend confirms demo booking) */}
            {confirmedBooking ? (
              <div
                data-testid="booking-confirmed-card"
                className="mt-5 rounded-xl border border-white/30 bg-white/[0.08] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <CheckCircle2 className="h-4 w-4 text-white" aria-hidden="true" />
                    <span>Booking Confirmed</span>
                  </div>
                  <span className="font-mono text-sm font-semibold text-white tabular-nums">
                    {confirmedBooking.appointmentId}
                  </span>
                </div>

                <dl className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4 sm:text-sm">
                  <div>
                    <dt className="text-neutral-400">Patient</dt>
                    <dd className="mt-0.5 font-medium text-white">
                      {confirmedBooking.patientName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-neutral-400">Doctor</dt>
                    <dd className="mt-0.5 font-medium text-white">{confirmedBooking.doctor}</dd>
                  </div>
                  <div>
                    <dt className="text-neutral-400">Date</dt>
                    <dd className="mt-0.5 font-medium text-white">{confirmedBooking.date}</dd>
                  </div>
                  <div>
                    <dt className="text-neutral-400">Time</dt>
                    <dd className="mt-0.5 font-medium text-white">{confirmedBooking.time}</dd>
                  </div>
                </dl>

                <p className="mt-3 border-t border-white/15 pt-2.5 text-xs text-neutral-300">
                  Demo booking — saved in the demo database only. This is not a real hospital
                  appointment.
                </p>
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs text-neutral-400">
                When you confirm an appointment during the call, your{' '}
                <span className="text-neutral-200">Booking Confirmed</span> card with a real{' '}
                <span className="font-mono text-neutral-200">YYYYMMDD-DOC-SEQ</span> Appointment ID
                will appear here immediately.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

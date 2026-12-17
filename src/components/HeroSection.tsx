import { motion, useInView } from 'framer-motion';
import { ArrowDownRight, Mic, Phone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MARQUEE_BENEFITS } from '../data/dociscanContent';
import type { CallStatus } from '../utils/demoProtocol';
import { VoiceOrbCanvas } from './VoiceOrbCanvas';

interface HeroSectionProps {
  callStatus: CallStatus;
  visitorLevel: number;
  agentLevel: number;
  onStartDemoCall: () => void;
}

interface AnimatedMetricProps {
  target: number;
  suffix?: string;
  label: string;
  detail: string;
}

function AnimatedMetric({ target, suffix = '', label, detail }: AnimatedMetricProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!isInView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(target);
      return;
    }
    const startValue = Math.max(1, Math.floor(target * 0.5));
    let start: number | null = null;
    const duration = 520;
    let rafId = 0;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min(1, (ts - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(startValue + (target - startValue) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    setDisplayValue(startValue);
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <div ref={ref} className="glass-surface rounded-xl px-5 py-4">
      <div className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
        {new Intl.NumberFormat('en-IN').format(displayValue)}
        {suffix}
      </div>
      <div className="mt-1 text-sm font-medium text-neutral-200">{label}</div>
      <div className="mt-0.5 text-xs text-neutral-400">{detail}</div>
    </div>
  );
}

export function HeroSection({
  callStatus,
  visitorLevel,
  agentLevel,
  onStartDemoCall,
}: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-white/10">
      <div className="hero-white-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial proposition */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
              AI Voice Receptionist for Indian Hospitals
            </p>

            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white text-balance sm:text-5xl lg:text-[3.5rem]">
              Har Call. Har Mareez. Bina Miss Kiye.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              Dociscan — the AI receptionist that answers your hospital’s calls and books
              appointments, 24×7.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartDemoCall}
                className="glass-surface-elevated inline-flex items-center gap-3 rounded-xl px-6 py-3.5 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                <Mic className="h-4 w-4 text-white" aria-hidden="true" />
                <span>Start Live Demo Call</span>
                <ArrowDownRight className="h-4 w-4 text-neutral-300" aria-hidden="true" />
              </button>

              <a
                href="tel:+919410460640"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3.5 text-sm font-medium text-neutral-300 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono tabular-nums">94104 60640</span>
              </a>
            </div>

            <p className="mt-6 text-xs font-medium tracking-wide text-neutral-400">
              Hindi + English <span aria-hidden="true">•</span> Books real appointments{' '}
              <span aria-hidden="true">•</span> 3-day free demo
            </p>
          </motion.div>

          {/* Right center-stage 3D Voice Orb (no backdrop-filter overlay on top of canvas) */}
          <div className="relative flex flex-col items-center justify-center lg:col-span-6">
            <div className="relative h-[300px] w-full max-w-[440px] sm:h-[380px] lg:h-[420px]">
              <VoiceOrbCanvas
                visitorLevel={visitorLevel}
                agentLevel={agentLevel}
                callStatus={callStatus}
                size="hero"
              />
            </div>
            <p className="mt-1 text-center text-xs text-neutral-400">
              Move cursor to tilt · Speaks Hindi by default, switches to Indian English on request
            </p>
          </div>
        </div>

        {/* Animated metrics strip */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatedMetric
            target={24}
            suffix="×7"
            label="Calls Answered"
            detail="Morning OPD rush to midnight emergencies"
          />
          <AnimatedMetric
            target={100}
            suffix="%"
            label="Bookings Made Digitally"
            detail="Every confirmed slot saved with Appointment ID"
          />
          <AnimatedMetric
            target={10}
            suffix="-digit"
            label="Phone Readback Gate"
            detail="Confirmed digit-by-digit before saving"
          />
          <AnimatedMetric
            target={1}
            suffix=" day"
            label="Hospital Number Go-Live"
            detail="Your own hospital number via GST KYC"
          />
        </div>
      </div>

      {/* Marquee strip of benefits */}
      <div className="border-t border-white/10 bg-white/[0.02] py-3 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wide text-neutral-400">
          {[...MARQUEE_BENEFITS, ...MARQUEE_BENEFITS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-neutral-600">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

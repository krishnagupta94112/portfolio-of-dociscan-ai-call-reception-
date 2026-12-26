import { ArrowRight, Check, MessageCircle, Phone } from 'lucide-react';
import {
  AGENT_FUNCTIONS,
  FINAL_CTA_WHATSAPP_MESSAGE,
  HOW_IT_WORKS_STEPS,
  SMART_FEATURES,
  buildWhatsAppUrl,
} from '../data/dociscanContent';
import { Navbar } from './Navbar';
import { SiteFooter } from './SiteFooter';

interface FeaturesPageProps {
  onStartDemoClick?: () => void;
}

const CORE_CAPABILITY_GROUPS = [
  {
    title: 'Instant 24×7 Call Pickup',
    detail:
      'Every incoming hospital call is answered immediately—during busy morning OPD hours, in the evening, or late at night—so fewer patient calls go unanswered or hit a busy tone.',
  },
  {
    title: 'Hindi & Simple Indian English',
    detail:
      'Dociscan speaks polite Hindi by default and switches smoothly to simple Indian English whenever the caller speaks English. It understands everyday Hindi symptom phrases such as पेट दर्द, दांत दर्द, बुखार, खांसी, and natural times like "dopahar ke 12 baje".',
  },
  {
    title: 'Verified Step-by-Step Appointment Booking',
    detail:
      'Collects patient name, age, 10-digit mobile number (read back digit-by-digit), health problem, matching doctor, date, and preferred time. It reads out a complete spoken summary and saves the appointment only after the caller says yes.',
  },
  {
    title: 'Unique Appointment IDs',
    detail:
      'Every confirmed booking gets a deterministic unique Appointment ID in YYYYMMDD-DOC-SEQ format (for example, 20261217-01-006), replacing handwritten registers and misheard phone notes.',
  },
  {
    title: 'Full Call Transcripts & Live Admin Panel',
    detail:
      'Every call transcript is saved digitally alongside confirmed appointments, doctor schedules, and call logs in the hospital’s browser-based admin panel.',
  },
  {
    title: 'Reschedule & Cancellation Support',
    detail:
      'Callers can reschedule or cancel existing appointments by phone, with confirmed fields updated immediately without repeating details unnecessarily.',
  },
  {
    title: 'Dedicated Hospital Database',
    detail:
      'Each hospital receives its own separate, isolated database so bookings, call recordings, and transcripts remain strictly separated for that hospital.',
  },
] as const;

export function FeaturesPage({ onStartDemoClick }: FeaturesPageProps) {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      <div className="dociscan-grain pointer-events-none fixed inset-0 z-0 opacity-40" aria-hidden="true" />
      <div className="relative z-10">
        <Navbar currentPath="/features" onStartDemoClick={onStartDemoClick} />

        <main>
          <section className="relative overflow-hidden border-b border-white/10 py-14 sm:py-20">
            <div className="hero-white-glow pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
              <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
                Dociscan Capabilities
              </p>
              <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
                Features of Dociscan AI Voice Receptionist
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300">
                Built for hospitals and clinics in India: 24×7 Hindi and Indian English call
                handling, verified appointment booking, unique Appointment IDs, full transcripts,
                isolated hospital databases, and WhatsApp Smart Feature Add-ons.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="/#demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
                >
                  <span>Try Live Voice Demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl(FINAL_CTA_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.1]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Check Your Price on WhatsApp</span>
                </a>
              </div>
            </div>
          </section>

          <section className="border-b border-white/10 py-14 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Core Reception Capabilities
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-300 sm:text-base">
                Every incoming phone call follows clear, transparent verification rules before an
                appointment is saved.
              </p>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {CORE_CAPABILITY_GROUPS.map((item) => (
                  <article key={item.title} className="glass-surface rounded-2xl p-6">
                    <div className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="border-b border-white/10 py-14 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Eight Front-Desk Responsibilities Automated
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {AGENT_FUNCTIONS.map((fn) => (
                  <article key={fn.index} className="glass-surface rounded-2xl p-5">
                    <div className="font-mono text-xs text-neutral-500">{fn.index}</div>
                    <h3 className="mt-2.5 font-display text-base font-semibold text-white">
                      {fn.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                      {fn.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="border-b border-white/10 py-14 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
                WhatsApp + Voice Intelligence
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Smart Feature Add-ons
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-300 sm:text-base">
                Call ke baad bhi, patient ke saath — WhatsApp par confirmation, reminder aur
                location, aur agent ki apni samajh.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {SMART_FEATURES.map((feature) => (
                  <article key={feature.id} className="glass-surface flex flex-col rounded-2xl p-5">
                    <span
                      className={`inline-flex w-fit items-center rounded-md border px-2 py-0.5 text-[11px] font-medium tracking-wide ${
                        feature.badge === 'WhatsApp'
                          ? 'border-white/25 bg-white/[0.08] text-white'
                          : 'border-white/15 bg-black/50 text-neutral-300'
                      }`}
                    >
                      {feature.badge}
                    </span>
                    <h3 className="mt-3 font-display text-base font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                      {feature.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="border-b border-white/10 py-14 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                How a Booking Call Flows
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {HOW_IT_WORKS_STEPS.map((item) => (
                  <article key={item.step} className="glass-surface rounded-2xl p-5">
                    <div className="font-mono text-xs font-semibold text-neutral-400">
                      {item.step}
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-300">{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="py-14 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="glass-surface-elevated rounded-2xl p-6 sm:p-10">
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Plan Pricing Is Confirmed Directly on WhatsApp
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
                  Har hospital ki zaroorat alag hoti hai — apna plan chunein aur WhatsApp par
                  Dociscan se apni price check karein, 3-day free demo ke saath.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(FINAL_CTA_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-neutral-200"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    href="tel:+919410460640"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/[0.08]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono tabular-nums">94104 60640</span>
                  </a>
                </div>
                <div className="mt-6 flex flex-wrap gap-5 border-t border-white/10 pt-5 text-sm text-neutral-300">
                  <a href="/" className="hover:text-white underline underline-offset-4">
                    Back to Home
                  </a>
                  <a href="/faq" className="hover:text-white underline underline-offset-4">
                    Read FAQ
                  </a>
                  <a href="/about" className="hover:text-white underline underline-offset-4">
                    About Dociscan
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}

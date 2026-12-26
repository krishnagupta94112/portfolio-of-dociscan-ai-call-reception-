import { MessageCircle, Phone } from 'lucide-react';
import {
  FINAL_CTA_WHATSAPP_MESSAGE,
  buildWhatsAppUrl,
} from '../data/dociscanContent';
import { REAL_SOCIAL_PROFILES } from '../utils/seo';
import { Navbar } from './Navbar';
import { SiteFooter } from './SiteFooter';

interface AboutPageProps {
  onStartDemoClick?: () => void;
}

export function AboutPage({ onStartDemoClick }: AboutPageProps) {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      <div className="dociscan-grain pointer-events-none fixed inset-0 z-0 opacity-40" aria-hidden="true" />
      <div className="relative z-10">
        <Navbar currentPath="/about" onStartDemoClick={onStartDemoClick} />

        <main>
          <section className="relative overflow-hidden border-b border-white/10 py-14 sm:py-20">
            <div className="hero-white-glow pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
              <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
                About
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
                About Dociscan
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300">
                Dociscan is an AI voice receptionist built for hospitals and clinics in India. It
                answers incoming calls 24×7 in Hindi and simple Indian English, books patient
                appointments automatically, and keeps every call record organized digitally.
              </p>
            </div>
          </section>

          <section className="border-b border-white/10 py-14 sm:py-20">
            <div className="mx-auto grid max-w-4xl gap-6 px-4 sm:px-6">
              <article className="glass-surface rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-white">What Dociscan Does</h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  When a patient calls your hospital, Dociscan picks up immediately, greets the
                  caller with the hospital’s name, discloses upfront that it is an AI assistant and
                  the call may be recorded, and guides the caller step by step—collecting name, age,
                  10-digit mobile number (confirmed digit-by-digit), health problem, matching doctor,
                  date, and preferred time. Every booking is saved only after the caller confirms
                  the spoken summary, with a unique Appointment ID and full call transcript.
                </p>
              </article>

              <article className="glass-surface rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-white">Who It Is For</h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  Dociscan serves hospitals and clinics across India—from small clinics and
                  multi-department hospitals to large hospitals needing higher daily call coverage
                  or custom doctor schedules and holiday rules. It helps teams reduce missed calls,
                  handle after-hours bookings, and take routine appointment calls off the front
                  desk.
                </p>
              </article>

              <article className="glass-surface rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-white">
                  How the 3-Day Free Demo Works
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  You can test Dociscan live right in your browser on the homepage by speaking in
                  Hindi or Indian English with Dociscan Demo Hospital. To start a 3-day free demo
                  for your own hospital—no card needed—message Dociscan on WhatsApp and our team
                  confirms your plan details directly around your hospital’s call volume and setup.
                </p>
              </article>

              <article className="glass-surface-elevated rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-white">Contact Dociscan</h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  Reach Dociscan directly on phone or WhatsApp at{' '}
                  <span className="font-mono text-white tabular-nums">94104 60640</span>.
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
                <div className="mt-6 flex flex-wrap gap-5 border-t border-white/10 pt-5 text-xs text-neutral-400">
                  <a
                    href={REAL_SOCIAL_PROFILES[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={REAL_SOCIAL_PROFILES[1]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    GitHub
                  </a>
                </div>
              </article>
            </div>
          </section>

          <section className="py-12">
            <div className="mx-auto flex max-w-4xl flex-wrap gap-6 px-4 text-sm text-neutral-300 sm:px-6">
              <a href="/" className="hover:text-white underline underline-offset-4">
                Back to Home
              </a>
              <a href="/features" className="hover:text-white underline underline-offset-4">
                Explore Features
              </a>
              <a href="/faq" className="hover:text-white underline underline-offset-4">
                Read FAQ
              </a>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}

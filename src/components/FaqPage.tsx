import { MessageCircle, Phone } from 'lucide-react';
import {
  FAQ_ITEMS,
  FINAL_CTA_WHATSAPP_MESSAGE,
  buildWhatsAppUrl,
} from '../data/dociscanContent';
import { Navbar } from './Navbar';
import { SiteFooter } from './SiteFooter';

interface FaqPageProps {
  onStartDemoClick?: () => void;
}

export function FaqPage({ onStartDemoClick }: FaqPageProps) {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      <div className="dociscan-grain pointer-events-none fixed inset-0 z-0 opacity-40" aria-hidden="true" />
      <div className="relative z-10">
        <Navbar currentPath="/faq" onStartDemoClick={onStartDemoClick} />

        <main>
          <section className="relative overflow-hidden border-b border-white/10 py-14 sm:py-20">
            <div className="hero-white-glow pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
              <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
                Help &amp; Answers
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
                Frequently Asked Questions
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300">
                Clear answers for hospital directors, clinic owners, and reception teams evaluating
                Dociscan in India.
              </p>
            </div>
          </section>

          <section className="border-b border-white/10 py-14 sm:py-20">
            <div className="mx-auto max-w-4xl px-4 sm:px-6">
              <h2 className="sr-only">Questions and Answers</h2>
              <div className="space-y-4">
                {FAQ_ITEMS.map((item) => (
                  <article key={item.question} className="glass-surface rounded-2xl p-6">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.question}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-300 sm:text-base">
                      {item.answer}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="py-14 sm:py-20">
            <div className="mx-auto max-w-4xl px-4 sm:px-6">
              <div className="glass-surface-elevated rounded-2xl p-6 sm:p-10">
                <h2 className="font-display text-2xl font-bold text-white">
                  Still have a question for your hospital?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Message Dociscan on WhatsApp or call directly to talk about your OPD call flow and
                  3-day free demo.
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
                  <a href="/features" className="hover:text-white underline underline-offset-4">
                    Explore Features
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

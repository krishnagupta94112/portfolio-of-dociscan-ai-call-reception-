import { Check, ChevronDown, MessageCircle, Mic, Phone } from 'lucide-react';
import { useState } from 'react';
import {
  FAQ_ITEMS,
  FINAL_CTA_WHATSAPP_MESSAGE,
  NUMBER_OPTIONS,
  NUMBER_SETUP_REQUIREMENTS,
  PRICING_TIERS,
  buildWhatsAppUrl,
} from '../data/dociscanContent';

interface PricingAndSetupSectionsProps {
  onStartDemoCall: () => void;
}

export function PricingAndSetupSections({ onStartDemoCall }: PricingAndSetupSectionsProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* Section: Pricing */}
      <section id="pricing" className="scroll-mt-16 border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
              Flexible Hospital Plans
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              A plan for every hospital size — check your price on WhatsApp
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              Har hospital ki zaroorat alag hoti hai, isliye price aapke hospital ke hisaab se
              confirm hota hai. Apna plan chunein aur WhatsApp par seedha Dociscan se apni price
              check karein — saath mein 3-day free demo bhi milega.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {PRICING_TIERS.map((tier) => (
              <article
                key={tier.name}
                className={`flex flex-col justify-between rounded-2xl p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-1 ${
                  tier.popular ? 'glass-surface-elevated border-white/35' : 'glass-surface'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-white">{tier.name}</h3>
                    {tier.popular && (
                      <span className="shrink-0 text-xs font-semibold tracking-wide text-white uppercase">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-neutral-200">{tier.subtitle}</p>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <div className="font-display text-2xl font-bold tracking-tight text-white">
                      Check Your Price
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                      {tier.priceSubtext}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm text-neutral-300">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-white"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(tier.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-3.5 py-3 text-center text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    tier.popular
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'border border-white/20 bg-white/[0.04] text-white hover:bg-white/[0.1]'
                  }`}
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{tier.ctaLabel}</span>
                </a>
              </article>
            ))}
          </div>

          <p className="mt-7 text-center text-xs font-medium leading-relaxed text-neutral-400 sm:text-sm">
            3-day free demo, no card needed <span aria-hidden="true">•</span> Annual plan par khaas
            fayda <span aria-hidden="true">•</span> Kisi bhi plan par tap karein aur WhatsApp par
            seedha Dociscan se apni price check karein
          </p>
        </div>
      </section>

      {/* Section: Live Number Setup */}
      <section id="number-setup" className="scroll-mt-16 border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
              Live Number Setup
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              How your hospital gets connected
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              The phone number is taken in the hospital’s own name, on the hospital’s GST. KYC is
              done online by a hospital employee and takes just a few minutes.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Requirements + Timeline */}
            <div className="glass-surface flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  KYC &amp; Documentation Requirements
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300">
                  {NUMBER_SETUP_REQUIREMENTS.map((req, idx) => (
                    <li key={req} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold text-neutral-400">
                        0{idx + 1}
                      </span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h4 className="text-xs font-semibold tracking-wider text-neutral-300 uppercase">
                  Go-Live Timeline
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  KYC approval usually completes within a day. Dociscan connects the approved number
                  to your AI receptionist, and your hospital goes live the very same day.
                </p>
              </div>
            </div>

            {/* Number Options & Costing Table */}
            <div className="glass-surface overflow-hidden rounded-2xl p-6 lg:col-span-7">
              <h3 className="font-display text-lg font-semibold text-white">
                Phone Number Options &amp; Telecom Costing
              </h3>
              <p className="mt-1 text-xs text-neutral-400">
                Choose the telecom carrier that fits your hospital’s call volume and budget.
              </p>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[540px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs font-medium text-neutral-400">
                      <th className="pb-3 pr-4">Provider</th>
                      <th className="pb-3 pr-4">Costing</th>
                      <th className="pb-3 pr-4">Structure</th>
                      <th className="pb-3">Best For</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {NUMBER_OPTIONS.map((opt) => (
                      <tr key={opt.provider}>
                        <td className="py-4 pr-4 font-display font-semibold text-white">
                          {opt.provider}
                        </td>
                        <td className="py-4 pr-4 text-xs leading-relaxed text-neutral-200 tabular-nums">
                          {opt.pricing}
                        </td>
                        <td className="py-4 pr-4 text-xs text-neutral-300">{opt.setup}</td>
                        <td className="py-4 text-xs leading-relaxed text-neutral-400">
                          {opt.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: FAQ */}
      <section id="faq" className="scroll-mt-16 border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Clear answers for hospital directors and reception teams
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="glass-surface rounded-2xl">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white sm:px-6 sm:py-5 sm:text-base cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 px-5 pb-5 pt-3 text-sm leading-relaxed text-neutral-300 sm:px-6">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA + Footer */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="glass-surface-elevated rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Give your hospital a receptionist that never sleeps.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
              Hear Dociscan handle a Hindi or Indian English patient booking live in your browser,
              or call us directly to start your 3-day free hospital trial.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onStartDemoCall}
                className="inline-flex items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                <Mic className="h-4 w-4" aria-hidden="true" />
                <span>Start Live Demo</span>
              </button>

              <a
                href="tel:+919410460640"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>
                  Call Dociscan: <span className="font-mono tabular-nums">94104 60640</span>
                </span>
              </a>

              <a
                href={buildWhatsAppUrl(FINAL_CTA_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-neutral-400 sm:flex-row sm:px-6">
          <div className="font-display font-semibold tracking-[0.14em] text-white">DOCISCAN</div>
          <p className="text-center">
            Dociscan, Bareilly, Uttar Pradesh <span aria-hidden="true">•</span>{' '}
            <a href="tel:+919410460640" className="font-mono text-neutral-200 hover:text-white">
              94104 60640
            </a>{' '}
            <span aria-hidden="true">•</span> © 2026 Dociscan
          </p>
        </div>
      </footer>
    </>
  );
}

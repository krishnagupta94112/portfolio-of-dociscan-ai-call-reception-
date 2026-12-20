import { motion } from 'framer-motion';
import {
  BellRing,
  CalendarOff,
  Clock,
  MapPin,
  MessageCircle,
  ShieldAlert,
  Star,
  Tag,
} from 'lucide-react';
import type { ComponentType } from 'react';
import {
  SMART_FEATURES,
  type SmartFeatureIconName,
} from '../data/dociscanContent';

const SMART_FEATURE_ICONS: Record<
  SmartFeatureIconName,
  ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  confirmation: MessageCircle,
  reminder: BellRing,
  location: MapPin,
  review: Star,
  delay: Clock,
  offer: Tag,
  emergency: ShieldAlert,
  closed: CalendarOff,
};

export function SmartFeaturesSection() {
  return (
    <section
      id="smart-features"
      className="scroll-mt-16 border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
            WhatsApp + Voice Intelligence
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Smart Feature Add-ons
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
            Call ke baad bhi, patient ke saath — WhatsApp par confirmation, reminder aur location,
            aur agent ki apni samajh.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SMART_FEATURES.map((feature, idx) => {
            const Icon = SMART_FEATURE_ICONS[feature.id];
            const isWhatsApp = feature.badge === 'WhatsApp';

            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
                className="glass-surface flex flex-col rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-1 hover:border-white/25"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white">
                    <Icon className="h-4.5 w-4.5" aria-hidden={true} />
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-[11px] font-medium tracking-wide whitespace-nowrap ${
                      isWhatsApp
                        ? 'border-white/25 bg-white/[0.08] text-white'
                        : 'border-white/15 bg-black/50 text-neutral-300'
                    }`}
                  >
                    {feature.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  ADMIN_SAMPLE_APPOINTMENTS,
  ADMIN_SAMPLE_CALL_LOGS,
  AGENT_FUNCTIONS,
  AGENT_PERSONALITY_POINTS,
  AGENT_SAMPLE_LINES,
  DEMO_HOSPITAL_DOCTORS,
  HOW_IT_WORKS_STEPS,
  PROBLEMS_SOLVED,
} from '../data/dociscanContent';
import { SmartFeaturesSection } from './SmartFeaturesSection';

type AdminTab = 'appointments' | 'doctors' | 'logs';

export function LandingSections() {
  const [adminTab, setAdminTab] = useState<AdminTab>('appointments');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredAppointments = ADMIN_SAMPLE_APPOINTMENTS.filter(
    (row) =>
      !normalizedQuery ||
      row.patientName.toLowerCase().includes(normalizedQuery) ||
      row.appointmentId.toLowerCase().includes(normalizedQuery) ||
      row.doctor.toLowerCase().includes(normalizedQuery) ||
      row.problem.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      {/* Section: Problems it solves */}
      <section className="border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
              Why Hospitals Switch to Dociscan
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Every missed phone ring is a patient walking to another clinic
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROBLEMS_SOLVED.map((item, idx) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-surface rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-white/25"
              >
                <span className="font-mono text-xs font-medium text-neutral-500">
                  {item.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section: How it works (horizontal 4-step timeline) */}
      <section id="how-it-works" className="scroll-mt-16 border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
              How It Works
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              From incoming ring to verified Appointment ID in under two minutes
            </h2>
          </div>

          <div className="relative mt-12">
            {/* Horizontal connector line on desktop */}
            <div
              aria-hidden="true"
              className="absolute left-6 right-6 top-6 hidden h-px bg-white/15 lg:block"
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="relative"
                >
                  <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#0a0a0c] font-mono text-sm font-semibold text-white">
                    {step.step}
                  </div>
                  <div className="glass-surface mt-4 rounded-2xl p-5">
                    <h3 className="font-display text-base font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-300">{step.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section: What the AI does (8 Features / Functions) */}
      <section id="features" className="scroll-mt-16 border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
              Built for Hospital Reception
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Eight front-desk responsibilities handled automatically
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AGENT_FUNCTIONS.map((fn, idx) => (
              <motion.article
                key={fn.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
                className="glass-surface rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-1 hover:border-white/25"
              >
                <div className="font-mono text-xs text-neutral-500">{fn.index}</div>
                <h3 className="mt-2.5 font-display text-base font-semibold text-white">
                  {fn.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">{fn.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <SmartFeaturesSection />

      {/* Section: Meet the Agent (Personality + Hindi sample lines) */}
      <section className="border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="glass-surface-elevated rounded-2xl p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
                  Meet the Agent
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance">
                  Warm, patient, and respectful—like your best receptionist
                </h2>
                <ul className="mt-6 space-y-3 text-sm leading-relaxed text-neutral-300">
                  {AGENT_PERSONALITY_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 lg:col-span-7">
                {AGENT_SAMPLE_LINES.map((sample) => (
                  <div
                    key={sample.context}
                    className="rounded-xl border border-white/15 bg-black/50 p-4 sm:p-5"
                  >
                    <div className="text-xs font-medium text-neutral-400">{sample.context}</div>
                    <p className="mt-2 text-base font-medium leading-relaxed text-white">
                      &ldquo;{sample.hindi}&rdquo;
                    </p>
                    <p className="mt-2 text-xs text-neutral-400">{sample.englishGloss}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Admin Panel Preview (HTML/CSS glass mockup) */}
      <section className="border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
                Hospital Admin Panel Preview
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
                Every booking, doctor schedule, and call transcript in one view
              </h2>
            </div>
            <p className="text-xs text-neutral-400">
              Sample hospital workspace · Isolated database per hospital
            </p>
          </div>

          <div className="glass-surface mt-8 overflow-hidden rounded-2xl">
            {/* Mockup toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-5 py-4">
              <div className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-black/40 p-1">
                <button
                  type="button"
                  onClick={() => setAdminTab('appointments')}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    adminTab === 'appointments'
                      ? 'bg-white text-black'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Today’s Appointments
                </button>
                <button
                  type="button"
                  onClick={() => setAdminTab('doctors')}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    adminTab === 'doctors'
                      ? 'bg-white text-black'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Doctors
                </button>
                <button
                  type="button"
                  onClick={() => setAdminTab('logs')}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    adminTab === 'logs'
                      ? 'bg-white text-black'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Call Logs
                </button>
              </div>

              {adminTab === 'appointments' && (
                <div className="w-full sm:w-64">
                  <label htmlFor="admin-search" className="sr-only">
                    Search appointments
                  </label>
                  <input
                    id="admin-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search ID, patient, or doctor..."
                    className="w-full rounded-lg border border-white/15 bg-black/50 px-3 py-1.5 text-xs text-white placeholder:text-neutral-500 focus:border-white/40 focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Mockup content */}
            <div className="p-5">
              {adminTab === 'appointments' && (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-xs font-medium text-neutral-400">
                        <th className="pb-3 pr-4">Appointment ID</th>
                        <th className="pb-3 pr-4">Patient</th>
                        <th className="pb-3 pr-4">Mobile</th>
                        <th className="pb-3 pr-4">Problem</th>
                        <th className="pb-3 pr-4">Doctor</th>
                        <th className="pb-3 pr-4">Slot</th>
                        <th className="pb-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {filteredAppointments.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="py-8 text-center text-sm text-neutral-400">
                            No sample appointments match &ldquo;{searchQuery}&rdquo;.
                          </td>
                        </tr>
                      ) : (
                        filteredAppointments.map((row) => (
                          <tr key={row.appointmentId} className="text-neutral-200">
                            <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-white tabular-nums">
                              {row.appointmentId}
                            </td>
                            <td className="py-3.5 pr-4">
                              <div className="font-medium text-white">{row.patientName}</div>
                              <div className="text-xs text-neutral-400">Age {row.age}</div>
                            </td>
                            <td className="py-3.5 pr-4 font-mono text-xs tabular-nums text-neutral-300">
                              {row.phone}
                            </td>
                            <td className="py-3.5 pr-4 text-xs text-neutral-300">{row.problem}</td>
                            <td className="py-3.5 pr-4 text-xs font-medium text-white">
                              {row.doctor}
                            </td>
                            <td className="py-3.5 pr-4 text-xs text-neutral-300 tabular-nums">
                              {row.slot}
                            </td>
                            <td className="py-3.5 text-xs font-medium text-white">{row.status}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {adminTab === 'doctors' && (
                <div className="grid gap-4 sm:grid-cols-3">
                  {DEMO_HOSPITAL_DOCTORS.map((doc) => (
                    <div
                      key={doc.id}
                      className="rounded-xl border border-white/10 bg-black/40 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-neutral-500">DOC-{doc.id}</span>
                        <span className="text-xs text-neutral-300">{doc.status}</span>
                      </div>
                      <h3 className="mt-2 font-display text-base font-semibold text-white">
                        {doc.name}
                      </h3>
                      <p className="text-xs text-neutral-400">{doc.specialty}</p>
                      <p className="mt-3 text-xs text-neutral-300">{doc.timings}</p>
                      <p className="mt-1.5 text-xs text-neutral-500">
                        Symptoms: {doc.hindiKeywords}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {adminTab === 'logs' && (
                <div className="space-y-3">
                  {ADMIN_SAMPLE_CALL_LOGS.map((log) => (
                    <div
                      key={log.id}
                      className="rounded-xl border border-white/10 bg-black/40 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-semibold text-white">{log.id}</span>
                          <span className="font-mono tabular-nums">{log.caller}</span>
                          <span>{log.language}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono tabular-nums">{log.duration}</span>
                          <span className="font-medium text-white">{log.outcome}</span>
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-neutral-300">{log.snippet}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

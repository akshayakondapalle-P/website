"use client";

import { Award, GraduationCap, Languages, Users } from "lucide-react";
import { motion } from "framer-motion";
import {
  certifications,
  education,
  languages,
  leadership,
} from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

export function CredentialsSection() {
  const primaryEducation = education.filter((e) => e.primary);
  const secondaryEducation = education.filter((e) => !e.primary);

  return (
    <section id="credentials" className="section-divider-glow border-b border-border bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <SectionHeader
          index="04"
          eyebrow="Credentials"
          title="Education"
          italicTitle="& Recognition"
          description="Postgraduate AI & ML foundations paired with technical certifications and hackathon leadership."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Bento — Education */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col gap-4 lg:col-span-6"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              <GraduationCap className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
              Education
            </div>

            {primaryEducation.map((edu, idx) => (
              <SpotlightCard
                key={edu.institution}
                className={`rounded-2xl p-6 ${
                  idx === 0 ? "border-accent-border" : ""
                }`}
              >
                {idx === 0 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent 0%, var(--accent) 30%, var(--accent-cyan) 70%, transparent 100%)",
                    }}
                  />
                )}
                {idx === 0 ? (
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        {edu.period}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-ink">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-sm text-ink-secondary">
                        {edu.degree}
                      </p>
                      <div className="mt-2 font-mono text-[11px] text-ink-muted">
                        {edu.location}
                        {edu.affiliation ? ` · ${edu.affiliation}` : ""}
                      </div>
                    </div>

                    {/* Radial CGPA Progress Ring SVG (9.08 / 10 = 90.8%) */}
                    <div
                      className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center"
                      aria-label={`CGPA ${edu.score}`}
                    >
                      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden="true">
                        <defs>
                          <linearGradient id="cgpa-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="var(--accent)" />
                            <stop offset="100%" stopColor="var(--accent-cyan)" />
                          </linearGradient>
                          <filter id="cgpa-ring-glow" x="-40%" y="-40%" width="180%" height="180%">
                            <feGaussianBlur stdDeviation="2" result="blur" />
                            <feMerge>
                              <feMergeNode in="blur" />
                              <feMergeNode in="SourceGraphic" />
                            </feMerge>
                          </filter>
                        </defs>
                        <circle
                          cx="40"
                          cy="40"
                          r="32"
                          fill="none"
                          stroke="var(--border-strong)"
                          strokeWidth="4.5"
                          opacity="0.55"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="32"
                          fill="none"
                          stroke="url(#cgpa-ring-grad)"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeDasharray="201.06"
                          strokeDashoffset={201.06 * (1 - 0.908)}
                          filter="url(#cgpa-ring-glow)"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="font-display text-sm font-bold leading-none text-ink tabular-nums">
                          9.08
                        </span>
                        <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-ink-muted">
                          / 10
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        {edu.period}
                      </span>
                      <span className="rounded-full border border-border bg-surface-elevated px-3 py-0.5 font-mono text-[11px] font-medium text-ink-secondary tabular-nums">
                        {edu.score}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-ink">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-sm text-ink-secondary">{edu.degree}</p>
                    <div className="mt-2 font-mono text-[11px] text-ink-muted">
                      {edu.location}
                      {edu.affiliation ? ` · ${edu.affiliation}` : ""}
                    </div>
                  </>
                )}
              </SpotlightCard>
            ))}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {secondaryEducation.map((edu) => (
                <SpotlightCard key={edu.institution} className="rounded-2xl p-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
                    <span className="text-ink-muted">{edu.period}</span>
                    <span className="font-semibold text-ink">{edu.score}</span>
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-ink">
                    {edu.degree}
                  </div>
                  <div className="mt-0.5 text-xs text-ink-muted">
                    {edu.institution}
                    {edu.affiliation ? ` · ${edu.affiliation}` : ""}
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <SpotlightCard className="rounded-2xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                  <Languages className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
                  Languages
                </div>
                <div className="flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs text-ink-secondary"
                    >
                      <span className="font-medium text-ink">{lang.name}</span>{" "}
                      <span className="font-mono text-[10px] text-ink-muted">
                        · {lang.level.split(" · ")[0]}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Bento — Certifications & Leadership */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.06, ease: "easeOut" }}
            className="flex flex-col gap-4 lg:col-span-6"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              <Award className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
              Certifications &amp; Achievements
            </div>

            <SpotlightCard className="rounded-2xl">
              <div className="divide-y divide-border">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="group relative p-5 transition-colors hover:bg-surface-muted/45"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 left-0 top-3 w-[2px] rounded-r-full bg-accent-cyan opacity-0 transition-opacity group-hover:opacity-100"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-ink">
                        {cert.title}
                      </h3>
                      <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-accent-hover">
                        {cert.issuer}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {cert.detail}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <div className="mt-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              <Users className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
              Leadership &amp; Community
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {leadership.map((item) => (
                <SpotlightCard key={item.title} className="rounded-2xl p-5">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 64 64"
                    className="pointer-events-none absolute -bottom-3 -right-3 h-20 w-20 opacity-[0.16]"
                  >
                    <circle cx="48" cy="48" r="26" fill="none" stroke="var(--accent)" strokeWidth="1" />
                    <circle cx="48" cy="48" r="16" fill="none" stroke="var(--accent-cyan)" strokeWidth="1" strokeDasharray="3 4" />
                  </svg>
                  <div className="relative z-10">
                    <h3 className="text-sm font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

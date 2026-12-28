"use client";

import { Award, GraduationCap, Languages, Users } from "lucide-react";
import { motion } from "framer-motion";
import {
  certifications,
  education,
  languages,
  leadership,
} from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

export function CredentialsSection() {
  const primaryEducation = education.filter((e) => e.primary);
  const secondaryEducation = education.filter((e) => !e.primary);

  return (
    <section
      id="credentials"
      className="border-b border-border bg-surface-muted/35"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted tabular-nums">
              05 / Credentials
            </div>
            <h2 className="heading-balance mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Education &amp; Recognition
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-secondary">
            Academic grounding in AI, Machine Learning, and Computer Science complemented by technical certifications and mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left column — Architectural Education Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
              Academic Timeline
            </div>

            <div className="relative pl-6">
              {/* Hairline vertical timeline rail */}
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-[7px] top-3 w-px bg-border-strong"
              />

              <div className="space-y-4">
                {primaryEducation.map((edu, idx) => (
                  <div key={edu.institution} className="relative">
                    {/* Milestone dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[22px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                        idx === 0
                          ? "border-accent bg-accent-soft"
                          : "border-border-strong bg-surface"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          idx === 0 ? "bg-accent" : "bg-ink-muted"
                        }`}
                      />
                    </span>

                    <SpotlightCard className="rounded-xl p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs text-accent tabular-nums">
                          {edu.period}
                        </span>
                        <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent tabular-nums">
                          {edu.score}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-xl font-medium text-ink">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-sm text-ink-secondary">
                        {edu.degree}
                      </p>
                      <div className="mt-2 font-mono text-[11px] text-ink-muted">
                        {edu.location}
                        {edu.affiliation ? ` · ${edu.affiliation}` : ""}
                      </div>
                    </SpotlightCard>
                  </div>
                ))}
              </div>
            </div>

            {/* Compact secondary schooling row */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {secondaryEducation.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-lg border border-border bg-surface px-4 py-3.5 transition-colors hover:border-border-strong"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
                    <span className="text-ink-muted">{edu.period}</span>
                    <span className="font-medium text-ink">{edu.score}</span>
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-ink">
                    {edu.degree}
                  </div>
                  <div className="mt-0.5 text-xs text-ink-muted">
                    {edu.institution}
                    {edu.affiliation ? ` · ${edu.affiliation}` : ""}
                  </div>
                </div>
              ))}
            </div>

            {/* Languages */}
            <div className="mt-5 rounded-xl border border-border bg-surface px-5 py-4">
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                <Languages className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Languages
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-md border border-border bg-bg px-3.5 py-2.5"
                  >
                    <div className="text-sm font-medium text-ink">
                      {lang.name}
                    </div>
                    <div className="font-mono text-[10.5px] text-ink-muted">
                      {lang.level}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right column — Certifications & Leadership */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.06, ease: "easeOut" }}
            className="space-y-8 lg:col-span-6"
          >
            <div>
              <div className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                Certifications &amp; Achievements
              </div>
              <SpotlightCard className="rounded-xl">
                <div className="divide-y divide-border">
                  {certifications.map((cert) => (
                    <div
                      key={cert.title}
                      className="p-5 transition-colors hover:bg-surface-muted/40"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-semibold text-ink">
                          {cert.title}
                        </h3>
                        <span className="rounded border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-accent">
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
            </div>

            <div>
              <div className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                <Users className="h-4 w-4 text-accent" aria-hidden="true" />
                Leadership &amp; Community
              </div>
              <div className="grid grid-cols-1 gap-3">
                {leadership.map((item) => (
                  <SpotlightCard key={item.title} className="rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

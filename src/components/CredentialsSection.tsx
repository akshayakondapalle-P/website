"use client";

import { Award, GraduationCap, Languages, Users } from "lucide-react";
import { motion } from "framer-motion";
import {
  certifications,
  education,
  languages,
  leadership,
} from "@/data/portfolio";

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
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              05 / Credentials
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
              Education &amp; Recognition
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-secondary">
            Academic grounding in AI, Machine Learning, and Computer Science complemented by technical certifications and mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left column — Education */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
              Academic Degrees
            </div>

            <div className="space-y-4">
              {primaryEducation.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-xl border border-border bg-surface p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-accent">
                      {edu.period}
                    </span>
                    <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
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
                </div>
              ))}
            </div>

            {/* Compact secondary schooling row */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {secondaryEducation.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-lg border border-border bg-surface/80 px-4 py-3.5"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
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
            <div className="mt-6 rounded-lg border border-border bg-surface px-5 py-4">
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                <Languages className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Languages
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {languages.map((lang) => (
                  <div key={lang.name}>
                    <div className="text-sm font-medium text-ink">
                      {lang.name}
                    </div>
                    <div className="font-mono text-[11px] text-ink-muted">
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
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: "easeOut" }}
            className="space-y-8 lg:col-span-6"
          >
            <div>
              <div className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                Certifications &amp; Achievements
              </div>
              <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
                {certifications.map((cert) => (
                  <div key={cert.title} className="p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-ink">
                        {cert.title}
                      </h3>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                        {cert.issuer}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {cert.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                <Users className="h-4 w-4 text-accent" aria-hidden="true" />
                Leadership &amp; Community
              </div>
              <div className="grid grid-cols-1 gap-3">
                {leadership.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-border bg-surface p-5"
                  >
                    <h3 className="text-sm font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

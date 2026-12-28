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
    <section id="credentials" className="border-b border-border bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent-hover">
              Credentials
            </span>
            <h2 className="heading-balance mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
              Education &amp; Recognition
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
            Postgraduate AI &amp; ML foundations paired with technical certifications and hackathon leadership.
          </p>
        </div>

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
                className={`rounded-3xl p-6 ${
                  idx === 0 ? "border-accent-border" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {edu.period}
                  </span>
                  <span className="rounded-full border border-accent-border bg-accent-soft px-3 py-0.5 font-mono text-[11px] font-medium text-accent-hover tabular-nums">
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

            <SpotlightCard className="rounded-3xl">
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
                  <h3 className="text-sm font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

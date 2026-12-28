"use client";

import { motion } from "framer-motion";
import { skillPillars } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="capabilities" className="border-b border-border bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              04 / Capabilities
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
              Technical Matrix
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-secondary">
            Depth across modern Generative AI infrastructure paired with disciplined statistical modeling and OLAP data engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: "easeOut" }}
              className={`rounded-xl border border-border bg-surface p-6 ${
                idx === skillPillars.length - 1 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-medium text-accent">
                  {pillar.index}
                </span>
                <span className="h-px flex-1 bg-border" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-serif text-xl font-medium text-ink">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                {pillar.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {pillar.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-border bg-bg px-2.5 py-1 text-xs text-ink-secondary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

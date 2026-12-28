"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-border bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              02 / Experience
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
              Production Engineering
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-secondary">
            Shipping multi-LLM orchestration, grounded RAG retrieval, and automated BI analytics inside enterprise workflows.
          </p>
        </div>

        <div className="space-y-10">
          {experience.map((item) => (
            <motion.article
              key={`${item.company}-${item.period}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              {/* Left metadata rail */}
              <div className="lg:col-span-4">
                <div className="font-mono text-xs font-medium text-accent">
                  {item.period}
                </div>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-ink">
                  {item.company}
                </h3>
                <div className="mt-1 text-sm font-medium text-ink-secondary">
                  {item.role}
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  {item.location}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {item.summary}
                </p>
              </div>

              {/* Right impact grid */}
              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {item.highlights.map((highlight, idx) => (
                    <div
                      key={highlight.title}
                      className="rounded-lg border border-border bg-surface p-5 transition-colors hover:border-border-strong"
                    >
                      <div className="mb-2 flex items-center gap-2">
                        <span className="font-mono text-[11px] font-medium text-accent">
                          0{idx + 1}
                        </span>
                        <span className="h-px flex-1 bg-border" aria-hidden="true" />
                      </div>
                      <h4 className="text-sm font-semibold text-ink">
                        {highlight.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {highlight.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-border bg-surface-muted px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

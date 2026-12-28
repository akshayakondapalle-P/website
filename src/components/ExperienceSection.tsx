"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { experience } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

const stageMeta = [
  { shortLabel: "Multi-LLM Router", spec: "Gemini · GPT-4o · Cohere" },
  { shortLabel: "RAG & FAISS", spec: "LangChain · HF Embeddings" },
  { shortLabel: "ETL & BI", spec: "CSV/PDF/MySQL · Plotly" },
  { shortLabel: "Voice & Ops", spec: "Multilingual STT · Reports" },
];

function StageLineArt({ index }: { index: number }) {
  const strokeProps = {
    stroke: "var(--accent)",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };
  const mutedProps = {
    stroke: "var(--border-strong)",
    strokeWidth: 1.25,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };

  return (
    <svg
      viewBox="0 0 220 148"
      className="h-36 w-full max-w-[220px]"
      aria-hidden="true"
    >
      {index === 0 && (
        <>
          {/* Incoming query -> priority queue -> 3 LLM nodes */}
          <motion.rect
            x="10"
            y="58"
            width="42"
            height="32"
            rx="6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45 }}
            {...mutedProps}
          />
          <motion.rect
            x="76"
            y="50"
            width="48"
            height="48"
            rx="8"
            fill="var(--accent-soft)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <motion.path
            d="M52 74 H76 M124 62 H148 L158 34 H168 M124 74 H168 M124 86 H148 L158 114 H168"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            {...strokeProps}
          />
          {[20, 60, 100].map((y, idx) => (
            <motion.rect
              key={y}
              x="168"
              y={y}
              width="42"
              height="28"
              rx="6"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: 0.25 + idx * 0.08 }}
              {...mutedProps}
            />
          ))}
          <text
            x="100"
            y="78"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
          >
            ROUTER
          </text>
          <text x="189" y="37" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.5" fontFamily="var(--font-mono)">
            GEM
          </text>
          <text x="189" y="77" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.5" fontFamily="var(--font-mono)">
            GPT
          </text>
          <text x="189" y="117" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.5" fontFamily="var(--font-mono)">
            COH
          </text>
        </>
      )}

      {index === 1 && (
        <>
          {/* Layered document stack -> vector dots -> grounded lens */}
          <motion.path
            d="M20 34 H72 V114 H20 Z M30 26 H82 V106"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55 }}
            {...mutedProps}
          />
          <motion.path
            d="M46 56 H62 M46 70 H62 M46 84 H56"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            {...strokeProps}
          />
          <motion.path
            d="M72 74 H114"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            {...strokeProps}
          />
          <motion.circle
            cx="152"
            cy="70"
            r="34"
            fill="var(--accent-soft)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <motion.path
            d="M177 95 L202 120"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            {...strokeProps}
          />
          {[[140, 60], [156, 56], [164, 72], [148, 80], [138, 74]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2.6" fill="var(--accent)" />
          ))}
        </>
      )}

      {index === 2 && (
        <>
          {/* Multi-source pipelines -> unified SQL/BI chart */}
          {[26, 62, 98].map((y, idx) => (
            <motion.rect
              key={y}
              x="14"
              y={y}
              width="48"
              height="24"
              rx="4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              {...mutedProps}
            />
          ))}
          <motion.path
            d="M62 38 H86 L96 74 M62 74 H96 M62 110 H86 L96 74"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            {...strokeProps}
          />
          <motion.rect
            x="96"
            y="30"
            width="110"
            height="88"
            rx="8"
            fill="var(--surface)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <motion.path
            d="M114 98 V78 M136 98 V62 M158 98 V70 M180 98 V48"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            stroke="var(--accent)"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </>
      )}

      {index === 3 && (
        <>
          {/* Speech waveform -> transcription -> report card */}
          {[
            [24, 62, 24, 86],
            [36, 48, 36, 100],
            [48, 36, 48, 112],
            [60, 52, 60, 96],
            [72, 42, 72, 106],
            [84, 60, 84, 88],
          ].map(([x1, y1, x2, y2], i) => (
            <motion.line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}
          <motion.path
            d="M94 74 H122"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, delay: 0.25 }}
            {...strokeProps}
          />
          <motion.rect
            x="122"
            y="32"
            width="82"
            height="84"
            rx="8"
            fill="var(--accent-soft)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <motion.path
            d="M138 56 H188 M138 72 H182 M138 88 H168"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            {...strokeProps}
          />
        </>
      )}
    </svg>
  );
}

export function ExperienceSection() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section id="experience" className="border-b border-border bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted tabular-nums">
              02 / Experience
            </div>
            <h2 className="heading-balance mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Production Engineering
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-secondary">
            Explore the four engineering layers shipped inside an enterprise multimodal AI BI agent.
          </p>
        </div>

        <div className="space-y-10">
          {experience.map((item) => {
            const current = item.highlights[activeStage] ?? item.highlights[0];
            const meta = stageMeta[activeStage] ?? stageMeta[0];
            const progressPct =
              ((activeStage + 1) / item.highlights.length) * 100;

            return (
              <motion.article
                key={`${item.company}-${item.period}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                {/* Left metadata rail */}
                <div className="lg:col-span-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent tabular-nums">
                    {item.period}
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-ink sm:text-3xl">
                    {item.company}
                  </h3>
                  <div className="mt-1.5 text-sm font-medium text-ink-secondary">
                    {item.role}
                  </div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    {item.location}
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-ink-secondary">
                    {item.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {item.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-surface-muted/70 px-2.5 py-1 font-mono text-[10.5px] text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right interactive 4-stage Process Stepper */}
                <div className="lg:col-span-8">
                  {/* Architectural ruler track */}
                  <div className="mb-4">
                    <div
                      role="tablist"
                      aria-label="Engineering pillars"
                      className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                    >
                      {item.highlights.map((highlight, idx) => {
                        const isActive = idx === activeStage;
                        return (
                          <button
                            key={highlight.title}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveStage(idx)}
                            className={`relative rounded-lg border px-3 py-2.5 text-left transition-colors ${
                              isActive
                                ? "border-accent bg-accent-soft/70 text-ink"
                                : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                            }`}
                          >
                            <span
                              className={`font-mono text-[10px] font-medium tabular-nums ${
                                isActive ? "text-accent" : "text-ink-muted"
                              }`}
                            >
                              0{idx + 1}
                            </span>
                            <span className="mt-0.5 block truncate text-xs font-medium">
                              {stageMeta[idx]?.shortLabel ?? highlight.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Ruler hairline progress indicator */}
                    <div
                      aria-hidden="true"
                      className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-border"
                    >
                      <motion.div
                        className="h-full bg-accent"
                        animate={{ width: `${progressPct}%` }}
                        transition={{ type: "spring", stiffness: 280, damping: 30 }}
                      />
                    </div>
                  </div>

                  {/* Main animated line-art showcase card */}
                  <SpotlightCard className="rounded-xl p-6 sm:p-7">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStage}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12"
                      >
                        <div className="sm:col-span-7">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-medium text-accent tabular-nums">
                              {`STAGE 0${activeStage + 1} / 04`}
                            </span>
                            <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
                            <span className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                              {meta.spec}
                            </span>
                          </div>
                          <h4 className="mt-3 font-serif text-2xl font-medium leading-snug text-ink">
                            {current.title}
                          </h4>
                          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                            {current.description}
                          </p>
                        </div>

                        <div className="editorial-dots flex items-center justify-center rounded-lg border border-border bg-bg/70 p-4 sm:col-span-5">
                          <StageLineArt index={activeStage} />
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </SpotlightCard>

                  {/* Quick-scan 4-item index below showcase */}
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {item.highlights.map((highlight, idx) => {
                      const isActive = idx === activeStage;
                      return (
                        <button
                          key={highlight.title}
                          type="button"
                          onClick={() => setActiveStage(idx)}
                          className={`rounded-lg border p-4 text-left transition-colors ${
                            isActive
                              ? "border-accent-border bg-accent-soft/35"
                              : "border-border bg-surface hover:border-border-strong"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-ink">
                              {highlight.title}
                            </span>
                            <span
                              className={`font-mono text-[10px] tabular-nums ${
                                isActive ? "text-accent" : "text-ink-muted"
                              }`}
                            >
                              0{idx + 1}
                            </span>
                          </div>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                            {highlight.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

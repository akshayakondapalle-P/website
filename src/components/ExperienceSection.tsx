"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { experience } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

const stageMeta = [
  { shortLabel: "Multi-LLM Orchestration", spec: "Gemini · GPT-4o · Cohere" },
  { shortLabel: "Enterprise RAG & FAISS", spec: "LangChain · HF Embeddings" },
  { shortLabel: "Automated ETL & BI", spec: "CSV/PDF/MySQL · Plotly" },
  { shortLabel: "Multimodal Voice & Ops", spec: "Multilingual STT · Reports" },
];

function StageLineArt({ index }: { index: number }) {
  const accentStroke = {
    stroke: "var(--accent-hover)",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };
  const cyanStroke = {
    stroke: "var(--accent-cyan)",
    strokeWidth: 1.6,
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
      viewBox="0 0 240 156"
      className="h-36 w-full max-w-[240px]"
      aria-hidden="true"
    >
      {index === 0 && (
        <>
          <motion.rect
            x="10"
            y="62"
            width="44"
            height="32"
            rx="8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45 }}
            {...mutedProps}
          />
          <motion.rect
            x="80"
            y="52"
            width="52"
            height="52"
            rx="12"
            fill="var(--accent-soft)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <motion.path
            d="M54 78 H80 M132 64 H158 L170 36 H182 M132 78 H182 M132 92 H158 L170 120 H182"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            {...cyanStroke}
          />
          {[22, 64, 106].map((y, idx) => (
            <motion.rect
              key={y}
              x="182"
              y={y}
              width="46"
              height="28"
              rx="8"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: 0.25 + idx * 0.08 }}
              {...mutedProps}
            />
          ))}
          <text
            x="106"
            y="81"
            textAnchor="middle"
            fill="var(--accent-hover)"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
          >
            ROUTER
          </text>
          <text x="205" y="39" textAnchor="middle" fill="var(--ink-secondary)" fontSize="7.5" fontFamily="var(--font-mono)">
            GEM
          </text>
          <text x="205" y="81" textAnchor="middle" fill="var(--ink-secondary)" fontSize="7.5" fontFamily="var(--font-mono)">
            GPT
          </text>
          <text x="205" y="123" textAnchor="middle" fill="var(--ink-secondary)" fontSize="7.5" fontFamily="var(--font-mono)">
            COH
          </text>
        </>
      )}

      {index === 1 && (
        <>
          <motion.path
            d="M22 36 H76 V120 H22 Z M32 28 H86 V112"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55 }}
            {...mutedProps}
          />
          <motion.path
            d="M48 60 H66 M48 74 H66 M48 88 H60"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            {...accentStroke}
          />
          <motion.path
            d="M76 78 H122"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            {...cyanStroke}
          />
          <motion.circle
            cx="162"
            cy="74"
            r="36"
            fill="var(--accent-soft)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <motion.path
            d="M188 100 L214 126"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            {...cyanStroke}
          />
          {[[150, 62], [168, 58], [176, 76], [158, 86], [146, 78]].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="3"
              fill={i % 2 === 0 ? "var(--accent-cyan)" : "var(--accent-hover)"}
            />
          ))}
        </>
      )}

      {index === 2 && (
        <>
          {[28, 66, 104].map((y, idx) => (
            <motion.rect
              key={y}
              x="14"
              y={y}
              width="52"
              height="24"
              rx="6"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              {...mutedProps}
            />
          ))}
          <motion.path
            d="M66 40 H94 L106 78 M66 78 H106 M66 116 H94 L106 78"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            {...cyanStroke}
          />
          <motion.rect
            x="106"
            y="32"
            width="118"
            height="92"
            rx="10"
            fill="var(--accent-soft)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <motion.path
            d="M128 104 V82 M152 104 V66 M176 104 V74 M200 104 V52"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            stroke="var(--accent-cyan)"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </>
      )}

      {index === 3 && (
        <>
          {[
            [24, 66, 24, 90],
            [38, 50, 38, 106],
            [52, 38, 52, 118],
            [66, 56, 66, 100],
            [80, 44, 80, 112],
            [94, 64, 94, 92],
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
              stroke={i % 2 === 0 ? "var(--accent-cyan)" : "var(--accent-hover)"}
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}
          <motion.path
            d="M104 78 H134"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, delay: 0.25 }}
            {...accentStroke}
          />
          <motion.rect
            x="134"
            y="34"
            width="88"
            height="88"
            rx="10"
            fill="var(--accent-soft)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <motion.path
            d="M152 58 H204 M152 76 H198 M152 94 H184"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            {...cyanStroke}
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
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent-hover">
              Experience
            </span>
            <h2 className="heading-balance mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
              Production AI Engineering
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
            Four production layers shipped inside an enterprise multimodal AI BI agent.
          </p>
        </div>

        {experience.map((item) => {
          const current = item.highlights[activeStage] ?? item.highlights[0];
          const meta = stageMeta[activeStage] ?? stageMeta[0];

          return (
            <motion.div
              key={`${item.company}-${item.period}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <SpotlightCard className="rounded-3xl">
                {/* Unified Company Header Bar */}
                <div className="flex flex-col justify-between gap-5 border-b border-border p-6 sm:p-8 lg:flex-row lg:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                        {item.company}
                      </h3>
                      <span className="rounded-full border border-accent-border bg-accent-soft px-3 py-0.5 font-mono text-[10.5px] font-medium text-accent-hover tabular-nums">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-ink-secondary">
                      {item.role} · <span className="text-ink-muted">{item.location}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 lg:max-w-md lg:justify-end">
                    {item.tech.slice(0, 7).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-surface-elevated/80 px-2.5 py-1 font-mono text-[10.5px] text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Split Interactive Pipeline */}
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left: Vertical interactive stage list */}
                  <div
                    role="tablist"
                    aria-label="Production engineering stages"
                    className="divide-y divide-border border-b border-border lg:col-span-5 lg:border-b-0 lg:border-r"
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
                          className={`relative flex w-full items-start gap-4 p-5 text-left transition-colors sm:px-6 ${
                            isActive
                              ? "bg-accent-soft/50"
                              : "hover:bg-surface-muted/45"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="exp-active-bar"
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 34,
                              }}
                              aria-hidden="true"
                              className="absolute bottom-0 left-0 top-0 w-[3px]"
                              style={{
                                background:
                                  "linear-gradient(180deg, var(--accent) 0%, var(--accent-cyan) 100%)",
                              }}
                            />
                          )}
                          <span
                            className={`mt-0.5 font-mono text-xs font-medium tabular-nums ${
                              isActive ? "text-accent-hover" : "text-ink-muted"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div
                              className={`text-sm font-semibold ${
                                isActive ? "text-ink" : "text-ink-secondary"
                              }`}
                            >
                              {stageMeta[idx]?.shortLabel ?? highlight.title}
                            </div>
                            <div className="mt-0.5 line-clamp-1 font-mono text-[10.5px] text-ink-muted">
                              {stageMeta[idx]?.spec}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right: Sleek viewport with animated line-art & impact detail */}
                  <div className="p-6 sm:p-8 lg:col-span-7">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStage}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="flex h-full flex-col justify-between gap-6"
                      >
                        <div className="bg-grid-modern relative flex items-center justify-center overflow-hidden rounded-2xl border border-border bg-bg/60 py-6">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-60"
                            style={{
                              background:
                                "radial-gradient(circle at 50% 50%, var(--ambient-glow), transparent 70%)",
                            }}
                          />
                          <div className="relative z-10">
                            <StageLineArt index={activeStage} />
                          </div>
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-medium text-accent-hover tabular-nums">
                              {`STAGE 0${activeStage + 1} / 04`}
                            </span>
                            <span className="h-1 w-1 rounded-full bg-border-strong" aria-hidden="true" />
                            <span className="font-mono text-[11px] text-ink-muted">
                              {meta.spec}
                            </span>
                          </div>
                          <h4 className="mt-2 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                            {current.title}
                          </h4>
                          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                            {current.description}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

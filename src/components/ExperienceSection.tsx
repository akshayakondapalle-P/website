"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { experience } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

const stageMeta = [
  { shortLabel: "Multi-LLM Orchestration", spec: "Gemini · GPT-4o · Cohere" },
  { shortLabel: "Enterprise RAG & FAISS", spec: "LangChain · HF Embeddings" },
  { shortLabel: "Automated ETL & BI", spec: "CSV/PDF/MySQL · Plotly" },
  { shortLabel: "Multimodal Voice & Ops", spec: "Multilingual STT · Reports" },
];

function StageLineArt({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 420 190"
      className="h-44 w-full max-w-[420px] sm:h-48"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`exp-stage-grad-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--accent)" />
          <stop offset="100%" stopColor="var(--accent-cyan)" />
        </linearGradient>
        <filter id={`exp-stage-glow-${index}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {index === 0 && (
        <>
          {/* Incoming query node */}
          <rect
            x="14"
            y="73"
            width="68"
            height="44"
            rx="10"
            fill="var(--surface-elevated)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <text x="48" y="92" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontWeight="600" fontFamily="var(--font-mono)">
            QUERY
          </text>
          <text x="48" y="106" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.5" fontFamily="var(--font-mono)">
            BI Prompt
          </text>

          {/* Curved paths */}
          <path d="M 82 95 H 126" stroke={`url(#exp-stage-grad-${index})`} strokeWidth="1.8" fill="none" />
          <path d="M 222 80 C 254 80, 256 38, 294 38" stroke="var(--accent-cyan)" strokeWidth="1.4" fill="none" opacity="0.85" />
          <path d="M 222 95 H 294" stroke="var(--accent-hover)" strokeWidth="1.5" fill="none" opacity="0.9" />
          <path d="M 222 110 C 254 110, 256 152, 294 152" stroke="var(--accent-cyan)" strokeWidth="1.4" fill="none" opacity="0.85" />

          {/* Moving photon packets */}
          <circle r="2.8" fill="var(--accent-cyan)" filter={`url(#exp-stage-glow-${index})`} className="motion-reduce:hidden">
            <animateMotion dur="2.1s" repeatCount="indefinite" path="M 82 95 H 126" />
          </circle>
          <circle r="2.6" fill="var(--accent-cyan)" filter={`url(#exp-stage-glow-${index})`} className="motion-reduce:hidden">
            <animateMotion dur="2.4s" begin="0.2s" repeatCount="indefinite" path="M 222 80 C 254 80, 256 38, 294 38" />
          </circle>
          <circle r="2.6" fill="var(--accent-hover)" filter={`url(#exp-stage-glow-${index})`} className="motion-reduce:hidden">
            <animateMotion dur="2.0s" begin="0.7s" repeatCount="indefinite" path="M 222 95 H 294" />
          </circle>
          <circle r="2.6" fill="var(--accent-cyan)" filter={`url(#exp-stage-glow-${index})`} className="motion-reduce:hidden">
            <animateMotion dur="2.6s" begin="1.1s" repeatCount="indefinite" path="M 222 110 C 254 110, 256 152, 294 152" />
          </circle>

          {/* Pulsing priority router core */}
          <rect
            x="120"
            y="53"
            width="108"
            height="84"
            rx="16"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1"
            opacity="0.35"
            className="animate-pulse-soft"
          />
          <rect
            x="126"
            y="59"
            width="96"
            height="72"
            rx="12"
            fill="var(--accent-soft)"
            stroke={`url(#exp-stage-grad-${index})`}
            strokeWidth="1.6"
          />
          <text x="174" y="88" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
            PRIORITY
          </text>
          <text x="174" y="102" textAnchor="middle" fill="var(--accent-hover)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
            ROUTER
          </text>
          <text x="174" y="117" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.2" fontFamily="var(--font-mono)">
            Token Queue
          </text>

          {/* Target LLM chips */}
          {[
            { y: 18, label: "Gemini 1.5 Pro", sub: "Long Context", tone: "var(--accent-cyan)" },
            { y: 75, label: "GPT-4o", sub: "Reasoning", tone: "var(--accent-hover)" },
            { y: 132, label: "Cohere", sub: "Synthesis", tone: "var(--accent-cyan)" },
          ].map((llm) => (
            <g key={llm.label}>
              <rect
                x="294"
                y={llm.y}
                width="112"
                height="40"
                rx="10"
                fill="var(--surface-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.15"
              />
              <circle cx="309" cy={llm.y + 20} r="3" fill={llm.tone} />
              <text x="320" y={llm.y + 18} fill="var(--ink)" fontSize="9.2" fontWeight="600" fontFamily="var(--font-sans)">
                {llm.label}
              </text>
              <text x="320" y={llm.y + 30} fill="var(--ink-muted)" fontSize="7.3" fontFamily="var(--font-mono)">
                {llm.sub}
              </text>
            </g>
          ))}
        </>
      )}

      {index === 1 && (
        <>
          {/* Stacked enterprise documents */}
          <rect x="28" y="34" width="76" height="96" rx="10" fill="var(--surface-muted)" stroke="var(--border)" />
          <rect x="21" y="42" width="76" height="96" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)" />
          <rect x="14" y="50" width="76" height="96" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="52" y="72" textAnchor="middle" fill="var(--accent-hover)" fontSize="8" fontWeight="600" fontFamily="var(--font-mono)">
            CORPUS
          </text>
          {[86, 100, 114, 128].map((y, idx) => (
            <line key={y} x1="26" y1={y} x2={idx === 3 ? 62 : 78} y2={y} stroke="var(--border-strong)" strokeWidth="2.4" strokeLinecap="round" />
          ))}

          {/* Pipe to BGE Embed */}
          <path d="M 90 98 H 134" stroke={`url(#exp-stage-grad-${index})`} strokeWidth="1.6" />
          <circle r="2.6" fill="var(--accent-cyan)" filter={`url(#exp-stage-glow-${index})`} className="motion-reduce:hidden">
            <animateMotion dur="1.8s" repeatCount="indefinite" path="M 90 98 H 134" />
          </circle>

          {/* BGE Embed chip */}
          <rect x="134" y="66" width="84" height="64" rx="12" fill="var(--accent-soft)" stroke={`url(#exp-stage-grad-${index})`} strokeWidth="1.5" />
          <text x="176" y="92" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
            BGE
          </text>
          <text x="176" y="106" textAnchor="middle" fill="var(--accent-cyan)" fontSize="8.5" fontWeight="600" fontFamily="var(--font-mono)">
            EMBED
          </text>
          <text x="176" y="119" textAnchor="middle" fill="var(--ink-muted)" fontSize="6.8" fontFamily="var(--font-mono)">
            Dense Vec
          </text>

          {/* Pipe to FAISS Vector Space */}
          <path d="M 218 98 H 256" stroke={`url(#exp-stage-grad-${index})`} strokeWidth="1.6" />
          <circle r="2.6" fill="var(--accent-hover)" filter={`url(#exp-stage-glow-${index})`} className="motion-reduce:hidden">
            <animateMotion dur="1.8s" begin="0.6s" repeatCount="indefinite" path="M 218 98 H 256" />
          </circle>

          {/* FAISS Hypersphere constellation */}
          <circle cx="328" cy="95" r="72" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.1" strokeDasharray="3 4" />
          <circle cx="328" cy="95" r="56" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.3" />
          {/* Top-k nearest neighbor rays from query point (328, 95) */}
          {[
            [302, 68],
            [354, 72],
            [362, 112],
            [306, 122],
          ].map(([tx, ty], i) => (
            <g key={i}>
              <line x1="328" y1="95" x2={tx} y2={ty} stroke="var(--accent-cyan)" strokeWidth="1.2" opacity="0.85" />
              <circle cx={tx} cy={ty} r="3.6" fill="var(--accent-cyan)" />
            </g>
          ))}
          {[
            [290, 96],
            [324, 52],
            [374, 92],
            [336, 138],
            [296, 140],
          ].map(([nx, ny], i) => (
            <circle key={i} cx={nx} cy={ny} r="2.4" fill="var(--ink-muted)" opacity="0.55" />
          ))}
          <circle cx="328" cy="95" r="5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.2" filter={`url(#exp-stage-glow-${index})`} />
          <text x="328" y="182" textAnchor="middle" fill="var(--ink-muted)" fontSize="8" fontFamily="var(--font-mono)">
            FAISS VECTOR SPACE · TOP-K
          </text>
        </>
      )}

      {index === 2 && (
        <>
          {/* Source chips */}
          {[
            { y: 20, label: "CSV / XLSX", sub: "Batch Feeds" },
            { y: 74, label: "PDF Docs", sub: "Extractions" },
            { y: 128, label: "MySQL DB", sub: "Live Sync" },
          ].map((src) => (
            <g key={src.label}>
              <rect
                x="14"
                y={src.y}
                width="96"
                height="42"
                rx="10"
                fill="var(--surface-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.15"
              />
              <text x="62" y={src.y + 19} textAnchor="middle" fill="var(--ink)" fontSize="8.8" fontWeight="600" fontFamily="var(--font-mono)">
                {src.label}
              </text>
              <text x="62" y={src.y + 32} textAnchor="middle" fill="var(--ink-muted)" fontSize="7" fontFamily="var(--font-mono)">
                {src.sub}
              </text>
            </g>
          ))}

          {/* Converging ETL Bezier pipes */}
          <path d="M 110 41 C 154 41, 152 95, 198 95" stroke="var(--accent-cyan)" strokeWidth="1.4" fill="none" />
          <path d="M 110 95 H 198" stroke="var(--accent-hover)" strokeWidth="1.5" fill="none" />
          <path d="M 110 149 C 154 149, 152 95, 198 95" stroke="var(--accent-cyan)" strokeWidth="1.4" fill="none" />

          <circle r="2.6" fill="var(--accent-cyan)" filter={`url(#exp-stage-glow-${index})`} className="motion-reduce:hidden">
            <animateMotion dur="2.2s" repeatCount="indefinite" path="M 110 41 C 154 41, 152 95, 198 95" />
          </circle>
          <circle r="2.6" fill="var(--accent-hover)" filter={`url(#exp-stage-glow-${index})`} className="motion-reduce:hidden">
            <animateMotion dur="1.9s" begin="0.4s" repeatCount="indefinite" path="M 110 95 H 198" />
          </circle>
          <circle r="2.6" fill="var(--accent-cyan)" filter={`url(#exp-stage-glow-${index})`} className="motion-reduce:hidden">
            <animateMotion dur="2.4s" begin="0.8s" repeatCount="indefinite" path="M 110 149 C 154 149, 152 95, 198 95" />
          </circle>

          {/* Plotly BI dashboard frame */}
          <rect x="198" y="20" width="208" height="150" rx="14" fill="var(--surface-elevated)" stroke={`url(#exp-stage-grad-${index})`} strokeWidth="1.4" />
          <text x="216" y="42" fill="var(--ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">
            PLOTLY BI
          </text>
          <text x="388" y="42" textAnchor="end" fill="var(--accent-cyan)" fontSize="7.6" fontFamily="var(--font-mono)">
            LIVE KPI
          </text>
          <line x1="216" y1="50" x2="388" y2="50" stroke="var(--border)" />

          {/* Animated vertical KPI bars */}
          {[
            { x: 226, h: 42, fill: "var(--surface-muted)" },
            { x: 256, h: 58, fill: "var(--accent)" },
            { x: 286, h: 48, fill: "var(--surface-muted)" },
            { x: 316, h: 72, fill: "var(--accent-cyan)" },
            { x: 346, h: 86, fill: `url(#exp-stage-grad-${index})` },
          ].map((bar, i) => (
            <motion.rect
              key={bar.x}
              x={bar.x}
              y={148 - bar.h}
              width="20"
              height={bar.h}
              rx="4"
              fill={bar.fill}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.06, ease: "easeOut" }}
              style={{ transformOrigin: `${bar.x + 10}px 148px` }}
            />
          ))}

          {/* Trendline curve */}
          <path
            d="M 236 106 L 266 92 L 296 98 L 326 74 L 356 60"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />
          <circle cx="356" cy="60" r="4" fill="var(--accent-cyan)" filter={`url(#exp-stage-glow-${index})`} />
        </>
      )}

      {index === 3 && (
        <>
          {/* Speech waveform cluster */}
          <text x="58" y="42" textAnchor="middle" fill="var(--ink-muted)" fontSize="7.6" fontFamily="var(--font-mono)">
            VOICE INPUT
          </text>
          {[
            { x: 22, h: 28 },
            { x: 34, h: 54 },
            { x: 46, h: 76 },
            { x: 58, h: 46 },
            { x: 70, h: 68 },
            { x: 82, h: 40 },
            { x: 94, h: 24 },
          ].map((bar, i) => (
            <motion.rect
              key={bar.x}
              x={bar.x}
              y={96 - bar.h / 2}
              width="5.5"
              height={bar.h}
              rx="3"
              fill={i % 2 === 0 ? "var(--accent-cyan)" : "var(--accent-hover)"}
              initial={{ scaleY: 0.3, opacity: 0.4 }}
              animate={{ scaleY: 1, opacity: 0.95 }}
              transition={{ duration: 0.4, delay: i * 0.05, ease: "easeOut" }}
              style={{ transformOrigin: `${bar.x + 2.75}px 96px` }}
            />
          ))}

          {/* Pipe to STT + LLM */}
          <path d="M 106 96 H 146" stroke={`url(#exp-stage-grad-${index})`} strokeWidth="1.6" />
          <circle r="2.6" fill="var(--accent-cyan)" filter={`url(#exp-stage-glow-${index})`} className="motion-reduce:hidden">
            <animateMotion dur="1.7s" repeatCount="indefinite" path="M 106 96 H 146" />
          </circle>

          {/* STT + LLM chip */}
          <rect x="146" y="64" width="84" height="64" rx="12" fill="var(--accent-soft)" stroke={`url(#exp-stage-grad-${index})`} strokeWidth="1.5" />
          <text x="188" y="92" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
            STT+LLM
          </text>
          <text x="188" y="108" textAnchor="middle" fill="var(--accent-cyan)" fontSize="7.4" fontFamily="var(--font-mono)">
            Multilingual
          </text>

          {/* Pipe to Executive Report */}
          <path d="M 230 96 H 264" stroke={`url(#exp-stage-grad-${index})`} strokeWidth="1.6" />
          <circle r="2.6" fill="var(--accent-hover)" filter={`url(#exp-stage-glow-${index})`} className="motion-reduce:hidden">
            <animateMotion dur="1.7s" begin="0.5s" repeatCount="indefinite" path="M 230 96 H 264" />
          </circle>

          {/* Executive Report Card */}
          <rect x="264" y="28" width="142" height="134" rx="14" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.25" />
          <text x="282" y="54" fill="var(--ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">
            EXEC REPORT
          </text>
          {/* Verified badge */}
          <circle cx="384" cy="50" r="10" fill="rgba(16,185,129,0.18)" stroke="#10B981" strokeWidth="1.2" />
          <path d="M 379.5 50 L 382.5 53 L 388.5 47" fill="none" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

          <line x1="282" y1="68" x2="388" y2="68" stroke="var(--border)" />
          <rect x="282" y="80" width="96" height="6" rx="3" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="0.6" />
          <line x1="282" y1="100" x2="378" y2="100" stroke="var(--border-strong)" strokeWidth="3" strokeLinecap="round" />
          <line x1="282" y1="114" x2="364" y2="114" stroke="var(--border-strong)" strokeWidth="3" strokeLinecap="round" />
          <line x1="282" y1="128" x2="342" y2="128" stroke="var(--border-strong)" strokeWidth="3" strokeLinecap="round" />
          <text x="282" y="148" fill="var(--accent-cyan)" fontSize="7.4" fontFamily="var(--font-mono)">
            READY FOR STAKEHOLDERS
          </text>
        </>
      )}
    </svg>
  );
}

export function ExperienceSection() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section id="experience" className="section-divider-glow border-b border-border bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <SectionHeader
          index="01"
          eyebrow="Experience"
          title="Production"
          italicTitle="AI Engineering"
          description="Four production layers shipped inside an enterprise multimodal AI BI agent."
        />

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
              <SpotlightCard className="rounded-2xl">
                {/* Unified Company Header Bar */}
                <div className="border-b border-border p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                    <div className="max-w-2xl">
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
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 lg:max-w-xs lg:justify-end">
                      {item.tech.slice(0, 7).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-surface-elevated/80 px-2.5 py-1 font-mono text-[10.5px] text-ink-secondary transition-colors hover:border-accent-border hover:text-accent-hover"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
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
                            className={`mt-0.5 font-serif text-lg italic leading-none tabular-nums ${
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
                        <div className="corner-ticks bg-grid-modern relative flex items-center justify-center overflow-hidden rounded-xl border border-border bg-bg/65 py-6">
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

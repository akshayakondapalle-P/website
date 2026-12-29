"use client";

import {
  BarChart3,
  Cpu,
  Database,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { skillPillars } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

const pillarIcons: LucideIcon[] = [
  Sparkles,
  Cpu,
  BarChart3,
  Database,
  Terminal,
];

function PillarWatermark({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      className="pointer-events-none absolute -right-3 -top-3 h-28 w-28 opacity-[0.14] transition-opacity duration-300 group-hover:opacity-[0.28]"
    >
      {index === 0 && (
        <g stroke="var(--accent-cyan)" strokeWidth="1" fill="none">
          <circle cx="66" cy="40" r="3" fill="var(--accent)" />
          <circle cx="96" cy="56" r="2.5" fill="var(--accent-cyan)" />
          <circle cx="72" cy="82" r="3" fill="var(--accent)" />
          <circle cx="42" cy="64" r="2.5" fill="var(--accent-cyan)" />
          <circle cx="88" cy="24" r="2" fill="var(--accent-cyan)" />
          <path d="M 66 40 L 96 56 L 72 82 L 42 64 Z M 66 40 L 88 24 L 96 56 M 66 40 L 72 82" />
        </g>
      )}
      {index === 1 && (
        <g stroke="var(--accent-hover)" strokeWidth="1" fill="none">
          <rect x="34" y="28" width="54" height="14" rx="4" />
          <rect x="34" y="52" width="54" height="14" rx="4" />
          <rect x="34" y="76" width="54" height="14" rx="4" />
          <path
            d="M 88 35 C 106 35, 106 83, 88 83 M 34 59 C 16 59, 16 35, 34 35"
            stroke="var(--accent-cyan)"
          />
        </g>
      )}
      {index === 2 && (
        <g stroke="var(--accent-cyan)" strokeWidth="1.2" fill="none">
          <path d="M 16 86 C 36 86, 44 26, 62 26 C 80 26, 88 86, 108 86" />
          <line x1="16" y1="86" x2="108" y2="86" stroke="var(--border-strong)" />
          {[
            [36, 74],
            [50, 48],
            [62, 26],
            [74, 44],
            [90, 72],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.2" fill="var(--accent)" stroke="none" />
          ))}
        </g>
      )}
      {index === 3 && (
        <g stroke="var(--accent-hover)" strokeWidth="1.1" fill="none">
          <ellipse cx="62" cy="34" rx="34" ry="11" />
          <path d="M 28 34 V 58 C 28 64, 96 64, 96 58 V 34" />
          <path d="M 28 58 V 82 C 28 88, 96 88, 96 82 V 58" stroke="var(--accent-cyan)" />
        </g>
      )}
      {index === 4 && (
        <g stroke="var(--accent-cyan)" strokeWidth="1.1" fill="none">
          <path d="M 42 36 L 26 60 L 42 84 M 80 36 L 96 60 L 80 84" />
          <circle cx="61" cy="60" r="10" stroke="var(--accent)" />
          <circle cx="61" cy="60" r="3" fill="var(--accent-cyan)" stroke="none" />
        </g>
      )}
    </svg>
  );
}

function StackTierArchitectureSvg() {
  const tiers = [
    {
      y: 16,
      label: "INTERFACE",
      tools: "Streamlit · Gradio · Plotly",
      core: false,
    },
    {
      y: 80,
      label: "INTELLIGENCE",
      tools: "PyTorch · LangChain · Ollama",
      core: true,
    },
    {
      y: 144,
      label: "DATA CORE",
      tools: "DuckDB · FAISS · MySQL",
      core: false,
    },
  ];

  return (
    <div className="corner-ticks bg-grid-modern flex h-full items-center justify-center rounded-xl border border-border bg-bg/65 p-4">
      <svg
        viewBox="0 0 320 202"
        className="h-auto w-full max-w-[320px]"
        role="img"
        aria-label="Three-tier AI systems stack: Interface, Intelligence, and Data Core"
      >
        <defs>
          <linearGradient id="skills-tier-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--accent-cyan)" />
          </linearGradient>
          <filter id="skills-tier-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Vertical signal rails */}
        <path d="M 108 60 V 144" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 4" />
        <path d="M 212 60 V 144" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 4" />

        {/* Flowing vertical data photons */}
        <circle r="2.8" fill="var(--accent-cyan)" filter="url(#skills-tier-glow)" className="motion-reduce:hidden">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M 108 144 V 60" />
        </circle>
        <circle r="2.8" fill="var(--accent-hover)" filter="url(#skills-tier-glow)" className="motion-reduce:hidden">
          <animateMotion dur="2.6s" begin="1.1s" repeatCount="indefinite" path="M 212 60 V 144" />
        </circle>

        {tiers.map((tier) => (
          <g key={tier.label}>
            <rect
              x="20"
              y={tier.y}
              width="280"
              height="44"
              rx="10"
              fill={tier.core ? "var(--accent-soft)" : "var(--surface-elevated)"}
              stroke={tier.core ? "url(#skills-tier-grad)" : "var(--border-strong)"}
              strokeWidth={tier.core ? "1.5" : "1.15"}
            />
            <circle
              cx="38"
              cy={tier.y + 22}
              r="3"
              fill={tier.core ? "var(--accent-cyan)" : "var(--accent)"}
            />
            <text
              x="50"
              y={tier.y + 19}
              fill={tier.core ? "var(--accent-hover)" : "var(--ink-muted)"}
              fontSize="8.2"
              fontWeight="700"
              letterSpacing="0.14em"
              fontFamily="var(--font-mono)"
            >
              {tier.label}
            </text>
            <text
              x="50"
              y={tier.y + 33}
              fill="var(--ink)"
              fontSize="10.2"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              {tier.tools}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="capabilities" className="section-divider-glow border-b border-border bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <SectionHeader
          index="03"
          eyebrow="Tech Stack"
          title="Capabilities"
          italicTitle="& Tooling"
          description="Core frameworks, research stacks, and analytical tools spanning GenAI to OLAP warehousing."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillPillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx] ?? Terminal;
            const isWide = idx === skillPillars.length - 1;

            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.04,
                  ease: "easeOut",
                }}
                className={isWide ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <SpotlightCard className="group h-full rounded-2xl p-6">
                  <PillarWatermark index={idx} />

                  {isWide ? (
                    <div className="relative z-10 grid h-full grid-cols-1 items-center gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-hover">
                              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                            </span>
                            <span className="font-serif text-lg italic text-ink-muted tabular-nums">
                              {pillar.index}
                            </span>
                          </div>
                          <span className="rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[10px] text-ink-muted tabular-nums">
                            {String(pillar.skills.length).padStart(2, "0")} tools
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                          {pillar.description}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {pillar.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full border border-border bg-surface-elevated/80 px-3 py-1 text-xs text-ink-secondary transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-hover"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-5">
                        <StackTierArchitectureSvg />
                      </div>
                    </div>
                  ) : (
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                              idx % 2 === 0
                                ? "border-accent-border bg-accent-soft text-accent-hover"
                                : "border-border-strong bg-surface-elevated text-accent-cyan"
                            }`}
                          >
                            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                          </span>
                          <span className="font-serif text-lg italic text-ink-muted tabular-nums">
                            {pillar.index}
                          </span>
                        </div>
                        <span className="rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[10px] text-ink-muted tabular-nums">
                          {String(pillar.skills.length).padStart(2, "0")} tools
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        {pillar.description}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {pillar.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-border bg-surface-elevated/80 px-3 py-1 text-xs text-ink-secondary transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-hover"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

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
import { useState } from "react";
import { skillPillars } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

const pillarIcons: LucideIcon[] = [
  Sparkles,
  Cpu,
  BarChart3,
  Database,
  Terminal,
];

const shortLabels = [
  "GenAI & LLMs",
  "Deep Learning",
  "Data Science",
  "Databases",
  "Tools & Languages",
];

export function SkillsSection() {
  const [focusedIndex, setFocusedIndex] = useState<string>("all");

  return (
    <section id="capabilities" className="border-b border-border bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent-hover">
              Tech Stack
            </span>
            <h2 className="heading-balance mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
              Capabilities &amp; Tooling
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Highlight capability pillar"
            className="inline-flex flex-wrap gap-1 rounded-full border border-border bg-surface/80 p-1 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={focusedIndex === "all"}
              onClick={() => setFocusedIndex("all")}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                focusedIndex === "all"
                  ? "bg-ink text-bg"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              All
            </button>
            {skillPillars.map((pillar, idx) => {
              const isActive = focusedIndex === pillar.index;
              return (
                <button
                  key={pillar.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFocusedIndex(pillar.index)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-accent-soft text-accent-hover"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {shortLabels[idx] ?? pillar.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillPillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx] ?? Terminal;
            const isHighlighted =
              focusedIndex === "all" || focusedIndex === pillar.index;
            const isSelected = focusedIndex === pillar.index;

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
                className={`${
                  idx === skillPillars.length - 1
                    ? "md:col-span-2 lg:col-span-2"
                    : ""
                } transition-opacity duration-200 ${
                  isHighlighted ? "opacity-100" : "opacity-35"
                }`}
              >
                <SpotlightCard
                  className={`h-full rounded-3xl p-6 ${
                    isSelected ? "border-accent-border" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-sm"
                      style={{
                        background:
                          idx % 2 === 0
                            ? "linear-gradient(135deg, var(--accent) 0%, var(--accent-cyan) 100%)"
                            : "linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent) 100%)",
                      }}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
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
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

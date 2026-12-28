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

export function SkillsSection() {
  const [focusedIndex, setFocusedIndex] = useState<string>("all");

  return (
    <section id="capabilities" className="border-b border-border bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-border pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted tabular-nums">
              04 / Capabilities
            </div>
            <h2 className="heading-balance mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Technical Matrix
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-secondary">
            Depth across modern Generative AI infrastructure paired with disciplined statistical modeling and OLAP data engineering.
          </p>
        </div>

        {/* Interactive pillar focus bar */}
        <div
          role="tablist"
          aria-label="Highlight capability pillar"
          className="mb-6 flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={focusedIndex === "all"}
            onClick={() => setFocusedIndex("all")}
            className={`rounded-md border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
              focusedIndex === "all"
                ? "border-ink bg-ink text-bg"
                : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
            }`}
          >
            All Pillars
          </button>
          {skillPillars.map((pillar) => {
            const isActive = focusedIndex === pillar.index;
            return (
              <button
                key={pillar.index}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFocusedIndex(pillar.index)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                {pillar.title}
              </button>
            );
          })}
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
                initial={{ opacity: 0, y: 12 }}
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
                  isHighlighted ? "opacity-100" : "opacity-45"
                }`}
              >
                <SpotlightCard
                  className={`h-full rounded-xl p-6 ${
                    isSelected ? "border-accent" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-accent-border bg-accent-soft text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] font-medium text-accent tabular-nums">
                        {pillar.index}
                      </span>
                    </div>
                    <span className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-[10px] text-ink-muted tabular-nums">
                      {String(pillar.skills.length).padStart(2, "0")} skills
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-medium text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pillar.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border bg-bg px-2.5 py-1 text-xs text-ink-secondary transition-colors hover:border-accent-border hover:bg-accent-soft/60 hover:text-accent"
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

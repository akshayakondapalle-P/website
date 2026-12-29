"use client";

import { CheckCircle2, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import type { ProjectItem } from "@/data/portfolio";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface/95 shadow-2xl shadow-black/50 backdrop-blur-2xl"
          >
            {/* Subtle top accent hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none h-[2px] w-full shrink-0"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, var(--accent) 30%, var(--accent-cyan) 70%, transparent 100%)",
              }}
            />
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border bg-bg/70 px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted tabular-nums">
                  <span>System {project.index}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-accent-hover">
                    {project.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.period}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface-elevated text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 overflow-y-auto px-6 py-6 sm:px-8">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-border bg-surface-elevated/85 px-4 py-3.5"
                  >
                    <div className="font-serif text-2xl font-normal leading-none text-ink tabular-nums">
                      {m.value}
                    </div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
                  Problem Context
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {project.problem}
                </p>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
                  System Architecture
                </h4>
                <ArchitectureDiagram
                  key={project.diagramId}
                  diagramId={project.diagramId}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
                    Engineering Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.architectureNotes.map((note, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                      >
                        <span className="mt-0.5 font-mono text-[11px] font-medium text-accent-hover tabular-nums">
                          0{idx + 1}
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
                    Validated Outcomes
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.outcomes.map((outcome, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-border pt-5">
                <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
                  Technologies &amp; Domain
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {t}
                    </span>
                  ))}
                  <span className="rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent-hover">
                    {project.domain}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

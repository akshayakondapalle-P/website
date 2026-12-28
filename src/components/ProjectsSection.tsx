"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const countFor = (id: ProjectCategory) =>
    id === "all"
      ? projects.length
      : projects.filter((p) => p.category === id).length;

  return (
    <section id="projects" className="border-b border-border bg-surface-muted/35">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-border pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              03 / Selected Systems
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
              Research &amp; Engineering Work
            </h2>
            <p className="mt-2 max-w-xl text-sm text-ink-secondary">
              Select any system below to open an architectural deep-dive with an interactive schematic and validated metrics.
            </p>
          </div>

          {/* Filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5"
          >
            {projectCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "border-ink bg-ink text-bg"
                      : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-bg/75" : "text-ink-muted"
                    }`}
                  >
                    {countFor(cat.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project cards grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isWide =
                activeCategory === "all" &&
                filteredProjects.length % 2 === 1 &&
                idx === 0;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className={`group flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong ${
                    isWide ? "md:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                        <span className="font-medium text-accent">
                          {project.index}
                        </span>
                        <span aria-hidden="true">/</span>
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.period}</span>
                      </div>
                      <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium whitespace-nowrap text-accent">
                        {project.highlightMetric}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-medium tracking-[-0.015em] text-ink transition-colors group-hover:text-accent">
                      {project.title}
                    </h3>
                    <div className="mt-1 text-xs font-medium text-ink-muted">
                      {project.subtitle}
                    </div>

                    <p
                      className={`mt-3 text-sm leading-relaxed text-ink-secondary ${
                        isWide ? "max-w-3xl" : ""
                      }`}
                    >
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-4 border-t border-border pt-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, isWide ? 6 : 4).map((t) => (
                        <span
                          key={t}
                          className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                        >
                          {t}
                        </span>
                      ))}
                      {project.tech.length > (isWide ? 6 : 4) && (
                        <span className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                          +{project.tech.length - (isWide ? 6 : 4)}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap font-mono text-xs font-medium text-ink transition-colors hover:text-accent sm:self-auto"
                    >
                      Inspect Architecture
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

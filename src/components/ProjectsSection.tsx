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
import { ProjectVisualPreview } from "./ProjectVisualPreview";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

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
    <section id="projects" className="section-divider-glow border-b border-border bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <SectionHeader
          index="02"
          eyebrow="Featured Work"
          title="Selected"
          italicTitle="AI Systems"
          rightSlot={
            /* Floating rounded-full segmented filter pill bar */
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap gap-1 self-start rounded-full border border-border bg-surface/85 p-1 backdrop-blur-md lg:self-auto"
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
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-bg"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full bg-ink"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                    <span
                      className={`relative z-10 font-mono text-[10px] tabular-nums ${
                        isActive ? "text-bg/75" : "text-ink-muted"
                      }`}
                    >
                      {countFor(cat.id)}
                    </span>
                  </button>
                );
              })}
            </div>
          }
        />

        {/* Modern Bento Grid */}
        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isFeatured =
                activeCategory === "all" &&
                filteredProjects.length % 2 === 1 &&
                idx === 0;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={isFeatured ? "md:col-span-2" : ""}
                >
                  <SpotlightCard className="group h-full rounded-2xl">
                    <div
                      className={
                        isFeatured
                          ? "grid h-full grid-cols-1 lg:grid-cols-12"
                          : "flex h-full flex-col"
                      }
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Inspect ${project.title} architecture`}
                        className={`relative block w-full overflow-hidden text-left focus-visible:outline-offset-[-2px] ${isFeatured
                          ? "border-b border-border lg:col-span-6 lg:border-b-0 lg:border-r"
                          : "border-b border-border"
                          }`}
                      >
                        {isFeatured && (
                          <span className="pointer-events-none absolute left-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-surface/85 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-accent-hover backdrop-blur-md">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-accent-cyan"
                              aria-hidden="true"
                            />
                            Featured Case Study
                          </span>
                        )}
                        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                          <ProjectVisualPreview
                            diagramId={project.diagramId}
                            compact={!isFeatured}
                          />
                        </div>
                      </button>

                      <div
                        className={`flex flex-1 flex-col justify-between p-6 ${isFeatured ? "lg:col-span-6 lg:p-8" : ""
                          }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                              <span className="text-accent-hover">
                                {project.index}
                              </span>{" "}
                              · {project.categoryLabel} · {project.period}
                            </span>
                            <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium whitespace-nowrap text-accent-hover tabular-nums">
                              {project.highlightMetric}
                            </span>
                          </div>

                          <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent-hover">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-ink-muted">
                            {project.subtitle}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-6 flex flex-col gap-4 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tech
                              .slice(0, isFeatured ? 4 : 3)
                              .map((t) => (
                                <span
                                  key={t}
                                  className="rounded-full border border-border bg-surface-elevated/80 px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary"
                                >
                                  {t}
                                </span>
                              ))}
                            {project.tech.length > (isFeatured ? 4 : 3) && (
                              <span className="rounded-full border border-border bg-surface-elevated/80 px-2 py-0.5 font-mono text-[10px] text-ink-muted tabular-nums">
                                +{project.tech.length - (isFeatured ? 4 : 3)}
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-full border border-border-strong bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-hover sm:self-auto"
                          >
                            Inspect Architecture
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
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

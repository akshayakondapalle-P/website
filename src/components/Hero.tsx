"use client";

import { ArrowRight, ArrowUpRight, Check, Copy, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { LatentFieldCanvas, type ManifoldMode } from "./LatentFieldCanvas";
import { ResumeMenu } from "./ResumeMenu";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { SpotlightCard } from "./SpotlightCard";

const lenses: {
  id: ManifoldMode;
  label: string;
  telemetry: string;
  manifoldTag: string;
}[] = [
  {
    id: "rag",
    label: "LLMs & RAG",
    telemetry: "Multi-LLM Routing · BGE + FAISS · Local Qwen2.5-3B Judge",
    manifoldTag: "S²⁵⁵",
  },
  {
    id: "multimodal",
    label: "Multimodal ViT",
    telemetry: "ViT-B/16 + GPT-2 Prefix Conditioning · S²⁵⁵ WGAN-GP SupCon",
    manifoldTag: "ViT×GPT",
  },
  {
    id: "olap",
    label: "DuckDB OLAP",
    telemetry: "Embedded Columnar SQL · Churn ML · Streamlit BI Dashboards",
    manifoldTag: "OLAP³",
  },
];

export function Hero() {
  const [copied, setCopied] = useState(false);
  const [activeLens, setActiveLens] = useState(0);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const currentLens = lenses[activeLens] ?? lenses[0];

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-border bg-bg pb-16 pt-28 sm:pb-20 sm:pt-36"
    >
      {/* Atmospheric aurora dome */}
      <div
        aria-hidden="true"
        className="bg-aurora pointer-events-none absolute inset-x-0 top-0 h-[620px]"
      />
      {/* Masked architectural grid */}
      <div
        aria-hidden="true"
        className="bg-grid-modern mask-radial-fade pointer-events-none absolute inset-0"
      />
      {/* Orbital Vector Arcs SVG Backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-x-0 top-0 h-[680px] w-full opacity-75"
      >
        <defs>
          <linearGradient id="hero-orb-grad-a" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="48%" stopColor="var(--accent)" stopOpacity="0.45" />
            <stop offset="78%" stopColor="var(--accent-cyan)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--accent-cyan)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hero-orb-grad-b" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--accent-cyan)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
          <filter id="hero-orb-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Concentric sweeping ellipses */}
        <ellipse
          cx="1020"
          cy="310"
          rx="520"
          ry="190"
          transform="rotate(-14 1020 310)"
          fill="none"
          stroke="url(#hero-orb-grad-a)"
          strokeWidth="1"
        />
        <ellipse
          cx="1020"
          cy="310"
          rx="680"
          ry="260"
          transform="rotate(-14 1020 310)"
          fill="none"
          stroke="var(--border)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <path
          id="hero-orb-path-1"
          d="M 220 560 Q 740 80 1320 260"
          fill="none"
          stroke="url(#hero-orb-grad-b)"
          strokeWidth="1"
        />

        {/* Subtle coordinate crosshairs */}
        {[
          [260, 148],
          [740, 196],
          [1235, 165],
          [1160, 512],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`} stroke="var(--border-strong)" strokeWidth="1" opacity="0.65">
            <line x1={x - 5} y1={y} x2={x + 5} y2={y} />
            <line x1={x} y1={y - 5} x2={x} y2={y + 5} />
          </g>
        ))}

        {/* Two slow gliding orbital beacons */}
        <circle r="3" fill="var(--accent-cyan)" filter="url(#hero-orb-glow)" className="motion-reduce:hidden">
          <animateMotion
            dur="18s"
            repeatCount="indefinite"
            path="M 220 560 Q 740 80 1320 260"
          />
        </circle>
        <circle r="2.5" fill="var(--accent-hover)" filter="url(#hero-orb-glow)" className="motion-reduce:hidden">
          <animateMotion
            dur="22s"
            begin="-7s"
            repeatCount="indefinite"
            path="M 516 436 A 520 190 -14 1 1 1524 184 A 520 190 -14 1 1 516 436"
          />
        </circle>
      </svg>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Asymmetric 12-Column Editorial Flagship Spread */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns — Editorial Identity & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Status cluster */}
            <div className="mb-7 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/85 px-3.5 py-1 text-xs font-medium text-ink-secondary backdrop-blur-md">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-pulse-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {profile.availability}
              </span>
              <span className="hidden items-center gap-1 rounded-full border border-border bg-surface/70 px-3 py-1 text-xs text-ink-muted sm:inline-flex">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                Amaravati, India
              </span>
            </div>

            {/* Editorial eyebrow */}
            <div className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent-hover">
              {profile.institution}
            </div>

            {/* Sculptural triple-stack headline */}
            <h1 className="heading-balance">
              <span className="block font-display text-5xl font-bold leading-[0.98] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4.5rem]">
                {profile.name}
              </span>
              <span className="mt-3 block font-display text-3xl font-medium leading-[1.08] tracking-[-0.025em] text-ink-secondary sm:text-4xl lg:text-[2.95rem]">
                Building{" "}
                <span className="text-gradient-accent font-serif font-normal italic tracking-[-0.01em]">
                  intelligent AI
                </span>{" "}
                &amp; data systems.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {profile.tagline}
            </p>

            {/* Primary action row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-bg shadow-lg shadow-black/15 transition-opacity hover:opacity-90"
              >
                Explore Systems
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <ResumeMenu variant="secondary" align="left" />

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-2.5 font-mono text-xs text-ink-secondary backdrop-blur-md transition-colors hover:border-border-strong hover:text-ink"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-emerald-500"
                      aria-hidden="true"
                    />
                    <span className="text-emerald-500">Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Clean inline profile links */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5 text-xs">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:text-accent-hover"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-ink-muted transition-colors group-hover:text-accent-hover" />
                {profile.githubHandle}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <span
                className="hidden h-3.5 w-px bg-border-strong sm:inline-block"
                aria-hidden="true"
              />
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:text-accent-hover"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-ink-muted transition-colors group-hover:text-accent-hover" />
                LinkedIn Profile
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Right 5 Columns — Architectural Neural Manifold Instrument Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="border-beam-frame">
              <div className="rounded-[15px] bg-bg">
                <SpotlightCard className="corner-ticks rounded-[15px]">
              <div className="flex flex-col">
                {/* Instrument top chrome */}
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-accent-cyan animate-pulse-soft"
                      aria-hidden="true"
                    />
                    <span>akshaya.ai // manifold</span>
                  </div>
                  <span className="rounded-full border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-accent-hover">
                    {currentLens.manifoldTag}
                  </span>
                </div>

                {/* Live morphing 3D manifold viewport */}
                <div className="relative h-72 overflow-hidden sm:h-80 lg:h-[360px]">
                  <LatentFieldCanvas
                    mode={currentLens.id}
                    className="absolute inset-0"
                  />
                  {/* Subtle top/bottom vignette for overlay legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, color-mix(in srgb, var(--surface) 28%, transparent) 0%, transparent 28%, transparent 66%, color-mix(in srgb, var(--surface) 82%, transparent) 100%)",
                    }}
                  />

                  {/* Overlaid monogram / identity badge */}
                  <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2.5">
                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border-strong bg-surface/90 shadow-md backdrop-blur-md">
                      {profile.avatarUrl ? (
                        <Image
                          src={profile.avatarUrl}
                          alt={profile.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                          priority
                        />
                      ) : (
                        <span
                          className="flex h-full w-full items-center justify-center font-mono text-xs font-semibold text-white"
                          style={{
                            background:
                              "linear-gradient(135deg, var(--accent) 0%, var(--accent-cyan) 100%)",
                          }}
                        >
                          {profile.monogram}
                        </span>
                      )}
                    </div>
                    <div className="rounded-xl border border-border bg-surface/80 px-3 py-1 backdrop-blur-md">
                      <div className="font-display text-xs font-semibold text-ink">
                        {profile.shortName}
                      </div>
                      <div className="font-mono text-[9.5px] text-ink-muted">
                        M.Tech AI &amp; ML
                      </div>
                    </div>
                  </div>

                  {/* Interactive focus lens switcher pills */}
                  <div
                    role="tablist"
                    aria-label="System focus lens"
                    className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5"
                  >
                    {lenses.map((lens, idx) => {
                      const isActive = idx === activeLens;
                      return (
                        <button
                          key={lens.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveLens(idx)}
                          className={`relative rounded-full border px-3 py-1 font-mono text-[10px] font-medium backdrop-blur-md transition-colors ${
                            isActive
                              ? "border-accent-border text-accent-hover"
                              : "border-border bg-surface/80 text-ink-secondary hover:border-border-strong hover:text-ink"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="hero-lens-pill"
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 34,
                              }}
                              className="absolute inset-0 rounded-full bg-accent-soft"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{lens.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Telemetry status bar */}
                <div className="flex items-center justify-between gap-3 border-t border-border bg-surface-muted/60 px-4 py-3 font-mono text-[10.5px] text-ink-secondary">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentLens.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: "easeOut" }}
                      className="truncate"
                    >
                      {currentLens.telemetry}
                    </motion.span>
                  </AnimatePresence>
                  <span className="shrink-0 text-[9.5px] uppercase tracking-[0.12em] text-ink-muted">
                    DRAG / HOVER
                  </span>
                </div>
              </div>
                </SpotlightCard>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Architectural Metric Ledger */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
          className="mt-12"
        >
          <SpotlightCard className="rounded-2xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border">
              {profile.highlights.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`flex flex-col justify-between p-5 sm:p-6 ${
                    idx >= 2 ? "border-t border-border lg:border-t-0" : ""
                  } ${
                    idx % 2 === 1 ? "border-l border-border lg:border-l-0" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted tabular-nums">
                      0{idx + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        background:
                          idx % 2 === 0 ? "var(--accent)" : "var(--accent-cyan)",
                      }}
                    />
                  </div>
                  <div className="mt-4">
                    <div className="font-serif text-3xl font-normal leading-none tracking-[-0.02em] text-ink tabular-nums sm:text-4xl">
                      {metric.value}
                    </div>
                    <div className="mt-2 text-xs font-medium text-ink-secondary">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-ink-muted">
                      {metric.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}

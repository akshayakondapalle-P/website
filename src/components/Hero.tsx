"use client";

import { ArrowRight, ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { LatentFieldCanvas } from "./LatentFieldCanvas";
import { ResumeMenu } from "./ResumeMenu";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { SpotlightCard } from "./SpotlightCard";

const lenses = [
  {
    id: "rag",
    label: "LLMs & RAG",
    telemetry: "Multi-LLM Routing · BGE + FAISS · Local Qwen2.5-3B Judge",
  },
  {
    id: "multimodal",
    label: "Multimodal ViT",
    telemetry: "ViT-B/16 + GPT-2 Prefix Conditioning · S²⁵⁵ WGAN-GP SupCon",
  },
  {
    id: "olap",
    label: "DuckDB OLAP",
    telemetry: "Embedded Columnar SQL · Churn ML · Streamlit BI Dashboards",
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
      className="relative overflow-x-clip border-b border-border bg-bg pb-20 pt-28 sm:pb-24 sm:pt-36"
    >
      {/* Atmospheric aurora dome */}
      <div
        aria-hidden="true"
        className="bg-aurora pointer-events-none absolute inset-x-0 top-0 h-[560px]"
      />
      {/* Masked modern architectural grid */}
      <div
        aria-hidden="true"
        className="bg-grid-modern mask-radial-fade pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Display Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* Top live status pill cluster */}
          <div className="mb-7 flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/80 px-3.5 py-1 text-xs font-medium text-ink-secondary backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-pulse-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 font-mono text-[11px] font-medium text-accent-hover backdrop-blur-md">
              {profile.institution}
            </span>
            <span className="hidden items-center gap-1 rounded-full border border-border bg-surface/65 px-3 py-1 text-xs text-ink-muted sm:inline-flex">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              Amaravati, India
            </span>
          </div>

          <h1 className="heading-balance font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            <span className="text-gradient-hero block">{profile.name}</span>
            <span className="text-gradient-accent mt-2 block text-3xl font-semibold tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              Building Intelligent AI &amp; Data Systems.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {profile.tagline}
          </p>

          {/* Modern rounded-full CTA bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-bg shadow-lg shadow-black/15 transition-opacity hover:opacity-90"
            >
              Explore Projects
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <ResumeMenu variant="secondary" align="left" />

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/75 px-4 py-2.5 font-mono text-xs text-ink-secondary backdrop-blur-md transition-colors hover:border-border-strong hover:text-ink"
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
        </motion.div>

        {/* Bento Command Deck */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-12"
        >
          {/* Left Bento Tile — Interactive AI Systems Canvas */}
          <SpotlightCard className="rounded-2xl lg:col-span-7">
            <div className="flex h-full flex-col">
              {/* Minimal app window chrome */}
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                  </span>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted transition-colors hover:text-accent-hover"
                  >
                    {profile.githubHandle}
                    <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                  </a>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-hover">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent-cyan"
                    aria-hidden="true"
                  />
                  Interactive
                </span>
              </div>

              {/* Live 3D latent manifold viewport */}
              <div className="relative h-64 overflow-hidden sm:h-72">
                <LatentFieldCanvas className="absolute inset-0" />

                {/* Overlaid identity badge */}
                <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-3">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border-strong bg-surface/90 shadow-md backdrop-blur-md">
                    {profile.avatarUrl ? (
                      <Image
                        src={profile.avatarUrl}
                        alt={profile.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                        priority
                      />
                    ) : (
                      <span
                        className="flex h-full w-full items-center justify-center font-mono text-sm font-semibold text-white"
                        style={{
                          background:
                            "linear-gradient(135deg, var(--accent) 0%, var(--accent-cyan) 100%)",
                        }}
                      >
                        {profile.monogram}
                      </span>
                    )}
                  </div>
                  <div className="rounded-xl border border-border bg-surface/75 px-3 py-1.5 backdrop-blur-md">
                    <div className="font-display text-sm font-semibold text-ink">
                      {profile.name}
                    </div>
                    <div className="font-mono text-[10px] text-ink-muted">
                      M.Tech AI &amp; ML Candidate
                    </div>
                  </div>
                </div>

                {/* Interactive focus lens pills */}
                <div
                  role="tablist"
                  aria-label="System focus lens"
                  className="absolute bottom-4 left-5 flex flex-wrap gap-1.5"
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
                        className={`rounded-full border px-3 py-1 font-mono text-[10.5px] font-medium backdrop-blur-md transition-colors ${
                          isActive
                            ? "border-accent-border bg-accent-soft text-accent-hover"
                            : "border-border bg-surface/75 text-ink-secondary hover:border-border-strong hover:text-ink"
                        }`}
                      >
                        {lens.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Telemetry status bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface-muted/50 px-5 py-3 font-mono text-[11px] text-ink-secondary">
                <span className="truncate">{currentLens.telemetry}</span>
                <span className="text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  S²⁵⁵
                </span>
              </div>
            </div>
          </SpotlightCard>

          {/* Right Bento Stack — 2×2 Metrics + Profile Links */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="grid flex-1 grid-cols-2 gap-4">
              {profile.highlights.map((metric, idx) => (
                <SpotlightCard
                  key={metric.label}
                  className="flex flex-col justify-between rounded-2xl p-5"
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
                    <div className="font-display text-2xl font-bold tracking-tight text-ink tabular-nums sm:text-3xl">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-ink-secondary">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-ink-muted">
                      {metric.detail}
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <SpotlightCard className="rounded-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 text-xs sm:px-5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:text-accent-hover"
                >
                  <GitHubIcon className="h-3.5 w-3.5 text-accent-hover" />
                  GitHub
                  <ArrowUpRight
                    className="h-3 w-3 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <span className="h-3.5 w-px bg-border-strong" aria-hidden="true" />
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:text-accent-hover"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 text-accent-hover" />
                  LinkedIn
                  <ArrowUpRight
                    className="h-3 w-3 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <span className="h-3.5 w-px bg-border-strong" aria-hidden="true" />
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:text-accent-hover"
                >
                  <Mail className="h-3.5 w-3.5 text-accent-hover" aria-hidden="true" />
                  Email
                  <ArrowUpRight
                    className="h-3 w-3 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </SpotlightCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

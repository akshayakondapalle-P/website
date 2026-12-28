"use client";

import { ArrowRight, ArrowUpRight, Check, Copy, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { LatentFieldCanvas } from "./LatentFieldCanvas";
import { ResumeMenu } from "./ResumeMenu";
import { SpotlightCard } from "./SpotlightCard";

export function Hero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-border bg-bg"
    >
      {/* Masked architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="editorial-dots hero-mask pointer-events-none absolute inset-0"
      />
      {/* Soft radial cobalt atmospheric wash behind dossier */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[6%] h-[420px] w-full max-w-[520px] rounded-full blur-3xl"
        style={{ background: "var(--ambient-glow)" }}
      />

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24 lg:py-28">
        {/* Subtle Swiss corner registration marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-6 hidden select-none font-mono text-xs text-border-strong sm:inline"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-6 hidden select-none font-mono text-xs text-border-strong sm:inline"
        >
          +
        </span>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column — Editorial narrative */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted tabular-nums">
                01 / Overview
              </span>
              <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-pulse-soft absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {profile.institution}
              </span>
            </div>

            <h1 className="heading-balance font-serif text-4xl font-medium leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {profile.name}
              <span className="mt-3 block text-2xl font-normal italic leading-[1.18] tracking-normal text-accent sm:text-3xl lg:text-4xl">
                Generative AI &amp; Data Systems Engineer
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {profile.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-bg shadow-sm transition-colors hover:border-accent hover:bg-accent"
              >
                Inspect Systems
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <ResumeMenu variant="secondary" align="left" />

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2.5 font-mono text-xs text-ink-secondary transition-colors hover:border-accent hover:text-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span className="text-accent">Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {profile.location}
              </span>
              <span className="font-mono text-[11px]">
                {profile.availability}
              </span>
            </div>
          </motion.div>

          {/* Right column — Editorial Research Dossier Card with Interactive Latent Field */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            aria-label="Profile dossier"
            className="lg:col-span-5"
          >
            <SpotlightCard className="rounded-2xl">
              {/* Interactive hyperspherical latent manifold window */}
              <div className="relative h-52 overflow-hidden border-b border-border bg-surface-muted/40">
                <LatentFieldCanvas className="absolute inset-0" />

                {/* Top live caption pill */}
                <div className="pointer-events-none absolute left-4 right-4 top-3.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface/85 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-secondary backdrop-blur-sm">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    S²⁵⁵ Latent Space
                  </span>
                  <span className="rounded border border-border bg-surface/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted backdrop-blur-sm">
                    Interactive
                  </span>
                </div>

                {/* Overlaid identity lockup */}
                <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-end gap-4">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border-strong bg-surface shadow-sm">
                    {profile.avatarUrl ? (
                      <Image
                        src={profile.avatarUrl}
                        alt={profile.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                        priority
                      />
                    ) : (
                      <svg
                        viewBox="0 0 64 64"
                        className="h-full w-full"
                        role="img"
                        aria-label="KA monogram emblem"
                      >
                        <rect width="64" height="64" fill="var(--surface)" />
                        <rect
                          x="6"
                          y="6"
                          width="52"
                          height="52"
                          rx="6"
                          fill="var(--accent-soft)"
                          stroke="var(--accent-border)"
                          strokeWidth="1"
                        />
                        <text
                          x="32"
                          y="39"
                          textAnchor="middle"
                          fill="var(--accent)"
                          fontFamily="var(--font-serif)"
                          fontSize="22"
                          fontWeight="500"
                          letterSpacing="0.06em"
                        >
                          {profile.monogram}
                        </text>
                      </svg>
                    )}
                  </div>

                  <div className="min-w-0 rounded-lg border border-border/80 bg-surface/85 px-3 py-2 backdrop-blur-md">
                    <div className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-ink-muted">
                      Research Dossier
                    </div>
                    <div className="font-serif text-lg font-medium leading-tight text-ink">
                      {profile.name}
                    </div>
                  </div>
                </div>
              </div>

              {/* Focus badges row */}
              <div className="flex flex-wrap items-center gap-1.5 border-b border-border bg-bg/60 px-5 py-3">
                {profile.focusBadges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-md border border-border bg-surface px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink-secondary"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* 2×2 Hairline Metrics Grid */}
              <div className="grid grid-cols-2 divide-x divide-y divide-border">
                {profile.highlights.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`px-5 py-5 transition-colors hover:bg-surface-muted/45 ${
                      idx < 2 ? "border-t-0" : ""
                    }`}
                  >
                    <div className="font-mono text-xl font-medium tracking-tight text-ink tabular-nums">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-ink-secondary">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-ink-muted">
                      {metric.detail}
                    </div>
                  </div>
                ))}
              </div>

              {/* Dossier footer links */}
              <div className="flex items-center justify-between border-t border-border bg-surface-muted/50 px-5 py-3 text-xs">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-mono text-[11px] text-ink-secondary transition-colors hover:text-accent"
                >
                  {profile.githubHandle}
                  <ArrowUpRight
                    className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-mono text-[11px] text-ink-secondary transition-colors hover:text-accent"
                >
                  LinkedIn
                  <ArrowUpRight
                    className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </SpotlightCard>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

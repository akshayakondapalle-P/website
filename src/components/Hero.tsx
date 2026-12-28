"use client";

import { ArrowRight, Check, Copy, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { ResumeMenu } from "./ResumeMenu";

export function Hero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard unavailable
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative border-b border-border bg-bg"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column — Editorial narrative */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                01 / Overview
              </span>
              <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
                {profile.institution}
              </span>
            </div>

            <h1 className="font-serif text-[2.75rem] font-medium leading-[1.06] tracking-[-0.025em] text-ink sm:text-6xl lg:text-[4.15rem]">
              {profile.name}
              <span className="mt-2 block text-[1.9rem] font-normal italic leading-[1.16] text-accent sm:text-[2.45rem] lg:text-[2.65rem]">
                Generative AI &amp; Data Systems Engineer
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {profile.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md border border-ink bg-ink px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:border-accent hover:bg-accent"
              >
                Inspect Systems
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <ResumeMenu variant="secondary" align="left" />

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 font-mono text-xs text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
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

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.location}
              </span>
              <span className="font-mono text-[11px]">
                {profile.availability}
              </span>
            </div>
          </motion.div>

          {/* Right column — Editorial Dossier Card */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            aria-label="Profile dossier"
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm shadow-black/[0.03] dark:shadow-black/30">
              {/* Header band with drop-in headshot slot or geometric KA monogram */}
              <div className="editorial-grid relative border-b border-border px-6 py-7">
                <div className="flex items-center gap-5">
                  <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border-strong bg-bg">
                    {profile.avatarUrl ? (
                      <Image
                        src={profile.avatarUrl}
                        alt={profile.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                        priority
                      />
                    ) : (
                      <svg
                        viewBox="0 0 80 80"
                        className="h-full w-full"
                        role="img"
                        aria-label="KA monogram emblem"
                      >
                        <rect
                          x="0"
                          y="0"
                          width="80"
                          height="80"
                          fill="var(--surface)"
                        />
                        <path
                          d="M12 12H68M12 68H68M12 12V68M68 12V68"
                          stroke="var(--border-strong)"
                          strokeWidth="1"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="24"
                          fill="var(--accent-soft)"
                          stroke="var(--accent-border)"
                          strokeWidth="1"
                        />
                        <text
                          x="40"
                          y="46"
                          textAnchor="middle"
                          fill="var(--accent)"
                          fontFamily="var(--font-serif)"
                          fontSize="24"
                          fontWeight="500"
                          letterSpacing="0.06em"
                        >
                          {profile.monogram}
                        </text>
                      </svg>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      Research Dossier
                    </div>
                    <div className="mt-1 font-serif text-xl font-medium text-ink">
                      {profile.name}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {profile.focusBadges.map((badge) => (
                        <span
                          key={badge}
                          className="rounded border border-border bg-surface/90 px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 2×2 Hairline Metrics Grid */}
              <div className="grid grid-cols-2 divide-x divide-y divide-border">
                {profile.highlights.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`px-5 py-5 ${idx < 2 ? "border-t-0" : ""}`}
                  >
                    <div className="font-mono text-lg font-medium tracking-tight text-ink sm:text-xl">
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
              <div className="flex items-center justify-between border-t border-border bg-surface-muted/60 px-5 py-3 text-xs">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] text-ink-secondary transition-colors hover:text-accent"
                >
                  {profile.githubHandle} ↗
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] text-ink-secondary transition-colors hover:text-accent"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

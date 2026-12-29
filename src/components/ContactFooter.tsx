"use client";

import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { HarmonicWaveCanvas } from "./HarmonicWaveCanvas";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className="section-divider-glow bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        {/* Dramatic Aurora Closing CTA Banner */}
        <div className="corner-ticks glass-card relative overflow-hidden rounded-2xl px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* Upward aurora horizon glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 50% 108%, var(--ambient-glow), transparent 70%), radial-gradient(ellipse 45% 40% at 50% 102%, var(--ambient-cyan), transparent 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="bg-grid-modern mask-radial-fade pointer-events-none absolute inset-0 opacity-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <HarmonicWaveCanvas />
          </div>
          {/* Luminous Horizon Arc SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full sm:h-52"
          >
            <defs>
              <linearGradient id="footer-horizon-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
                <stop offset="30%" stopColor="var(--accent)" stopOpacity="0.6" />
                <stop offset="50%" stopColor="var(--accent-cyan)" stopOpacity="0.9" />
                <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.6" />
                <stop offset="100%" stopColor="var(--accent-cyan)" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="footer-horizon-fill" cx="50%" cy="100%" r="65%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
                <stop offset="55%" stopColor="var(--accent-cyan)" stopOpacity="0.06" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>
              <filter id="footer-horizon-glow" x="-10%" y="-40%" width="120%" height="180%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M -40 260 Q 600 90 1240 260 L 1240 260 L -40 260 Z"
              fill="url(#footer-horizon-fill)"
            />
            <path
              d="M -40 250 Q 600 84 1240 250"
              fill="none"
              stroke="url(#footer-horizon-stroke)"
              strokeWidth="1.5"
              filter="url(#footer-horizon-glow)"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent-hover">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="animate-pulse-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              Get In Touch
            </span>

            <h2 className="heading-balance font-display mt-5 text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-ink sm:text-5xl lg:text-6xl">
              Let&apos;s build{" "}
              <span className="text-gradient-accent font-serif font-normal italic tracking-[-0.01em]">
                what&apos;s next.
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ink-secondary sm:text-base">
              Open to Generative AI Engineering, Applied ML, and Data Analytics internships or full-time opportunities.
            </p>

            {/* Primary CTA buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-bg shadow-lg shadow-black/20 transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface-elevated/85 px-5 py-3 font-mono text-xs text-ink-secondary backdrop-blur-md transition-colors hover:border-accent-border hover:text-ink"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-emerald-500"
                      aria-hidden="true"
                    />
                    <span className="text-emerald-500">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>

            {/* Social + Dual-Track Resume Pills */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/80 px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-accent-border hover:text-ink"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-accent-hover" />
                LinkedIn
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/80 px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-accent-border hover:text-ink"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-accent-hover" />
                GitHub
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              {profile.resumes.map((resume) => (
                <a
                  key={resume.id}
                  href={resume.href}
                  download={resume.filename}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated/80 px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-accent-border hover:text-accent-hover"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  {resume.shortLabel} PDF
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Ultra-clean minimal footer colophon */}
        <div className="mt-10 flex flex-col justify-between gap-3 font-mono text-[11px] text-ink-muted sm:flex-row sm:items-center">
          <div>
            © 2026 {profile.name} · {profile.location}
          </div>
          <a href="#top" className="transition-colors hover:text-ink">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

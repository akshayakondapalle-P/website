"use client";

import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/portfolio";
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
    <footer id="contact" className="bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        {/* Dramatic Aurora Closing CTA Banner */}
        <div className="glass-card relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12 sm:py-20">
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

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent-hover">
              Get In Touch
            </span>

            <h2 className="heading-balance font-display mt-5 text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-ink sm:text-5xl lg:text-6xl">
              Let&apos;s build{" "}
              <span className="text-gradient-accent">what&apos;s next.</span>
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
                {profile.linkedinHandle}
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/80 px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-accent-border hover:text-ink"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-accent-hover" />
                {profile.githubHandle}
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
        <div className="mt-10 flex flex-col justify-between gap-4 font-mono text-[11px] text-ink-muted sm:flex-row sm:items-center">
          <div>
            © 2026 {profile.name} · {profile.location}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-ink"
            >
              Email
            </a>
            <a href="#top" className="transition-colors hover:text-ink">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

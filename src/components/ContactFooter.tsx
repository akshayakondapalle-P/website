"use client";

import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/portfolio";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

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

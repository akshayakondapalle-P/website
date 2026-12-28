"use client";

import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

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
        <SpotlightCard className="rounded-2xl">
          <div className="editorial-dots relative p-7 sm:p-10 lg:p-12">
            {/* Ambient radial glow in top corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl"
              style={{ background: "var(--ambient-glow)" }}
            />

            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted tabular-nums">
                  06 / Contact
                </div>
                <h2 className="heading-balance mt-3 font-serif text-3xl font-medium leading-[1.1] tracking-tight text-ink sm:text-5xl">
                  Let&apos;s build{" "}
                  <span className="italic text-accent">grounded</span> AI &amp;
                  data systems together.
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-secondary sm:text-base">
                  Available for Generative AI Engineering, Applied ML, and Data
                  Analytics internships or full-time opportunities. Reach out
                  directly via email or connect on LinkedIn and GitHub.
                </p>

                {/* Primary email actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-md border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-bg shadow-sm transition-colors hover:border-accent hover:bg-accent"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2.5 font-mono text-xs text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-accent"
                          aria-hidden="true"
                        />
                        <span className="text-accent">Copied to clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Profile & Resume Cards */}
              <div className="space-y-3 lg:col-span-5">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-lg border border-border bg-surface/95 px-5 py-4 transition-colors hover:border-accent"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-accent-border bg-accent-soft text-accent">
                      <LinkedInIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-medium text-ink">
                        LinkedIn
                      </div>
                      <div className="font-mono text-[11px] text-ink-muted">
                        {profile.linkedinHandle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-lg border border-border bg-surface/95 px-5 py-4 transition-colors hover:border-accent"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-accent-border bg-accent-soft text-accent">
                      <GitHubIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-medium text-ink">GitHub</div>
                      <div className="font-mono text-[11px] text-ink-muted">
                        {profile.githubHandle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <div className="rounded-lg border border-border bg-surface/95 p-4">
                  <div className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Direct Resume Downloads
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {profile.resumes.map((resume) => (
                      <a
                        key={resume.id}
                        href={resume.href}
                        download={resume.filename}
                        className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-bg px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        {resume.shortLabel} PDF
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Bottom colophon */}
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

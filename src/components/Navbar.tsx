"use client";

import { Download, Mail, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { ResumeMenu } from "./ResumeMenu";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#capabilities", id: "capabilities", label: "Stack" },
  { href: "#credentials", id: "credentials", label: "Credentials" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const sections = [...navLinks.map((l) => l.id), "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl rounded-2xl border border-border-strong bg-surface/75 shadow-lg shadow-black/15 backdrop-blur-2xl">
        <div className="flex h-14 items-center justify-between px-3 sm:px-4">
          {/* Brand lockup */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-ink transition-opacity hover:opacity-90"
          >
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-semibold tracking-wider text-white shadow-sm"
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, var(--accent-cyan) 100%)",
              }}
            >
              {profile.monogram}
            </span>
            <span className="font-display text-sm font-semibold tracking-tight">
              {profile.shortName}
            </span>
          </a>

          {/* Center nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-ink"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full border border-border-strong bg-surface-elevated"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in new tab)"
              title={profile.githubHandle}
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface-elevated/80 text-ink-secondary transition-colors hover:border-border-strong hover:text-ink lg:inline-flex"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in new tab)"
              title={profile.linkedinHandle}
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface-elevated/80 text-ink-secondary transition-colors hover:border-border-strong hover:text-ink lg:inline-flex"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
            <div className="hidden sm:block">
              <ResumeMenu variant="compact" align="right" />
            </div>
            <ThemeToggle />
            <a
              href="#contact"
              className="hidden rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-bg transition-opacity hover:opacity-90 sm:inline-flex"
            >
              Get in touch
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-elevated/80 text-ink-secondary transition-colors hover:text-ink md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu inside floating capsule */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="overflow-hidden border-t border-border md:hidden"
            >
              <div className="flex flex-col gap-1 p-3">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors hover:bg-surface-muted ${
                      activeId === link.id
                        ? "bg-accent-soft text-accent-hover"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink"
                >
                  Contact
                </a>
                <div className="mt-2 border-t border-border pt-2.5">
                  <div className="px-3 pb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Profiles
                  </div>
                  <div className="flex flex-wrap gap-2 px-3 pb-2">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink-secondary hover:border-accent-border hover:text-ink"
                    >
                      <GitHubIcon className="h-3.5 w-3.5 text-accent-hover" />
                      GitHub
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink-secondary hover:border-accent-border hover:text-ink"
                    >
                      <LinkedInIcon className="h-3.5 w-3.5 text-accent-hover" />
                      LinkedIn
                    </a>
                    <a
                      href={`mailto:${profile.email}`}
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink-secondary hover:border-accent-border hover:text-ink"
                    >
                      <Mail className="h-3.5 w-3.5 text-accent-hover" aria-hidden="true" />
                      Email
                    </a>
                  </div>
                </div>
                <div className="border-t border-border pt-2.5">
                  <div className="px-3 pb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Download Resumes
                  </div>
                  {profile.resumes.map((resume) => (
                    <a
                      key={resume.id}
                      href={resume.href}
                      download={resume.filename}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-accent-hover transition-colors hover:bg-accent-soft"
                    >
                      <Download
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      {resume.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

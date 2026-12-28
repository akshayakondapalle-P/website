"use client";

import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { ResumeMenu } from "./ResumeMenu";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Systems" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#credentials", label: "Credentials" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-ink transition-colors hover:text-accent"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-ink bg-ink font-mono text-xs font-medium tracking-wider text-bg transition-colors group-hover:border-accent group-hover:bg-accent">
            {profile.monogram}
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:inline">
            {profile.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-secondary transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ResumeMenu variant="compact" align="right" />
          </div>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-ink-secondary transition-colors hover:text-ink md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-surface md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 border-t border-border pt-3">
                <div className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Download Resumes
                </div>
                {profile.resumes.map((resume) => (
                  <a
                    key={resume.id}
                    href={resume.href}
                    download={resume.filename}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent-soft"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {resume.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

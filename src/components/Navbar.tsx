"use client";

import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { ResumeMenu } from "./ResumeMenu";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#projects", id: "projects", label: "Systems" },
  { href: "#capabilities", id: "capabilities", label: "Capabilities" },
  { href: "#credentials", id: "credentials", label: "Credentials" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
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
    <header className="sticky top-0 z-40 border-b border-border bg-bg/82 backdrop-blur-xl">
      {/* 2px cobalt scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="pointer-events-none h-[2px] w-full bg-accent"
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 text-ink transition-colors hover:text-accent"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-strong bg-surface p-0.5 shadow-2xs transition-colors group-hover:border-accent">
            <span className="flex h-full w-full items-center justify-center rounded-[4px] bg-ink font-mono text-[11px] font-medium tracking-wider text-bg transition-colors group-hover:bg-accent">
              {profile.monogram}
            </span>
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:inline">
            {profile.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-border bg-surface/75 p-1 backdrop-blur-sm md:flex"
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
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-border-strong bg-surface shadow-2xs"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-ink-secondary transition-colors hover:border-border-strong hover:text-ink md:hidden"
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
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-surface-muted hover:text-ink ${
                    activeId === link.id
                      ? "bg-accent-soft text-accent"
                      : "text-ink-secondary"
                  }`}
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

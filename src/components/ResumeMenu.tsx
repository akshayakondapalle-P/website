"use client";

import { ChevronDown, Download, FileText } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";

interface ResumeMenuProps {
  variant?: "compact" | "primary" | "secondary";
  align?: "left" | "right";
}

export function ResumeMenu({
  variant = "compact",
  align = "right",
}: ResumeMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const buttonClasses =
    variant === "primary"
      ? "inline-flex items-center gap-2 rounded-md border border-ink bg-ink px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:opacity-90"
      : variant === "secondary"
        ? "inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        : "inline-flex h-9 items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent";

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={buttonClasses}
      >
        <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">
          {variant === "compact" ? "Resumes" : "Download Resume"}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className={`absolute z-50 mt-2 w-72 rounded-lg border border-border bg-surface p-1.5 shadow-lg shadow-black/5 dark:shadow-black/40 ${
              align === "right" ? "right-0" : "left-0"
            }`}
          >
            <div className="px-2.5 pb-1.5 pt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Select Role-Specific PDF
            </div>
            {profile.resumes.map((resume) => (
              <a
                key={resume.id}
                role="menuitem"
                href={resume.href}
                download={resume.filename}
                onClick={() => setOpen(false)}
                className="group flex items-start gap-3 rounded-md px-2.5 py-2.5 transition-colors hover:bg-surface-muted"
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-accent transition-colors group-hover:border-accent-border group-hover:bg-accent-soft">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-ink group-hover:text-accent">
                    {resume.label}
                  </span>
                  <span className="block text-xs text-ink-muted">
                    {resume.subtitle}
                  </span>
                </span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

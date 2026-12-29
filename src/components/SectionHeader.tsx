import type { ReactNode } from "react";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  italicTitle: string;
  description?: string;
  rightSlot?: ReactNode;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  italicTitle,
  description,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <div className="mb-12">
      {/* Architectural index rule */}
      <div className="mb-5 flex items-center gap-3">
        <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent-hover tabular-nums">
          <span>{index}</span>
          <span className="opacity-50" aria-hidden="true">
            {"//"}
          </span>
          <span>{eyebrow}</span>
        </span>
        <span
          aria-hidden="true"
          className="h-px flex-1"
          style={{
            background:
              "linear-gradient(90deg, var(--border-strong) 0%, var(--border) 60%, transparent 100%)",
          }}
        />
      </div>

      {/* Main editorial heading row */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <h2 className="heading-balance font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-ink sm:text-5xl">
          {title}{" "}
          <span className="font-serif font-normal italic tracking-[-0.015em] text-accent-hover">
            {italicTitle}
          </span>
        </h2>

        {rightSlot ? (
          rightSlot
        ) : description ? (
          <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

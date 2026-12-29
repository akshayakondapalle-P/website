"use client";

import { useRef, type HTMLAttributes, type PointerEvent, type ReactNode } from "react";

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  spotlight?: boolean;
}

export function SpotlightCard({
  children,
  className = "",
  spotlight = true,
  onPointerMove,
  onPointerLeave,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (spotlight && ref.current && e.pointerType === "mouse") {
      const rect = ref.current.getBoundingClientRect();
      ref.current.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      ref.current.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      ref.current.style.setProperty("--spot-opacity", "1");
    }
    onPointerMove?.(e);
  };

  const handlePointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (spotlight && ref.current) {
      ref.current.style.setProperty("--spot-opacity", "0");
    }
    onPointerLeave?.(e);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`glass-card relative overflow-hidden ${className}`}
      {...rest}
    >
      {spotlight && (
        <>
          <div
            aria-hidden="true"
            className="spotlight-overlay pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 motion-reduce:hidden"
            style={{ opacity: "var(--spot-opacity, 0)" }}
          />
          <div
            aria-hidden="true"
            className="spotlight-border-overlay pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 motion-reduce:hidden"
            style={{ opacity: "var(--spot-opacity, 0)" }}
          />
        </>
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

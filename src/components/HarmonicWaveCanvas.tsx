"use client";

import { useEffect, useRef } from "react";

export function HarmonicWaveCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let t = 0;
    let pointerX = 0.5;
    let pointerY = 0.75;
    let isDark = document.documentElement.classList.contains("dark");
    let frameId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      const ribbons = [
        { amp: 18, freq: 0.0085, speed: 0.9, yOffset: 0.84, width: 1.5, color: isDark ? "rgba(129, 140, 248, 0.24)" : "rgba(79, 70, 229, 0.16)" },
        { amp: 24, freq: 0.0062, speed: -0.65, yOffset: 0.88, width: 1.3, color: isDark ? "rgba(56, 189, 248, 0.22)" : "rgba(2, 132, 199, 0.14)" },
        { amp: 14, freq: 0.011, speed: 1.15, yOffset: 0.92, width: 1.0, color: isDark ? "rgba(129, 140, 248, 0.16)" : "rgba(79, 70, 229, 0.1)" },
        { amp: 28, freq: 0.005, speed: 0.45, yOffset: 0.82, width: 1.1, color: isDark ? "rgba(56, 189, 248, 0.14)" : "rgba(2, 132, 199, 0.09)" },
      ];

      for (const r of ribbons) {
        ctx.beginPath();
        ctx.strokeStyle = r.color;
        ctx.lineWidth = r.width;
        const baseY = height * r.yOffset;
        for (let x = 0; x <= width; x += 6) {
          const normX = x / width;
          const dist = Math.abs(normX - pointerX);
          const pull = Math.exp(-dist * dist * 16) * (pointerY - 0.5) * 32;
          const y =
            baseY +
            Math.sin(x * r.freq + t * r.speed) * r.amp +
            Math.cos(x * r.freq * 0.5 - t * r.speed * 0.6) * (r.amp * 0.4) +
            pull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const tick = () => {
      t += 0.016;
      draw();
      frameId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX = (e.clientX - rect.left) / rect.width;
      pointerY = (e.clientY - rect.top) / rect.height;
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (reducedMotion) draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) draw();
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    resize();
    draw();

    if (!reducedMotion) {
      const parent = canvas.parentElement;
      parent?.addEventListener("pointermove", onPointerMove);
      frameId = window.requestAnimationFrame(tick);
      return () => {
        window.cancelAnimationFrame(frameId);
        themeObserver.disconnect();
        resizeObserver.disconnect();
        parent?.removeEventListener("pointermove", onPointerMove);
      };
    }

    return () => {
      themeObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}

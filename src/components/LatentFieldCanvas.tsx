"use client";

import { useEffect, useRef } from "react";

interface ManifoldPoint {
  x: number;
  y: number;
  z: number;
  isAccent: boolean;
  size: number;
}

function createSeededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildFibonacciSphere(count: number): ManifoldPoint[] {
  const rand = createSeededRandom(2026);
  const points: ManifoldPoint[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const shell = 0.88 + rand() * 0.2;

    points.push({
      x: Math.cos(theta) * radiusAtY * shell,
      y: y * shell,
      z: Math.sin(theta) * radiusAtY * shell,
      isAccent: rand() > 0.58,
      size: 1.2 + rand() * 1.4,
    });
  }

  return points;
}

const MANIFOLD_POINTS = buildFibonacciSphere(132);

export function LatentFieldCanvas({ className = "" }: { className?: string }) {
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
    let angleY = 0.45;
    const angleX = 0.28;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;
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

    const drawFrame = () => {
      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.68;
      const cy = height * 0.52;
      const scale = Math.min(width * 0.3, height * 0.46);

      const ry = angleY + currentTiltX * 0.45;
      const rx = angleX + currentTiltY * 0.32;

      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);

      const projected: {
        px: number;
        py: number;
        depth: number;
        isAccent: boolean;
        size: number;
      }[] = [];

      for (const p of MANIFOLD_POINTS) {
        // Rotate around Y then X
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const perspective = 2.6 / (2.6 - z2 * 0.55);
        projected.push({
          px: cx + x1 * scale * perspective,
          py: cy + y1 * scale * perspective,
          depth: (z2 + 1.2) / 2.4,
          isAccent: p.isAccent,
          size: p.size * (0.72 + perspective * 0.28),
        });
      }

      // Subtle atmospheric halo behind the sphere
      const halo = ctx.createRadialGradient(cx, cy, scale * 0.1, cx, cy, scale * 1.35);
      if (isDark) {
        halo.addColorStop(0, "rgba(59, 130, 246, 0.20)");
        halo.addColorStop(1, "rgba(59, 130, 246, 0)");
      } else {
        halo.addColorStop(0, "rgba(29, 78, 216, 0.12)");
        halo.addColorStop(1, "rgba(29, 78, 216, 0)");
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Delicate orbital meridian ring
      ctx.strokeStyle = isDark
        ? "rgba(96, 165, 250, 0.16)"
        : "rgba(29, 78, 216, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, scale * 1.04, scale * 0.34, -0.22, 0, Math.PI * 2);
      ctx.stroke();

      // Nearest-neighbor synaptic filaments (front-ish subset for clarity)
      const maxDistSq = Math.pow(scale * 0.44, 2);
      for (let i = 0; i < projected.length; i += 2) {
        const a = projected[i];
        if (a.depth < 0.35) continue;
        for (let j = i + 2; j < projected.length; j += 3) {
          const b = projected[j];
          if (b.depth < 0.35) continue;
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const strength = (1 - distSq / maxDistSq) * Math.min(a.depth, b.depth);
            ctx.strokeStyle = isDark
              ? `rgba(96, 165, 250, ${(strength * 0.26).toFixed(3)})`
              : `rgba(29, 78, 216, ${(strength * 0.2).toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
      }

      // Depth-sorted particles
      projected.sort((a, b) => a.depth - b.depth);
      for (const p of projected) {
        const alpha = Math.max(0.14, Math.min(0.95, 0.16 + p.depth * 0.78));
        if (p.isAccent) {
          ctx.fillStyle = isDark
            ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
            : `rgba(29, 78, 216, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = isDark
            ? `rgba(226, 232, 240, ${(alpha * 0.65).toFixed(3)})`
            : `rgba(17, 19, 24, ${(alpha * 0.42).toFixed(3)})`;
        }
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      angleY += 0.0028;
      currentTiltX += (targetTiltX - currentTiltX) * 0.06;
      currentTiltY += (targetTiltY - currentTiltY) * 0.06;
      drawFrame();
      frameId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetTiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetTiltY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (reducedMotion) drawFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) drawFrame();
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    resize();
    drawFrame();

    if (!reducedMotion) {
      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerleave", onPointerLeave);
      frameId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    />
  );
}

"use client";

import { useEffect, useRef } from "react";

export type ManifoldMode = "rag" | "multimodal" | "olap";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface ManifoldPoint {
  targets: Record<ManifoldMode, Point3D>;
  tone: "indigo" | "cyan" | "neutral";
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

function buildMorphPoints(count: number): ManifoldPoint[] {
  const rand = createSeededRandom(2026);
  const points: ManifoldPoint[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  // Structured 3D OLAP lattice dimensions (e.g., 6 x 5 x 5 = 150, clamped)
  const gx = 6;
  const gy = 5;
  const gz = 5;

  for (let i = 0; i < count; i++) {
    // 1) Hyperspherical manifold (RAG / Embeddings)
    const ySphere = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - ySphere * ySphere));
    const theta = goldenAngle * i;
    const shell = 0.86 + rand() * 0.22;
    const rag: Point3D = {
      x: Math.cos(theta) * radiusAtY * shell,
      y: ySphere * shell,
      z: Math.sin(theta) * radiusAtY * shell,
    };

    // 2) Dual interlocking helix (Multimodal ViT + GPT-2 cross-attention)
    const strand = i % 2 === 0 ? 0 : Math.PI;
    const t = (i / (count - 1)) * 2 - 1; // -1 to 1
    const helixAngle = t * Math.PI * 2.6 + strand;
    const helixR = 0.62 + (rand() - 0.5) * 0.14;
    const multimodal: Point3D = {
      x: Math.cos(helixAngle) * helixR,
      y: t * 1.05,
      z: Math.sin(helixAngle) * helixR,
    };

    // 3) Columnar 3D lattice (DuckDB OLAP)
    const ix = i % gx;
    const iy = Math.floor(i / gx) % gy;
    const iz = Math.floor(i / (gx * gy)) % gz;
    const olap: Point3D = {
      x: (ix / (gx - 1) - 0.5) * 1.55,
      y: (iy / (gy - 1) - 0.5) * 1.25,
      z: (iz / (gz - 1) - 0.5) * 1.25,
    };

    const r = rand();
    points.push({
      targets: { rag, multimodal, olap },
      tone:
        strand === 0
          ? r > 0.38
            ? "cyan"
            : "neutral"
          : r > 0.34
            ? "indigo"
            : "neutral",
      size: 1.3 + rand() * 1.5,
    });
  }

  return points;
}

const MANIFOLD_POINTS = buildMorphPoints(148);

export function LatentFieldCanvas({
  className = "",
  mode = "rag",
}: {
  className?: string;
  mode?: ManifoldMode;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<ManifoldMode>(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Live interpolated coordinates for smooth topology morphing
    const currentPos: Point3D[] = MANIFOLD_POINTS.map((p) => ({
      ...p.targets[modeRef.current],
    }));

    let width = 0;
    let height = 0;
    let dpr = 1;
    let angleY = 0.45;
    const angleX = 0.3;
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

      const cx = width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width * 0.31, height * 0.39);
      const activeMode = modeRef.current;

      // Smoothly morph points toward active topology
      const lerpFactor = reducedMotion ? 1 : 0.08;
      for (let i = 0; i < MANIFOLD_POINTS.length; i++) {
        const target = MANIFOLD_POINTS[i].targets[activeMode];
        const curr = currentPos[i];
        curr.x += (target.x - curr.x) * lerpFactor;
        curr.y += (target.y - curr.y) * lerpFactor;
        curr.z += (target.z - curr.z) * lerpFactor;
      }

      const ry = angleY + currentTiltX * 0.45;
      const rx = angleX + currentTiltY * 0.3;

      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);

      const projected: {
        px: number;
        py: number;
        depth: number;
        tone: ManifoldPoint["tone"];
        size: number;
      }[] = [];

      for (let i = 0; i < MANIFOLD_POINTS.length; i++) {
        const p = currentPos[i];
        const meta = MANIFOLD_POINTS[i];
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const perspective = 2.6 / (2.6 - z2 * 0.55);
        projected.push({
          px: cx + x1 * scale * perspective,
          py: cy + y1 * scale * perspective,
          depth: (z2 + 1.2) / 2.4,
          tone: meta.tone,
          size: meta.size * (0.72 + perspective * 0.3),
        });
      }

      // Luminous radial atmospheric glow
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        scale * 0.08,
        cx,
        cy,
        scale * 1.48
      );
      if (isDark) {
        halo.addColorStop(
          0,
          activeMode === "multimodal"
            ? "rgba(56, 189, 248, 0.24)"
            : "rgba(99, 102, 241, 0.26)"
        );
        halo.addColorStop(
          0.55,
          activeMode === "olap"
            ? "rgba(99, 102, 241, 0.12)"
            : "rgba(56, 189, 248, 0.14)"
        );
        halo.addColorStop(1, "rgba(5, 6, 10, 0)");
      } else {
        halo.addColorStop(0, "rgba(79, 70, 229, 0.14)");
        halo.addColorStop(0.55, "rgba(2, 132, 199, 0.06)");
        halo.addColorStop(1, "rgba(248, 250, 252, 0)");
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.48, 0, Math.PI * 2);
      ctx.fill();

      // Delicate orbital rings (more pronounced on sphere/helix modes)
      ctx.strokeStyle = isDark
        ? "rgba(129, 140, 248, 0.22)"
        : "rgba(79, 70, 229, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(
        cx,
        cy,
        scale * (activeMode === "olap" ? 1.24 : 1.12),
        scale * (activeMode === "multimodal" ? 0.26 : 0.34),
        activeMode === "multimodal" ? 0.12 : -0.22,
        0,
        Math.PI * 2
      );
      ctx.stroke();

      ctx.strokeStyle = isDark
        ? "rgba(56, 189, 248, 0.16)"
        : "rgba(2, 132, 199, 0.12)";
      ctx.beginPath();
      ctx.ellipse(
        cx,
        cy,
        scale * (activeMode === "olap" ? 1.1 : 1.02),
        scale * 0.32,
        activeMode === "multimodal" ? -0.28 : 0.38,
        0,
        Math.PI * 2
      );
      ctx.stroke();

      // Synaptic filaments between nearby front-facing points
      const maxDistSq = Math.pow(
        scale * (activeMode === "olap" ? 0.42 : 0.46),
        2
      );
      for (let i = 0; i < projected.length; i += 2) {
        const a = projected[i];
        if (a.depth < 0.32) continue;
        for (let j = i + 2; j < projected.length; j += 3) {
          const b = projected[j];
          if (b.depth < 0.32) continue;
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const strength =
              (1 - distSq / maxDistSq) * Math.min(a.depth, b.depth);
            ctx.strokeStyle =
              a.tone === "cyan" || b.tone === "cyan"
                ? isDark
                  ? `rgba(56, 189, 248, ${(strength * 0.28).toFixed(3)})`
                  : `rgba(2, 132, 199, ${(strength * 0.2).toFixed(3)})`
                : isDark
                  ? `rgba(129, 140, 248, ${(strength * 0.26).toFixed(3)})`
                  : `rgba(79, 70, 229, ${(strength * 0.2).toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
      }

      // Depth-sorted luminous nodes
      projected.sort((a, b) => a.depth - b.depth);
      for (const p of projected) {
        const alpha = Math.max(0.18, Math.min(0.98, 0.2 + p.depth * 0.8));
        if (p.tone === "cyan") {
          ctx.fillStyle = isDark
            ? `rgba(56, 189, 248, ${alpha.toFixed(3)})`
            : `rgba(2, 132, 199, ${alpha.toFixed(3)})`;
        } else if (p.tone === "indigo") {
          ctx.fillStyle = isDark
            ? `rgba(129, 140, 248, ${alpha.toFixed(3)})`
            : `rgba(79, 70, 229, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = isDark
            ? `rgba(241, 245, 249, ${(alpha * 0.72).toFixed(3)})`
            : `rgba(15, 23, 42, ${(alpha * 0.38).toFixed(3)})`;
        }
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      angleY += 0.0032;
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

  // Ensure reduced-motion mode redraws when topology mode switches
  useEffect(() => {
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isReduced && canvasRef.current) {
      window.dispatchEvent(new Event("resize"));
    }
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    />
  );
}

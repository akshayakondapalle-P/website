"use client";

import { useState } from "react";

const nodes = [
  { id: "prompt", label: "PROMPT", x: 74, detail: "Query + context window" },
  { id: "embed", label: "BGE EMBED", x: 242, detail: "Dense vector encoding" },
  { id: "faiss", label: "FAISS DB", x: 410, detail: "Top-k cosine retrieval" },
  { id: "router", label: "LLM ROUTE", x: 578, detail: "Gemini · GPT-4o · Qwen" },
  { id: "judge", label: "4× JUDGE", x: 746, detail: "Groundedness & EM eval" },
  { id: "olap", label: "BI / OLAP", x: 914, detail: "DuckDB & live KPIs" },
];

export function SignalFlowStrip() {
  const [hovered, setHovered] = useState<string | null>(null);
  const activeNode = nodes.find((n) => n.id === hovered);

  return (
    <div className="border-b border-border bg-surface/55">
      <div className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
        <div className="flex flex-col items-center gap-2">
          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 988 64"
              className="mx-auto h-14 w-full min-w-[680px] max-w-5xl"
              role="img"
              aria-label="Interactive AI systems signal pipeline"
            >
              <defs>
                <linearGradient
                  id="signal-line-grad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
                  <stop offset="50%" stopColor="var(--accent-cyan)" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.35" />
                </linearGradient>
                <filter id="signal-glow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Parallel subtle dashed guide rail */}
              <path
                d="M 74 22 C 158 4, 158 40, 242 22 C 326 4, 326 40, 410 22 C 494 4, 494 40, 578 22 C 662 4, 662 40, 746 22 C 830 4, 830 40, 914 22"
                fill="none"
                stroke="var(--border)"
                strokeWidth="0.8"
                strokeDasharray="3 6"
              />
              {/* Base connecting rail */}
              <path
                d="M 74 32 C 158 14, 158 50, 242 32 C 326 14, 326 50, 410 32 C 494 14, 494 50, 578 32 C 662 14, 662 50, 746 32 C 830 14, 830 50, 914 32"
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="1.25"
              />
              {/* Animated flowing signal pulse */}
              <path
                d="M 74 32 C 158 14, 158 50, 242 32 C 326 14, 326 50, 410 32 C 494 14, 494 50, 578 32 C 662 14, 662 50, 746 32 C 830 14, 830 50, 914 32"
                fill="none"
                stroke="url(#signal-line-grad)"
                strokeWidth="1.8"
                className="animate-beam-flow"
              />

              {/* Two staggered glowing photon dots along the path */}
              <circle r="3" fill="var(--accent-cyan)" filter="url(#signal-glow)" className="motion-reduce:hidden">
                <animateMotion
                  dur="5.5s"
                  repeatCount="indefinite"
                  path="M 74 32 C 158 14, 158 50, 242 32 C 326 14, 326 50, 410 32 C 494 14, 494 50, 578 32 C 662 14, 662 50, 746 32 C 830 14, 830 50, 914 32"
                />
              </circle>
              <circle r="2.6" fill="var(--accent-hover)" filter="url(#signal-glow)" className="motion-reduce:hidden">
                <animateMotion
                  dur="5.5s"
                  begin="-2.75s"
                  repeatCount="indefinite"
                  path="M 74 32 C 158 14, 158 50, 242 32 C 326 14, 326 50, 410 32 C 494 14, 494 50, 578 32 C 662 14, 662 50, 746 32 C 830 14, 830 50, 914 32"
                />
              </circle>

              {/* Interactive stage nodes */}
              {nodes.map((node) => {
                const isActive = hovered === node.id;
                return (
                  <g
                    key={node.id}
                    onMouseEnter={() => setHovered(node.id)}
                    onMouseLeave={() => setHovered(null)}
                    className="cursor-pointer"
                  >
                    {isActive && (
                      <rect
                        x={node.x - 52}
                        y="13"
                        width="104"
                        height="38"
                        rx="19"
                        fill="var(--accent-soft)"
                        opacity="0.7"
                        filter="url(#signal-glow)"
                      />
                    )}
                    <rect
                      x={node.x - 48}
                      y="17"
                      width="96"
                      height="30"
                      rx="15"
                      fill={
                        isActive ? "var(--accent-soft)" : "var(--surface-elevated)"
                      }
                      stroke={
                        isActive ? "var(--accent-cyan)" : "var(--border-strong)"
                      }
                      strokeWidth={isActive ? "1.4" : "1"}
                    />
                    <circle
                      cx={node.x - 35}
                      cy="32"
                      r="2.4"
                      fill={isActive ? "var(--accent-cyan)" : "var(--accent)"}
                    />
                    <text
                      x={node.x + 5}
                      y="35.5"
                      textAnchor="middle"
                      fill={isActive ? "var(--ink)" : "var(--ink-secondary)"}
                      fontSize="8.8"
                      fontWeight="600"
                      fontFamily="var(--font-mono)"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="h-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted transition-opacity">
            {activeNode ? (
              <span>
                <span className="text-accent-hover">{activeNode.label}</span>
                {" // "}
                {activeNode.detail}
              </span>
            ) : (
              "End-to-end AI architecture flow · hover any node"
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

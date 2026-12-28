"use client";

import type { DiagramId } from "@/data/portfolio";

export function ProjectVisualPreview({
  diagramId,
  compact = false,
}: {
  diagramId: DiagramId;
  compact?: boolean;
}) {
  const heightClass = compact ? "h-40" : "h-44 sm:h-full sm:min-h-[210px]";

  return (
    <div
      aria-hidden="true"
      className={`editorial-dots relative flex w-full items-center justify-center overflow-hidden bg-surface-muted/55 p-4 ${heightClass}`}
    >
      {/* Subtle corner glow matching academic cobalt */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-70 blur-2xl"
        style={{ background: "var(--ambient-glow)" }}
      />

      {diagramId === "popqa-rag" && (
        <svg viewBox="0 0 380 148" className="relative z-10 h-full w-full max-w-[380px]">
          {/* Animated data beam lines */}
          <line
            x1="80"
            y1="44"
            x2="112"
            y2="44"
            stroke="var(--accent)"
            strokeWidth="1.5"
            className="animate-beam-flow"
          />
          <line
            x1="184"
            y1="44"
            x2="216"
            y2="44"
            stroke="var(--accent)"
            strokeWidth="1.5"
            className="animate-beam-flow"
          />
          <line
            x1="288"
            y1="44"
            x2="314"
            y2="44"
            stroke="var(--accent)"
            strokeWidth="1.5"
            className="animate-beam-flow"
          />

          {/* Pipeline nodes */}
          {[
            { x: 10, label: "Wiki", sub: "400 tok", core: false },
            { x: 112, label: "FAISS", sub: "BGE Vec", core: false },
            { x: 216, label: "Qwen2.5", sub: "Ollama", core: true },
            { x: 314, label: "Judge", sub: "4x Eval", core: true },
          ].map((node) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y="20"
                width={node.label === "Judge" ? 56 : 72}
                height="48"
                rx="7"
                fill={node.core ? "var(--accent-soft)" : "var(--surface)"}
                stroke={node.core ? "var(--accent)" : "var(--border-strong)"}
                strokeWidth={node.core ? "1.4" : "1"}
              />
              <text
                x={node.x + (node.label === "Judge" ? 28 : 36)}
                y="41"
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {node.label}
              </text>
              <text
                x={node.x + (node.label === "Judge" ? 28 : 36)}
                y="56"
                textAnchor="middle"
                fill={node.core ? "var(--accent)" : "var(--ink-muted)"}
                fontSize="8.5"
                fontFamily="var(--font-mono)"
              >
                {node.sub}
              </text>
            </g>
          ))}

          {/* 4-Layer Judge Telemetry Panel */}
          <rect
            x="10"
            y="84"
            width="360"
            height="52"
            rx="7"
            fill="var(--surface)"
            stroke="var(--border)"
          />
          <text
            x="22"
            y="99"
            fill="var(--ink-muted)"
            fontSize="7.5"
            letterSpacing="0.12em"
            fontFamily="var(--font-mono)"
          >
            MULTI-LAYER EVALUATION SUITE
          </text>
          {[
            { x: 22, label: "CORRECT", w: 68 },
            { x: 110, label: "GROUNDED", w: 72 },
            { x: 198, label: "ALIAS EM", w: 58 },
            { x: 286, label: "BERTSCORE", w: 66 },
          ].map((bar) => (
            <g key={bar.label}>
              <rect
                x={bar.x}
                y="107"
                width="74"
                height="6"
                rx="3"
                fill="var(--surface-muted)"
              />
              <rect
                x={bar.x}
                y="107"
                width={bar.w}
                height="6"
                rx="3"
                fill="var(--accent)"
                opacity="0.82"
              />
              <text
                x={bar.x}
                y="126"
                fill="var(--ink-secondary)"
                fontSize="7.2"
                fontFamily="var(--font-mono)"
              >
                {bar.label}
              </text>
            </g>
          ))}
        </svg>
      )}

      {diagramId === "ahng-gan" && (
        <svg viewBox="0 0 360 144" className="relative z-10 h-full w-full max-w-[360px]">
          {/* Hypersphere S^255 representation */}
          <circle
            cx="116"
            cy="72"
            r="56"
            fill="var(--surface)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <ellipse
            cx="116"
            cy="72"
            rx="56"
            ry="18"
            fill="none"
            stroke="var(--border)"
            strokeDasharray="3 3"
          />
          {/* Decision margin arc */}
          <path
            d="M 78 32 Q 118 76 154 114"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.4"
            className="animate-beam-flow"
          />
          {/* Majority cluster */}
          {[
            [86, 86], [96, 98], [76, 74], [90, 68], [104, 108],
            [72, 90], [84, 104], [100, 82],
          ].map(([cx, cy], idx) => (
            <circle
              key={`maj-${idx}`}
              cx={cx}
              cy={cy}
              r="3.2"
              fill="var(--ink-muted)"
              opacity="0.5"
            />
          ))}
          {/* Synthesized hard-negative minority boundary dots */}
          {[
            [118, 52], [132, 62], [142, 76], [126, 44], [138, 48],
            [148, 62], [124, 68], [136, 82],
          ].map(([cx, cy], idx) => (
            <circle
              key={`min-${idx}`}
              cx={cx}
              cy={cy}
              r="3.6"
              fill="var(--accent)"
              opacity={idx % 2 === 0 ? 1 : 0.7}
            />
          ))}
          <text
            x="116"
            y="140"
            textAnchor="middle"
            fill="var(--ink-muted)"
            fontSize="8"
            fontFamily="var(--font-mono)"
          >
            MANIFOLD S²⁵⁵ · 10:1 SKEW
          </text>

          {/* Right telemetry stack */}
          <rect
            x="198"
            y="22"
            width="148"
            height="44"
            rx="7"
            fill="var(--surface)"
            stroke="var(--border)"
          />
          <text
            x="210"
            y="38"
            fill="var(--ink-muted)"
            fontSize="7.5"
            fontFamily="var(--font-mono)"
          >
            ACCURACY (SUPCON)
          </text>
          <text
            x="210"
            y="57"
            fill="var(--ink)"
            fontSize="16"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            86.28%
          </text>
          <text
            x="292"
            y="56"
            fill="var(--accent)"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            +3.15%
          </text>

          <rect
            x="198"
            y="78"
            width="148"
            height="44"
            rx="7"
            fill="var(--accent-soft)"
            stroke="var(--accent-border)"
          />
          <text
            x="210"
            y="94"
            fill="var(--accent)"
            fontSize="7.5"
            fontFamily="var(--font-mono)"
          >
            MINORITY RECALL
          </text>
          <text
            x="210"
            y="113"
            fill="var(--ink)"
            fontSize="16"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            79.74%
          </text>
          <text
            x="292"
            y="112"
            fill="var(--accent)"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            +8.37%
          </text>
        </svg>
      )}

      {diagramId === "medical-ai" && (
        <svg viewBox="0 0 360 144" className="relative z-10 h-full w-full max-w-[360px]">
          {/* ViT-B/16 4x4 Thoracic Patch Grid */}
          <rect
            x="22"
            y="16"
            width="112"
            height="112"
            rx="8"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => {
              const hot =
                (row === 1 && col === 1) ||
                (row === 1 && col === 2) ||
                (row === 2 && col === 2);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={32 + col * 24}
                  y={26 + row * 24}
                  width="20"
                  height="20"
                  rx="3"
                  fill={hot ? "var(--accent)" : "var(--surface-muted)"}
                  opacity={hot ? 0.25 + (row + col) * 0.14 : 0.9}
                  stroke={hot ? "var(--accent)" : "var(--border)"}
                  strokeWidth={hot ? "1.1" : "0.75"}
                />
              );
            })
          )}
          <line
            x1="134"
            y1="72"
            x2="174"
            y2="72"
            stroke="var(--accent)"
            strokeWidth="1.5"
            className="animate-beam-flow"
          />

          {/* Latent Agent + Dual Output */}
          <rect
            x="174"
            y="42"
            width="58"
            height="60"
            rx="7"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1.3"
          />
          <text
            x="203"
            y="68"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="9"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            ViT+
          </text>
          <text
            x="203"
            y="82"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
          >
            GPT-2
          </text>

          <line x1="232" y1="58" x2="256" y2="42" stroke="var(--ink-muted)" strokeWidth="1.2" />
          <line x1="232" y1="86" x2="256" y2="100" stroke="var(--accent)" strokeWidth="1.2" />

          <rect
            x="256"
            y="22"
            width="92"
            height="42"
            rx="7"
            fill="var(--surface)"
            stroke="var(--border)"
          />
          <text x="266" y="39" fill="var(--ink-muted)" fontSize="7" fontFamily="var(--font-mono)">
            DETECTED
          </text>
          <text x="266" y="55" fill="var(--ink)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-mono)">
            12 Classes
          </text>

          <rect
            x="256"
            y="78"
            width="92"
            height="42"
            rx="7"
            fill="var(--accent-soft)"
            stroke="var(--accent-border)"
          />
          <text x="266" y="95" fill="var(--accent)" fontSize="7" fontFamily="var(--font-mono)">
            BERTSCORE F1
          </text>
          <text x="266" y="111" fill="var(--ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-mono)">
            0.8758
          </text>
        </svg>
      )}

      {diagramId === "smartcart" && (
        <svg viewBox="0 0 360 144" className="relative z-10 h-full w-full max-w-[360px]">
          <rect
            x="16"
            y="18"
            width="328"
            height="108"
            rx="8"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="30"
            y="36"
            fill="var(--ink-muted)"
            fontSize="7.5"
            letterSpacing="0.12em"
            fontFamily="var(--font-mono)"
          >
            DUCKDB OLAP · COHORT &amp; BASKET VELOCITY
          </text>
          <text
            x="330"
            y="36"
            textAnchor="end"
            fill="var(--accent)"
            fontSize="7.5"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            EMBEDDED SQL
          </text>
          <line x1="30" y1="44" x2="330" y2="44" stroke="var(--border)" />

          {/* Columnar bars */}
          {[
            { x: 34, h: 34, active: false },
            { x: 64, h: 48, active: false },
            { x: 94, h: 40, active: false },
            { x: 124, h: 62, active: true },
            { x: 154, h: 52, active: false },
            { x: 184, h: 68, active: true },
          ].map((bar, idx) => (
            <rect
              key={`olap-${idx}`}
              x={bar.x}
              y={114 - bar.h}
              width="20"
              height={bar.h}
              rx="3"
              fill={bar.active ? "var(--accent)" : "var(--surface-muted)"}
              stroke={bar.active ? "var(--accent)" : "var(--border-strong)"}
              strokeWidth="0.75"
              opacity={bar.active ? 0.9 : 1}
            />
          ))}

          {/* Right churn risk trend line */}
          <rect
            x="220"
            y="54"
            width="110"
            height="60"
            rx="6"
            fill="var(--bg)"
            stroke="var(--border)"
          />
          <text x="230" y="68" fill="var(--ink-muted)" fontSize="6.8" fontFamily="var(--font-mono)">
            CHURN SCORE
          </text>
          <path
            d="M 230 100 L 248 92 L 266 96 L 284 82 L 302 86 L 320 72"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="320" cy="72" r="3" fill="var(--accent)" />
        </svg>
      )}

      {diagramId === "rl-engine" && (
        <svg viewBox="0 0 360 144" className="relative z-10 h-full w-full max-w-[360px]">
          <rect
            x="16"
            y="18"
            width="328"
            height="108"
            rx="8"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="30"
            y="36"
            fill="var(--ink-muted)"
            fontSize="7.5"
            letterSpacing="0.12em"
            fontFamily="var(--font-mono)"
          >
            FARAMA GYMNASIUM · POLICY CONVERGENCE
          </text>
          {/* Horizontal gridlines */}
          {[54, 74, 94, 114].map((y) => (
            <line
              key={y}
              x1="30"
              y1={y}
              x2="330"
              y2={y}
              stroke="var(--border)"
              strokeDasharray="2 3"
            />
          ))}
          {/* PPO Curve */}
          <path
            d="M 30 108 C 90 104, 130 82, 186 78 C 242 74, 282 60, 330 56"
            fill="none"
            stroke="var(--ink-muted)"
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />
          {/* SAC Curve */}
          <path
            d="M 30 112 C 86 98, 128 72, 184 64 C 240 56, 282 50, 330 48"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="330" cy="48" r="3.5" fill="var(--accent)" />
          {/* Legend */}
          <g fontFamily="var(--font-mono)" fontSize="8">
            <rect x="234" y="96" width="8" height="2.5" rx="1" fill="var(--accent)" />
            <text x="246" y="100" fill="var(--accent)">
              SAC
            </text>
            <rect x="278" y="96" width="8" height="2.5" rx="1" fill="var(--ink-muted)" />
            <text x="290" y="100" fill="var(--ink-muted)">
              PPO
            </text>
          </g>
        </svg>
      )}
    </div>
  );
}

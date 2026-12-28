"use client";

import { useState } from "react";
import type { DiagramId } from "@/data/portfolio";

interface DiagramNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  w: number;
  h: number;
  core?: boolean;
  inspector: {
    stage: string;
    detail: string;
    spec?: string;
  };
}

interface DiagramEdge {
  from: [number, number];
  to: [number, number];
  label?: string;
  dashed?: boolean;
}

interface DiagramSpec {
  caption: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  footerNote?: string;
}

const diagrams: Record<DiagramId, DiagramSpec> = {
  "popqa-rag": {
    caption: "PopQA-RAG-Judge local retrieval, generation, and 4-layer evaluation flow",
    footerNote: "Zero external API cost · persisted FAISS vector store + local Ollama runtime",
    nodes: [
      {
        id: "ingest",
        label: "Wikipedia Ingest",
        sublabel: "400 tok · 80 overlap",
        x: 16,
        y: 62,
        w: 128,
        h: 72,
        inspector: {
          stage: "Stage 01 · Automated Ingestion & Chunking",
          detail:
            "Fetches Wikipedia corpus passages and slices them with token-level sliding windows (400 tokens, 80-token overlap) so factual context survives chunk boundaries.",
          spec: "Sliding Window · 400 / 80 tokens",
        },
      },
      {
        id: "embed",
        label: "BGE + FAISS",
        sublabel: "Persisted Vector DB",
        x: 168,
        y: 62,
        w: 128,
        h: 72,
        inspector: {
          stage: "Stage 02 · Dense Indexing & Top-k Retrieval",
          detail:
            "Encodes chunks into dense semantic vectors using BGE embeddings and persists the FAISS index on disk for repeatable low-latency top-k similarity lookups.",
          spec: "BGE Embeddings · FAISS Index",
        },
      },
      {
        id: "rewrite",
        label: "Query Rewriter",
        sublabel: "Context-Aware Prompt",
        x: 320,
        y: 62,
        w: 128,
        h: 72,
        inspector: {
          stage: "Stage 03 · Conversation-Aware Rewriting",
          detail:
            "Expands follow-up queries with conversational state prior to semantic lookup, improving recall for entity-linked and multi-turn questions.",
          spec: "Multi-Turn Conditioning",
        },
      },
      {
        id: "llm",
        label: "Qwen2.5-3B",
        sublabel: "Local Ollama Server",
        x: 472,
        y: 62,
        w: 128,
        h: 72,
        core: true,
        inspector: {
          stage: "Stage 04 · Grounded Local Generation (Core)",
          detail:
            "Synthesizes answers strictly conditioned on retrieved top-k passages using a locally served Qwen2.5-3B model through Ollama and a Rich CLI interface.",
          spec: "Ollama · Qwen2.5-3B Local",
        },
      },
      {
        id: "judge",
        label: "LLM Judge Suite",
        sublabel: "4-Metric Evaluator",
        x: 624,
        y: 62,
        w: 120,
        h: 72,
        core: true,
        inspector: {
          stage: "Stage 05 · Automated 4-Layer Judge (Core)",
          detail:
            "Scores every generated response independently across Correctness, Groundedness, Alias Exact Match, and BERTScore to isolate retrieval vs. generation errors.",
          spec: "Correctness · Groundedness · EM · BERT",
        },
      },
    ],
    edges: [
      { from: [144, 98], to: [168, 98] },
      { from: [296, 98], to: [320, 98] },
      { from: [448, 98], to: [472, 98] },
      { from: [600, 98], to: [624, 98] },
    ],
  },
  "ahng-gan": {
    caption: "AHNG-GAN hyperspherical synthesis, 3-tier geometric gating, and SupCon training",
    footerNote: "Severe 10:1 imbalance → 86.28% accuracy (+3.15%) · 79.74% minority recall (+8.37%)",
    nodes: [
      {
        id: "bert",
        label: "BERT Encoder",
        sublabel: "10:1 Skewed Text",
        x: 16,
        y: 62,
        w: 124,
        h: 72,
        inspector: {
          stage: "Stage 01 · Skewed Text Representation",
          detail:
            "Extracts contextual embeddings from imbalanced text corpora (10:1 majority-to-minority ratio) before projecting representations onto a unit hypersphere.",
          spec: "BERT Backbone · 10:1 Ratio",
        },
      },
      {
        id: "manifold",
        label: "Manifold S²⁵⁵",
        sublabel: "256-d Hypersphere",
        x: 164,
        y: 62,
        w: 126,
        h: 72,
        inspector: {
          stage: "Stage 02 · Hyperspherical Projection",
          detail:
            "Normalizes embeddings onto the 256-dimensional unit hypersphere (S²⁵⁵) so angular distances remain bounded and adversarial optimization stays stable.",
          spec: "L2 Normalized · d = 256",
        },
      },
      {
        id: "wgan",
        label: "AHNG WGAN-GP",
        sublabel: "Hard-Negative Guide",
        x: 314,
        y: 62,
        w: 132,
        h: 72,
        core: true,
        inspector: {
          stage: "Stage 03 · Conditional Latent Synthesis (Core)",
          detail:
            "Trains a Conditional WGAN-GP with Adaptive Hard-Negative Guidance to synthesize realistic minority boundary vectors near contested decision margins.",
          spec: "Conditional WGAN-GP",
        },
      },
      {
        id: "filter",
        label: "3-Tier Gate",
        sublabel: "Conf · Prox · Margin",
        x: 470,
        y: 62,
        w: 128,
        h: 72,
        core: true,
        inspector: {
          stage: "Stage 04 · Geometric Quality Filter (Core)",
          detail:
            "Rejects off-manifold noise via three sequential geometric gates checking classifier confidence, manifold proximity, and inter-class angular margin.",
          spec: "Confidence + Proximity + Margin",
        },
      },
      {
        id: "supcon",
        label: "SupCon Head",
        sublabel: "86.28% · 79.74% Rec",
        x: 622,
        y: 62,
        w: 122,
        h: 72,
        inspector: {
          stage: "Stage 05 · Representation-Level SupCon",
          detail:
            "Jointly optimizes Supervised Contrastive loss with quality-gated samples to tighten minority clusters—achieving 86.28% accuracy and 79.74% minority recall.",
          spec: "+3.15% Acc · +8.37% Recall",
        },
      },
    ],
    edges: [
      { from: [140, 98], to: [164, 98] },
      { from: [290, 98], to: [314, 98] },
      { from: [446, 98], to: [470, 98] },
      { from: [598, 98], to: [622, 98] },
    ],
  },
  "medical-ai": {
    caption: "Multi-task chest X-ray latent routing, 12-condition detection, and GPT-2 reporting",
    footerNote: "Validated clinical report generation · BERTScore F1 = 0.8758",
    nodes: [
      {
        id: "xray",
        label: "Chest X-Ray",
        sublabel: "Raw Image Matrix",
        x: 16,
        y: 62,
        w: 120,
        h: 72,
        inspector: {
          stage: "Stage 01 · Diagnostic Input Matrix",
          detail:
            "Accepts raw thoracic radiograph matrices normalized into patch tensors suitable for transformer-based visual encoding.",
          spec: "Patch Tokenization",
        },
      },
      {
        id: "vit",
        label: "ViT-B/16",
        sublabel: "Visual Encoder",
        x: 160,
        y: 62,
        w: 122,
        h: 72,
        inspector: {
          stage: "Stage 02 · Vision Transformer Encoding",
          detail:
            "Extracts global and regional spatial representations across thoracic structures using a Vision Transformer (ViT-B/16) backbone.",
          spec: "ViT-B/16 · Spatial Tokens",
        },
      },
      {
        id: "agent",
        label: "Latent Agent",
        sublabel: "Clean · Filter · Route",
        x: 306,
        y: 62,
        w: 136,
        h: 72,
        core: true,
        inspector: {
          stage: "Stage 03 · Agent-Guided Latent Navigation (Core)",
          detail:
            "Filters, balances, and optimizes high-dimensional intermediate embeddings before branching into diagnostic classification and prefix-conditioned decoding.",
          spec: "State-Space Routing Module",
        },
      },
      {
        id: "cls",
        label: "12-Class Head",
        sublabel: "Thoracic Detection",
        x: 472,
        y: 22,
        w: 132,
        h: 62,
        inspector: {
          stage: "Branch A · Multi-Label Condition Detection",
          detail:
            "Concurrently predicts presence probabilities across 12 distinct thoracic conditions from the cleaned shared latent space.",
          spec: "12 Thoracic Conditions",
        },
      },
      {
        id: "gpt2",
        label: "GPT-2 Decoder",
        sublabel: "Prefix Conditioned",
        x: 472,
        y: 112,
        w: 132,
        h: 62,
        core: true,
        inspector: {
          stage: "Branch B · Prefix-Conditioned Report Synthesis",
          detail:
            "Conditions an autoregressive GPT-2 linguistic decoder on routed latent prefixes to produce fluent, structured clinical text reports.",
          spec: "BERTScore F1 = 0.8758",
        },
      },
      {
        id: "gradio",
        label: "Gradio UI",
        sublabel: "Report + Findings",
        x: 628,
        y: 62,
        w: 116,
        h: 72,
        inspector: {
          stage: "Stage 05 · Interactive Diagnostic Interface",
          detail:
            "Combines predicted thoracic findings and generated clinical text inside an accessible Gradio web interface for inspection and review.",
          spec: "Gradio Web Interface",
        },
      },
    ],
    edges: [
      { from: [136, 98], to: [160, 98] },
      { from: [282, 98], to: [306, 98] },
      { from: [442, 84], to: [472, 53] },
      { from: [442, 112], to: [472, 143] },
      { from: [604, 53], to: [628, 84] },
      { from: [604, 143], to: [628, 112] },
    ],
  },
  smartcart: {
    caption: "SmartCart Analytics columnar DuckDB OLAP warehouse and predictive BI stack",
    footerNote: "M.Tech Data Mining Project · Unified descriptive BI + predictive churn modeling",
    nodes: [
      {
        id: "raw",
        label: "Retail Events",
        sublabel: "Tx Logs & Profiles",
        x: 16,
        y: 62,
        w: 128,
        h: 72,
        inspector: {
          stage: "Stage 01 · Multi-Table Transaction Ingestion",
          detail:
            "Captures raw e-commerce transaction histories, demographic attributes, and sequential customer shopping event logs.",
          spec: "Long-Tail Retail Data",
        },
      },
      {
        id: "duckdb",
        label: "DuckDB OLAP",
        sublabel: "Columnar SQL Core",
        x: 170,
        y: 62,
        w: 132,
        h: 72,
        core: true,
        inspector: {
          stage: "Stage 02 · High-Speed Analytical Storage (Core)",
          detail:
            "Stores cleaned records in a local columnar DuckDB engine delivering ultra-low-latency relational SQL aggregations and analytical scans.",
          spec: "Embedded Columnar OLAP",
        },
      },
      {
        id: "mining",
        label: "Pattern Mining",
        sublabel: "Basket & Sequence",
        x: 328,
        y: 22,
        w: 134,
        h: 62,
        inspector: {
          stage: "Branch A · Demographic & Basket Mining",
          detail:
            "Executes demographic user partitioning, Market Basket dependency extraction, and sequential event tracing across purchasing histories.",
          spec: "Association & Sequence Mining",
        },
      },
      {
        id: "churn",
        label: "Churn Models",
        sublabel: "ML Classifiers",
        x: 328,
        y: 112,
        w: 134,
        h: 62,
        inspector: {
          stage: "Branch B · Predictive Churn Forecasting",
          detail:
            "Trains supervised machine learning classifiers on behavioral features to identify at-risk cohorts and model long-tail retention.",
          spec: "Scikit-learn Classifiers",
        },
      },
      {
        id: "streamlit",
        label: "Streamlit BI",
        sublabel: "Live SQL Dashboards",
        x: 492,
        y: 62,
        w: 126,
        h: 72,
        core: true,
        inspector: {
          stage: "Stage 04 · Interactive BI Dashboards (Core)",
          detail:
            "Pairs direct DuckDB queries with responsive Streamlit UI views for real-time descriptive statistics, slicing, and churn exploration.",
          spec: "Streamlit + DuckDB",
        },
      },
      {
        id: "insights",
        label: "KPI Insights",
        sublabel: "Decision Support",
        x: 642,
        y: 62,
        w: 102,
        h: 72,
        inspector: {
          stage: "Stage 05 · Strategic Business Actions",
          detail:
            "Translates cluster segments, cross-sell affinities, and churn scores into actionable merchandising and retention decisions.",
          spec: "Business Analytics",
        },
      },
    ],
    edges: [
      { from: [144, 98], to: [170, 98] },
      { from: [302, 84], to: [328, 53] },
      { from: [302, 112], to: [328, 143] },
      { from: [462, 53], to: [492, 84] },
      { from: [462, 143], to: [492, 112] },
      { from: [618, 98], to: [642, 98] },
    ],
  },
  "rl-engine": {
    caption: "Closed-loop Farama Gymnasium simulation and continuous PPO / SAC policy optimization",
    footerNote: "Sustainable AI · Multi-variable environmental state transitions & dynamic reward matrix",
    nodes: [
      {
        id: "state",
        label: "Env State (sₜ)",
        sublabel: "Soil · Rain · Crop",
        x: 16,
        y: 52,
        w: 132,
        h: 72,
        inspector: {
          stage: "State Space · Micro-Climatic Observations",
          detail:
            "Observes continuous environmental indicators including soil hydrology, moisture levels, rainfall fluctuations, and crop vegetative lifecycle stage.",
          spec: "Continuous State Vector",
        },
      },
      {
        id: "policy",
        label: "PPO / SAC Agent",
        sublabel: "Continuous Policy",
        x: 184,
        y: 52,
        w: 142,
        h: 72,
        core: true,
        inspector: {
          stage: "Policy Engine · On- & Off-Policy Control (Core)",
          detail:
            "Evaluates continuous control strategies using Proximal Policy Optimization (PPO) and Soft Actor-Critic (SAC) networks for adaptive resource balance.",
          spec: "PPO & SAC Benchmarks",
        },
      },
      {
        id: "action",
        label: "Action (aₜ)",
        sublabel: "Resource Balance",
        x: 362,
        y: 52,
        w: 124,
        h: 72,
        inspector: {
          stage: "Action Space · Real-Time Control Decisions",
          detail:
            "Outputs smooth continuous control interventions balancing biological crop requirements against fluctuating moisture and climate conditions.",
          spec: "Continuous Action Space",
        },
      },
      {
        id: "gym",
        label: "Gymnasium Sim",
        sublabel: "Transition Dynamics",
        x: 522,
        y: 52,
        w: 126,
        h: 72,
        core: true,
        inspector: {
          stage: "Simulator · Custom Farama Gymnasium (Core)",
          detail:
            "Updates soil hydrology and vegetative state transitions according to stochastic environmental equations and computes the step reward.",
          spec: "Farama Gymnasium API",
        },
      },
      {
        id: "reward",
        label: "Reward (rₜ)",
        sublabel: "Dynamic Matrix",
        x: 668,
        y: 52,
        w: 78,
        h: 72,
        inspector: {
          stage: "Feedback · Multi-Variable Reward Matrix",
          detail:
            "Scores ecological and agricultural equilibrium, feeding gradient updates back into PPO and SAC policies across episodes.",
          spec: "Closed-Loop Signal",
        },
      },
    ],
    edges: [
      { from: [148, 88], to: [184, 88] },
      { from: [326, 88], to: [362, 88] },
      { from: [486, 88], to: [522, 88] },
      { from: [648, 88], to: [668, 88] },
      {
        from: [707, 124],
        to: [255, 124],
        label: "policy update feedback (rₜ, sₜ₊₁)",
        dashed: true,
      },
    ],
  },
};

export function ArchitectureDiagram({ diagramId }: { diagramId: DiagramId }) {
  const spec = diagrams[diagramId];
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeNode =
    spec.nodes.find((n) => n.id === selectedId) ??
    spec.nodes.find((n) => n.core) ??
    spec.nodes[0];

  const isRl = diagramId === "rl-engine";

  return (
    <div className="rounded-2xl border border-border bg-bg/80 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-muted">
          Interactive System Schematic · Click a stage to inspect
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-accent-cyan">
          <span className="h-2 w-2 rounded-sm border border-accent-cyan bg-accent-soft" />
          Core Innovation Stage
        </span>
      </div>

      <div className="bg-grid-modern overflow-x-auto rounded-xl border border-border bg-surface px-2 py-3">
        <svg
          viewBox={isRl ? "0 0 760 182" : "0 0 760 196"}
          className="h-auto w-full min-w-[640px]"
          role="img"
          aria-label={spec.caption}
        >
          <defs>
            <marker
              id={`arrow-${diagramId}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--ink-muted)" />
            </marker>
            <marker
              id={`arrow-accent-${diagramId}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent-cyan)" />
            </marker>
          </defs>

          {/* Edges */}
          {spec.edges.map((edge, idx) => {
            if (edge.dashed) {
              const midY = 158;
              const d = `M ${edge.from[0]} ${edge.from[1]} L ${edge.from[0]} ${midY} L ${edge.to[0]} ${midY} L ${edge.to[0]} ${edge.to[1] + 2}`;
              return (
                <g key={`edge-${idx}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke="var(--accent-cyan)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    markerEnd={`url(#arrow-accent-${diagramId})`}
                  />
                  {edge.label && (
                    <text
                      x={(edge.from[0] + edge.to[0]) / 2}
                      y={midY + 14}
                      textAnchor="middle"
                      fill="var(--accent-cyan)"
                      fontFamily="var(--font-mono)"
                      fontSize="10"
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            }
            return (
              <line
                key={`edge-${idx}`}
                x1={edge.from[0]}
                y1={edge.from[1]}
                x2={edge.to[0] - 2}
                y2={edge.to[1]}
                stroke="var(--ink-muted)"
                strokeWidth="1.5"
                markerEnd={`url(#arrow-${diagramId})`}
              />
            );
          })}

          {/* Nodes */}
          {spec.nodes.map((node) => {
            const isSelected = node.id === activeNode.id;
            const fill = isSelected
              ? "var(--accent-soft)"
              : node.core
                ? "var(--accent-soft)"
                : "var(--bg)";
            const stroke = isSelected
              ? "var(--accent-cyan)"
              : node.core
                ? "var(--accent-border)"
                : "var(--border-strong)";
            const strokeWidth = isSelected ? 2 : 1.25;
            const cx = node.x + node.w / 2;
            const cy = node.y + node.h / 2;

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label}: ${node.sublabel}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(node.id)}
                onMouseEnter={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="8"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                />
                {node.core && (
                  <rect
                    x={node.x + 8}
                    y={node.y + 7}
                    width={node.w - 16}
                    height="2.5"
                    rx="1.25"
                    fill="var(--accent)"
                    opacity={isSelected ? 1 : 0.6}
                  />
                )}
                <text
                  x={cx}
                  y={cy - 4}
                  textAnchor="middle"
                  fill="var(--ink)"
                  fontFamily="var(--font-sans)"
                  fontSize="11.5"
                  fontWeight="600"
                >
                  {node.label}
                </text>
                <text
                  x={cx}
                  y={cy + 13}
                  textAnchor="middle"
                  fill={node.core ? "var(--accent-cyan)" : "var(--ink-muted)"}
                  fontFamily="var(--font-mono)"
                  fontSize="9.25"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Inspector Caption */}
      <div className="mt-3 rounded-xl border border-border bg-surface-elevated/85 px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-mono text-[11px] font-medium text-accent-hover">
            {activeNode.inspector.stage}
          </div>
          {activeNode.inspector.spec && (
            <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary">
              {activeNode.inspector.spec}
            </span>
          )}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
          {activeNode.inspector.detail}
        </p>
      </div>

      {spec.footerNote && (
        <div className="mt-2 px-1 font-mono text-[10px] text-ink-muted">
          {spec.footerNote}
        </div>
      )}
    </div>
  );
}

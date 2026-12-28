import { ImageResponse } from "next/og";

export const alt = "Kondapalle Akshaya — Generative AI & Data Systems Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(99,102,241,0.34), rgba(5,6,10,0) 70%), linear-gradient(180deg, #090C14 0%, #05060A 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#F8FAFC",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #6366F1 0%, #38BDF8 100%)",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                fontWeight: 700,
                letterSpacing: "0.06em",
              }}
            >
              KA
            </div>
            <div
              style={{
                fontSize: "18px",
                color: "#94A3B8",
                fontWeight: 500,
              }}
            >
              akshaya.ai · portfolio
            </div>
          </div>
          <div
            style={{
              fontSize: "15px",
              color: "#818CF8",
              background: "rgba(99,102,241,0.16)",
              border: "1px solid rgba(129,140,248,0.36)",
              padding: "8px 18px",
              borderRadius: "999px",
              fontWeight: 500,
            }}
          >
            M.Tech AI &amp; ML · SRM University-AP
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 700,
              color: "#F8FAFC",
              letterSpacing: "-0.04em",
              lineHeight: 1.04,
            }}
          >
            Kondapalle Akshaya
          </div>
          <div
            style={{
              fontSize: "38px",
              background: "linear-gradient(90deg, #818CF8 0%, #38BDF8 100%)",
              backgroundClip: "text",
              color: "#818CF8",
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            Building Intelligent AI &amp; Data Systems.
          </div>
          <div
            style={{
              fontSize: "21px",
              color: "#94A3B8",
              maxWidth: "860px",
              lineHeight: 1.45,
              marginTop: "6px",
            }}
          >
            Multi-LLM orchestration, RAG evaluation frameworks, multimodal generative models, and high-throughput DuckDB OLAP analytics.
          </div>
        </div>

        {/* Bottom glass metric strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            background: "rgba(12,15,23,0.85)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "18px",
            padding: "22px 32px",
          }}
        >
          {[
            { value: "9.08 / 10", label: "M.Tech CGPA" },
            { value: "0.8758", label: "Medical F1" },
            { value: "86.28%", label: "AHNG-GAN Acc" },
            { value: "3+ LLMs", label: "Prod Routing" },
          ].map((item) => (
            <div
              key={item.label}
              style={{ display: "flex", flexDirection: "column", gap: "4px" }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  color: "#F8FAFC",
                }}
              >
                {item.value}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "#64748B",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

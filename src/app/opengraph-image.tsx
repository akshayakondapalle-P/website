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
          background: "#FAFAF8",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "1px solid #E5E3DC",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #E5E3DC",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "8px",
                background: "#111318",
                color: "#FAFAF8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 600,
                letterSpacing: "0.08em",
              }}
            >
              KA
            </div>
            <div
              style={{
                fontSize: "18px",
                color: "#475060",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Editorial AI Portfolio
            </div>
          </div>
          <div
            style={{
              fontSize: "16px",
              color: "#1D4ED8",
              background: "#EFF6FF",
              border: "1px solid #BFDBFE",
              padding: "8px 18px",
              borderRadius: "999px",
              fontWeight: 500,
            }}
          >
            M.Tech AI &amp; ML · SRM University-AP
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 600,
              color: "#111318",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Kondapalle Akshaya
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#1D4ED8",
              fontWeight: 500,
              letterSpacing: "-0.01em",
            }}
          >
            Generative AI &amp; Data Systems Engineer
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#475060",
              maxWidth: "880px",
              lineHeight: 1.45,
            }}
          >
            Multi-LLM orchestration, RAG evaluation frameworks, multimodal generative models, and high-throughput DuckDB OLAP analytics.
          </div>
        </div>

        {/* Bottom metric strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #E5E3DC",
            paddingTop: "24px",
          }}
        >
          {[
            { value: "9.08 / 10", label: "M.Tech CGPA" },
            { value: "0.8758", label: "Medical BERTScore F1" },
            { value: "86.28%", label: "AHNG-GAN Accuracy" },
            { value: "3+ LLMs", label: "Production Routing" },
          ].map((item) => (
            <div
              key={item.label}
              style={{ display: "flex", flexDirection: "column", gap: "4px" }}
            >
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 600,
                  color: "#111318",
                }}
              >
                {item.value}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  color: "#5C6573",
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

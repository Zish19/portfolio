import { ImageResponse } from "next/og";
import { siteMeta } from "@/data/portfolio";

export const runtime = "edge";
export const alt = siteMeta.title;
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
          background: "#0A2729",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          color: "#f8f8f8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: "28px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#D86A60",
          }}
        >
          {siteMeta.brand}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "72px", fontWeight: 700, lineHeight: 1.05 }}>
            Shivam Kumar
          </div>
          <div style={{ fontSize: "36px", color: "#D86A60", fontWeight: 600 }}>
            AI/ML Engineer and Open Source Contributor
          </div>
          <div style={{ fontSize: "24px", color: "rgba(248,248,248,0.78)" }}>
            RAG pipelines, LLM apps, dlang/dmd, Microsoft Windows Terminal
          </div>
        </div>
        <div
          style={{
            fontSize: "20px",
            color: "rgba(248,248,248,0.6)",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>KIET and IIT Madras (2025 - 2029)</span>
          <span>github.com/Zish19</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

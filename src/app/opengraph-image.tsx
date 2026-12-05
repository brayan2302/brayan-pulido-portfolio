import { ImageResponse } from "next/og";

export const alt =
  "Brayan Pulido | Engineering AI Automation & Next.js Systems for Scalable Growth";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at 85% 20%, #03045e 0%, #050b18 55%, #03060f 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Domain + Status */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(0, 180, 216, 0.15)",
              border: "1px solid rgba(144, 224, 239, 0.45)",
              fontSize: "20px",
              color: "#caf0f8",
            }}
          >
            <span>www.brayanantonio.lat</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              fontSize: "18px",
              color: "#6ee7b7",
            }}
          >
            <span>6+ Years Remote &bull; n8n, AI &amp; Next.js</span>
          </div>
        </div>

        {/* Center: Name & Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "24px",
              fontWeight: 700,
              color: "#90e0ef",
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            Brayan Pulido &bull; Available for B2B Projects
          </div>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-1.5px",
              maxWidth: "1040px",
            }}
          >
            Engineering AI Automation &amp; Next.js Systems for Scalable Growth.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            End-to-end n8n &amp; AI automation systems (Claude, OpenAI, Mistral), fast Next.js apps, and reliable CRM integrations.
          </div>
        </div>

        {/* Bottom: Tech Stack Pills */}
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
          {[
            "n8n & AI Agents",
            "Claude & LLMs",
            "Next.js & Supabase",
            "CRM Sync",
            "TypeScript",
          ].map(
            (tag) => (
              <div
                key={tag}
                style={{
                  padding: "10px 20px",
                  borderRadius: "14px",
                  background: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  fontSize: "20px",
                  color: "#f1f5f9",
                }}
              >
                {tag}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}

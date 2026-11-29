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
            "radial-gradient(circle at 85% 20%, #4c1d95 0%, #09090d 55%, #050508 100%)",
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
              background: "rgba(168, 85, 247, 0.15)",
              border: "1px solid rgba(168, 85, 247, 0.4)",
              fontSize: "20px",
              color: "#e9d5ff",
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
            <span>+6 Years Global Remote &bull; Zero-Downtime</span>
          </div>
        </div>

        {/* Center: Name & Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "24px",
              fontWeight: 700,
              color: "#c084fc",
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
            Helping startups &amp; agencies cut manual ops by 80% with n8n workflows, high-converting Next.js apps, Klaviyo flows &amp; CRM automation.
          </div>
        </div>

        {/* Bottom: Tech Stack Pills */}
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
          {[
            "n8n & AI Agents",
            "Next.js & Supabase",
            "Klaviyo Flows",
            "CRM Sales Ops",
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

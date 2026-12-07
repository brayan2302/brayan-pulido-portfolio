import { ImageResponse } from "next/og";

export const alt =
  "Brayan Pulido | AI Automation (n8n) & Next.js Systems Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }];
}

export default async function LocalizedOpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const isEs = lang === "es";

  const tags = isEs
    ? [
        "n8n & IA Self-Hosted",
        "Docker & APIs",
        "Claude & Gemini",
        "Next.js & Supabase",
        "WhatsApp + Chatwoot",
      ]
    : [
        "Self-Hosted n8n & AI",
        "Docker & APIs",
        "Claude & Gemini",
        "Next.js & Supabase",
        "WhatsApp + Chatwoot",
      ];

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
            "radial-gradient(circle at 85% 20%, #0E0E55 0%, #0A0A2E 55%, #07071A 100%)",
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
              background: "rgba(67, 67, 215, 0.22)",
              border: "1px solid rgba(154, 154, 238, 0.45)",
              fontSize: "20px",
              color: "#F0F0FC",
            }}
          >
            <span>{`www.brayanantonio.lat/${isEs ? "es" : "en"}`}</span>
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
            <span>
              {isEs
                ? "6+ años en remoto • n8n, IA & Next.js"
                : "6+ Years Remote • n8n, AI & Next.js"}
            </span>
          </div>
        </div>

        {/* Center: Name & Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "24px",
              fontWeight: 700,
              color: "#9A9AEE",
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            {isEs
              ? "Brayan Pulido • Disponible para proyectos B2B"
              : "Brayan Pulido • Available for B2B Projects"}
          </div>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-1.5px",
              maxWidth: "1040px",
            }}
          >
            {isEs
              ? "Automatización con IA & Sistemas Next.js para escalar."
              : "Engineering AI Automation & Next.js Systems for Scalable Growth."}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            {isEs
              ? "Flujos end-to-end en n8n e IA (Claude, Gemini, OpenAI), aplicaciones rápidas en Next.js e integraciones CRM."
              : "End-to-end n8n & AI automation systems (Claude, Gemini, OpenAI), fast Next.js apps, and reliable CRM integrations."}
          </div>
        </div>

        {/* Bottom: Tech Stack Pills */}
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                padding: "10px 20px",
                borderRadius: "14px",
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(154, 154, 238, 0.25)",
                fontSize: "20px",
                color: "#F0F0FC",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}

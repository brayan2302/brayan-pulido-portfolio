"use client";

import React from "react";
import {
  Sparkles,
  Scissors,
  Mail,
  MessageCircle,
  Globe,
  Cpu,
  Server,
  ShieldCheck,
  Mic,
  Landmark,
  Volume2,
} from "lucide-react";

const CUSTOM_ICON_MAP: Record<string, string> = {
  imagekit: "https://a.favicon.im/imagekit.io?larger=true",
  chatwoot: "https://a.favicon.im/chatwoot.com?larger=true",
  "chatwoot (self-hosted)": "https://a.favicon.im/chatwoot.com?larger=true",
  capcut: "https://a.favicon.im/capcut.com?larger=true",
};

const SLUG_MAP: Record<string, { slug: string; invertInDark?: boolean }> = {
  n8n: { slug: "n8n" },
  "n8n (self-hosted)": { slug: "n8n" },
  docker: { slug: "docker" },
  "docker & docker compose": { slug: "docker" },
  "google gemini api": { slug: "googlegemini" },
  "gemini api": { slug: "googlegemini" },
  gemini: { slug: "googlegemini" },
  "next.js": { slug: "nextdotjs", invertInDark: true },
  react: { slug: "react" },
  typescript: { slug: "typescript" },
  supabase: { slug: "supabase" },
  "tailwind css": { slug: "tailwindcss" },
  tailwind: { slug: "tailwindcss" },
  "framer motion": { slug: "framer", invertInDark: true },
  figma: { slug: "figma" },
  mistral: { slug: "mistralai" },
  "mistral ai": { slug: "mistralai" },
  claude: { slug: "claude" },
  "claude ai": { slug: "claude" },
  openai: { slug: "openai", invertInDark: true },
  anthropic: { slug: "anthropic", invertInDark: true },
  prismjs: { slug: "prism", invertInDark: true },
  "davinci resolve": { slug: "davinciresolve" },
  whatsapp: { slug: "whatsapp" },
  "whatsapp api": { slug: "whatsapp" },
  "whatsapp cloud api (meta)": { slug: "whatsapp" },
  linkedin: { slug: "linkedin" },
  "linkedin b2b": { slug: "linkedin" },
  tiktok: { slug: "tiktok", invertInDark: true },
  "reels / tiktok": { slug: "tiktok", invertInDark: true },
  "hubspot / crm": { slug: "hubspot" },
  "react bits": { slug: "react" },
  webgl: { slug: "webgl", invertInDark: true },
  "recaptcha v3": { slug: "google" },
  "rest apis": { slug: "openapiinitiative" },
  vercel: { slug: "vercel", invertInDark: true },
  github: { slug: "github", invertInDark: true },
};

function FallbackIcon({ name, className }: { name: string; className: string }) {
  const lower = name.toLowerCase();
  if (lower.includes("self-hosted")) {
    return <Server className={`${className} text-[#4343D7] dark:text-[#9A9AEE] shrink-0`} />;
  }
  if (lower.includes("ssl") || lower.includes("reverse proxy")) {
    return <ShieldCheck className={`${className} text-[#4343D7] dark:text-[#9A9AEE] shrink-0`} />;
  }
  if (lower.includes("bcv")) {
    return <Landmark className={`${className} text-[#4343D7] dark:text-[#9A9AEE] shrink-0`} />;
  }
  if (lower.includes("multimodal") || lower.includes("voz") || lower.includes("voice")) {
    return <Mic className={`${className} text-[#4343D7] dark:text-[#9A9AEE] shrink-0`} />;
  }
  if (lower.includes("sound")) {
    return <Volume2 className={`${className} text-[#4343D7] dark:text-[#9A9AEE] shrink-0`} />;
  }
  if (lower.includes("capcut")) {
    return <Scissors className={`${className} text-[#4343D7] dark:text-[#6F6FE5] shrink-0`} />;
  }
  if (lower.includes("klaviyo")) {
    return <Mail className={`${className} text-emerald-600 dark:text-emerald-400 shrink-0`} />;
  }
  if (lower.includes("whatsapp")) {
    return <MessageCircle className={`${className} text-emerald-600 dark:text-emerald-400 shrink-0`} />;
  }
  if (lower.includes("webhook") || lower.includes("api")) {
    return <Globe className={`${className} text-[#0E0E55] dark:text-[#9A9AEE] shrink-0`} />;
  }
  if (lower.includes("openai") || lower.includes("ai") || lower.includes("ia")) {
    return <Sparkles className={`${className} text-[#4343D7] dark:text-[#6F6FE5] shrink-0`} />;
  }
  return <Cpu className={`${className} text-[#4343D7] dark:text-[#6F6FE5] shrink-0`} />;
}

export function TechLogo({
  name,
  className = "w-3.5 h-3.5",
}: {
  name: string;
  className?: string;
}) {
  const lower = name.toLowerCase();
  const customUrl = CUSTOM_ICON_MAP[lower];
  const match = SLUG_MAP[lower];

  if (customUrl) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={customUrl}
        alt={name}
        width={16}
        height={16}
        loading="lazy"
        className={`${className} shrink-0 rounded-sm object-contain`}
      />
    );
  }

  if (match) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={`https://cdn.simpleicons.org/${match.slug}`}
        alt={name}
        width={16}
        height={16}
        loading="lazy"
        className={`${className} shrink-0 object-contain ${match.invertInDark ? "dark:invert" : ""
          }`}
      />
    );
  }

  return <FallbackIcon name={name} className={className} />;
}

interface TechBadgeProps {
  name: string;
  size?: "sm" | "md";
}

export function TechBadge({ name, size = "sm" }: TechBadgeProps) {
  const paddingClass =
    size === "md" ? "px-3.5 py-2 text-xs sm:text-sm" : "px-2.5 py-1 text-[11px]";
  const iconSize = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg font-mono bg-slate-900/[0.04] dark:bg-white/[0.05] hover:bg-[#C5C5F5]/45 dark:hover:bg-[#4343D7]/20 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 hover:border-[#9A9AEE] dark:hover:border-[#6F6FE5]/40 transition-colors ${paddingClass}`}
    >
      <TechLogo name={name} className={iconSize} />
      <span>{name}</span>
    </span>
  );
}

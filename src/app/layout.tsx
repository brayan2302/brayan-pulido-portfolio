import type { Metadata } from "next";
import Script from "next/script";
import { Instrument_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { PreferencesProvider } from "@/context/PreferencesContext";
import { CookieBanner } from "@/components/CookieBanner";
import { AiChatbot } from "@/components/AiChatbot";
import { AppleCursor } from "@/components/AppleCursor";
import { CornerRouteLoader } from "@/components/CornerRouteLoader";
import { RecaptchaBadge } from "@/components/RecaptchaBadge";
import { CONTACT_INFO } from "@/data/portfolio";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const SITE_URL = "https://www.brayanantonio.lat";
const RECAPTCHA_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
  "6LfLRSkuAAAAAHyDl1AeJWvAHk6RDIpAiqeqlVlM";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Brayan Pulido | Ingeniero de Automatización IA & Next.js",
    template: "%s | Brayan Pulido",
  },
  description:
    "Automatización con n8n e IA, desarrollo web en Next.js y CRM para startups y agencias. Elimina tareas manuales y escala. +6 años en remoto.",
  keywords: [
    "Brayan Pulido",
    "Ingeniero de Automatización IA",
    "AI Automation Engineer",
    "Automatización con IA",
    "n8n Developer",
    "Next.js Developer",
    "Desarrollador Web Remoto",
    "Supabase CRM",
    "Agentes de IA B2B",
  ],
  authors: [{ name: "Brayan Pulido", url: SITE_URL }],
  creator: "Brayan Pulido",
  publisher: "Brayan Pulido",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      es: `${SITE_URL}/es`,
      "es-VE": `${SITE_URL}/es`,
      en: `${SITE_URL}/en`,
      "en-US": `${SITE_URL}/en`,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    title: "Brayan Pulido | Automatización IA (n8n) & Sistemas Next.js",
    description:
      "Automatización de operaciones con n8n e IA, desarrollo web rápido en Next.js y sincronización CRM para equipos remotos.",
    url: SITE_URL,
    siteName: "Brayan Pulido — Portafolio",
    locale: "es_VE",
    alternateLocale: ["en_US"],
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brayan Pulido | Automatización IA (n8n) & Sistemas Next.js",
    description:
      "Flujos autónomos en n8n, agentes IA y aplicaciones Next.js diseñadas para escalar operaciones B2B.",
    creator: "@brayanpulido",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "VE-A",
    "geo.placename": "La Victoria, Aragua, Venezuela",
    "geo.position": "10.2241;-67.3236",
    ICBM: "10.2241, -67.3236",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Person", "ProfessionalService"],
      "@id": `${SITE_URL}/#person`,
      name: "Brayan Pulido",
      url: SITE_URL,
      jobTitle: "AI Automation Engineer & Full-Stack Developer",
      description:
        "Especialista en flujos de trabajo inteligentes con IA (n8n, LLMs), desarrollo web con Next.js y edición de contenido vertical.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "La Victoria",
        addressRegion: "Aragua",
        addressCountry: "VE",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 10.2241,
        longitude: -67.3236,
      },
      sameAs: [
        CONTACT_INFO.linkedinUrl,
        CONTACT_INFO.githubUrl,
        CONTACT_INFO.whatsappUrl,
        "https://www.workana.com/e/1caf0e229a2e54c333c187de6a47d431",
        "https://es.fiverr.com/s/ZozQ7Rp",
        "https://www.freelancer.es/u/brayanelcrack23",
      ],
      knowsAbout: [
        "AI Automation",
        "n8n",
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "Tailwind CSS",
        "Framer Motion",
        "LLMs & OpenAI API",
        "Video Editing (DaVinci Resolve, CapCut)",
      ],
      priceRange: "$$",
      areaServed: ["Global", "Latin America", "United States", "Spain"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios Profesionales de Brayan Pulido",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Automatización con IA (n8n & LLMs)",
              description:
                "Integración de agentes, WhatsApp y CRMs con flujos autónomos en n8n.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Desarrollo Web & Landing Pages (Next.js)",
              description:
                "Landing pages y plataformas de alta velocidad optimizadas para conversión.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Edición Vertical & Email Marketing",
              description:
                "Piezas audiovisuales dinámicas para TikTok/Reels y secuencias de retención.",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Brayan Pulido | Portafolio Oficial",
      publisher: {
        "@id": `${SITE_URL}/#person`,
      },
      inLanguage: ["es", "en"],
    },
  ],
};

const PREFS_DETECTION_SCRIPT = `
(function() {
  try {
    var storedTheme = window.localStorage.getItem('bp_theme');
    var theme = (storedTheme === 'light' || storedTheme === 'dark') ? storedTheme : 'light';
    var root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.colorScheme = theme;

    var pathLang = null;
    try {
      var p = window.location.pathname || '';
      if (p === '/en' || p.indexOf('/en/') === 0) pathLang = 'en';
      else if (p === '/es' || p.indexOf('/es/') === 0) pathLang = 'es';
    } catch (e) {}
    var urlLang = null;
    try {
      urlLang = new URLSearchParams(window.location.search).get('lang');
    } catch (e) {}
    var storedLang = window.localStorage.getItem('bp_lang');
    var navLang = (navigator.language || navigator.userLanguage || 'es').toLowerCase();
    var detectedLang = navLang.startsWith('es') ? 'es' : 'en';
    var lang = pathLang
      ? pathLang
      : (urlLang === 'es' || urlLang === 'en')
        ? urlLang
        : (storedLang === 'es' || storedLang === 'en')
          ? storedLang
          : detectedLang;
    root.lang = lang;

    window.__INITIAL_PREFS__ = { theme: theme, lang: lang };
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${instrumentSans.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFS_DETECTION_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)] selection:bg-purple-500/30 selection:text-white antialiased"
        suppressHydrationWarning
      >
        <PreferencesProvider>
          <AppleCursor />
          {children}
          <CookieBanner />
          <AiChatbot />
          <CornerRouteLoader />
          <RecaptchaBadge />
        </PreferencesProvider>
        <Analytics />
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

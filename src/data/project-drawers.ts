import type { Lang } from "@/context/PreferencesContext";

export interface ProjectDrawerData {
  id: string;
  title: string;
  overview: string;
  responsibilities: Array<{
    label: string;
    detail: string;
  }>;
  stack: string[];
  metrics: Array<{
    value: string;
    label: string;
  }>;
  feedback: {
    author: string;
    country: string;
    quote: string;
    spent: string;
  };
  liveUrl: string;
}

const DRAWERS_EN: Record<string, ProjectDrawerData> = {
  widestep: {
    id: "widestep",
    title: "AI Automation & Lead Generation Pipeline",
    overview:
      "WideStep / Elevate Group needed a scalable system to automate the generation of pre-landing listicles and lead qualification. They had an existing architecture but required optimization for production reliability, UTF-8 integrity, and AI integration.",
    responsibilities: [
      {
        label: "Architecting the Workflow",
        detail:
          "Designed and implemented data pipelines in n8n Cloud to handle massive pre-landing content generation.",
      },
      {
        label: "AI Integration",
        detail:
          "Connected Mistral AI & LLM APIs for automated processing, formatting, and scoring of inbound leads.",
      },
      {
        label: "Backend & Database",
        detail:
          "Built the Next.js admin panel and structured the Supabase relational database & Storage bucket.",
      },
      {
        label: "Error Handling & UTF-8 Shield",
        detail:
          "Implemented strict binary UTF-8 validation and webhook error handling to prevent duplicates and minimize API costs.",
      },
    ],
    stack: ["n8n", "Next.js", "Supabase", "Mistral AI", "REST APIs"],
    metrics: [
      { value: "-80%", label: "Manual Operations" },
      { value: "100+", label: "Leads / Day" },
      { value: "-35%", label: "API Costs" },
      { value: "0s", label: "Downtime" },
    ],
    feedback: {
      author: "Carlos M.",
      country: "USA",
      quote:
        "Brayan solved in weeks what would have taken months with a traditional agency. He connected our Supabase dashboard with n8n workflows and operations started running on autopilot. Total autonomy and spotless delivery.",
      spent: "$10K+",
    },
    liveUrl: "https://widestepshoe.com/",
  },
  kimmon: {
    id: "kimmon",
    title: "High-Conversion B2B Interface & Outreach",
    overview:
      "Kimmon needed a modern B2B interface and a structured design system capable of supporting high-volume LinkedIn outreach campaigns without friction in the prospect onboarding flow.",
    responsibilities: [
      {
        label: "UI/UX Redesign",
        detail:
          "Redesigned the core B2B interface in Figma with clear value propositions and conversion-first layouts.",
      },
      {
        label: "Modular Design System",
        detail:
          "Implemented reusable React & Next.js components to accelerate landing page and campaign launches.",
      },
      {
        label: "Outreach Alignment",
        detail:
          "Synced frontend landing experiences with automated LinkedIn B2B prospecting funnels.",
      },
      {
        label: "Performance Optimization",
        detail:
          "Optimized animations with Framer Motion for smooth 60fps rendering across desktop and mobile.",
      },
    ],
    stack: ["Figma", "Next.js", "Framer Motion", "LinkedIn B2B", "Tailwind CSS"],
    metrics: [
      { value: "+42%", label: "Qualified B2B Leads" },
      { value: "2.4x", label: "Faster Ship Speed" },
      { value: "60fps", label: "Smooth Motion" },
      { value: "100%", label: "Brand Consistency" },
    ],
    feedback: {
      author: "Lucía R.",
      country: "Spain",
      quote:
        "His hybrid profile is a cheat code. He understands UI/UX, code, and automation alike. He elevated our B2B LinkedIn outreach with impressive execution speed and a focus on measurable results.",
      spent: "$5K+",
    },
    liveUrl: "https://kimoon.io/",
  },
  creandovisual: {
    id: "creandovisual",
    title: "High-Performance Landing Page & AI Assets",
    overview:
      "Creandovisual required an ultra-fast, visually striking landing page engineered to turn cold social traffic into direct WhatsApp consultations and booked calls.",
    responsibilities: [
      {
        label: "Next.js Engineering",
        detail:
          "Built a static-first Next.js architecture achieving a 99 Lighthouse Performance score.",
      },
      {
        label: "AI Visual Production",
        detail:
          "Generated and curated custom AI visual assets integrated seamlessly into the dark/light UI.",
      },
      {
        label: "CDN & Image Optimization",
        detail:
          "Configured ImageKit global CDN with automatic WebP/AVIF compression for instant mobile loads.",
      },
      {
        label: "Conversion Funnel",
        detail:
          "Structured CTAs and social proof directly around WhatsApp booking to maximize lead capture.",
      },
    ],
    stack: ["Next.js", "Tailwind CSS", "ImageKit", "AI Assets", "TypeScript"],
    metrics: [
      { value: "99", label: "Lighthouse Score" },
      { value: "<0.8s", label: "First Paint" },
      { value: "+55%", label: "WhatsApp Bookings" },
      { value: "100%", label: "Mobile Ready" },
    ],
    feedback: {
      author: "Andrés V.",
      country: "Colombia",
      quote:
        "Working async with Brayan is super smooth. He always replies on time, suggests technical improvements we hadn't thought of, and the landing page flies in both performance (99 Lighthouse) and design.",
      spent: "$3K+",
    },
    liveUrl: "https://www.instagram.com/creandovisual/?hl=es-la",
  },
  "reels-tiktok": {
    id: "reels-tiktok",
    title: "High-CTR Media & Video Automation",
    overview:
      "Growth-focused vertical video production system engineered to stop the scroll in the first 3 seconds and drive qualified traffic to B2B offers and landing pages.",
    responsibilities: [
      {
        label: "3-Second Hook Engineering",
        detail:
          "Structured visual and verbal hooks designed specifically to maximize initial retention.",
      },
      {
        label: "Dynamic Editing & Sound Design",
        detail:
          "Edited high-pacing Reels and TikToks in CapCut and DaVinci Resolve with custom SFX and B-roll.",
      },
      {
        label: "Retention Captions",
        detail:
          "Created dynamic kinetic typography captions optimized for mute-first social feeds.",
      },
      {
        label: "CTA Optimization",
        detail:
          "Aligned closing frames with automated DM/WhatsApp keyword triggers for lead capture.",
      },
    ],
    stack: ["CapCut", "DaVinci Resolve", "Sound Design", "Motion Captions"],
    metrics: [
      { value: "3s", label: "Scroll-Stop Hook" },
      { value: "+65%", label: "Watch Retention" },
      { value: "3.1x", label: "Higher CTR" },
      { value: "24h", label: "Turnaround" },
    ],
    feedback: {
      author: "Andrés V.",
      country: "Colombia",
      quote:
        "The pacing, sound design, and visual hooks made an immediate difference in our ad creatives and organic Reels.",
      spent: "$3K+",
    },
    liveUrl: "https://www.instagram.com/winnerworldoficial/?hl=es-la",
  },
  "n8n-flows": {
    id: "n8n-flows",
    title: "Autonomous Workflows & CRM Sync",
    overview:
      "Modular AI agent workflows connecting WhatsApp Business, OpenAI/Mistral, and CRMs to qualify leads, summarize calls, and eliminate manual data entry 24/7.",
    responsibilities: [
      {
        label: "Webhook & API Orchestration",
        detail:
          "Connected WhatsApp Business API, web forms, and Calendly events into unified n8n pipelines.",
      },
      {
        label: "LLM Lead Qualification",
        detail:
          "Implemented structured JSON extraction with OpenAI & Mistral to score budget and urgency.",
      },
      {
        label: "CRM Two-Way Sync",
        detail:
          "Automated contact upsert, deal creation, and duplicate prevention in HubSpot, Pipedrive, and Supabase.",
      },
      {
        label: "Cost & Latency Control",
        detail:
          "Engineered prompt caching and lightweight model routing to cut API costs and reply in under 10s.",
      },
    ],
    stack: ["n8n", "Mistral", "OpenAI", "WhatsApp API", "HubSpot / CRM"],
    metrics: [
      { value: "<10s", label: "Lead Response" },
      { value: "-80%", label: "Manual Ops" },
      { value: "24/7", label: "Autonomous Sync" },
      { value: "0", label: "CRM Duplicates" },
    ],
    feedback: {
      author: "Carlos M.",
      country: "USA",
      quote:
        "Our inbound leads get qualified and routed automatically in seconds. Zero manual copy-pasting.",
      spent: "$10K+",
    },
    liveUrl: "https://widestepshoe.com/",
  },
  "saas-landing": {
    id: "saas-landing",
    title: "Modular React Bits Architecture",
    overview:
      "High-contrast SaaS web architecture built with modular interactive components, GPU-accelerated motion, and conversion-focused forms for B2B demand capture.",
    responsibilities: [
      {
        label: "Component Architecture",
        detail:
          "Built a clean, strongly-typed TypeScript component library with Tailwind CSS.",
      },
      {
        label: "GPU-Accelerated Motion",
        detail:
          "Integrated Framer Motion and WebGL/shader backgrounds without hurting Core Web Vitals.",
      },
      {
        label: "Dark & Light Theme System",
        detail:
          "Engineered zero-FOUC theme switching and instant i18n language support.",
      },
      {
        label: "Security & Anti-Spam",
        detail:
          "Added invisible reCAPTCHA v3, honeypots, and rate-limited API routes for lead forms.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS", "WebGL"],
    metrics: [
      { value: "60fps", label: "GPU Animations" },
      { value: "+98", label: "Performance Score" },
      { value: "0ms", label: "Theme Flicker" },
      { value: "100%", label: "Responsive UI" },
    ],
    feedback: {
      author: "Lucía R.",
      country: "Spain",
      quote:
        "Super clean codebase, fast load times, and an interface that immediately stands out to B2B buyers.",
      spent: "$5K+",
    },
    liveUrl: "https://www.brayanantonio.lat/",
  },
};

const DRAWERS_ES: Record<string, ProjectDrawerData> = {
  widestep: {
    ...DRAWERS_EN.widestep,
    title: "Pipeline de Captación & Automatización con IA",
    overview:
      "WideStep / Elevate Group necesitaba un sistema escalable para automatizar la generación de listicles pre-landing y la calificación de leads. Contaban con una arquitectura base, pero requerían optimización para producción, integridad UTF-8 e integración con IA.",
    responsibilities: [
      {
        label: "Arquitectura del Workflow",
        detail:
          "Diseñé e implementé pipelines de datos en n8n Cloud para procesar generación masiva de contenido.",
      },
      {
        label: "Integración de IA",
        detail:
          "Conecté APIs de Mistral AI y LLMs para procesamiento, formateo y scoring automático de leads.",
      },
      {
        label: "Backend & Base de Datos",
        detail:
          "Construí el panel administrativo en Next.js y estructuré la base relacional y Storage en Supabase.",
      },
      {
        label: "Manejo de Errores & Blindaje UTF-8",
        detail:
          "Implementé validación estricta en Buffer UTF-8 para evitar duplicados, proteger caracteres y reducir costos de API.",
      },
    ],
    metrics: [
      { value: "-80%", label: "Operaciones Manuales" },
      { value: "100+", label: "Leads / Día" },
      { value: "-35%", label: "Costos de API" },
      { value: "0s", label: "Caídas" },
    ],
    feedback: {
      ...DRAWERS_EN.widestep.feedback,
      quote:
        "Brayan resolvió en semanas lo que nos habría tomado meses con una agencia tradicional. Conectó nuestro panel en Supabase con flujos en n8n y la operación pasó a correr sola. Autonomía total, cero caídas y entregas impecables.",
    },
  },
  kimmon: {
    ...DRAWERS_EN.kimmon,
    title: "Interfaz B2B & Outreach de Alta Conversión",
    overview:
      "Kimmon necesitaba una interfaz B2B moderna y un sistema de diseño estructurado capaz de soportar campañas de prospección en LinkedIn sin fricción en el registro.",
    responsibilities: [
      {
        label: "Rediseño UI/UX",
        detail:
          "Rediseñé la interfaz principal en Figma con propuestas de valor claras enfocadas en conversión.",
      },
      {
        label: "Sistema de Diseño Modular",
        detail:
          "Implementé componentes reutilizables en React & Next.js para acelerar lanzamientos.",
      },
      {
        label: "Alineación con Outreach",
        detail:
          "Sincronicé las landings con embudos automatizados de prospección B2B en LinkedIn.",
      },
      {
        label: "Optimización de Rendimiento",
        detail:
          "Optimicé micro-interacciones con Framer Motion a 60fps en móvil y escritorio.",
      },
    ],
    metrics: [
      { value: "+42%", label: "Leads B2B Calificados" },
      { value: "2.4x", label: "Velocidad de Entrega" },
      { value: "60fps", label: "Fluidez Visual" },
      { value: "100%", label: "Consistencia" },
    ],
    feedback: {
      ...DRAWERS_EN.kimmon.feedback,
      country: "España",
      quote:
        "Su perfil híbrido es una ventaja injusta. Entiende tanto de UI/UX como de código y automatización. Elevó nuestra prospección B2B en LinkedIn con una velocidad de ejecución impresionante.",
    },
  },
  creandovisual: {
    ...DRAWERS_EN.creandovisual,
    title: "Landing de Alto Rendimiento & Assets IA",
    overview:
      "Creandovisual requería una landing page ultrarrápida y visualmente impactante para convertir tráfico frío de redes en citas directas por WhatsApp.",
    responsibilities: [
      {
        label: "Ingeniería en Next.js",
        detail:
          "Construí una arquitectura estática en Next.js alcanzando 99 puntos en Lighthouse Performance.",
      },
      {
        label: "Producción Visual con IA",
        detail:
          "Generé e integré activos visuales con IA adaptados a la estética de la marca.",
      },
      {
        label: "CDN y Compresión",
        detail:
          "Configuré ImageKit CDN con entrega automática WebP/AVIF para carga instantánea en móvil.",
      },
      {
        label: "Embudo de Conversión",
        detail:
          "Estructuré CTAs y prueba social orientados directamente a agendamiento por WhatsApp.",
      },
    ],
    metrics: [
      { value: "99", label: "Lighthouse Score" },
      { value: "<0.8s", label: "Carga Inicial" },
      { value: "+55%", label: "Citas WhatsApp" },
      { value: "100%", label: "Mobile First" },
    ],
    feedback: {
      ...DRAWERS_EN.creandovisual.feedback,
      quote:
        "Trabajar de forma asíncrona con Brayan es súper fluido. Siempre responde a tiempo, propone mejoras técnicas que no habíamos pensado y la landing vuela tanto en rendimiento (99 Lighthouse) como en diseño.",
    },
  },
  "reels-tiktok": {
    ...DRAWERS_EN["reels-tiktok"],
    title: "Media de Alto CTR & Automatización de Video",
    overview:
      "Sistema de producción audiovisual vertical diseñado para frenar el scroll en los primeros 3 segundos y dirigir tráfico calificado hacia ofertas B2B.",
    responsibilities: [
      {
        label: "Ganchos de 3 Segundos",
        detail:
          "Estructuré hooks visuales y verbales diseñados para maximizar la retención inicial.",
      },
      {
        label: "Edición Dinámica & Diseño Sonoro",
        detail:
          "Edité Reels y TikToks de alto ritmo en CapCut y DaVinci Resolve con SFX y B-roll estratégico.",
      },
      {
        label: "Subtítulos de Retención",
        detail:
          "Creé tipografía cinética optimizada para reproducción sin audio en feeds sociales.",
      },
      {
        label: "Optimización de CTA",
        detail:
          "Alineé cierres con disparadores de DM/WhatsApp para captación automatizada.",
      },
    ],
    metrics: [
      { value: "3s", label: "Gancho Visual" },
      { value: "+65%", label: "Retención" },
      { value: "3.1x", label: "Mayor CTR" },
      { value: "24h", label: "Entrega" },
    ],
    feedback: {
      ...DRAWERS_EN["reels-tiktok"].feedback,
      quote:
        "El ritmo, diseño sonoro y ganchos visuales marcaron una diferencia inmediata en nuestros creativos y Reels orgánicos.",
    },
  },
  "n8n-flows": {
    ...DRAWERS_EN["n8n-flows"],
    title: "Workflows Autónomos & Sync con CRM",
    overview:
      "Flujos modulares de agentes IA conectando WhatsApp Business, OpenAI/Mistral y CRMs para calificar leads, resumir llamadas y eliminar carga manual 24/7.",
    responsibilities: [
      {
        label: "Orquestación de Webhooks & APIs",
        detail:
          "Conecté WhatsApp Business API, formularios web y Calendly en pipelines unificados en n8n.",
      },
      {
        label: "Calificación con LLMs",
        detail:
          "Implementé extracción JSON estructurada con OpenAI y Mistral para calificar presupuesto y urgencia.",
      },
      {
        label: "Sincronización Bidireccional CRM",
        detail:
          "Automaticé creación de contactos, deals y control anti-duplicados en HubSpot, Pipedrive y Supabase.",
      },
      {
        label: "Control de Costos & Latencia",
        detail:
          "Optimicé enrutamiento de modelos ligeros para reducir costos de API y responder en menos de 10s.",
      },
    ],
    metrics: [
      { value: "<10s", label: "Respuesta Lead" },
      { value: "-80%", label: "Ops Manuales" },
      { value: "24/7", label: "Sync Autónomo" },
      { value: "0", label: "Duplicados CRM" },
    ],
    feedback: {
      ...DRAWERS_EN["n8n-flows"].feedback,
      quote:
        "Nuestros leads entrantes se califican y enrutan automáticamente en segundos. Cero copia y pega manual.",
    },
  },
  "saas-landing": {
    ...DRAWERS_EN["saas-landing"],
    title: "Arquitectura Modular React Bits",
    overview:
      "Arquitectura web SaaS de alto contraste construida con componentes modulares interactivos, animaciones aceleradas por GPU y formularios optimizados para demanda B2B.",
    responsibilities: [
      {
        label: "Arquitectura de Componentes",
        detail:
          "Construí una librería de componentes limpia en TypeScript y Tailwind CSS.",
      },
      {
        label: "Animaciones GPU-Accelerated",
        detail:
          "Integré Framer Motion y fondos WebGL sin afectar métricas de Core Web Vitals.",
      },
      {
        label: "Sistema Claro/Oscuro & i18n",
        detail:
          "Implementé cambio de tema sin parpadeos y soporte bilingüe instantáneo.",
      },
      {
        label: "Seguridad & Anti-Spam",
        detail:
          "Añadí reCAPTCHA v3 invisible, honeypots y rate-limiting en rutas de API.",
      },
    ],
    metrics: [
      { value: "60fps", label: "Animaciones GPU" },
      { value: "+98", label: "Performance" },
      { value: "0ms", label: "Sin Parpadeo" },
      { value: "100%", label: "UI Responsiva" },
    ],
    feedback: {
      ...DRAWERS_EN["saas-landing"].feedback,
      country: "España",
      quote:
        "Código súper limpio, carga ultrarrápida y una interfaz que destaca de inmediato frente a compradores B2B.",
    },
  },
};

export function getProjectDrawer(id: string, lang: Lang): ProjectDrawerData {
  const dict = lang === "es" ? DRAWERS_ES : DRAWERS_EN;
  return dict[id] || dict.widestep;
}

import type { Lang } from "@/context/PreferencesContext";

export interface ProjectDrawerData {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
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
  repoUrl?: string;
  hasWalkthrough?: boolean;
}

const DRAWERS_EN: Record<string, ProjectDrawerData> = {
  "orca-quimica": {
    id: "orca-quimica",
    slug: "orca-quimica-ai-agent",
    title: "Omnichannel AI Sales Agent for Orca Química",
    seoTitle: "Omnichannel AI Sales Agent — Orca Química Case Study",
    seoDescription:
      "Case study: Self-hosted Docker stack with WhatsApp Cloud API, n8n, Chatwoot, and Google Gemini API for multimodal voice/image catalog and real-time BCV rate conversion.",
    overview:
      "End-to-end conversational automation system developed on dedicated Self-Hosted infrastructure (Docker & Docker Compose) for ORCA Chemicals Tecnología Química, C.A. (manufacturer of architectural and industrial paints and coatings in Venezuela) in collaboration with Creando Visual. Running self-hosted n8n and Chatwoot instances connected directly to Meta's official WhatsApp Cloud API and Google Gemini API, the assistant automates 24/7 commercial support: answering technical product line questions, sending product presentation images, transcribing voice notes, sharing branch/distributor locations, and calculating instant prices using the real-time BCV official exchange rate.",
    responsibilities: [
      {
        label: "Self-Hosted Infrastructure & Docker",
        detail:
          "Provisioned and orchestrated production Self-Hosted environments using Docker and Docker Compose for n8n, Chatwoot, PostgreSQL, and Redis — with persistent volumes, isolated container networks, SSL termination via reverse proxy, and zero third-party automation seat limits.",
      },
      {
        label: "Workflow Architecture & Orchestration (n8n)",
        detail:
          "Designed and implemented core workflows connecting Meta WhatsApp Business API webhooks with the self-hosted n8n agent engine and persistent conversational memory.",
      },
      {
        label: "Multimodal Integration with Gemini API",
        detail:
          "Configured the AI agent to process natural text, transcribe and understand customer WhatsApp voice notes, and reply with technical sheets and product images based on purchase intent.",
      },
      {
        label: "Dynamic Catalog & Real-Time BCV Rate",
        detail:
          "Built structured lookup tools to validate pricing per presentation (gallon, pail), automatically convert totals into bolivares using live BCV rates, and share store/distributor locations.",
      },
      {
        label: "Omnichannel Inbox & Human Handoff (Chatwoot)",
        detail:
          "Integrated self-hosted Chatwoot to centralize conversations, tag prospects by buying intent, and seamlessly transfer the chat to sales reps when the customer is ready to close.",
      },
    ],
    stack: [
      "Self-Hosted",
      "Docker & Docker Compose",
      "n8n (Self-Hosted)",
      "Chatwoot (Self-Hosted)",
      "Google Gemini API",
      "WhatsApp Cloud API (Meta)",
      "BCV Rate API",
      "Multimodal AI (Voice & Images)",
      "Reverse Proxy, SSL & REST APIs",
    ],
    metrics: [
      { value: "Docker", label: "Self-Hosted Infrastructure" },
      { value: "24/7", label: "Instant WhatsApp Support" },
      { value: "BCV Rate", label: "Real-Time Price Calculation" },
      { value: "Multimodal", label: "Voice Notes + Visual Catalog" },
    ],
    feedback: {
      author: "Creando Visual",
      country: "Venezuela",
      quote:
        "Partnered as a white-label B2B AI implementation for Orca Química (orcaquimica.com) · Contact: creandovisual@creandovisual.com.ve",
      spent: "B2B / White-Label AI Implementation",
    },
    liveUrl: "https://orcaquimica.com",
  },
  widestep: {
    id: "widestep",
    slug: "ai-driven-listicle-generation",
    title: "AI-Driven Listicle Generation",
    seoTitle: "AI-Driven Listicle Generation Case Study",
    seoDescription:
      "Case study: Next.js, Supabase, n8n, and Claude/Mistral AI app generating UTF-8 shielded HTML listicles with a CORS-free preview proxy.",
    overview:
      "End-to-end Next.js, Supabase, and AI automation system built to generate production-ready HTML listicle pages from structured JSON briefs — complete with strict UTF-8 binary shielding and a CORS-free preview proxy.",
    responsibilities: [
      {
        label: "Full-Stack Architecture",
        detail:
          "Built the Next.js admin application connected to Supabase PostgreSQL and Storage buckets for static HTML hosting.",
      },
      {
        label: "AI Content Orchestration",
        detail:
          "Integrated Claude, Mistral AI, and n8n webhooks to transform raw product briefs into structured, responsive HTML listicles.",
      },
      {
        label: "UTF-8 Binary Shielding",
        detail:
          "Implemented strict Buffer UTF-8 validation before Storage upload so special symbols (★, ✓, —) and accents never corrupt.",
      },
      {
        label: "CORS-Free Preview Proxy",
        detail:
          "Engineered an internal /api/preview proxy endpoint for instant sandboxed iframe rendering and one-click HTML download.",
      },
    ],
    stack: ["Next.js", "n8n", "Supabase", "Claude", "Mistral AI", "Tailwind CSS"],
    metrics: [
      { value: "Vercel", label: "Live Production Demo" },
      { value: "GitHub", label: "Public Repository" },
      { value: "UTF-8", label: "Binary Buffer Shield" },
      { value: "Proxy", label: "CORS-Free /api/preview" },
    ],
    feedback: {
      author: "Carlos M.",
      country: "USA",
      quote:
        "Brayan connected our Supabase dashboard with automated AI workflows so listicle production started running reliably without manual formatting bottlenecks.",
      spent: "Verified Project",
    },
    liveUrl: "https://ai-driven-listicle-generation.vercel.app/",
    repoUrl: "https://github.com/brayan2302/AI-Driven-Listicle-Generation",
    hasWalkthrough: true,
  },
  kimmon: {
    id: "kimmon",
    slug: "kimmon-b2b-outreach",
    title: "B2B Interface & Outreach Architecture",
    seoTitle: "Kimmon B2B UI/UX & Outreach Case Study",
    seoDescription:
      "Case study: Figma UI/UX redesign and modular Next.js system aligned with automated B2B LinkedIn outreach campaigns.",
    overview:
      "Kimmon needed a modern B2B interface and a structured component system built to support automated LinkedIn outreach campaigns with zero friction in the prospect flow.",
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
          "Aligned frontend landing pages directly with LinkedIn B2B prospecting sequences.",
      },
      {
        label: "Motion Performance",
        detail:
          "Optimized UI transitions in Framer Motion for smooth 60fps interaction across desktop and mobile.",
      },
    ],
    stack: ["Figma", "Next.js", "Framer Motion", "LinkedIn B2B", "Tailwind CSS"],
    metrics: [
      { value: "Figma", label: "Modular UI System" },
      { value: "Next.js", label: "Production Frontend" },
      { value: "60fps", label: "Motion Performance" },
      { value: "B2B", label: "LinkedIn Funnel Sync" },
    ],
    feedback: {
      author: "Lucía R.",
      country: "Spain",
      quote:
        "Understanding both UI/UX and code/automation made collaboration effortless. He elevated our B2B outreach landing flow quickly and cleanly.",
      spent: "Verified Project",
    },
    liveUrl: "https://kimoon.io/",
  },
  creandovisual: {
    id: "creandovisual",
    slug: "creandovisual-landing-ai",
    title: "High-Speed Landing Page & AI Assets",
    seoTitle: "Creandovisual Next.js Landing & AI Assets Case",
    seoDescription:
      "Case study: Static-first Next.js landing page optimized with ImageKit AVIF CDN and AI visuals driving WhatsApp bookings.",
    overview:
      "Creandovisual required a fast, visually cohesive landing page engineered to route cold social traffic straight into WhatsApp consultations.",
    responsibilities: [
      {
        label: "Next.js Engineering",
        detail:
          "Built a static-first Next.js architecture focused on fast first paint and clean mobile layout.",
      },
      {
        label: "AI Visual Production",
        detail:
          "Generated and curated custom AI visual assets integrated seamlessly into the UI.",
      },
      {
        label: "CDN & Image Optimization",
        detail:
          "Configured ImageKit global CDN with automatic WebP/AVIF compression for instant mobile loads.",
      },
      {
        label: "Conversion Routing",
        detail:
          "Structured CTAs and social proof directly around WhatsApp consultation booking.",
      },
    ],
    stack: ["Next.js", "Tailwind CSS", "ImageKit", "AI Assets", "TypeScript"],
    metrics: [
      { value: "Static", label: "Next.js Architecture" },
      { value: "AVIF", label: "ImageKit Global CDN" },
      { value: "Direct", label: "WhatsApp Booking CTA" },
      { value: "100%", label: "Mobile Responsive" },
    ],
    feedback: {
      author: "Andrés V.",
      country: "Colombia",
      quote:
        "Working async with Brayan is smooth and reliable. He ships on schedule, suggests practical technical improvements, and delivers a fast, polished landing page.",
      spent: "Verified Project",
    },
    liveUrl: "https://www.instagram.com/creandovisual/?hl=es-la",
  },
  "reels-tiktok": {
    id: "reels-tiktok",
    slug: "vertical-video-retention",
    title: "Vertical Video & Retention Editing",
    seoTitle: "Vertical Video & Retention Media Case Study",
    seoDescription:
      "Case study: High-pacing Reels and TikTok production in CapCut and DaVinci Resolve with 3-second visual hooks and sound design.",
    overview:
      "Growth-focused vertical video production system engineered to capture attention in the first 3 seconds and drive traffic to B2B offers and landing pages.",
    responsibilities: [
      {
        label: "3-Second Hook Engineering",
        detail:
          "Structured visual and verbal hooks designed to capture initial scroll attention.",
      },
      {
        label: "Dynamic Editing & Sound Design",
        detail:
          "Edited high-pacing Reels and TikToks in CapCut and DaVinci Resolve with custom SFX and B-roll.",
      },
      {
        label: "Retention Captions",
        detail:
          "Created dynamic kinetic typography captions tailored for mute-first social feeds.",
      },
      {
        label: "CTA Alignment",
        detail:
          "Aligned closing frames with DM/WhatsApp keyword triggers for lead capture.",
      },
    ],
    stack: ["CapCut", "DaVinci Resolve", "Sound Design", "Motion Captions"],
    metrics: [
      { value: "3s", label: "Visual Scroll Hook" },
      { value: "9:16", label: "Vertical Native Format" },
      { value: "SFX", label: "Layered Sound Design" },
      { value: "CTA", label: "DM / WhatsApp Funnel" },
    ],
    feedback: {
      author: "Andrés V.",
      country: "Colombia",
      quote:
        "The pacing, sound design, and visual hooks made an immediate difference in our ad creatives and organic Reels.",
      spent: "Verified Project",
    },
    liveUrl: "https://www.instagram.com/winnerworldoficial/?hl=es-la",
  },
  "n8n-flows": {
    id: "n8n-flows",
    slug: "n8n-crm-autonomous-sync",
    title: "Autonomous Workflows & CRM Sync",
    seoTitle: "n8n Autonomous CRM Sync Case Study",
    seoDescription:
      "Case study: Modular n8n workflows connecting WhatsApp Business, Claude/OpenAI, and CRMs with duplicate-free synchronization.",
    overview:
      "Modular AI workflow architecture connecting WhatsApp Business, Claude/OpenAI, and CRMs to qualify leads, structure payloads, and eliminate manual data entry.",
    responsibilities: [
      {
        label: "Webhook & API Orchestration",
        detail:
          "Connected WhatsApp Business API, web forms, and scheduling events into unified n8n pipelines.",
      },
      {
        label: "LLM Lead Qualification",
        detail:
          "Implemented structured JSON extraction with Claude, OpenAI, and Mistral to classify inbound inquiries.",
      },
      {
        label: "CRM Two-Way Sync",
        detail:
          "Automated contact upsert, deal creation, and duplicate prevention across HubSpot, Pipedrive, and Supabase.",
      },
      {
        label: "Cost & Validation Control",
        detail:
          "Added payload validation and lightweight model routing to keep token usage lean and responses fast.",
      },
    ],
    stack: ["n8n", "Claude", "Mistral", "OpenAI", "WhatsApp API", "HubSpot / CRM"],
    metrics: [
      { value: "JSON", label: "Strict Validation" },
      { value: "24/7", label: "Autonomous Execution" },
      { value: "Zero", label: "CRM Duplicates" },
      { value: "REST", label: "Webhook Orchestration" },
    ],
    feedback: {
      author: "Carlos M.",
      country: "USA",
      quote:
        "Our inbound leads are qualified, validated, and routed automatically without manual copy-pasting.",
      spent: "Verified Project",
    },
    liveUrl: "https://ai-driven-listicle-generation.vercel.app/",
    repoUrl: "https://github.com/brayan2302/AI-Driven-Listicle-Generation",
  },
  "saas-landing": {
    id: "saas-landing",
    slug: "b2b-saas-ui-architecture",
    title: "B2B SaaS UI Architecture",
    seoTitle: "B2B SaaS Next.js UI Architecture Case Study",
    seoDescription:
      "Case study: Modular Next.js & TypeScript SaaS frontend with zero-flicker theming, ES/EN localization, and reCAPTCHA v3.",
    overview:
      "High-contrast SaaS web architecture built with modular interactive TypeScript components, dark/light theming, and anti-spam lead capture.",
    responsibilities: [
      {
        label: "Component Architecture",
        detail:
          "Built a strongly-typed TypeScript component architecture styled with Tailwind CSS.",
      },
      {
        label: "Smooth Motion Layer",
        detail:
          "Integrated subtle Framer Motion interactions tuned to stay snappy on desktop and mobile.",
      },
      {
        label: "Dark & Light Theme + i18n",
        detail:
          "Engineered zero-flicker theme switching and URL/browser-aware ES & EN localization.",
      },
      {
        label: "Security & Anti-Spam",
        detail:
          "Added invisible reCAPTCHA v3, honeypots, CSP headers, and rate-limited API routes.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS", "reCAPTCHA v3"],
    metrics: [
      { value: "SSR", label: "Static App Router" },
      { value: "ES/EN", label: "Bilingual Support" },
      { value: "0ms", label: "Theme Flicker" },
      { value: "v3", label: "reCAPTCHA + Rate Limit" },
    ],
    feedback: {
      author: "Lucía R.",
      country: "Spain",
      quote:
        "Clean codebase, fast load times, and an interface structured clearly for B2B buyers.",
      spent: "Verified Project",
    },
    liveUrl: "https://www.brayanantonio.lat/",
  },
};

const DRAWERS_ES: Record<string, ProjectDrawerData> = {
  "orca-quimica": {
    ...DRAWERS_EN["orca-quimica"],
    title: "Agente Comercial de IA Omnicanal para Orca Química",
    seoTitle: "Agente Comercial de IA Omnicanal — Orca Química | Caso de Estudio",
    seoDescription:
      "Caso de estudio: Stack Self-Hosted en Docker con WhatsApp Cloud API, n8n, Chatwoot y Google Gemini API con lectura de voz, catálogo visual y tasa BCV en tiempo real.",
    overview:
      "Sistema de automatización conversacional end-to-end desplegado sobre infraestructura propia (Self-Hosted con Docker & Docker Compose) para ORCA Chemicals Tecnología Química, C.A. (empresa fabricante de pinturas y recubrimientos arquitectónicos e industriales en Venezuela), en colaboración con la agencia Creando Visual. Operando instancias dedicadas de n8n y Chatwoot conectadas directamente a la API Oficial de WhatsApp (Meta) y Google Gemini API, el asistente automatiza la atención comercial 24/7: responde consultas técnicas sobre líneas de productos, envía imágenes de presentaciones, transcribe notas de voz, indica ubicaciones de puntos de venta y calcula precios actualizados al instante consultando la tasa oficial del Banco Central de Venezuela (BCV).",
    responsibilities: [
      {
        label: "Infraestructura Self-Hosted & Docker",
        detail:
          "Aprovisioné y orquesté el entorno de producción Self-Hosted con Docker y Docker Compose para n8n, Chatwoot, PostgreSQL y Redis — con volúmenes persistentes, redes aisladas entre contenedores, certificados SSL mediante reverse proxy y control total de datos sin límites de suscripciones SaaS.",
      },
      {
        label: "Arquitectura de Flujos & Orquestación (n8n)",
        detail:
          "Diseñé e implementé los workflows principales conectando webhooks de Meta WhatsApp Business API con el motor de agentes en n8n self-hosted y persistencia de memoria conversacional.",
      },
      {
        label: "Integración Multimodal con Gemini API",
        detail:
          "Configuré el agente de IA para procesar texto natural, transcribir y comprender notas de voz de clientes en WhatsApp y responder enviando fichas técnicas junto con imágenes de productos según la intención de compra.",
      },
      {
        label: "Catálogo Dinámico & Tasa BCV en Tiempo Real",
        detail:
          "Desarrollé herramientas de consulta estructurada para validar precios por presentación (galón, cuñete), calcular automáticamente la conversión a bolívares mediante lectura en tiempo real de la tasa BCV y compartir ubicaciones de sucursales/distribuidores.",
      },
      {
        label: "Bandeja Omnicanal & Handoff Humano (Chatwoot)",
        detail:
          "Integré Chatwoot self-hosted como centro de atención para centralizar conversaciones, etiquetar prospectos según intención y transferir el chat a asesores comerciales cuando el cliente está listo para cerrar pedido.",
      },
    ],
    stack: [
      "Self-Hosted",
      "Docker & Docker Compose",
      "n8n (Self-Hosted)",
      "Chatwoot (Self-Hosted)",
      "Google Gemini API",
      "WhatsApp Cloud API (Meta)",
      "Integración API BCV",
      "Procesamiento Multimodal (Voz & Imágenes)",
      "Reverse Proxy, SSL & REST APIs",
    ],
    metrics: [
      { value: "Docker", label: "Infraestructura Self-Hosted" },
      { value: "24/7", label: "Atención Inmediata en WhatsApp" },
      { value: "Tasa BCV", label: "Cálculo de Precios en Tiempo Real" },
      { value: "Multimodal", label: "Lectura de Voz + Catálogo Visual" },
    ],
    feedback: {
      author: "Creando Visual",
      country: "Venezuela",
      quote:
        "Implementación B2B / Marca Blanca para Orca Química (orcaquimica.com) en colaboración con Creando Visual (creandovisual@creandovisual.com.ve).",
      spent: "Agente IA Comercial & Ventas B2B",
    },
    liveUrl: "https://orcaquimica.com",
  },
  widestep: {
    ...DRAWERS_EN.widestep,
    title: "Generación de Listicles con IA",
    seoTitle: "Generación de Listicles con IA | Caso de Estudio",
    seoDescription:
      "Caso de estudio: aplicación en Next.js, Supabase, n8n y Claude/Mistral que compila listicles HTML con blindaje UTF-8 y proxy sin CORS.",
    overview:
      "Sistema end-to-end en Next.js, Supabase y automatización con IA para generar listicles HTML listos para producción a partir de briefs en JSON, con blindaje binario UTF-8 y proxy de previsualización sin CORS.",
    responsibilities: [
      {
        label: "Arquitectura Full-Stack",
        detail:
          "Construí el panel administrativo en Next.js conectado a PostgreSQL y buckets de Supabase Storage.",
      },
      {
        label: "Orquestación de IA",
        detail:
          "Integré Claude, Mistral AI y webhooks en n8n para convertir briefs de producto en listicles HTML responsivos.",
      },
      {
        label: "Blindaje Binario UTF-8",
        detail:
          "Implementé validación estricta en Buffer UTF-8 antes de subir a Storage para proteger símbolos (★, ✓, —) y tildes.",
      },
      {
        label: "Proxy /api/preview sin CORS",
        detail:
          "Creé un endpoint proxy interno para previsualizar en iframe de forma segura y descargar el HTML final.",
      },
    ],
    metrics: [
      { value: "Vercel", label: "Demo en Vivo" },
      { value: "GitHub", label: "Repositorio Público" },
      { value: "UTF-8", label: "Blindaje Binario" },
      { value: "Proxy", label: "Vista /api/preview" },
    ],
    feedback: {
      ...DRAWERS_EN.widestep.feedback,
      quote:
        "Brayan conectó nuestro panel en Supabase con flujos automatizados de IA para producir listicles de forma confiable sin cuellos de botella manuales.",
      spent: "Proyecto Verificado",
    },
  },
  kimmon: {
    ...DRAWERS_EN.kimmon,
    title: "Interfaz B2B & Arquitectura de Outreach",
    seoTitle: "Interfaz B2B & Outreach Kimmon | Caso de Estudio",
    seoDescription:
      "Caso de estudio: rediseño UI/UX en Figma y sistema modular en Next.js alineado con campañas de prospección B2B en LinkedIn.",
    overview:
      "Kimmon necesitaba una interfaz B2B moderna y un sistema de diseño modular capaz de soportar campañas de prospección en LinkedIn sin fricción.",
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
          "Sincronicé las páginas de aterrizaje con secuencias de prospección B2B en LinkedIn.",
      },
      {
        label: "Rendimiento Visual",
        detail:
          "Optimicé transiciones con Framer Motion a 60fps en móvil y escritorio.",
      },
    ],
    metrics: [
      { value: "Figma", label: "Sistema Modular" },
      { value: "Next.js", label: "Frontend Producción" },
      { value: "60fps", label: "Fluidez Visual" },
      { value: "B2B", label: "Flujo LinkedIn" },
    ],
    feedback: {
      ...DRAWERS_EN.kimmon.feedback,
      country: "España",
      quote:
        "Entender tanto de UI/UX como de código y automatización facilitó todo. Elevó nuestro flujo de aterrizaje B2B con gran rapidez.",
      spent: "Proyecto Verificado",
    },
  },
  creandovisual: {
    ...DRAWERS_EN.creandovisual,
    title: "Landing de Alto Rendimiento & Assets IA",
    seoTitle: "Landing Next.js & Assets IA Creandovisual | Caso",
    seoDescription:
      "Caso de estudio: landing estática en Next.js optimizada con ImageKit AVIF y visuales IA orientada a reservas directas por WhatsApp.",
    overview:
      "Creandovisual requería una landing page rápida y visualmente coherente para convertir tráfico frío de redes sociales en consultas directas por WhatsApp.",
    responsibilities: [
      {
        label: "Ingeniería en Next.js",
        detail:
          "Construí una arquitectura estática en Next.js enfocada en carga inicial rápida y diseño mobile-first.",
      },
      {
        label: "Producción Visual con IA",
        detail:
          "Generé e integré activos visuales con IA adaptados a la identidad de la marca.",
      },
      {
        label: "CDN y Compresión",
        detail:
          "Configuré ImageKit CDN con entrega automática WebP/AVIF para carga instantánea en móvil.",
      },
      {
        label: "Embudo a WhatsApp",
        detail:
          "Estructuré CTAs y prueba social orientados directamente a consultas por WhatsApp.",
      },
    ],
    metrics: [
      { value: "Estática", label: "Arquitectura Next.js" },
      { value: "AVIF", label: "ImageKit CDN" },
      { value: "Directo", label: "Agenda WhatsApp" },
      { value: "100%", label: "Mobile First" },
    ],
    feedback: {
      ...DRAWERS_EN.creandovisual.feedback,
      quote:
        "Trabajar de forma asíncrona con Brayan es súper fluido. Siempre responde a tiempo, propone mejoras técnicas útiles y entrega una landing rápida y cuidada.",
      spent: "Proyecto Verificado",
    },
  },
  "reels-tiktok": {
    ...DRAWERS_EN["reels-tiktok"],
    title: "Media Vertical & Edición de Retención",
    seoTitle: "Video Vertical & Retención B2B | Caso de Estudio",
    seoDescription:
      "Caso de estudio: edición de Reels y TikToks en CapCut y DaVinci Resolve con ganchos de 3 segundos y diseño sonoro para conversión.",
    overview:
      "Sistema de producción audiovisual vertical diseñado para captar atención en los primeros 3 segundos y dirigir tráfico hacia ofertas y landings B2B.",
    responsibilities: [
      {
        label: "Ganchos de 3 Segundos",
        detail:
          "Estructuré hooks visuales y verbales diseñados para frenar el scroll inicial.",
      },
      {
        label: "Edición Dinámica & Diseño Sonoro",
        detail:
          "Edité Reels y TikToks en CapCut y DaVinci Resolve con SFX y B-roll estratégico.",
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
      { value: "9:16", label: "Formato Nativo" },
      { value: "SFX", label: "Diseño Sonoro" },
      { value: "CTA", label: "Embudo DM/WhatsApp" },
    ],
    feedback: {
      ...DRAWERS_EN["reels-tiktok"].feedback,
      quote:
        "El ritmo, diseño sonoro y ganchos visuales marcaron una diferencia inmediata en nuestros creativos y Reels orgánicos.",
      spent: "Proyecto Verificado",
    },
  },
  "n8n-flows": {
    ...DRAWERS_EN["n8n-flows"],
    title: "Workflows Autónomos & Sync con CRM",
    seoTitle: "Workflows Autónomos n8n & Sync CRM | Caso de Estudio",
    seoDescription:
      "Caso de estudio: flujos modulares en n8n conectando WhatsApp, Claude/OpenAI y CRMs con validación JSON sin registros duplicados.",
    overview:
      "Flujos modulares con IA conectando WhatsApp Business, Claude/OpenAI y CRMs para calificar leads, validar payloads y eliminar carga manual.",
    responsibilities: [
      {
        label: "Orquestación de Webhooks & APIs",
        detail:
          "Conecté WhatsApp Business API, formularios web y citas en pipelines unificados en n8n.",
      },
      {
        label: "Calificación con LLMs",
        detail:
          "Implementé extracción JSON estructurada con Claude, OpenAI y Mistral para clasificar consultas.",
      },
      {
        label: "Sincronización Bidireccional CRM",
        detail:
          "Automaticé creación de contactos, deals y control anti-duplicados en HubSpot, Pipedrive y Supabase.",
      },
      {
        label: "Control de Costos & Validación",
        detail:
          "Añadí validación de esquema y enrutamiento eficiente de modelos para mantener latencia y costos bajos.",
      },
    ],
    metrics: [
      { value: "JSON", label: "Validación Estricta" },
      { value: "24/7", label: "Ejecución Autónoma" },
      { value: "Cero", label: "Duplicados CRM" },
      { value: "REST", label: "Orquestación Webhook" },
    ],
    feedback: {
      ...DRAWERS_EN["n8n-flows"].feedback,
      quote:
        "Nuestros leads entrantes se califican y enrutan automáticamente sin copia y pega manual.",
      spent: "Proyecto Verificado",
    },
  },
  "saas-landing": {
    ...DRAWERS_EN["saas-landing"],
    title: "Sistema Web B2B & UI Modular",
    seoTitle: "Sistema Web B2B en Next.js | Caso de Estudio",
    seoDescription:
      "Caso de estudio: arquitectura web en Next.js y TypeScript con sistema claro/oscuro, soporte ES/EN y protección anti-spam.",
    overview:
      "Arquitectura web SaaS de alto contraste construida con componentes modulares en TypeScript, sistema claro/oscuro y formularios protegidos contra spam.",
    responsibilities: [
      {
        label: "Arquitectura de Componentes",
        detail:
          "Construí una arquitectura limpia en TypeScript y Tailwind CSS.",
      },
      {
        label: "Interacciones Fluidas",
        detail:
          "Integré micro-interacciones sutiles en Framer Motion manteniendo excelente rendimiento.",
      },
      {
        label: "Sistema Claro/Oscuro & i18n",
        detail:
          "Implementé cambio de tema sin parpadeos y soporte bilingüe ES/EN por URL y navegador.",
      },
      {
        label: "Seguridad & Anti-Spam",
        detail:
          "Añadí reCAPTCHA v3 invisible, honeypots, cabeceras CSP y rate-limiting en rutas de API.",
      },
    ],
    metrics: [
      { value: "SSR", label: "App Router Estático" },
      { value: "ES/EN", label: "Soporte Bilingüe" },
      { value: "0ms", label: "Sin Parpadeo" },
      { value: "v3", label: "reCAPTCHA + Límites" },
    ],
    feedback: {
      ...DRAWERS_EN["saas-landing"].feedback,
      country: "España",
      quote:
        "Código limpio, carga rápida y una interfaz estructurada con claridad para compradores B2B.",
      spent: "Proyecto Verificado",
    },
  },
};

export const CASE_SLUGS = Object.values(DRAWERS_EN).map((item) => item.slug);

export function getCaseSlugById(id: string): string {
  return (DRAWERS_EN[id] || DRAWERS_EN.widestep).slug;
}

export function getProjectBySlug(
  slug: string,
  lang: Lang
): ProjectDrawerData | null {
  const dict = lang === "es" ? DRAWERS_ES : DRAWERS_EN;
  return Object.values(dict).find((item) => item.slug === slug) || null;
}

export function getCountryCode(country: string): string {
  const c = country.toLowerCase();
  if (c.includes("usa") || c.includes("ee. uu") || c.includes("united states")) return "us";
  if (c.includes("spain") || c.includes("españa")) return "es";
  if (c.includes("colombia")) return "co";
  if (c.includes("mexico") || c.includes("méxico")) return "mx";
  if (c.includes("venezuela")) return "ve";
  return "un";
}

export function getProjectDrawer(id: string, lang: Lang): ProjectDrawerData {
  const dict = lang === "es" ? DRAWERS_ES : DRAWERS_EN;
  return dict[id] || dict.widestep;
}

import type { Lang } from "@/context/PreferencesContext";

export interface ServicePageData {
  slug: string;
  badge: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  subtitle: string;
  overview: string;
  deliverables: Array<{
    title: string;
    detail: string;
  }>;
  idealFor: string[];
  process: string[];
  stack: string[];
  relatedCaseSlug: string;
  relatedCaseTitle: string;
}

export const SERVICE_SLUGS = [
  "ai-automation",
  "web-dev",
  "crm-ops",
  "klaviyo-email",
] as const;

const SERVICES_EN: Record<string, ServicePageData> = {
  "ai-automation": {
    slug: "ai-automation",
    badge: "Core Specialty",
    title: "n8n Automation & AI Agents",
    seoTitle: "n8n Workflow & AI Agent Automation",
    seoDescription:
      "Custom n8n workflows, Claude/OpenAI agents, webhook orchestration, and automated CRM pipelines built for reliable B2B production.",
    subtitle:
      "End-to-end autonomous workflows connecting webhooks, LLMs, databases, and messaging channels with strict error handling.",
    overview:
      "I design and deploy production n8n architectures from scratch or rescue unstable existing workflows. Every pipeline includes schema validation, retries, duplicate protection, and lean LLM routing using Claude, OpenAI, or Mistral.",
    deliverables: [
      {
        title: "Custom n8n Pipelines",
        detail:
          "Modular webhook triggers, queue handling, and multi-step orchestration on n8n Cloud or self-hosted instances.",
      },
      {
        title: "LLM & Agent Integration",
        detail:
          "Structured JSON extraction, lead scoring, and content drafting powered by Claude, OpenAI, and Mistral APIs.",
      },
      {
        title: "Strict Payload & UTF-8 Validation",
        detail:
          "Input sanitization, binary encoding guards, and dead-letter error notifications so workflows fail safely.",
      },
      {
        title: "WhatsApp & Form Routing",
        detail:
          "Instant lead qualification from web forms and WhatsApp Business straight into your database or CRM.",
      },
    ],
    idealFor: [
      "Agencies and startups spending hours on repetitive manual copy-pasting between forms, sheets, and CRMs.",
      "Teams with broken or half-finished n8n workflows that need clean error handling and production stability.",
      "Businesses integrating Claude or OpenAI into internal operations with predictable token costs.",
    ],
    process: [
      "Audit your current bottleneck, webhooks, and API limits.",
      "Design and implement the modular n8n workflow with test payloads.",
      "Add error alerts, retries, and documentation or walkthrough video.",
    ],
    stack: ["n8n", "Claude", "OpenAI", "Mistral AI", "Supabase", "REST APIs"],
    relatedCaseSlug: "ai-driven-listicle-generation",
    relatedCaseTitle: "AI-Driven Listicle Generation",
  },
  "web-dev": {
    slug: "web-dev",
    badge: "Web Complement",
    title: "Next.js Interfaces & Admin Panels",
    seoTitle: "Next.js Web Apps, Admin Panels & Landings",
    seoDescription:
      "Fast Next.js, TypeScript, and Supabase web applications, internal tools, and conversion-focused landing pages wired to your APIs.",
    subtitle:
      "Internal admin dashboards, Supabase-backed tools, and clean Next.js landing pages built to complement your automations.",
    overview:
      "Automation works best when paired with clean software interfaces. I build Next.js App Router applications with TypeScript, Tailwind CSS, and Supabase so your team can upload data, preview outputs, and trigger workflows without touching code.",
    deliverables: [
      {
        title: "Internal Admin Dashboards",
        detail:
          "Custom Next.js panels to upload briefs, track background jobs, inspect records, and download compiled outputs.",
      },
      {
        title: "Supabase Database & Storage",
        detail:
          "Structured PostgreSQL schemas, row policies, and private file buckets served securely through API proxies.",
      },
      {
        title: "Static-First Landing Pages",
        detail:
          "Responsive, bilingual ES/EN web pages with clean semantic HTML, robots/sitemap SEO, and fast asset delivery.",
      },
      {
        title: "Anti-Spam Lead Forms",
        detail:
          "Contact and quote forms protected with reCAPTCHA v3, honeypots, and IP rate-limiting.",
      },
    ],
    idealFor: [
      "Teams that need a real web interface in front of their n8n workflows or AI pipelines.",
      "B2B brands replacing slow templates with clean, maintainable TypeScript + Next.js pages.",
      "Founders needing a working MVP dashboard connected to Supabase.",
    ],
    process: [
      "Define required views, user flow, and data model.",
      "Build static-first Next.js UI + API routes connected to Supabase/webhooks.",
      "Verify SEO, responsive layouts, and deploy to Vercel.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Figma"],
    relatedCaseSlug: "ai-driven-listicle-generation",
    relatedCaseTitle: "AI-Driven Listicle Generation",
  },
  "crm-ops": {
    slug: "crm-ops",
    badge: "CRM Complement",
    title: "CRM Sync & Sales Operations",
    seoTitle: "CRM Synchronization & Sales Ops Automation",
    seoDescription:
      "Two-way HubSpot, Pipedrive, and Supabase synchronization from web forms and WhatsApp with strict duplicate prevention.",
    subtitle:
      "Clean contact pipelines, automated lead routing, and reliable two-way sync across forms, WhatsApp, and CRMs.",
    overview:
      "Dirty CRM data wastes sales time. I connect your capture channels directly to HubSpot, Pipedrive, or Supabase with normalized fields, duplicate checks, and automated stage updates.",
    deliverables: [
      {
        title: "Duplicate-Free Contact Upsert",
        detail:
          "Email and phone normalization before creating or updating CRM contacts and deals.",
      },
      {
        title: "Form & Calendar Webhooks",
        detail:
          "Instant syncing from website forms, Typeform, and Calendly bookings into pipeline stages.",
      },
      {
        title: "AI Pre-Qualification Tags",
        detail:
          "Automatic summary and tagging of inbound requests so sales reps see budget and urgency immediately.",
      },
    ],
    idealFor: [
      "Sales teams losing inbound leads between email, WhatsApp, and spreadsheets.",
      "Agencies consolidating multiple capture forms into one HubSpot or Pipedrive pipeline.",
    ],
    process: [
      "Map your CRM properties, deal stages, and lead sources.",
      "Build n8n webhook middleware with validation and deduplication.",
      "Test end-to-end routing with live submissions.",
    ],
    stack: ["n8n", "HubSpot / CRM", "Supabase", "WhatsApp API", "REST APIs"],
    relatedCaseSlug: "n8n-crm-autonomous-sync",
    relatedCaseTitle: "Autonomous Workflows & CRM Sync",
  },
  "klaviyo-email": {
    slug: "klaviyo-email",
    badge: "Lifecycle Complement",
    title: "Klaviyo & Lifecycle Email Flows",
    seoTitle: "Klaviyo Email Flows & Lifecycle Automation",
    seoDescription:
      "Automated Klaviyo Welcome, Abandoned Cart, and Post-Purchase flows connected cleanly to Shopify and store events.",
    subtitle:
      "Structured automated lifecycle sequences triggered by real customer behavior and aligned with your brand.",
    overview:
      "As a complement to web and automation systems, I set up and refine core Klaviyo lifecycle flows for eCommerce brands — focusing on clean triggers, segmentation, and mobile-first email layouts.",
    deliverables: [
      {
        title: "Core Lifecycle Flows",
        detail:
          "Welcome series, Abandoned Checkout, Browse Abandonment, and Post-Purchase sequences.",
      },
      {
        title: "Event & Tag Sync",
        detail:
          "Clean integration with Shopify events and customer segments to avoid overlapping sends.",
      },
      {
        title: "Mobile-First Templates",
        detail:
          "Brand-consistent, fast-loading email layouts readable on dark and light mobile clients.",
      },
    ],
    idealFor: [
      "Shopify brands setting up structured automated flows alongside paid traffic.",
      "Teams connecting store events cleanly with email segmentation.",
    ],
    process: [
      "Review current Klaviyo lists, segments, and store triggers.",
      "Configure core automated flows and mobile-ready templates.",
      "Verify trigger conditions and deliverability basics.",
    ],
    stack: ["Klaviyo", "Figma", "REST APIs"],
    relatedCaseSlug: "creandovisual-landing-ai",
    relatedCaseTitle: "High-Speed Landing Page & AI Assets",
  },
};

const SERVICES_ES: Record<string, ServicePageData> = {
  "ai-automation": {
    slug: "ai-automation",
    badge: "Especialidad Principal",
    title: "Automatización n8n & Agentes IA",
    seoTitle: "Automatización con n8n e Agentes IA",
    seoDescription:
      "Flujos autónomos en n8n, agentes con Claude/OpenAI, webhooks y pipelines con validación estricta para producción B2B.",
    subtitle:
      "Workflows autónomos de punta a punta conectando webhooks, LLMs, bases de datos y canales de mensajería.",
    overview:
      "Diseño e implemento arquitecturas en n8n desde cero o rescato flujos inestables en producción. Cada pipeline incluye validación de esquema, reintentos, control anti-duplicados y enrutamiento eficiente con Claude, OpenAI o Mistral.",
    deliverables: [
      {
        title: "Pipelines Modulares en n8n",
        detail:
          "Disparadores por webhook, colas y orquestación multi-paso en n8n Cloud o instancias self-hosted.",
      },
      {
        title: "Integración de LLMs y Agentes",
        detail:
          "Extracción estructurada en JSON, calificación de leads y generación de contenido con Claude, OpenAI y Mistral.",
      },
      {
        title: "Validación de Payloads y UTF-8",
        detail:
          "Sanitización de entrada, blindaje binario UTF-8 y alertas ante fallos para operar con trazabilidad.",
      },
      {
        title: "Enrutamiento WhatsApp y Formularios",
        detail:
          "Calificación automática desde formularios web y WhatsApp Business directo hacia Supabase o tu CRM.",
      },
    ],
    idealFor: [
      "Agencias y startups que pierden horas copiando datos manualmente entre formularios, hojas y CRM.",
      "Equipos con flujos en n8n a medio terminar que necesitan manejo de errores y estabilidad en producción.",
      "Negocios que quieren integrar Claude u OpenAI en operaciones internas con costos controlados.",
    ],
    process: [
      "Auditamos tu cuello de botella actual, webhooks y límites de API.",
      "Diseño e implemento el flujo modular en n8n con payloads de prueba.",
      "Configuro alertas de error, reintentos y video explicativo de entrega.",
    ],
    stack: ["n8n", "Claude", "OpenAI", "Mistral AI", "Supabase", "REST APIs"],
    relatedCaseSlug: "ai-driven-listicle-generation",
    relatedCaseTitle: "Generación de Listicles con IA",
  },
  "web-dev": {
    slug: "web-dev",
    badge: "Complemento Web",
    title: "Interfaces & Paneles en Next.js",
    seoTitle: "Desarrollo Web Next.js, Paneles & Landings",
    seoDescription:
      "Aplicaciones web en Next.js, TypeScript y Supabase, paneles internos y landing pages conectadas a tus automatizaciones.",
    subtitle:
      "Paneles administrativos, herramientas conectadas a Supabase y landings en Next.js pensadas como interfaz de tus flujos.",
    overview:
      "La automatización rinde mucho más cuando tiene una interfaz web clara. Construyo aplicaciones en Next.js App Router con TypeScript, Tailwind CSS y Supabase para subir datos, revisar salidas y disparar flujos sin tocar código.",
    deliverables: [
      {
        title: "Paneles Administrativos Internos",
        detail:
          "Dashboards en Next.js para subir briefs, monitorear ejecuciones en segundo plano y descargar resultados.",
      },
      {
        title: "Base de Datos y Storage en Supabase",
        detail:
          "Esquemas en PostgreSQL y buckets privados servidos de forma segura mediante endpoints proxy.",
      },
      {
        title: "Landings Estáticas y SEO Técnico",
        detail:
          "Páginas responsivas bilingües ES/EN con HTML semántico, robots/sitemap y carga optimizada.",
      },
      {
        title: "Formularios Protegidos Anti-Spam",
        detail:
          "Formularios con reCAPTCHA v3 invisible, honeypots y limitación de envíos por IP.",
      },
    ],
    idealFor: [
      "Equipos que necesitan una interfaz real delante de sus flujos en n8n o pipelines con IA.",
      "Marcas B2B que buscan reemplazar plantillas pesadas por código limpio en Next.js y TypeScript.",
      "Founders que requieren un MVP funcional conectado a Supabase.",
    ],
    process: [
      "Definimos vistas necesarias, flujo de usuario y modelo de datos.",
      "Construyo la UI en Next.js y rutas API conectadas a Supabase/webhooks.",
      "Verifico SEO técnico, responsive y despliegue en Vercel.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Figma"],
    relatedCaseSlug: "ai-driven-listicle-generation",
    relatedCaseTitle: "Generación de Listicles con IA",
  },
  "crm-ops": {
    slug: "crm-ops",
    badge: "Complemento CRM",
    title: "Sincronización CRM & Sales Ops",
    seoTitle: "Sincronización CRM & Sales Ops en n8n",
    seoDescription:
      "Conexión bidireccional de formularios web y WhatsApp con HubSpot, Pipedrive y Supabase sin registros duplicados.",
    subtitle:
      "Pipelines limpios, enrutamiento automático de leads y sincronización confiable entre formularios, WhatsApp y CRM.",
    overview:
      "Un CRM desordenado hace perder oportunidades. Conecto tus canales de captación directo hacia HubSpot, Pipedrive o Supabase con normalización de datos, validación anti-duplicados y actualización automática de etapas.",
    deliverables: [
      {
        title: "Upsert Anti-Duplicados",
        detail:
          "Normalización de correo y teléfono antes de crear o actualizar contactos y negocios.",
      },
      {
        title: "Webhooks de Formularios y Agenda",
        detail:
          "Sincronización inmediata desde formularios web y citas de Calendly hacia tu pipeline.",
      },
      {
        title: "Etiquetado con IA",
        detail:
          "Resumen automático de cada consulta entrante para priorizar por necesidad y presupuesto.",
      },
    ],
    idealFor: [
      "Equipos comerciales que pierden leads entre correos, WhatsApp y hojas de cálculo.",
      "Agencias que unifican múltiples formularios en un solo pipeline en HubSpot o Pipedrive.",
    ],
    process: [
      "Mapeamos propiedades del CRM, etapas y fuentes de captación.",
      "Implemento el middleware en n8n con validación y deduplicación.",
      "Validamos el flujo completo con envíos reales.",
    ],
    stack: ["n8n", "HubSpot / CRM", "Supabase", "WhatsApp API", "REST APIs"],
    relatedCaseSlug: "n8n-crm-autonomous-sync",
    relatedCaseTitle: "Workflows Autónomos & Sync con CRM",
  },
  "klaviyo-email": {
    slug: "klaviyo-email",
    badge: "Complemento Lifecycle",
    title: "Flujos Lifecycle & Klaviyo",
    seoTitle: "Flujos Automatizados en Klaviyo",
    seoDescription:
      "Configuración de flujos automatizados en Klaviyo (Bienvenida, Carrito Abandonado, Post-Compra) conectados a eventos reales.",
    subtitle:
      "Secuencias automatizadas de ciclo de vida activadas por eventos reales de tu tienda o CRM.",
    overview:
      "Como complemento a tus sistemas web y de automatización, configuro y ordeno flujos clave en Klaviyo cuidando disparadores, segmentación y plantillas limpias para móvil.",
    deliverables: [
      {
        title: "Flujos Lifecycle Clave",
        detail:
          "Secuencias de Bienvenida, Carrito Abandonado, Navegación Abandonada y Post-Compra.",
      },
      {
        title: "Sincronización de Eventos y Etiquetas",
        detail:
          "Integración limpia con eventos de tienda y segmentos para evitar envíos superpuestos.",
      },
      {
        title: "Plantillas Mobile-First",
        detail:
          "Diseños ligeros y consistentes con tu marca optimizados para lectura móvil.",
      },
    ],
    idealFor: [
      "Tiendas Shopify que necesitan ordenar sus flujos automáticos junto a campañas activas.",
      "Equipos que conectan eventos reales de compra con segmentación limpia.",
    ],
    process: [
      "Revisamos listas, segmentos y disparadores actuales en Klaviyo.",
      "Configuro flujos automáticos clave y plantillas responsivas.",
      "Verificamos condiciones de disparo y entregabilidad base.",
    ],
    stack: ["Klaviyo", "Figma", "REST APIs"],
    relatedCaseSlug: "creandovisual-landing-ai",
    relatedCaseTitle: "Landing de Alto Rendimiento & Assets IA",
  },
};

export function getServicePage(slug: string, lang: Lang): ServicePageData | null {
  const dict = lang === "es" ? SERVICES_ES : SERVICES_EN;
  return dict[slug] || null;
}

export function getAllServicesList(lang: Lang): ServicePageData[] {
  return SERVICE_SLUGS.map((s) => (lang === "es" ? SERVICES_ES[s] : SERVICES_EN[s]));
}

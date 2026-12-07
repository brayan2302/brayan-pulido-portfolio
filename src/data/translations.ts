import type { Lang } from "@/context/PreferencesContext";
import {
  HERO_METRICS,
  SERVICES,
  BENTO_PROJECTS,
  TESTIMONIALS,
  FAQS,
  type BentoProject,
} from "./portfolio";

export const UI_COPY = {
  es: {
    nav: [
      { label: "Trabajos", href: "/#trabajos" },
      { label: "Servicios", href: "/#servicios" },
      { label: "Sobre mí", href: "/about" },
      { label: "FAQ", href: "/#faq" },
    ],
    headerCta: "Hablemos",
    themeLight: "Modo claro",
    themeDark: "Modo oscuro",
    hero: {
      pill: "Disponible para proyectos B2B",
      exClients: "Clientes y colaboraciones:",
      headlinePrefix: "Ingeniería en Automatización IA & Next.js para",
      headlineAccent: "escalar.",
      subtitleStart: "",
      subtitleBody:
        "Diseño y construyo sistemas de automatización con n8n e IA de punta a punta — desde flujos nuevos hasta optimización en producción — acompañados de aplicaciones web rápidas en Next.js.",
      ctaPrimary: "Ver portafolio",
      ctaSecondary: "Hablemos",
      copy: "Copiar",
      copied: "Copiado",
    },
    bento: {
      badge: "01 / Proyectos & Casos",
      titleStart: "Proyectos &",
      titleAccent: "casos reales.",
      subtitle:
        "Haz clic en cualquier tarjeta para explorar la arquitectura, el stack técnico, video explicativo y enlaces en vivo.",
      cta: "Cotizar un caso similar",
      featuredImpact: "Impacto destacado",
      modalResults: "Resultados clave",
      modalClose: "Cerrar",
      modalCta: "Quiero algo similar",
    },
    services: {
      badge: "02 / Especialidades",
      titleStart: "Automatización n8n & IA",
      titleAccent: "como núcleo.",
      subtitle:
        "Mi especialidad principal es construir flujos autónomos con n8n e IA. Como complemento, integro interfaces en Next.js, CRM y automatización lifecycle para cerrar el sistema completo.",
    },
    about: {
      badge: "03 / Trayectoria",
      titleStart: "Ejecución técnica para el",
      titleAccent: "crecimiento del negocio.",
      bioStart: "",
      bioBody:
        "Diseño y llevo sistemas completos con n8n, IA y Next.js a producción confiable, integrando APIs y bases de datos sin fricción operativa. Con más de 6 años trabajando en remoto para equipos en USA, Europa y LatAm, conecto la ingeniería con objetivos reales de negocio.",
      stackTitle: "Stack & Herramientas",
      stackCount: "tecnologías",
      highlights: [
        {
          title: "Colaboración asíncrona fluida",
          desc: "Operando 100% asíncrono con comunicación clara (Slack, WhatsApp, Loom) para equipos en USA, España y LatAm.",
        },
        {
          title: "Continuidad operativa (UPS + Dual ISP)",
          desc: "Doble conexión de internet y respaldo eléctrico dedicado (UPS) para mantener disponibilidad continua en horario remoto.",
        },
        {
          title: "Enfoque en ROI",
          desc: "Cada flujo, API o interfaz está pensada para eliminar tareas repetitivas, validar datos y facilitar la operación del equipo.",
        },
      ],
    },
    testimonials: {
      badge: "04 / Testimonios",
      titleStart: "Lo que dicen",
      titleAccent: "mis clientes.",
    },
    faq: {
      badge: "05 / Preguntas Frecuentes",
      titleStart: "Dudas comunes antes de",
      titleAccent: "empezar.",
    },
    contact: {
      badge: "06 / Contacto Directo",
      titleStart: "¿Listo para escalar tus",
      titleAccent: "operaciones?",
      subtitle:
        "Cuéntame qué necesitas construir, optimizar o automatizar. Te responderé con un plan claro cubriendo tiempos, arquitectura y presupuesto.",
      formTitle: "Envíame un mensaje directo",
      nameLabel: "Tu nombre",
      namePlaceholder: "Ej. Carlos Mendoza",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "tu@empresa.com",
      serviceLabel: "Servicio de interés",
      serviceOptions: [
        "AI Automation & n8n",
        "Klaviyo & Lifecycle Marketing",
        "Web Dev & eCommerce Landings (Next.js)",
        "CRM Management & Sales Ops",
        "Proyecto integral / Otro",
      ],
      messageLabel: "Cuéntame sobre tu proyecto",
      messagePlaceholder:
        "¿Qué proceso quieres automatizar o qué web necesitas lanzar?",
      submitBtn: "Enviar mensaje",
      sendingBtn: "Enviando...",
      successTitle: "¡Mensaje enviado!",
      successBody:
        "Gracias por escribir. Te responderé en menos de 24 horas hábiles.",
      sendAnother: "Enviar otro mensaje",
      errorMsg: "Por favor completa todos los campos para enviar tu mensaje.",
      whatsappBtn: "Escribir por WhatsApp",
      emailCopied: "Email copiado",
      sendEmail: "Enviar correo",
      platformsTitle: "Encuéntrame también en:",
      locationTitle: "La Victoria, Aragua • Venezuela (Remoto Global)",
    },
    footer: {
      privacy: "Privacidad",
      terms: "Políticas de uso",
      cookies: "Cookies",
      rights: "© 2026 Brayan Pulido. Construido con Next.js & Tailwind CSS.",
    },
    cookieBanner: {
      textStart: "Usamos almacenamiento esencial y",
      textMid: "sin cookies invasivas para medir el rendimiento. Consulta nuestra",
      cookiesLink: "Política de Cookies",
      and: "y",
      privacyLink: "Privacidad",
      accept: "Aceptar",
      dismiss: "Cerrar",
    },
    chatbot: {
      title: "Asistente de Brayan",
      online: "En línea",
      poweredBy: "Powered by DeepSeek",
      launcherCallout: "¿Alguna pregunta?",
      resetChat: "Reiniciar chat",
      deleteMessage: "Eliminar mensaje",
      emojiLabel: "Agregar emoji",
      placeholder: "Pregúntame lo que necesites...",
      welcome:
        "¡Hola! 👋 Soy el asistente IA de Brayan. Cuéntame qué proceso quieres automatizar o qué web necesitas lanzar y te ayudo al instante.",
      quickPrompts: [
        "¿Cómo automatizas con n8n?",
        "Ver caso WideStep",
        "Cotizar un proyecto",
      ],
      errorReply:
        "Hubo un problema al conectar con el asistente. Puedes escribir directo por WhatsApp o usar el formulario de contacto.",
    },
  },
  en: {
    nav: [
      { label: "Work", href: "/#trabajos" },
      { label: "Services", href: "/#servicios" },
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/#faq" },
    ],
    headerCta: "Let's Talk",
    themeLight: "Light mode",
    themeDark: "Dark mode",
    hero: {
      pill: "Available for new B2B projects",
      exClients: "Clients & collaborations:",
      headlinePrefix: "Engineering AI Automation & Next.js Systems for",
      headlineAccent: "scalable growth.",
      subtitleStart: "",
      subtitleBody:
        "I design and build end-to-end n8n and AI automation systems — from greenfield workflows to production optimization — backed by fast Next.js web applications.",
      ctaPrimary: "View portfolio",
      ctaSecondary: "Let's talk",
      copy: "Copy",
      copied: "Copied",
    },
    bento: {
      badge: "01 / Case Studies",
      titleStart: "Projects &",
      titleAccent: "Real Case Studies.",
      subtitle:
        "Click any card to explore the challenge, architecture, walkthrough video, and live links.",
      cta: "Quote a similar project",
      featuredImpact: "Key impact",
      modalResults: "Key results",
      modalClose: "Close",
      modalCta: "I want something similar",
    },
    services: {
      badge: "02 / Capabilities",
      titleStart: "n8n & AI Automation",
      titleAccent: "at the core.",
      subtitle:
        "My primary focus is architecting autonomous n8n workflows and AI agents. As a complement, I build Next.js interfaces, CRM sync, and lifecycle email flows so everything works as one system.",
    },
    about: {
      badge: "03 / Background",
      titleStart: "Technical execution for",
      titleAccent: "business growth.",
      bioStart: "",
      bioBody:
        "I design and ship full n8n, AI, and Next.js systems into reliable production, connecting APIs and databases cleanly. With 6+ years working remotely for teams in the US, Europe, and LatAm, I connect technical engineering with practical business outcomes.",
      stackTitle: "Stack & Tools",
      stackCount: "technologies",
      highlights: [
        {
          title: "Seamless async collaboration",
          desc: "Operating 100% asynchronously with clear communication (Slack, WhatsApp, Loom) for teams in the US, Spain, and LatAm.",
        },
        {
          title: "Operational Continuity (UPS + Dual ISP)",
          desc: "Dual internet providers and dedicated UPS backup power to maintain consistent remote availability.",
        },
        {
          title: "ROI-focused",
          desc: "Every workflow, API integration, or interface is engineered to remove repetitive work and keep data clean.",
        },
      ],
    },
    testimonials: {
      badge: "04 / Reviews",
      titleStart: "What clients",
      titleAccent: "say.",
    },
    faq: {
      badge: "05 / FAQ",
      titleStart: "Common questions before",
      titleAccent: "getting started.",
    },
    contact: {
      badge: "06 / Contact",
      titleStart: "Ready to scale your",
      titleAccent: "operations?",
      subtitle:
        "Tell me what you need to build, optimize, or automate. I'll reply with a clear plan covering timeline, architecture, and budget.",
      formTitle: "Send me a direct message",
      nameLabel: "Your name",
      namePlaceholder: "e.g. Alex Morgan",
      emailLabel: "Email address",
      emailPlaceholder: "you@company.com",
      serviceLabel: "Service of interest",
      serviceOptions: [
        "AI Automation & n8n",
        "Klaviyo & Lifecycle Marketing",
        "Web Dev & eCommerce Landings (Next.js)",
        "CRM Management & Sales Ops",
        "Integrated Project / Other",
      ],
      messageLabel: "Tell me about your project",
      messagePlaceholder:
        "What workflow do you want to automate or what site do you need to launch?",
      submitBtn: "Send message",
      sendingBtn: "Sending...",
      successTitle: "Message sent!",
      successBody:
        "Thanks for reaching out. I'll get back to you within 24 business hours.",
      sendAnother: "Send another message",
      errorMsg: "Please fill in all fields before submitting.",
      whatsappBtn: "Message on WhatsApp",
      emailCopied: "Email copied",
      sendEmail: "Send email",
      platformsTitle: "Also find me on:",
      locationTitle: "La Victoria, Aragua • Venezuela (Remote Global)",
    },
    footer: {
      privacy: "Privacy",
      terms: "Terms of Use",
      cookies: "Cookies",
      rights: "© 2026 Brayan Pulido. Built with Next.js & Tailwind CSS.",
    },
    cookieBanner: {
      textStart: "We use essential storage and",
      textMid: "without invasive tracking cookies to measure performance. See our",
      cookiesLink: "Cookie Policy",
      and: "and",
      privacyLink: "Privacy",
      accept: "Accept",
      dismiss: "Close",
    },
    chatbot: {
      title: "Brayan's Assistant",
      online: "Online",
      poweredBy: "Powered by DeepSeek",
      launcherCallout: "Any Questions?",
      resetChat: "Reset chat",
      deleteMessage: "Delete message",
      emojiLabel: "Add emoji",
      placeholder: "Ask me anything...",
      welcome:
        "Hi there! 👋 I'm Brayan's AI assistant. Tell me which workflow you want to automate or what web app you'd like to launch, and I'll guide you right away.",
      quickPrompts: [
        "How do you automate with n8n?",
        "WideStep case study",
        "Request a quote",
      ],
      errorReply:
        "Couldn't reach the assistant right now. Feel free to message via WhatsApp or the contact form.",
    },
  },
} as const;

export function getHeroMetrics(lang: Lang) {
  if (lang === "es") return HERO_METRICS;
  return [
    { label: "6+ years working remotely", highlight: "6+ years" },
    { label: "UPS Backup & Dual ISP", highlight: "UPS & Dual ISP" },
    { label: "n8n, APIs & LLM Systems", highlight: "n8n, APIs & LLMs" },
  ];
}

export function getServices(lang: Lang) {
  if (lang === "es") return SERVICES;
  return [
    {
      id: "ai-automation",
      title: "n8n Automation & AI Agents",
      description:
        "My core specialty: designing and shipping autonomous n8n workflows, webhooks, and LLM pipelines (Claude, OpenAI, Mistral) for lead routing, scoring, and 24/7 data processing.",
      tags: ["n8n", "Claude", "OpenAI", "Webhooks", "REST APIs"],
      metric: "Core Specialty",
    },
    {
      id: "web-dev",
      title: "Next.js Interfaces & Landings",
      description:
        "Technical complement for your automations: internal admin panels, Supabase dashboards, and fast Next.js + Tailwind landing pages wired directly to your backend.",
      tags: ["Next.js", "React", "Supabase", "Figma", "Tailwind"],
      metric: "Web Complement",
    },
    {
      id: "crm-ops",
      title: "CRM Sync & Sales Ops",
      description:
        "Data complement: connecting forms, WhatsApp, and webhooks to HubSpot, Pipedrive, or Supabase with strict schema validation and zero-duplicate records.",
      tags: ["CRM Setup", "HubSpot", "Pipedrive", "Data Sync"],
      metric: "CRM Complement",
    },
    {
      id: "klaviyo-email",
      title: "Klaviyo & Lifecycle Flows",
      description:
        "Retention complement: configuring automated email sequences (Welcome, Abandoned Cart, Post-Purchase) triggered by real store and CRM events.",
      tags: ["Klaviyo", "Email Flows", "Lifecycle Mkt", "Shopify"],
      metric: "Lifecycle Complement",
    },
  ];
}

export function getBentoProjects(lang: Lang): BentoProject[] {
  if (lang === "es") return BENTO_PROJECTS;
  return [
    {
      id: "orca-quimica",
      title: "Omnichannel AI Sales Agent — Orca Química",
      category: "n8n · Chatwoot · Docker · Self-Hosted · Gemini API",
      format: "Case Study (Creando Visual Partner)",
      subtitle:
        "Self-hosted Docker virtual assistant running WhatsApp (Meta API), n8n, and Chatwoot powered by Gemini API for paint catalog lookup, product images, voice transcription, store locations, and real-time BCV rate pricing.",
      description:
        "End-to-end conversational automation system deployed on dedicated Self-Hosted infrastructure using Docker & Docker Compose for ORCA Chemicals Tecnología Química, C.A. in partnership with Creando Visual. Integrates Meta WhatsApp Cloud API, n8n, Chatwoot, and Google Gemini API for 24/7 commercial support: technical specs, product images, voice note comprehension, branch locations, and instant BCV exchange rate conversions.",
      stack: [
        "n8n (Self-Hosted)",
        "Chatwoot (Self-Hosted)",
        "Docker & Docker Compose",
        "Google Gemini API",
        "WhatsApp Cloud API (Meta)",
        "BCV Rate API",
        "Multimodal AI (Voice & Images)",
        "Reverse Proxy, SSL & Webhooks",
      ],
      results: [
        "Self-Hosted · Containerized Infrastructure on Docker & Compose",
        "24/7 · Instant WhatsApp Commercial Support",
        "BCV Rate · Real-Time Price Conversion",
        "Multimodal · Voice Transcription + Visual Catalog Delivery",
        "Chatwoot · Unified Inbox & Human Sales Handoff",
      ],
      size: "featured",
      accent: "from-[#4343D7]/20 via-[#6F6FE5]/10 to-transparent",
    },
    {
      id: "widestep",
      title: "AI-Driven Listicle Generation",
      category: "Next.js + n8n + Claude",
      format: "Live Demo & Repo",
      subtitle:
        "Next.js and Supabase system wired to AI workflows to compile production HTML listicles from JSON briefs with strict UTF-8 shielding and a CORS-free preview proxy.",
      description:
        "End-to-end admin application built with Next.js and Supabase. Orchestrates JSON market research uploads, triggers AI workflows to draft and compile static HTML listicles, and protects character integrity with strict UTF-8 binary buffering and a secure /api/preview proxy.",
      stack: [
        "Next.js",
        "n8n",
        "Supabase",
        "Claude",
        "Mistral AI",
        "Tailwind CSS",
      ],
      results: [
        "Live demo deployed on Vercel with public source code on GitHub",
        "Strict UTF-8 binary buffering protecting special characters (★, ✓, —)",
        "Secure /api/preview proxy for CORS-free iframe previews and HTML download",
      ],
      size: "featured",
      accent: "from-[#4343D7]/20 via-[#6F6FE5]/10 to-transparent",
    },
    {
      id: "kimmon",
      title: "B2B Interface & Outreach Architecture",
      category: "Kimmon Case Study",
      format: "Product & Growth",
      subtitle:
        "UI/UX redesign with a modular component system and frontend architecture tailored to automated LinkedIn outreach campaigns.",
      description:
        "Redesigned the B2B interface in Figma and implemented a modular Next.js component system aligned with LinkedIn B2B prospecting funnels.",
      stack: ["Figma", "Next.js", "Framer Motion", "LinkedIn B2B"],
      results: [
        "Consistent modular visual system for B2B campaigns",
        "Landing experience aligned with LinkedIn outreach flows",
      ],
      size: "medium",
      accent: "from-[#0E0E55]/25 via-[#4343D7]/10 to-transparent",
    },
    {
      id: "creandovisual",
      title: "High-Speed Landing Page & AI Assets",
      category: "Creandovisual Case Study",
      format: "Web High-Conversion",
      subtitle:
        "Static-first Next.js landing page optimized with ImageKit CDN and custom AI visuals to route social traffic into WhatsApp bookings.",
      description:
        "Built a fast static-first Next.js landing page paired with ImageKit WebP/AVIF delivery and AI visual assets driving direct WhatsApp consultations.",
      stack: ["Next.js", "Tailwind CSS", "ImageKit", "AI Assets"],
      results: [
        "Automatic WebP/AVIF media optimization via ImageKit CDN",
        "Direct consultation booking funnel via WhatsApp",
      ],
      size: "medium",
      accent: "from-[#6F6FE5]/20 via-[#0E0E55]/15 to-transparent",
    },
    {
      id: "reels-tiktok",
      title: "Vertical Video & Retention Editing",
      category: "Vertical Video",
      format: "Reels / TikTok",
      subtitle:
        "Visual 3-second hooks, dynamic kinetic captions, and retention-driven pacing tailored for acquisition campaigns.",
      description:
        "Vertical video package edited in CapCut and DaVinci Resolve with sound design, strategic B-roll, and 3-second visual hooks.",
      stack: ["CapCut", "DaVinci Resolve", "Sound Design"],
      results: ["Hook-first pacing engineered for the opening 3 seconds"],
      size: "small",
      accent: "from-[#6F6FE5]/20 to-transparent",
    },
    {
      id: "n8n-flows",
      title: "Autonomous Workflows & CRM Sync",
      category: "AI Agents & n8n",
      format: "B2B Workflows",
      subtitle:
        "WhatsApp lead qualification, structured LLM extraction, and two-way CRM syncing with strict duplicate prevention.",
      description:
        "Modular n8n workflows connected to Claude/OpenAI to qualify WhatsApp leads, validate payloads, and sync CRM data cleanly 24/7.",
      stack: ["n8n", "Claude", "OpenAI", "WhatsApp API"],
      results: ["Automated schema validation & zero-duplicate CRM sync"],
      size: "small",
      accent: "from-[#4343D7]/20 to-transparent",
    },
    {
      id: "saas-landing",
      title: "B2B SaaS UI Architecture",
      category: "SaaS Dark UI",
      format: "Next.js + Motion",
      subtitle:
        "Modular TypeScript frontend architecture with flicker-free light/dark theming, ES/EN localization, and reCAPTCHA v3 protection.",
      description:
        "High-contrast modular interfaces in Next.js and TypeScript with smooth micro-interactions, bilingual support, and anti-spam API routes.",
      stack: ["Next.js", "TypeScript", "Framer Motion"],
      results: ["Production-ready modular UI across mobile and desktop"],
      size: "small",
      accent: "from-blue-500/20 to-transparent",
    },
  ];
}

export function getTestimonials(lang: Lang) {
  if (lang === "es") return TESTIMONIALS;
  return [
    {
      ...TESTIMONIALS[0],
      quote:
        "Brayan solved in weeks what would have taken months with a traditional agency. He connected our Supabase dashboard with n8n workflows and operations started running on autopilot. Total autonomy, zero downtime, and spotless delivery.",
    },
    {
      ...TESTIMONIALS[1],
      country: "Spain",
      quote:
        "His hybrid profile is a cheat code. He understands UI/UX, code, and automation alike. He elevated our B2B LinkedIn outreach with impressive execution speed and a focus on measurable results.",
    },
    {
      ...TESTIMONIALS[2],
      quote:
        "Working async with Brayan is super smooth. He always replies on time, suggests technical improvements we hadn't thought of, and the landing page flies in both performance (99 Lighthouse) and design.",
    },
  ];
}

export function getFaqs(lang: Lang) {
  if (lang === "es") return FAQS;
  return [
    {
      question: "What does your workflow look like?",
      answer:
        "I work 100% asynchronously with clear communication (Slack, WhatsApp, or Loom) and short calls only when they add real value. We split projects into visible weekly milestones so you see progress from day one.",
    },
    {
      question: "How do you guarantee uptime from Venezuela?",
      answer:
        "I operate on a hybrid power grid with dedicated power backups (UPS) and dual internet providers (Fiber + 4G/5G). I have maintained a 100% delivery rate on asynchronous projects for international teams.",
    },
    {
      question: "Do you work per project or hourly?",
      answer:
        "I prefer fixed-price projects with clearly defined milestones. We define the scope, timeline, and the business value it brings before we start. No hidden fees, no unnecessary rebuilds.",
    },
    {
      question: "How are payments handled?",
      answer:
        "I offer flexible payment options and structures tailored to your location, project scope, and business cash flow. We can agree on the most convenient method during our initial call.\n\nAccepted methods include:\n• International: PayPal, Payoneer, Lead Bank, USDT (Crypto), Airtm, and Ontop.\n• Local (Venezuela): Pago Móvil / Local bank transfers.\n\nPayment Structure (Flexible): I am open to custom milestone agreements. While a 50/50 split (upfront/delivery) is common, we can adjust the payment schedule (e.g., weekly sprints, 30/40/30 milestones, or custom percentages) to align with your project's cash flow and delivery phases.",
    },
  ];
}

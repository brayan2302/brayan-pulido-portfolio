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
      { label: "Contacto", href: "/#contacto" },
    ],
    headerCta: "Contáctame ahora",
    themeLight: "Modo claro",
    themeDark: "Modo oscuro",
    hero: {
      pill: "Disponible para proyectos B2B",
      exClients: "Ex-clientes:",
      headlinePrefix: "Ingeniería en Automatización IA & Next.js para",
      headlineAccent: "Escalar.",
      subtitleStart: "",
      subtitleBody:
        "Ayudo a startups y agencias a eliminar operaciones manuales y aumentar conversiones. Me especializo en completar y optimizar arquitecturas n8n existentes, construir web apps ultrarrápidas en Next.js y producir contenido de alta retención.",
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
        "Haz clic en cualquier tarjeta para explorar la arquitectura, el stack técnico y los resultados obtenidos.",
      cta: "Cotizar un caso similar",
      featuredImpact: "Impacto destacado",
      modalResults: "Resultados clave",
      modalClose: "Cerrar",
      modalCta: "Quiero algo similar",
    },
    services: {
      badge: "02 / Especialidades",
      titleStart: "Sistemas de crecimiento integral:",
      titleAccent: "Automatización, Email, Web & CRM.",
      subtitle:
        "Conecto todo tu stack tecnológico. Desde eliminar operaciones manuales con IA hasta construir landings eCommerce de alta conversión y gestionar flujos de email que generan ingresos.",
    },
    about: {
      badge: "03 / Trayectoria",
      titleStart: "Ejecución técnica para el",
      titleAccent: "crecimiento del negocio.",
      bioStart: "",
      bioBody:
        "No solo construyo desde cero; entro en arquitecturas existentes, identifico cuellos de botella, resuelvo integraciones complejas y llevo sistemas a producción confiable. Con más de 6 años de experiencia remota para equipos en USA y Europa, conecto la ingeniería técnica con el ROI de negocio.",
      stackTitle: "Stack & Herramientas",
      stackCount: "tecnologías",
      highlights: [
        {
          title: "Colaboración asíncrona fluida",
          desc: "Operando 100% asíncrono con comunicación clara (Slack, WhatsApp, Loom) para equipos en USA, España y LatAm.",
        },
        {
          title: "Continuidad garantizada (Zero-Downtime)",
          desc: "Doble conexión de internet y respaldo eléctrico dedicado (UPS) para garantizar operación sin interrupciones.",
        },
        {
          title: "Enfoque en ROI",
          desc: "Cada línea de código, automatización o reel está diseñada para ahorrar horas, reducir costos de API o generar ingresos.",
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
      { label: "Contact", href: "/#contacto" },
    ],
    headerCta: "Contact me",
    themeLight: "Light mode",
    themeDark: "Dark mode",
    hero: {
      pill: "Available for new B2B projects",
      exClients: "Past clients:",
      headlinePrefix: "Engineering AI Automation & Next.js Systems for",
      headlineAccent: "Scalable Growth.",
      subtitleStart: "",
      subtitleBody:
        "I help startups and agencies eliminate manual operations and increase conversions. I specialize in completing and optimizing existing n8n architectures, building ultra-fast Next.js web apps, and producing retention-driven media.",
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
        "Click any card to explore the challenge, architecture, tech stack, and measurable results.",
      cta: "Quote a similar project",
      featuredImpact: "Key impact",
      modalResults: "Key results",
      modalClose: "Close",
      modalCta: "I want something similar",
    },
    services: {
      badge: "02 / Capabilities",
      titleStart: "End-to-end growth systems:",
      titleAccent: "Automation, Email, Web & CRM.",
      subtitle:
        "I connect your entire tech stack. From eliminating manual operations with AI to building high-converting eCommerce landing pages and managing revenue-driving email flows, I engineer systems built to scale.",
    },
    about: {
      badge: "03 / Background",
      titleStart: "Technical execution for",
      titleAccent: "business growth.",
      bioStart: "",
      bioBody:
        "I don’t just build from scratch; I step into existing architectures, identify bottlenecks, fix complex integration issues, and bring systems into reliable production. With over 6 years of remote experience for US and EU teams, I bridge the gap between technical engineering and business ROI.",
      stackTitle: "Stack & Tools",
      stackCount: "technologies",
      highlights: [
        {
          title: "Seamless async collaboration",
          desc: "Operating 100% asynchronously with clear communication (Slack, WhatsApp, Loom) for teams in the US, Spain, and LatAm.",
        },
        {
          title: "Guaranteed Uptime (Zero-Downtime)",
          desc: "Dual internet connections and dedicated power backups (UPS) to guarantee your systems operate without interruptions.",
        },
        {
          title: "ROI-focused",
          desc: "Every line of code, automation, or reel is engineered to save hours, reduce API costs, or drive revenue.",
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
    { label: "+6 Years Remote Delivery", highlight: "+6 Years" },
    { label: "Zero-Downtime Guarantee", highlight: "Zero-Downtime" },
    { label: "Expert in n8n, APIs & LLMs", highlight: "n8n, APIs & LLMs" },
  ];
}

export function getServices(lang: Lang) {
  if (lang === "es") return SERVICES;
  return [
    {
      id: "ai-automation",
      title: "AI Automation & n8n",
      description:
        "I connect your tools, CRMs, and WhatsApp channels using advanced n8n workflows and LLM integrations (OpenAI, Mistral). I build autonomous systems for lead generation, data enrichment, and pipeline management that run 24/7.",
      tags: ["n8n", "OpenAI", "Webhooks", "REST APIs"],
      metric: "-80% Manual Ops",
    },
    {
      id: "klaviyo-email",
      title: "Klaviyo & Lifecycle Marketing",
      description:
        "I act as your Email Marketing & Automation Specialist. I build and optimize core flows (Welcome, Abandoned Cart, Post-Purchase, Win-back) and manage strategic campaigns for product drops and Black Friday. Focused on list hygiene, deliverability, and tracking email revenue to align with your media buyers.",
      tags: ["Klaviyo", "Email Flows", "Lifecycle Mkt", "Shopify"],
      metric: "High Retention & Revenue",
    },
    {
      id: "web-dev",
      title: "Web Dev & eCommerce Landings",
      description:
        "High-performance web development for eCommerce and SaaS. I design and code ultra-fast, mobile-first landing pages and MVPs with Next.js, Tailwind, and Supabase. Built to seamlessly integrate with your CRM and convert traffic into sales.",
      tags: ["Next.js", "React", "Shopify", "Figma", "Tailwind"],
      metric: "+98 Lighthouse Score",
    },
    {
      id: "crm-ops",
      title: "CRM Management & Sales Ops",
      description:
        "I set up and manage your CRM infrastructure (HubSpot, Pipedrive, Kommo). I ensure your sales team has a clean pipeline by implementing automated lead scoring, data validation, and syncing your web forms directly to your CRM without duplicates.",
      tags: ["CRM Setup", "HubSpot", "Pipedrive", "Lead Scoring", "Data Sync"],
      metric: "Clean Data & Pipeline",
    },
  ];
}

export function getBentoProjects(lang: Lang): BentoProject[] {
  if (lang === "es") return BENTO_PROJECTS;
  return [
    {
      id: "widestep",
      title: "AI-Powered Lead Generation Pipeline",
      category: "WideStep / Elevate Group",
      format: "Fullstack + n8n AI",
      subtitle:
        "Architecting an existing n8n Cloud workflow to automate lead discovery, integrate Mistral AI for scoring, and sync structured data into Supabase. Optimized error handling for reliable production execution.",
      description:
        "Internal Next.js admin tool built for Elevate Group / WideStep. Orchestrates JSON market research uploads, triggers webhooks to an n8n AI engine to draft and compile static HTML listicles, and handles callback with strict UTF-8 binary shielding to Supabase Storage with secure /api/preview proxy and real-time polling.",
      stack: [
        "Next.js",
        "n8n",
        "Supabase",
        "Mistral AI / LLMs",
        "PrismJS",
        "Tailwind CSS",
      ],
      results: [
        "End-to-end orchestration with n8n, webhooks, and Supabase in real-time",
        "Strict UTF-8 binary shielding preventing special character distortion (★, ✓, ’, —)",
        "Secure /api/preview proxy for CORS-free iframe previews & direct download",
        "Real-time dashboard with 8-second polling and cascading deletion",
      ],
      size: "featured",
      accent: "from-purple-600/30 via-violet-600/10 to-transparent",
    },
    {
      id: "kimmon",
      title: "High-Conversion B2B Interface & Outreach",
      category: "Kimmon Case Study",
      format: "Product & Growth",
      subtitle:
        "Redesigned the UI/UX and implemented a modular design system. Optimized frontend architecture to support automated LinkedIn outreach, resulting in a +42% increase in qualified B2B leads.",
      description:
        "Redesigned the UI/UX and implemented a modular design system. Optimized frontend architecture to support automated LinkedIn outreach, resulting in a +42% increase in qualified B2B leads.",
      stack: ["Figma", "Next.js", "Framer Motion", "LinkedIn B2B"],
      results: [
        "+42% increase in qualified B2B leads",
        "Consistent modular visual system for B2B campaigns",
      ],
      size: "medium",
      accent: "from-fuchsia-600/20 via-purple-900/10 to-transparent",
    },
    {
      id: "creandovisual",
      title: "High-Performance Landing Page & AI Assets",
      category: "Creandovisual Case Study",
      format: "Web High-Conversion",
      subtitle:
        "Built a 99 Lighthouse-score Next.js page powered by AI-generated visual assets, driving a direct increase in WhatsApp bookings and improving overall conversion rates.",
      description:
        "Built a 99 Lighthouse-score Next.js page powered by AI-generated visual assets, driving a direct increase in WhatsApp bookings and improving overall conversion rates.",
      stack: ["Next.js", "Tailwind CSS", "ImageKit", "AI Assets"],
      results: [
        "99 Lighthouse Performance with ImageKit CDN and WebP/AVIF",
        "Direct increase in WhatsApp bookings and conversion rates",
      ],
      size: "medium",
      accent: "from-indigo-600/20 via-violet-900/10 to-transparent",
    },
    {
      id: "reels-tiktok",
      title: "High-CTR Media & Video Automation",
      category: "Vertical Video",
      format: "Reels / TikTok",
      subtitle:
        "Visual hooks, dynamic captions, and retention-driven pacing. Engineered to stop the scroll and drive direct action.",
      description:
        "Vertical video package edited in CapCut and DaVinci Resolve with sound design, strategic B-roll, and 3-second hooks engineered to maximize retention and CTR.",
      stack: ["CapCut", "DaVinci Resolve", "Sound Design"],
      results: ["Higher average retention and CTR in the first 3 seconds"],
      size: "small",
      accent: "from-purple-500/20 to-transparent",
    },
    {
      id: "n8n-flows",
      title: "Autonomous Workflows & CRM Sync",
      category: "AI Agents & n8n",
      format: "B2B Workflows",
      subtitle:
        "WhatsApp lead qualification, call summaries, and 24/7 CRM syncing designed to minimize API costs and eliminate manual data entry.",
      description:
        "Modular n8n workflows connected to OpenAI/Mistral to qualify WhatsApp leads, summarize calls, and sync CRM data 24/7 while minimizing API costs.",
      stack: ["n8n", "Mistral", "OpenAI", "WhatsApp API"],
      results: ["Instant lead response under 10s & zero manual CRM entry"],
      size: "small",
      accent: "from-violet-500/20 to-transparent",
    },
    {
      id: "saas-landing",
      title: "Modular React Bits Architecture",
      category: "SaaS Dark UI",
      format: "Next.js + Motion",
      subtitle:
        "GPU-accelerated motion and high-performance web development. Built for speed and conversion.",
      description:
        "High-contrast modular interfaces with GPU-accelerated motion, glassmorphism, and conversion-focused forms built for speed.",
      stack: ["Next.js", "TypeScript", "Framer Motion"],
      results: ["Smooth 60fps experience across mobile and desktop"],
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

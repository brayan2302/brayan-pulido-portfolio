export const CONTACT_INFO = {
  name: "Brayan Pulido",
  email: "hola@brayanantonio.lat",
  whatsappNumber: "584124032728",
  whatsappUrl:
    "https://wa.me/584124032728?text=Hola%20Brayan%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto.",
  linkedinUrl: "https://www.linkedin.com/in/brayanpulido",
  githubUrl: "https://github.com/brayanpulido",
  location: "La Victoria, Aragua, Venezuela",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31411.713387573564!2d-67.32362864999999!3d10.2240968!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c2a9e634574d085%3A0x8e12163158540335!2sLa%20Victoria%202121%2C%20Aragua!5e0!3m2!1ses!2sve!4v1795022492141!5m2!1ses!2sve",
  freelancePlatforms: [
    {
      name: "Workana",
      url: "https://www.workana.com/e/1caf0e229a2e54c333c187de6a47d431",
    },
    {
      name: "Upwork",
      url: "https://www.upwork.com/freelancers/~01118fb23e235e1679",
    },
    {
      name: "Fiverr",
      url: "https://es.fiverr.com/s/ZozQ7Rp",
    },
    {
      name: "Freelancer",
      url: "https://www.freelancer.es/u/brayanelcrack23",
    },
  ],
};

export const CLIENTS_SOCIAL_PROOF: Array<{
  name: string;
  url: string;
  logo: string;
  verified?: boolean;
}> = [
    {
      name: "WideStep",
      url: "https://widestepshoe.com/",
      logo: "https://ik.imagekit.io/ns9uknww8b/Logo%20Wide%20Step.jpg",
    },
    {
      name: "Kimmon",
      url: "https://kimoon.io/",
      logo: "https://ik.imagekit.io/ns9uknww8b/kimoon%20logo.jpg",
    },
    {
      name: "Creandovisual",
      url: "https://creandovisual.com.ve/",
      logo: "https://ik.imagekit.io/ns9uknww8b/Logo%20Creando%20Visual.jpg",
    },
    {
      name: "Winner World",
      url: "https://www.instagram.com/winnerworldoficial/?hl=es-la",
      logo: "https://ik.imagekit.io/ns9uknww8b/Logo%20Winner%20World.jpg",
      verified: true,
    },
    {
      name: "Orca Química",
      url: "https://orcaquimica.com/",
      logo: "https://ik.imagekit.io/ns9uknww8b/logo%20orca.jpg",
    },
  ];

export const HERO_METRICS = [
  { label: "6+ años trabajando en remoto", highlight: "6+ años" },
  { label: "Respaldo UPS + Dual ISP", highlight: "UPS + Dual ISP" },
  { label: "Especialista en n8n, APIs & LLMs", highlight: "n8n, APIs & LLMs" },
];

export const SERVICES = [
  {
    id: "ai-automation",
    title: "Automatización n8n & Agentes IA",
    description:
      "Mi enfoque principal: diseño e implemento sistemas autónomos con n8n, webhooks y LLMs (Claude, OpenAI, Mistral) para captar, calificar y procesar datos 24/7 sin fricción operativa.",
    tags: ["n8n", "Claude", "OpenAI", "Webhooks", "REST APIs"],
    metric: "Especialidad Principal",
  },
  {
    id: "web-dev",
    title: "Interfaces & Landings en Next.js",
    description:
      "Complemento técnico para tus automatizaciones: paneles administrativos, dashboards en Supabase y landing pages rápidas en Next.js y Tailwind integradas directo a tu backend.",
    tags: ["Next.js", "React", "Supabase", "Figma", "Tailwind"],
    metric: "Complemento Web",
  },
  {
    id: "crm-ops",
    title: "Sincronización CRM & Sales Ops",
    description:
      "Complemento de datos: conecto formularios, WhatsApp y webhooks hacia HubSpot, Pipedrive o Supabase con validación de entrada, deduplicación y trazabilidad limpia.",
    tags: ["CRM Setup", "HubSpot", "Pipedrive", "Data Sync"],
    metric: "Complemento CRM",
  },
  {
    id: "klaviyo-email",
    title: "Flujos Lifecycle & Klaviyo",
    description:
      "Complemento de retención: configuración de secuencias automatizadas (Bienvenida, Carrito Abandonado, Post-Compra) conectadas a eventos reales de tu tienda o CRM.",
    tags: ["Klaviyo", "Email Flows", "Lifecycle Mkt", "Shopify"],
    metric: "Complemento Lifecycle",
  },
];

export interface BentoProject {
  id: string;
  title: string;
  category: string;
  format: string;
  subtitle: string;
  description: string;
  stack: string[];
  results: string[];
  size: "featured" | "medium" | "small";
  accent: string;
}

export const BENTO_PROJECTS: BentoProject[] = [
  {
    id: "orca-quimica",
    title: "Agente Comercial de IA Omnicanal — Orca Química",
    category: "n8n · Chatwoot · Docker · Self-Hosted · Gemini API",
    format: "Caso de Estudio (Colaboración con Creando Visual)",
    subtitle:
      "Asistente virtual self-hosted en Docker con WhatsApp (Meta API), n8n y Chatwoot impulsado por Gemini API para catálogo de pinturas, envío de imágenes, voz, sucursales y conversión en tiempo real con tasa BCV.",
    description:
      "Sistema de automatización conversacional end-to-end desplegado en infraestructura propia (Self-Hosted con Docker & Docker Compose) para ORCA Chemicals Tecnología Química, C.A. en colaboración con Creando Visual. Conecta la API Oficial de WhatsApp (Meta), n8n, Chatwoot y Google Gemini API para atención comercial 24/7: fichas técnicas, envío de imágenes, transcripción de voz, puntos de venta y conversión instantánea con tasa oficial BCV.",
    stack: [
      "n8n (Self-Hosted)",
      "Chatwoot (Self-Hosted)",
      "Docker & Docker Compose",
      "Google Gemini API",
      "WhatsApp Cloud API (Meta)",
      "Integración API BCV",
      "Procesamiento Multimodal (Voz & Imágenes)",
      "Reverse Proxy, SSL & Webhooks",
    ],
    results: [
      "Self-Hosted · Infraestructura aislada en Docker & Compose",
      "24/7 · Atención Inmediata en WhatsApp",
      "Tasa BCV · Cálculo de Precios en Tiempo Real",
      "Multimodal · Lectura de Voz + Envío de Catálogo Visual",
      "Chatwoot · Bandeja Unificada y Escalado a Ventas",
    ],
    size: "featured",
    accent: "from-[#4343D7]/20 via-[#6F6FE5]/10 to-transparent",
  },
  {
    id: "widestep",
    title: "AI-Driven Listicle Generation",
    category: "Next.js + n8n + Claude",
    format: "Demo & Repo Público",
    subtitle:
      "Aplicación en Next.js y Supabase conectada a flujos con IA para generar listicles HTML listos para producción, con blindaje UTF-8 y vista previa vía proxy.",
    description:
      "Sistema end-to-end desarrollado para automatizar la generación de pre-landing listicles a partir de briefs estructurados en JSON. Procesa la redacción con IA, compila HTML estático con validación binaria UTF-8 en Supabase Storage y expone un panel administrativo con previsualización segura sin CORS.",
    stack: [
      "Next.js",
      "n8n",
      "Supabase",
      "Claude",
      "Mistral AI",
      "Tailwind CSS",
    ],
    results: [
      "Demo desplegada en Vercel y código fuente público en GitHub",
      "Validación binaria UTF-8 que protege tildes y caracteres especiales",
      "Proxy seguro /api/preview para previsualizar HTML sin bloqueos CORS",
    ],
    size: "featured",
    accent: "from-purple-600/30 via-violet-600/10 to-transparent",
  },
  {
    id: "kimmon",
    title: "Interfaz B2B & Flujo de Outreach",
    category: "UI/UX + B2B LinkedIn",
    format: "Producto & Growth",
    subtitle:
      "Rediseño de interfaz B2B con sistema modular de componentes y arquitectura frontend optimizada para campañas de prospección en LinkedIn.",
    description:
      "Rediseñé la interfaz de usuario e implementé un sistema de diseño modular en Figma y Next.js para soportar campañas de prospección B2B en LinkedIn con aterrizaje claro y sin fricción.",
    stack: ["Figma", "Next.js", "Framer Motion", "LinkedIn B2B"],
    results: [
      "Sistema visual modular reutilizable para campañas B2B",
      "Flujo de conversión alineado con outreach en LinkedIn",
    ],
    size: "medium",
    accent: "from-fuchsia-600/20 via-purple-900/10 to-transparent",
  },
  {
    id: "creandovisual",
    title: "Landing de Alto Rendimiento & Assets IA",
    category: "Landing Page + Assets IA",
    format: "Web High-Conversion",
    subtitle:
      "Landing page en Next.js optimizada con ImageKit CDN y visuales generados con IA, orientada a captar consultas directas por WhatsApp.",
    description:
      "Construí una landing page estática en Next.js con activos visuales optimizados mediante ImageKit CDN y embudo directo hacia reservas por WhatsApp.",
    stack: ["Next.js", "Tailwind CSS", "ImageKit", "AI Assets"],
    results: [
      "Entrega optimizada de imágenes WebP/AVIF mediante ImageKit CDN",
      "Flujo directo hacia agendamiento por WhatsApp",
    ],
    size: "medium",
    accent: "from-indigo-600/20 via-violet-900/10 to-transparent",
  },
  {
    id: "reels-tiktok",
    title: "Media Vertical & Guionización de Retención",
    category: "Video Vertical",
    format: "Reels / TikTok",
    subtitle:
      "Ganchos visuales en los primeros 3 segundos, subtítulos dinámicos y ritmo editado para campañas de adquisición.",
    description:
      "Piezas verticales editadas en CapCut y DaVinci Resolve con diseño sonoro, B-roll estratégico y ganchos iniciales pensados para retener atención y dirigir a oferta.",
    stack: ["CapCut", "DaVinci Resolve", "Sound Design"],
    results: ["Estructura visual enfocada en los primeros 3 segundos"],
    size: "small",
    accent: "from-purple-500/20 to-transparent",
  },
  {
    id: "n8n-flows",
    title: "Workflows Autónomos & Sync con CRM",
    category: "Automatización",
    format: "Workflows B2B",
    subtitle:
      "Calificación de leads por WhatsApp, extracción estructurada con LLMs y sincronización bidireccional con CRM sin duplicados.",
    description:
      "Workflows modulares en n8n conectados a Claude/OpenAI para responder consultas, validar datos entrantes y sincronizar CRM 24/7 con control anti-duplicados.",
    stack: ["n8n", "Claude", "OpenAI", "WhatsApp API"],
    results: ["Validación automática y sincronización limpia sin carga manual"],
    size: "small",
    accent: "from-violet-500/20 to-transparent",
  },
  {
    id: "saas-landing",
    title: "Sistema Web B2B & UI Modular",
    category: "Desarrollo Web",
    format: "Next.js + Motion",
    subtitle:
      "Arquitectura frontend modular en Next.js y TypeScript con cambio de tema claro/oscuro y protección anti-spam.",
    description:
      "Interfaces modulares en TypeScript y Tailwind CSS con micro-interacciones fluidas, cambio de tema sin parpadeos y formularios protegidos con reCAPTCHA v3.",
    stack: ["Next.js", "TypeScript", "Framer Motion"],
    results: ["Arquitectura modular lista para producción"],
    size: "small",
    accent: "from-blue-500/20 to-transparent",
  },
];

export interface TechStackItem {
  name: string;
  slug?: string;
  invertInDark?: boolean;
}

export const TECH_STACK_ITEMS: TechStackItem[] = [
  { name: "n8n", slug: "n8n" },
  { name: "Claude", slug: "claude" },
  { name: "Next.js", slug: "nextdotjs", invertInDark: true },
  { name: "React", slug: "react" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Supabase", slug: "supabase" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "Framer Motion", slug: "framer", invertInDark: true },
  { name: "Figma", slug: "figma" },
  { name: "Mistral", slug: "mistralai" },
  { name: "ImageKit", slug: "imagekit" },
  { name: "DaVinci Resolve", slug: "davinciresolve" },
  { name: "OpenAI API" },
  { name: "CapCut" },
  { name: "Klaviyo" },
];

export const TOOLS_STACK = [
  "n8n",
  "Claude",
  "Next.js",
  "React",
  "Supabase",
  "Figma",
  "CapCut",
  "DaVinci Resolve",
  "OpenAI API",
  "Mistral",
  "Klaviyo",
  "Tailwind CSS",
  "ImageKit",
];

export const TESTIMONIALS = [
  {
    id: "t1",
    author: "Carlos M.",
    role: "Founder @ WideStep",
    countryCode: "us",
    flag: "🇺🇸",
    country: "USA",
    channel: "#widestep-mvp",
    time: "10:42 AM",
    avatarInitials: "CM",
    avatarGradient: "from-purple-500 to-indigo-600",
    quote:
      "Brayan resolvió en semanas lo que nos habría tomado meses con una agencia tradicional. Conectó nuestro panel en Supabase con flujos en n8n y la operación pasó a correr sola. Autonomía total, cero caídas y entregas impecables.",
  },
  {
    id: "t2",
    author: "Lucía R.",
    role: "Growth Manager @ Kimmon",
    countryCode: "es",
    flag: "🇪🇸",
    country: "España",
    channel: "#producto-b2b",
    time: "04:15 PM",
    avatarInitials: "LR",
    avatarGradient: "from-fuchsia-500 to-purple-600",
    quote:
      "Su perfil híbrido es una ventaja injusta. Entiende tanto de UI/UX como de código y automatización. Elevó nuestra prospección B2B en LinkedIn con una velocidad de ejecución impresionante y foco en resultados medibles.",
  },
  {
    id: "t3",
    author: "Andrés V.",
    role: "Director @ Creandovisual",
    countryCode: "co",
    flag: "🇨🇴",
    country: "Colombia",
    channel: "#lanzamientos",
    time: "06:30 PM",
    avatarInitials: "AV",
    avatarGradient: "from-violet-500 to-blue-600",
    quote:
      "Trabajar de forma asíncrona con Brayan es súper fluido. Siempre responde a tiempo, propone mejoras técnicas que no habíamos pensado y la landing vuela tanto en rendimiento (99 Lighthouse) como en diseño.",
  },
];

export const FAQS = [
  {
    question: "¿Cómo es tu proceso de trabajo?",
    answer:
      "Trabajo 100% asíncrono con comunicación clara (Slack, WhatsApp o Loom) y reuniones cortas solo cuando aportan valor real. Dividimos el proyecto en hitos semanales visibles para que veas avances reales desde los primeros días.",
  },
  {
    question: "¿Cómo garantizas la continuidad operativa en Venezuela?",
    answer:
      "Opero con un sistema híbrido de respaldo eléctrico (mini-UPS/baterías) y doble proveedor de internet redundante (fibra óptica + 4G/5G). Mantengo una tasa de entrega del 100% en proyectos asíncronos para equipos internacionales.",
  },
  {
    question: "¿Trabajas por proyecto o por horas?",
    answer:
      "Prefiero proyectos a precio cerrado con hitos claramente definidos. Definimos el alcance, cronograma y valor de negocio antes de empezar. Sin costos ocultos ni reconstrucciones innecesarias.",
  },
  {
    question: "¿Cómo se realizan los pagos?",
    answer:
      "Ofrezco opciones y estructuras de pago flexibles adaptadas a tu ubicación, alcance del proyecto y flujo de caja. Podemos acordar el método más conveniente durante nuestra llamada inicial.\n\nMétodos aceptados:\n• Internacional: PayPal, Payoneer, Lead Bank, USDT (Cripto), Airtm y Ontop.\n• Local (Venezuela): Pago Móvil / Transferencias bancarias locales.\n\nEstructura de pago (Flexible): Estoy abierto a acuerdos por hitos personalizados. Aunque un 50/50 (inicio/entrega) es lo más común, podemos ajustar el calendario (ej. sprints semanales, hitos 30/40/30 o porcentajes a medida) para alinearnos con las fases de entrega de tu proyecto.",
  },
];

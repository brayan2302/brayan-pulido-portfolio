export const CONTACT_INFO = {
  name: "Brayan Pulido",
  email: "brayanelcrack2302@gmail.com",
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
];

export const HERO_METRICS = [
  { label: "+6 Años Remoto", highlight: "+6 Años" },
  { label: "Garantía Zero-Downtime", highlight: "Zero-Downtime" },
  { label: "Experto en n8n, APIs & LLMs", highlight: "n8n, APIs & LLMs" },
];

export const SERVICES = [
  {
    id: "ai-automation",
    title: "AI Automation & n8n",
    description:
      "Conecto tus herramientas, CRMs y canales de WhatsApp con flujos avanzados en n8n e integraciones LLM (OpenAI, Mistral). Construyo sistemas autónomos para captación, enriquecimiento de datos y gestión de pipelines 24/7.",
    tags: ["n8n", "OpenAI", "Webhooks", "REST APIs"],
    metric: "-80% Ops Manuales",
  },
  {
    id: "klaviyo-email",
    title: "Klaviyo & Lifecycle Marketing",
    description:
      "Actúo como tu especialista en Email Marketing y Automatización. Construyo y optimizo flujos clave (Bienvenida, Carrito Abandonado, Post-Compra, Win-back) y campañas de lanzamientos, cuidando entregabilidad y ROI.",
    tags: ["Klaviyo", "Email Flows", "Lifecycle Mkt", "Shopify"],
    metric: "Alta Retención & ROI",
  },
  {
    id: "web-dev",
    title: "Web Dev & eCommerce Landings",
    description:
      "Desarrollo web de alto rendimiento para eCommerce y SaaS. Diseño y programo landing pages mobile-first y MVPs ultrarrápidos con Next.js, Tailwind y Supabase, integrados a tu CRM para convertir tráfico en ventas.",
    tags: ["Next.js", "React", "Shopify", "Figma", "Tailwind"],
    metric: "+98 Lighthouse Score",
  },
  {
    id: "crm-ops",
    title: "CRM Management & Sales Ops",
    description:
      "Configuro y gestiono tu infraestructura CRM (HubSpot, Pipedrive, Kommo). Mantengo tu pipeline limpio con lead scoring automático, validación de datos y sincronización directa desde formularios web sin duplicados.",
    tags: ["CRM Setup", "HubSpot", "Pipedrive", "Lead Scoring", "Data Sync"],
    metric: "Datos & Pipeline Limpios",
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
    id: "widestep",
    title: "Pipeline de Captación con IA",
    category: "Admin Tool + Pipeline n8n",
    format: "Fullstack + n8n AI",
    subtitle:
      "Arquitectura sobre n8n Cloud para automatizar descubrimiento de leads, scoring con IA y sincronización en Supabase con manejo robusto de errores.",
    description:
      "Aplicación web administrativa interna desarrollada en Next.js para Elevate Group / WideStep. Orquesta la carga de investigaciones de mercado en JSON, dispara webhooks al motor n8n con IA para redactar y compilar listicles HTML estáticos, y gestiona el callback con doble blindaje UTF-8 hacia Supabase Storage, con proxy seguro /api/preview y monitoreo en tiempo real.",
    stack: [
      "Next.js",
      "n8n",
      "Supabase",
      "Mistral AI / LLMs",
      "PrismJS",
      "Tailwind CSS",
    ],
    results: [
      "Orquestación completa con n8n, webhooks y Supabase en tiempo real",
      "Doble blindaje UTF-8 (Buffer binario) que garantiza integridad de caracteres (★, ✓, ’, —)",
      "Proxy seguro /api/preview para previsualizar iframes sin CORS y descarga directa",
      "Dashboard en tiempo real con polling cada 8s y eliminación en cascada",
    ],
    size: "featured",
    accent: "from-purple-600/30 via-violet-600/10 to-transparent",
  },
  {
    id: "kimmon",
    title: "Interfaz B2B & Outreach de Alta Conversión",
    category: "UI/UX + B2B LinkedIn",
    format: "Producto & Growth",
    subtitle:
      "Rediseño UI/UX con sistema modular y arquitectura frontend optimizada para prospección en LinkedIn, logrando +42% en leads B2B calificados.",
    description:
      "Rediseñé la interfaz de usuario e implementé un sistema de diseño modular. Optimicé la arquitectura frontend para soportar prospección automatizada en LinkedIn, aumentando en un +42% los leads B2B calificados.",
    stack: ["Figma", "Next.js", "Framer Motion", "LinkedIn B2B"],
    results: [
      "+42% de incremento en leads B2B calificados",
      "Sistema visual modular consistente para campañas B2B",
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
      "Página en Next.js con 99 en Lighthouse potenciada por visuales IA, impulsando reservas directas por WhatsApp y mayor tasa de conversión.",
    description:
      "Construí una landing page en Next.js con puntuación 99 en Lighthouse y activos visuales generados con IA, aumentando directamente las citas por WhatsApp y mejorando la conversión global.",
    stack: ["Next.js", "Tailwind CSS", "ImageKit", "AI Assets"],
    results: [
      "99 Lighthouse Performance con CDN global de ImageKit y AVIF",
      "Incremento directo en agendamientos por WhatsApp",
    ],
    size: "medium",
    accent: "from-indigo-600/20 via-violet-900/10 to-transparent",
  },
  {
    id: "reels-tiktok",
    title: "Media de Alto CTR & Automatización de Video",
    category: "Video Vertical",
    format: "Reels / TikTok",
    subtitle:
      "Hooks visuales, subtítulos dinámicos y ritmo basado en retención. Diseñado para frenar el scroll y generar acción directa.",
    description:
      "Paquete de piezas verticales editadas en CapCut y DaVinci Resolve con diseño sonoro, B-roll estratégico y ganchos en los primeros 3 segundos para maximizar retención y CTR.",
    stack: ["CapCut", "DaVinci Resolve", "Sound Design"],
    results: ["Mayor retención promedio y CTR en los primeros 3 segundos"],
    size: "small",
    accent: "from-purple-500/20 to-transparent",
  },
  {
    id: "n8n-flows",
    title: "Workflows Autónomos & Sync con CRM",
    category: "Automatización",
    format: "Workflows B2B",
    subtitle:
      "Calificación de leads por WhatsApp, resúmenes de llamadas y sincronización CRM 24/7 para minimizar costos de API y eliminar carga manual.",
    description:
      "Workflows modulares en n8n conectados a OpenAI/Mistral para responder consultas, extraer datos estructurados y sincronizar CRM 24/7 reduciendo costos de API.",
    stack: ["n8n", "Mistral", "OpenAI", "WhatsApp API"],
    results: ["Respuesta instantánea en <10s y cero carga manual en CRM"],
    size: "small",
    accent: "from-violet-500/20 to-transparent",
  },
  {
    id: "saas-landing",
    title: "Arquitectura Modular React Bits",
    category: "Desarrollo Web",
    format: "Next.js + Motion",
    subtitle:
      "Animaciones aceleradas por GPU y desarrollo web de alto rendimiento. Construido para velocidad y conversión.",
    description:
      "Interfaces modulares con animaciones aceleradas por GPU, glassmorphism y formularios optimizados para velocidad y captura de demanda B2B.",
    stack: ["Next.js", "TypeScript", "Framer Motion"],
    results: ["Experiencia fluida a 60fps en móvil y escritorio"],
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
    avatarUrl: "https://whataform.com/assets/web-site/images/testimonios/italo-leiva.webp",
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
    avatarUrl: "https://whataform.com/assets/web-site/images/testimonios/daniela-jijon.webp",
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
    avatarUrl: "https://whataform.com/assets/web-site/images/testimonios/markafacil.webp",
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

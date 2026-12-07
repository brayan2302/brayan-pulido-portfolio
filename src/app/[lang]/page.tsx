import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Home from "@/app/page";

const SITE_URL = "https://www.brayanantonio.lat";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "es" && lang !== "en") return {};

  const isEs = lang === "es";
  const title = isEs
    ? "Brayan Pulido | Ingeniero de Automatización IA & Next.js"
    : "Brayan Pulido | n8n AI Automation & Next.js Engineer";
  const description = isEs
    ? "Automatización con n8n e IA, desarrollo web en Next.js y CRM para startups y agencias. Elimina tareas manuales y escala. 6+ años en remoto."
    : "End-to-end n8n workflows, Claude/OpenAI agents, Next.js apps, and reliable CRM integrations for startups and agencies. 6+ years remote.";

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `${SITE_URL}/${lang}`,
      languages: {
        es: `${SITE_URL}/es`,
        "es-VE": `${SITE_URL}/es`,
        en: `${SITE_URL}/en`,
        "en-US": `${SITE_URL}/en`,
        "x-default": SITE_URL,
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${lang}`,
      siteName: "Brayan Pulido — Portfolio",
      locale: isEs ? "es_VE" : "en_US",
      alternateLocale: isEs ? ["en_US"] : ["es_VE"],
      type: "profile",
      images: [
        {
          url: `${SITE_URL}/${lang}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/${lang}/opengraph-image`],
    },
  };
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "es" && lang !== "en") {
    notFound();
  }

  return <Home />;
}

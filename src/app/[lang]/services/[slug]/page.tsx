import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServicePage, SERVICE_SLUGS } from "@/data/service-pages";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const SITE_URL = "https://www.brayanantonio.lat";

export const dynamicParams = false;

export function generateStaticParams() {
  return (["es", "en"] as const).flatMap((lang) =>
    SERVICE_SLUGS.map((slug) => ({ lang, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (lang !== "es" && lang !== "en") return {};

  const service = getServicePage(slug, lang);
  if (!service) return {};

  const canonical = `${SITE_URL}/${lang}/services/${slug}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical,
      languages: {
        es: `${SITE_URL}/es/services/${slug}`,
        en: `${SITE_URL}/en/services/${slug}`,
      },
    },
    openGraph: {
      title: `${service.seoTitle} | Brayan Pulido`,
      description: service.seoDescription,
      url: canonical,
      locale: lang === "es" ? "es_VE" : "en_US",
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (lang !== "es" && lang !== "en") {
    notFound();
  }

  const service = getServicePage(slug, lang);
  if (!service) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    provider: {
      "@type": "Person",
      name: "Brayan Pulido",
      url: SITE_URL,
    },
    areaServed: ["Global", "United States", "Spain", "Latin America"],
    url: `${SITE_URL}/${lang}/services/${slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceDetailView service={service} lang={lang} />
    </>
  );
}

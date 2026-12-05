import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASE_SLUGS, getProjectBySlug } from "@/data/project-drawers";
import { CaseDetailView } from "@/components/CaseDetailView";

const SITE_URL = "https://www.brayanantonio.lat";

export const dynamicParams = false;

export function generateStaticParams() {
  return (["es", "en"] as const).flatMap((lang) =>
    CASE_SLUGS.map((slug) => ({ lang, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (lang !== "es" && lang !== "en") return {};

  const project = getProjectBySlug(slug, lang);
  if (!project) return {};

  const canonical = `${SITE_URL}/${lang}/cases/${slug}`;

  return {
    title: project.seoTitle,
    description: project.seoDescription,
    alternates: {
      canonical,
      languages: {
        es: `${SITE_URL}/es/cases/${slug}`,
        en: `${SITE_URL}/en/cases/${slug}`,
      },
    },
    openGraph: {
      title: `${project.seoTitle} | Brayan Pulido`,
      description: project.seoDescription,
      url: canonical,
      locale: lang === "es" ? "es_VE" : "en_US",
      type: "article",
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (lang !== "es" && lang !== "en") {
    notFound();
  }

  const project = getProjectBySlug(slug, lang);
  if (!project) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.seoDescription,
    author: {
      "@type": "Person",
      name: "Brayan Pulido",
      url: SITE_URL,
    },
    url: `${SITE_URL}/${lang}/cases/${slug}`,
    keywords: project.stack.join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseDetailView project={project} lang={lang} />
    </>
  );
}

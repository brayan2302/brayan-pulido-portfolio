import type { MetadataRoute } from "next";
import { SERVICE_SLUGS } from "@/data/service-pages";
import { CASE_SLUGS } from "@/data/project-drawers";

const SITE_URL = "https://www.brayanantonio.lat";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  // Root canonical
  entries.push({
    url: SITE_URL,
    lastModified,
    changeFrequency: "weekly",
    priority: 1.0,
    alternates: {
      languages: {
        es: `${SITE_URL}/es`,
        en: `${SITE_URL}/en`,
      },
    },
  });

  // Dedicated localized Homepages (/es and /en)
  for (const lang of ["es", "en"] as const) {
    entries.push({
      url: `${SITE_URL}/${lang}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          es: `${SITE_URL}/es`,
          en: `${SITE_URL}/en`,
        },
      },
    });
  }

  // Dedicated Service Pages
  for (const slug of SERVICE_SLUGS) {
    for (const lang of ["es", "en"] as const) {
      entries.push({
        url: `${SITE_URL}/${lang}/services/${slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
        alternates: {
          languages: {
            es: `${SITE_URL}/es/services/${slug}`,
            en: `${SITE_URL}/en/services/${slug}`,
          },
        },
      });
    }
  }

  // Dedicated Case Study Pages
  for (const slug of CASE_SLUGS) {
    for (const lang of ["es", "en"] as const) {
      entries.push({
        url: `${SITE_URL}/${lang}/cases/${slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
        alternates: {
          languages: {
            es: `${SITE_URL}/es/cases/${slug}`,
            en: `${SITE_URL}/en/cases/${slug}`,
          },
        },
      });
    }
  }

  // Secondary & Legal Pages
  const secondary = [
    { path: "/about", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/schedule", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/cookies", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  for (const { path, priority, changeFrequency } of secondary) {
    entries.push({
      url: `${SITE_URL}${path}`,
      lastModified,
      changeFrequency,
      priority,
    });
  }

  return entries;
}

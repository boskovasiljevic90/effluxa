import type { MetadataRoute } from "next";

import { SEO_PAGES } from "@/content/seoPages";
import { SEO_PAGES_EXTRA } from "@/content/seoPagesExtra";
import { SEO_PAGES_COMPARE_EXTRA } from "@/content/seoPagesCompareExtra";
import { RESOURCE_SLUGS } from "@/app/resources/content";
import { DE_GUIDE_SLUGS } from "@/content/deGuides";
import { NL_GUIDE_SLUGS } from "@/content/nlGuides";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.effluxa.com";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/sample-audit`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/for-accounting-firms`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/partners/white-label`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/partners`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${baseUrl}/instant`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tools/duplicate-invoice-finder`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${baseUrl}/tools/vendor-price-creep-checker`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${baseUrl}/how-it-works`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/de`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/nl`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/methodology`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/software-overlap-scanner`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${baseUrl}/security`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...RESOURCE_SLUGS.map((slug) => ({
      url: `${baseUrl}/resources/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${baseUrl}/de/ratgeber`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/nl/gids`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    ...DE_GUIDE_SLUGS.map((slug) => ({ url: `${baseUrl}/de/ratgeber/${slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.75 })),
    ...NL_GUIDE_SLUGS.map((slug) => ({ url: `${baseUrl}/nl/gids/${slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.75 })),
    { url: `${baseUrl}/pricing`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/press`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    {
      url: `${baseUrl}/signup`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/login`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/use-cases`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...[...SEO_PAGES, ...SEO_PAGES_EXTRA, ...SEO_PAGES_COMPARE_EXTRA].map((page) => ({
      url: `${baseUrl}/${page.type === "comparison" ? "compare" : "use-cases"}/${page.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.82,
    })),
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}

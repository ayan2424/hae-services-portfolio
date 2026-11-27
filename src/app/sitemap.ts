import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/data/portfolio";
import { ALL_EDITIONS } from "@/data/editions";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://haeservices.studio";

  return [
    ...ALL_EDITIONS.map((ed) => ({
      url: ed.href === "/" ? baseUrl : `${baseUrl}${ed.href}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: ed.href === "/" ? 1 : ed.flagship ? 0.9 : 0.85,
    })),
    {
      url: `${baseUrl}/editions`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.95,
    },
    ...CASE_STUDIES.map((study) => ({
      url: `${baseUrl}/works/${study.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

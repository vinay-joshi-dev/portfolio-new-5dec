import type { MetadataRoute } from "next";
import { FEATURED_PROJECTS, SITE_CONFIG } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap = FEATURED_PROJECTS.map(
    (project) => ({
      url: `${SITE_CONFIG.siteUrl}/projects/${project.slug}`,
      lastModified: "2026-12-24",
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    {
      url: SITE_CONFIG.siteUrl,
      lastModified: "2026-12-24",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.siteUrl}/resume`,
      lastModified: "2026-12-24",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projectEntries,
  ];
}

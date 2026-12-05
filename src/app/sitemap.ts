import type { MetadataRoute } from "next";
import { EXHIBITION_CONFIG, WORKS_ARCHIVE } from "@/config/exhibition";

export default function sitemap(): MetadataRoute.Sitemap {
  const workEntries: MetadataRoute.Sitemap = WORKS_ARCHIVE.map((work) => ({
    url: `${EXHIBITION_CONFIG.siteUrl}/works/${work.slug}`,
    lastModified: "2026-12-05",
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: EXHIBITION_CONFIG.siteUrl,
      lastModified: "2026-12-05",
      changeFrequency: "monthly",
      priority: 1,
    },
    ...workEntries,
  ];
}

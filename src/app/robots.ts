import type { MetadataRoute } from "next";
import { EXHIBITION_CONFIG } from "@/config/exhibition";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${EXHIBITION_CONFIG.siteUrl}/sitemap.xml`,
  };
}


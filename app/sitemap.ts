import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

// Bump this when the content changes.
const LAST_UPDATED = "2026-12-06";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = site.meta.url;
  const images = [
    `${url}${site.hero.portrait}`,
    ...site.ventures.items.map((v) => `${url}${v.image}`),
  ];

  return [
    {
      url,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
      images,
    },
  ];
}

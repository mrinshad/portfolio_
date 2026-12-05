import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

// Bump this when the content changes.
const LAST_UPDATED = "2026-12-05";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.meta.url, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 1 }];
}

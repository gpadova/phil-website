import type { MetadataRoute } from "next";
import { COMPARE, STRATEGIES } from "@/content/library";
import { abs } from "@/lib/site";

const UPDATED = "2026-12-14";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: abs("/"), lastModified: UPDATED, priority: 1 },
    { url: abs("/strategies"), lastModified: UPDATED, priority: 0.8 },
    ...STRATEGIES.map((t) => ({
      url: abs(`/strategies/${t.slug}`),
      lastModified: UPDATED,
      priority: 0.7,
    })),
    { url: abs("/compare"), lastModified: UPDATED, priority: 0.8 },
    ...COMPARE.map((t) => ({
      url: abs(`/compare/${t.slug}`),
      lastModified: UPDATED,
      priority: 0.7,
    })),
    { url: abs("/process"), lastModified: "2026-12-15", priority: 0.8 },
    { url: abs("/about"), lastModified: "2026-12-15", priority: 0.8 },
    { url: abs("/disclosures"), lastModified: "2026-12-10", priority: 0.2 },
    { url: abs("/privacy"), lastModified: "2026-12-15", priority: 0.2 },
  ];
}

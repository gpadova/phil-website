import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";

const UPDATED = "2026-12-10";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: abs("/"), lastModified: UPDATED, priority: 1 },
    { url: abs("/about"), lastModified: UPDATED, priority: 0.8 },
    { url: abs("/disclosures"), lastModified: UPDATED, priority: 0.2 },
    { url: abs("/privacy"), lastModified: "2026-12-07", priority: 0.2 },
  ];
}

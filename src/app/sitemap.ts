import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/contact";

// Lastmod: bump when the corresponding content changes.
const routes: Array<{ path: string; priority: number; lastModified?: string }> = [
  { path: "/", priority: 1.0, lastModified: "2026-12-28" },
  { path: "/projects", priority: 0.9, lastModified: "2026-12-28" },
  { path: "/design", priority: 0.9, lastModified: "2026-12-28" },
  { path: "/research", priority: 0.9, lastModified: "2026-12-28" },
  { path: "/experience", priority: 0.8, lastModified: "2026-12-28" },
  // /arcade & /deck are intentionally excluded: arcade is a toy (noindex set),
  // deck is a private presentation (disallowed in robots.txt).
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: r.lastModified ? new Date(r.lastModified) : undefined,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}

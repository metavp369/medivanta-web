import type { MetadataRoute } from "next";
import { articles } from "./articles";
import { nav } from "./content";
import { origin } from "./site";

const pages = ["/", ...nav.map(([href]) => href), "/request-assistance", "/your-data", "/privacy", "/terms", "/medical-disclaimer"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: new URL(path, origin).href })),
    ...articles.filter(({ approved }) => approved)
      .map(({ slug, checked }) => ({ url: `${origin}/blog/${slug}`, lastModified: checked })),
  ];
}

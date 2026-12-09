import type { MetadataRoute } from "next";
import { nav, site } from "@/content/site";
import { projects } from "@/content/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href), ...projects.map((p) => `/projects/${p.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}

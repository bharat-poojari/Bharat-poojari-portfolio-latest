
import type { MetadataRoute } from "next";
import { nav, site } from "@/content/site";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const toAbsoluteUrl = (path: string) =>
    new URL(path, site.url).toString();

  const navPages = nav
    .map((item) => item.href)
    .filter(
      (href) =>
        href.startsWith("/") &&
        !href.startsWith("//") &&
        href !== "/" &&
        !href.startsWith("/#") &&
        !href.includes("#")
    );

  const urls: MetadataRoute.Sitemap = [
    {
      url: toAbsoluteUrl("/"),
      changeFrequency: "weekly",
      priority: 1,
    },

    ...navPages.map((path) => ({
      url: toAbsoluteUrl(path),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    ...projects.map((project) => ({
      url: toAbsoluteUrl(
        `/projects/${encodeURIComponent(project.slug)}`
      ),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  return Array.from(
    new Map(urls.map((item) => [item.url, item])).values()
  );
}
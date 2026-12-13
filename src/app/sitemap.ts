
import type { MetadataRoute } from "next";
import { nav } from "@/content/site";
import { projects } from "@/content/projects";

const SITE_URL = "https://bharat-poojari.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  // Normalize URLs and remove duplicates.
  const toAbsoluteUrl = (path: string) =>
    new URL(path, SITE_URL).toString();

  // Only include actual pages, not in-page anchors or external links.
  const navPages = nav
    .map((item) => item.href)
    .filter(
      (href) =>
        href.startsWith("/") &&
        !href.startsWith("//") &&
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

  // Ensure every URL appears only once.
  return Array.from(
    new Map(urls.map((item) => [item.url, item])).values()
  );
}
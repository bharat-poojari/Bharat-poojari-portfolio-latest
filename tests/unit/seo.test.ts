import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { nav, site, socials, structuredData } from "@/content/site";
import { projects } from "@/content/projects";
import { createPageMetadata } from "@/lib/seo";

describe("SEO metadata", () => {
  it("creates canonical, indexable social metadata for a route", () => {
    const metadata = createPageMetadata({
      title: "OffyAI",
      description: "An AI productivity project.",
      path: "/projects/offyai",
      type: "article",
    });

    expect(metadata.alternates?.canonical).toBe("/projects/offyai");
    expect(metadata.robots).toMatchObject({
      index: true,
      follow: true,
    });
    expect(metadata.openGraph).toMatchObject({
      type: "article",
      url: `${site.url}/projects/offyai`,
    });
    expect(metadata.twitter).toMatchObject({
      title: "OffyAI",
      description: "An AI productivity project.",
    });
  });

  it("lists every navigation and project route once on the canonical host", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.every((url) => url.startsWith(site.url))).toBe(true);

    for (const { href } of nav) {
      expect(urls).toContain(new URL(href, site.url).toString());
    }

    for (const project of projects) {
      expect(urls).toContain(
        new URL(`/projects/${project.slug}`, site.url).toString()
      );
    }
  });

  it("publishes the canonical sitemap and profile discovery data", () => {
    const crawlerRules = robots();
    const person = structuredData["@graph"].find(
      (entry) => entry["@type"] === "Person"
    );

    expect(crawlerRules.sitemap).toBe(`${site.url}/sitemap.xml`);
    expect(crawlerRules.rules).toMatchObject({
      allow: "/",
      disallow: "/api/",
    });
    expect(person?.sameAs).toEqual(socials.map((social) => social.href));
    expect(socials.map((social) => social.id)).toContain("kaggle");
  });
});

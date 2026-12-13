import type { Metadata } from "next";

import { seo, site } from "@/content/site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
};

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
}: PageMetadataInput): Metadata {
  const url = new URL(path, site.url).toString();
  const imageAlt = `${site.name} — ${title}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    robots: seo.robots,
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name,
      locale: site.locale,
      images: [
        {
          url: site.assets.photo,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [site.assets.photo],
    },
  };
}

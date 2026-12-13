"use client";

import { useEffect, useState } from "react";
import type { ProjectImage } from "@/content/projects";
import { getPreferredProjectPreviews } from "@/lib/project-images";

export default function ProjectPreview({
  image,
  projectSlug,
  alt = "",
  loading = "lazy",
  className,
}: {
  image: ProjectImage;
  projectSlug: string;
  alt?: string;
  loading?: "eager" | "lazy";
  className: string;
}) {
  const [src, setSrc] = useState(image.src);
  const [fallbackSources, setFallbackSources] = useState(
    image.fallbackSrcs ?? []
  );
  const [fallbackIndex, setFallbackIndex] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadPreview = async () => {
      try {
        const response = await fetch(
          `/api/projects/${encodeURIComponent(projectSlug)}/images`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Image discovery returned ${response.status}`);
        }

        const payload: unknown = await response.json();
        if (
          typeof payload !== "object" ||
          payload === null ||
          !("images" in payload) ||
          !Array.isArray(payload.images)
        ) {
          throw new Error("Image discovery returned an invalid response");
        }

        const validImages = payload.images.filter(
          (item): item is ProjectImage =>
            typeof item === "object" &&
            item !== null &&
            "src" in item &&
            typeof item.src === "string" &&
            "alt" in item &&
            typeof item.alt === "string"
        );
        const previews = getPreferredProjectPreviews(validImages);

        if (previews.length > 0) {
          setSrc(previews[0].src);
          setFallbackSources([
            ...previews.slice(1).map((preview) => preview.src),
            ...(image.fallbackSrcs ?? []),
          ]);
          setFallbackIndex(0);
        }
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        console.error(`Could not load preview image for ${projectSlug}:`, error);
      }
    };

    void loadPreview();
    return () => controller.abort();
  }, [image, projectSlug]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      onError={(event) => {
        const fallback = fallbackSources[fallbackIndex];

        if (fallback) {
          setFallbackIndex(fallbackIndex + 1);
          event.currentTarget.src = fallback;
        }
      }}
      alt={alt}
      loading={loading}
      className={className}
    />
  );
}

"use client";

import { useEffect, useState } from "react";
import type { ProjectImage } from "@/content/projects";

export default function ProjectPreview({
  image,
  alt = "",
  loading = "lazy",
  className,
}: {
  image: ProjectImage;
  alt?: string;
  loading?: "eager" | "lazy";
  className: string;
}) {
  const [src, setSrc] = useState(image.src);
  const [fallbackIndex, setFallbackIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(image.src);
    setFallbackIndex(0);
    setFailed(false);
  }, [image]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt || "Project preview unavailable"}
        className={`grid place-items-center bg-surface-2 text-muted ${className}`}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      onError={() => {
        const fallback = image.fallbackSrcs?.[fallbackIndex];
        if (fallback) {
          setFallbackIndex((current) => current + 1);
          setSrc(fallback);
        } else {
          setFailed(true);
        }
      }}
      alt={alt}
      loading={loading}
      className={className}
    />
  );
}

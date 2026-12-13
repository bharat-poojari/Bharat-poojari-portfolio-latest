"use client";

import { useState } from "react";
import Image from "next/image";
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

  return (
    <Image
      src={src}
      fill
      sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
      onError={() => {
        const fallback = image.fallbackSrcs?.[fallbackIndex];
        if (fallback) {
          setFallbackIndex((current) => current + 1);
          setSrc(fallback);
        }
      }}
      alt={alt}
      loading={loading}
      className={className}
    />
  );
}

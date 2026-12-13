"use client";

import { useEffect } from "react";

export default function HashDetailsOpener() {
  useEffect(() => {
    const openHashTarget = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;

      const target = document.getElementById(id);
      if (target?.tagName === "DETAILS") {
        (target as HTMLDetailsElement).open = true;
      }
    };

    openHashTarget();
    window.addEventListener("hashchange", openHashTarget);
    return () => window.removeEventListener("hashchange", openHashTarget);
  }, []);

  return null;
}

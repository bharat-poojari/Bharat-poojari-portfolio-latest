
"use client";

import { useEffect, useRef } from "react";
import type { ReactNode, CSSProperties } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export default function Reveal({
  children,
  className = "",
  delay = 0,
  threshold = 0.12,
  rootMargin = "0px 0px -8% 0px",
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    // Respect the user's reduced-motion preference.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (prefersReducedMotion.matches) {
      element.classList.remove("reveal-wait", "reveal");
      return;
    }

    // Reveal immediately if IntersectionObserver is unsupported.
    if (!("IntersectionObserver" in window)) {
      element.classList.remove("reveal-wait", "reveal");
      return;
    }

    // Avoid hiding elements that are already inside the viewport.
    const rect = element.getBoundingClientRect();

    if (rect.top < window.innerHeight && rect.bottom > 0) {
      element.classList.remove("reveal-wait", "reveal");
      return;
    }

    element.classList.add("reveal-wait");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        element.classList.add("reveal");
        element.classList.remove("reveal-wait");

        if (once) {
          observer.unobserve(element);
        }
      },
      {
        threshold: Math.min(1, Math.max(0, threshold)),
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      element.classList.remove("reveal-wait");
    };
  }, [threshold, rootMargin, once]);

  const style: CSSProperties = {
    transitionDelay: `${Math.max(0, delay)}ms`,
  };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

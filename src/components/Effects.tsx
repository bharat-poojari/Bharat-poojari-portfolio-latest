"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { ArrowUp } from "lucide-react";

/** Site-wide behaviour: smooth scroll, reading progress, back-to-top, desktop cursor. */
export default function Effects() {
  const bar = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true });
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
      setShowTop(scrollY > 600);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [path]);

  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: PointerEvent) => {
      const el = ring.current;
      if (!el) return;
      el.style.opacity = "1";
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      el.dataset.active = String(Boolean((e.target as Element).closest?.("a,button,input,textarea,[role=tab]")));
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <div ref={bar} aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-blue to-violet" />
      <div ref={ring} aria-hidden="true" className="cursor-ring" />
      {showTop && (
        <button type="button" onClick={() => scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="btn fixed bottom-4 right-4 z-30 bg-surface">
          <ArrowUp size={18} />
        </button>
      )}
    </>
  );
}

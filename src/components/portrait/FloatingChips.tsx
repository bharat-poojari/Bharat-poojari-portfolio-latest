"use client";

import { useEffect, useRef } from "react";

export interface ChipSpec {
  label: string;
  /** Tailwind positioning classes, e.g. "left-[2%] top-[24%]". */
  className: string;
  /** Parallax strength multiplier (bigger = closer to the viewer). */
  depth?: number;
  /** Tailwind background class for the status dot, e.g. "bg-blue". */
  dot?: string;
}

/**
 * Decorative chips that drift gently and shift against the cursor, giving the
 * scene layered depth around the 3D model. One shared rAF loop, transforms
 * only (no layout), skipped entirely under reduced motion.
 */
export function FloatingChips({ chips, reducedMotion }: { chips: ChipSpec[]; reducedMotion: boolean }) {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (reducedMotion) return;
    const cursor = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      cursor.x = (e.clientX / window.innerWidth - 0.5) * 2;
      cursor.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = 1 - Math.exp(-dt * 3);
      eased.x += (cursor.x - eased.x) * k;
      eased.y += (cursor.y - eased.y) * k;
      const t = now / 1000;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const depth = chips[i]?.depth ?? 1;
        const px = -eased.x * 14 * depth;
        const py = -eased.y * 10 * depth;
        const fy = Math.sin(t * 0.8 + i * 1.9) * 5;
        const fx = Math.cos(t * 0.55 + i * 1.3) * 3;
        el.style.transform = `translate3d(${(px + fx).toFixed(2)}px, ${(py + fy).toFixed(2)}px, 0)`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [chips, reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden min-[420px]:block">
      {chips.map((chip, i) => (
        <div
          key={chip.label}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={`absolute will-change-transform ${chip.className}`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-[11px] font-medium text-text shadow-lg shadow-black/10 backdrop-blur-xl">
            <span className={`size-1.5 rounded-full ${chip.dot ?? "bg-blue"}`} />
            {chip.label}
          </span>
        </div>
      ))}
    </div>
  );
}

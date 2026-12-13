"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/** Live `prefers-reduced-motion: reduce`. SSR-safe (defaults to false). */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/** True when the primary input is a mouse/trackpad (not touch). */
export function useHasFinePointer(): boolean {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}

/** Whether the element is (nearly) on screen, so the render loop can pause off-screen. */
export function useInView(ref: RefObject<Element | null>, rootMargin = "100px"): boolean {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? true), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

/** WebGL availability, checked once on the client. `null` until known. */
export function useWebGLSupport(): boolean | null {
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);
  return supported;
}

/* ------------------------------------------------------------------ */
/* Pointer tracking                                                    */
/* ------------------------------------------------------------------ */

export interface PointerState {
  /** Last known client position. */
  x: number;
  y: number;
  /** Pointer is inside the browser window (and, for touch, pressed on the canvas). */
  inside: boolean;
  /** performance.now() of the last movement. */
  lastMove: number;
  /** Smoothed speed in px/s. */
  speed: number;
}

/**
 * Tracks the cursor across the *whole page* (not just the canvas) so the
 * character can look at whatever you're pointing at, like the headline
 * or the buttons. Mouse/pen always count; touch only counts while a finger
 * is pressed on the canvas so scrolling never makes the model jump.
 * Updates a mutable ref (no React re-renders at 60 Hz).
 */
export function usePointerTracker(getCanvas: () => HTMLElement | null): RefObject<PointerState> {
  const state = useRef<PointerState>({ x: 0, y: 0, inside: false, lastMove: 0, speed: 0 });
  const getter = useRef(getCanvas);
  getter.current = getCanvas;

  useEffect(() => {
    const s = state.current;
    let lastT = 0;
    let lastX = 0;
    let lastY = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        const el = getter.current();
        if (!el || !(e.target instanceof Node) || !el.contains(e.target)) return;
      }
      const now = performance.now();
      if (lastT > 0) {
        const dt = Math.max(1, now - lastT) / 1000;
        const inst = Math.hypot(e.clientX - lastX, e.clientY - lastY) / dt;
        s.speed = s.speed * 0.7 + Math.min(inst, 6000) * 0.3;
      }
      lastT = now;
      lastX = e.clientX;
      lastY = e.clientY;
      s.x = e.clientX;
      s.y = e.clientY;
      s.inside = true;
      s.lastMove = now;
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") onMove(e);
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerType === "touch") s.inside = false;
    };
    const onLeave = () => {
      s.inside = false;
      lastT = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return state;
}

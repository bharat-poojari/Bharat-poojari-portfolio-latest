"use client";
import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
export const useReducedMotion = () =>
  useSyncExternalStore(
    (cb) => { const m = matchMedia(query); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => matchMedia(query).matches,
    () => false,
  );

const noop = () => () => {};
export const useHasWebGL = () =>
  useSyncExternalStore(noop, () => (cached ??= detect()), () => false);
let cached: boolean | undefined;
function detect() {
  try { return Boolean(document.createElement("canvas").getContext("webgl2")); } catch { return false; }
}

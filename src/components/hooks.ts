
"use client";

import { useSyncExternalStore } from "react";

/* -----------------------------------------
   Reduced Motion
----------------------------------------- */

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const reducedMotionStore = {
  subscribe(callback: () => void) {
    if (typeof window === "undefined" || !window.matchMedia) {
      return () => {};
    }

    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);

    mediaQuery.addEventListener("change", callback);

    return () => {
      mediaQuery.removeEventListener("change", callback);
    };
  },

  getSnapshot() {
    if (typeof window === "undefined" || !window.matchMedia) {
      return false;
    }

    return window.matchMedia(REDUCED_MOTION_QUERY).matches;
  },
};

/**
 * Detects the user's reduced-motion preference.
 * Automatically updates when the system preference changes.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    reducedMotionStore.subscribe,
    reducedMotionStore.getSnapshot,
    () => false
  );
}

/* -----------------------------------------
   WebGL Detection
----------------------------------------- */

let webGLCache: boolean | undefined;

function detectWebGL(): boolean {
  if (typeof document === "undefined") {
    return false;
  }

  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2");

    if (!context || context.isContextLost()) {
      return false;
    }

    context.getExtension("WEBGL_lose_context")?.loseContext();

    return true;
  } catch {
    return false;
  }
}

function getWebGLSnapshot(): boolean {
  return (webGLCache ??= detectWebGL());
}

/**
 * Detects WebGL 2 support.
 * The result is cached to avoid repeated detection.
 */
export function useHasWebGL(): boolean {
  return useSyncExternalStore(
    () => () => {},
    getWebGLSnapshot,
    () => false
  );
}

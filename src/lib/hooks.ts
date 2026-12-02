"use client";

import { useSyncExternalStore } from "react";

function subscribeMedia(query: string) {
  return (cb: () => void) => {
    const mq = window.matchMedia(query);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  };
}

const reducedSub = subscribeMedia("(prefers-reduced-motion: reduce)");

/** `null` on the server / before hydration, then the real preference. */
export function usePrefersReducedMotion(): boolean | null {
  return useSyncExternalStore<boolean | null>(
    reducedSub,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => null,
  );
}

let webglCache: boolean | undefined;
function detectWebGL() {
  if (webglCache !== undefined) return webglCache;
  try {
    const c = document.createElement("canvas");
    // three r16x renders with WebGL2 only, so WebGL1-only devices get the still/2D fallbacks.
    webglCache = !!c.getContext("webgl2");
  } catch {
    webglCache = false;
  }
  return webglCache;
}
const noop = () => () => {};

/** `null` on the server, then whether WebGL2 is available. */
export function useWebGL(): boolean | null {
  return useSyncExternalStore<boolean | null>(noop, detectWebGL, () => null);
}

/** False during SSR and hydration, true afterwards. */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

const mobileSub = subscribeMedia("(max-width: 767px)");
export function useIsMobile() {
  return useSyncExternalStore(
    mobileSub,
    () => window.matchMedia("(max-width: 767px)").matches,
    () => false,
  );
}

/** Deterministic pseudo-random generator so layouts are stable between renders. */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

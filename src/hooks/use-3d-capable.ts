"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Detects whether the device can comfortably run real-time 3D.
 * Falls back to optimized image-based presentation when it can't:
 * - no WebGL support
 * - very low device memory (< 2GB)
 * - user prefers reduced motion
 */
export function use3DCapable(): boolean {
  const [capable, setCapable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    // deferred evaluation: setState inside a timer callback is compliant
    // with the react-hooks/set-state-in-effect rule
    const t = setTimeout(() => {
      if (cancelled) return;
      try {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setCapable(false);
        const canvas = document.createElement("canvas");
        const gl = (canvas.getContext("webgl2") || canvas.getContext("webgl")) as WebGLRenderingContext | null;
        if (!gl) return setCapable(false);
        const maxSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
        if (maxSize < 2048) return setCapable(false);
        const nav = navigator as Navigator & { deviceMemory?: number };
        if (typeof nav.deviceMemory === "number" && nav.deviceMemory < 2) return setCapable(false);
        setCapable(true);
      } catch {
        setCapable(false);
      }
    }, 60);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, []);

  return capable;
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

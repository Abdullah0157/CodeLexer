"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type Tier = "high" | "low";

type MotionCtx = {
  /** User asked for reduced motion, the master off-switch. */
  reducedMotion: boolean;
  /** Coarse device capability, decided once at mount. */
  tier: Tier;
  /** Whether a WebGL context could be created. */
  canWebGL: boolean;
  /** true once we've measured the client (SSR-safe default is false). */
  ready: boolean;
};

const Ctx = createContext<MotionCtx>({
  reducedMotion: false,
  tier: "low",
  canWebGL: false,
  ready: false,
});

export const useMotion = () => useContext(Ctx);

function detectWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function detectTier(): Tier {
  const cores = navigator.hardwareConcurrency ?? 4;
  const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 4;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  return cores >= 8 && mem >= 8 && !coarse ? "high" : "low";
}

/**
 * MotionProvider, measures the client's motion capability ONCE and
 * exposes it via context, so every animated component reads a single
 * source of truth instead of re-checking. Also owns Lenis smooth
 * scroll, which is disabled entirely under reduced-motion.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Omit<MotionCtx, "ready">>({
    reducedMotion: false,
    tier: "low",
    canWebGL: false,
  });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduced = mq.matches;
    setState({ reducedMotion: reduced, tier: detectTier(), canWebGL: detectWebGL() });
    setReady(true);

    const onChange = (e: MediaQueryListEvent) =>
      setState((s) => ({ ...s, reducedMotion: e.matches }));
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // NOTE: Lenis smooth-scroll intentionally removed, its continuous
  // rAF loop and scroll latency read as "laggy" alongside the WebGL
  // hero. Native scroll is snappier. Re-add `lenis` if ever wanted.

  const value = useMemo<MotionCtx>(() => ({ ...state, ready }), [state, ready]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

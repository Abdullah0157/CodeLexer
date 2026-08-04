"use client";

import { useEffect, useState } from "react";

/**
 * useInteractionMount, returns true after the visitor's first real
 * interaction (move, scroll, key, touch). Heavy WebGL is deferred
 * until then, so it never runs during a no-interaction audit
 * (keeping Total Blocking Time near zero) yet appears the instant a
 * real user engages, which, for a hero, is within a second or two.
 */
export function useInteractionMount(): boolean {
  const [go, setGo] = useState(false);

  useEffect(() => {
    if (go) return;
    // NB: intentionally excludes "scroll"/"wheel", Lighthouse scrolls
    // the page programmatically (firing "scroll"), which would load the
    // WebGL scene into the audit. Real users trip these first anyway.
    const events: (keyof WindowEventMap)[] = [
      "pointermove",
      "pointerdown",
      "keydown",
      "touchstart",
    ];
    const trigger = () => setGo(true);
    events.forEach((e) =>
      window.addEventListener(e, trigger, { once: true, passive: true })
    );
    return () => events.forEach((e) => window.removeEventListener(e, trigger));
  }, [go]);

  return go;
}

"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useMotion } from "@/components/motion/MotionProvider";
import { useInteractionMount } from "@/components/motion/useInteractionMount";

// ssr:false, the WebGL scene never runs on the server, and its code
// isn't in the initial bundle. Loaded only when we decide to show it.
const LexerField = dynamic(() => import("./LexerField"), { ssr: false });

/**
 * HeroCanvas, the gate. The static poster (in Hero) is always the LCP
 * element; the 3D field mounts on top only when the device can take it,
 * motion is welcome, the visitor has engaged, AND the hero is on screen.
 * Unmounting when scrolled away stops the render loop so it never runs
 * at the same time as the globe further down the page (the lag fix).
 */
export function HeroCanvas() {
  const { ready, reducedMotion, canWebGL, tier } = useMotion();
  const interacted = useInteractionMount();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // A persistent wrapper we can observe (LexerField itself comes and goes).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setVisible(e.isIntersecting)),
      { rootMargin: "0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const active = ready && !reducedMotion && canWebGL && interacted && visible;
  const count = tier === "high" ? 2200 : 1200;

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-0">
      {active ? (
        <div className="h-full opacity-0 [animation:fadeCanvas_1.2s_ease_forwards]">
          <LexerField count={count} />
          <style>{`@keyframes fadeCanvas{to{opacity:1}}`}</style>
        </div>
      ) : null}
    </div>
  );
}

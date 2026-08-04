"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useMotion } from "@/components/motion/MotionProvider";
import { EarthGlobe } from "@/components/ui/EarthGlobe";

const InteractiveGlobe = dynamic(() => import("./InteractiveGlobe"), { ssr: false });

/**
 * GlobeStage, mounts the interactive WebGL globe ONLY while its
 * section is on (or near) screen, and swaps back to the lightweight
 * CSS globe when scrolled away. This guarantees the globe's render
 * loop never runs at the same time as the hero field, the fix for
 * the earlier lag. Reduced-motion / no-WebGL always get the CSS globe.
 */
export function GlobeStage() {
  const { ready, reducedMotion, canWebGL } = useMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setNear(e.isIntersecting)),
      { rootMargin: "150px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const showInteractive = ready && canWebGL && !reducedMotion && near;

  return (
    <div ref={ref}>
      {showInteractive ? <InteractiveGlobe /> : <EarthGlobe />}
    </div>
  );
}

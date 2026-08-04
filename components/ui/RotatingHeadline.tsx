"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

// Three headlines that cycle, one at a time.
const LINES = [
  { text: "We engineer software for the companies ", accent: "building tomorrow." },
  { text: "We solve the problems other teams ", accent: "call impossible." },
  { text: "We ship products, platforms and AI systems ", accent: "that last." },
];

/**
 * RotatingHeadline, the hero H1, cycling through three sentences.
 * All three are stacked in one grid cell so the box height is stable
 * (no layout shift); only the active line is visible and it cross-
 * fades. Static (first line) under reduced motion.
 */
export function RotatingHeadline({ className }: { className?: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Hold the first line long enough that it's the settled LCP element,
    // then cycle. (A later, larger line fading in early would otherwise
    // be counted as a new largest-contentful-paint.)
    let id = 0;
    const start = window.setTimeout(() => {
      setI((v) => (v + 1) % LINES.length);
      id = window.setInterval(() => setI((v) => (v + 1) % LINES.length), 4200);
    }, 5200);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, []);

  return (
    <h1 className={cn("grid max-w-[22ch] text-[length:var(--step-3)] font-semibold", className)}>
      {LINES.map((l, idx) => (
        <span
          key={idx}
          aria-hidden={idx !== i}
          className="col-start-1 row-start-1 transition-all duration-[700ms] ease-[var(--ease-expo)]"
          style={{ opacity: idx === i ? 1 : 0, transform: idx === i ? "none" : "translateY(10px)" }}
        >
          {l.text}
          <span className="grad-ink">{l.accent}</span>
        </span>
      ))}
    </h1>
  );
}

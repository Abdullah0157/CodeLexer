"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/layout/Logo";

/**
 * Loader, first-visit splash showing the CodeLexer logo, then it
 * dissolves into the page. Once per session; instant-off under reduced
 * motion. SSR-visible so it covers the very first paint. Timing stays
 * well inside LCP's green zone.
 */
export function Loader() {
  const [state, setState] = useState<"show" | "leaving" | "gone">("show");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("cl-loaded") === "1";
    } catch {
      /* storage unavailable */
    }

    if (reduced || seen) {
      setState("gone");
      return;
    }

    try {
      sessionStorage.setItem("cl-loaded", "1");
    } catch {
      /* ignore */
    }

    const t1 = window.setTimeout(() => setState("leaving"), 1050);
    const t2 = window.setTimeout(() => setState("gone"), 1500);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (state === "gone") return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[999] grid place-items-center bg-bg transition-opacity duration-[450ms] ease-[var(--ease-expo)]"
      style={{ opacity: state === "leaving" ? 0 : 1, pointerEvents: state === "leaving" ? "none" : "auto" }}
    >
      <Logo priority className="cl-logo-in h-[clamp(150px,36vw,260px)]" />
    </div>
  );
}

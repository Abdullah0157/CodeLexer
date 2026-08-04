"use client";

import { useEffect, useState } from "react";

type Mode = "dark" | "light";

/**
 * ThemeToggle, flips data-theme on <html>, overriding the OS
 * preference in both directions (per the token contract). Persists
 * the choice; the inline script in layout applies it before paint
 * to avoid a flash.
 */
export function ThemeToggle() {
  const [mode, setMode] = useState<Mode | null>(null);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme") as Mode | null;
    if (current) {
      setMode(current);
    } else {
      setMode(
        window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"
      );
    }
  }, []);

  function toggle() {
    const next: Mode = mode === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("cl-theme", next);
    } catch {
      /* storage may be unavailable; theme still applies for the session */
    }
    setMode(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} theme`}
      className="font-mono text-[0.72rem] text-ink-2 bg-inset border border-line rounded-[10px] px-2.5 py-1.5 hover:text-ink hover:border-line-2 transition-colors"
    >
      ◐ {mode ?? "theme"}
    </button>
  );
}

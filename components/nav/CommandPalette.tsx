"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { searchDocs, searchIndex, type SearchDoc } from "@/lib/searchIndex";

const DEFAULTS: SearchDoc[] = searchIndex.filter((d) => d.type === "Page").slice(0, 6);

/**
 * CommandPalette, ⌘K / Ctrl-K opens a keyboard-first launcher over
 * the whole content index (shared with /search). Full dialog a11y:
 * focus moves in, Esc closes, arrows navigate, Enter routes. Also
 * opens on a global "open-command" event (dispatched by the nav).
 */
export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const results = useMemo(
    () => (query.trim() ? searchDocs(query, 8) : DEFAULTS),
    [query]
  );

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
    triggerRef.current?.focus?.();
  }, []);

  // Global open triggers: ⌘K / Ctrl-K and a custom event.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        triggerRef.current = document.activeElement as HTMLElement;
        setOpen((v) => !v);
      }
    };
    const onOpen = () => {
      triggerRef.current = document.activeElement as HTMLElement;
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command", onOpen as EventListener);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command", onOpen as EventListener);
    };
  }, []);

  // While open: focus input, lock scroll.
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  if (!open) return null;

  const go = (doc?: SearchDoc) => {
    if (!doc) return;
    close();
    router.push(doc.href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(i + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); go(results[active]); }
  };

  return (
    <div
      className="fixed inset-0 z-[var(--z-modal,80)] flex items-start justify-center px-4 pt-[14vh]"
      onClick={close}
    >
      <div className="absolute inset-0 bg-bg/70 backdrop-blur-[6px]" aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
        className="relative w-full max-w-[560px] overflow-hidden rounded-[var(--r-xl)] border border-line-2 bg-surface shadow-[0_40px_120px_-40px_rgba(0,0,0,0.6)]"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <span aria-hidden className="font-mono text-ink-3">❯</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, work, insights…"
            aria-label="Search"
            className="w-full bg-transparent py-4 text-[1rem] text-ink placeholder:text-ink-3 focus:outline-none"
          />
          <kbd className="hidden font-mono text-[0.66rem] text-ink-3 sm:block">esc</kbd>
        </div>

        <ul className="max-h-[52vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <li className="px-3 py-6 text-center text-[0.9rem] text-ink-3">No matches.</li>
          ) : (
            results.map((r, i) => (
              <li key={`${r.type}-${r.href}-${r.title}`}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r)}
                  className={`flex w-full items-center justify-between gap-3 rounded-[var(--r-sm)] px-3 py-2.5 text-left transition-colors ${
                    i === active ? "bg-inset" : ""
                  }`}
                >
                  <span className="truncate text-[0.94rem]">{r.title}</span>
                  <span className="flex-none font-mono text-[0.64rem] uppercase tracking-[0.08em] text-ink-3">{r.type}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

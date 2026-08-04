"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { searchDocs } from "@/lib/searchIndex";

/** SearchClient, instant substring search over the content index. */
export function SearchClient({ initialQuery = "" }: { initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery);
  const results = useMemo(() => searchDocs(q, 30), [q]);

  return (
    <div>
      <label htmlFor="site-search" className="sr-only">Search the site</label>
      <input
        id="site-search"
        type="search"
        autoFocus
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search services, work, insights…"
        className="w-full rounded-[var(--r-sm)] border border-line-2 bg-inset px-4 py-4 text-[length:var(--step-1)] text-ink placeholder:text-ink-3 focus:border-accent focus:shadow-[0_0_0_3px_var(--glow)] focus:outline-none"
      />

      <div className="mt-6" aria-live="polite">
        {q.trim() === "" ? (
          <p className="font-mono text-[0.82rem] text-ink-3">Type to search across the site.</p>
        ) : results.length === 0 ? (
          <p className="text-ink-2">
            No matches for <span className="font-mono text-ink">“{q}”</span>. Try a service, industry or technology.
          </p>
        ) : (
          <ul className="divide-y divide-line overflow-hidden rounded-[var(--r-lg)] border border-line bg-surface">
            {results.map((r) => (
              <li key={`${r.type}-${r.href}-${r.title}`}>
                <Link href={r.href} className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-inset">
                  <span className="font-medium">{r.title}</span>
                  <span className="flex-none font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-3">{r.type}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

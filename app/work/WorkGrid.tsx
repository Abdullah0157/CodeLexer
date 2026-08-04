"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Chip } from "@/components/ui/Chip";
import type { CaseStudy } from "@/lib/types";

/**
 * WorkGrid, client filter over the case-study set. Filtering by
 * industry keeps state in the URL-free component; the full set is
 * server-rendered first, so no-JS visitors still see every case.
 */
export function WorkGrid({ items }: { items: CaseStudy[] }) {
  const industries = useMemo(
    () => ["All", ...Array.from(new Set(items.map((c) => c.industry)))],
    [items]
  );
  const [active, setActive] = useState("All");
  const shown = active === "All" ? items : items.filter((c) => c.industry === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter work by industry">
        {industries.map((ind) => (
          <button
            key={ind}
            type="button"
            aria-pressed={active === ind}
            onClick={() => setActive(ind)}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-[0.78rem] transition-colors",
              active === ind
                ? "border-accent bg-accent-2 text-white"
                : "border-line bg-surface text-ink-2 hover:border-line-2 hover:text-ink"
            )}
          >
            {ind}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-3.5 lg:grid-cols-3">
        {shown.map((c) => (
          <Link
            key={c.slug}
            href={`/work/${c.slug}`}
            className="group flex h-full flex-col rounded-[var(--r-lg)] border border-line bg-surface p-[22px] transition-[transform,border-color] duration-300 hover:-translate-y-[3px] hover:border-line-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[0.72rem] text-ink-3">{c.industry}</span>
              {c.sample ? (
                <span className="rounded-[5px] border border-line-2 px-[7px] py-[2px] font-mono text-[0.6rem] uppercase tracking-[0.08em] text-ink-3">
                  Sample
                </span>
              ) : null}
            </div>
            <h2 className="mt-3 text-[length:var(--step-1)] font-semibold">{c.outcome}</h2>
            <p className="mt-2 flex-1 text-[0.88rem] text-ink-2">{c.challenge}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {c.stack.slice(0, 3).map((t) => (
                <Chip key={t} token="fn">{t}</Chip>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

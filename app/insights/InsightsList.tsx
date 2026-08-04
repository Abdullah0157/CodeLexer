"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Chip } from "@/components/ui/Chip";
import type { Post } from "@/lib/types";

/** InsightsList, client tag filter over posts. Full list is server-
 *  rendered first, so no-JS visitors still see everything. */
export function InsightsList({ posts }: { posts: Post[] }) {
  const tags = useMemo(
    () => ["All", ...Array.from(new Set(posts.flatMap((p) => p.tags)))],
    [posts]
  );
  const [active, setActive] = useState("All");
  const shown = active === "All" ? posts : posts.filter((p) => p.tags.includes(active));

  return (
    <div>
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter posts by tag">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={active === t}
            onClick={() => setActive(t)}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-[0.78rem] transition-colors",
              active === t
                ? "border-accent bg-accent-2 text-white"
                : "border-line bg-surface text-ink-2 hover:border-line-2 hover:text-ink"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-3.5 md:grid-cols-2">
        {shown.map((p) => (
          <Link
            key={p.slug}
            href={`/insights/${p.slug}`}
            className="group flex h-full flex-col rounded-[var(--r-lg)] border border-line bg-surface p-[22px] transition-[transform,border-color] duration-300 hover:-translate-y-[3px] hover:border-line-2"
          >
            <div className="flex items-center gap-2">
              {p.tags.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
              <span className="ml-auto font-mono text-[0.68rem] text-ink-3">{p.readingTime}</span>
            </div>
            <h2 className="mt-4 text-[length:var(--step-1)] font-semibold">{p.title}</h2>
            <p className="mt-2 flex-1 text-[0.9rem] text-ink-2">{p.excerpt}</p>
            <span className="mt-4 font-mono text-[0.7rem] text-ink-3">
              {new Date(p.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

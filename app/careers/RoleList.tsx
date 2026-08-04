"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import type { Role } from "@/lib/types";

/** RoleList, client filter over open roles by team. */
export function RoleList({ roles }: { roles: Role[] }) {
  const teams = useMemo(
    () => ["All", ...Array.from(new Set(roles.map((r) => r.team)))],
    [roles]
  );
  const [active, setActive] = useState("All");
  const shown = active === "All" ? roles : roles.filter((r) => r.team === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter roles by team">
        {teams.map((t) => (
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

      <ul className="mt-8 divide-y divide-line overflow-hidden rounded-[var(--r-lg)] border border-line bg-surface">
        {shown.map((r) => (
          <li key={r.slug}>
            <Link
              href={`/careers/${r.slug}`}
              className="group flex flex-wrap items-center justify-between gap-3 px-5 py-5 transition-colors hover:bg-inset"
            >
              <div>
                <h3 className="text-[length:var(--step-1)] font-semibold">{r.title}</h3>
                <p className="mt-1 font-mono text-[0.74rem] text-ink-3">
                  {r.team} · {r.location} · {r.type}
                </p>
              </div>
              <span className="font-mono text-[0.82rem] text-accent transition-transform duration-200 group-hover:translate-x-1">
                View role →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

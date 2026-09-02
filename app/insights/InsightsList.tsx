"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight, LayoutGrid, Network, Cloud, BrainCircuit, Code2, ShieldCheck,
  Globe, Gauge, Infinity as InfinityIcon, Workflow, Smartphone, Database, LineChart,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { Post } from "@/lib/types";

// Icon per tag for the filter chips.
const TAG_ICON: Record<string, LucideIcon> = {
  All: LayoutGrid, Architecture: Network, Cloud: Cloud, AI: BrainCircuit, Engineering: Code2,
  Security: ShieldCheck, Web: Globe, Performance: Gauge, DevOps: InfinityIcon, Process: Workflow,
  Mobile: Smartphone, Data: Database, Analytics: LineChart,
};

// Category accent per primary tag, keeps the grid colourful yet on-brand.
const TAG_COLOR: Record<string, string> = {
  AI: "#8B7CFF", Engineering: "#6E56F0", Architecture: "#7EA8FF", Process: "#B9ABFF",
  Security: "#E07CC8", Web: "#5AB0F0", Performance: "#F0A85A", Cloud: "#7EE0B8",
  DevOps: "#7EE0B8", Mobile: "#9B8CFF", Data: "#5AB0F0", Analytics: "#7EA8FF", Design: "#F06A9A",
};
const colorFor = (t?: string) => (t && TAG_COLOR[t]) || "#8B7CFF";

function initials(name: string) {
  return name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}
const fmt = (d: string) => new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

function Meta({ post }: { post: Post }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid h-8 w-8 flex-none place-items-center rounded-full font-display text-[0.72rem] font-semibold text-white"
        style={{ background: `linear-gradient(140deg, ${colorFor(post.tags[0])}, color-mix(in srgb, ${colorFor(post.tags[0])} 55%, #000))` }}>
        {initials(post.author)}
      </span>
      <div className="min-w-0 leading-tight">
        <span className="block truncate text-[0.76rem] font-medium text-ink-2">{post.author}</span>
        <span className="block font-mono text-[0.66rem] text-ink-3">{fmt(post.date)} · {post.readingTime}</span>
      </div>
    </div>
  );
}

function TagPills({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {tags.map((t) => {
        const Icon = TAG_ICON[t] ?? LayoutGrid;
        return (
          <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-inset px-2.5 py-1 font-mono text-[0.66rem] text-ink-2">
            <Icon size={11} style={{ color: colorFor(t) }} aria-hidden />
            {t}
          </span>
        );
      })}
    </div>
  );
}

/** InsightsList, premium: featured lead + colourful card grid, client tag filter. */
export function InsightsList({ posts }: { posts: Post[] }) {
  const tags = useMemo(() => ["All", ...Array.from(new Set(posts.flatMap((p) => p.tags)))], [posts]);
  const [active, setActive] = useState("All");
  const shown = active === "All" ? posts : posts.filter((p) => p.tags.includes(active));
  const [lead, ...rest] = shown;

  return (
    <div className="mt-2">
      {/* filter */}
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter posts by tag">
        {tags.map((t) => {
          const Icon = TAG_ICON[t] ?? LayoutGrid;
          return (
            <button key={t} type="button" aria-pressed={active === t} onClick={() => setActive(t)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[0.78rem] transition-colors",
                active === t ? "border-accent bg-accent-2 text-white" : "border-line bg-surface text-ink-2 hover:border-line-2 hover:text-ink"
              )}>
              <Icon size={14} style={{ color: active === t ? "#fff" : colorFor(t === "All" ? undefined : t) }} aria-hidden />
              {t}
            </button>
          );
        })}
      </div>

      {/* featured lead */}
      {lead ? (
        <Link href={`/insights/${lead.slug}`}
          className="group relative mt-8 grid overflow-hidden rounded-[var(--r-xl)] border border-line bg-surface transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_45%,transparent)] hover:shadow-[0_30px_80px_-40px_var(--accent)] lg:grid-cols-[1.25fr_1fr]">
          {/* visual panel */}
          <div className="relative min-h-[220px] overflow-hidden p-8"
            style={{ background: `radial-gradient(120% 120% at 20% 0%, color-mix(in srgb, ${colorFor(lead.tags[0])} 26%, transparent), transparent 60%)` }}>
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent">Featured</span>
            <h2 className="mt-3 max-w-[20ch] font-display text-[length:var(--step-3)] font-semibold leading-[1.08] text-ink">{lead.title}</h2>
            <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-40 blur-[60px]"
              style={{ background: colorFor(lead.tags[0]) }} />
          </div>
          {/* meta panel */}
          <div className="flex flex-col justify-between gap-6 border-t border-line p-8 lg:border-l lg:border-t-0">
            <div>
              <TagPills tags={lead.tags} />
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-2">{lead.excerpt}</p>
            </div>
            <div className="flex items-center justify-between">
              <Meta post={lead} />
              <span className="grid h-10 w-10 place-items-center rounded-full border border-line-2 text-ink-2 transition-colors group-hover:border-accent group-hover:text-accent">
                <ArrowUpRight size={17} />
              </span>
            </div>
          </div>
        </Link>
      ) : null}

      {/* grid */}
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <Link key={p.slug} href={`/insights/${p.slug}`}
            className="group relative flex h-full flex-col overflow-hidden rounded-[var(--r-lg)] border border-line bg-surface p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_45%,transparent)]">
            {/* top accent bar in the category colour */}
            <span aria-hidden className="absolute inset-x-0 top-0 h-[3px]" style={{ background: `linear-gradient(90deg, ${colorFor(p.tags[0])}, transparent)` }} />
            <TagPills tags={p.tags} />
            <h3 className="mt-4 font-display text-[length:var(--step-1)] font-semibold leading-snug text-ink">{p.title}</h3>
            <p className="mt-2 flex-1 text-[0.88rem] leading-relaxed text-ink-2">{p.excerpt}</p>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <Meta post={p} />
              <ArrowUpRight size={16} className="text-ink-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </div>
          </Link>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="mt-10 text-center font-mono text-[0.82rem] text-ink-3">No posts under this tag yet.</p>
      ) : null}
    </div>
  );
}

"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import { motion } from "framer-motion";
import { Code2, Boxes, Database, Cloud, type LucideIcon } from "lucide-react";
import { techIconMap, techColors, techGroups } from "@/lib/techIcons";

const groupIcons: Record<string, LucideIcon> = {
  Languages: Code2,
  Frameworks: Boxes,
  "Data & AI": Database,
  "Cloud & Infra": Cloud,
};

// Cards are always dark (per the reference) so the brand colours pop.
const darkScope = {
  "--ink": "#EEF1F6", "--ink-2": "#A7B0BF", "--ink-3": "#838C9C",
  "--line": "rgba(255,255,255,.08)", "--line-2": "rgba(255,255,255,.14)",
  "--accent": "#8B7CFF", "--accent-2": "#6E56F0",
} as CSSProperties;

function Card({ group, items, i }: { group: string; items: string[]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const CatIcon = groupIcons[group] ?? Code2;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", `${(px - 0.5) * 7}deg`);
      el.style.setProperty("--rx", `${(0.5 - py) * 7}deg`);
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    });
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="tech-card group relative h-full overflow-hidden rounded-[20px] p-6"
    >
      <span aria-hidden className="tech-spot pointer-events-none absolute inset-0 rounded-[20px]" />
      <div className="relative z-[1]">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 flex-none place-items-center rounded-[12px] text-white"
            style={{ background: "linear-gradient(140deg, color-mix(in srgb, var(--accent) 60%, transparent), color-mix(in srgb, var(--accent-2) 55%, transparent))", boxShadow: "0 0 18px -4px var(--accent)" }}>
            <CatIcon size={19} strokeWidth={1.8} aria-hidden />
          </span>
          <h3 className="font-mono text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-ink-2">{group}</h3>
        </div>

        <ul className="mt-5 flex flex-col gap-2.5">
          {items.map((name) => {
            const Icon = techIconMap[name] ?? Code2;
            const color = techColors[name] ?? "#8B7CFF";
            return (
              <li key={name} className="flex items-center gap-3 text-[0.98rem] text-ink">
                <span className="grid h-7 w-7 flex-none place-items-center rounded-[7px]"
                  style={{ background: `color-mix(in srgb, ${color} 16%, transparent)`, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${color} 26%, transparent)` }}>
                  <Icon size={16} style={{ color }} aria-hidden />
                </span>
                {name}
              </li>
            );
          })}
        </ul>
      </div>
    </motion.div>
  );
}

export function TechGrid() {
  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" style={darkScope}>
      {techGroups.map((g, i) => (
        <Card key={g.group} group={g.group} items={g.items} i={i} />
      ))}
    </div>
  );
}

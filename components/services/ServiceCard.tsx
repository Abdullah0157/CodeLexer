"use client";

import Link from "next/link";
import { useRef, type CSSProperties, type PointerEvent } from "react";
import {
  Braces, Globe, Smartphone, BrainCircuit, Cloud, ShieldCheck,
  Paintbrush, Database, Compass, Cpu, Check, ArrowRight, type LucideIcon,
} from "lucide-react";
import type { Service } from "@/lib/types";
import { useMotion } from "@/components/motion/MotionProvider";
import { illustrations } from "./illustrations";

// Small line icon per service, matched to the reference deck.
const serviceIcons: Record<string, LucideIcon> = {
  "software-engineering": Braces,
  "web-development": Globe,
  "mobile-development": Smartphone,
  "artificial-intelligence": BrainCircuit,
  "cloud-devops": Cloud,
  cybersecurity: ShieldCheck,
  "ui-ux-design": Paintbrush,
  "data-engineering": Database,
  consulting: Compass,
  "managed-it": Cpu,
};

const PARTICLES = [
  { top: "16%", left: "30%", d: "0s" },
  { top: "34%", left: "74%", d: ".5s" },
  { top: "64%", left: "40%", d: ".9s" },
  { top: "48%", left: "82%", d: ".2s" },
  { top: "76%", left: "60%", d: ".7s" },
];

// The card is always dark (per spec). Pin the neutral palette to dark
// values so text stays readable even when the SITE is in light mode.
const darkBase = {
  "--bg-1": "#0C0E13",
  "--bg-2": "#12151B",
  "--bg-3": "#171B23",
  "--ink": "#EEF1F6",
  "--ink-2": "#A7B0BF",
  "--ink-3": "#838C9C",
  "--line": "rgba(255,255,255,.08)",
  "--line-2": "rgba(255,255,255,.14)",
  "--tok-str": "#7EE0B8",
  "--tok-kw": "#E07CC8",
} as CSSProperties;

// A distinct accent colour per service, a vibrant, premium spectrum
// so the grid reads as colourful rather than one flat violet.
// All cards use the CodeLexer purple (subtle shade variety within the
// violet family) so the hover glow, spotlight and border read purple.
const serviceColors: Record<string, string> = {
  "software-engineering": "#8B7CFF",
  "web-development": "#8B7CFF",
  "mobile-development": "#9B8CFF",
  "artificial-intelligence": "#7C6FF0",
  "cloud-devops": "#8B7CFF",
  cybersecurity: "#9B8CFF",
  "ui-ux-design": "#8B7CFF",
  "data-engineering": "#7C6FF0",
  consulting: "#9B8CFF",
  "managed-it": "#8B7CFF",
};

/**
 * ServiceCard, reference layout: number + small icon + title +
 * description + checkmark list + tech chips + "Learn more", with the
 * illustration on the right. Cursor drives 3D tilt, spotlight and
 * illustration parallax; the rest is CSS, easing back on leave.
 */
export function ServiceCard({ service, image }: { service: Service; image?: string }) {
  const ref = useRef<HTMLElement>(null);
  const raf = useRef(0);
  const { reducedMotion } = useMotion();
  const Illus = illustrations[service.slug];
  const Icon = serviceIcons[service.slug] ?? Braces;
  const color = serviceColors[service.slug] ?? "#8B7CFF";
  const cardStyle = {
    ...darkBase,
    "--accent": color,
    "--accent-2": color,
    "--glow": `color-mix(in srgb, ${color} 22%, transparent)`,
    borderColor: `color-mix(in srgb, ${color} 20%, var(--line-2))`,
  } as CSSProperties;

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
      el.style.setProperty("--rx", `${(0.5 - py) * 6}deg`);
      el.style.setProperty("--ry", `${(px - 0.5) * 7}deg`);
      el.style.setProperty("--px", `${(px - 0.5) * 2}`);
      el.style.setProperty("--py", `${(py - 0.5) * 2}`);
    });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
  };

  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="svc group relative flex h-full flex-col overflow-hidden rounded-[24px] border bg-[#0A0A12]"
      style={cardStyle}
    >
      <div className="svc-bg" aria-hidden />
      <div className="svc-spot" aria-hidden />
      <div className="svc-glow" aria-hidden />

      {/* Illustration, right ~46% of the card, with rotating rings.
          Swap the <Illus/> for a real render at /public/services/<slug>.png. */}
      <div className="svc-illus pointer-events-none absolute right-0 top-0 h-[260px] w-[46%]"
        style={{ maskImage: "linear-gradient(255deg, #000 58%, transparent)", WebkitMaskImage: "linear-gradient(255deg, #000 58%, transparent)" }}>
        <span className="svc-ring" style={{ inset: "16%" }} aria-hidden />
        <span className="svc-ring r2" style={{ inset: "30%" }} aria-hidden />
        <div className="svc-illus-inner absolute inset-6 opacity-90">
          {image ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={image} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain object-right-top" />
          ) : Illus ? (
            <Illus />
          ) : null}
        </div>
        {PARTICLES.map((p, i) => (
          <span key={i} className="svc-particle" style={{ top: p.top, left: p.left, animationDelay: p.d }} aria-hidden />
        ))}
      </div>

      {/* Content */}
      <div className="svc-content relative flex flex-1 flex-col p-8">
        <span className="font-mono text-[0.78rem] text-accent">{service.index}</span>

        <span className="mt-4 grid h-11 w-11 place-items-center rounded-[var(--r-sm)] border border-line-2 bg-inset text-accent">
          <Icon size={22} strokeWidth={1.6} aria-hidden />
        </span>

        <h3 className="mt-4 line-clamp-1 max-w-[14ch] text-[length:var(--step-1)] font-semibold">{service.name}</h3>
        <p className="mt-2.5 line-clamp-3 min-h-[4rem] max-w-[42ch] text-[0.88rem] leading-[1.55] text-ink-2">{service.problem}</p>

        {/* Checkmark list (sub-services), capped for uniform height */}
        <ul className="mt-5 flex flex-col gap-2">
          {service.subServices.slice(0, 4).map((sub) => (
            <li key={sub.name} className="flex items-center gap-2.5 text-[0.86rem] text-ink-2">
              <span className="grid h-4 w-4 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_22%,transparent)] text-accent">
                <Check size={11} strokeWidth={3} aria-hidden />
              </span>
              {sub.name}
            </li>
          ))}
        </ul>

        {/* Tech chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          {service.stack.slice(0, 4).map((t) => (
            <span key={t}
              className="svc-chip inline-block whitespace-nowrap rounded-full border border-line bg-inset px-2.5 py-[5px] font-mono text-[0.7rem] text-ink-2">
              {t}
            </span>
          ))}
        </div>

        {/* Learn more, pinned to the bottom so all cards align */}
        <span className="svc-btn mt-auto inline-flex w-fit items-center gap-2 rounded-[var(--r-sm)] border border-line-2 px-4 py-2 font-mono text-[0.78rem] text-ink-2 transition-colors" style={{ marginTop: "auto" }}>
          Learn more <ArrowRight className="svc-arrow" size={15} aria-hidden />
        </span>
      </div>

      {/* Whole-card link */}
      <Link href={`/services/${service.slug}`} className="absolute inset-0 z-10 rounded-[inherit]"
        aria-label={`${service.name}, learn more`} />
    </article>
  );
}

"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { IndustryArt, IndustryArtDefs } from "@/components/industries/IndustryArt";
import { industryTiles, type IndustryTile } from "@/content/industriesGrid";

// The section is a fixed-dark premium surface (matches the reference),
// so pin the palette to dark regardless of the site theme.
export const industryDarkScope = {
  "--bg": "#08090C", "--bg-1": "#0C0E13", "--bg-2": "#12151B", "--bg-3": "#171B23",
  "--ink": "#EEF1F6", "--ink-2": "#A7B0BF", "--ink-3": "#838C9C",
  "--line": "rgba(255,255,255,.08)", "--line-2": "rgba(255,255,255,.14)",
  "--accent": "#8B7CFF", "--accent-2": "#6E56F0",
  color: "#EEF1F6",
} as CSSProperties;

export function IndustryTileCard({ t, i }: { t: IndustryTile; i: number }) {
  const ref = useRef<HTMLElement>(null);
  const raf = useRef(0);
  const router = useRouter();
  const [zooming, setZooming] = useState(false);

  const go = () => {
    if (zooming) return;
    setZooming(true);
    router.prefetch?.(`/industries/${t.slug}`);
    setTimeout(() => router.push(`/industries/${t.slug}`), 330);
  };

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", `${(px - 0.5) * 6}deg`);
      el.style.setProperty("--rx", `${(0.5 - py) * 6}deg`);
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
    <motion.article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={go}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }}
      role="link"
      tabIndex={0}
      aria-label={`${t.name}, view details`}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`ind-card group relative min-h-[300px] overflow-hidden rounded-[22px] border p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${zooming ? "is-zooming" : ""}`}
      style={{
        borderColor: "color-mix(in srgb, var(--accent) 18%, var(--line-2))",
        background: "linear-gradient(160deg, rgba(255,255,255,0.055), rgba(255,255,255,0.015))",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
      }}
    >
      {/* base dark fill so glass reads over the particle field */}
      <span aria-hidden className="absolute inset-0 -z-10 rounded-[22px]" style={{ background: "#0A0B12", opacity: 0.86 }} />

      {/* crisp vector illustration, right side */}
      <div aria-hidden className="ind-illus pointer-events-none absolute right-1 top-0 flex h-full w-[46%] items-center justify-center">
        <IndustryArt slug={t.slug} size={104} className="h-[80%] w-full" />
      </div>

      {/* cursor spotlight */}
      <span aria-hidden className="ind-spot pointer-events-none absolute inset-0 rounded-[22px]" />

      {/* content */}
      <div className="relative z-[2] flex h-full flex-col">
        <div className="flex items-start justify-between">
          <span className="font-mono text-[1.05rem] font-semibold text-accent">{t.n}</span>
          <span className="ind-arrow grid h-9 w-9 place-items-center rounded-full border border-line-2 text-ink-2">
            <ArrowRight size={16} />
          </span>
        </div>

        <h3 className="mt-4 max-w-[56%] font-display text-[length:var(--step-2)] font-semibold leading-tight text-ink">
          {t.name}
        </h3>
        <p className="mt-2 max-w-[54%] text-[0.9rem] leading-snug text-ink-2">{t.subtitle}</p>

        <p className="mt-5 max-w-[56%] font-mono text-[0.72rem] uppercase leading-relaxed tracking-[0.06em] text-accent">
          {t.tagline}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {t.chips.map((c) => (
            <span key={c} className="rounded-full border border-line-2 bg-[color-mix(in_srgb,white_5%,transparent)] px-3 py-1 font-mono text-[0.68rem] text-ink-2">
              {c}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

/** IndustryGrid, 12 glass tiles, dark premium, violet neon (matches the deck). */
export function IndustryGrid() {
  return (
    <section className="relative overflow-hidden py-[clamp(48px,8vh,96px)]" style={industryDarkScope}>
      <IndustryArtDefs />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(90vw 70vh at 50% 0%, #121327, #08090C 70%)" }} />
      <Container>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industryTiles.map((t, i) => (
            <IndustryTileCard key={t.slug} t={t} i={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}

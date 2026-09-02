"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ScanLine, Users, Eye, Target, ShieldCheck, Activity,
  ArrowRight, ShieldCheck as ShieldIcon, MapPin, type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";

const darkScope = {
  "--ink": "#EEF1F6", "--ink-2": "#A7B0BF", "--ink-3": "#838C9C",
  "--line": "rgba(255,255,255,.08)", "--line-2": "rgba(255,255,255,.14)",
  "--accent": "#8B7CFF", "--accent-2": "#6E56F0", "--tok-str": "#7EE0B8", "--tok-kw": "#E07CC8",
  color: "#EEF1F6",
} as CSSProperties;

/* Count-up on view (takes a full minute to reach the number) */
function CountUp({ value, duration = 60 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [disp, setDisp] = useState(value);
  const done = useRef(false);
  const m = value.match(/^(\D*)(\d[\d.,]*)(.*)$/);
  useEffect(() => {
    if (!m) { setDisp(value); return; }
    setDisp(`${m[1]}0${m[3]}`);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting || done.current) return;
        done.current = true;
        const [, prefix, numStr, suffix] = m;
        const target = parseFloat(numStr.replace(/,/g, ""));
        const decimals = numStr.split(".")[1]?.length ?? 0;
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - t0) / (duration * 1000), 1);
          const cur = target * p;
          const shown = decimals === 0 ? Math.round(cur).toLocaleString("en-US") : cur.toFixed(decimals);
          setDisp(`${prefix}${shown}${suffix}`);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span ref={ref}>{disp}</span>;
}

const PARTICLES = [
  { x: "12%", y: "22%", s: 4, o: 0.5, d: 0 }, { x: "26%", y: "72%", s: 3, o: 0.4, d: 1.2 },
  { x: "44%", y: "16%", s: 5, o: 0.35, d: 0.6 }, { x: "62%", y: "62%", s: 3, o: 0.45, d: 2 },
  { x: "74%", y: "30%", s: 4, o: 0.4, d: 1.6 }, { x: "86%", y: "70%", s: 5, o: 0.3, d: 0.9 },
  { x: "90%", y: "44%", s: 3, o: 0.45, d: 2.4 }, { x: "52%", y: "86%", s: 4, o: 0.35, d: 1.4 },
];

/* ── The on-brand centrepiece: raw source resolving into tokens ────── */
const TOKENS = [
  { t: "build", k: "kw" }, { t: '"payments platform"', k: "str" }, { t: "→", k: "op" },
  { t: "ledger", k: "id" }, { t: "reconcile", k: "id" }, { t: "audit", k: "id" },
  { t: "zero-trust", k: "kw" }, { t: "scale", k: "id" }, { t: "ship", k: "kw" },
];
const tokColor: Record<string, string> = { kw: "var(--tok-kw)", str: "var(--tok-str)", id: "var(--accent)", op: "var(--ink-3)" };

function TokenResolve() {
  const [active, setActive] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver((e) => {
      if (e[0]?.isIntersecting) start();
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    let i = -1, id = 0;
    const start = () => {
      window.clearInterval(id);
      id = window.setInterval(() => {
        i = (i + 1) % (TOKENS.length + 3); // pause a few beats before looping
        setActive(i);
      }, 520);
    };
    return () => { window.clearInterval(id); io.disconnect(); };
  }, []);

  return (
    <div ref={ref} className="relative w-full max-w-[440px] rounded-[24px] border p-6"
      style={{ ...darkScope, borderColor: "color-mix(in srgb, var(--accent) 30%, transparent)",
        background: "radial-gradient(120% 120% at 50% 0%, color-mix(in srgb, var(--accent) 14%, transparent), #0A0B14 70%)",
        boxShadow: "0 40px 120px -34px var(--accent), inset 0 0 40px -18px color-mix(in srgb, var(--accent) 50%, transparent)" }}>
      {/* window chrome */}
      <div className="flex items-center gap-1.5">
        {["#E07CC8", "#8B7CFF", "#7EE0B8"].map((c) => (
          <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c, opacity: 0.8 }} />
        ))}
        <span className="ml-2 font-mono text-[0.66rem] text-ink-3">lexer · resolve()</span>
      </div>

      {/* raw source line */}
      <div className="mt-5 rounded-[12px] border border-line bg-[color-mix(in_srgb,white_3%,transparent)] px-4 py-3 font-mono text-[0.82rem] text-ink-2">
        <span className="text-ink-3">source </span>
        <span className="text-ink">&quot;an ambiguous business ambition&quot;</span>
      </div>

      <div className="my-3 flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-accent">
        <ScanLine size={13} /> tokenising
      </div>

      {/* resolved tokens light up in sequence */}
      <div className="flex flex-wrap gap-2">
        {TOKENS.map((tok, i) => {
          const on = i <= active;
          const isNow = i === active;
          const col = tokColor[tok.k];
          return (
            <motion.span key={tok.t + i}
              animate={{ opacity: on ? 1 : 0.28, y: on ? 0 : 4, scale: isNow ? 1.06 : 1 }}
              transition={{ duration: 0.28 }}
              className="rounded-[9px] border px-2.5 py-1.5 font-mono text-[0.78rem]"
              style={{
                color: on ? col : "var(--ink-3)",
                borderColor: on ? `color-mix(in srgb, ${col} 40%, transparent)` : "var(--line)",
                background: on ? `color-mix(in srgb, ${col} 12%, transparent)` : "transparent",
                boxShadow: isNow ? `0 0 18px -4px ${col}` : "none",
              }}>
              {tok.t}
            </motion.span>
          );
        })}
      </div>

      <p className="mt-5 font-mono text-[0.66rem] text-ink-3">
        exact · buildable · durable
      </p>
    </div>
  );
}

/* ── Animated hero ─────────────────────────────────────────────────── */
export function AboutHero() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };
  return (
    <section ref={ref} onMouseMove={onMove} className="relative overflow-hidden pt-[clamp(40px,8vh,96px)] pb-[clamp(36px,6vh,72px)]">
      <div aria-hidden className="grid-pan pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{ background: "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)", backgroundSize: "46px 46px", maskImage: "radial-gradient(80vw 80vh at 62% 34%, #000, transparent 78%)", WebkitMaskImage: "radial-gradient(80vw 80vh at 62% 34%, #000, transparent 78%)" }} />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="blob-a absolute left-[-6%] top-[-20%] h-[440px] w-[440px] rounded-full opacity-55 blur-[120px]" style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 55%, transparent), transparent 70%)" }} />
        <div className="blob-b absolute right-[-4%] top-[10%] h-[360px] w-[360px] rounded-full opacity-40 blur-[120px]" style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--tok-kw) 40%, transparent), transparent 70%)" }} />
      </div>
      {PARTICLES.map((p, i) => (
        <span key={i} aria-hidden className="floaty pointer-events-none absolute rounded-full"
          style={{ left: p.x, top: p.y, width: p.s, height: p.s, background: "var(--accent)", opacity: p.o, boxShadow: "0 0 8px var(--accent)", animationDelay: `${p.d}s` }} />
      ))}

      <Container className="relative z-[1]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div>
            <span className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-accent">About CodeLexer</span>
            <h1 className="mt-4 font-display text-[length:var(--step-4)] font-semibold leading-[1.03]">
              Engineers with taste. <span className="grad-ink">Not a vendor.</span>
            </h1>
            <p className="mt-5 max-w-[54ch] text-[length:var(--step-1)] leading-[1.5] text-ink-2">
              We&apos;re an elite software engineering company. We take on the problems other teams call
              impossible, and ship them like they were inevitable.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link href="/contact" className="btn-sheen inline-flex items-center gap-2 rounded-[var(--r-sm)] bg-accent-2 px-5 py-3 font-mono text-[0.82rem] text-white shadow-[0_12px_34px_-14px_var(--accent)] transition-transform hover:-translate-y-0.5">
                Start a project <ArrowRight size={15} />
              </Link>
              <Link href="/work" className="inline-flex items-center gap-2 rounded-[var(--r-sm)] border border-line-2 px-5 py-3 font-mono text-[0.82rem] text-ink-2 transition-colors hover:border-accent hover:text-ink">
                See our work
              </Link>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end" style={{ transform: `translate(${pos.x * 14}px, ${pos.y * 14}px)` }}>
            <TokenResolve />
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ── Principles (glass, icon, cursor tilt) ─────────────────────────── */
const PRINCIPLES: { t: string; d: string; icon: LucideIcon }[] = [
  { t: "Resolve, don't guess", d: "We turn ambiguous ambition into precise, agreed specifications before anyone writes code, the lexer in our name, made into method.", icon: ScanLine },
  { t: "Senior-only teams", d: "You work with engineers who've shipped at scale. No juniors billed as experts, no learning on your budget.", icon: Users },
  { t: "Architecture in the open", d: "You see the system's design, trade-offs and risks up front. No black boxes, no surprises at delivery.", icon: Eye },
  { t: "Specificity over adjectives", d: "Named technologies, real numbers, measured outcomes. Competence is shown, not claimed.", icon: Target },
  { t: "Security is assumed", d: "We build as if the breach already happened. Compliance is a baseline, not a feature request.", icon: ShieldCheck },
  { t: "Boring in production", d: "The highest compliment our software can earn is that you stop thinking about it. Reliability is the deliverable.", icon: Activity },
];

function PrincipleCard({ p, i }: { p: (typeof PRINCIPLES)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const Icon = p.icon;
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current; if (!el) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", `${(px - 0.5) * 6}deg`);
      el.style.setProperty("--rx", `${(0.5 - py) * 6}deg`);
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    });
  };
  const onLeave = () => {
    const el = ref.current; if (!el) return;
    el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg");
  };
  return (
    <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}
      initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="tech-card group relative h-full overflow-hidden rounded-[20px] p-6">
      <span aria-hidden className="tech-spot pointer-events-none absolute inset-0 rounded-[20px]" />
      <span aria-hidden className="pointer-events-none absolute -right-1 -top-3 font-display text-[5rem] font-bold leading-none text-white/[0.04]">
        {String(i + 1).padStart(2, "0")}
      </span>
      <div className="relative z-[1]">
        <span className="grid h-12 w-12 place-items-center rounded-[14px] text-white"
          style={{ background: "linear-gradient(140deg, color-mix(in srgb, var(--accent) 62%, transparent), color-mix(in srgb, var(--accent-2) 58%, transparent))", boxShadow: "0 0 22px -4px var(--accent)" }}>
          <Icon size={22} strokeWidth={1.8} />
        </span>
        <h3 className="mt-5 font-display text-[1.06rem] font-semibold text-ink">{p.t}</h3>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">{p.d}</p>
      </div>
    </motion.div>
  );
}

export function PrincipleGrid() {
  return (
    <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" style={darkScope}>
      {PRINCIPLES.map((p, i) => <PrincipleCard key={p.t} p={p} i={i} />)}
    </div>
  );
}

/* ── Standards (premium shield chips) ──────────────────────────────── */
export function StandardsRow({ standards }: { standards: string[] }) {
  return (
    <div className="mt-9 flex flex-wrap gap-3" style={darkScope}>
      {standards.map((s, i) => (
        <motion.span key={s} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: (i % 6) * 0.05, duration: 0.4 }}
          className="tech-chip inline-flex items-center gap-2.5 whitespace-nowrap rounded-[14px] border px-4 py-3"
          style={{ borderColor: "rgba(255,255,255,0.09)", background: "linear-gradient(160deg, #14151F, #0B0C13)" }}>
          <span className="grid h-7 w-7 flex-none place-items-center rounded-[8px]"
            style={{ background: "color-mix(in srgb, var(--accent) 16%, transparent)", boxShadow: "inset 0 0 0 1px color-mix(in srgb, var(--accent) 28%, transparent)" }}>
            <ShieldIcon size={14} className="text-accent" aria-hidden />
          </span>
          <span className="font-mono text-[0.86rem] text-[#EEF1F6]">{s}</span>
        </motion.span>
      ))}
    </div>
  );
}

/* ── Footprint (glass market cards, pulsing anchors, project counts) ─
   Counts are the figures supplied for each market. Edit to your live
   published numbers. */
const FOOTPRINT: Record<string, number> = {
  "United States": 1850,
  Canada: 520,
  "United Kingdom": 640,
  Germany: 480,
  Australia: 340,
  Netherlands: 240,
  Switzerland: 210,
  Singapore: 300,
  "United Arab Emirates": 410,
  "Saudi Arabia": 360,
};

export function FootprintGrid({ markets }: { markets: string[] }) {
  const total = markets.reduce((n, m) => n + (FOOTPRINT[m] ?? 0), 0);
  return (
    <div style={darkScope}>
      <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {markets.map((m, i) => {
          const count = FOOTPRINT[m];
          return (
            <motion.div key={m} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: (i % 5) * 0.06, duration: 0.45 }}
              className="group relative flex flex-col gap-3 overflow-hidden rounded-[14px] border p-4 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--accent)_45%,transparent)]"
              style={{ borderColor: "rgba(255,255,255,0.09)", background: "linear-gradient(160deg, #14151F, #0B0C13)" }}>
              <div className="flex items-center gap-2.5">
                <span className="relative grid h-7 w-7 flex-none place-items-center rounded-[8px]"
                  style={{ background: "color-mix(in srgb, var(--accent) 14%, transparent)" }}>
                  <MapPin size={14} className="text-accent" aria-hidden />
                  <span aria-hidden className="ping-dot absolute inset-0 rounded-[8px]" style={{ boxShadow: "0 0 0 0 color-mix(in srgb, var(--accent) 60%, transparent)", animationDelay: `${(i % 5) * 0.3}s` }} />
                </span>
                <span className="text-[0.9rem] font-medium leading-tight text-ink">{m}</span>
              </div>
              {count != null ? (
                <div className="flex items-baseline gap-1.5">
                  <span className="grad-ink font-display text-[length:var(--step-2)] font-semibold leading-none tabular">
                    <CountUp value={String(count)} />
                  </span>
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.06em] text-ink-3">projects</span>
                </div>
              ) : null}
            </motion.div>
          );
        })}
      </div>
      {total > 0 ? (
        <p className="mt-4 font-mono text-[0.72rem] text-ink-3">
          <span className="text-accent">{total.toLocaleString("en-US")}</span> projects delivered across {markets.length} markets worldwide.
        </p>
      ) : null}
    </div>
  );
}

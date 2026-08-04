"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { Factory, Globe, Cpu, Layers, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

// How long the gauge ring and the three lines take to reach the end, in seconds.
const DRAW = 60;

const darkScope = {
  "--ink": "#EEF1F6", "--ink-2": "#A7B0BF", "--ink-3": "#838C9C",
  "--line": "rgba(255,255,255,.08)", "--line-2": "rgba(255,255,255,.14)",
  "--accent": "#8B7CFF", "--accent-2": "#6E56F0", "--tok-str": "#7EE0B8", "--tok-kw": "#E07CC8",
  color: "#EEF1F6",
} as CSSProperties;

/* Count-up on view. `linear` keeps small integers visibly climbing over a long draw. */
function CountUp({ value, duration = DRAW, ease = "cubic" }: { value: string; duration?: number; ease?: "cubic" | "linear" }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [disp, setDisp] = useState(value);
  const done = useRef(false);
  const m = value.match(/^(\D*)(\d[\d.,]*)(.*)$/);
  useEffect(() => {
    if (!m) return;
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
          const eased = ease === "linear" ? p : 1 - Math.pow(1 - p, 3);
          const cur = target * eased;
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

/* Radial gauge for uptime */
function RadialGauge() {
  const R = 64;
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[168px] w-[168px]">
        <svg viewBox="0 0 168 168" className="h-full w-full -rotate-90">
          <defs>
            <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#C9BEFF" />
              <stop offset="0.5" stopColor="#8B7CFF" />
              <stop offset="1" stopColor="#6E56F0" />
            </linearGradient>
          </defs>
          <circle cx="84" cy="84" r={R} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="10" />
          <motion.circle
            cx="84" cy="84" r={R} fill="none" stroke="url(#gaugeGrad)" strokeWidth="10" strokeLinecap="round"
            pathLength={1} style={{ filter: "drop-shadow(0 0 6px rgba(139,124,255,0.45))" }}
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 0.9999 }} viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: DRAW, ease: "linear" }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <div className="grad-ink font-display text-[length:var(--step-2)] font-semibold tabular">
            <CountUp value="99.99%" ease="linear" />
          </div>
        </div>
      </div>
      <p className="mt-2 max-w-[22ch] text-center font-mono text-[0.66rem] uppercase tracking-[0.1em] text-ink-3">
        Uptime we engineer to
      </p>
    </div>
  );
}

/* Growth chart, three rising lines.
   Coordinate space 0..320 x 0..160; baseline 148, top ~24, so the lines
   fan out clearly instead of bunching at the bottom-left. */
const series: { name: string; value: string; color: string; d: string; end: { x: number; y: number }; Icon: LucideIcon }[] = [
  { name: "Industries served", value: "12", color: "#B9ABFF", d: "M24,132 C88,120 150,84 212,58 S296,34 300,30", end: { x: 300, y: 30 }, Icon: Factory },
  { name: "Global markets", value: "10", color: "#8B7CFF", d: "M24,138 C92,132 150,104 212,80 S296,58 300,54", end: { x: 300, y: 54 }, Icon: Globe },
  { name: "Engineering disciplines", value: "10", color: "#6E56F0", d: "M24,142 C90,138 150,120 212,100 S296,82 300,78", end: { x: 300, y: 78 }, Icon: Cpu },
];

function GrowthChart() {
  return (
    <div>
      <svg viewBox="0 0 320 168" className="w-full" role="img" aria-label="Growth of industries, markets and disciplines over time">
        <defs>
          {series.map((s) => (
            <linearGradient key={s.name} id={`fill-${s.value}-${s.name.replace(/\s/g, "")}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={s.color} stopOpacity="0.16" />
              <stop offset="1" stopColor={s.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>

        {/* recessive grid */}
        {[36, 72, 108].map((y) => (
          <line key={y} x1="24" x2="300" y1={y} y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}
        <line x1="24" x2="300" y1="148" y2="148" stroke="rgba(255,255,255,0.13)" strokeWidth="1" />

        {series.map((s) => (
          <g key={s.name}>
            {/* soft area fill, revealed with the line */}
            <motion.path
              d={`${s.d} L300,148 L24,148 Z`}
              fill={`url(#fill-${s.value}-${s.name.replace(/\s/g, "")})`}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: DRAW * 0.5, ease: "linear" }}
            />
            <motion.path d={s.d} fill="none" stroke={s.color} strokeWidth="2.25" strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 5px ${s.color}77)` }}
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: DRAW, ease: "linear" }} />
            <motion.circle cx={s.end.x} cy={s.end.y} r="4" fill={s.color} stroke="#08090C" strokeWidth="1.5"
              initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              transition={{ delay: DRAW * 0.92, duration: 0.5 }} />
          </g>
        ))}
      </svg>

      {/* direct labels (identity + values) */}
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {series.map((s) => (
          <li key={s.name} className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 flex-none place-items-center rounded-[9px]"
              style={{ background: `color-mix(in srgb, ${s.color} 16%, transparent)`, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${s.color} 30%, transparent)` }}>
              <s.Icon size={16} strokeWidth={1.9} style={{ color: s.color }} aria-hidden />
            </span>
            <span>
              <span className="block font-display text-[length:var(--step-1)] font-semibold leading-none tabular text-ink">
                <CountUp value={s.value} ease="linear" />
              </span>
              <span className="mt-1 block font-mono text-[0.62rem] uppercase tracking-[0.06em] text-ink-3">{s.name}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MetricsGraphs() {
  return (
    <section className="relative overflow-hidden border-t border-line py-[clamp(36px,5vh,60px)]"
      style={{ ...darkScope, background: "radial-gradient(70vw 60vh at 50% 20%, #101127, #08090C 74%)" }}>
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">By the numbers</span>
            <h2 className="mt-2 max-w-[22ch] font-display text-[length:var(--step-2)] font-semibold text-ink">
              Reach and reliability, growing.
            </h2>
          </Reveal>
        </div>

        <div className="mt-7 grid items-center gap-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)]">
          <Reveal>
            <div className="flex flex-col items-center gap-6">
              <RadialGauge />
              {/* Featured company scale */}
              <div className="w-full max-w-[240px] rounded-[var(--r-xl)] border border-line bg-[color-mix(in_srgb,white_4%,transparent)] px-6 py-5 text-center">
                <div className="flex items-center justify-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-[8px]"
                    style={{ background: "color-mix(in srgb, var(--accent) 16%, transparent)", boxShadow: "inset 0 0 0 1px color-mix(in srgb, var(--accent) 30%, transparent)" }}>
                    <Layers size={15} className="text-accent" aria-hidden />
                  </span>
                  <span className="grad-ink font-display text-[length:var(--step-3)] font-semibold leading-none tabular">
                    <CountUp value="5,000+" ease="linear" duration={DRAW} />
                  </span>
                </div>
                <p className="mt-2 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-ink-3">Projects delivered</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-[var(--r-xl)] border border-line bg-[color-mix(in_srgb,white_3%,transparent)] p-5">
              <GrowthChart />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

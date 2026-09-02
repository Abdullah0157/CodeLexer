"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import * as Lucide from "lucide-react";
import { Check, ShieldCheck, ArrowRight, ArrowUpRight, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { IndustryArt } from "@/components/industries/IndustryArt";
import { techIconMap } from "@/lib/portfolioTechIcons";
import { industryTiles } from "@/content/industriesGrid";
import type { Solution } from "@/content/industryPages";

function DynIcon({ name, size = 22 }: { name: string; size?: number }) {
  const C = (Lucide as unknown as Record<string, React.ComponentType<{ size?: number }>>)[name] ?? Lucide.Sparkles;
  return <C size={size} />;
}

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-accent">{children}</span>
);

/* ── Animated hero ───────────────────────────────────────────────── */
const PARTICLES = [
  { x: "12%", y: "22%", s: 4, o: 0.5, d: 0 }, { x: "24%", y: "70%", s: 3, o: 0.4, d: 1.2 },
  { x: "40%", y: "16%", s: 5, o: 0.35, d: 0.6 }, { x: "58%", y: "60%", s: 3, o: 0.45, d: 2 },
  { x: "70%", y: "28%", s: 4, o: 0.4, d: 1.6 }, { x: "84%", y: "68%", s: 5, o: 0.3, d: 0.9 },
  { x: "90%", y: "40%", s: 3, o: 0.45, d: 2.4 }, { x: "50%", y: "84%", s: 4, o: 0.35, d: 1.4 },
  { x: "32%", y: "44%", s: 3, o: 0.4, d: 0.3 }, { x: "78%", y: "14%", s: 4, o: 0.35, d: 1.9 },
];

export function IndustryHero({ n, name, subtitle, tagline, chips, slug, headline, statLine, intro }: {
  n: string; name: string; subtitle: string; tagline: string; chips: string[]; slug: string;
  headline: string; statLine: string; intro?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  return (
    <section ref={ref} onMouseMove={onMove} className="relative overflow-hidden pt-[clamp(28px,5vh,60px)] pb-[clamp(32px,6vh,64px)]">
      {/* moving grid */}
      <div aria-hidden className="grid-pan pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{ background: "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)", backgroundSize: "46px 46px", maskImage: "radial-gradient(80vw 80vh at 62% 34%, #000, transparent 78%)", WebkitMaskImage: "radial-gradient(80vw 80vh at 62% 34%, #000, transparent 78%)" }} />
      {/* blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="blob-a absolute left-[-6%] top-[-18%] h-[440px] w-[440px] rounded-full opacity-55 blur-[120px]" style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 55%, transparent), transparent 70%)" }} />
        <div className="blob-b absolute right-[-4%] top-[8%] h-[360px] w-[360px] rounded-full opacity-40 blur-[120px]" style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--tok-kw) 40%, transparent), transparent 70%)" }} />
      </div>
      {/* particles */}
      {PARTICLES.map((p, i) => (
        <span key={i} aria-hidden className="floaty pointer-events-none absolute rounded-full"
          style={{ left: p.x, top: p.y, width: p.s, height: p.s, background: "var(--accent)", opacity: p.o, boxShadow: "0 0 8px var(--accent)", animationDelay: `${p.d}s` }} />
      ))}

      <Container className="relative z-[1]">
        <Link href="/industries" className="inline-flex items-center gap-2 font-mono text-[0.76rem] text-ink-3 transition-colors hover:text-accent">
          <ArrowLeft size={14} /> All industries
        </Link>

        <div className="mt-5 grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.9fr)]">
          <div className="ind-detail-in">
            <span className="font-mono text-[1.3rem] font-semibold text-accent">{n}</span>
            <h1 className="mt-1 font-display text-[length:var(--step-4)] font-semibold leading-[1.02]"><span className="grad-ink">{name}</span></h1>
            <p className="mt-3 font-mono text-[0.74rem] uppercase tracking-[0.14em] text-ink-3">{statLine}</p>
            <p className="mt-4 max-w-[26ch] font-display text-[length:var(--step-1)] font-semibold leading-[1.15] text-ink">{headline}</p>
            {intro ? <p className="mt-4 max-w-[52ch] text-[0.98rem] leading-[1.55] text-ink-2">{intro}</p> : null}
            <div className="mt-5 flex flex-wrap gap-2">
              {chips.map((c) => (
                <span key={c} className="rounded-full border border-line-2 bg-[color-mix(in_srgb,white_5%,transparent)] px-3 py-1 font-mono text-[0.68rem] text-ink-2">{c}</span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link href="/contact" className="btn-sheen inline-flex items-center gap-2 rounded-[var(--r-sm)] bg-accent-2 px-5 py-3 font-mono text-[0.82rem] text-white shadow-[0_12px_34px_-14px_var(--accent)] transition-transform hover:-translate-y-0.5">
                Start a project <ArrowRight size={15} />
              </Link>
              <Link href="/work" className="inline-flex items-center gap-2 rounded-[var(--r-sm)] border border-line-2 px-5 py-3 font-mono text-[0.82rem] text-ink-2 transition-colors hover:border-accent hover:text-ink">
                See our work
              </Link>
            </div>
          </div>

          {/* Illustration with cursor parallax */}
          <div className="ind-hero-frame relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center overflow-hidden rounded-[26px] border border-[color-mix(in_srgb,var(--accent)_28%,transparent)]"
            style={{ background: "radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--accent) 22%, transparent), #0A0B14 72%)", boxShadow: "0 40px 120px -30px var(--accent), inset 0 0 40px -14px color-mix(in srgb, var(--accent) 55%, transparent)" }}>
            <div className="floaty h-[82%] w-full transition-transform duration-300 ease-out"
              style={{ transform: `translate(${pos.x * 16}px, ${pos.y * 16}px)` }}>
              <IndustryArt slug={slug} size={200} className="h-full w-full" />
            </div>
            <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[26px]" style={{ boxShadow: "inset 0 0 1px 1px rgba(255,255,255,0.08)" }} />
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ── Count-up number ─────────────────────────────────────────────── */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const m = value.match(/^(\D*)(\d[\d.,]*)(.*)$/);
  const [disp, setDisp] = useState(m ? `${m[1]}0${m[3]}` : value);

  useEffect(() => {
    if (!m) { setDisp(value); return; }
    if (!inView) return;
    const [, prefix, numStr, suffix] = m;
    const target = parseFloat(numStr.replace(/,/g, ""));
    const decimals = numStr.split(".")[1]?.length ?? 0;
    const dur = 60000; // count up over a full minute; linear so it climbs steadily
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      const cur = target * p;
      const shown = decimals === 0 ? Math.round(cur).toLocaleString("en-US") : cur.toFixed(decimals);
      setDisp(`${prefix}${shown}${suffix}`);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return <span ref={ref}>{disp}</span>;
}

/* ── Stats ───────────────────────────────────────────────────────── */
export function IndustryStats({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <section className="border-t border-line py-[clamp(36px,6vh,64px)]">
      <Container>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}
              className="rounded-[var(--r-lg)] border border-line bg-[color-mix(in_srgb,white_4%,transparent)] p-6 text-center">
              <div className="grad-ink font-display text-[length:var(--step-3)] font-semibold tabular leading-none">
                <CountUp value={s.value} />
              </div>
              <div className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-3">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ── Challenges (hover reveals the fix) ──────────────────────────── */
export function ChallengeCards({ pressures, approach }: { pressures: string[]; approach: string[] }) {
  return (
    <section className="border-t border-line py-[clamp(44px,7vh,80px)]">
      <Container>
        <Eyebrow>The challenges</Eyebrow>
        <h2 className="mt-3 max-w-[22ch] font-display text-[length:var(--step-2)] font-semibold">The hard parts, and how we take them on.</h2>
        <div className="relative mt-8 grid gap-4 md:grid-cols-3">
          <div aria-hidden className="pointer-events-none absolute left-0 right-0 top-[46px] hidden h-px md:block"
            style={{ background: "linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent) 40%, transparent), transparent)" }} />
          {pressures.map((p, i) => (
            <motion.div key={p} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group/ch relative overflow-hidden rounded-[var(--r-lg)] border border-line bg-[color-mix(in_srgb,white_4%,transparent)] p-6 transition-colors hover:border-[color-mix(in_srgb,var(--accent)_45%,transparent)]">
              <span className="relative z-[1] grid h-10 w-10 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--tok-kw)_18%,transparent)] text-[color:var(--tok-kw)]">
                <Lucide.AlertTriangle size={18} />
              </span>
              <p className="relative z-[1] mt-4 font-display text-[1.02rem] font-semibold text-ink">{p}</p>
              {/* fix reveal */}
              <div className="relative z-[1] mt-3 max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover/ch:mt-3 group-hover/ch:max-h-32 group-hover/ch:opacity-100">
                <p className="flex items-start gap-2 text-[0.88rem] leading-relaxed text-ink-2">
                  <Check size={14} className="mt-0.5 flex-none text-accent" strokeWidth={3} />
                  {approach[i] ?? "Engineered to standard, with tests and observability."}
                </p>
              </div>
              <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/ch:opacity-100"
                style={{ background: "radial-gradient(320px circle at 50% 0%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%)" }} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ── Solutions (holographic icons) ───────────────────────────────── */
export function SolutionCards({ solutions }: { solutions: Solution[] }) {
  return (
    <section className="border-t border-line py-[clamp(44px,7vh,80px)]">
      <Container>
        <Eyebrow>Solutions we build</Eyebrow>
        <h2 className="mt-3 font-display text-[length:var(--step-2)] font-semibold">Everything the platform needs.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
              className="group/sol relative overflow-hidden rounded-[var(--r-lg)] border border-line bg-[color-mix(in_srgb,white_4%,transparent)] p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_45%,transparent)]">
              <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] text-accent transition-transform duration-300 group-hover/sol:scale-110"
                style={{ filter: "drop-shadow(0 0 12px color-mix(in srgb, var(--accent) 55%, transparent))" }}>
                <DynIcon name={s.icon} size={22} />
              </span>
              <h3 className="mt-4 font-display text-[1.05rem] font-semibold text-ink">{s.name}</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ── Architecture (sequential data flow) ─────────────────────────── */
export function ArchitectureFlow({ nodes }: { nodes: string[] }) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setActive((a) => (a + 1) % nodes.length), 900);
    return () => clearInterval(id);
  }, [inView, nodes.length]);

  return (
    <section className="border-t border-line py-[clamp(44px,7vh,80px)]">
      <Container>
        <Eyebrow>Interactive architecture</Eyebrow>
        <h2 className="mt-3 font-display text-[length:var(--step-2)] font-semibold">How the data flows.</h2>
        <div ref={ref} className="mt-9 flex flex-col gap-3 lg:flex-row lg:items-stretch">
          {nodes.map((n, i) => {
            const on = i <= active;
            const isActive = i === active;
            return (
              <div key={n} className="flex flex-1 items-center gap-3 lg:flex-col">
                <div className={`relative grid w-full place-items-center rounded-[var(--r-lg)] border px-3 py-4 text-center transition-all duration-500 ${
                  isActive ? "scale-[1.04] border-accent text-ink" : on ? "border-[color-mix(in_srgb,var(--accent)_45%,transparent)] text-ink" : "border-line text-ink-3"}`}
                  style={{
                    background: isActive
                      ? "color-mix(in srgb, var(--accent) 16%, transparent)"
                      : "color-mix(in srgb, white 4%, transparent)",
                    boxShadow: isActive ? "0 0 30px -6px var(--accent)" : "none",
                  }}>
                  <span className="font-mono text-[0.6rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-1 text-[0.82rem] font-medium leading-tight">{n}</span>
                </div>
                {i < nodes.length - 1 ? (
                  <span aria-hidden className="relative block h-6 w-px flex-none lg:h-px lg:w-8">
                    <span className="absolute inset-0" style={{ background: "var(--line-2)" }} />
                    <span className="absolute inset-0 transition-opacity duration-500" style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))", opacity: on ? 1 : 0 }} />
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* ── Technology ecosystem ────────────────────────────────────────── */
export function TechChips({ tech }: { tech: string[] }) {
  return (
    <section className="border-t border-line py-[clamp(44px,7vh,80px)]">
      <Container>
        <Eyebrow>Technology ecosystem</Eyebrow>
        <h2 className="mt-3 font-display text-[length:var(--step-2)] font-semibold">The stack we reach for.</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {tech.map((t, i) => {
            const Icon = techIconMap[t];
            return (
              <motion.span key={t} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.05, duration: 0.4 }}
                className="floaty inline-flex items-center gap-2 rounded-full border border-line-2 bg-[color-mix(in_srgb,white_5%,transparent)] px-4 py-2.5 font-mono text-[0.8rem] text-ink-2 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-ink hover:shadow-[0_0_22px_-4px_var(--accent)]"
                style={{ animationDelay: `${(i % 7) * 0.4}s` }}>
                {Icon ? <Icon size={14} className="text-accent" /> : <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                {t}
              </motion.span>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* ── Development timeline (self-draws on scroll) ─────────────────── */
const PROCESS = ["Discovery", "Research", "Design", "Development", "Testing", "Deployment", "Support"];
export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const h = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section className="border-t border-line py-[clamp(44px,7vh,80px)]">
      <Container>
        <Eyebrow>Development process</Eyebrow>
        <h2 className="mt-3 font-display text-[length:var(--step-2)] font-semibold">How we deliver, end to end.</h2>
        <div ref={ref} className="relative mt-9 pl-10">
          {/* rail */}
          <span aria-hidden className="absolute left-[15px] top-2 bottom-2 w-[2px] rounded" style={{ background: "var(--line-2)" }} />
          <motion.span aria-hidden className="absolute left-[15px] top-2 w-[2px] origin-top rounded"
            style={{ height: "calc(100% - 16px)", scaleY: h, background: "linear-gradient(var(--accent), var(--accent-2))", boxShadow: "0 0 12px var(--accent)" }} />
          <div className="space-y-6">
            {PROCESS.map((step, i) => (
              <motion.div key={step} initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.05, duration: 0.45 }} className="relative">
                <span aria-hidden className="absolute -left-[38px] top-1 grid h-8 w-8 place-items-center rounded-full border border-accent bg-[color-mix(in_srgb,var(--accent)_20%,transparent)] text-white shadow-[0_0_16px_var(--accent)]">
                  <span className="font-mono text-[0.62rem]">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <h3 className="font-display text-[1.05rem] font-semibold text-ink">{step}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ── Security & compliance dashboard ─────────────────────────────── */
export function ComplianceGrid({ items }: { items: string[] }) {
  return (
    <section className="border-t border-line py-[clamp(44px,7vh,80px)]">
      <Container>
        <Eyebrow>Security & compliance</Eyebrow>
        <h2 className="mt-3 font-display text-[length:var(--step-2)] font-semibold">Built to pass audit.</h2>
        <div className="mt-8 overflow-hidden rounded-[var(--r-xl)] border border-line bg-[color-mix(in_srgb,white_3%,transparent)]">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="font-mono text-[0.72rem] text-ink-3">compliance.status</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-[color:var(--tok-str)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--tok-str)] shadow-[0_0_6px_var(--tok-str)]" /> all passing
            </span>
          </div>
          <div className="grid gap-px bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it, i) => (
              <motion.div key={it} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="flex items-center gap-3 bg-[#0A0B12] px-5 py-4">
                <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--tok-str)_20%,transparent)] text-[color:var(--tok-str)]">
                  <Check size={13} strokeWidth={3} />
                </span>
                <span className="text-[0.9rem] text-ink">{it}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ── Related industries ──────────────────────────────────────────── */
export function RelatedIndustries({ slugs }: { slugs: string[] }) {
  const items = slugs.map((s) => industryTiles.find((t) => t.slug === s)).filter(Boolean) as typeof industryTiles;
  if (!items.length) return null;
  return (
    <section className="border-t border-line py-[clamp(44px,7vh,80px)]">
      <Container>
        <Eyebrow>Related industries</Eyebrow>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {items.map((t) => (
            <Link key={t.slug} href={`/industries/${t.slug}`}
              className="group/rel flex items-center gap-4 rounded-[var(--r-lg)] border border-line bg-[color-mix(in_srgb,white_4%,transparent)] p-4 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_45%,transparent)]">
              <div className="h-14 w-14 flex-none">
                <IndustryArt slug={t.slug} size={44} className="h-full w-full" />
              </div>
              <div className="min-w-0">
                <p className="truncate font-display text-[1rem] font-semibold text-ink">{t.name}</p>
                <p className="truncate font-mono text-[0.7rem] text-ink-3">{t.subtitle}</p>
              </div>
              <ArrowUpRight size={16} className="ml-auto text-ink-3 transition-transform group-hover/rel:translate-x-0.5 group-hover/rel:-translate-y-0.5 group-hover/rel:text-accent" />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ── Big CTA ─────────────────────────────────────────────────────── */
export function IndustryCTA({ name }: { name: string }) {
  return (
    <section className="relative overflow-hidden border-t border-line py-[clamp(64px,12vh,140px)]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="blob-a absolute left-[10%] top-[6%] h-[420px] w-[420px] rounded-full opacity-60 blur-[120px]"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 55%, transparent), transparent 70%)" }} />
        <div className="blob-b absolute bottom-[0%] right-[8%] h-[380px] w-[380px] rounded-full opacity-50 blur-[120px]"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--tok-kw) 50%, transparent), transparent 70%)" }} />
      </div>
      <Container className="relative z-[1] text-center">
        <ShieldCheck className="mx-auto text-accent" size={30} />
        <h2 className="mx-auto mt-5 max-w-[20ch] font-display text-[length:var(--step-4)] font-semibold leading-[1.05]">
          Ready to modernise <span className="grad-ink">{name}?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-[length:var(--step-1)] text-ink-2">
          Tell us the problem other teams called impossible. We&apos;ll show you how we&apos;d solve it.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="btn-sheen inline-flex items-center gap-2 rounded-[var(--r-sm)] bg-accent-2 px-6 py-3.5 font-mono text-[0.86rem] text-white shadow-[0_16px_44px_-14px_var(--accent)] transition-transform hover:-translate-y-0.5">
            Start a project <ArrowRight size={16} />
          </Link>
          <Link href="/work" className="inline-flex items-center gap-2 rounded-[var(--r-sm)] border border-line-2 px-6 py-3.5 font-mono text-[0.86rem] text-ink-2 transition-colors hover:border-accent hover:text-ink">
            See our work
          </Link>
        </div>
      </Container>
    </section>
  );
}

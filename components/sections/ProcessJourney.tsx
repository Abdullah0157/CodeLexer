"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Check, ArrowRight, ArrowLeft, Compass, PencilRuler, Code2, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useMotion } from "@/components/motion/MotionProvider";
import { journey } from "@/content/journey";

const JourneyScene = dynamic(() => import("./JourneyScene"), { ssr: false });

const stageIcons = [Compass, PencilRuler, Code2, TrendingUp];

// The journey is a fixed-dark hero experience (the particle images are
// light-on-dark). Pin the palette to dark so it reads in either theme.
const journeyDark = {
  "--bg": "#08090C", "--bg-1": "#0C0E13", "--bg-2": "#12151B", "--bg-3": "#171B23",
  "--ink": "#EEF1F6", "--ink-2": "#A7B0BF", "--ink-3": "#838C9C",
  "--line": "rgba(255,255,255,.08)", "--line-2": "rgba(255,255,255,.14)",
  "--accent": "#8B7CFF", "--accent-2": "#6E56F0", "--glow": "rgba(139,124,255,.16)",
  "--tok-kw": "#E07CC8", "--tok-str": "#7EE0B8",
  background: "radial-gradient(90vw 90vh at 55% 42%, #10121C, #08090C 72%)",
  color: "#EEF1F6",
} as CSSProperties;

/**
 * ProcessJourney, a fullscreen, scroll-pinned story of the delivery
 * lifecycle. The section is tall; its inner panel is `position: sticky`
 * so it stays put while you scroll, and scroll progress drives the
 * active stage (0, 3). Smoother and less brittle than hijacking the
 * wheel, and normal scrolling resumes after the last stage.
 *
 * Left: stage content. Centre: a 3D scene that changes per stage
 * (gated; static fallback otherwise). Right: a clickable progress rail.
 */
export function ProcessJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const { ready, reducedMotion, canWebGL } = useMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const progress = total > 0 ? scrolled / total : 0;
      const s = Math.min(journey.length - 1, Math.floor(progress * journey.length));
      setActive((p) => (p !== s ? s : p));
      setInView(rect.top < window.innerHeight * 0.9 && rect.bottom > window.innerHeight * 0.1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const goTo = (i: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const clamped = Math.min(journey.length - 1, Math.max(0, i));
    const total = section.offsetHeight - window.innerHeight;
    const target = section.offsetTop + ((clamped + 0.5) / journey.length) * total;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  const stage = journey[active];
  const show3D = ready && canWebGL && !reducedMotion && inView;

  return (
    <section ref={sectionRef} className="relative border-t border-line" style={{ height: "620vh" }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden" style={journeyDark}>
        {/* Background: grid + moving glow */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(60vw 60vh at 55% 40%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 70%)",
          }} />
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            background: "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(70vw 70vh at 55% 45%, #000, transparent 75%)",
            WebkitMaskImage: "radial-gradient(70vw 70vh at 55% 45%, #000, transparent 75%)",
          }} />

        <Container className="relative">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.05fr)_auto]">
            {/* LEFT, stage content */}
            <div className="min-h-[420px]">
              <span className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-3">How we work · {stage.n} / 0{journey.length}</span>
              <div key={active} className="journey-in">
                  <span className="mt-4 block font-mono text-[0.8rem] text-accent">{stage.n}</span>
                  <h2 className="mt-2 text-[length:var(--step-4)] font-semibold leading-[1.02]">
                    <span className="grad-ink">{stage.heading}</span>
                  </h2>
                  <p className="mt-4 max-w-[46ch] text-[length:var(--step-1)] leading-[1.5] text-ink-2">{stage.desc}</p>

                  <ul className="mt-6 grid max-w-[44ch] grid-cols-2 gap-x-6 gap-y-2.5">
                    {stage.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5 text-[0.9rem] text-ink-2">
                        <span className="grid h-4 w-4 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_22%,transparent)] text-accent">
                          <Check size={11} strokeWidth={3} aria-hidden />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <Link href="/contact"
                  className="group/btn inline-flex items-center gap-2.5 rounded-[var(--r-sm)] bg-accent-2 px-5 py-3 font-mono text-[0.82rem] text-white shadow-[0_12px_34px_-14px_var(--accent)] transition-transform hover:-translate-y-0.5">
                  Start a project <ArrowRight size={15} className="transition-transform group-hover/btn:translate-x-1" aria-hidden />
                </Link>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0}
                    aria-label="Previous stage"
                    className="grid h-9 w-9 place-items-center rounded-full border border-line-2 text-ink-2 transition-colors hover:border-accent hover:text-ink disabled:opacity-30">
                    <ArrowLeft size={16} aria-hidden />
                  </button>
                  <button type="button" onClick={() => goTo(active + 1)} disabled={active === journey.length - 1}
                    aria-label="Next stage"
                    className="grid h-9 w-9 place-items-center rounded-full border border-line-2 text-ink-2 transition-colors hover:border-accent hover:text-ink disabled:opacity-30">
                    <ArrowRight size={16} aria-hidden />
                  </button>
                </div>
              </div>
            </div>

            {/* CENTRE, 3D scene */}
            <div className="relative mx-auto hidden aspect-square w-full max-w-[520px] lg:block">
              {show3D ? (
                <JourneyScene stage={active} />
              ) : (
                <div className="grid h-full place-items-center" aria-hidden>
                  <div className="relative grid h-56 w-56 place-items-center rounded-[28px] border border-line-2"
                    style={{ background: "radial-gradient(circle at 40% 30%, color-mix(in srgb,var(--accent) 16%,transparent), transparent 70%)" }}>
                    <span className="grad-ink font-display text-[length:var(--step-3)] font-semibold">{stage.n}</span>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT, vertical progress rail with connecting line */}
            <div className="relative hidden lg:flex lg:flex-col">
              {journey.map((s, i) => {
                const Icon = stageIcons[i] ?? Compass;
                const state = i === active ? "current" : i < active ? "done" : "next";
                const last = i === journey.length - 1;
                return (
                  <button key={s.key} type="button" onClick={() => goTo(i)}
                    className="group/rail relative flex items-start gap-4 pb-9 text-left last:pb-0">
                    {/* connector to next node */}
                    {!last ? (
                      <span aria-hidden
                        className={`absolute left-[23px] top-[52px] bottom-[-4px] w-[2px] rounded transition-colors duration-500 ${
                          i < active ? "bg-accent shadow-[0_0_10px_var(--accent)]" : "bg-line-2"}`} />
                    ) : null}
                    {/* node with icon */}
                    <span className={`relative z-[1] grid h-12 w-12 flex-none place-items-center rounded-full border transition-all duration-500 ${
                      state === "current"
                        ? "scale-110 border-accent bg-[color-mix(in_srgb,var(--accent)_20%,transparent)] text-white shadow-[0_0_24px_var(--accent)]"
                        : state === "done"
                        ? "border-[color-mix(in_srgb,var(--accent)_70%,transparent)] text-accent"
                        : "border-line-2 text-ink-3"}`}>
                      <Icon size={18} strokeWidth={1.8} aria-hidden />
                    </span>
                    {/* number + label */}
                    <span className="pt-1.5">
                      <span className={`block font-mono text-[0.7rem] ${state === "next" ? "text-ink-3" : "text-accent"}`}>{s.n}</span>
                      <span className={`block font-display text-[1.05rem] font-semibold transition-colors ${
                        state === "current" ? "text-ink" : state === "done" ? "text-ink-2" : "text-ink-3"}`}>{s.key}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

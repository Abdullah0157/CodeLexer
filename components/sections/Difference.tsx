"use client";

import { motion } from "framer-motion";
import { X, Check, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

const AGENCY = [
  "Account managers relaying messages to a hidden team",
  "Juniors billed as senior experts",
  "Black-box delivery, surprises at the deadline",
  "Adjectives and promises instead of specifics",
];

const OURS = [
  "A direct line to the engineers who ship your system",
  "Senior-only teams, still reachable when you scale",
  "Architecture you see before we write a line of code",
  "Real tech, real numbers, measured outcomes",
];

/** Difference, the "not an agency" manifesto as a premium contrast.
 *  Theme-aware: light on the light theme, dark on the dark theme. */
export function Difference() {
  return (
    <section className="relative overflow-hidden border-t border-line py-[clamp(56px,10vh,104px)]">
      {/* faint ambient accent, works on either theme */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute left-[-6%] top-[-16%] h-[380px] w-[380px] rounded-full opacity-30 blur-[120px]"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 40%, transparent), transparent 70%)" }} />
        <div className="absolute right-[-4%] top-[6%] h-[320px] w-[320px] rounded-full opacity-20 blur-[120px]"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--tok-kw) 32%, transparent), transparent 70%)" }} />
      </div>

      <Container className="relative z-[1]">
        <div className="mx-auto max-w-[760px] text-center">
          <span className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-accent">The difference</span>
          <h2 className="mt-4 font-display text-[length:var(--step-3)] font-semibold leading-[1.06]">
            We are not an agency. We are an <span className="grad-ink">engineering company.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[60ch] text-[length:var(--step-1)] leading-[1.5] text-ink-2">
            No account managers relaying messages to a hidden team. You work directly with the
            engineers who ship your system, and who&apos;ll still be reachable when it needs to scale.
          </p>
        </div>

        <div className="relative mt-12 grid items-stretch gap-5 lg:grid-cols-2">
          {/* Agency model */}
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[22px] border border-line bg-surface p-7">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--tok-kw)_16%,transparent)] text-[color:var(--tok-kw)]"><X size={16} /></span>
              <h3 className="font-mono text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-ink-3">The agency model</h3>
            </div>
            <ul className="mt-6 flex flex-col gap-4">
              {AGENCY.map((line, i) => (
                <motion.li key={line} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="flex items-start gap-3 text-[0.95rem] leading-snug text-ink-3 line-through decoration-[color:color-mix(in_srgb,var(--tok-kw)_50%,transparent)] decoration-1">
                  <X size={16} className="mt-0.5 flex-none text-[color:var(--tok-kw)] opacity-70" />
                  <span>{line}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Our model, elevated + accent glow */}
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-[22px] border p-7"
            style={{
              borderColor: "color-mix(in srgb, var(--accent) 45%, transparent)",
              background: "linear-gradient(160deg, color-mix(in srgb, var(--accent) 10%, var(--bg-1)), var(--bg-1))",
              boxShadow: "0 30px 90px -34px var(--accent), inset 0 0 40px -22px color-mix(in srgb, var(--accent) 45%, transparent)",
            }}>
            <span aria-hidden className="pointer-events-none absolute right-5 top-5 rounded-full border border-[color-mix(in_srgb,var(--accent)_45%,transparent)] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-accent">
              Our way
            </span>
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-[10px] text-white"
                style={{ background: "linear-gradient(140deg, var(--accent), var(--accent-2))", boxShadow: "0 0 18px -4px var(--accent)" }}><Check size={16} strokeWidth={2.6} /></span>
              <h3 className="font-mono text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-ink-2">The CodeLexer model</h3>
            </div>
            <ul className="mt-6 flex flex-col gap-4">
              {OURS.map((line, i) => (
                <motion.li key={line} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                  className="flex items-start gap-3 text-[0.98rem] leading-snug text-ink">
                  <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_22%,transparent)] text-accent">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>{line}</span>
                </motion.li>
              ))}
            </ul>
            <a href="/contact" className="btn-sheen mt-7 inline-flex items-center gap-2 rounded-[var(--r-sm)] bg-accent-2 px-5 py-3 font-mono text-[0.82rem] text-white shadow-[0_12px_34px_-14px_var(--accent)] transition-transform hover:-translate-y-0.5">
              Work with the engineers <ArrowRight size={15} />
            </a>
          </motion.div>

          {/* center "vs" badge */}
          <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:grid">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-line-2 bg-bg font-mono text-[0.72rem] font-semibold text-ink-2 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.25)]">
              vs
            </span>
          </span>
        </div>
      </Container>
    </section>
  );
}

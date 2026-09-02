"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Star } from "lucide-react";
import { reviews } from "@/content/reviews";
import { useMotion } from "@/components/motion/MotionProvider";

// Timing: show a card, hold, slide out, brief gap, next one.
const HOLD_MS = 6500;
const GAP_MS = 2600;
const FIRST_DELAY_MS = 4000;

/** Small Google "G" glyph so the card reads as a Google review. */
function GoogleG({ size = 15 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden>
      <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7A21.99 21.99 0 0 0 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.18A13.2 13.2 0 0 1 11 24c0-1.45.25-2.86.69-4.18v-5.7H4.34A21.99 21.99 0 0 0 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z" />
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.94 4.34 14.12l7.35 5.7C13.42 14.62 18.27 10.75 24 10.75z" />
    </svg>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} strokeWidth={0}
          fill={i < n ? "#FBBC05" : "rgba(150,150,160,0.35)"} />
      ))}
    </span>
  );
}

export function ReviewPopup() {
  const { reducedMotion } = useMotion();
  const [idx, setIdx] = useState(0);
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const order = useRef<number[]>([]);
  const step = useRef(0);
  const timers = useRef<number[]>([]);

  // A shuffled, deterministic-ish order (no Math.random dependence on mount SSR).
  useEffect(() => {
    order.current = reviews.map((_, i) => i);
    // rotate start so it isn't always the same first card across reloads
    const start = Math.floor((Date.now() / 60000) % reviews.length);
    order.current = [...order.current.slice(start), ...order.current.slice(0, start)];
  }, []);

  useEffect(() => {
    if (dismissed || reducedMotion) return;
    const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
    const cycle = () => {
      setIdx(order.current[step.current % order.current.length] ?? 0);
      setShow(true);
      timers.current.push(window.setTimeout(() => {
        setShow(false);
        timers.current.push(window.setTimeout(() => {
          step.current += 1;
          cycle();
        }, GAP_MS));
      }, HOLD_MS));
    };
    timers.current.push(window.setTimeout(cycle, FIRST_DELAY_MS));
    return clear;
  }, [dismissed, reducedMotion]);

  if (dismissed || reducedMotion) return null;
  const r = reviews[idx];
  if (!r) return null;

  return (
    <div className="pointer-events-none fixed bottom-4 left-4 z-[45] w-[min(340px,calc(100vw-2rem))]">
      <AnimatePresence mode="wait">
        {show ? (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -24, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: -24, y: 8, scale: 0.97 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto relative overflow-hidden rounded-[16px] border p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]"
            style={{
              borderColor: "rgba(255,255,255,0.1)",
              background: "linear-gradient(160deg, #15161F, #0B0C12)",
              color: "#EEF1F6",
            }}
          >
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss reviews"
              className="absolute right-2.5 top-2.5 grid h-6 w-6 place-items-center rounded-full text-[#838C9C] transition-colors hover:bg-white/5 hover:text-white"
            >
              <X size={13} />
            </button>

            <div className="flex items-center gap-3">
              <span
                className="grid h-10 w-10 flex-none place-items-center rounded-full font-display text-[0.9rem] font-semibold text-white"
                style={{ background: `linear-gradient(140deg, ${r.color}, color-mix(in srgb, ${r.color} 55%, #000))` }}
              >
                {r.initials}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-[0.9rem] font-semibold text-white">{r.name}</span>
                  <GoogleG />
                </div>
                <div className="mt-0.5 flex items-center gap-2">
                  <Stars n={r.rating} />
                  <span className="font-mono text-[0.66rem] text-[#838C9C]">{r.when}</span>
                </div>
              </div>
            </div>

            <p className="mt-3 text-[0.86rem] leading-[1.5] text-[#C4CBD6]">{r.text}</p>

            <div className="mt-3 flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-[#6E7686]">
              <GoogleG size={12} /> Posted on Google
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

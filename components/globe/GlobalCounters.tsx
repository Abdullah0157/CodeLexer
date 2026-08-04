"use client";

import { useEffect, useRef, useState } from "react";
import { globalStats } from "@/content/globalReach";

function CountUp({ value }: { value: string }) {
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
          const p = Math.min((t - t0) / 1200, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisp(`${prefix}${(target * eased).toFixed(decimals)}${suffix}`);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span ref={ref}>{disp}</span>;
}

export function GlobalCounters() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {globalStats.map((s) => (
        <div key={s.label} className="rounded-[var(--r-lg)] border border-line bg-[color-mix(in_srgb,white_4%,transparent)] p-4 text-center backdrop-blur-sm">
          <div className="grad-ink font-display text-[length:var(--step-3)] font-semibold tabular leading-none">
            <CountUp value={s.value} />
          </div>
          <div className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.06em] text-ink-3">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

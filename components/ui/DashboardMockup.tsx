import { cn } from "@/lib/cn";

/**
 * DashboardMockup, a designed "product" visual (browser chrome +
 * metrics + live chart + service rows). Pure CSS/SVG, no photos and
 * no continuous JS. A console is dark in both themes, so this uses a
 * FIXED dark palette (not theme vars), which also guarantees text
 * contrast regardless of the site theme.
 */
const C = {
  card: "#0C0E13",
  tile: "#12151B",
  line: "rgba(255,255,255,0.08)",
  line2: "rgba(255,255,255,0.14)",
  ink: "#EEF1F6",
  ink2: "#A7B0BF",
  ink3: "#838C9C",
  accent: "#8B7CFF",
  ok: "#57D9A3",
  warn: "#E8B266",
};

export function DashboardMockup({ className, float = true }: { className?: string; float?: boolean }) {
  const pts = [8, 18, 14, 26, 22, 34, 30, 44, 40, 56, 52, 68];
  const w = 320, h = 90, step = w / (pts.length - 1);
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${i * step} ${h - p}`).join(" ");
  const area = `${line} L ${w} ${h} L 0 ${h} Z`;

  return (
    <div className={cn("relative w-full max-w-[440px]", float && "floaty", className)}>
      <div aria-hidden className="absolute -inset-6 -z-10 rounded-[32px] opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle at 60% 30%, color-mix(in srgb, var(--accent) 26%, transparent), transparent 70%)" }} />

      <div className="overflow-hidden rounded-[var(--r-xl)] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.55)]"
        style={{ background: C.card, border: `1px solid ${C.line2}` }}>
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: `1px solid ${C.line}` }}>
          <span className="h-3 w-3 rounded-full" style={{ background: "#F0868B" }} />
          <span className="h-3 w-3 rounded-full" style={{ background: "#E8B266" }} />
          <span className="h-3 w-3 rounded-full" style={{ background: "#57D9A3" }} />
          <span className="ml-3 font-mono text-[0.68rem] tracking-wide" style={{ color: C.ink3 }}>console.codelexer.io</span>
        </div>

        <div className="space-y-4 p-5">
          {/* Metric tiles */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { l: "Requests / s", v: "48.2k", d: "+12%" },
              { l: "p99 latency", v: "41ms", d: "-63%" },
              { l: "Uptime", v: "99.99%", d: "30d" },
            ].map((m) => (
              <div key={m.l} className="rounded-[var(--r-sm)] p-3" style={{ background: C.tile, border: `1px solid ${C.line}` }}>
                <div className="font-mono text-[0.58rem] uppercase tracking-[0.08em]" style={{ color: C.ink3 }}>{m.l}</div>
                <div className="mt-1 font-display text-[1.15rem] font-semibold tabular" style={{ color: C.ink }}>{m.v}</div>
                <div className="font-mono text-[0.62rem]" style={{ color: C.ok }}>{m.d}</div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="rounded-[var(--r-sm)] p-3" style={{ background: C.tile, border: `1px solid ${C.line}` }}>
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.08em]" style={{ color: C.ink3 }}>Throughput</span>
              <span className="font-mono text-[0.62rem]" style={{ color: C.accent }}>live</span>
            </div>
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none" aria-hidden>
              <defs>
                <linearGradient id="dm-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={C.accent} stopOpacity="0.35" />
                  <stop offset="1" stopColor={C.accent} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={area} fill="url(#dm-fill)" />
              <path d={line} fill="none" stroke={C.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={w} cy={h - pts[pts.length - 1]} r="3.5" fill={C.accent} />
            </svg>
          </div>

          {/* Service rows */}
          <div className="space-y-2">
            {[
              { n: "api-gateway", s: "healthy", ok: true },
              { n: "inference-svc", s: "healthy", ok: true },
              { n: "billing-worker", s: "deploying", ok: false },
            ].map((r) => (
              <div key={r.n} className="flex items-center justify-between rounded-[var(--r-sm)] px-3 py-2" style={{ background: C.tile, border: `1px solid ${C.line}` }}>
                <span className="font-mono text-[0.72rem]" style={{ color: C.ink2 }}>{r.n}</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.64rem]" style={{ color: r.ok ? C.ok : C.warn }}>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: r.ok ? C.ok : C.warn }} />
                  {r.s}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

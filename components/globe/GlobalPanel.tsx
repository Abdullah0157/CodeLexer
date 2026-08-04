"use client";

import { useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { Check, ArrowUpRight, ArrowRight } from "lucide-react";
import type { FlagComponent } from "country-flag-icons/react/3x2";
import US from "country-flag-icons/react/3x2/US";
import CA from "country-flag-icons/react/3x2/CA";
import GB from "country-flag-icons/react/3x2/GB";
import DE from "country-flag-icons/react/3x2/DE";
import AU from "country-flag-icons/react/3x2/AU";
import NL from "country-flag-icons/react/3x2/NL";
import CH from "country-flag-icons/react/3x2/CH";
import SG from "country-flag-icons/react/3x2/SG";
import AE from "country-flag-icons/react/3x2/AE";
import SA from "country-flag-icons/react/3x2/SA";
import { regions, type Region } from "@/content/globalReach";

const flags: Record<string, FlagComponent> = { US, CA, GB, DE, AU, NL, CH, SG, AE, SA };

function fly(r: Region) {
  window.dispatchEvent(new CustomEvent("cl-focus-market", { detail: { lat: r.lat, lng: r.lng, name: r.name } }));
}

function CountryCard({ r, selected, onSelect }: { r: Region; selected: boolean; onSelect: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const raf = useRef(0);
  const Flag = flags[r.code];
  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const b = el.getBoundingClientRect();
      const px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height;
      el.style.setProperty("--ry", `${(px - 0.5) * 8}deg`);
      el.style.setProperty("--rx", `${(0.5 - py) * 8}deg`);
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
    <button ref={ref} type="button" onClick={onSelect} onPointerMove={onMove} onPointerLeave={onLeave}
      className={`geo-card group/geo relative overflow-hidden rounded-[var(--r-sm)] border px-3.5 py-3 text-left ${selected ? "geo-selected" : ""}`}
      style={{
        borderColor: "color-mix(in srgb, var(--accent) 26%, var(--line))",
        background: "color-mix(in srgb, var(--accent) 9%, color-mix(in srgb, white 5%, transparent))",
        backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)",
      }}>
      <span aria-hidden className="geo-spot pointer-events-none absolute inset-0" />
      <span className="relative z-[1] flex items-center gap-2.5">
        {Flag ? <Flag title={r.name} className="h-4 w-6 flex-none rounded-[3px] shadow-[0_0_0_1px_var(--line)]" /> : null}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.9rem] text-ink">{r.short}</span>
          <span className="block font-mono text-[0.66rem] text-accent">{r.projects} projects</span>
        </span>
      </span>
    </button>
  );
}

/** GlobalPanel, a live detail panel plus a grid of glass country cards.
 *  Selecting a country flies the globe and expands its detail. */
export function GlobalPanel() {
  const [sel, setSel] = useState<Region>(regions[0]);
  const SelFlag = flags[sel.code];
  const select = (r: Region) => { setSel(r); fly(r); };

  return (
    <div className="flex flex-col gap-4">
      {/* Detail panel for the selected region */}
      <div key={sel.code} className="ind-detail-in relative overflow-hidden rounded-[var(--r-xl)] border p-5"
        style={{
          borderColor: "color-mix(in srgb, var(--accent) 34%, var(--line))",
          background: "linear-gradient(150deg, color-mix(in srgb, var(--accent) 14%, transparent), color-mix(in srgb, white 4%, transparent))",
          boxShadow: "0 20px 60px -30px var(--accent), inset 0 0 30px -18px color-mix(in srgb, var(--accent) 60%, transparent)",
        }}>
        <div className="flex items-center gap-3">
          {SelFlag ? <SelFlag title={sel.name} className="h-6 w-9 flex-none rounded-[4px] shadow-[0_0_0_1px_var(--line)]" /> : null}
          <div>
            <p className="font-display text-[1.15rem] font-semibold text-ink">{sel.name}</p>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-accent">{sel.focus}</p>
          </div>
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5">
          {sel.services.map((s) => (
            <li key={s} className="flex items-center gap-2 text-[0.82rem] text-ink-2">
              <span className="grid h-4 w-4 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_22%,transparent)] text-accent">
                <Check size={10} strokeWidth={3} />
              </span>
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
          <div>
            <span className="grad-ink font-display text-[1.4rem] font-semibold tabular">{sel.projects}</span>
            <span className="ml-1.5 font-mono text-[0.66rem] uppercase tracking-[0.06em] text-ink-3">projects</span>
          </div>
          <Link href="/work" className="inline-flex items-center gap-1.5 rounded-[var(--r-sm)] bg-accent-2 px-3.5 py-2 font-mono text-[0.74rem] text-white transition-transform hover:-translate-y-0.5">
            Explore <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>

      {/* Card grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {regions.map((r) => (
          <CountryCard key={r.code} r={r} selected={r.code === sel.code} onSelect={() => select(r)} />
        ))}
      </div>

      <p className="flex items-center gap-1.5 font-mono text-[0.66rem] text-ink-3">
        Pick a country to fly there <ArrowRight size={11} />
      </p>
    </div>
  );
}

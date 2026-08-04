"use client";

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
import { marketsGeo, type Market } from "@/content/site";

const flags: Record<string, FlagComponent> = { US, CA, GB, DE, AU, NL, CH, SG, AE, SA };

/**
 * MarketList, clicking a country dispatches a focus event that the
 * globe listens for, flying the camera to that location. Violet-themed
 * cards, flags, no numbers.
 */
export function MarketList() {
  const focus = (m: Market) => {
    window.dispatchEvent(
      new CustomEvent("cl-focus-market", { detail: { lat: m.lat, lng: m.lng, name: m.name } })
    );
  };

  return (
    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {marketsGeo.map((m) => {
        const Flag = flags[m.code];
        return (
          <li key={m.code}>
            <button
              type="button"
              onClick={() => focus(m)}
              className="group/mk flex w-full items-center gap-3 rounded-[var(--r-sm)] border px-4 py-3 text-left text-[0.92rem] text-ink-2 transition-all duration-300 hover:-translate-y-[2px] hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
              style={{
                borderColor: "color-mix(in srgb, var(--accent) 45%, var(--line))",
                background: "color-mix(in srgb, var(--accent) 14%, var(--bg-1))",
              }}
            >
              {Flag ? <Flag title={m.name} className="h-4 w-6 flex-none rounded-[3px] shadow-[0_0_0_1px_var(--line)]" /> : null}
              <span className="truncate">{m.name}</span>
              <span className="ml-auto font-mono text-[0.68rem] text-accent opacity-0 transition-opacity duration-300 group-hover/mk:opacity-100">
                view →
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

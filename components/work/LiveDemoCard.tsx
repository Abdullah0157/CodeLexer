"use client";

import { useState } from "react";
import { Play, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { LiveDemo } from "@/content/projects";

/**
 * LiveDemoCard, a framed browser panel that loads the real deployed
 * app in an iframe on click (perf: nothing external loads until asked).
 * Always offers "Open live" (new tab) and "Code" as reliable fallbacks.
 */
export function LiveDemoCard({ demo }: { demo: LiveDemo }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="group flex flex-col overflow-hidden rounded-[var(--r-xl)] border border-line bg-surface transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-line-2">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#F0868B" }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#E8B266" }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#57D9A3" }} />
        <span className="ml-2 truncate font-mono text-[0.68rem] text-ink-3">{demo.domain}</span>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] px-2.5 py-0.5 font-mono text-[0.6rem] text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_6px_var(--accent)]" /> live
        </span>
      </div>

      {/* Preview / iframe */}
      <div className="relative aspect-[16/10] bg-[#08090C]">
        {loaded ? (
          <iframe
            src={demo.url}
            title={demo.title}
            loading="lazy"
            className="h-full w-full"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="grid h-full w-full place-items-center"
            style={{ background: "radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--accent) 20%, transparent), transparent 70%)" }}
            aria-label={`Launch live preview of ${demo.title}`}
          >
            <span className="flex flex-col items-center gap-3">
              <span className="grid h-16 w-16 place-items-center rounded-full border border-accent bg-[color-mix(in_srgb,var(--accent)_20%,transparent)] text-white shadow-[0_0_28px_var(--accent)] transition-transform group-hover:scale-110">
                <Play size={24} fill="currentColor" aria-hidden />
              </span>
              <span className="font-mono text-[0.78rem] text-ink-2">Launch live preview</span>
            </span>
          </button>
        )}
      </div>

      {/* Meta */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[length:var(--step-1)] font-semibold">{demo.title}</h3>
        <p className="mt-2 flex-1 text-[0.9rem] text-ink-2">{demo.blurb}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {demo.tech.map((t) => (
            <span key={t} className="rounded-full border border-line bg-inset px-2.5 py-[5px] font-mono text-[0.68rem] text-ink-2">{t}</span>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-3">
          <a href={demo.url} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-[var(--r-sm)] bg-accent-2 px-4 py-2 font-mono text-[0.76rem] text-white transition-transform hover:-translate-y-0.5">
            Open live <ExternalLink size={14} aria-hidden />
          </a>
          <a href={demo.code} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-[0.76rem] text-ink-2 transition-colors hover:text-accent">
            <SiGithub size={15} aria-hidden /> Code
          </a>
        </div>
      </div>
    </div>
  );
}

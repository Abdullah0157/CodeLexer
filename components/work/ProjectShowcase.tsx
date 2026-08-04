import { Star, ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { LiveDemoCard } from "./LiveDemoCard";
import { liveDemos, repoProjects } from "@/content/projects";

const catColor: Record<string, string> = {
  "Computer Vision": "#2DD4BF",
  "Quant & ML": "#FBBF24",
};

/** ProjectShowcase, real deployed apps (embedded, interactive) plus
 *  standout engineering repos as case cards. */
export function ProjectShowcase() {
  return (
    <>
      {/* Live, interactive apps */}
      <section className="border-t border-line py-[clamp(48px,8vh,88px)]">
        <Container>
          <Reveal>
            <SectionHeader index="01" eyebrow="Live projects"
              title="Deployed apps you can launch right here."
              sub="Real products, running in production. Hit play to load one inside the page." />
          </Reveal>
          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {liveDemos.map((d, i) => (
              <Reveal key={d.title} delay={(i % 3) * 70}>
                <LiveDemoCard demo={d} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Engineering repos */}
      <section className="border-t border-line py-[clamp(48px,8vh,88px)]">
        <Container>
          <Reveal>
            <SectionHeader index="02" eyebrow="Selected engineering"
              title="Research-grade systems in vision & quant."
              sub="A sample of the harder problems, computer-vision perception and quantitative modelling." />
          </Reveal>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {repoProjects.map((p, i) => {
              const color = catColor[p.category] ?? "#8B7CFF";
              return (
                <Reveal key={p.title} delay={(i % 3) * 60}>
                  <a href={p.code} target="_blank" rel="noreferrer"
                    className="group flex h-full flex-col rounded-[var(--r-xl)] border bg-surface p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1"
                    style={{ borderColor: `color-mix(in srgb, ${color} 24%, var(--line))` }}>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.08em]"
                        style={{ color, background: `color-mix(in srgb, ${color} 14%, transparent)` }}>
                        {p.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[0.72rem] text-ink-3">
                        <Star size={12} aria-hidden style={{ color }} /> {p.stars}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[length:var(--step-1)] font-semibold">{p.title}</h3>
                    <p className="mt-2 flex-1 text-[0.9rem] text-ink-2">{p.blurb}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span key={t} className="rounded-full border border-line bg-inset px-2.5 py-[5px] font-mono text-[0.68rem] text-ink-2">{t}</span>
                      ))}
                    </div>
                    <span className="mt-5 inline-flex items-center gap-2 font-mono text-[0.76rem] transition-colors group-hover:opacity-100" style={{ color }}>
                      <SiGithub size={15} aria-hidden /> View code
                      <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}

import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { techIconMap, techColors, marqueeTech } from "@/lib/techIcons";
import { Code2 } from "lucide-react";
import { TechGrid } from "./TechGrid";

/** Glass marquee chip with the technology's full-colour brand logo. */
function MarqueeChip({ name }: { name: string }) {
  const Icon = techIconMap[name] ?? Code2;
  const color = techColors[name] ?? "#8B7CFF";
  return (
    <span className="tech-chip mx-1.5 inline-flex items-center gap-2.5 whitespace-nowrap rounded-[14px] border px-3.5 py-2.5"
      style={{ borderColor: "rgba(255,255,255,0.09)", background: "linear-gradient(160deg, #14151F, #0B0C13)" }}>
      <span className="grid h-6 w-6 flex-none place-items-center rounded-[7px]"
        style={{ background: `color-mix(in srgb, ${color} 16%, transparent)`, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${color} 26%, transparent)` }}>
        <Icon size={14} style={{ color }} aria-hidden />
      </span>
      <span className="font-mono text-[0.82rem] text-[#EEF1F6]">{name}</span>
    </span>
  );
}

/**
 * Technologies, a CSS-only auto-scrolling marquee of the real stack
 * plus a categorized grid. Adds visual texture and signals depth
 * ("we actually use these") without heavy JS.
 */
export function Technologies() {
  const row = [...marqueeTech, ...marqueeTech];
  return (
    <section id="tech" className="border-t border-line py-[clamp(52px,9vh,96px)]">
      <Container>
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Technologies"
            title="The stack we build on, chosen, not defaulted."
            sub="We're deliberately polyglot. The right tool for the constraint, backed by teams who've run it in production."
          />
        </Reveal>
      </Container>

      {/* Full-bleed marquee */}
      <Reveal className="mt-10">
        <div className="marquee edge-fade overflow-hidden py-1">
          <div className="marquee-track" aria-hidden>
            {row.map((t, i) => <MarqueeChip key={`a-${t}-${i}`} name={t} />)}
          </div>
        </div>
        <div className="marquee edge-fade mt-3 overflow-hidden py-1">
          <div className="marquee-track rev" aria-hidden>
            {row.map((t, i) => <MarqueeChip key={`b-${t}-${i}`} name={t} />)}
          </div>
        </div>
      </Reveal>

      {/* Categorized grid — dark glass cards, cursor-tracked 3D tilt */}
      <Container>
        <TechGrid />
      </Container>
    </section>
  );
}

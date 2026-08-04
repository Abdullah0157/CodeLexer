import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { GlobeStage } from "@/components/globe/GlobeStage";
import { GlobalPanel } from "@/components/globe/GlobalPanel";
import { GlobalCounters } from "@/components/globe/GlobalCounters";

/**
 * GlobalReach, a "global engineering command centre": a live, draggable
 * globe with animated data-flow arcs and pulsing markers, live counters,
 * and glass country cards that fly the globe and expand into a detail
 * panel when selected.
 */
export function GlobalReach() {
  return (
    <section className="relative overflow-hidden border-t border-line py-[clamp(52px,9vh,96px)]"
      style={{ background: "radial-gradient(90vw 80vh at 45% 45%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 72%)" }}>
      {/* Premium backdrop: grid + aurora orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 opacity-[0.35]"
        style={{ background: "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)", backgroundSize: "48px 48px", maskImage: "radial-gradient(80vw 80vh at 45% 45%, #000, transparent 78%)", WebkitMaskImage: "radial-gradient(80vw 80vh at 45% 45%, #000, transparent 78%)" }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        <div className="blob-a absolute left-[2%] top-[6%] h-[520px] w-[520px] rounded-full opacity-60 blur-[130px]"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 55%, transparent), transparent 70%)" }} />
        <div className="blob-b absolute bottom-[0%] right-[6%] h-[460px] w-[460px] rounded-full opacity-50 blur-[130px]"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 45%, transparent), transparent 70%)" }} />
      </div>

      <Container className="relative z-[1]">
        <Reveal>
          <SectionHeader
            index="07"
            eyebrow="Global"
            title="A live view of where we engineer."
            sub="Grab the globe and spin it, or pick a country to fly there and see what we build in that region. Purple routes show the network connecting our client regions."
          />
        </Reveal>

        <Reveal className="mt-8">
          <GlobalCounters />
        </Reveal>

        <div className="mt-10 grid items-center gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
          <Reveal className="order-1 lg:-ml-[12%] lg:-mr-[8%]">
            <GlobeStage />
          </Reveal>
          <Reveal delay={100} className="order-2">
            <GlobalPanel />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

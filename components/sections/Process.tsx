import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { process } from "@/content/site";

/**
 * Process, Resolve → Architect → Build → Scale. The lexer→compile
 * metaphor made into method. Scroll-pinned storytelling is a Phase-3
 * enhancement; here it's a clean numbered sequence (order carries
 * real meaning, so the numbering is earned).
 */
export function Process() {
  return (
    <section id="process" className="border-t border-line py-[clamp(52px,9vh,96px)]">
      <Container>
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="How we work"
            title="Resolve → Architect → Build → Scale."
            sub="We treat ambiguity the way a compiler treats source: resolve it into precise tokens, structure it, build it, then make it scale. No black boxes."
          />
        </Reveal>

        <ProcessSteps steps={process} />
      </Container>
    </section>
  );
}

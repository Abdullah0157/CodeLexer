import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { IndustryArtDefs } from "@/components/industries/IndustryArt";
import { IndustryTileCard, industryDarkScope } from "@/components/sections/IndustryGrid";
import { industryTiles } from "@/content/industriesGrid";

// Three flagship verticals featured on the home page.
const FEATURED = ["ai-companies", "fintech", "healthcare"];

/** Industries, three featured glass tiles (same style as the deck) → industry pages. */
export function Industries() {
  const cards = FEATURED
    .map((s) => industryTiles.find((t) => t.slug === s))
    .filter(Boolean) as typeof industryTiles;

  return (
    <section id="industries" className="relative overflow-hidden border-t border-line py-[clamp(52px,9vh,96px)]" style={industryDarkScope}>
      <IndustryArtDefs />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(90vw 70vh at 50% 0%, #121327, #08090C 70%)" }} />
      <Container>
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Industries"
            title="We speak your domain, not just your stack."
            sub="Regulated data in FinTech and Healthcare. Real-time load in commerce. Compliance and accessibility in Government. The context shapes the engineering."
          />
        </Reveal>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((t, i) => (
            <IndustryTileCard key={t.slug} t={t} i={i} />
          ))}
        </div>

        <Reveal delay={120} className="mt-8">
          <Link href="/industries" className="inline-flex items-center gap-2 rounded-[var(--r-sm)] border border-line-2 px-5 py-3 font-mono text-[0.82rem] text-ink-2 transition-colors hover:border-accent hover:text-ink">
            View all 12 industries <ArrowRight size={15} />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

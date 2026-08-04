import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { industryTiles } from "@/content/industriesGrid";

/** Industries, 12 verticals as a chip cloud → industry pages. */
export function Industries() {
  return (
    <section id="industries" className="border-t border-line py-[clamp(52px,9vh,96px)]">
      <Container>
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Industries"
            title="We speak your domain, not just your stack."
            sub="Regulated data in FinTech and Healthcare. Real-time load in commerce. Compliance and accessibility in Government. The context shapes the engineering."
          />
        </Reveal>

        <Reveal className="mt-8">
          <ul className="flex flex-wrap gap-2.5">
            {industryTiles.map((ind) => (
              <li key={ind.slug}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="inline-block rounded-full border border-line bg-surface px-4 py-2 font-mono text-[0.82rem] text-ink-2 transition-colors hover:border-accent hover:text-ink"
                >
                  {ind.name}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

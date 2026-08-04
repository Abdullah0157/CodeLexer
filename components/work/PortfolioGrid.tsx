import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { PortfolioCard } from "./PortfolioCard";
import { portfolioProjects } from "@/content/portfolio";

/** PortfolioGrid, the full body of client work as image-led cards. */
export function PortfolioGrid() {
  return (
    <section className="py-[clamp(40px,7vh,80px)]">
      <Container>
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="Selected work"
            title="Products, platforms and brands we've shipped."
            sub="Enterprise systems, AI platforms and premium brand experiences, each one live, in production."
          />
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioProjects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 60}>
              <PortfolioCard project={p} priority={i < 3} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { markets, site } from "@/content/site";
import { IndustryStats } from "@/components/industries/IndustrySections";
import { AboutHero, PrincipleGrid, StandardsRow, FootprintGrid } from "@/components/company/AboutSections";

export const metadata: Metadata = {
  title: "About, Engineers with taste, not a vendor",
  description:
    "CodeLexer is an elite software engineering company. Senior-only teams, architecture you see before we build, and a standard we don't compromise.",
  alternates: { canonical: "/company/about" },
};

const standards = ["SOC 2-aligned", "ISO 27001 practices", "GDPR", "HIPAA-aware", "PCI-DSS", "WCAG AA+ / 508"];

// Company scale. Numbers are capabilities / footprint, editable to real figures.
const aboutStats = [
  { value: "5,000+", label: "Projects delivered" },
  { value: "10", label: "Global markets" },
  { value: "10", label: "Engineering disciplines" },
  { value: "99.99%", label: "Uptime we engineer to" },
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    mainEntity: {
      "@type": "Organization",
      name: site.name,
      description: site.description,
      slogan: site.tagline,
      url: site.url,
      areaServed: markets,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <AboutHero />

      {/* Numbers band */}
      <IndustryStats stats={aboutStats} />

      {/* Origin / thesis */}
      <section className="border-t border-line py-[clamp(48px,8vh,88px)]">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <SectionHeader index="01" eyebrow="Why we exist" title="A lexer, made into a company." />
            </Reveal>
            <Reveal delay={80} className="self-end">
              <div className="max-w-[54ch] space-y-4 text-[length:var(--step-1)] leading-[1.5] text-ink-2">
                <p>
                  A lexer is a compiler&apos;s first pass: it reads raw source and resolves it into
                  precise tokens, the smallest units of meaning. That&apos;s the whole idea behind
                  CodeLexer. We take ambiguous business ambition and resolve it into systems that
                  are exact, buildable and durable.
                </p>
                <p>
                  We started because too much software is delivered by people who confuse activity
                  with progress. We wanted the opposite: small senior teams, ruthless clarity, and a
                  standard that doesn&apos;t bend under a deadline.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Principles */}
      <section className="border-t border-line py-[clamp(48px,8vh,88px)]">
        <Container>
          <Reveal>
            <SectionHeader index="02" eyebrow="How we work" title="Six principles we don't compromise." />
          </Reveal>
          <PrincipleGrid />
        </Container>
      </section>

      {/* Standards */}
      <section className="border-t border-line py-[clamp(48px,8vh,88px)]">
        <Container>
          <Reveal>
            <SectionHeader index="03" eyebrow="Standards" title="The bar enterprise and government require." />
          </Reveal>
          <Reveal>
            <StandardsRow standards={standards} />
            <p className="mt-4 max-w-[60ch] font-mono text-[0.72rem] text-ink-3">
              Standards we engineer to; specific certifications are scoped per engagement.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Footprint */}
      <section className="border-t border-line py-[clamp(48px,8vh,88px)]">
        <Container>
          <Reveal>
            <SectionHeader index="04" eyebrow="Footprint" title="Ten markets. One standard everywhere." />
          </Reveal>
          <Reveal>
            <FootprintGrid markets={markets} />
          </Reveal>
        </Container>
      </section>

      <CTABand />
    </>
  );
}

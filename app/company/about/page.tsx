import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { markets, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About, Engineers with taste, not a vendor",
  description:
    "CodeLexer is an elite software engineering company. Senior-only teams, architecture you see before we build, and a standard we don't compromise.",
  alternates: { canonical: "/company/about" },
};

const principles = [
  { t: "Resolve, don't guess", d: "We turn ambiguous ambition into precise, agreed specifications before anyone writes code, the lexer in our name, made into method." },
  { t: "Senior-only teams", d: "You work with engineers who've shipped at scale. No juniors billed as experts, no learning on your budget." },
  { t: "Architecture in the open", d: "You see the system's design, trade-offs and risks up front. No black boxes, no surprises at delivery." },
  { t: "Specificity over adjectives", d: "Named technologies, real numbers, measured outcomes. Competence is shown, not claimed." },
  { t: "Security is assumed", d: "We build as if the breach already happened. Compliance is a baseline, not a feature request." },
  { t: "Boring in production", d: "The highest compliment our software can earn is that you stop thinking about it. Reliability is the deliverable." },
];

const standards = ["SOC 2-aligned", "ISO 27001 practices", "GDPR", "HIPAA-aware", "PCI-DSS", "WCAG AA+ / 508"];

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

      <PageHero
        eyebrow="About CodeLexer"
        title={<>Engineers with taste. <span className="grad-ink">Not a vendor.</span></>}
        lede="We're an elite software engineering company. We take on the problems other teams call impossible, and ship them like they were inevitable."
      />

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
          <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.t} delay={(i % 3) * 60}>
                <div className="h-full rounded-[var(--r-lg)] border border-line bg-surface p-[22px]">
                  <span className="font-mono text-[0.72rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-[length:var(--step-1)] font-semibold">{p.t}</h3>
                  <p className="mt-2 text-[0.9rem] text-ink-2">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Standards */}
      <section className="border-t border-line py-[clamp(48px,8vh,88px)]">
        <Container>
          <Reveal>
            <SectionHeader index="03" eyebrow="Standards" title="The bar enterprise and government require." />
          </Reveal>
          <Reveal className="mt-8">
            <div className="flex flex-wrap gap-2.5">
              {standards.map((s) => (
                <span key={s} className="rounded-full border border-line bg-surface px-4 py-2 font-mono text-[0.8rem] text-ink-2">
                  {s}
                </span>
              ))}
            </div>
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
          <Reveal className="mt-8">
            <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--r-lg)] border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
              {markets.map((m) => (
                <li key={m} className="flex items-center gap-2.5 bg-surface px-4 py-5 text-[0.9rem] text-ink-2">
                  <span className="h-1.5 w-1.5 flex-none rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <CTABand />
    </>
  );
}

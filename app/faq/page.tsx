import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { CTABand } from "@/components/sections/CTABand";
import { faqGroups } from "@/content/faq";

export const metadata: Metadata = {
  title: "FAQ, How we engage",
  description:
    "Answers on how CodeLexer engages: model, timelines, security and compliance, and pricing.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((g) =>
      g.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      }))
    ),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow="FAQ"
        title={<>How we <span className="grad-ink">engage.</span></>}
        lede="The questions we're asked before the first call. If yours isn't here, just ask."
      />

      <Container>
        <div className="flex flex-col gap-10 pb-[clamp(40px,7vh,80px)]">
          {faqGroups.map((g) => (
            <Reveal key={g.group}>
              <div className="grid gap-5 lg:grid-cols-[200px_1fr]">
                <h2 className="font-mono text-[0.78rem] uppercase tracking-[0.1em] text-ink-3 lg:pt-2">
                  {g.group}
                </h2>
                <Accordion items={g.items} />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <CTABand />
    </>
  );
}

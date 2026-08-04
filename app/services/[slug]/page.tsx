import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTABand } from "@/components/sections/CTABand";
import { services } from "@/content/services";
import { serviceFaqs } from "@/content/faq";
import { site } from "@/content/site";
import { ProcessJourney } from "@/components/sections/ProcessJourney";
import { caseStudies } from "@/content/work";
import { serviceImageMap } from "@/lib/serviceImages";
import { CapabilityGrid, StackShowcase } from "@/components/services/ServiceSections";
import { serviceDetail } from "@/content/serviceDetail";
import { IndustryStats, ChallengeCards, ArchitectureFlow } from "@/components/industries/IndustrySections";

// Pre-render all ten hubs at build time.
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.seo.title,
    description: s.seo.description,
    keywords: s.seo.keywords,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: s.seo.title, description: s.seo.description },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const proof = caseStudies.filter((c) => c.services.includes(s.name));
  const detail = serviceDetail[s.slug];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.name,
        description: s.seo.description,
        provider: { "@type": "Organization", name: site.name, url: site.url },
        areaServed: "Global",
        url: `${site.url}/services/${s.slug}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: serviceFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Container>
        <div className="pt-[clamp(24px,5vh,48px)]">
          <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: s.name, href: `/services/${s.slug}` }]} />
        </div>
      </Container>

      <PageHero eyebrow={`Service · ${s.index}`} title={s.h1} lede={s.problem} image={serviceImageMap()[s.slug]}>
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <Button href="/contact" size="lg" arrow>Start a project</Button>
          <Button href="/work" variant="ghost" size="lg">See relevant work</Button>
        </div>
      </PageHero>

      {/* Stats band, the numbers up front */}
      {detail ? <IndustryStats stats={detail.stats} /> : null}

      {/* What we build */}
      <section id="capabilities" className="border-t border-line py-[clamp(48px,8vh,88px)]">
        <Container>
          <Reveal>
            <SectionHeader index="01" eyebrow="What we build" title="The full capability, not a menu." />
          </Reveal>
          <CapabilityGrid items={detail?.capabilities ?? s.subServices} />
        </Container>
      </section>

      {/* Challenges, the hard parts and how we take them on */}
      {detail ? <ChallengeCards pressures={detail.pressures} approach={detail.approach} /> : null}

      {/* Interactive architecture */}
      {detail ? <ArchitectureFlow nodes={detail.architecture} /> : null}

      {/* Stack */}
      <section className="border-t border-line py-[clamp(48px,8vh,88px)]">
        <Container>
          <Reveal>
            <SectionHeader index="02" eyebrow="Stack" title="The tools, chosen for the job." />
          </Reveal>
          <Reveal>
            <StackShowcase stack={s.stack} />
          </Reveal>
        </Container>
      </section>

      {/* How we approach it, the full journey experience */}
      <div className="border-t border-line">
        <ProcessJourney />
      </div>

      {/* Proof */}
      <section className="border-t border-line py-[clamp(48px,8vh,88px)]">
        <Container>
          <Reveal>
            <SectionHeader index="04" eyebrow="Proof" title="Where this discipline did the hard part." />
          </Reveal>
          {proof.length > 0 ? (
            <div className="mt-8 grid gap-3.5 lg:grid-cols-3">
              {proof.map((c) => (
                <Reveal key={c.slug}>
                  <Link href="/work" className="group flex h-full flex-col rounded-[var(--r-lg)] border border-line bg-surface p-[22px] transition-[transform,border-color] duration-300 hover:-translate-y-[3px] hover:border-line-2">
                    <span className="font-mono text-[0.72rem] text-ink-3">{c.industry}</span>
                    <h3 className="mt-3 text-[length:var(--step-1)] font-semibold">{c.outcome}</h3>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="mt-6">
              <p className="text-ink-2">
                Selected engagements in this discipline are being prepared for publication.{" "}
                <Link href="/work" className="text-accent hover:underline">See all work →</Link>
              </p>
            </Reveal>
          )}
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-line py-[clamp(48px,8vh,88px)]">
        <Container>
          <Reveal>
            <SectionHeader index="05" eyebrow="FAQ" title="How we engage." />
          </Reveal>
          <Reveal className="mt-8 max-w-[820px]">
            <Accordion items={serviceFaqs} />
          </Reveal>
        </Container>
      </section>

      <CTABand />
    </>
  );
}

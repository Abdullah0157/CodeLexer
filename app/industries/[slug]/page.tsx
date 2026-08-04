import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { IndustryArtDefs } from "@/components/industries/IndustryArt";
import {
  IndustryHero, IndustryStats, ChallengeCards, SolutionCards, ArchitectureFlow,
  TechChips, ProcessTimeline, ComplianceGrid, RelatedIndustries, IndustryCTA,
} from "@/components/industries/IndustrySections";
import { industryTiles } from "@/content/industriesGrid";
import { industryDetail } from "@/content/industryDetail";
import { industryPages } from "@/content/industryPages";

// Fixed-dark premium surface regardless of the site theme.
const darkScope = {
  "--bg": "#08090C", "--bg-1": "#0C0E13", "--bg-2": "#12151B", "--bg-3": "#171B23",
  "--ink": "#EEF1F6", "--ink-2": "#A7B0BF", "--ink-3": "#838C9C",
  "--line": "rgba(255,255,255,.08)", "--line-2": "rgba(255,255,255,.14)",
  "--accent": "#8B7CFF", "--accent-2": "#6E56F0", "--tok-kw": "#E07CC8", "--tok-str": "#7EE0B8",
  color: "#EEF1F6",
} as CSSProperties;

export function generateStaticParams() {
  return industryTiles.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = industryTiles.find((x) => x.slug === slug);
  if (!t) return {};
  return {
    title: `${t.name}, Industry`,
    description: `${t.name}: ${t.subtitle}. ${t.tagline}.`,
    alternates: { canonical: `/industries/${slug}` },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = industryTiles.find((x) => x.slug === slug);
  if (!t) notFound();
  const d = industryDetail[slug];
  const p = industryPages[slug];

  return (
    <div className="relative" style={darkScope}>
      <IndustryArtDefs />
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10" style={{ background: "radial-gradient(90vw 80vh at 60% 0%, #12132a, #08090C 68%)" }} />

      <IndustryHero
        n={t.n} name={t.name} subtitle={t.subtitle} tagline={t.tagline} chips={t.chips} slug={slug}
        headline={p?.headline ?? t.subtitle} statLine={p?.statLine ?? t.tagline} intro={d?.intro}
      />

      {p ? <IndustryStats stats={p.stats} /> : null}
      {d ? <ChallengeCards pressures={d.pressures} approach={d.approach} /> : null}
      {p ? <SolutionCards solutions={p.solutions} /> : null}
      {p ? <ArchitectureFlow nodes={p.architecture} /> : null}
      {p ? <TechChips tech={p.tech} /> : null}
      <ProcessTimeline />
      {p ? <ComplianceGrid items={p.security} /> : null}
      {p ? <RelatedIndustries slugs={p.related} /> : null}

      <IndustryCTA name={t.name} />
    </div>
  );
}

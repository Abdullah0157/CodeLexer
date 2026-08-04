import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { InsightsList } from "./InsightsList";
import { posts } from "@/content/posts";

export const metadata: Metadata = {
  title: "Insights, Written by the people who ship",
  description:
    "Engineering-led writing on AI, architecture, systems and the craft of shipping software that lasts.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const ordered = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={<>Written by the people who <span className="grad-ink">ship.</span></>}
        lede="Notes on AI, architecture and systems from the engineers doing the work, not a content team."
      />
      <Container>
        <div className="pb-[clamp(40px,7vh,80px)]">
          <InsightsList posts={ordered} />
        </div>
      </Container>
      <CTABand />
    </>
  );
}

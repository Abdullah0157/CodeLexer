import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { IndustryGrid } from "@/components/sections/IndustryGrid";

export const metadata: Metadata = {
  title: "Industries, We speak your domain",
  description:
    "Software engineering shaped by context: AI, FinTech, Healthcare, Government, e-commerce and more. The domain shapes the engineering.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={<>We speak your domain, not just your <span className="grad-ink">stack.</span></>}
        lede="Regulated data in FinTech and Healthcare. Real-time load in commerce. Compliance and accessibility in Government. The context shapes the engineering."
      />
      <IndustryGrid />
      <CTABand />
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { PortfolioGrid } from "@/components/work/PortfolioGrid";

export const metadata: Metadata = {
  title: "Work, Products, platforms & brands we've shipped",
  description:
    "Enterprise systems, AI platforms and premium brand experiences, real client work, live in production.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title={<>Proof you can <span className="grad-ink">click on.</span></>}
        lede="A cross-section of what we build, enterprise CRMs and HR systems, AI analytics platforms, and premium brand storefronts, each one live in production."
      />
      <PortfolioGrid />
      <CTABand />
    </>
  );
}

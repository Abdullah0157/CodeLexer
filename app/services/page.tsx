import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { ServiceCard } from "@/components/services/ServiceCard";
import { services } from "@/content/services";
import { serviceImageMap } from "@/lib/serviceImages";

export const metadata: Metadata = {
  title: "Services, Ten disciplines, one standard",
  description:
    "Software engineering, web, mobile, AI, cloud, security, design, data, consulting and managed IT, delivered by one team with one bar for quality.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const images = serviceImageMap();
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title={<>Ten disciplines. One <span className="grad-ink">engineering standard.</span></>}
        lede="From a single service to a full product org, we operate as one team with one bar for quality. Hover any card to look closer."
      />

      <Container>
        <div className="grid gap-5 pb-[clamp(40px,7vh,80px)] sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 60} className="h-full">
              <ServiceCard service={s} image={images[s.slug]} />
            </Reveal>
          ))}
        </div>
      </Container>

      <CTABand />
    </>
  );
}

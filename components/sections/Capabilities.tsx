import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";
import { services } from "@/content/services";
import { serviceImageMap } from "@/lib/serviceImages";

/** Capabilities, the 10 services as interactive, illustrated cards (3/row). */
export function Capabilities() {
  const images = serviceImageMap();
  return (
    <section id="capabilities" className="border-t border-line py-[clamp(52px,9vh,96px)]">
      <Container>
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="Capabilities"
            title="Ten disciplines. One engineering standard."
            sub="From a single service to a full product org, we operate as one team with one bar for quality. Hover any card to look closer."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 60} className="h-full">
              <ServiceCard service={s} image={images[s.slug]} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

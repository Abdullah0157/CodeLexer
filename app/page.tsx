import { Hero } from "@/components/sections/Hero";
import { MetricsGraphs } from "@/components/sections/MetricsGraphs";
import { Capabilities } from "@/components/sections/Capabilities";
import { Technologies } from "@/components/sections/Technologies";
import { ProcessJourney } from "@/components/sections/ProcessJourney";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Testimonials } from "@/components/sections/Testimonials";
import { Industries } from "@/components/sections/Industries";
import { Difference } from "@/components/sections/Difference";
import { GlobalReach } from "@/components/sections/GlobalReach";
import { CTABand } from "@/components/sections/CTABand";
import { site } from "@/content/site";

/** Organization + WebSite structured data (Volume II §06 SEO). */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      description: site.description,
      slogan: site.tagline,
    },
    {
      "@type": "WebSite",
      name: site.name,
      url: site.url,
      potentialAction: {
        "@type": "SearchAction",
        target: `${site.url}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <MetricsGraphs />
      <Capabilities />
      <Technologies />
      <ProcessJourney />
      <SelectedWork />
      <Testimonials />
      <Industries />
      <Difference />
      <GlobalReach />
      <CTABand />
    </>
  );
}

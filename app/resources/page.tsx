import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { resources } from "@/content/resources";

export const metadata: Metadata = {
  title: "Resources, Playbooks & guides",
  description:
    "Practical playbooks, checklists and guides from the CodeLexer engineering team: production AI, architecture reviews, zero-downtime migration and more.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title={<>The playbooks we actually <span className="grad-ink">use.</span></>}
        lede="Field-tested guides and checklists from our engagements. Take what's useful, the open ones are one click; the deeper playbooks we'll send you directly."
      />

      <Container>
        <div className="grid gap-3.5 pb-[clamp(40px,7vh,80px)] md:grid-cols-2">
          {resources.map((r, i) => (
            <Reveal key={r.slug} delay={(i % 2) * 70}>
              <div className="flex h-full flex-col rounded-[var(--r-lg)] border border-line bg-surface p-[22px]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-accent">{r.kind}</span>
                  {r.gated ? (
                    <span className="rounded-[5px] border border-line-2 px-[7px] py-[2px] font-mono text-[0.6rem] uppercase tracking-[0.08em] text-ink-3">
                      Request access
                    </span>
                  ) : null}
                </div>
                <h2 className="mt-3 text-[length:var(--step-1)] font-semibold">{r.title}</h2>
                <p className="mt-2 flex-1 text-[0.9rem] text-ink-2">{r.excerpt}</p>
                <Link
                  href={r.gated ? "/contact" : "/contact"}
                  className="mt-4 font-mono text-[0.8rem] text-accent hover:underline"
                >
                  {r.gated ? "Request the playbook →" : "Get the resource →"}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <CTABand />
    </>
  );
}

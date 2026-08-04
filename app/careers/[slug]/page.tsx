import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { roles } from "@/content/roles";
import { site } from "@/content/site";

export function generateStaticParams() {
  return roles.map((r) => ({ slug: r.slug }));
}

function getRole(slug: string) {
  return roles.find((r) => r.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const r = getRole(slug);
  if (!r) return {};
  return {
    title: `${r.title}, Careers`,
    description: r.body.slice(0, 155),
    alternates: { canonical: `/careers/${r.slug}` },
  };
}

export default async function RolePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = getRole(slug);
  if (!r) notFound();

  // JobPosting schema → eligible for Google Jobs.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: r.title,
    description: r.body,
    employmentType: r.type,
    hiringOrganization: { "@type": "Organization", name: site.name, sameAs: site.url },
    jobLocationType: "TELECOMMUTE",
    applicantLocationRequirements: { "@type": "Country", name: r.location },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Container>
        <div className="pt-[clamp(24px,5vh,48px)]">
          <Breadcrumbs items={[{ label: "Careers", href: "/careers" }, { label: r.title, href: `/careers/${r.slug}` }]} />
        </div>
      </Container>

      <PageHero eyebrow={`Careers · ${r.team}`} title={r.title}>
        <p className="mt-4 font-mono text-[0.8rem] text-ink-3">
          {r.location} · {r.type}
        </p>
      </PageHero>

      <Container>
        <div className="grid gap-10 border-t border-line pt-[clamp(32px,5vh,56px)] pb-[clamp(48px,8vh,88px)] lg:grid-cols-[1fr_260px]">
          <div className="max-w-[68ch]">
            <Reveal>
              <h2 className="text-[length:var(--step-2)] font-semibold">About the role</h2>
              <p className="mt-3 text-[length:var(--step-1)] leading-[1.5] text-ink-2">{r.body}</p>
            </Reveal>
            <Reveal className="mt-8">
              <h2 className="text-[length:var(--step-2)] font-semibold">How to apply</h2>
              <p className="mt-3 text-ink-2">
                Send us your best work and a note on a hard problem you shipped. No cover-letter
                theatre, we read for signal.
              </p>
              <div className="mt-6">
                <Button href={r.applyUrl} size="lg" arrow>Apply for this role</Button>
              </div>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[var(--r-lg)] border border-line bg-surface p-5">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ink-3">Other roles</span>
              <ul className="mt-3 flex flex-col gap-3">
                {roles.filter((x) => x.slug !== r.slug).slice(0, 4).map((x) => (
                  <li key={x.slug}>
                    <Link href={`/careers/${x.slug}`} className="text-[0.9rem] text-ink-2 hover:text-accent">
                      {x.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}

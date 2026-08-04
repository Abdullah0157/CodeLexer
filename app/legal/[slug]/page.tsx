import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { legalDocs } from "@/content/legal";
import { slugify } from "@/lib/slug";

export function generateStaticParams() {
  return legalDocs.map((d) => ({ slug: d.slug }));
}

function getDoc(slug: string) {
  return legalDocs.find((d) => d.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = getDoc(slug);
  if (!d) return {};
  return {
    title: d.title,
    description: d.intro,
    alternates: { canonical: `/legal/${d.slug}` },
    robots: { index: true, follow: true },
  };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = getDoc(slug);
  if (!d) notFound();

  return (
    <>
      <Container>
        <div className="pt-[clamp(24px,5vh,48px)]">
          <Breadcrumbs items={[{ label: "Legal", href: `/legal/${d.slug}` }, { label: d.title, href: `/legal/${d.slug}` }]} />
        </div>
      </Container>

      <PageHero eyebrow="Legal" title={d.title}>
        <p className="mt-4 font-mono text-[0.72rem] text-ink-3">
          Last updated{" "}
          {new Date(d.updated).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>
      </PageHero>

      <Container>
        <div className="grid gap-10 border-t border-line pt-[clamp(32px,5vh,56px)] pb-[clamp(48px,8vh,88px)] lg:grid-cols-[1fr_220px]">
          <article className="max-w-[72ch]">
            <p className="text-[length:var(--step-1)] leading-[1.6] text-ink-2">{d.intro}</p>

            <div className="mt-10 flex flex-col gap-9">
              {d.sections.map((s) => (
                <section key={s.heading} id={slugify(s.heading)} className="scroll-mt-24">
                  <h2 className="text-[length:var(--step-2)] font-semibold">{s.heading}</h2>
                  <div className="mt-3 flex flex-col gap-3">
                    {s.body.map((para, i) => (
                      <p key={i} className="leading-[1.7] text-ink-2">{para}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <p className="mt-12 border-t border-line pt-6 font-mono text-[0.72rem] text-ink-3">
              This document is a starting draft, have qualified counsel review it for your
              jurisdictions before relying on it.
            </p>
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ink-3">On this page</span>
            <nav className="mt-3 flex flex-col gap-2" aria-label="Table of contents">
              {d.sections.map((s) => (
                <Link key={s.heading} href={`#${slugify(s.heading)}`} className="text-[0.86rem] text-ink-2 hover:text-accent">
                  {s.heading}
                </Link>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ink-3">Other documents</span>
              {legalDocs.filter((x) => x.slug !== d.slug).map((x) => (
                <Link key={x.slug} href={`/legal/${x.slug}`} className="text-[0.86rem] text-ink-2 hover:text-accent">
                  {x.title}
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}

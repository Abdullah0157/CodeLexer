import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { PostBody } from "@/components/blog/PostBody";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { posts } from "@/content/posts";
import { slugify } from "@/lib/slug";
import { site } from "@/content/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/insights/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.date },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  const toc = p.blocks.filter((b) => b.type === "h2") as { type: "h2"; text: string }[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    author: { "@type": "Organization", name: p.author },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Container>
        <div className="pt-[clamp(24px,5vh,48px)]">
          <Breadcrumbs items={[{ label: "Insights", href: "/insights" }, { label: p.title, href: `/insights/${p.slug}` }]} />
        </div>
      </Container>

      <PageHero eyebrow={`Insights · ${p.tags[0] ?? "Article"}`} title={p.title}>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {p.tags.map((t) => <Chip key={t}>{t}</Chip>)}
          <span className="font-mono text-[0.72rem] text-ink-3">
            {new Date(p.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} · {p.readingTime}
          </span>
        </div>
      </PageHero>

      <Container>
        <div className="grid gap-10 border-t border-line pt-[clamp(32px,5vh,56px)] pb-[clamp(48px,8vh,88px)] lg:grid-cols-[1fr_220px]">
          <article className="max-w-[68ch]">
            <PostBody blocks={p.blocks} />

            <div className="mt-12 border-t border-line pt-8">
              <Button href="/insights" variant="ghost" arrow>All insights</Button>
            </div>
          </article>

          {toc.length > 0 ? (
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ink-3">On this page</span>
              <nav className="mt-3 flex flex-col gap-2" aria-label="Table of contents">
                {toc.map((h) => (
                  <Link key={h.text} href={`#${slugify(h.text)}`} className="text-[0.86rem] text-ink-2 hover:text-accent">
                    {h.text}
                  </Link>
                ))}
              </nav>
            </aside>
          ) : null}
        </div>
      </Container>
    </>
  );
}

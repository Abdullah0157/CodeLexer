import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import * as Lucide from "lucide-react";
import { Check, ArrowUpRight, ArrowLeft, Quote, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { techIconMap } from "@/lib/portfolioTechIcons";
import { caseStudies, getCaseStudy } from "@/content/caseStudies";
import { portfolioProjects } from "@/content/portfolio";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return {
    title: `${cs.name}, Case study`,
    description: cs.tagline,
    alternates: { canonical: `/work/${slug}` },
  };
}

function FeatureIcon({ name }: { name: string }) {
  const Cmp = (Lucide as unknown as Record<string, React.ComponentType<{ size?: number }>>)[name] ?? Lucide.Sparkles;
  return <Cmp size={20} />;
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const card = portfolioProjects.find((p) => p.slug === slug);
  const image = card?.image;
  const meta = ([
    ["Industry", cs.industry],
    ["Client", cs.client],
    ["Timeline", cs.duration],
    ["Year", cs.year],
  ] as const).filter(([, v]) => v);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-[clamp(40px,7vh,84px)] pb-[clamp(28px,5vh,52px)]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
          <div className="blob-a absolute left-[-6%] top-[-20%] h-[420px] w-[420px] rounded-full opacity-45 blur-[110px]"
            style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 42%, transparent), transparent 70%)" }} />
          <div className="blob-b absolute right-[-4%] top-[6%] h-[360px] w-[360px] rounded-full opacity-35 blur-[110px]"
            style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--tok-kw) 34%, transparent), transparent 70%)" }} />
        </div>

        <Container className="relative z-[1]">
          <Link href="/work" className="inline-flex items-center gap-2 font-mono text-[0.76rem] text-ink-3 transition-colors hover:text-accent">
            <ArrowLeft size={14} /> All work
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            <div>
              <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent">{cs.industry}</span>
              <h1 className="mt-3 text-[length:var(--step-4)] font-semibold leading-[1.05]">{cs.name}</h1>
              <p className="mt-4 max-w-[52ch] text-[length:var(--step-1)] leading-[1.5] text-ink-2">{cs.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {cs.tags.map((t) => (
                  <span key={t} className="rounded-full border border-line bg-inset px-3 py-1 font-mono text-[0.68rem] text-ink-2">{t}</span>
                ))}
              </div>
              {cs.liveUrl ? (
                <div className="mt-7">
                  <a href={cs.liveUrl} target="_blank" rel="noreferrer"
                    className="btn-sheen inline-flex items-center gap-2 rounded-[var(--r-sm)] bg-accent-2 px-5 py-3 font-mono text-[0.82rem] text-white transition-transform hover:-translate-y-0.5">
                    Visit live site <ArrowUpRight size={15} />
                  </a>
                </div>
              ) : null}
            </div>

            {image ? (
              <div className="relative aspect-[16/11] overflow-hidden rounded-[var(--r-xl)] border border-line shadow-[0_40px_100px_-40px_var(--accent)]">
                <Image src={image} alt={cs.name} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover object-top" priority quality={85} />
              </div>
            ) : null}
          </div>

          {/* Meta strip */}
          <dl className="mt-10 grid grid-cols-2 gap-3.5 md:grid-cols-4">
            {meta.map(([k, v]) => (
              <div key={k} className="rounded-[var(--r-card)] border border-line bg-surface p-4">
                <dt className="font-mono text-[0.66rem] uppercase tracking-[0.08em] text-ink-3">{k}</dt>
                <dd className="mt-1 font-display text-[0.98rem] font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Challenge + Goals */}
      <section className="border-t border-line py-[clamp(40px,7vh,76px)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <Reveal>
              <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent">The challenge</span>
              <p className="mt-4 text-[length:var(--step-1)] leading-[1.6] text-ink-2">{cs.challenge}</p>
            </Reveal>
            <Reveal delay={80}>
              <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent">Goals</span>
              <ul className="mt-4 space-y-2.5">
                {cs.goals.map((g) => (
                  <li key={g} className="flex items-start gap-2.5 text-[0.92rem] text-ink-2">
                    <span className="mt-0.5 grid h-4 w-4 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_22%,transparent)] text-accent">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {g}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Solution */}
      <section className="border-t border-line py-[clamp(40px,7vh,76px)]">
        <Container>
          <Reveal>
            <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent">Our solution</span>
            <p className="mt-4 max-w-[70ch] text-[length:var(--step-2)] leading-[1.4] text-ink">{cs.solution}</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {cs.solutionPoints.map((p, i) => (
              <Reveal key={p} delay={(i % 2) * 70}>
                <div className="flex h-full items-start gap-3 rounded-[var(--r-lg)] border border-line bg-surface p-5">
                  <span className="font-mono text-[0.8rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-[0.92rem] leading-relaxed text-ink-2">{p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Technologies */}
      <section className="border-t border-line py-[clamp(40px,7vh,76px)]">
        <Container>
          <Reveal><span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent">Technology</span></Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cs.technologies.map((group, gi) => (
              <Reveal key={group.category} delay={(gi % 4) * 60}>
                <div className="rounded-[var(--r-lg)] border border-line bg-surface p-5">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-3">{group.category}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((t) => {
                      const Icon = techIconMap[t] ?? Lucide.Code2;
                      return (
                        <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-inset px-2.5 py-1 text-[0.72rem] text-ink-2">
                          <Icon size={12} className="text-accent" /> {t}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Features */}
      {cs.features?.length ? (
        <section className="border-t border-line py-[clamp(40px,7vh,76px)]">
          <Container>
            <Reveal><span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent">What we built</span></Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cs.features.map((f, i) => (
                <Reveal key={f.title} delay={(i % 3) * 60}>
                  <div className="flex h-full flex-col rounded-[var(--r-lg)] border border-line bg-surface p-5">
                    <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] text-accent">
                      <FeatureIcon name={f.icon} />
                    </span>
                    <h3 className="mt-4 text-[length:var(--step-1)] font-semibold">{f.title}</h3>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">{f.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* Results */}
      {cs.results?.length ? (
        <section className="border-t border-line py-[clamp(40px,7vh,76px)]">
          <Container>
            <Reveal><span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent">Results</span></Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {cs.results.map((r, i) => (
                <Reveal key={r.metric} delay={(i % 4) * 60}>
                  <div className="rounded-[var(--r-lg)] border border-line bg-surface p-5">
                    <TrendingUp size={16} className="text-accent" />
                    <p className="mt-3 grad-ink font-display text-[length:var(--step-3)] font-semibold tabular">{r.value}</p>
                    <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.06em] text-ink-3">{r.metric}</p>
                    <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-2">{r.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* Testimonial */}
      {cs.testimonial ? (
        <section className="border-t border-line py-[clamp(40px,7vh,76px)]">
          <Container>
            <Reveal>
              <figure className="mx-auto max-w-[760px] text-center">
                <Quote size={30} className="mx-auto text-accent" />
                <blockquote className="mt-5 text-[length:var(--step-2)] font-medium leading-[1.4] text-ink">
                  &ldquo;{cs.testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-[0.9rem] text-ink-2">
                  <span className="font-semibold text-ink">{cs.testimonial.name}</span>, {cs.testimonial.title}, {cs.testimonial.company}
                </figcaption>
              </figure>
            </Reveal>
          </Container>
        </section>
      ) : null}

      <CTABand />
    </>
  );
}

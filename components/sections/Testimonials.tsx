import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/content/testimonials";

function Stars({ n }: { n: number }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill={i < n ? "#E8B266" : "var(--line-2)"} aria-hidden>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Testimonials, Google-review-style social proof. Content is
 * PLACEHOLDER and the section is badged "Sample" until real,
 * permissioned client reviews replace it.
 */
export function Testimonials() {
  return (
    <section className="border-t border-line py-[clamp(52px,9vh,96px)]">
      <Container>
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="What clients say"
            title="Reviewed by the people we build for."
            sub="Verified reviews from engagement leads and founders."
          />
          <span className="mt-3 inline-block rounded-[6px] border border-line-2 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-3">
            Sample, replace with your verified reviews
          </span>
        </Reveal>

        <div className="mt-9 grid gap-3.5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={(i % 3) * 70}>
              <figure className="flex h-full flex-col rounded-[var(--r-lg)] border border-line bg-surface p-[22px]">
                <div className="flex items-center justify-between">
                  <Stars n={t.stars} />
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden className="opacity-70">
                    <path fill="#4285F4" d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-2 3.2-4.9 3.2-7.8z" />
                    <path fill="#34A853" d="M12 23c2.9 0 5.4-1 7.2-2.7l-3.6-2.7c-1 .7-2.3 1.1-3.6 1.1-2.8 0-5.1-1.9-6-4.4H2.3v2.8A11 11 0 0 0 12 23z" />
                    <path fill="#FBBC05" d="M6 14.3a6.6 6.6 0 0 1 0-4.2V7.3H2.3a11 11 0 0 0 0 9.8L6 14.3z" />
                    <path fill="#EA4335" d="M12 5.5c1.6 0 3 .5 4.1 1.6l3.1-3.1A11 11 0 0 0 2.3 7.3L6 10.1c.9-2.6 3.2-4.6 6-4.6z" />
                  </svg>
                </div>

                <blockquote className="mt-4 flex-1 text-[0.94rem] leading-[1.6] text-ink-2">
                  “{t.quote}”
                </blockquote>

                <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <span
                    aria-hidden
                    className="grid h-10 w-10 flex-none place-items-center rounded-full font-mono text-[0.8rem] font-semibold text-white"
                    style={{ background: "linear-gradient(150deg, var(--accent), var(--tok-kw))" }}
                  >
                    {t.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[0.9rem] font-semibold text-ink">{t.name}</span>
                    <span className="block truncate font-mono text-[0.72rem] text-ink-3">
                      {t.role} · {t.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

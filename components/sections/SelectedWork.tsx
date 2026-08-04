import Link from "next/link";
import Image from "next/image";
import { ArrowRight, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { portfolioProjects } from "@/content/portfolio";

/** SelectedWork, three flagship, real client engagements. */
export function SelectedWork() {
  const flagships = portfolioProjects
    .filter((p) => ["the-lead-hub", "oraclon", "elite-techlogix-hrm"].includes(p.slug))
    .slice(0, 3);

  return (
    <section id="work" className="border-t border-line py-[clamp(52px,9vh,96px)]">
      <Container>
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Selected work"
            title="Proof, not adjectives."
            sub="A few of the products and platforms we've shipped into production."
          />
        </Reveal>

        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {flagships.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 70}>
              <Link
                href={`/work/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[var(--r-lg)] border border-line bg-surface transition-[transform,border-color] duration-300 hover:-translate-y-[3px] hover:border-line-2"
              >
                <div className="relative h-[170px] w-full overflow-hidden">
                  <Image src={p.image} alt={p.name} fill sizes="(max-width:1024px) 100vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105" quality={80} />
                </div>
                <div className="flex flex-1 flex-col p-[22px]">
                  <span className="font-mono text-[0.72rem] text-ink-3">{p.industry}</span>
                  <h3 className="mt-2 text-[length:var(--step-1)] font-semibold">{p.name}</h3>
                  <p className="mt-2 flex-1 text-[0.88rem] text-ink-2">{p.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-accent">
                    <TrendingUp size={14} />
                    <span className="text-[0.8rem] font-semibold">{p.result}</span>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[0.76rem] text-ink-2 transition-colors group-hover:text-accent">
                    Case study <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-9">
          <Button href="/work" variant="ghost" arrow>View all work</Button>
        </Reveal>
      </Container>
    </section>
  );
}

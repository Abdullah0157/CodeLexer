import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { RoleList } from "./RoleList";
import { roles } from "@/content/roles";

export const metadata: Metadata = {
  title: "Careers, We hire people we'd want to be reviewed by",
  description:
    "Join CodeLexer. Senior-only teams, hard problems, remote-first, and a code culture that's real. Open engineering, AI, design and security roles.",
  alternates: { canonical: "/careers" },
};

const values = [
  { t: "Small teams, big problems", d: "No layers to hide in. Your work ships and your name is on it." },
  { t: "Remote, senior, async", d: "We hire for judgment and hire globally. Overlap where it matters, autonomy the rest of the time." },
  { t: "Craft is the culture", d: "Reviews that make you better. Time to do it right. Taste treated as a skill, not a luxury." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={<>We hire people we&apos;d want to be <span className="grad-ink">reviewed by.</span></>}
        lede="Small senior teams, hard engineering, and a bar we hold each other to. If you've been the person others rely on, you'll recognise the room."
      />

      {/* Values */}
      <section className="border-t border-line py-[clamp(48px,8vh,88px)]">
        <Container>
          <div className="grid gap-3.5 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 70}>
                <div className="h-full rounded-[var(--r-lg)] border border-line bg-surface p-[22px]">
                  <h2 className="text-[length:var(--step-1)] font-semibold">{v.t}</h2>
                  <p className="mt-2 text-[0.9rem] text-ink-2">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Open roles */}
      <section id="roles" className="border-t border-line py-[clamp(48px,8vh,88px)]">
        <Container>
          <Reveal>
            <SectionHeader index="01" eyebrow="Open roles" title="Where we're hiring." />
          </Reveal>
          <Reveal className="mt-8">
            <RoleList roles={roles} />
          </Reveal>
        </Container>
      </section>

      <CTABand />
    </>
  );
}

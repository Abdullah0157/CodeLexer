import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Difference, the "not an agency" manifesto. Quiet and confident. */
export function Difference() {
  return (
    <section className="border-t border-line py-[clamp(52px,9vh,96px)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <Eyebrow>The difference</Eyebrow>
            <h2 className="mt-4 max-w-[16ch] text-[length:var(--step-3)] font-semibold">
              We are not an agency. We are an{" "}
              <span className="grad-ink">engineering company.</span>
            </h2>
          </Reveal>
          <Reveal delay={80} className="self-end">
            <p className="max-w-[52ch] text-[length:var(--step-1)] leading-[1.5] text-ink-2">
              No account managers relaying messages to a hidden team. You work directly with the
              engineers who ship your system, and who&apos;ll still be reachable when it needs to
              scale.
            </p>
            <ul className="mt-6 flex flex-col gap-2.5">
              {[
                "Senior-only teams. No juniors billed as experts.",
                "Architecture you see before we write a line of code.",
                "Specificity over adjectives, real tech, real numbers.",
              ].map((line) => (
                <li key={line} className="relative pl-5 text-[0.94rem] text-ink-2">
                  <span className="absolute left-0 font-mono text-accent">›</span>
                  {line}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

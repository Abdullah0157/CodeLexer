import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/** CTABand, the closing conversion moment. One goal, no distractions. */
export function CTABand() {
  return (
    <section className="border-t border-line py-[clamp(64px,12vh,120px)]">
      <Container>
        <Reveal className="mx-auto max-w-[720px] text-center">
          <h2 className="mx-auto max-w-[16ch] text-[length:var(--step-4)] font-semibold">
            Let&apos;s build something that{" "}
            <span className="grad-ink">outlasts the roadmap.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-[length:var(--step-1)] text-ink-2">
            Tell us the problem other teams called impossible.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Button href="/contact" size="lg" arrow>Start a project</Button>
            <Button href="/contact#call" variant="ghost" size="lg">
              Book a 30-min scoping call
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

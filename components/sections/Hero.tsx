import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { RotatingHeadline } from "@/components/ui/RotatingHeadline";

/**
 * Hero, the 2-second test. Static text + poster is the LCP element
 * (the Lexer Field 3D is a Phase-3 enhancement mounted after paint).
 */
export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-[clamp(56px,11vh,120px)] pb-[clamp(40px,7vh,70px)]">
      {/* Poster, always present, the LCP-safe base and the fallback
          whenever the 3D field is gated off. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute right-[-4%] top-[-8%] h-[70%] w-[56%] rounded-full opacity-40 blur-[100px]"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 26%, transparent), transparent 70%)" }}
        />
        <div
          className="absolute right-[10%] top-[18%] h-[48%] w-[38%] rounded-full opacity-30 blur-[100px]"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--tok-kw) 22%, transparent), transparent 70%)" }}
        />
      </div>

      {/* 3D Lexer Field, mounts on top only when capability allows. */}
      <HeroCanvas />

      {/* Readability veil, keeps text crisp over the field on the left. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ background: "linear-gradient(100deg, var(--bg) 18%, color-mix(in srgb, var(--bg) 30%, transparent) 52%, transparent 78%)" }}
      />

      <Container className="relative z-[2]">
        <div className="max-w-[760px]">
          <Eyebrow>Global software engineering company</Eyebrow>

          <RotatingHeadline className="mt-5" />

          <p className="mt-6 max-w-[62ch] text-[length:var(--step-1)] leading-[1.5] text-ink-2">
            Products, platforms, AI systems and enterprise solutions, architected in the US, UK,
            EU and GCC. Complex engineering, elegant execution.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button href="/contact" size="lg" arrow>
              Start a project
            </Button>
            <Button href="/work" variant="ghost" size="lg">
              See our work
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

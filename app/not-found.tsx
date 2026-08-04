import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "404, Unresolved reference",
  robots: { index: false, follow: false },
};

/**
 * 404, an on-brand compiler error. The lexer couldn't resolve the
 * token; we route back to safety. Personality without breaking trust.
 */
export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center py-20">
      <Container>
        <div className="mx-auto max-w-[640px] text-center">
          <Eyebrow line={false}>Error · 404</Eyebrow>

          <div className="mx-auto mt-6 max-w-[520px] overflow-x-auto rounded-[var(--r-card)] border border-line bg-surface p-5 text-left font-mono text-[0.86rem] shadow-[0_30px_80px_-50px_var(--accent)]">
            <div>
              <span className="select-none pr-4 text-ink-3">1</span>
              <span className="text-tok-kw">const</span>{" "}
              <span className="text-ink">page</span>{" "}
              <span className="text-tok-op">=</span>{" "}
              <span className="text-tok-fn">CodeLexer</span>
              <span className="text-tok-op">.</span>
              <span className="text-tok-fn">resolve</span>
              <span className="text-tok-op">(</span>
              <span className="text-tok-str">request.path</span>
              <span className="text-tok-op">);</span>
            </div>
            <div className="mt-1">
              <span className="select-none pr-4 text-ink-3">2</span>
              <span className="text-crit">{"// ✗ UnresolvedReference: token not found"}</span>
            </div>
          </div>

          <h1 className="mt-8 text-[length:var(--step-3)] font-semibold">
            This page didn&apos;t <span className="grad-ink">compile.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[44ch] text-ink-2">
            The address you followed doesn&apos;t resolve to anything we&apos;ve shipped. Let&apos;s
            get you back to solid ground.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Button href="/" size="lg" arrow>Back to home</Button>
            <Button href="/contact" variant="ghost" size="lg">Start a project</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

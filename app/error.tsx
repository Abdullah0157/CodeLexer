"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";

/**
 * 500, calm, not clever. An unexpected exception threw; we own it,
 * offer a retry and a direct line. `reset` re-renders the segment.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Hook a real logger (Sentry etc.) here in P5.
    console.error(error);
  }, [error]);

  return (
    <section className="grid min-h-[70vh] place-items-center py-20">
      <Container>
        <div className="mx-auto max-w-[560px] text-center">
          <Eyebrow line={false}>Error · 500</Eyebrow>
          <h1 className="mt-6 text-[length:var(--step-3)] font-semibold">
            Something broke on <span className="grad-ink">our end.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[44ch] text-ink-2">
            An unexpected exception was thrown. It&apos;s logged and we&apos;ll look at it. You can
            retry, or reach us directly and we&apos;ll sort it out.
          </p>
          {error.digest ? (
            <p className="mt-3 font-mono text-[0.72rem] text-ink-3">ref: {error.digest}</p>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Button onClick={() => reset()} size="lg" arrow>Try again</Button>
            <Button href="/contact" variant="ghost" size="lg">Contact us</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

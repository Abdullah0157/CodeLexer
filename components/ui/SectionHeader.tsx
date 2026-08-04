import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

/**
 * SectionHeader, the consistent index + heading + sub pattern used
 * across every section. The numbered index is earned: sections are a
 * real reference sequence (the lexer/token motif), not decoration.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  sub,
  className,
}: {
  index?: string;
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-4 gap-y-2", className)}>
      {index ? (
        <span className="font-mono text-[0.8rem] tracking-wide text-accent">{index}</span>
      ) : null}
      <div className="min-w-0 flex-1">
        {eyebrow ? <Eyebrow className="mb-3">{eyebrow}</Eyebrow> : null}
        <h2 className="text-[length:var(--step-3)] font-semibold">{title}</h2>
        {sub ? (
          <p className="mt-3 max-w-[70ch] text-[length:var(--step-1)] text-ink-2">{sub}</p>
        ) : null}
      </div>
    </div>
  );
}

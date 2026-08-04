import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Eyebrow, the mono label voice. Optional accent lead line. */
export function Eyebrow({
  children,
  line = true,
  className,
}: {
  children: ReactNode;
  line?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-mono text-[0.74rem] uppercase tracking-[0.16em] text-ink-3",
        line && "eyebrow-line",
        className
      )}
    >
      {children}
    </span>
  );
}

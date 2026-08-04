import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Container, max-width reading frame with fluid gutters. */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[var(--container)] px-[clamp(18px,4vw,40px)]",
        className
      )}
    >
      {children}
    </div>
  );
}

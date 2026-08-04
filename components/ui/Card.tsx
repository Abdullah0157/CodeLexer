import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Card, surface + hairline with a 3px lift and border-brighten on
 * hover. When `href` is set the whole card is a stretched link (no
 * nested interactives, keeps it keyboard- and screen-reader-clean).
 */
export function Card({
  children,
  href,
  glass = false,
  interactive = true,
  className,
}: {
  children: ReactNode;
  href?: string;
  glass?: boolean;
  interactive?: boolean;
  className?: string;
}) {
  const classes = cn(
    "relative rounded-[var(--r-lg)] border border-line p-[22px] transition-[transform,border-color,background] duration-300",
    glass
      ? "bg-[color-mix(in_srgb,var(--bg-1)_60%,transparent)] backdrop-blur-[10px] border-line-2 shadow-[var(--e1)]"
      : "bg-surface",
    interactive && "hover:-translate-y-[3px] hover:border-line-2",
    href && "group focus-within:border-accent",
    className
  );

  if (href) {
    return (
      <div className={classes}>
        {children}
        <Link
          href={href}
          className="absolute inset-0 rounded-[var(--r-lg)]"
          aria-label="Read more"
        />
      </div>
    );
  }
  return <div className={classes}>{children}</div>;
}

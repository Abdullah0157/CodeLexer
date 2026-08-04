import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "link";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center gap-2.5 font-mono tracking-[0.02em] rounded-[var(--r-sm)] border transition-[transform,box-shadow,background,border-color] duration-[180ms] ease-[var(--ease-expo)] active:translate-y-px focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2";

const sizes: Record<Size, string> = {
  sm: "text-[0.78rem] px-4 py-2",
  md: "text-[0.82rem] px-5 py-3",
  lg: "text-[0.9rem] px-6 py-3.5",
};

const variants: Record<Variant, string> = {
  primary:
    "btn-sheen bg-accent-2 text-white border-transparent shadow-[0_12px_34px_-14px_var(--accent)] hover:-translate-y-0.5 hover:shadow-[0_18px_46px_-14px_var(--accent)]",
  ghost:
    "bg-transparent text-ink border-line-2 hover:bg-inset hover:border-accent",
  link: "bg-transparent border-transparent text-accent px-0 py-0 hover:opacity-80",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
  onClick?: MouseEventHandler<HTMLElement>;
};

/**
 * Button, renders an <a>/Link when `href` is set, else a <button>.
 * Never a styled div. Magnetic pull + cursor interplay come later
 * (Phase 3) via a wrapping motion component; the visual grammar is here.
 */
export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  arrow = false,
  type = "button",
  ...rest
}: CommonProps & {
  href?: string;
  type?: "button" | "submit";
}) {
  const classes = cn(base, sizes[size], variants[variant], className);
  const content = (
    <>
      {children}
      {arrow ? (
        <span aria-hidden className="transition-transform duration-200 group-hover/btn:translate-x-1">
          →
        </span>
      ) : null}
    </>
  );

  if (href) {
    const external = href.startsWith("http");
    if (external) {
      return (
        <a
          href={href}
          className={cn("group/btn", classes)}
          target="_blank"
          rel="noreferrer"
          {...rest}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cn("group/btn", classes)} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={cn("group/btn", classes)} {...rest}>
      {content}
    </button>
  );
}

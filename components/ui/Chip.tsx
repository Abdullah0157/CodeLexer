import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Token = "neutral" | "fn" | "str" | "num" | "kw";

const tokenBorder: Record<Token, string> = {
  neutral: "border-line text-ink-2",
  fn: "border-[color-mix(in_srgb,var(--tok-fn)_40%,transparent)] text-tok-fn",
  str: "border-[color-mix(in_srgb,var(--tok-str)_40%,transparent)] text-tok-str",
  num: "border-[color-mix(in_srgb,var(--tok-num)_40%,transparent)] text-tok-num",
  kw: "border-[color-mix(in_srgb,var(--tok-kw)_40%,transparent)] text-tok-kw",
};

/**
 * Chip, the atomic token unit. Tech stacks, metrics, filters, tags.
 * The `token` prop tints the border with a syntax-highlight hue,
 * exactly as a code editor would, the one place the syntax palette
 * is allowed to appear.
 */
export function Chip({
  children,
  token = "neutral",
  className,
}: {
  children: ReactNode;
  token?: Token;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap rounded-full border bg-inset px-2.5 py-[5px] font-mono text-[0.72rem]",
        tokenBorder[token],
        className
      )}
    >
      {children}
    </span>
  );
}

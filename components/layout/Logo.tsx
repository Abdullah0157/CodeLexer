import Image from "next/image";
import { cn } from "@/lib/cn";

const VARIANTS = {
  full: { src: "/brand/codelexer-logo-violet.png", w: 856, h: 772 }, // full lockup, solid dark violet
  mark: { src: "/brand/codelexer-c-violet.png", w: 599, h: 499 }, // the dotted-C only, solid dark violet
} as const;

/**
 * Logo, the CodeLexer brand, recoloured to the violet theme and made
 * transparent. `full` is the stacked lockup (loader / footer); `mark`
 * is just the dotted C (nav, tight spots). Height-driven sizing keeps
 * the aspect ratio.
 */
export function Logo({
  variant = "full",
  className,
  priority = false,
}: {
  variant?: keyof typeof VARIANTS;
  className?: string;
  priority?: boolean;
}) {
  const v = VARIANTS[variant];
  return (
    <Image
      src={v.src}
      alt="CodeLexer, Engineering the future"
      width={v.w}
      height={v.h}
      priority={priority}
      className={cn("w-auto", className)}
    />
  );
}

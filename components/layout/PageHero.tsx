import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * PageHero, the shared interior-page header. Now with drifting gradient
 * orbs behind the title (ambient life on every page) and an optional
 * floating illustration on the right.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  image?: string;
  children?: ReactNode;
}) {
  const text = (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-5 max-w-[20ch] text-[length:var(--step-4)] font-semibold">{title}</h1>
      {lede ? (
        <p className="mt-6 max-w-[60ch] text-[length:var(--step-1)] leading-[1.5] text-ink-2">{lede}</p>
      ) : null}
      {children}
    </div>
  );

  return (
    <section className="relative overflow-hidden pt-[clamp(48px,9vh,104px)] pb-[clamp(28px,5vh,52px)]">
      {/* Ambient drifting orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        <div className="blob-a absolute left-[-8%] top-[-24%] h-[440px] w-[440px] rounded-full opacity-50 blur-[110px]"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 42%, transparent), transparent 70%)" }} />
        <div className="blob-b absolute right-[-6%] top-[8%] h-[380px] w-[380px] rounded-full opacity-40 blur-[110px]"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--tok-kw) 36%, transparent), transparent 70%)" }} />
      </div>

      <Container className="relative z-[1]">
        {image ? (
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            {text}
            <div className="hidden lg:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" className="floaty h-[300px] w-auto object-contain drop-shadow-[0_20px_60px_color-mix(in_srgb,var(--accent)_40%,transparent)]" />
            </div>
          </div>
        ) : (
          text
        )}
      </Container>
    </section>
  );
}

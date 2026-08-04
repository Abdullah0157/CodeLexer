import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

/**
 * Stats, "by the numbers". Definitional facts about how we operate
 * (markets, disciplines, industries, uptime target), animated on
 * scroll. Deliberately not fabricated client-outcome counts.
 */
const stats = [
  { value: 10, suffix: "", label: "Global markets" },
  { value: 10, suffix: "", label: "Engineering disciplines" },
  { value: 12, suffix: "", label: "Industries served" },
  { value: 99.99, decimals: 2, suffix: "%", label: "Uptime we engineer to" },
];

export function Stats() {
  return (
    <section className="border-t border-line py-[clamp(48px,8vh,88px)]">
      <Container>
        <div className="grid gap-px overflow-hidden rounded-[var(--r-xl)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 70}>
              <div className="h-full bg-surface p-7">
                <div className="grad-ink font-display text-[length:var(--step-4)] font-semibold leading-none">
                  <AnimatedCounter value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
                </div>
                <div className="mt-3 font-mono text-[0.74rem] uppercase tracking-[0.08em] text-ink-3">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

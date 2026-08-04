import { Compass, PencilRuler, Code2, TrendingUp, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const icons: LucideIcon[] = [Compass, PencilRuler, Code2, TrendingUp];

type Step = { k: string; d: string };

/**
 * ProcessSteps, the delivery lifecycle as a premium vertical stepper:
 * a connecting line through glowing icon nodes, number, label and
 * description. Static (always visible), the same visual language as the
 * homepage journey rail, reusable on any page.
 */
export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <div className="relative mx-auto mt-10 max-w-[760px]">
      {steps.map((step, i) => {
        const Icon = icons[i % icons.length];
        const last = i === steps.length - 1;
        return (
          <Reveal key={step.k} delay={i * 80}>
            <div className="relative flex items-start gap-5 pb-10 last:pb-0">
              {/* connector to next node */}
              {!last ? (
                <span
                  aria-hidden
                  className="absolute left-[27px] top-[58px] bottom-[-8px] w-[2px] rounded"
                  style={{ background: "linear-gradient(var(--accent), color-mix(in srgb, var(--accent) 20%, transparent))" }}
                />
              ) : null}

              {/* icon node */}
              <span
                className="relative z-[1] grid h-14 w-14 flex-none place-items-center rounded-full border text-white"
                style={{
                  borderColor: "var(--accent)",
                  background: "linear-gradient(135deg, color-mix(in srgb, var(--accent) 28%, transparent), color-mix(in srgb, var(--accent-2) 20%, transparent))",
                  boxShadow: "0 0 26px -4px var(--accent)",
                }}
              >
                <Icon size={20} strokeWidth={1.8} className="text-accent" aria-hidden />
              </span>

              {/* content */}
              <div className="pt-1">
                <span className="font-mono text-[0.72rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 font-display text-[length:var(--step-2)] font-semibold leading-tight">{step.k}</h3>
                <p className="mt-2 max-w-[54ch] text-[0.95rem] leading-[1.55] text-ink-2">{step.d}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

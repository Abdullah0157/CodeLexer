import type { QA } from "@/content/faq";

/**
 * Accordion (FAQ), built on native <details>/<summary> for a
 * zero-JS, fully accessible baseline (keyboard + screen reader work
 * for free). Styling gives it the CodeLexer surface + marker.
 */
export function Accordion({ items }: { items: QA[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-[var(--r-lg)] border border-line bg-surface">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-[1.02rem] font-medium [&::-webkit-details-marker]:hidden">
            {item.q}
            <span
              aria-hidden
              className="flex-none font-mono text-accent transition-transform duration-300 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="px-5 pb-5 -mt-1 max-w-[68ch] text-[0.94rem] text-ink-2">{item.a}</div>
        </details>
      ))}
    </div>
  );
}

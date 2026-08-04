import type { PostBlock } from "@/lib/types";
import { slugify } from "@/lib/slug";

/** PostBody, renders block content with the design system. h2s get
 *  anchor ids so the TOC can link to them. */
export function PostBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="flex flex-col gap-6">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <h2
                key={i}
                id={slugify(b.text)}
                className="scroll-mt-24 pt-2 text-[length:var(--step-2)] font-semibold"
              >
                {b.text}
              </h2>
            );
          case "p":
            return (
              <p key={i} className="text-[1.02rem] leading-[1.7] text-ink-2">
                {b.text}
              </p>
            );
          case "code":
            return (
              <pre
                key={i}
                className="overflow-x-auto rounded-[var(--r-card)] border border-line bg-surface p-5 font-mono text-[0.84rem] leading-[1.6] text-ink-2"
              >
                <code>{b.code}</code>
              </pre>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-2 border-accent pl-5 font-display text-[length:var(--step-1)] leading-[1.4] text-ink"
              >
                {b.text}
              </blockquote>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

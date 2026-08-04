import type { Post } from "@/lib/types";

/**
 * Engineering-led posts. Block-based content (headings/paragraphs/
 * code/quote) so articles render with the design system and a real
 * TOC, with no MDX toolchain. Swap for MDX later if authors need it.
 */
export const posts: Post[] = [
  {
    slug: "ai-that-ships-vs-ai-that-demos",
    title: "The gap between AI that demos and AI that ships",
    excerpt:
      "A convincing demo and a production system are separated by everything that's boring: evaluation, guardrails, cost, and the long tail of real inputs.",
    author: "CodeLexer Engineering",
    date: "2026-07-14",
    tags: ["AI", "Engineering"],
    readingTime: "6 min",
    blocks: [
      { type: "p", text: "Every team can build the demo now. Wire a model to a prompt, feed it a happy-path input, and it dazzles in the meeting. The trouble starts the moment real users arrive with inputs no one scripted." },
      { type: "h2", text: "The demo optimises for the wrong thing" },
      { type: "p", text: "A demo is optimised to succeed once, on stage. A product is optimised to fail gracefully a million times, unattended. Those are almost opposite engineering goals, and confusing them is why so many AI initiatives stall after the pilot." },
      { type: "h2", text: "What production actually requires" },
      { type: "p", text: "Evaluation you trust. Guardrails on inputs and outputs. Cost you can predict at scale. Observability so you can see what the model actually did. And a fallback for the day the provider has an outage, because it will." },
      { type: "code", code: "// A demo:\nconst answer = await model.generate(prompt);\n\n// A product:\nconst answer = await withGuardrails(\n  withEval(\n    withFallback(() => model.generate(prompt))\n  )\n);" },
      { type: "h2", text: "Build the boring parts first" },
      { type: "p", text: "We start AI engagements from the eval harness, not the prompt. If you can't measure whether a change made the system better, you're not engineering, you're gambling with extra steps." },
      { type: "quote", text: "The demo is the easy 20%. The other 80% is why you hire engineers." },
    ],
  },
  {
    slug: "architecture-before-code",
    title: "Why we show you the architecture before we write a line",
    excerpt:
      "The most expensive decisions on any project are made before the first commit. So we make them in the open, together.",
    author: "CodeLexer Engineering",
    date: "2026-06-02",
    tags: ["Architecture", "Process"],
    readingTime: "5 min",
    blocks: [
      { type: "p", text: "The cost of a decision is not fixed. Change a data model in week one and it's a whiteboard edit. Change it in month six and it's a migration, a backfill, and a weekend nobody enjoys." },
      { type: "h2", text: "Ambiguity compounds" },
      { type: "p", text: "Unresolved questions don't stay small. Each one gets built on, and the assumptions calcify into code. By the time the ambiguity surfaces, it's load-bearing." },
      { type: "h2", text: "Resolve, then build" },
      { type: "p", text: "That's the lexer idea in our name: resolve the ambiguous source into precise tokens before you act on it. We map the system, its trade-offs and its risks up front, and you sign off on the architecture before we write the code that assumes it." },
      { type: "quote", text: "No black boxes. You see the design before it becomes a dependency." },
    ],
  },
];

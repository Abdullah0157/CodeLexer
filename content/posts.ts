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
  {
    slug: "zero-downtime-migrations",
    title: "Zero-downtime migrations, or how to change the engine mid-flight",
    excerpt:
      "Cutting over a live system without users noticing is a discipline, not a lucky weekend. The trick is to never have a single moment of truth.",
    author: "CodeLexer Engineering",
    date: "2026-07-28",
    tags: ["Architecture", "Cloud"],
    readingTime: "7 min",
    blocks: [
      { type: "p", text: "The scariest sentence in enterprise software is \"we'll do the migration over the weekend.\" It assumes one big-bang moment where everything flips and nothing breaks. It rarely holds." },
      { type: "h2", text: "Expand, migrate, contract" },
      { type: "p", text: "We run schema and system changes in three phases. Expand: add the new shape alongside the old. Migrate: dual-write and backfill until the new path is trusted. Contract: remove the old shape once nothing reads it." },
      { type: "code", code: "// 1. expand: write to both\nawait Promise.all([legacy.save(row), next.save(row)]);\n\n// 2. migrate: backfill + verify parity\n// 3. contract: drop legacy once reads are 100% on next" },
      { type: "h2", text: "Reversibility is the feature" },
      { type: "p", text: "Every step is independently deployable and reversible. If a phase misbehaves, you roll back one small change, not the whole cutover. That is what turns a scary weekend into a boring Tuesday." },
      { type: "quote", text: "The goal is no single moment where everything depends on everything working." },
    ],
  },
  {
    slug: "assume-the-breach",
    title: "We build as if the breach already happened",
    excerpt:
      "Security is not a feature you add at the end. It is an assumption you design from: least privilege, encrypted everywhere, and an audit trail you would be happy to hand a regulator.",
    author: "CodeLexer Engineering",
    date: "2026-07-05",
    tags: ["Security", "Engineering"],
    readingTime: "6 min",
    blocks: [
      { type: "p", text: "Optimists design for the happy path. Security engineers design for the day an attacker is already inside. The second assumption produces better systems even when no one attacks them." },
      { type: "h2", text: "Least privilege by default" },
      { type: "p", text: "Every service gets the narrowest set of permissions that lets it do its job, and nothing more. A compromised component should be able to damage a corner, never the whole." },
      { type: "h2", text: "Auditability is a design goal" },
      { type: "p", text: "Immutable logs, encryption at rest and in transit, and access controls you can prove. When compliance asks for evidence, the answer should already exist, not be a scramble." },
      { type: "quote", text: "Compliance is a baseline we start from, not a feature request we bolt on." },
    ],
  },
  {
    slug: "sub-second-or-nothing",
    title: "Sub-second or nothing: performance is a product feature",
    excerpt:
      "Users do not read your architecture diagram. They feel your latency. A fast site is a credibility signal before it is a technical one.",
    author: "CodeLexer Engineering",
    date: "2026-06-20",
    tags: ["Web", "Performance"],
    readingTime: "5 min",
    blocks: [
      { type: "p", text: "Every hundred milliseconds of delay is a small tax on trust. It compounds across a session, and users pay it whether or not they can name it." },
      { type: "h2", text: "Ship less, sooner" },
      { type: "p", text: "Render at the edge, stream the parts that are ready, and defer what the first screen does not need. The fastest request is the one you never make." },
      { type: "h2", text: "Measure what users feel" },
      { type: "p", text: "We budget for the metrics that map to perception: time to first byte, largest contentful paint, interaction latency. If a change regresses them, it does not ship." },
      { type: "quote", text: "Performance is not a phase at the end. It is a constraint you design within." },
    ],
  },
  {
    slug: "boring-infrastructure",
    title: "In praise of boring infrastructure",
    excerpt:
      "The highest compliment your platform can earn is that you stopped thinking about it. Boring is not a lack of ambition; it is the result of a great deal of it.",
    author: "CodeLexer Engineering",
    date: "2026-06-11",
    tags: ["Cloud", "DevOps"],
    readingTime: "5 min",
    blocks: [
      { type: "p", text: "Exciting infrastructure means someone is awake at 3am. The systems we are proudest of are the ones nobody has thought about in months." },
      { type: "h2", text: "Everything as code" },
      { type: "p", text: "If an environment cannot be recreated from a repository, it is a liability. Infrastructure as code turns servers from pets into cattle, and outages from mysteries into diffs." },
      { type: "h2", text: "Deploys should be dull" },
      { type: "p", text: "Automated pipelines, tested rollbacks, and small frequent releases. When shipping is boring, teams ship more, and each change carries less risk." },
      { type: "quote", text: "Reliability is the deliverable. Boring is what it looks like when you succeed." },
    ],
  },
  {
    slug: "one-codebase-two-stores",
    title: "One codebase, two stores, no compromise",
    excerpt:
      "Maintaining two native teams is a tax most companies cannot justify. The modern cross-platform stack has closed the gap, if you know where it still leaks.",
    author: "CodeLexer Engineering",
    date: "2026-05-26",
    tags: ["Mobile", "Engineering"],
    readingTime: "6 min",
    blocks: [
      { type: "p", text: "The old trade-off was speed versus quality: one codebase and a compromised app, or two teams and a great one. That trade-off has mostly dissolved, with a few honest exceptions." },
      { type: "h2", text: "Share the logic, respect the platform" },
      { type: "p", text: "Business logic, state and networking are shared. The last mile, gestures, navigation, platform conventions, is where we spend native effort so the app feels at home on each OS." },
      { type: "h2", text: "Where you still go native" },
      { type: "p", text: "Heavy graphics, deep hardware access, and latency-critical paths still earn native modules. Knowing when to drop down is the difference between a shortcut and a corner cut." },
      { type: "quote", text: "Cross-platform is a strategy, not a shortcut. Used well, users never know." },
    ],
  },
  {
    slug: "one-source-of-truth",
    title: "One source of truth, or three teams arguing about numbers",
    excerpt:
      "When every team reports a different figure, the problem is not the dashboards. It is that the numbers were never defined in one place.",
    author: "CodeLexer Engineering",
    date: "2026-05-09",
    tags: ["Data", "Analytics"],
    readingTime: "6 min",
    blocks: [
      { type: "p", text: "Ask three teams for revenue and you will often get three answers. Not because anyone is wrong, but because each computed it their own way, from their own copy of the data." },
      { type: "h2", text: "Model once, use everywhere" },
      { type: "p", text: "A semantic layer defines each metric a single time. Every dashboard, report and export reads that definition, so the numbers agree by construction, not by luck." },
      { type: "h2", text: "Trust is a pipeline property" },
      { type: "p", text: "Tested transforms, monitored freshness, and lineage you can follow. When people trust the data, they use it, and decisions get faster." },
      { type: "quote", text: "The fix for conflicting numbers is not more dashboards. It is one definition." },
    ],
  },
  {
    slug: "design-that-survives-users",
    title: "Design that survives contact with users",
    excerpt:
      "A beautiful interface that users cannot navigate is a failure with good lighting. Research first, decorate later.",
    author: "CodeLexer Engineering",
    date: "2026-04-22",
    tags: ["Design", "Process"],
    readingTime: "5 min",
    blocks: [
      { type: "p", text: "Most redesigns are guesses in a nicer font. They change how a product looks without ever asking why users struggled with it in the first place." },
      { type: "h2", text: "Research is not optional" },
      { type: "p", text: "We watch real people attempt real tasks before we design the solution. The insights are rarely what the meeting predicted, and that is exactly the point." },
      { type: "h2", text: "A system, not a screen" },
      { type: "p", text: "A design system makes consistency the default and accessibility a baseline. It is what keeps the tenth screen as considered as the first." },
      { type: "quote", text: "If it tests badly with users, it is not done, however good it looks." },
    ],
  },
];

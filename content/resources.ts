import type { Resource } from "@/lib/types";

/** Resources, playbooks & guides. Gated items capture a lead;
 *  ungated ones are open. Placeholder set to make /resources real. */
export const resources: Resource[] = [
  {
    slug: "production-ai-checklist",
    title: "The Production-AI Checklist",
    kind: "Checklist",
    gated: false,
    excerpt: "The 24 things that separate an AI demo from a system you can put in front of customers.",
  },
  {
    slug: "architecture-review-playbook",
    title: "Architecture Review Playbook",
    kind: "Playbook",
    gated: true,
    excerpt: "How we pressure-test a system design before a line of code is written, the questions, the risks, the sign-off.",
  },
  {
    slug: "zero-downtime-migration-guide",
    title: "Zero-Downtime Migration Guide",
    kind: "Guide",
    gated: true,
    excerpt: "The strangler-fig approach to modernising legacy systems without a big-bang cutover.",
  },
  {
    slug: "scaleup-tech-debt-audit",
    title: "The Scaleup Tech-Debt Audit",
    kind: "Template",
    gated: false,
    excerpt: "A framework for deciding what debt to pay down now, what to ignore, and what will sink you if you don't act.",
  },
];

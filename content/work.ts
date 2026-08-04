import type { CaseStudy } from "@/lib/types";

/**
 * Case studies. You confirmed real engagements are available to
 * publish, these three are structurally-complete PLACEHOLDERS
 * (sample: true) so the homepage + /work render immediately.
 * Replace each with a cleared real engagement before public launch.
 * We never present invented clients as genuine, hence the badge.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "real-time-risk-engine",
    client: "A US FinTech scaleup",
    outcome: "Fraud decisions cut from 900ms → 40ms at 12× volume",
    industry: "FinTech",
    services: ["Software Engineering", "Cloud & DevOps"],
    stack: ["Go", "Kafka", "Rust", "Feature Store", "Kubernetes"],
    timeline: "14 weeks",
    challenge:
      "Legacy scoring couldn't clear real-time payment SLAs under peak load. Fraud checks that took the better part of a second were forcing a choice between speed and safety, and the business was growing past both.",
    architecture:
      "We moved scoring off the request path onto an event-driven streaming pipeline. Features are computed continuously into a low-latency feature store; a Rust inference service serves decisions at the edge, with the model versioned and shadow-tested before every promotion.",
    build:
      "Delivered in tight increments behind a feature flag, shadowing production traffic until the new path proved itself on real load. The old system was decommissioned only after six weeks of zero-discrepancy parallel running.",
    metrics: [
      { label: "Faster decisions", value: "22×" },
      { label: "Availability", value: "99.99%" },
      { label: "Missed SLAs / 6mo", value: "0" },
    ],
    quote: {
      text: "They treated our SLAs like a physics problem, not a nice-to-have. The result held on our worst traffic day of the year.",
      author: "VP Engineering (reference available under NDA)",
    },
    published: true,
    sample: true,
  },
  {
    slug: "clinical-data-platform",
    client: "A European healthcare provider",
    outcome: "Unified 6 siloed systems into one FHIR data platform",
    industry: "Healthcare",
    services: ["Data Engineering", "Software Engineering"],
    stack: ["FHIR", "Snowflake", "dbt", "TypeScript"],
    challenge:
      "Patient data trapped across incompatible legacy systems blocked care coordination.",
    metrics: [
      { label: "Systems unified", value: "6→1" },
      { label: "Query latency", value: "-80%" },
      { label: "Compliance", value: "HIPAA" },
    ],
    published: true,
    sample: true,
  },
  {
    slug: "ai-support-agent",
    client: "A global SaaS company",
    outcome: "Autonomous support agent resolving 47% of tickets end-to-end",
    industry: "AI Companies",
    services: ["Artificial Intelligence"],
    stack: ["Python", "LangGraph", "Vector DB", "RAG"],
    challenge:
      "Support volume outgrew the team; generic chatbots eroded trust instead of deflecting load.",
    metrics: [
      { label: "Tickets auto-resolved", value: "47%" },
      { label: "CSAT change", value: "+11pt" },
      { label: "Response time", value: "<2s" },
    ],
    published: true,
    sample: true,
  },
];

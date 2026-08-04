export type QA = { q: string; a: string };
export type FaqGroup = { group: string; items: QA[] };

/**
 * Shared engagement FAQs surfaced on every service hub (and the
 * source for the dedicated /faq page). Answers reinforce the
 * "engineering company, not agency" positioning.
 */
export const serviceFaqs: QA[] = [
  {
    q: "How do engagements start?",
    a: "With a 30-minute technical scoping call, engineers, not salespeople. We map the problem, the constraints and the risks before anyone talks timelines. If we're not the right team, we'll tell you.",
  },
  {
    q: "Do we work with your engineers or a separate team?",
    a: "You work directly with the senior engineers who ship your system. No account managers relaying messages to a hidden team, and no juniors billed as experts.",
  },
  {
    q: "What does a typical timeline look like?",
    a: "We scope in weeks, not quarters. Most engagements ship a working, production-grade increment within the first 4, 6 weeks, then iterate. You see the architecture before we write a line of code.",
  },
  {
    q: "How do you handle security and compliance?",
    a: "Security is assumed, not bolted on. We work to SOC 2-aligned practices and adapt to the standard your domain requires, HIPAA, PCI-DSS, GDPR, WCAG/508, depending on the engagement.",
  },
  {
    q: "How is pricing structured?",
    a: "Fixed-scope for well-defined problems, or a dedicated senior team for ongoing product work. We agree the model up front so there are no surprises on the invoice.",
  },
];

/** Grouped FAQs for the dedicated /faq page. */
export const faqGroups: FaqGroup[] = [
  {
    group: "Engagement model",
    items: [
      serviceFaqs[0],
      serviceFaqs[1],
      {
        q: "Can you take over an existing codebase?",
        a: "Yes. We start with an architecture review to understand what's there, what's load-bearing and what's risk, then agree a plan, refactor, extend or rebuild, with you before we touch anything.",
      },
    ],
  },
  {
    group: "Timeline & delivery",
    items: [
      serviceFaqs[2],
      {
        q: "What happens after launch?",
        a: "We hand over a system you own, with the documentation and the team relationship to keep scaling it. Ongoing support or a dedicated team is available if you want us to stay.",
      },
    ],
  },
  {
    group: "Security & compliance",
    items: [serviceFaqs[3]],
  },
  {
    group: "Pricing",
    items: [serviceFaqs[4]],
  },
];

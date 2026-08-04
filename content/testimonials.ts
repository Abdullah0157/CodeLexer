export type Testimonial = {
  name: string;
  role: string;
  company: string;
  initials: string;
  quote: string;
  stars: number;
};

/**
 * PLACEHOLDER testimonials, the section is badged "Sample" in the UI.
 * Replace with real, attributable client reviews (with permission)
 * before launch. We never present invented reviews as genuine.
 */
export const testimonials: Testimonial[] = [
  {
    name: "Client name",
    role: "VP Engineering",
    company: "FinTech scaleup (US)",
    initials: "VE",
    quote:
      "They treated our SLAs like a physics problem, not a nice-to-have. The new risk engine held on our worst traffic day of the year, and they showed us the architecture before writing a line of it.",
    stars: 5,
  },
  {
    name: "Client name",
    role: "Director of Data",
    company: "Healthcare provider (EU)",
    initials: "DD",
    quote:
      "Six incompatible systems became one platform we actually trust. Migration happened with zero downtime and no drama. This is what senior engineering looks like.",
    stars: 5,
  },
  {
    name: "Client name",
    role: "Founder",
    company: "AI SaaS (Global)",
    initials: "AF",
    quote:
      "Most teams demo AI. This one shipped it, with the evals, guardrails and monitoring that made it safe to put in front of customers. They pushed back when we were wrong, and they were right.",
    stars: 5,
  },
];

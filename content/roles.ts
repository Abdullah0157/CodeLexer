import type { Role } from "@/lib/types";

/**
 * Open roles. Placeholder set to make /careers real, edit or replace
 * with live openings. applyUrl points at the contact route for now;
 * swap for an ATS link when one exists.
 */
export const roles: Role[] = [
  {
    slug: "senior-software-engineer",
    title: "Senior Software Engineer",
    team: "Engineering",
    location: "Remote · US / UK / EU overlap",
    type: "Full-time",
    applyUrl: "/contact",
    body: "You've shipped systems that others depend on and you have opinions about why they held. You'll architect and build core software for clients solving hard problems, distributed systems, real-time data, regulated domains. You write code others want to review; you review code others learn from.",
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    team: "AI",
    location: "Remote · Global",
    type: "Full-time",
    applyUrl: "/contact",
    body: "You take models from notebook to production and know the difference is most of the work. You'll build agents, retrieval systems and evaluation harnesses that survive real users, with the guardrails, monitoring and cost discipline that separate a product from a demo.",
  },
  {
    slug: "platform-sre",
    title: "Platform / SRE",
    team: "Cloud & DevOps",
    location: "Remote · US / EU overlap",
    type: "Full-time",
    applyUrl: "/contact",
    body: "You make deploys boring and 3am pages rare. You'll own infrastructure-as-code, CI/CD and observability across AWS, Azure and GCP, and you treat reliability as a feature you can measure.",
  },
  {
    slug: "product-designer",
    title: "Senior Product Designer",
    team: "Design",
    location: "Remote · Global",
    type: "Full-time",
    applyUrl: "/contact",
    body: "You design products that hold up in production, not just in the deck. You'll sit with engineers, run research that changes decisions, and build design systems that scale. Taste and rigor, in equal measure.",
  },
  {
    slug: "security-engineer",
    title: "Security Engineer",
    team: "Security",
    location: "Remote · US / UK overlap",
    type: "Full-time",
    applyUrl: "/contact",
    body: "You think like an attacker and build like a defender. You'll run assessments and pen tests, guide compliance (SOC 2, ISO 27001, PCI-DSS), and bake security into how we ship, assuming the breach, not hoping against it.",
  },
];

import type { Industry } from "@/lib/types";

/** All 12 industries, populated from Volume II §10. */
export const industries: Industry[] = [
  { slug: "ai-companies", name: "AI Companies", pressure: "Research → production infra gap", angle: "MLOps, eval, scale-out serving", trustSignal: "Ships models to prod, not notebooks" },
  { slug: "fintech", name: "FinTech", pressure: "Real-time + regulation + zero-trust", angle: "Ledger-grade systems, payments, risk", trustSignal: "PCI-DSS · SOC 2 aligned" },
  { slug: "healthcare", name: "Healthcare", pressure: "Privacy, interoperability, safety", angle: "HL7/FHIR, secure data platforms", trustSignal: "HIPAA-aware engineering" },
  { slug: "manufacturing", name: "Manufacturing", pressure: "Legacy + IoT + ERP sprawl", angle: "Integration, telemetry, automation", trustSignal: "OT/IT bridge experience" },
  { slug: "enterprise", name: "Enterprise", pressure: "Modernization without downtime", angle: "Strangler-fig migration, integration", trustSignal: "Zero-downtime cutover practice" },
  { slug: "government", name: "Government", pressure: "Compliance, procurement, accessibility", angle: "Secure, auditable, WCAG/508 systems", trustSignal: "508 · security-cleared-ready" },
  { slug: "education", name: "Education", pressure: "Scale, accessibility, integrations", angle: "LMS, portals, analytics", trustSignal: "Accessible by default (AA+)" },
  { slug: "real-estate", name: "Real Estate", pressure: "Transactions, listings, data", angle: "Portals, CRM, valuation tooling", trustSignal: "High-integrity transaction flows" },
  { slug: "ecommerce", name: "E-commerce", pressure: "Peak-load + conversion", angle: "Headless commerce, performance", trustSignal: "Sub-second, peak-tested architecture" },
  { slug: "startups", name: "Startups", pressure: "Speed to market, runway", angle: "MVP → scale, senior-only teams", trustSignal: "From zero to shipped in weeks" },
  { slug: "scaleups", name: "Scaleups", pressure: "Tech debt vs. growth", angle: "Re-architecture, team enablement", trustSignal: "Refactor without freezing roadmap" },
  { slug: "fortune-500", name: "Fortune 500", pressure: "Governance + scale + integration", angle: "Enterprise architecture, security", trustSignal: "Vendor-grade process & SLAs" },
];

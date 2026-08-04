export type IndustryDetail = {
  intro: string;
  pressures: string[];
  approach: string[];
  signals: string[];
};

/**
 * Per-industry detail. Positioning and capability statements, not
 * fabricated client metrics. Keyed by the industryTiles slug.
 */
export const industryDetail: Record<string, IndustryDetail> = {
  "ai-companies": {
    intro:
      "You have models that work in a notebook. The gap is everything between a promising experiment and a system that serves predictions reliably, at scale, with the observability and cost control production demands.",
    pressures: [
      "Research code that never hardened into a deployable service",
      "Inference cost and latency that break the unit economics",
      "No versioning, monitoring or rollback for models in production",
    ],
    approach: [
      "We wrap your models in typed, tested inference services with autoscaling",
      "MLOps pipelines for training, evaluation, deployment and drift monitoring",
      "Cost and latency budgets enforced from day one, not discovered in the bill",
    ],
    signals: ["Models in prod, not notebooks", "Reproducible pipelines", "Latency & cost budgeted"],
  },
  fintech: {
    intro:
      "Money, in real time, under regulation. The engineering has to be fast, correct and auditable at once, with zero tolerance for the kind of bug that's fine anywhere else.",
    pressures: [
      "Real-time processing with strict correctness and reconciliation",
      "Regulatory and audit requirements baked into every flow",
      "Zero-trust security across services, data and access",
    ],
    approach: [
      "Event-driven architectures with idempotency and exactly-once where it counts",
      "PCI-DSS and SOC 2 aligned engineering, controls expressed in code",
      "Zero-trust networking, encryption and least-privilege access by default",
    ],
    signals: ["PCI-DSS · SOC 2 aligned", "Audit-ready by design", "Zero-trust architecture"],
  },
  healthcare: {
    intro:
      "Patient data, clinical safety and a tangle of interoperability standards. Getting it wrong isn't a bug ticket, it's a breach or a safety incident.",
    pressures: [
      "Privacy and consent under HIPAA and GDPR",
      "Interoperability across HL7 FHIR and legacy systems",
      "Clinical safety and reliability requirements",
    ],
    approach: [
      "HIPAA-aware engineering: encryption, audit trails and access controls throughout",
      "FHIR-native integration with existing EHRs and devices",
      "Reliability and safety built into the delivery process, not bolted on",
    ],
    signals: ["HIPAA-aware engineering", "FHIR-native integration", "Encrypted & audited"],
  },
  manufacturing: {
    intro:
      "Decades of legacy systems, a floor full of IoT and OT, and ERP sprawl that no one fully understands. The value is in bridging IT and OT without stopping the line.",
    pressures: [
      "Legacy systems that can't be ripped out",
      "OT/IT convergence and device connectivity",
      "ERP sprawl and data silos",
    ],
    approach: [
      "OT/IT bridges that connect the floor to the cloud, safely",
      "Edge and IoT pipelines with offline resilience",
      "Integration layers that tame ERP sprawl",
    ],
    signals: ["OT/IT bridge experience", "Edge & IoT pipelines", "ERP integration"],
  },
  enterprise: {
    intro:
      "You need to modernise systems the business runs on, without downtime, without a big-bang rewrite, and without freezing delivery while you do it.",
    pressures: [
      "Modernisation without downtime or risk",
      "Monoliths that resist change",
      "Delivery that can't stop during migration",
    ],
    approach: [
      "Strangler-fig migrations and zero-downtime cutovers",
      "Decomposition into services with clear contracts",
      "Continuous delivery throughout the transition",
    ],
    signals: ["Zero-downtime cutovers", "Incremental migration", "No delivery freeze"],
  },
  government: {
    intro:
      "Compliance, procurement and accessibility aren't afterthoughts here, they're the gate. The engineering has to be secure, accessible and auditable to standard.",
    pressures: [
      "Compliance frameworks (508, FedRAMP, NIST)",
      "Procurement and documentation requirements",
      "Accessibility obligations for every citizen",
    ],
    approach: [
      "Section 508 and WCAG accessibility by default",
      "FedRAMP and NIST-aligned security engineering",
      "Documentation and audit trails as first-class deliverables",
    ],
    signals: ["508 · security-cleared-ready", "FedRAMP-aligned", "Accessible by default"],
  },
  education: {
    intro:
      "Scale for a whole institution, accessibility for every learner, and integrations with the LMS and SIS you already run. It has to work for everyone, everywhere.",
    pressures: [
      "Scale across large, bursty user bases",
      "Accessibility for all learners (WCAG AA+)",
      "Integration with LMS and SIS ecosystems",
    ],
    approach: [
      "Accessible-by-default interfaces meeting WCAG 2.2 AA+",
      "Scalable architecture for enrolment and exam peaks",
      "LMS/SIS integrations via LTI and SIS APIs",
    ],
    signals: ["Accessible by default (AA+)", "Peak-ready scale", "LMS/SIS integration"],
  },
  "real-estate": {
    intro:
      "High-value transactions, live listings and messy data from a dozen sources. The flows have to be high-integrity and the data has to be trustworthy.",
    pressures: [
      "Transaction integrity and money movement",
      "Live listings and search at scale",
      "Fragmented data from many sources",
    ],
    approach: [
      "High-integrity transaction flows with strong consistency",
      "Search and geospatial (GIS) at scale",
      "Data lakes that unify listing and market data",
    ],
    signals: ["High-integrity transactions", "GIS & search at scale", "Unified data"],
  },
  "e-commerce": {
    intro:
      "Peak load that arrives all at once, and a conversion funnel where every hundred milliseconds costs revenue. The architecture has to be fast and hold under stress.",
    pressures: [
      "Peak and flash-sale load",
      "Conversion sensitivity to latency",
      "Inventory and payment correctness",
    ],
    approach: [
      "Sub-second, peak-tested architecture with CDN and edge caching",
      "Resilient checkout and inventory with correctness guarantees",
      "Performance budgets tied directly to conversion",
    ],
    signals: ["Sub-second, peak-tested", "Edge-cached", "Conversion-focused"],
  },
  startups: {
    intro:
      "Speed to market and runway are the whole game. You need to ship the right thing fast, without building tech debt that sinks the next raise.",
    pressures: [
      "Speed to market with limited runway",
      "Uncertain, changing requirements",
      "Small team, big scope",
    ],
    approach: [
      "MVPs shipped in weeks, not quarters",
      "Serverless and managed infra to keep burn low",
      "Architecture that won't need a rewrite at Series A",
    ],
    signals: ["Zero to shipped in weeks", "Low-burn infra", "Scales past MVP"],
  },
  scaleups: {
    intro:
      "Growth is outrunning the codebase. You have to pay down tech debt and keep shipping features at the same time, without freezing the roadmap.",
    pressures: [
      "Tech debt vs. feature velocity",
      "Systems buckling under growth",
      "Team scaling and developer experience",
    ],
    approach: [
      "Incremental refactoring alongside feature delivery",
      "Scaling architecture, data and infra ahead of the curve",
      "Developer experience and observability that speed the team up",
    ],
    signals: ["Refactor without freezing", "Scales with growth", "DX & observability"],
  },
  "fortune-500": {
    intro:
      "Scale, governance and a landscape of systems and vendors. Delivery has to meet enterprise process, integrate with everything, and stand up to audit.",
    pressures: [
      "Governance, process and audit requirements",
      "Integration across a vast system landscape",
      "Scale and reliability at enterprise volume",
    ],
    approach: [
      "Vendor-grade process, SLAs and documentation",
      "Integration across ERP, CRM and bespoke systems",
      "Enterprise-scale reliability and security",
    ],
    signals: ["Vendor-grade process & SLAs", "Enterprise integration", "Audit-ready"],
  },
};

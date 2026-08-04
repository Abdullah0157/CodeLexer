export type IndustryTile = {
  n: string;
  slug: string;
  name: string;
  subtitle: string;
  tagline: string;
  chips: string[];
  image: string;
};

const IMG = "/industries";

export const industryTiles: IndustryTile[] = [
  { n: "01", slug: "ai-companies", name: "AI Companies", subtitle: "Research → production infra gap", tagline: "Ships models to prod, not notebooks", chips: ["PyTorch", "TensorFlow", "MLOps"], image: `${IMG}/ai-companies.png` },
  { n: "02", slug: "fintech", name: "FinTech", subtitle: "Real-time + regulation + zero-trust", tagline: "PCI-DSS · SOC 2 aligned", chips: ["PCI-DSS", "SOC 2", "ISO 27001"], image: `${IMG}/fintech.png` },
  { n: "03", slug: "healthcare", name: "Healthcare", subtitle: "Privacy, interoperability, safety", tagline: "HIPAA-aware engineering", chips: ["HIPAA", "HL7 FHIR", "GDPR"], image: `${IMG}/healthcare.png` },
  { n: "04", slug: "manufacturing", name: "Manufacturing", subtitle: "Legacy + IoT + ERP sprawl", tagline: "OT/IT bridge experience", chips: ["IoT", "SCADA", "MES"], image: `${IMG}/manufacturing.png` },
  { n: "05", slug: "enterprise", name: "Enterprise", subtitle: "Modernization without downtime", tagline: "Zero-downtime cutover practice", chips: ["Microservices", "Kubernetes", "API"], image: `${IMG}/enterprise.png` },
  { n: "06", slug: "government", name: "Government", subtitle: "Compliance, procurement, accessibility", tagline: "508 · security-cleared-ready", chips: ["Section 508", "FedRAMP", "NIST"], image: `${IMG}/government.png` },
  { n: "07", slug: "education", name: "Education", subtitle: "Scale, accessibility, integrations", tagline: "Accessible by default (AA+)", chips: ["LMS", "SIS", "WCAG 2.2"], image: `${IMG}/education.png` },
  { n: "08", slug: "real-estate", name: "Real Estate", subtitle: "Transactions, listings, data", tagline: "High-integrity transaction flows", chips: ["GIS", "CRM", "Data Lake"], image: `${IMG}/real-estate.png` },
  { n: "09", slug: "e-commerce", name: "E-commerce", subtitle: "Peak-load + conversion", tagline: "Sub-second, peak-tested architecture", chips: ["CDN", "Edge", "Redis"], image: `${IMG}/e-commerce.png` },
  { n: "10", slug: "startups", name: "Startups", subtitle: "Speed to market, runway", tagline: "From zero to shipped in weeks", chips: ["MVP", "Serverless", "CI/CD"], image: `${IMG}/startups.png` },
  { n: "11", slug: "scaleups", name: "Scaleups", subtitle: "Tech debt vs. growth", tagline: "Refactor without freezing roadmap", chips: ["Refactor", "DX", "Observability"], image: `${IMG}/scaleups.png` },
  { n: "12", slug: "fortune-500", name: "Fortune 500", subtitle: "Governance + scale + integration", tagline: "Vendor-grade process & SLAs", chips: ["ITIL", "SLA", "Audit Ready"], image: `${IMG}/fortune-500.png` },
];

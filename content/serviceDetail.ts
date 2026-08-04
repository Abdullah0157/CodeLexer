/**
 * Rich per-service page data, powering the premium service detail
 * experience (stats band, challenges, capabilities, architecture).
 *
 * Integrity note: every number here is a TARGET / engineering standard
 * or a capability statement, not a claimed client result. Edit these to
 * your real published figures before launch.
 */

export type ServiceDetailData = {
  statLine: string;
  stats: { value: string; label: string }[];
  capabilities: { name: string; desc: string }[];
  pressures: string[];
  approach: string[];
  architecture: string[];
};

export const serviceDetail: Record<string, ServiceDetailData> = {
  "software-engineering": {
    statLine: "The core systems your business runs on",
    stats: [
      { value: "5yr+", label: "Built to last" },
      { value: "90%+", label: "Test coverage target" },
      { value: "100%", label: "Typed, reviewed code" },
      { value: "0", label: "Throwaway prototypes" },
    ],
    capabilities: [
      { name: "Custom Software", desc: "Systems shaped to your operations, not a template's constraints." },
      { name: "Enterprise Apps", desc: "Line-of-business apps that hold up under real usage and audits." },
      { name: "SaaS", desc: "Multi-tenant products with billing, roles and scale built in from day one." },
      { name: "ERP", desc: "The operational backbone: finance, inventory and workflow, one source of truth." },
      { name: "CRM", desc: "Pipelines, contacts and automation your team will actually use." },
    ],
    pressures: [
      "Off-the-shelf tools have run out of road",
      "The codebase slows down every new feature",
      "No one fully understands the system anymore",
    ],
    approach: [
      "We build the core to your real workflow, not a template",
      "Clean architecture and tests keep velocity high as it grows",
      "Documented, typed and handed over so your team owns it",
    ],
    architecture: ["Client", "API Gateway", "Domain Services", "Data Layer", "Postgres", "Observability"],
  },

  "web-development": {
    statLine: "Front ends that make the whole company look more capable",
    stats: [
      { value: "<1s", label: "Load time target" },
      { value: "100", label: "Lighthouse target" },
      { value: "99.9%", label: "Uptime target" },
      { value: "24/7", label: "Edge-scaled" },
    ],
    capabilities: [
      { name: "Corporate Websites", desc: "Fast, credible sites that turn visitors into pipeline." },
      { name: "E-commerce", desc: "Headless storefronts engineered for speed and checkout conversion." },
      { name: "Progressive Web Apps", desc: "App-like experiences that install and work offline." },
      { name: "Customer Portals", desc: "Secure, self-serve access to accounts and data." },
      { name: "Business Portals", desc: "Internal tools and dashboards that retire the spreadsheets." },
    ],
    pressures: [
      "The site is slow and it costs you conversions",
      "Traffic spikes take the store down",
      "Every content change needs a developer",
    ],
    approach: [
      "Edge rendering and tuned assets for sub-second loads",
      "Autoscaling and CDN so peak load is a non-event",
      "Headless CMS so your team ships content without us",
    ],
    architecture: ["Browser", "Edge CDN", "SSR / ISR", "Headless CMS", "Commerce API", "Payments"],
  },

  "mobile-development": {
    statLine: "Native-quality apps, without doubling the team",
    stats: [
      { value: "2", label: "Stores, one codebase" },
      { value: "4.5★", label: "Rating target" },
      { value: "60fps", label: "Smooth by default" },
      { value: "99.9%", label: "Crash-free target" },
    ],
    capabilities: [
      { name: "iOS", desc: "Swift apps that feel at home on iPhone and iPad." },
      { name: "Android", desc: "Kotlin apps tuned for the full device spectrum." },
      { name: "Flutter", desc: "One codebase, both stores, pixel-consistent." },
      { name: "React Native", desc: "Native modules where it matters, shared logic everywhere else." },
      { name: "Cross-platform", desc: "Ship to everyone at once without maintaining two teams." },
    ],
    pressures: [
      "Two native teams doubles cost and drift",
      "App store reviews keep bouncing releases",
      "Retention drops after the first week",
    ],
    approach: [
      "One codebase compiled to both stores, native where needed",
      "We ship to store guidelines and automate the review path",
      "Performance and onboarding tuned for day-7 retention",
    ],
    architecture: ["App", "State Layer", "Native Modules", "API", "Notifications", "Analytics"],
  },

  "artificial-intelligence": {
    statLine: "AI wired into the systems you already run",
    stats: [
      { value: "10x", label: "Faster workflows" },
      { value: "99.9%", label: "Inference uptime target" },
      { value: "<100ms", label: "p95 latency target" },
      { value: "24/7", label: "Monitored & evaluated" },
    ],
    capabilities: [
      { name: "AI Automation", desc: "Agents that take real work off your team's plate." },
      { name: "AI Agents", desc: "Tool-using agents wired to your data and your actions." },
      { name: "Chatbots", desc: "Assistants that resolve, not deflect." },
      { name: "Machine Learning", desc: "Models trained, evaluated and served in production." },
      { name: "Computer Vision", desc: "Detection, OCR and inspection at production accuracy." },
      { name: "Generative AI", desc: "Retrieval and generation grounded in your own content." },
    ],
    pressures: [
      "The demo impressed, but nothing shipped",
      "Models drift and no one notices",
      "Hallucinations erode trust",
    ],
    approach: [
      "We wire AI into real systems with the plumbing to ship",
      "Drift and quality monitored continuously with alerts",
      "Evaluation, guardrails and grounding keep outputs honest",
    ],
    architecture: ["Client", "Orchestrator", "Retrieval / RAG", "Model Server", "Guardrails", "Monitoring", "Feedback Loop"],
  },

  "cloud-devops": {
    statLine: "Infrastructure that scales while you sleep",
    stats: [
      { value: "99.99%", label: "Availability target" },
      { value: "<10m", label: "To roll back" },
      { value: "100%", label: "Infrastructure as code" },
      { value: "24/7", label: "Autoscaled" },
    ],
    capabilities: [
      { name: "AWS", desc: "Well-architected AWS, cost and reliability tuned." },
      { name: "Azure", desc: "Enterprise Azure aligned to your compliance needs." },
      { name: "Google Cloud", desc: "GCP for data, ML and global scale." },
      { name: "Kubernetes", desc: "Orchestration that self-heals and scales to load." },
      { name: "Docker", desc: "Reproducible builds from laptop to production." },
      { name: "CI/CD", desc: "Every commit tested, built and shipped automatically." },
      { name: "Infrastructure Automation", desc: "Whole environments defined in code, spun up on demand." },
    ],
    pressures: [
      "Deploys are manual, risky and rare",
      "Costs climb faster than usage",
      "One outage and there's no clear rollback",
    ],
    approach: [
      "Automated pipelines make deploys boring and frequent",
      "Right-sized, autoscaled infra tied to real demand",
      "Everything as code, with instant tested rollbacks",
    ],
    architecture: ["Commit", "CI Pipeline", "Registry", "Kubernetes", "Autoscaler", "Observability"],
  },

  cybersecurity: {
    statLine: "Security that assumes the breach",
    stats: [
      { value: "0", label: "Trust assumptions" },
      { value: "24/7", label: "Threat monitoring" },
      { value: "100%", label: "Findings triaged" },
      { value: "<24h", label: "Critical response target" },
    ],
    capabilities: [
      { name: "Security Assessments", desc: "Find the gaps before an attacker does." },
      { name: "Penetration Testing", desc: "Real-world attacks against your real systems." },
      { name: "Compliance", desc: "SOC 2, ISO and GDPR readiness, with controls in code." },
      { name: "Security Monitoring", desc: "Continuous detection and response, around the clock." },
    ],
    pressures: [
      "You don't know where you're exposed",
      "Compliance deadlines are looming",
      "A breach would be existential",
    ],
    approach: [
      "Assessments and pen tests map every real exposure",
      "Controls in code to pass audits with evidence",
      "Continuous monitoring and a tested incident response plan",
    ],
    architecture: ["Assets", "Attack Surface", "Detection", "Alerting", "Response", "Audit Log"],
  },

  "ui-ux-design": {
    statLine: "Design that survives contact with users",
    stats: [
      { value: "2x", label: "Faster task completion" },
      { value: "WCAG", label: "AA accessible" },
      { value: "100%", label: "Prototyped first" },
      { value: "1", label: "Design system" },
    ],
    capabilities: [
      { name: "Product Design", desc: "Interfaces that make complex products feel obvious." },
      { name: "UX Research", desc: "Decisions grounded in real user behaviour, not opinion." },
      { name: "Wireframes", desc: "Structure and flow settled before a pixel is polished." },
      { name: "Prototypes", desc: "Clickable prototypes tested before code is written." },
      { name: "Branding", desc: "A visual identity that carries across every surface." },
    ],
    pressures: [
      "Users can't find what they need",
      "Every screen looks different",
      "Redesigns are guesswork",
    ],
    approach: [
      "Research first, so the design solves the real problem",
      "A design system makes every screen consistent by default",
      "Prototype and test before build, so you ship what works",
    ],
    architecture: ["Research", "Wireframe", "Design System", "Prototype", "Usability Test", "Handoff"],
  },

  "data-engineering": {
    statLine: "Turn data exhaust into decisions",
    stats: [
      { value: "1", label: "Source of truth" },
      { value: "real-time", label: "Freshness" },
      { value: "99.9%", label: "Pipeline uptime" },
      { value: "100%", label: "Tested transforms" },
    ],
    capabilities: [
      { name: "Business Intelligence", desc: "Metrics everyone trusts, defined once." },
      { name: "Data Engineering", desc: "Reliable pipelines from source to warehouse." },
      { name: "Dashboards", desc: "Live views the whole business can act on." },
      { name: "Analytics", desc: "Answers to the questions behind the questions." },
      { name: "Data Warehousing", desc: "A modelled, queryable single source of truth." },
    ],
    pressures: [
      "Every team reports a different number",
      "Data arrives late and untrusted",
      "Reports take days to build",
    ],
    approach: [
      "One modelled warehouse so numbers agree everywhere",
      "Tested, monitored pipelines keep data fresh and trusted",
      "Self-serve dashboards put answers minutes away",
    ],
    architecture: ["Sources", "Ingestion", "Warehouse", "Transform (dbt)", "Semantic Layer", "Dashboards"],
  },

  consulting: {
    statLine: "The technical judgment your board is missing",
    stats: [
      { value: "1", label: "Clear roadmap" },
      { value: "90d", label: "To first wins" },
      { value: "0", label: "Vendor lock-in bias" },
      { value: "C-suite", label: "Straight talk" },
    ],
    capabilities: [
      { name: "Digital Transformation", desc: "Modernise without betting the business on a big bang." },
      { name: "Technology Strategy", desc: "A roadmap tied to outcomes, not hype." },
      { name: "Architecture Design", desc: "Systems designed to scale and stay affordable." },
      { name: "CTO-as-a-Service", desc: "Senior technical leadership, on demand." },
    ],
    pressures: [
      "Big decisions with no technical counsel",
      "Modernisation feels too risky to start",
      "Engineering and strategy are misaligned",
    ],
    approach: [
      "Independent, senior judgment with no vendor agenda",
      "Incremental modernisation that de-risks every step",
      "A roadmap that ties engineering to business outcomes",
    ],
    architecture: ["Assessment", "Strategy", "Roadmap", "Architecture", "Execution", "Review"],
  },

  "managed-it": {
    statLine: "Operations that never sleep, so you can",
    stats: [
      { value: "99.99%", label: "Uptime target" },
      { value: "24/7", label: "Monitoring & support" },
      { value: "<15m", label: "Response target" },
      { value: "365", label: "Days covered" },
    ],
    capabilities: [
      { name: "Infrastructure Management", desc: "Your systems maintained and patched, without the headcount." },
      { name: "Monitoring", desc: "Problems caught and fixed before you feel them." },
      { name: "Help Desk", desc: "Real people resolving real issues, fast." },
      { name: "Cloud Operations", desc: "Cloud run as a discipline: cost, security, uptime." },
    ],
    pressures: [
      "Systems break outside business hours",
      "A small IT team is stretched thin",
      "No one owns uptime end to end",
    ],
    approach: [
      "Round-the-clock monitoring catches issues before users do",
      "We extend your team so nothing waits on one person",
      "Clear ownership of uptime, cost and security",
    ],
    architecture: ["Endpoints", "Monitoring", "Alerting", "Help Desk", "Remediation", "Reporting"],
  },
};

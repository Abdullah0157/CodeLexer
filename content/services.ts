import type { Service } from "@/lib/types";

/**
 * All 10 service hubs, populated from Volume II §08.
 * One [slug] route renders every one of these.
 */
export const services: Service[] = [
  {
    slug: "software-engineering",
    name: "Software Engineering",
    index: "01",
    h1: "Software engineered to outlast your roadmap.",
    promise: "Software engineered to outlast your roadmap.",
    problem:
      "Custom systems for companies whose off-the-shelf options ran out. We build the core software your business actually runs on, and architect it so it's still an asset in five years.",
    subServices: [
      { name: "Custom Software" },
      { name: "Enterprise Apps" },
      { name: "SaaS" },
      { name: "ERP" },
      { name: "CRM" },
    ],
    stack: ["TypeScript", "Go", "Rust", "Postgres", "gRPC"],
    seo: {
      title: "Custom Software Development Company | CodeLexer",
      description:
        "Enterprise software engineering, SaaS, ERP and CRM systems built to last. CodeLexer engineers the software your business runs on.",
      keywords: [
        "custom software development company",
        "enterprise software engineering",
        "SaaS development company",
      ],
    },
  },
  {
    slug: "web-development",
    name: "Web Development",
    index: "02",
    h1: "Web platforms that perform under real load.",
    promise: "Web platforms that perform under real load.",
    problem:
      "Corporate sites, commerce and portals engineered for speed, scale and conversion, the kind of front-end that makes the whole company look more capable.",
    subServices: [
      { name: "Corporate Websites" },
      { name: "E-commerce" },
      { name: "Progressive Web Apps" },
      { name: "Customer Portals" },
      { name: "Business Portals" },
    ],
    stack: ["Next.js", "React", "Node", "Headless Commerce", "Edge CDN"],
    seo: {
      title: "Enterprise Web Development Company | CodeLexer",
      description:
        "High-performance corporate sites, headless e-commerce and PWAs engineered for scale and conversion.",
      keywords: [
        "enterprise web development",
        "headless e-commerce development",
        "progressive web app development",
      ],
    },
  },
  {
    slug: "mobile-development",
    name: "Mobile Applications",
    index: "03",
    h1: "One codebase. Every device. No compromise.",
    promise: "One codebase. Every device. No compromise.",
    problem:
      "Native-quality apps that ship to both stores without doubling your team, engineered for the reviews, the ratings, and the retention that follow.",
    subServices: [
      { name: "iOS" },
      { name: "Android" },
      { name: "Flutter" },
      { name: "React Native" },
      { name: "Cross-platform" },
    ],
    stack: ["Swift", "Kotlin", "Dart", "Expo"],
    seo: {
      title: "Mobile App Development Company | CodeLexer",
      description:
        "Native-quality iOS, Android, Flutter and React Native apps built for retention.",
      keywords: [
        "mobile app development company",
        "Flutter development company",
        "React Native app development",
      ],
    },
  },
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    index: "04",
    h1: "AI that ships to production, not just the demo.",
    promise: "AI that ships to production, not just the demo.",
    problem:
      "Agents, automation and models wired into the systems your business actually uses, with the evaluation, guardrails and monitoring that separate a product from a prototype.",
    subServices: [
      { name: "AI Automation" },
      { name: "AI Agents" },
      { name: "Chatbots" },
      { name: "Machine Learning" },
      { name: "Computer Vision" },
      { name: "Generative AI" },
    ],
    stack: ["Python", "PyTorch", "LangGraph", "Vector DBs", "RAG"],
    seo: {
      title: "AI Development Company | CodeLexer",
      description:
        "Production AI: agents, automation, machine learning, computer vision and generative AI wired into your systems.",
      keywords: [
        "AI development company",
        "AI agents development",
        "generative AI consulting",
        "computer vision company",
      ],
    },
  },
  {
    slug: "cloud-devops",
    name: "Cloud & DevOps",
    index: "05",
    h1: "Infrastructure that scales while you sleep.",
    promise: "Infrastructure that scales while you sleep.",
    problem:
      "Cloud architecture, pipelines and automation that turn deploys into non-events and 3am pages into a memory.",
    subServices: [
      { name: "AWS" },
      { name: "Azure" },
      { name: "Google Cloud" },
      { name: "Kubernetes" },
      { name: "Docker" },
      { name: "CI/CD" },
      { name: "Infrastructure Automation" },
    ],
    stack: ["Terraform", "Helm", "ArgoCD", "Observability"],
    seo: {
      title: "DevOps & Cloud Consulting Company | CodeLexer",
      description:
        "Cloud architecture, Kubernetes and CI/CD automation across AWS, Azure and Google Cloud.",
      keywords: [
        "DevOps consulting company",
        "Kubernetes consulting",
        "cloud infrastructure automation",
      ],
    },
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    index: "06",
    h1: "Security that assumes the breach.",
    promise: "Security that assumes the breach.",
    problem:
      "Assessments, testing and compliance built on the assumption that determined attackers get in, so your systems are ready when they try.",
    subServices: [
      { name: "Security Assessments" },
      { name: "Penetration Testing" },
      { name: "Compliance" },
      { name: "Security Monitoring" },
    ],
    stack: ["SOC 2", "ISO 27001", "OWASP", "SIEM"],
    seo: {
      title: "Penetration Testing & Security Company | CodeLexer",
      description:
        "Security assessments, penetration testing, compliance and monitoring for regulated and high-stakes systems.",
      keywords: [
        "penetration testing services",
        "SOC 2 compliance consulting",
        "application security assessment",
      ],
    },
  },
  {
    slug: "ui-ux-design",
    name: "UI / UX Design",
    index: "07",
    h1: "Design that survives contact with users.",
    promise: "Design that survives contact with users.",
    problem:
      "Research-led product design that holds up in production, not just in the pitch deck, because the people designing it sit with the people building it.",
    subServices: [
      { name: "Product Design" },
      { name: "UX Research" },
      { name: "Wireframes" },
      { name: "Prototypes" },
      { name: "Branding" },
    ],
    stack: ["Figma", "Design Systems", "Usability Testing"],
    seo: {
      title: "Product Design & UX Agency | CodeLexer",
      description:
        "Research-led product design, UX research and enterprise design systems that hold up in production.",
      keywords: [
        "product design agency",
        "UX research services",
        "enterprise design systems",
      ],
    },
  },
  {
    slug: "data-engineering",
    name: "Data Engineering",
    index: "08",
    h1: "Turn data exhaust into decisions.",
    promise: "Turn data exhaust into decisions.",
    problem:
      "Pipelines, warehouses and dashboards that make your data trustworthy enough to bet the business on.",
    subServices: [
      { name: "Business Intelligence" },
      { name: "Data Engineering" },
      { name: "Dashboards" },
      { name: "Analytics" },
      { name: "Data Warehousing" },
    ],
    stack: ["Snowflake", "dbt", "Airflow", "BigQuery"],
    seo: {
      title: "Data Engineering & BI Company | CodeLexer",
      description:
        "Data pipelines, warehousing, dashboards and analytics you can bet the business on.",
      keywords: [
        "data engineering services",
        "business intelligence consulting",
        "data warehouse implementation",
      ],
    },
  },
  {
    slug: "consulting",
    name: "Consulting",
    index: "09",
    h1: "The technical judgment your board is missing.",
    promise: "The technical judgment your board is missing.",
    problem:
      "Strategy, architecture and fractional leadership from engineers who've shipped at scale, so your biggest technology decisions aren't guesses.",
    subServices: [
      { name: "Digital Transformation" },
      { name: "Technology Strategy" },
      { name: "Architecture Design" },
      { name: "CTO-as-a-Service" },
    ],
    stack: ["Architecture Review", "Roadmapping", "Due Diligence"],
    seo: {
      title: "Technology Consulting & Fractional CTO | CodeLexer",
      description:
        "Digital transformation, architecture and CTO-as-a-service from engineers who've shipped at scale.",
      keywords: [
        "technology consulting company",
        "software architecture consulting",
        "fractional CTO services",
      ],
    },
  },
  {
    slug: "managed-it",
    name: "Managed IT",
    index: "10",
    h1: "Operations that never sleep, so you can.",
    promise: "Operations that never sleep, so you can.",
    problem:
      "Infrastructure, monitoring and support run as a discipline, so the systems you depend on stay boring, in the best possible way.",
    subServices: [
      { name: "Infrastructure Management" },
      { name: "Monitoring" },
      { name: "Help Desk" },
      { name: "Cloud Operations" },
    ],
    stack: ["24/7 Monitoring", "Incident Response", "SLAs"],
    seo: {
      title: "Managed IT & Cloud Operations | CodeLexer",
      description:
        "Infrastructure management, monitoring, help desk and cloud operations run as a discipline.",
      keywords: [
        "managed IT services",
        "cloud operations management",
        "infrastructure monitoring services",
      ],
    },
  },
];

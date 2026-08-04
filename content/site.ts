import type { Metric } from "@/lib/types";

export const site = {
  name: "CodeLexer",
  tagline: "Complex engineering. Elegant execution.",
  description:
    "CodeLexer is an elite global software engineering company. We build products, platforms, AI systems and enterprise solutions for ambitious businesses.",
  url: "https://codelexer.com",
  // Leads route here (server action → email). Swap for CRM later.
  contactEmail: "hello@codelexer.com",
  nav: [
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Work", href: "/work" },
    { label: "Company", href: "/company/about" },
    { label: "Insights", href: "/insights" },
  ],
  cta: { label: "Start a project", href: "/contact" },
} as const;

export type Market = { name: string; code: string; lat: number; lng: number };

export const marketsGeo: Market[] = [
  { name: "United States", code: "US", lat: 38.9, lng: -77.0 },
  { name: "Canada", code: "CA", lat: 45.4, lng: -75.7 },
  { name: "United Kingdom", code: "GB", lat: 51.5, lng: -0.12 },
  { name: "Germany", code: "DE", lat: 52.52, lng: 13.4 },
  { name: "Australia", code: "AU", lat: -33.87, lng: 151.21 },
  { name: "Netherlands", code: "NL", lat: 52.37, lng: 4.9 },
  { name: "Switzerland", code: "CH", lat: 47.37, lng: 8.54 },
  { name: "Singapore", code: "SG", lat: 1.35, lng: 103.82 },
  { name: "United Arab Emirates", code: "AE", lat: 25.2, lng: 55.27 },
  { name: "Saudi Arabia", code: "SA", lat: 24.71, lng: 46.68 },
];

export const markets: string[] = marketsGeo.map((m) => m.name);

// SAMPLE metrics, replace with verified numbers before launch.
export const proofMetrics: Metric[] = [
  { value: "10", label: "Markets served" },
  { value: "99.99%", label: "Uptime targets" },
  { value: "Prod AI", label: "Not demos" },
  { value: "SOC 2", label: "Aligned delivery" },
];

// The "Resolve → Architect → Build → Scale" method (lexer → compile).
export const process = [
  {
    k: "Resolve",
    d: "We treat ambiguity the way a compiler treats source, resolving it into precise, agreed tokens before anyone writes code.",
  },
  {
    k: "Architect",
    d: "You see the system's architecture, trade-offs and risks up front. No black boxes, no surprises at delivery.",
  },
  {
    k: "Build",
    d: "Senior engineers ship in tight iterations, with the tests, reviews and observability that make quality the default.",
  },
  {
    k: "Scale",
    d: "We harden for real load and hand over a system that's still an asset, and an engineering team that's still reachable.",
  },
];

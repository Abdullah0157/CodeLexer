/**
 * Content model — Volume II §13. These types are the contract the
 * whole site is data-driven from. MDX/TS content files satisfy them,
 * and one [slug] template renders every instance. Swappable for a
 * headless CMS later without touching components.
 */

export type Seo = {
  title: string;
  description: string;
  keywords: string[];
};

export type SubService = {
  name: string;
  blurb?: string;
};

export type Service = {
  slug: string;
  name: string;
  index: string; // "01".."10"
  h1: string;
  promise: string; // the one-line quote
  problem: string;
  subServices: SubService[];
  stack: string[];
  seo: Seo;
};

export type Industry = {
  slug: string;
  name: string;
  pressure: string;
  angle: string;
  trustSignal: string;
};

export type CaseStudy = {
  slug: string;
  client: string;
  outcome: string;
  industry: string;
  services: string[];
  stack: string[];
  timeline?: string;
  challenge: string;
  architecture?: string;
  build?: string;
  metrics: { label: string; value: string }[];
  quote?: { text: string; author: string };
  published: boolean;
  sample?: boolean; // placeholder until a real engagement is cleared
};

export type Metric = { value: string; label: string };

export type Role = {
  slug: string;
  title: string;
  team: string;
  location: string;
  type: string;
  body: string;
  applyUrl: string;
};

export type PostBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "code"; code: string }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string; // ISO
  tags: string[];
  readingTime: string;
  blocks: PostBlock[];
};

export type Resource = {
  slug: string;
  title: string;
  kind: string;
  gated: boolean;
  excerpt: string;
};

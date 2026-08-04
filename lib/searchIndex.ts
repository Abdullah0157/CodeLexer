import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { caseStudies } from "@/content/work";
import { posts } from "@/content/posts";
import { resources } from "@/content/resources";
import { legalDocs } from "@/content/legal";
import { roles } from "@/content/roles";

export type SearchDoc = {
  title: string;
  href: string;
  type: string;
  keywords: string;
};

/**
 * Flat search index over all content. Used by the /search page and
 * (in P3) the ⌘K command palette. Built at module load from the same
 * typed content the pages render — no drift.
 */
export const searchIndex: SearchDoc[] = [
  { title: "Home", href: "/", type: "Page", keywords: "codelexer software engineering" },
  { title: "About", href: "/company/about", type: "Page", keywords: "about company principles team" },
  { title: "Work", href: "/work", type: "Page", keywords: "case studies portfolio proof" },
  { title: "Careers", href: "/careers", type: "Page", keywords: "jobs hiring roles" },
  { title: "Insights", href: "/insights", type: "Page", keywords: "blog articles engineering" },
  { title: "Resources", href: "/resources", type: "Page", keywords: "playbooks guides checklists" },
  { title: "FAQ", href: "/faq", type: "Page", keywords: "questions engagement pricing security" },
  { title: "Contact", href: "/contact", type: "Page", keywords: "start a project enquiry scoping" },

  ...services.map((s) => ({
    title: s.name,
    href: `/services/${s.slug}`,
    type: "Service",
    keywords: [s.h1, ...s.subServices.map((x) => x.name), ...s.stack, ...s.seo.keywords].join(" ").toLowerCase(),
  })),
  ...industries.map((i) => ({
    title: i.name,
    href: `/industries/${i.slug}`,
    type: "Industry",
    keywords: `${i.pressure} ${i.angle} ${i.trustSignal}`.toLowerCase(),
  })),
  ...caseStudies.filter((c) => c.published).map((c) => ({
    title: c.outcome,
    href: `/work/${c.slug}`,
    type: "Case study",
    keywords: `${c.industry} ${c.challenge} ${c.stack.join(" ")}`.toLowerCase(),
  })),
  ...posts.map((p) => ({
    title: p.title,
    href: `/insights/${p.slug}`,
    type: "Article",
    keywords: `${p.excerpt} ${p.tags.join(" ")}`.toLowerCase(),
  })),
  ...resources.map((r) => ({
    title: r.title,
    href: "/resources",
    type: "Resource",
    keywords: `${r.kind} ${r.excerpt}`.toLowerCase(),
  })),
  ...roles.map((r) => ({
    title: r.title,
    href: `/careers/${r.slug}`,
    type: "Role",
    keywords: `${r.team} ${r.location}`.toLowerCase(),
  })),
  ...legalDocs.map((d) => ({
    title: d.title,
    href: `/legal/${d.slug}`,
    type: "Legal",
    keywords: d.intro.toLowerCase(),
  })),
];

/** Simple substring ranker — title matches beat keyword matches. */
export function searchDocs(query: string, limit = 20): SearchDoc[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const scored = searchIndex
    .map((d) => {
      const title = d.title.toLowerCase();
      let score = 0;
      if (title.includes(q)) score += 10;
      if (title.startsWith(q)) score += 5;
      if (d.keywords.includes(q)) score += 3;
      return { d, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
  return scored.map((x) => x.d);
}

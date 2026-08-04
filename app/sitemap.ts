import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { industryTiles } from "@/content/industriesGrid";
import { caseStudies } from "@/content/caseStudies";
import { posts } from "@/content/posts";
import { roles } from "@/content/roles";
import { legalDocs } from "@/content/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const now = new Date();

  const staticRoutes = [
    "",
    "/services",
    "/industries",
    "/work",
    "/company/about",
    "/careers",
    "/insights",
    "/resources",
    "/faq",
    "/contact",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const dynamic = [
    ...services.map((s) => `/services/${s.slug}`),
    ...industryTiles.map((t) => `/industries/${t.slug}`),
    ...caseStudies.map((c) => `/work/${c.slug}`),
    ...posts.map((p) => `/insights/${p.slug}`),
    ...roles.map((r) => `/careers/${r.slug}`),
    ...legalDocs.map((d) => `/legal/${d.slug}`),
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...dynamic];
}

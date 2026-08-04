import Link from "next/link";
import { site } from "@/content/site";

export type Crumb = { label: string; href: string };

/**
 * Breadcrumbs, visible trail + BreadcrumbList JSON-LD for rich
 * results. Last item is the current page (not a link).
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${site.url}${c.href}`,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] text-ink-3">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.href} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-ink-2">{c.label}</span>
              ) : (
                <Link href={c.href} className="transition-colors hover:text-accent">{c.label}</Link>
              )}
              {!last ? <span aria-hidden className="text-ink-3">›</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

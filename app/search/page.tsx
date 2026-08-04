import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { SearchClient } from "./SearchClient";

export const metadata: Metadata = {
  title: "Search",
  description: "Search across CodeLexer services, industries, work and insights.",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  return (
    <>
      <PageHero eyebrow="Search" title="Find anything." />
      <Container>
        <div className="max-w-[760px] pb-[clamp(48px,10vh,120px)]">
          <SearchClient initialQuery={q ?? ""} />
        </div>
      </Container>
    </>
  );
}

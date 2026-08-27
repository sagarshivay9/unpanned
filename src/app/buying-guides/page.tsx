import type { Metadata } from "next";
import { getAllBuyingGuides } from "@/lib/content";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHead from "@/components/SectionHead";
import GuideCard from "@/components/GuideCard";

export const metadata: Metadata = {
  title: "Buying Guides",
  description: "Practical buying guides from Unpanned, across Home, Kitchen, and Tech.",
};

export default function BuyingGuidesIndexPage() {
  const guides = getAllBuyingGuides();

  return (
    <main className="px-7 py-12">
      <div className="mx-auto max-w-[1180px]">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Buying Guides" }]} />
        <SectionHead eyebrow="Start here" title="All buying guides" />

        {guides.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <GuideCard
                key={g.frontmatter.slug}
                href={`/buying-guides/${g.frontmatter.slug}`}
                category={g.frontmatter.category}
                title={g.frontmatter.title}
                description={g.frontmatter.intro}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-line p-10 text-center text-sm text-ink-soft">
            No buying guides published yet.
          </div>
        )}
      </div>
    </main>
  );
}

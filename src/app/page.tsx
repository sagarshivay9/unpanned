import Link from "next/link";
import { getAllBuyingGuides, getAllReviews, getAllComparisons } from "@/lib/content";
import { categories } from "@/data/categories";
import SectionHead from "@/components/SectionHead";
import GuideCard from "@/components/GuideCard";
import ReviewCard from "@/components/ReviewCard";
import CompareCard from "@/components/CompareCard";
import CategoryBlock from "@/components/CategoryBlock";
import HypeMeter from "@/components/HypeMeter";
import Newsletter from "@/components/Newsletter";
import { AdSlotBetweenContent } from "@/components/AdSlots";

export default function Home() {
  const guides = getAllBuyingGuides();
  const reviews = getAllReviews();
  const comparisons = getAllComparisons();
  const featuredReview = reviews[0];

  return (
    <main>
      {/* HERO */}
      <section className="px-7 pb-16 pt-[88px]">
        <div className="mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <span className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-soft before:block before:h-0.5 before:w-4 before:bg-coral">
              Independent product research
            </span>
            <h1 className="mt-5 mb-5 font-display text-[clamp(40px,5.4vw,68px)] font-bold leading-[1.05]">
              Cut through the{" "}
              <span className="bg-gradient-to-r from-coral to-kitchen bg-clip-text text-transparent">
                hype.
              </span>
              <br />
              Find what works.
            </h1>
            <p className="mb-8 max-w-[480px] text-lg text-ink-soft">
              We research, compare, and stress-test the products everyone&apos;s talking
              about — then tell you honestly which ones are worth your money.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link
                href="/buying-guides"
                className="rounded-full bg-coral px-[26px] py-4 font-semibold text-white shadow-[var(--shadow-card)]"
              >
                Explore Buying Guides
              </Link>
              <Link
                href="/reviews"
                className="rounded-full border-[1.5px] border-ink px-[26px] py-4 font-semibold text-ink hover:border-coral hover:text-coral-ink"
              >
                Browse Reviews
              </Link>
            </div>
          </div>

          {featuredReview ? (
            <div className="rounded-[22px] border border-line bg-paper-alt p-[26px] shadow-[var(--shadow-card)]">
              <div className="mb-1 text-[13px] font-semibold text-ink-soft">
                {featuredReview.frontmatter.productName} — Our Verdict
              </div>
              <HypeMeter score={featuredReview.frontmatter.overallScore} />
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-[44px] text-coral-ink">
                  {featuredReview.frontmatter.overallScore}
                </span>
                <span className="text-[15px] text-ink-soft">/ 10</span>
              </div>
              <p className="mt-2.5 text-sm text-ink-soft">{featuredReview.frontmatter.verdict}</p>
            </div>
          ) : (
            <div className="rounded-[22px] border border-dashed border-line bg-paper-alt p-[26px] text-sm text-ink-soft">
              No reviews published yet — this panel will show the latest verdict once
              content exists.
            </div>
          )}
        </div>
      </section>

      {/* FEATURED GUIDES */}
      <section className="px-7 py-16">
        <div className="mx-auto max-w-[1180px]">
          <SectionHead
            eyebrow="Start here"
            title="Featured buying guides"
            seeAllHref="/buying-guides"
            seeAllLabel="All buying guides"
          />
          {guides.length > 0 ? (
            <div className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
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
            <EmptyState label="No buying guides published yet." />
          )}
        </div>
      </section>

      {/* LATEST REVIEWS */}
      <section className="px-7 py-16">
        <div className="mx-auto max-w-[1180px]">
          <SectionHead
            eyebrow="Fresh off the test bench"
            title="Latest reviews"
            seeAllHref="/reviews"
            seeAllLabel="All reviews"
          />
          {reviews.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {reviews.map((r) => (
                <ReviewCard
                  key={r.frontmatter.slug}
                  href={`/reviews/${r.frontmatter.slug}`}
                  category={r.frontmatter.category}
                  title={r.frontmatter.productName}
                  score={r.frontmatter.overallScore}
                  verdictLabel={
                    r.frontmatter.overallScore >= 8.5
                      ? "Worth It"
                      : r.frontmatter.overallScore >= 6.5
                        ? "Solid"
                        : "Mostly Hype"
                  }
                />
              ))}
            </div>
          ) : (
            <EmptyState label="No reviews published yet." />
          )}
        </div>
      </section>

      {/* COMPARISONS */}
      <section className="px-7 py-16">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-12">
            <AdSlotBetweenContent />
          </div>
          <SectionHead
            eyebrow="Head to head"
            title="Popular comparisons"
            seeAllHref="/comparisons"
            seeAllLabel="All comparisons"
          />
          {comparisons.length > 0 ? (
            <div className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
              {comparisons.map((c) => (
                <CompareCard
                  key={c.frontmatter.slug}
                  href={`/comparisons/${c.frontmatter.slug}`}
                  category={c.frontmatter.category}
                  productA={c.frontmatter.productA}
                  productB={c.frontmatter.productB}
                  description={c.frontmatter.quickAnswer}
                />
              ))}
            </div>
          ) : (
            <EmptyState label="No comparisons published yet." />
          )}
        </div>
      </section>

      {/* BROWSE BY CATEGORY */}
      <section className="px-7 py-16">
        <div className="mx-auto max-w-[1180px]">
          <SectionHead eyebrow="Browse by category" title="Where to start" />
          <div className="grid gap-[22px] sm:grid-cols-3">
            {categories.map((c) => (
              <CategoryBlock key={c.slug} category={c} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY UNPANNED */}
      <section className="bg-ink px-7 py-16 text-paper">
        <div className="mx-auto max-w-[1180px]">
          <span className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-paper/60 before:block before:h-0.5 before:w-4 before:bg-kitchen">
            Why Unpanned
          </span>
          <h2 className="font-display text-[clamp(26px,3vw,34px)] font-bold">
            Four rules we don&apos;t break
          </h2>
          <div className="mt-9 grid gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                n: "01",
                h: "Independent research",
                p: "We focus on useful information rather than marketing claims.",
              },
              {
                n: "02",
                h: "Clear comparisons",
                p: "We explain meaningful differences between products.",
              },
              {
                n: "03",
                h: "Practical recommendations",
                p: "We match products to specific needs and budgets.",
              },
              {
                n: "04",
                h: "Transparent monetization",
                p: "Some links may earn us a commission at no additional cost to the reader.",
              },
            ].map((item) => (
              <div key={item.n} className="border-t-2 border-paper/20 pt-[18px]">
                <span className="mb-2.5 block font-mono text-xs font-bold text-kitchen">{item.n}</span>
                <h4 className="mb-2 font-semibold">{item.h}</h4>
                <p className="text-sm text-paper/65">{item.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL PHILOSOPHY */}
      <section className="px-7 py-16">
        <div className="mx-auto max-w-[1180px]">
          <div className="grid gap-12 rounded-[22px] border border-line bg-paper-alt p-9 sm:p-14 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-soft before:block before:h-0.5 before:w-4 before:bg-coral">
                How we work
              </span>
              <h2 className="mb-[18px] font-display text-[clamp(28px,3.4vw,38px)] font-bold">
                We don&apos;t just list products. We explain them.
              </h2>
              <p className="mb-[22px] text-base text-ink-soft">
                Every recommendation on Unpanned starts with a real question: what
                decision is the reader actually trying to make? That shapes the research
                before a single word gets written.
              </p>
              <Link
                href="/how-we-review"
                className="text-sm font-semibold text-ink hover:text-coral-ink"
              >
                How We Review Products →
              </Link>
            </div>
            <div>
              {[
                { dot: "bg-coral", h: "Research first", p: "We start with the buyer's problem, not the product's marketing." },
                { dot: "bg-kitchen", h: "Recommend second", p: "Verdicts reflect trade-offs, not just what scored highest." },
                { dot: "bg-home", h: "Monetize third", p: "Affiliate relationships never decide what we recommend." },
              ].map((step) => (
                <div key={step.h} className="flex gap-4 border-b border-line py-4 last:border-none">
                  <span className={`mt-1.5 h-2.5 w-2.5 flex-shrink-0 rounded-full ${step.dot}`} />
                  <div>
                    <h5 className="mb-1 text-[15px] font-semibold">{step.h}</h5>
                    <p className="text-[13.5px] text-ink-soft">{step.p}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="px-7 py-16">
        <div className="mx-auto max-w-[1180px]">
          <Newsletter />
        </div>
      </section>
    </main>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-line p-8 text-center text-sm text-ink-soft">
      {label}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "About Unpanned",
  description:
    "Unpanned helps shoppers cut through product hype and make better buying decisions through independent research, comparisons, reviews, and practical buying guides.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[780px] px-7 py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <h1 className="mb-5 font-display text-[clamp(30px,4vw,44px)] font-bold">About Unpanned</h1>

      <p className="mb-6 text-lg text-ink-soft">
        Unpanned helps shoppers cut through product hype and make better buying decisions
        through independent research, comparisons, reviews, and practical buying guides.
      </p>

      <div className="prose prose-neutral max-w-none prose-headings:font-display prose-headings:font-bold">
        <p>
          Unpanned researches products, compares alternatives, explains important differences,
          and helps US shoppers decide what is actually worth buying — across Home, Kitchen,
          and Tech.
        </p>

        <h2>Research first. Recommend second. Monetize third.</h2>
        <p>
          That order matters. We start with the question a reader is actually trying to
          answer, do the research to answer it honestly, and only then think about how a
          recommendation might be monetized. Some links on Unpanned are affiliate links —
          full details in our <Link href="/affiliate-disclosure">Affiliate Disclosure</Link> — but
          affiliate relationships never determine what we recommend. See our{" "}
          <Link href="/editorial-policy">Editorial Policy</Link> for the full picture.
        </p>

        <h2>What We&apos;re Not Trying to Be</h2>
        <p>
          Unpanned isn&apos;t an Amazon clone, a coupon site, or a content farm. We don&apos;t
          use fake urgency, fake countdown timers, or exaggerated &ldquo;must-buy&rdquo;
          language. Every recommendation is meant to hold up to a reader who reads the whole
          article, not just the headline.
        </p>

        <h2>How We Work</h2>
        <p>
          Every review breaks down performance, build quality, ease of use, features, value,
          and design — see exactly how in our <Link href="/how-we-review">Review Methodology</Link>.
        </p>
      </div>
    </main>
  );
}

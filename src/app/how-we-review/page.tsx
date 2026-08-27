import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "How We Review",
  description: "Unpanned's product review methodology.",
};

export default function HowWeReviewPage() {
  return (
    <LegalPageLayout title="How We Review" lastUpdated="August 24, 2026">
      <p>
        Every rating on Unpanned is built from the same set of evaluation factors, weighed
        against who the product is actually for. This page explains what goes into that
        process.
      </p>

      <h2>Evaluation Factors</h2>
      <ul>
        <li><strong>Performance</strong> — does the product do what it claims to do?</li>
        <li><strong>Build quality</strong> — materials, durability, and construction.</li>
        <li><strong>Ease of use</strong> — setup, controls, and everyday usability.</li>
        <li><strong>Features</strong> — what&apos;s included, and how useful it actually is.</li>
        <li><strong>Reliability</strong> — how the product holds up over time.</li>
        <li><strong>Design</strong> — form factor, footprint, and aesthetics.</li>
        <li><strong>Value</strong> — performance and quality relative to price.</li>
        <li><strong>Suitability</strong> — fit for the intended user and use case.</li>
        <li><strong>Competition</strong> — how it stacks up against real alternatives.</li>
        <li><strong>Long-term usefulness</strong> — whether it holds up beyond the first impression.</li>
      </ul>

      <h2>What We Distinguish Between</h2>
      <p>Every review is clear about which of the following informed a given claim:</p>
      <ul>
        <li>
          <strong>Firsthand testing</strong> — something we actually used and observed
          ourselves.
        </li>
        <li>
          <strong>Manufacturer specifications</strong> — figures provided by the brand, not
          independently verified by us.
        </li>
        <li>
          <strong>Editorial analysis</strong> — our interpretation of how those specs and
          testing results translate to real-world use.
        </li>
      </ul>
      <p>
        We do not claim to have personally tested a product unless that testing actually
        happened.
      </p>

      <h2>Ratings</h2>
      <p>
        Numerical ratings (e.g., 8.7/10) are used only when there is a legitimate editorial
        basis for them, broken down by the factors above. We do not adjust ratings to increase
        affiliate conversions — see our <Link href="/editorial-policy">Editorial Policy</Link>.
      </p>
    </LegalPageLayout>
  );
}

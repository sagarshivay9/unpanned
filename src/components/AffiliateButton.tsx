"use client";

import { trackAffiliateClick } from "@/lib/analytics";

interface AffiliateButtonProps {
  retailer: string;
  url?: string;
  cta?: string;
  /** Used for affiliate_click event tracking (blueprint §52) */
  product: string;
  article?: string;
  category?: string;
  placement?: string;
}

/**
 * Renders a real affiliate link when a URL is provided. When no URL exists
 * yet (no confirmed affiliate relationship for this retailer), renders a
 * disabled state instead of a fabricated link — per blueprint §23, retailer
 * availability must never be invented.
 */
export default function AffiliateButton({
  retailer,
  url,
  cta = "Check Current Price",
  product,
  article,
  category,
  placement,
}: AffiliateButtonProps) {
  if (!url) {
    return (
      <span
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-line px-6 py-3 text-sm font-semibold text-ink-soft"
        title={`No confirmed ${retailer} affiliate link yet`}
      >
        {cta} at {retailer} — link pending
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="sponsored noopener noreferrer"
      onClick={() => trackAffiliateClick({ product, retailer, article, category, placement })}
      className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-card)] transition-colors hover:bg-coral-ink"
    >
      {cta} at {retailer}
    </a>
  );
}

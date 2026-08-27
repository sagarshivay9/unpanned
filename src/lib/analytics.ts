// Affiliate click event tracking, per blueprint §52. Pushes to gtag if
// Google Analytics has been wired up (see NEXT_PUBLIC_GA_ID in .env.example);
// safely no-ops otherwise, so this can be called immediately even before
// analytics is actually connected.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export interface AffiliateClickParams {
  product: string;
  retailer: string;
  article?: string;
  category?: string;
  placement?: string;
}

export function trackAffiliateClick(params: AffiliateClickParams) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "affiliate_click", params);
}

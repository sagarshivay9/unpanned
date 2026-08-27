/**
 * Reserved ad slot components, per blueprint §24. Each renders nothing
 * (`null`) until NEXT_PUBLIC_ADS_ENABLED is set to "true" (see
 * .env.example), so no placeholder ad boxes clutter the site pre-approval.
 * The components are already wired into the layout/templates below, so
 * turning ads on later requires no layout changes — just flipping the flag
 * and dropping in real AdSense unit code where noted.
 */

interface AdSlotProps {
  id: string;
  minHeight?: number;
}

function AdSlot({ id, minHeight = 90 }: AdSlotProps) {
  const adsEnabled = process.env.NEXT_PUBLIC_ADS_ENABLED === "true";
  if (!adsEnabled) return null;

  return (
    <div
      data-ad-slot={id}
      style={{ minHeight }}
      className="flex items-center justify-center rounded-lg border border-dashed border-line text-xs text-ink-soft"
    >
      {/* Real AdSense <ins> unit code goes here once approved */}
      Ad slot: {id}
    </div>
  );
}

export const AdSlotHeader = () => <AdSlot id="header" minHeight={90} />;
export const AdSlotInArticle = () => <AdSlot id="in-article" minHeight={250} />;
export const AdSlotSidebar = () => <AdSlot id="sidebar" minHeight={600} />;
export const AdSlotBetweenContent = () => <AdSlot id="between-content" minHeight={250} />;
export const AdSlotFooter = () => <AdSlot id="footer" minHeight={90} />;

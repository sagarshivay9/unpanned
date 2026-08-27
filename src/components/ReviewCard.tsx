import Link from "next/link";
import CatChip from "@/components/CatChip";
import HypeMeter from "@/components/HypeMeter";
import type { CategorySlug } from "@/data/categories";

const imgTint: Record<CategorySlug, string> = {
  home: "bg-home-tint",
  kitchen: "bg-kitchen-tint",
  tech: "bg-tech-tint",
};

interface ReviewCardProps {
  href: string;
  category: CategorySlug;
  title: string;
  score: number;
  verdictLabel: string;
}

export default function ReviewCard({ href, category, title, score, verdictLabel }: ReviewCardProps) {
  return (
    <Link
      href={href}
      className="rounded-2xl border border-line bg-paper-alt p-[18px] transition-transform hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
    >
      <div className={`mb-3.5 h-[120px] rounded-[10px] font-mono text-xs ${imgTint[category]} flex items-center justify-center text-ink-soft`}>
        Photo
      </div>
      <CatChip category={category} />
      <h4 className="mt-2.5 mb-1 text-[15.5px] font-semibold">{title}</h4>
      <HypeMeter score={score} variant="mini" />
      <span className="font-mono text-[11px] font-semibold text-ink-soft">
        {score} — {verdictLabel}
      </span>
    </Link>
  );
}

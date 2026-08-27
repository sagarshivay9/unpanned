import Link from "next/link";
import CatChip from "@/components/CatChip";
import type { CategorySlug } from "@/data/categories";

const imgTint: Record<CategorySlug, string> = {
  home: "bg-home-tint text-[#0b7a5f]",
  kitchen: "bg-kitchen-tint text-[#8a5a00]",
  tech: "bg-tech-tint text-[#5c3fd6]",
};

interface GuideCardProps {
  href: string;
  category: CategorySlug;
  title: string;
  description: string;
}

export default function GuideCard({ href, category, title, description }: GuideCardProps) {
  return (
    <Link
      href={href}
      className="group overflow-hidden rounded-[22px] border border-line bg-paper-alt transition-transform hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
    >
      <div className={`flex h-[170px] items-center justify-center font-mono text-xs ${imgTint[category]}`}>
        Product photography
      </div>
      <div className="p-5 pb-6">
        <CatChip category={category} />
        <h3 className="mt-3 mb-2 text-[19px] font-bold">{title}</h3>
        <p className="mb-4 text-[14.5px] text-ink-soft">{description}</p>
        <span className="text-[13.5px] font-semibold text-ink">Read guide →</span>
      </div>
    </Link>
  );
}

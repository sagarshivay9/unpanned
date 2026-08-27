import type { CategorySlug } from "@/data/categories";

const styles: Record<CategorySlug, string> = {
  home: "bg-home-tint text-home",
  kitchen: "bg-kitchen-tint text-[#8A5A00]",
  tech: "bg-tech-tint text-tech",
};

const labels: Record<CategorySlug, string> = {
  home: "Home",
  kitchen: "Kitchen",
  tech: "Tech",
};

export default function CatChip({ category }: { category: CategorySlug }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-[5px] font-mono text-[11px] font-semibold uppercase tracking-wider ${styles[category]}`}
    >
      {labels[category]}
    </span>
  );
}

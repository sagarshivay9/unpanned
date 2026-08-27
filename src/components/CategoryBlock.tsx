import Link from "next/link";
import type { Category } from "@/data/categories";

const bg: Record<string, string> = {
  home: "bg-home-tint",
  kitchen: "bg-kitchen-tint",
  tech: "bg-tech-tint",
};

const heading: Record<string, string> = {
  home: "text-[#0b7a5f]",
  kitchen: "text-[#8a5a00]",
  tech: "text-[#5c3fd6]",
};

export default function CategoryBlock({ category }: { category: Category }) {
  return (
    <Link
      href={`/${category.slug}`}
      className={`flex min-h-[220px] flex-col justify-between rounded-[22px] p-8 ${bg[category.slug]}`}
    >
      <div>
        <h3 className={`font-display text-[26px] font-bold ${heading[category.slug]}`}>{category.name}</h3>
        <p className="mt-2.5 text-[14.5px] text-ink-soft">{category.homepageBlurb}</p>
      </div>
      <div className="mt-5 flex h-10 w-10 items-center justify-center rounded-full bg-paper-alt text-lg">
        →
      </div>
    </Link>
  );
}

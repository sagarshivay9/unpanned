export type CategorySlug = "home" | "kitchen" | "tech";

export interface Category {
  slug: CategorySlug;
  name: string;
  /** Short description used on category pages (blueprint §44) */
  description: string;
  /** Blurb used on homepage "Browse by Category" cards (blueprint §8, Section 4) */
  homepageBlurb: string;
  subcategories: string[];
  colorVar: string; // Tailwind theme color token name, e.g. "home"
  tintVar: string;
}

// Categories and subcategories sourced directly from blueprint §5.
// Do not add categories beyond these three at launch (blueprint §5: "Do NOT launch
// with dozens of empty categories").
export const categories: Category[] = [
  {
    slug: "home",
    name: "Home",
    description:
      "Research, reviews, comparisons, and buying guides for practical home products, from cleaning and organization to smart home gear and home office essentials.",
    homepageBlurb: "Practical products for better living spaces.",
    subcategories: [
      "Cleaning",
      "Home Organization",
      "Home Office",
      "Smart Home",
      "Lighting",
      "Furniture & Accessories",
    ],
    colorVar: "home",
    tintVar: "home-tint",
  },
  {
    slug: "kitchen",
    name: "Kitchen",
    description:
      "Practical research and buying guides for appliances, tools, coffee gear, and everyday kitchen products.",
    homepageBlurb: "Tools and appliances worth considering.",
    subcategories: [
      "Coffee & Tea",
      "Air Fryers",
      "Cooking Appliances",
      "Kitchen Tools",
      "Food Storage",
      "Small Appliances",
    ],
    colorVar: "kitchen",
    tintVar: "kitchen-tint",
  },
  {
    slug: "tech",
    name: "Tech",
    description:
      "Independent research on computer accessories, phone gear, audio, and desk setups — without the marketing noise.",
    homepageBlurb: "Useful technology without the marketing noise.",
    subcategories: [
      "Computer Accessories",
      "Phone Accessories",
      "Audio",
      "Chargers & Power",
      "Smart Devices",
      "Desk Setup",
    ],
    colorVar: "tech",
    tintVar: "tech-tint",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

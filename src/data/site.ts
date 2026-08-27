// Navigation and footer structure sourced from blueprint §6 and §9.
// NOTE: blueprint §6 lists "Home" twice in the nav ("Home, Home, Kitchen, Tech...").
// Treated as a duplication and collapsed to a single "Home" entry — flagged to user.

export const primaryNav = [
  { label: "Home", href: "/home" },
  { label: "Kitchen", href: "/kitchen" },
  { label: "Tech", href: "/tech" },
  { label: "Reviews", href: "/reviews" },
  { label: "Comparisons", href: "/comparisons" },
  { label: "Buying Guides", href: "/buying-guides" },
  { label: "About", href: "/about" },
];

export const footerColumns = [
  {
    heading: "Explore",
    links: [
      { label: "Home", href: "/home" },
      { label: "Kitchen", href: "/kitchen" },
      { label: "Tech", href: "/tech" },
      { label: "Reviews", href: "/reviews" },
      { label: "Comparisons", href: "/comparisons" },
      { label: "Buying Guides", href: "/buying-guides" },
    ],
  },
  {
    heading: "About",
    links: [
      { label: "About Unpanned", href: "/about" },
      { label: "How We Review", href: "/how-we-review" },
      { label: "Editorial Policy", href: "/editorial-policy" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

export const footerDisclosure =
  "Unpanned may earn a commission when you purchase through links on our website. This does not increase your purchase price.";

export const siteTagline = "Cut Through the Hype. Find What Works.";

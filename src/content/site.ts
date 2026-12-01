/**
 * Single source of truth for personal details.
 * Anything set to `null` is hidden across the site until you fill it in.
 */
export const site = {
  name: "Muhammad Uzair Majeed",
  shortName: "Uzair Majeed",
  initials: "UM",
  role: "Product Designer",
  roleLong: "Product Designer / UI/UX Designer",
  location: "Lahore, Pakistan",
  yearsOfExperience: "5",
  url: "https://uzairmajeed.com", // update to your production domain
  description:
    "Muhammad Uzair Majeed is a Product Designer with about five years of experience designing web and mobile products across fintech, healthcare, logistics, sports tech and more.",

  // Add your email here and it appears in the header CTA, contact page and footer.
  email: null as string | null,

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/uzair-majeed/" },
    { label: "Behance", href: "https://www.behance.net/Uzairmajeed009" },
  ],

  // Set to true only when you are actually open to new work.
  available: false,
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/** Experience as listed on uzairmajeed.framer.website/about. Add earlier roles here. */
export const experience = [
  { company: "Musketeers Tech", role: "UI/UX Designer", period: "Jul 2023 – Present" },
  { company: "Mashkraft Innovation", role: "UI/UX Designer", period: "Mar 2023 – Jun 2023" },
  { company: "Appic Marketing", role: "Junior UI/UX Designer", period: "Sep 2022 – Mar 2023" },
] as const;

export const industries = [
  "FinTech & banking",
  "Healthcare",
  "Logistics",
  "Sports technology",
  "Automotive",
  "Restaurants & dining",
  "E-commerce",
] as const;

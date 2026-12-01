/**
 * Project content.
 *
 * Images: drop real files into /public/projects/<slug>/ and set the paths in `images`.
 * Any slot left empty renders a clearly labelled placeholder instead of fake work.
 *
 * Outcomes: only add numbers or results you can verify. The section is hidden when empty.
 */

export type ImageSlot = "hero" | "flows" | "wireframes" | "system" | "screens";

export type Project = {
  slug: string;
  name: string;
  industry: string;
  filter: "FinTech" | "Healthcare" | "Sports tech" | "Logistics" | "Commerce" | "Automotive";
  summary: string;
  role: string;
  platform?: string;
  hue: number; // oklch hue used for placeholders and accents
  device: "web" | "mobile";
  featured?: boolean;
  overview: string;
  challenge: string;
  responsibilities: string[];
  approach: string[];
  features: string[];
  outcomes?: string[];
  images: Partial<Record<ImageSlot, string>>;
};

const defaultResponsibilities = [
  "Product discovery and requirement mapping",
  "User flows and information architecture",
  "Wireframes and design exploration",
  "High-fidelity UI for all key screens",
  "Component library and design system",
  "Developer handoff and design QA",
];

export const projects: Project[] = [
  {
    slug: "cadnz",
    name: "Cadnz",
    industry: "FinTech · Enterprise finance",
    filter: "FinTech",
    summary: "Banking and enterprise financial management, designed to make dense financial data easy to read and act on.",
    role: "Product Designer",
    hue: 255,
    device: "web",
    featured: true,
    overview:
      "Cadnz is a FinTech product for banking and enterprise financial management. The design work covered how businesses view, manage and act on their financial information.",
    challenge:
      "Enterprise finance tools carry a lot of data and a lot of risk. The interface had to stay clear and trustworthy while still giving power users fast access to detail.",
    responsibilities: defaultResponsibilities,
    approach: [
      "Mapped the core financial journeys before any visual work",
      "Grouped data by the decisions users need to make, not by database tables",
      "Kept a calm visual language so numbers and states stand out",
    ],
    features: ["Financial overview and reporting views", "Account and transaction management", "Enterprise-level structure and permissions"],
    images: {
      hero: "/projects/cadnz/hero.svg",
      flows: "/projects/cadnz/flows.svg",
      wireframes: "/projects/cadnz/wireframes.svg",
      system: "/projects/cadnz/design-system.svg",
      screens: "/projects/cadnz/final-ui.svg",
    },
  },
  {
    slug: "baseball-blitz",
    name: "Baseball Blitz",
    industry: "Sports technology",
    filter: "Sports tech",
    summary: "A sports technology platform for baseball, covering games, teams, organizations and stats across web and mobile.",
    role: "Product Designer",
    hue: 25,
    device: "web",
    featured: true,
    overview:
      "Baseball Blitz is a sports technology platform for baseball. The product brings games, teams, organizations and statistics into one connected experience.",
    challenge:
      "Sports data moves fast and every role sees it differently. Scorers, managers, players and fans each need a view that matches what they are doing in that moment.",
    responsibilities: defaultResponsibilities,
    approach: [
      "Designed around real game-day roles and the flows between them",
      "Built reusable patterns so new features stay consistent",
      "Balanced rich statistics with quick, glanceable layouts",
    ],
    features: ["Game, team and organization management", "Statistics and game detail views", "Web and mobile experiences"],
    images: {
      hero: "/projects/baseball-blitz/hero.svg",
      flows: "/projects/baseball-blitz/flows.svg",
      wireframes: "/projects/baseball-blitz/wireframes.svg",
      system: "/projects/baseball-blitz/design-system.svg",
      screens: "/projects/baseball-blitz/final-ui.svg",
    },
  },
  {
    slug: "concidracare",
    name: "ConcidraCare",
    industry: "Healthcare · Caregiving",
    filter: "Healthcare",
    summary: "A healthcare and caregiver application focused on clarity, calm and trust in everyday care.",
    role: "Product Designer",
    hue: 165,
    device: "mobile",
    featured: true,
    overview:
      "ConcidraCare is a healthcare and caregiver application. The design focused on making care-related tasks simple and reassuring for the people who use it.",
    challenge:
      "Care apps are used by people under pressure. Every screen had to be easy to understand at a glance, with no room for confusion around important information.",
    responsibilities: defaultResponsibilities,
    approach: [
      "Prioritised readability and clear hierarchy on small screens",
      "Used a soft, trustworthy visual tone",
      "Reduced each task to the fewest clear steps",
    ],
    features: ["Caregiver-focused mobile experience", "Clear task and information screens", "Accessible, calm visual system"],
    images: {
      hero: "/projects/concidracare/hero.svg",
      flows: "/projects/concidracare/flows.svg",
      wireframes: "/projects/concidracare/wireframes.svg",
      system: "/projects/concidracare/design-system.svg",
      screens: "/projects/concidracare/final-ui.svg",
    },
  },
  {
    slug: "sat-japan",
    name: "Sat Japan",
    industry: "Automotive · Marketplace",
    filter: "Automotive",
    summary: "An automotive marketplace and management platform for browsing vehicles and running the business behind them.",
    role: "Product Designer",
    hue: 350,
    device: "web",
    featured: true,
    overview:
      "Sat Japan is an automotive marketplace and management platform. It connects a public vehicle marketplace with the tools needed to manage it.",
    challenge:
      "A marketplace has two audiences: buyers who want to find the right vehicle quickly, and the team that manages listings and operations behind the scenes.",
    responsibilities: defaultResponsibilities,
    approach: [
      "Separated the buyer journey from the management workflows",
      "Designed listing layouts that make vehicle details easy to compare",
      "Kept management screens efficient for repeated daily use",
    ],
    features: ["Vehicle marketplace and listings", "Management platform for operations", "Responsive layouts for web"],
    images: {
      hero: "/projects/sat-japan/hero.svg",
      flows: "/projects/sat-japan/flows.svg",
      wireframes: "/projects/sat-japan/wireframes.svg",
      system: "/projects/sat-japan/design-system.svg",
      screens: "/projects/sat-japan/final-ui.svg",
    },
  },
  {
    slug: "crickslab",
    name: "Crickslab",
    industry: "Sports technology · Cricket analytics",
    filter: "Sports tech",
    summary: "Cricket technology and analytics, turning match and player data into something coaches and fans can use.",
    role: "Product Designer",
    hue: 140,
    device: "mobile",
    featured: true,
    overview:
      "Crickslab is a cricket technology and analytics product. The design work centred on presenting cricket data in a way that feels clear and engaging.",
    challenge:
      "Cricket produces a huge amount of data. The challenge was to surface what matters for each user without overwhelming them.",
    responsibilities: defaultResponsibilities,
    approach: [
      "Structured screens around the questions users ask about a match or player",
      "Used visual summaries before detailed tables",
      "Designed consistent components for scores, stats and analytics",
    ],
    features: ["Match and player analytics", "Scoring and stats views", "Mobile-first experience"],
    images: {
      hero: "/projects/crickslab/hero.svg",
      flows: "/projects/crickslab/flows.svg",
      wireframes: "/projects/crickslab/wireframes.svg",
      system: "/projects/crickslab/design-system.svg",
      screens: "/projects/crickslab/final-ui.svg",
    },
  },
  {
    slug: "skyros-logistics",
    name: "Skyros Logistics",
    industry: "Logistics · Car shipping",
    filter: "Logistics",
    summary: "Web and mobile UI/UX for a car shipping company built around reliability, efficiency and customer satisfaction.",
    role: "UI/UX Designer",
    platform: "Web & mobile",
    hue: 220,
    device: "web",
    featured: true,
    overview:
      "Skyros Logistics is a car shipping company focused on reliability, efficiency and customer satisfaction. The project covered UI/UX design for web and mobile.",
    challenge:
      "Customers shipping a vehicle want confidence. The experience needed to explain the service clearly and make getting started feel simple.",
    responsibilities: defaultResponsibilities,
    approach: [
      "Led with clarity about the service and how it works",
      "Designed a consistent experience across web and mobile",
      "Used strong hierarchy to guide customers to the next step",
    ],
    features: ["Marketing website design", "Mobile experience", "Clear service and enquiry journeys"],
    images: {
      hero: "/projects/skyros-logistics/hero.svg",
      flows: "/projects/skyros-logistics/flows.svg",
      wireframes: "/projects/skyros-logistics/wireframes.svg",
      system: "/projects/skyros-logistics/design-system.svg",
      screens: "/projects/skyros-logistics/final-ui.svg",
    },
  },
  {
    slug: "safwan-banking",
    name: "Safwan Banking",
    industry: "FinTech · Digital banking",
    filter: "FinTech",
    summary: "Digital banking and financial management, designed to make everyday money tasks feel simple and safe.",
    role: "Product Designer",
    hue: 195,
    device: "mobile",
    overview:
      "Safwan Banking is a digital banking and financial management product. The design focused on everyday money tasks and how people understand their finances.",
    challenge:
      "Banking needs to feel safe and simple at the same time. Every flow had to build trust while staying quick to complete.",
    responsibilities: defaultResponsibilities,
    approach: [
      "Designed clear, step-by-step flows for money actions",
      "Made balances, activity and status easy to scan",
      "Used consistent patterns to build user confidence",
    ],
    features: ["Account overview", "Financial management tools", "Secure, guided flows"],
    images: {
      hero: "/projects/safwan-banking/hero.svg",
      flows: "/projects/safwan-banking/flows.svg",
      wireframes: "/projects/safwan-banking/wireframes.svg",
      system: "/projects/safwan-banking/design-system.svg",
      screens: "/projects/safwan-banking/final-ui.svg",
    },
  },
  {
    slug: "medical-billing",
    name: "Medical Billing",
    industry: "Healthcare · Billing",
    filter: "Healthcare",
    summary: "Healthcare management and billing, bringing structure to complex administrative work.",
    role: "Product Designer",
    hue: 185,
    device: "web",
    overview:
      "A healthcare management and billing product. The design work covered the administrative side of healthcare, where accuracy and efficiency matter most.",
    challenge:
      "Billing workflows are detailed and repetitive. The interface had to reduce errors and keep heavy users moving quickly.",
    responsibilities: defaultResponsibilities,
    approach: [
      "Designed dense but readable data views",
      "Grouped related actions to cut down repeated work",
      "Used clear states so users always know what needs attention",
    ],
    features: ["Billing management views", "Healthcare administration tools", "Status-driven dashboards"],
    images: {
      hero: "/projects/medical-billing/hero.svg",
      flows: "/projects/medical-billing/flows.svg",
      wireframes: "/projects/medical-billing/wireframes.svg",
      system: "/projects/medical-billing/design-system.svg",
      screens: "/projects/medical-billing/final-ui.svg",
    },
  },
  {
    slug: "asian-wok",
    name: "Asianwok by Monal Restaurants",
    industry: "Restaurants · Digital dining",
    filter: "Commerce",
    summary: "A digital dining experience for Asianwok's main and Islamabad branches across web and mobile.",
    role: "UI/UX Designer",
    platform: "Web & mobile",
    hue: 40,
    device: "mobile",
    overview:
      "Asianwok by Monal Restaurants needed a digital experience that blends flavour, ambiance and convenience. The work covered web and mobile designs for the main branch and the Islamabad branch.",
    challenge:
      "Restaurant experiences live or die on appetite appeal and speed. The design had to look inviting and make browsing the menu effortless.",
    responsibilities: defaultResponsibilities,
    approach: [
      "Let food and atmosphere lead the visual design",
      "Kept menu browsing quick on small screens",
      "Shared one design language across branches and platforms",
    ],
    features: ["Web experience", "Mobile apps for the main and ISB branches", "Menu browsing and ordering journeys"],
    images: {
      hero: "/projects/asian-wok/hero.svg",
      flows: "/projects/asian-wok/flows.svg",
      wireframes: "/projects/asian-wok/wireframes.svg",
      system: "/projects/asian-wok/design-system.svg",
      screens: "/projects/asian-wok/final-ui.svg",
    },
  },
  {
    slug: "kharido-farokht",
    name: "Kharido Farokht",
    industry: "E-commerce · Mobile",
    filter: "Commerce",
    summary: "An e-commerce mobile app with curated collections, recommendations and a simple checkout.",
    role: "UI/UX Designer",
    platform: "Mobile app",
    hue: 300,
    device: "mobile",
    overview:
      "Kharido Farokht is an e-commerce mobile app built around curated collections, recommendations and a simple checkout.",
    challenge:
      "Shopping apps compete on ease. The goal was to help people discover products quickly and check out without friction.",
    responsibilities: defaultResponsibilities,
    approach: [
      "Designed discovery around curated collections",
      "Kept product pages focused on decision-making details",
      "Reduced checkout to a short, clear sequence",
    ],
    features: ["Curated collections", "Product recommendations", "Simple checkout"],
    images: {
      hero: "/projects/kharido-farokht/hero.svg",
      flows: "/projects/kharido-farokht/flows.svg",
      wireframes: "/projects/kharido-farokht/wireframes.svg",
      system: "/projects/kharido-farokht/design-system.svg",
      screens: "/projects/kharido-farokht/final-ui.svg",
    },
  },
  {
    slug: "commerce-fabric",
    name: "Commerce Fabric",
    industry: "E-commerce · Web",
    filter: "Commerce",
    summary: "A user-centric, visually engaging redesign of a fabric commerce web page.",
    role: "UI/UX Designer",
    platform: "Web",
    hue: 75,
    device: "web",
    overview:
      "Commerce Fabric is a web page redesign for a fabric commerce business, focused on making the interface more user-centric and visually engaging.",
    challenge:
      "Fabric is tactile and visual, which is hard to convey on a screen. The page had to present products richly while staying easy to shop.",
    responsibilities: defaultResponsibilities,
    approach: [
      "Gave product imagery room to breathe",
      "Simplified navigation and product discovery",
      "Built a clean, consistent layout system",
    ],
    features: ["Redesigned commerce page", "Product presentation", "Responsive web layout"],
    images: {
      hero: "/projects/commerce-fabric/hero.svg",
      flows: "/projects/commerce-fabric/flows.svg",
      wireframes: "/projects/commerce-fabric/wireframes.svg",
      system: "/projects/commerce-fabric/design-system.svg",
      screens: "/projects/commerce-fabric/final-ui.svg",
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacent(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  return { prev, next };
}

export const projectFilters = ["All", "FinTech", "Healthcare", "Sports tech", "Logistics", "Automotive", "Commerce"] as const;

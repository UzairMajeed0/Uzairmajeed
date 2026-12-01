export type Service = {
  id: string;
  number: string;
  title: string;
  short: string;
  intro: string;
  capabilities: string[];
  deliverables: string[];
  visual: "product" | "web" | "brand" | "social" | "system" | "deck";
  related: string[]; // project slugs
};

export const services: Service[] = [
  {
    id: "product-design",
    number: "01",
    title: "Product & UI/UX Design",
    short: "Web apps, mobile apps, SaaS and enterprise dashboards, from research to interactive prototype.",
    intro:
      "End-to-end product design for teams building real software. I start with the problem and the people using it, then shape flows, structure and interface until the product is ready to build.",
    capabilities: [
      "Web application design",
      "Mobile application design",
      "SaaS platforms",
      "Enterprise dashboards",
      "UX research",
      "User flows and wireframes",
      "High-fidelity UI",
      "Interactive prototypes",
    ],
    deliverables: ["User flows", "Wireframes", "High-fidelity screens", "Clickable prototype", "Developer handoff"],
    visual: "product",
    related: ["cadnz", "baseball-blitz", "concidracare"],
  },
  {
    id: "web-design",
    number: "02",
    title: "Website & Landing Page Design",
    short: "Business, startup and SaaS websites that explain clearly and convert.",
    intro:
      "Websites that make a product or business easy to understand in seconds, with layouts designed for every screen size and a clear path to the next step.",
    capabilities: [
      "Business websites",
      "Startup websites",
      "SaaS landing pages",
      "Responsive web design",
      "Conversion-focused landing pages",
    ],
    deliverables: ["Sitemap and page structure", "Desktop, tablet and mobile designs", "Component-based layouts", "Handoff for development"],
    visual: "web",
    related: ["skyros-logistics", "asian-wok", "commerce-fabric"],
  },
  {
    id: "brand-identity",
    number: "03",
    title: "Brand Identity & Logo Design",
    short: "Logos and visual identities that give products a consistent, recognisable face.",
    intro:
      "Identity work that supports the product: a mark, a colour and type system, and guidelines that keep everything consistent as the brand grows.",
    capabilities: ["Logo design", "Brand identity", "Visual identity systems", "Color and typography systems", "Brand guidelines"],
    deliverables: ["Logo suite", "Colour palette", "Typography system", "Brand guidelines"],
    visual: "brand",
    related: [],
  },
  {
    id: "social-marketing",
    number: "04",
    title: "Social Media & Marketing Design",
    short: "Posts, carousels and campaign creatives that stay on brand.",
    intro:
      "Marketing visuals built on the same design thinking as the product, so campaigns look consistent and communicate one idea at a time.",
    capabilities: [
      "Social media posts",
      "LinkedIn creatives",
      "Carousel designs",
      "Marketing campaigns",
      "Promotional creatives",
      "Digital advertisements",
    ],
    deliverables: ["Post and carousel sets", "Campaign creatives", "Ad formats in required sizes", "Reusable templates"],
    visual: "social",
    related: [],
  },
  {
    id: "design-systems",
    number: "05",
    title: "Design Systems",
    short: "Figma libraries, tokens and documentation that help teams ship consistently.",
    intro:
      "A shared visual language for designers and developers. Components, tokens and patterns that scale with the product and cut down rework.",
    capabilities: [
      "Design system architecture",
      "Figma component libraries",
      "Design tokens",
      "UI patterns",
      "Documentation",
      "Scalable component systems",
    ],
    deliverables: ["Token set", "Figma component library", "Pattern documentation", "Usage guidelines"],
    visual: "system",
    related: [],
  },
  {
    id: "presentation-design",
    number: "06",
    title: "Presentation & Visual Design",
    short: "Pitch decks and product presentations that tell a clear story.",
    intro:
      "Presentations designed like products: a clear narrative, strong hierarchy and visuals that make complex ideas easy to follow.",
    capabilities: ["Pitch decks", "Business presentations", "Product presentations", "Professional visual storytelling"],
    deliverables: ["Slide design", "Story structure", "Data and diagram visuals", "Editable master templates"],
    visual: "deck",
    related: [],
  },
];

export const process = [
  { title: "Discover", text: "Understand the business, the users and the problem worth solving." },
  { title: "Define", text: "Turn findings into clear goals, requirements and user flows." },
  { title: "Explore", text: "Sketch structure and directions with wireframes before visuals." },
  { title: "Design", text: "Craft high-fidelity UI built on a consistent component system." },
  { title: "Validate", text: "Test with prototypes and feedback, then refine what is not working." },
  { title: "Deliver", text: "Hand off organised files and support the team through build and QA." },
] as const;

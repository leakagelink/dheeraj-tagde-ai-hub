// Content taken from socilet.in and socilet.com (the owner's agency sites).
export const SOCILET = {
  name: "Socilet",
  founded: 2022,
  city: "Bhopal, India",
  headline: "India's Zero-Advance Web & App Development Partner",
  intro:
    "Socilet builds websites, mobile apps, AI solutions and business software for clients in India, USA, Canada, UK and 15+ countries. Advance ₹0: see the work first, approve it, then pay.",
  founderStory:
    "Dheeraj Tagde founded Socilet in 2022 in Bhopal with a mission to remove the \"advance payment trap\" from digital services. He pioneered the Zero Advance Payment model — clients pay only after delivery and satisfaction.",
  quote:
    "We believe in our work so much that we don't ask for payment until it's complete.",
  stats: [
    { value: "900+", label: "Projects delivered" },
    { value: "500+", label: "Happy clients" },
    { value: "15+", label: "Countries served" },
    { value: "₹0", label: "Advance payment" },
  ],
  promises: [
    "Pay only after complete project delivery",
    "No hidden or extra charges",
    "Regular progress updates throughout development",
    "Not 100% satisfied? You don't pay",
    "Support during development and after delivery",
  ],
  steps: [
    {
      title: "Share your requirements",
      body: "Tell us about your website, app or marketing goals on WhatsApp, the form or a free call. No payment, no commitment.",
    },
    {
      title: "We build with zero advance",
      body: "Our team designs and develops your project with regular progress updates. You pay nothing upfront.",
    },
    {
      title: "Review the completed work",
      body: "Check every detail and request revisions until it matches your vision.",
    },
    {
      title: "Pay only when satisfied",
      body: "Approve the work, then pay by UPI or bank transfer with a GST invoice. Post-launch support is included.",
    },
  ],
  team: ["SEO Expert", "Web Designer", "App Developer", "Social Media Manager"],
  stack: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Laravel",
    "PHP",
    "MySQL",
    "Node.js",
    "Python",
    "Firebase",
    "React Native",
    "Flutter",
    "WordPress",
    "OpenAI",
    "AWS",
    "Figma",
  ],
  partners: [
    "Easy Finance Wale",
    "KB Global Multicommodities",
    "AoneFX",
    "Comnexa API",
    "BuildMyBizOnline",
  ],
};

export type SeoPackage = {
  id: string;
  name: string;
  links: string;
  price: string;
  delivery: string;
  features: string[];
  popular?: boolean;
};

export const SEO_PACKAGES: SeoPackage[] = [
  {
    id: "boost",
    name: "BoostStarter",
    links: "250+ backlinks",
    price: "₹8,384",
    delivery: "7 days",
    features: ["100 Tier 1 backlinks", "150 Tier 2 backlinks", "Drip-feed strategy", "E-E-A-T high authority links"],
  },
  {
    id: "rank",
    name: "RankRise",
    links: "500+ backlinks",
    price: "₹14,900",
    delivery: "14 days",
    features: ["200 Tier 1 backlinks", "300 Tier 2 backlinks", "Drip-feed strategy", "Priority processing"],
    popular: true,
  },
  {
    id: "max",
    name: "DominanceMax",
    links: "750+ backlinks",
    price: "₹34,945",
    delivery: "21 days",
    features: ["300 Tier 1 backlinks", "450 Tier 2 backlinks", "Priority processing", "Monthly report"],
  },
];

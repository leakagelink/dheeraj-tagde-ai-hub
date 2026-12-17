import carbonvisitIcon from "@/assets/apps/carbonvisit.png.asset.json";
import helloAishaIcon from "@/assets/apps/hello-aisha.png.asset.json";
import noirFilesIcon from "@/assets/apps/noir-files.png.asset.json";
import quickdialIcon from "@/assets/apps/quickdial.png.asset.json";
import recordedFearIcon from "@/assets/apps/recorded-fear.png.asset.json";
import sociletAffiliateIcon from "@/assets/apps/socilet-affiliate.png.asset.json";
import sociletIcon from "@/assets/apps/socilet.jpg.asset.json";
import stoneLabyrinthIcon from "@/assets/apps/stone-labyrinth.png.asset.json";
import syncTogetherIcon from "@/assets/apps/synctogether.png.asset.json";
import talkoraIcon from "@/assets/apps/talkora.png.asset.json";
import tradevirtIcon from "@/assets/apps/tradevirt.png.asset.json";
import turfchaloIcon from "@/assets/apps/turfchalo.png.asset.json";

export type Project = {
  id: string;
  title: string;
  category: "Mobile App" | "Software" | "Website" | "AI Project" | "Automation";
  summary: string;
  tech: string[];
  icon?: string;
  result?: string;
  url?: string;
};

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export const PROJECTS: Project[] = [
  {
    id: "mt5-trading",
    title: "MetaTrader 5 Style Trading App & Manager",
    category: "Mobile App",
    summary:
      "Trading app with live charts, one-tap order execution, watchlists, wallet and a manager panel for brokers to manage clients, accounts and deposits. Independent demo, not an official MetaTrader product.",
    tech: ["Live charts", "Manager panel", "Wallet", "P&L reports"],
  },
  {
    id: "erp-saas",
    title: "ERP SaaS Platform",
    category: "Software",
    summary:
      "All-in-one business ERP — inventory, billing, HR, accounts, purchase and sales with multi-branch support, GST-ready invoicing and live dashboards.",
    tech: ["Inventory", "GST billing", "HR & payroll", "Multi-branch"],
  },
  {
    id: "jewellery-erp",
    title: "Custom Jewellery ERP",
    category: "Software",
    summary:
      "ERP for a jewellery retail and wholesale business: POS billing, store-wise inventory, godown transfers, GST reports, returns and a customer portal.",
    tech: ["POS billing", "Inventory", "GST reports", "Customer portal"],
    result: "Delivered as a zero advance payment project.",
    url: "https://socilet.in/case-studies/jewellery-erp",
  },
  {
    id: "banking-crm",
    title: "Banking CRM",
    category: "Software",
    summary:
      "CRM for banks, NBFCs and finance companies — lead tracking, loan pipeline, KYC workflows, agent management and real-time reporting.",
    tech: ["Lead pipeline", "KYC workflow", "DSA tracking", "Audit logs"],
  },
  {
    id: "martigo",
    title: "Martigo Grocery Delivery App",
    category: "Mobile App",
    summary:
      "Quick-commerce grocery platform with three apps: customer ordering, delivery rider and vendor store panel. Built in English and Hindi.",
    tech: ["Customer app", "Rider app", "Vendor app", "Order tracking"],
  },
  {
    id: "chartsikho",
    title: "ChartSikho Stock Market Learning App",
    category: "Mobile App",
    summary:
      "Education app with live classes, webinars, recorded courses and PDF eBooks, membership plans, referral program and English/Hindi switch.",
    tech: ["Live classes", "Courses", "eBooks", "Bilingual"],
  },
  {
    id: "dsa-loan",
    title: "DSA Loan App",
    category: "Mobile App",
    summary:
      "App for DSA loan agents — lead capture, customer documents and KYC, loan status tracking and commission payouts in one place.",
    tech: ["Lead capture", "KYC", "Loan tracking", "Payouts"],
  },
  {
    id: "dsa-loan-pro",
    title: "DSA Business Loan App",
    category: "Mobile App",
    summary:
      "Advanced business-loan DSA app with multi-lender support, eligibility checks, team management and partner performance dashboards.",
    tech: ["Multi-lender", "Eligibility check", "Team management"],
  },
  {
    id: "tradevirt",
    title: "TradeVirt: Paper Trading",
    category: "Mobile App",
    summary:
      "Practice stock & crypto trading with virtual money. Build portfolios and test strategies without risking a rupee.",
    tech: ["Android", "Finance"],
    icon: tradevirtIcon.url,
    result: "1K+ downloads on Google Play",
    url: play("online.tradevirt.app"),
  },
  {
    id: "talkora",
    title: "Talkora: Chat & Video Calls",
    category: "Mobile App",
    summary: "Social app to discover people, connect one-on-one and talk over chat, voice and video calls.",
    tech: ["Android", "Social"],
    icon: talkoraIcon.url,
    result: "1K+ downloads on Google Play",
    url: play("in.talkora.app"),
  },
  {
    id: "noir-files",
    title: "Noir Files: Detective Game",
    category: "Mobile App",
    summary: "Crime investigation game where you find clues, interrogate suspects and catch killers.",
    tech: ["Android", "Game"],
    icon: noirFilesIcon.url,
    result: "100+ downloads on Google Play",
    url: play("com.noir.files.game"),
  },
  {
    id: "hello-aisha",
    title: "Hello Aisha: Real Human Chat",
    category: "Mobile App",
    summary: "A real-human chat app — no bots, just genuine one-on-one conversations.",
    tech: ["Android", "Social"],
    icon: helloAishaIcon.url,
    result: "100+ downloads on Google Play",
    url: play("online.helloaisha.app"),
  },
  {
    id: "synctogether",
    title: "SyncTogether: Watch Party",
    category: "Mobile App",
    summary: "Private shared rooms to watch YouTube together, share music queues, study with your group and chat in real time.",
    tech: ["Android", "Entertainment"],
    icon: syncTogetherIcon.url,
    result: "50+ downloads on Google Play",
    url: play("com.synctogether.com"),
  },
  {
    id: "recorded-fear",
    title: "Recorded Fear: Ghost Hunt Horror",
    category: "Mobile App",
    summary: "Hunt ghosts across 50 spooky levels with night vision, hidden clues and jump scares.",
    tech: ["Android", "Game"],
    icon: recordedFearIcon.url,
    result: "10+ downloads on Google Play",
    url: play("com.recordedfear.app"),
  },
  {
    id: "quickdial",
    title: "QuickDial Ahilyanagar: Local Services",
    category: "Mobile App",
    summary: "Local services directory — find electricians, plumbers, AC repair and movers, and contact them by phone or WhatsApp.",
    tech: ["Android", "Business"],
    icon: quickdialIcon.url,
    result: "10+ downloads on Google Play",
    url: play("com.dialquickahilyanagar.com"),
  },
  {
    id: "turfchalo",
    title: "TurfChalo: Book Sports Turfs",
    category: "Mobile App",
    summary: "Find and book cricket, futsal, badminton and other sports turfs across Madhya Pradesh by date and time.",
    tech: ["Android", "Sports"],
    icon: turfchaloIcon.url,
    result: "10+ downloads on Google Play",
    url: play("com.turfchalo.app"),
  },
  {
    id: "stone-labyrinth",
    title: "Stone Labyrinth: Maze Puzzle",
    category: "Mobile App",
    summary: "Escape handcrafted 3D stone mazes by finding clues, avoiding fake gates and beating the clock.",
    tech: ["Android", "Game"],
    icon: stoneLabyrinthIcon.url,
    url: play("com.mazeescape.game"),
  },
  {
    id: "socilet-affiliate",
    title: "Socilet Affiliate & Resell",
    category: "Mobile App",
    summary: "Refer or resell Socilet services, share your referral link and track offers, projects and earnings.",
    tech: ["Android", "Business"],
    icon: sociletAffiliateIcon.url,
    url: play("in.socilet.affiliate"),
  },
  {
    id: "socilet-app",
    title: "Socilet: App & Web Development",
    category: "Mobile App",
    summary: "Socilet's own app for zero advance app and website development, project tracking and direct support.",
    tech: ["Android", "Business"],
    icon: sociletIcon.url,
    url: play("com.socilet.app"),
  },
  {
    id: "carbonvisit",
    title: "Carbon Visit: Home Services",
    category: "Mobile App",
    summary: "Book trusted electricians, plumbers, cleaning, car washing and other home services at your doorstep.",
    tech: ["Android", "Home Services"],
    icon: carbonvisitIcon.url,
    url: play("com.carbonvisit.app"),
  },
  {
    id: "school-erp",
    title: "Multi-branch School ERP",
    category: "Software",
    summary: "Single ERP with role-based access for admin, teachers, accountants and parents, replacing separate Excel files across 4 branches.",
    tech: ["Laravel 11", "MySQL", "Blade"],
    result: "Fee collection time cut by 70% · 2,800 parents onboarded",
  },
  {
    id: "real-estate-crm",
    title: "Real Estate CRM & Lead Router",
    category: "Software",
    summary: "Automatic lead capture from 6 ad channels, round-robin assignment and WhatsApp follow-up reminders.",
    tech: ["Laravel", "Redis Queues", "WhatsApp API"],
    result: "Lead response under 3 minutes · 38% more site visits booked",
  },
  {
    id: "b2b-portal",
    title: "B2B Wholesale Ordering Portal",
    category: "Software",
    summary: "Dealer login with tiered price lists, credit limits, GST invoices and order tracking.",
    tech: ["Laravel", "MySQL", "Razorpay"],
    result: "Order errors down 90% · 400+ dealers onboarded",
  },
  {
    id: "clinic",
    title: "Clinic Appointment & Billing System",
    category: "Software",
    summary: "Slot-based booking, digital prescriptions, billing and daily collection reports.",
    tech: ["PHP 8", "MySQL", "SMS Gateway"],
    result: "Waiting time down 45% · 9,000+ appointments handled",
  },
  {
    id: "lms",
    title: "Coaching Institute LMS",
    category: "Software",
    summary: "Batch-wise LMS with secured video access, test series, results and fee payments.",
    tech: ["Laravel", "Cloudinary", "Razorpay"],
    result: "1,600 students enrolled · fees collected 100% online",
  },
  ...(
    [
      ["AI Mehendi", "aimehendi.in", "AI Project", "AI & automation product"],
      ["Image Utility", "imageutility.in", "AI Project", "AI & automation product"],
      ["AI Automation Tools", "aiautomationtools.in", "AI Project", "AI & automation product"],
      ["Blog Automation Pro", "blogautomationpro.in", "Automation", "Blog automation product"],
      ["AI Se Seekho", "aiseseekho.in", "Automation", "Automated blogging site"],
      ["Health and Ayurveda Tips", "healthandayurvedatips.com", "Automation", "Automated blogging site"],
      ["Loan Salahkaar", "loansalahkaar.com", "Automation", "Automated blogging site"],
      ["AoneFX", "aonefx.in", "Website", "Trading platform website"],
      ["Grow FX Trade", "growfxtrade.com", "Website", "Trading platform website"],
      ["Tradixo FX", "tradixofx.com", "Website", "Trading platform website"],
      ["VaultIQ", "vaultiq.in", "Website", "Trading platform website"],
      ["KB Global Multicommodities", "kbglobalmulticommodities.com", "Website", "Business website"],
      ["KB Global Fincon", "kbglobalfincon.com", "Website", "Business website"],
      ["Easy Finance Wale", "easyfinancewale.com", "Website", "Business website"],
      ["Global Career 365", "globalcareer365.in", "Website", "Business website"],
      ["Nexovation", "nexovation.in", "Website", "Business website"],
      ["Devaxi", "devaxi.in", "Website", "Business website"],
      ["DigiGuest", "digiguest.co.in", "Website", "Business website"],
      ["Karnataka Ginger", "karnatakagingerintr.in", "Website", "Business website"],
      ["Navbharat Fertilizer", "navbharatfertilizer.com", "Website", "Business website"],
      ["GigMint", "gigmint.online", "Website", "Social media & MLM platform"],
      ["ShareBuzz", "sharebuzz.fun", "Website", "Social media & MLM platform"],
      ["Kids Bundle", "kidsbundle.xyz", "Website", "Landing page"],
      ["AI Student Access", "aistudentaccessprogram.in", "Website", "Landing page"],
      ["Build My Biz Online", "buildmybizonline.in", "Website", "Landing page"],
      ["100 Business Ideas", "100businessideas.in", "Website", "Landing page"],
    ] as const
  ).map(
    ([title, domain, category, summary]): Project => ({
      id: domain,
      title,
      category,
      summary: `${summary} · ${domain}`,
      tech: [],
      url: `https://${domain}/`,
    }),
  ),
];

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Rajesh Kumar",
    role: "CEO, TechSolutions — USA",
    quote:
      "Their zero advance payment website development model gave us complete confidence. Socilet delivered a custom website for our startup that exceeded expectations — and we only paid after delivery.",
  },
  {
    id: "t2",
    name: "Priya Sharma",
    role: "Founder, StyleHub — UK",
    quote:
      "I was skeptical about the work first, pay later web design model, but Socilet proved their commitment. Our e-commerce website is performing brilliantly with great SEO optimization!",
  },
  {
    id: "t3",
    name: "Amit Patel",
    role: "Marketing Director, FoodDelight — Canada",
    quote:
      "We hired Socilet for mobile app development with no upfront cost. The React Native app they built for our restaurant is flawless. Perfect for startups with budget constraints.",
  },
  {
    id: "t4",
    name: "Sunita Verma",
    role: "Owner, Beauty Salon — Australia",
    quote:
      "Socilet's Google business listing optimization service and local SEO transformed our online presence. More customers found our salon within weeks. Their no advance payment model is truly risk-free.",
  },
];

// portrait: the video is a tall phone recording (a YouTube Short).
export type VideoReview = { id: string; title: string; portrait?: boolean };

export const VIDEO_REVIEWS: VideoReview[] = [
  { id: "g57bSleJEEY", title: "Zero advance website development", portrait: true },
  { id: "_8s-7gSdT5E", title: "App development with no upfront cost", portrait: true },
  { id: "4oogYX-_a38", title: "Custom website design for a startup", portrait: true },
  { id: "Rz6PVUtVYks", title: "Pay after delivery web design", portrait: true },
  { id: "_A-NDWDF9aE", title: "Risk-free website development" },
];

export type Article = {
  slug: string;
  title: string;
  category:
    | "AI Tutorials"
    | "ChatGPT Tips"
    | "Claude Tips"
    | "Cursor AI Tips"
    | "Lovable AI Tutorials"
    | "App Development"
    | "Automation";
  readTime: string;
  excerpt: string;
  body: string[];
};

export const ARTICLES: Article[] = [
  {
    slug: "lovable-ai-starter",
    title: "Build a production app on Lovable in one afternoon",
    category: "Lovable AI Tutorials",
    readTime: "6 min",
    excerpt:
      "The opinionated workflow I use to ship landing pages, dashboards and AI tools without yak-shaving.",
    body: [
      "Most people treat Lovable like a toy. It isn't. With the right prompt structure, you get a serious React + TanStack codebase that any senior dev can extend.",
      "The trick is to start with a tight visual direction and one data model. Don't ask for 'an app for everything'. Ask for one screen done well.",
      "From there, layer cloud, auth and integrations one capability at a time. Ship, then add.",
    ],
  },
  {
    slug: "claude-projects-system",
    title: "My Claude Projects setup for client work",
    category: "Claude Tips",
    readTime: "5 min",
    excerpt:
      "How I keep brand voice, codebase snippets and design tokens consistent across every Claude conversation.",
    body: [
      "Claude Projects shines when you give it a persistent context. I keep three files in every project: brand voice, tech stack and 'how we ship'.",
      "Voice files are short — under 300 words. The more you write, the less Claude listens.",
      "I review the project context every two weeks. Anything that hasn't been useful gets cut.",
    ],
  },
  {
    slug: "cursor-keyboard-flow",
    title: "Cursor AI: the keyboard flow that doubled my speed",
    category: "Cursor AI Tips",
    readTime: "4 min",
    excerpt: "Five shortcuts and one rule that turned Cursor from a fancy autocomplete into a real pair.",
    body: [
      "Ctrl+K for inline edits. Ctrl+L for chat. Ctrl+I for agent. Everything else is noise.",
      "Rule of thumb: if I'm describing a change in plain English, that change happens through Cursor. If I'm clicking, I'm doing it wrong.",
    ],
  },
  {
    slug: "chatgpt-prompt-templates",
    title: "Seven ChatGPT prompt templates I reuse every week",
    category: "ChatGPT Tips",
    readTime: "7 min",
    excerpt: "Battle-tested prompts for landing pages, cold emails, app specs and more.",
    body: [
      "A good prompt has four parts: role, context, task, constraints. Skip any and you'll get mush.",
      "I keep all prompts in a single doc and version them like code. The best prompt this month becomes the default next month.",
    ],
  },
  {
    slug: "n8n-vs-make",
    title: "n8n vs. Make: when to use which (real client examples)",
    category: "Automation",
    readTime: "8 min",
    excerpt: "After 40+ client automations, here's my decision tree.",
    body: [
      "Make for non-technical clients who need a visual story. n8n when we self-host or need real code nodes.",
      "If the workflow handles money or PII, default to n8n on your own infra. Period.",
    ],
  },
  {
    slug: "rn-vs-flutter-2026",
    title: "React Native vs. Flutter in 2026",
    category: "App Development",
    readTime: "6 min",
    excerpt: "What I tell founders who ask which to pick.",
    body: [
      "Pick the one your team will actually finish. Boring answer, true answer.",
      "If you're hiring web devs, React Native. If you have C++/Dart background, Flutter. The performance gap is no longer the deciding factor.",
    ],
  },
  {
    slug: "ai-tutorials-fundamentals",
    title: "AI for builders: the only fundamentals you need",
    category: "AI Tutorials",
    readTime: "9 min",
    excerpt: "Tokens, embeddings, tools, agents — explained the way I wish someone had explained them to me.",
    body: [
      "Everything in an LLM is just text in, text out. Embeddings are 'how close is this text to that text'. Tools are 'let the model call a function'. Agents are tools in a loop.",
      "That's it. The rest is engineering.",
    ],
  },
];

export type Service = {
  id: string;
  title: string;
  startingAt?: string;
  description: string;
  deliverables: string[];
};

export const SERVICES: Service[] = [
  {
    id: "website-dev",
    title: "Website Development",
    startingAt: "₹15,000",
    description: "Custom, ecommerce and redesign projects with React, Laravel/PHP and WordPress.",
    deliverables: ["Custom design", "Responsive layout", "SEO optimized", "Fast loading"],
  },
  {
    id: "mobile-app",
    title: "Mobile App Development",
    description: "Native and cross-platform iOS & Android apps with React Native and Flutter.",
    deliverables: ["Native & cross-platform", "User-friendly UI", "Performance optimized", "Ongoing support"],
  },
  {
    id: "ai-solutions",
    title: "AI Solutions & Automation",
    description: "AI spokesperson videos, custom AI chatbots and business process automation.",
    deliverables: ["AI spokesperson", "Custom AI chatbots", "Business automation", "Multiple languages"],
  },
  {
    id: "laravel-php",
    title: "Laravel & PHP Development",
    startingAt: "₹18,000",
    description: "CRMs, ERPs, booking portals, marketplaces and SaaS dashboards. Legacy PHP fixes from ₹8,000.",
    deliverables: [
      "Full source code with Git access",
      "Admin panel with roles & permissions",
      "Deployment & SSL setup",
      "30 days free bug-fix support",
    ],
  },
  {
    id: "business-listing",
    title: "Business Profile Listing",
    description: "Get listed across major platforms to boost local visibility and reach.",
    deliverables: ["Google Business optimization", "Local directories", "Social platforms", "Review management"],
  },
  {
    id: "seo-backlinks",
    title: "SEO & Backlinks",
    startingAt: "₹8,384",
    description: "Tier 1 and Tier 2 backlink packages with white hat link building.",
    deliverables: ["Tier 1 & Tier 2 backlinks", "Drip-feed strategy", "E-E-A-T authority links", "Monthly reports"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & Social Media",
    description: "Social media management, Google Ads and SEO content marketing.",
    deliverables: ["Profile optimization", "Custom content creation", "Content calendar & scheduling", "Google Ads PPC"],
  },
];

export type Resource = {
  id: string;
  title: string;
  type: "Prompt" | "Template" | "Checklist" | "Tool" | "Guide";
  description: string;
  url?: string;
};

const guide = (slug: string) => `https://socilet.com/guides/${slug}`;

export const RESOURCES: Resource[] = [
  { id: "g1", title: "Zero advance payment explained", type: "Guide", description: "How the work-first, pay-later process works step by step and who it suits.", url: guide("zero-advance-payment-web-development") },
  { id: "g2", title: "How to choose a web development agency", type: "Guide", description: "Freelancer vs agency, what to verify, red flags, costs and safe payment terms.", url: guide("how-to-choose-a-web-development-agency") },
  { id: "g3", title: "Website build timeline", type: "Guide", description: "Realistic timelines by project type, plus what causes delays.", url: guide("how-long-does-it-take-to-build-a-website") },
  { id: "g4", title: "SEO checklist for new websites", type: "Guide", description: "Indexing, metadata, speed, internal links and the first 30 days after launch.", url: guide("seo-checklist-for-new-websites") },
  { id: "g5", title: "AI chatbot for small business", type: "Guide", description: "Where a chatbot actually helps, what it costs and mistakes to avoid.", url: guide("ai-chatbot-for-small-business") },
  { id: "g6", title: "Website redesign checklist", type: "Guide", description: "Protect SEO with redirects, what to test before launch and what to monitor after.", url: guide("website-redesign-checklist") },
  { id: "g7", title: "Website maintenance cost", type: "Guide", description: "What hosting, updates, security and backups cost per month.", url: guide("website-maintenance-cost") },
  { id: "g8", title: "Small business marketing budget", type: "Guide", description: "How to split spend across SEO, ads and content, and what to cut first.", url: guide("small-business-digital-marketing-budget") },
  { id: "g9", title: "Web developer hourly rates", type: "Guide", description: "Rates by experience and region, and when fixed price beats hourly.", url: guide("how-much-do-web-developers-charge-per-hour") },
  { id: "r1", title: "Founder cold-email starter pack", type: "Prompt", description: "12 prompts I use to write outbound that actually replies." },
  { id: "r2", title: "AI workflow audit checklist", type: "Checklist", description: "37 questions before you automate anything in your business." },
  { id: "r3", title: "Landing page brief template", type: "Template", description: "The exact doc I send clients before a design kickoff." },
  { id: "r4", title: "Cursor AI prompt library", type: "Prompt", description: "Ready-to-paste prompts for refactoring, tests, and reviews." },
  { id: "r5", title: "App Store submission checklist", type: "Checklist", description: "Everything Apple will ask you for. Save yourself a rejection." },
  { id: "r6", title: "Recommended toolstack 2026", type: "Tool", description: "What I actually use — and what I quietly dropped this year." },
];

export type AiTool = {
  id: string;
  name: string;
  description: string;
  placeholder: string;
  systemPrompt: string;
};

export const AI_TOOLS: AiTool[] = [
  {
    id: "app-idea",
    name: "AI App Idea Generator",
    description: "Generate validated mobile or web app ideas with a target user and monetization angle.",
    placeholder: "e.g. fitness apps for night-shift workers",
    systemPrompt:
      "You generate 3 distinct app ideas. For each: Name, one-line pitch, target user, monetization, MVP scope (3 bullets). Be concrete, avoid generic SaaS clichés.",
  },
  {
    id: "startup-idea",
    name: "AI Startup Idea Generator",
    description: "Startup concepts with market size, moat and first 10 customers.",
    placeholder: "e.g. AI tools for accountants",
    systemPrompt:
      "You generate 3 startup ideas. For each: Name, problem, solution, why now, first 10 customers, moat. Be sharp and specific.",
  },
  {
    id: "business-name",
    name: "AI Business Name Generator",
    description: "Brandable, short, memorable business names with positioning notes.",
    placeholder: "e.g. a calm meditation app for parents",
    systemPrompt:
      "Generate 10 brandable business names. For each: name, why it works (one line), tone. Mix invented words, real words and short compounds. Avoid generic AI-sounding names.",
  },
  {
    id: "domain-name",
    name: "AI Domain Name Generator",
    description: "Available-looking, short, memorable .com / .ai / .io ideas.",
    placeholder: "e.g. AI invoicing for freelancers",
    systemPrompt:
      "Generate 15 short domain candidates (<= 14 chars) across .com .ai .io. Group by vibe (playful / serious / techy). Do not promise availability — note that user must verify.",
  },
  {
    id: "ad-copy",
    name: "AI Ad Copy Generator",
    description: "Headlines + body copy for Meta, Google and LinkedIn ads.",
    placeholder: "e.g. yoga retreats in Bali for tech founders",
    systemPrompt:
      "Write 3 ad variants. Each: Headline (<=40 chars), Primary text (<=125 chars), CTA. Tone: confident, no hype. Output in clear markdown.",
  },
  {
    id: "prompt-gen",
    name: "AI Prompt Generator",
    description: "Turn a vague goal into a structured, reusable AI prompt.",
    placeholder: "e.g. I want to summarize sales calls into action items",
    systemPrompt:
      "Build a high-quality prompt with sections: Role, Context, Task, Constraints, Output format. Then a one-line usage tip.",
  },
  {
    id: "content",
    name: "AI Content Generator",
    description: "Blog intros, LinkedIn posts and tweets from a single idea.",
    placeholder: "e.g. why most AI automations fail in month two",
    systemPrompt:
      "Produce: 1 LinkedIn post (~150 words), 3 tweet variants, 1 blog intro (~120 words). Voice: builder, direct, no fluff.",
  },
  {
    id: "estimator",
    name: "AI Project Estimator",
    description: "Rough scope, timeline and budget range for a software project.",
    placeholder: "e.g. marketplace app for local fitness trainers",
    systemPrompt:
      "Estimate: scope summary, MVP feature list, timeline (weeks), team needed, budget range in USD (low/mid/high). End with 'biggest risk' in one sentence. Be transparent these are rough estimates.",
  },
];

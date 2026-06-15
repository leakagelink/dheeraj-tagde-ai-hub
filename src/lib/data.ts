export type Project = {
  id: string;
  title: string;
  category: "Mobile App" | "Website" | "AI Project" | "Automation";
  summary: string;
  tech: string[];
  result: string;
};

export const PROJECTS: Project[] = [
  {
    id: "socilet",
    title: "Socilet — Social Growth Platform",
    category: "AI Project",
    summary:
      "AI-powered social media growth platform helping creators schedule, analyze and grow with zero guesswork.",
    tech: ["Next.js", "OpenAI", "Postgres", "Stripe"],
    result: "12k+ active creators in first 6 months.",
  },
  {
    id: "lendwise",
    title: "LendWise — Loan Automation",
    category: "Automation",
    summary:
      "End-to-end loan origination workflow with KYC, scoring and document AI — replaced a 5-person ops team.",
    tech: ["n8n", "OpenAI", "Supabase", "Twilio"],
    result: "Reduced approval time from 3 days to 14 minutes.",
  },
  {
    id: "halova",
    title: "Halova Studio — Boutique Website",
    category: "Website",
    summary:
      "Editorial e-commerce experience with custom CMS, AI product descriptions and motion-led storytelling.",
    tech: ["Next.js", "Shopify", "GSAP"],
    result: "3.2x conversion vs. previous Shopify theme.",
  },
  {
    id: "fittrack",
    title: "FitTrack — Coach App",
    category: "Mobile App",
    summary:
      "Cross-platform coaching app with AI workout planning, habit streaks and payments built in.",
    tech: ["React Native", "Expo", "Firebase"],
    result: "4.8★ rating · 25k installs in launch quarter.",
  },
  {
    id: "inboxiq",
    title: "InboxIQ — Sales AI Agent",
    category: "AI Project",
    summary:
      "Autonomous email agent that replies, qualifies and books meetings inside the founder's calendar.",
    tech: ["AI SDK", "Gmail API", "Cal.com"],
    result: "47 booked demos in month one for a B2B SaaS client.",
  },
  {
    id: "pulsehr",
    title: "PulseHR — Internal Tool",
    category: "Automation",
    summary:
      "Slack-native HR ops automation: PTO, onboarding flows, document signing and AI summaries.",
    tech: ["Slack", "Make.com", "DocuSeal"],
    result: "Saved ~22 hours/week across HR + ops.",
  },
];

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  type: "text" | "video";
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Ankit Sharma",
    role: "Founder, GrowthLeaf",
    rating: 5,
    quote:
      "Dheeraj is the rare builder who ships. Our AI workflow went from idea to production in nine days — and it just works.",
    type: "text",
  },
  {
    id: "t2",
    name: "Priya Menon",
    role: "Head of Ops, Lendwise",
    rating: 5,
    quote:
      "He replaced a whole spreadsheet jungle with one elegant automation. Our team finally trusts the numbers.",
    type: "text",
  },
  {
    id: "t3",
    name: "Marcus Lee",
    role: "Director, Halova Studio",
    rating: 5,
    quote:
      "The site looks like a museum and converts like a sales page. Best collaboration we've had in years.",
    type: "video",
  },
  {
    id: "t4",
    name: "Sara Iqbal",
    role: "Indie Founder",
    rating: 5,
    quote:
      "Pragmatic, fast and brutally clear. He told me what to cut — that's the consultant I'd been looking for.",
    type: "text",
  },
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
  startingAt: string;
  description: string;
  deliverables: string[];
};

export const SERVICES: Service[] = [
  {
    id: "ai-automation",
    title: "AI Automation Development",
    startingAt: "$1,500",
    description: "End-to-end AI workflows that replace repetitive ops work.",
    deliverables: ["Discovery & process mapping", "Custom AI pipeline", "Dashboards & monitoring", "30-day support"],
  },
  {
    id: "custom-ai-tools",
    title: "Custom AI Tools",
    startingAt: "$900",
    description: "Internal tools and SaaS micro-products powered by GPT, Claude or Gemini.",
    deliverables: ["Spec & UX", "Tool + admin panel", "Auth & billing", "Source code handover"],
  },
  {
    id: "website-dev",
    title: "Website Development",
    startingAt: "$1,200",
    description: "Conversion-focused marketing sites with editorial polish.",
    deliverables: ["Brand & content audit", "Custom design", "CMS setup", "SEO & analytics"],
  },
  {
    id: "mobile-app",
    title: "Mobile App Development",
    startingAt: "$4,500",
    description: "iOS & Android apps with React Native — from MVP to App Store.",
    deliverables: ["MVP scoping", "Design + build", "Store submission", "Post-launch sprint"],
  },
  {
    id: "wordpress",
    title: "WordPress Development",
    startingAt: "$600",
    description: "Fast, secure WordPress sites for founders who need to ship today.",
    deliverables: ["Theme/build", "Page builder setup", "Performance tuning", "Training session"],
  },
  {
    id: "business-automation",
    title: "Business Automation Solutions",
    startingAt: "$800",
    description: "Glue your tools together: CRM, billing, support, comms.",
    deliverables: ["Audit", "Workflow build (n8n/Make)", "Docs & SOPs", "Team handover"],
  },
];

export type Resource = {
  id: string;
  title: string;
  type: "Prompt" | "Template" | "Checklist" | "Tool";
  description: string;
};

export const RESOURCES: Resource[] = [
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

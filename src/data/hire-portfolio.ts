export interface OutcomeBlock {
  label: string;
  value: string;
}

export interface HireProduct {
  slug: string;
  label: string;
  /** Honest product status shown next to the label - never imply user adoption. */
  status: string;
  /** One unique lead-positioning line stating what this product proves. */
  positioning: string;
  headline: string;
  body: string;
  /** Empty string renders a visible placeholder slot instead of an image. */
  image: string;
  imageAlt: string;
  tags: string[];
  href: string;
  externalHref?: string;
  /** Demo video slot. Renders only when src is set - accepts YouTube, Mux, or self-hosted URLs. */
  video?: { src: string; poster: string };
  info: { label: string; value: string }[];
  outcomes: OutcomeBlock[];
}

export interface HireClientProject {
  title: string;
  client: string;
  outcome: string;
  tags: string[];
  image: string;
  imagePosition?: string;
  video?: string;
  videoSpeed?: number;
  href: string;
}

export interface HireTestimonial {
  quote: string;
  name: string;
  role: string;
}

export const HIRE_POSITIONING = {
  name: "Tie Love",
  title: "Lead Product Designer · Full-Stack Builder",
  subtitle: "Product design · full-stack development · AI systems",
  status: "Open to full-time roles",
  headline: "I design and ship complex products end to end.",
  intro:
    "I'm a designer and builder with range across the whole product. My roots are in brand systems, UI and website design, and the development to ship them, for clients from startups to enterprise. Over 18 years that grew into designing and building complete products, front end to back end: the interface, the data model, the APIs, the cloud infrastructure, and the AI features. As a founder I've launched four production-grade platforms on my own, and for Subtle Energy I moved a WordPress and WooCommerce business onto a custom platform I still lead. Inside a team I bring the same range and ownership: I can set product direction, design the feature, and build it.",
  photo: "/assets/tie-sitting-infront-logo.png",
  photoAlt: "Tie Love, Lead Product Designer and full-stack builder, seated in front of the made by tie logo",
  linkedin: "https://www.linkedin.com/in/tielove/",
  email: "mailto:tie@madebytie.com",
  book: "/book",
  resume: "/tie-love-resume.pdf",
  x: "https://x.com/tielove333",
  portfolio: "/work",
};

export const HIRE_LOCATION = [
  { label: "Based in", value: "Boise, ID" },
  { label: "Open to", value: "Local & remote roles" },
  { label: "Relocation", value: "For the right opportunity" },
];

export const HIRE_EXPERTISE = [
  { label: "18 years in product & design", highlight: true },
  { label: "0→1 product ownership" },
  { label: "Product design & UX" },
  { label: "Full-stack development" },
  { label: "Platform migrations" },
  { label: "AI features & agents" },
  { label: "Brand & design systems" },
];

export interface HireStackGroup {
  category: string;
  items: string[];
}

export const HIRE_STACK: HireStackGroup[] = [
  {
    category: "Design",
    items: ["Figma", "Adobe Creative Cloud"],
  },
  {
    category: "Front end",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Expo"],
  },
  {
    category: "Back end & data",
    items: ["Supabase", "Postgres + RLS", "Server Actions & APIs", "Turborepo", "Upstash Redis"],
  },
  {
    category: "Cloud & infra",
    items: ["Vercel", "Vercel Sandbox", "Google Cloud", "AWS S3", "Cloudflare", "Railway"],
  },
  {
    category: "Platforms & services",
    items: ["Stripe", "Resend", "Mux", "LiveKit", "TipTap", "WordPress"],
  },
  {
    category: "AI",
    items: ["Anthropic API", "OpenAI API", "Gemini API", "Vercel AI SDK", "MCP servers"],
  },
  {
    category: "AI dev & orchestration",
    items: ["Cursor", "Claude Code", "Codex", "Antigravity", "Zed"],
  },
];

export const HIRE_STATS = [
  { value: 4, suffix: "", label: "founder products shipped" },
  { value: 184, suffix: "+", label: "projects delivered" },
  { value: 18, suffix: "Y", label: "years in design & product" },
];

export const HIRE_HOW_I_WORK =
  "I build the way a small product team does, with AI coding agents doing most of the typing. I own the product direction, the design, the architecture, the review, and what ships to production, front end to back end. That lets one person take a feature or a whole platform from idea to production without the usual handoffs.";

export const HIRE_PILLARS = [
  {
    value: "0→1",
    title: "Full Product Ownership",
    desc: "Brand, website, product design, front-end and back-end development, and production deployment. One owner from first idea to live product, no handoffs.",
  },
  {
    value: "AI",
    title: "AI in the Product and the Process",
    desc: "I ship AI features to production, like a support assistant with account tools and coaching-transcript extraction, and I build with AI coding agents running in cloud sandboxes I set up myself.",
  },
  {
    value: "Teams",
    title: "Built Solo, Designed for Teams",
    desc: "Eighteen years of client and stakeholder collaboration. Founder ownership means I've sat on every side of the table: PM, engineering, design, and support. I know what each discipline needs from a designer. I give direct critique and expect it back.",
  },
];

export const HIRE_PRODUCTS: HireProduct[] = [
  {
    slug: "scope-atlas",
    label: "Scope Atlas",
    status: "Launched 2026",
    positioning: "Dev tooling + agent infrastructure",
    headline: "Mission control for building with AI.",
    body: "Scope Atlas (formerly Scope Architect) turns an idea or a GitHub repo into a plan agents can execute, hands the work to coding agents over a hosted MCP server, and runs tasks in cloud sandboxes that open pull requests. I designed and built all of it: the brand, the marketing website, the product, and the infrastructure underneath, including multi-provider AI, usage metering, Stripe billing, and the sandbox runtime.",
    image: "/projects/scope-atlas/command-center.png",
    imageAlt:
      "Scope Atlas board showing live task execution across modules and agents",
    tags: ["Dev Tooling", "Agent Orchestration", "MCP + Cloud Sandboxes"],
    href: "/work/scope-atlas",
    externalHref: "https://scopeatlas.app",
    // PLACEHOLDER: drop the demo video URL into src (YouTube, Mux, or self-hosted MP4). Slot renders once src is set.
    video: { src: "", poster: "/projects/scope-atlas/command-center.png" },
    info: [
      { label: "01", value: "Brand, website, and product design" },
      { label: "02", value: "Hosted MCP + cloud sandbox runs" },
      { label: "03", value: "Multi-provider AI + usage metering" },
    ],
    outcomes: [
      {
        label: "Problem",
        value:
          "AI coding sessions lose context, drift silently, and leave you flying blind. Chat forgets, and the thread breaks between the idea and the shipped code.",
      },
      {
        label: "Design",
        value:
          "UX that keeps a human in command of agent work: idea-to-scope flow, a shared command center for you and your agent, and execution views that surface every task, token, and PR in real time.",
      },
      {
        label: "Platform",
        value:
          "Structured scoping engine, a hosted MCP server with OAuth, parallel cloud runs in isolated sandboxes with budgets and approval gates, context and memory management, and BYOK across Anthropic, OpenAI, Google, and xAI.",
      },
      {
        label: "Outcome",
        value:
          "Live at scopeatlas.app with paid plans: a raw idea becomes an agent-ready plan in minutes, and the build stays visible from scope to merged PR.",
      },
    ],
  },
  {
    slug: "vizon-os",
    label: "Vizon OS",
    status: "Private beta · in use with clients",
    positioning: "Multi-tenant enterprise scope",
    headline: "An AI-native operating system for modern business.",
    body: "Vizon OS is my moonshot platform: a live, multi-tenant SaaS that replaces an entire stack of disconnected tools with one shared brain. CRM, docs, messaging, and AI agents in one data model. I built the brand, marketing website, product design, and the full production-grade platform using AI-orchestrated development to ship enterprise infrastructure solo.",
    image: "/projects/vizon-os/tasks-kanban.png",
    imageAlt: "Vizon OS task board showing kanban columns inside the projects module",
    tags: ["Multi-Tenant SaaS", "CRM + Docs + Messaging", "AI Agents"],
    href: "/work/vizon-os",
    externalHref: "https://vizonos.com",
    info: [
      { label: "01", value: "Strategy: moonshot planning, personas, brand & funnels" },
      { label: "02", value: "Operations: CRM, projects, docs, messaging" },
      { label: "03", value: "Intelligence: Nexus, Lenz AI, agents, workflows" },
    ],
    outcomes: [
      {
        label: "Problem",
        value:
          "Small teams drown in tool sprawl. Strategy lives in one app, CRM in another, execution in a third. Context breaks at every switch and AI can't help because nothing is connected.",
      },
      {
        label: "Design",
        value:
          "Full brand system, marketing website, and product UI across three platform layers: Strategy, Operations, and Intelligence. One cohesive visual language from moonshot planning to daily execution.",
      },
      {
        label: "Platform",
        value:
          "Multi-tenant SaaS with a unified data model: CRM, projects, TipTap collaborative docs, LiveKit messaging, Lenz AI, one-click agents, and platform-wide workflow rules with multi-step AI nodes.",
      },
      {
        label: "Outcome",
        value:
          "In private beta, running live with client teams. One system in place of a CRM, a docs tool, a messaging app, and a strategy suite, with AI that keeps context across every module.",
      },
    ],
  },
  {
    slug: "capsole",
    label: "Capsole",
    status: "Private beta",
    positioning: "Deep domain expertise, productized",
    headline: "The operating system for creative agencies.",
    body: "Capsole is an agency OS I designed and built to unify the full client lifecycle: AI project scoping, client proposals, e-sign, project management, real-time collaborative documents, and LiveKit voice and video. Eighteen years of running agency work, productized into one system.",
    // PLACEHOLDER: no Capsole screenshot exists in the repo - add one and set the path here. Empty string renders a visible placeholder slot.
    image: "",
    imageAlt: "Capsole agency workspace showing proposals and project delivery views",
    tags: ["Agency OS", "Proposals + E-Sign", "Real-Time Collaboration"],
    href: "/work/capsole",
    externalHref: "https://capsole.io",
    info: [
      { label: "01", value: "Proposals, e-sign, and AI scoping" },
      { label: "02", value: "TipTap collab + LiveKit calling" },
      { label: "03", value: "Agency PM + client portals" },
    ],
    outcomes: [
      {
        label: "Problem",
        value:
          "Agencies stitch together Notion, spreadsheets, PM tools, and email. Context and billable time vanish at every handoff.",
      },
      {
        label: "Design",
        value:
          "Agency-native UX for client portals, internal delivery views, proposals, and team workflows. Brand and product identity built for principals who've been burned by generic PM tools.",
      },
      {
        label: "Platform",
        value:
          "Unified platform with AI scoping, client proposals, e-sign flows, real-time TipTap documents, LiveKit voice and video, and Slack-style team collaboration in one data model.",
      },
      {
        label: "Outcome",
        value:
          "In private beta. Scoping connects directly to proposals, e-sign, and delivery in one system, built to give agencies back the billable hours that coordination eats.",
      },
    ],
  },
  {
    slug: "loretorch",
    label: "LoreTorch",
    status: "Launching now",
    positioning: "Interaction-heavy real-time UX",
    headline: "A full AI dungeon master inside a virtual tabletop.",
    body: "LoreTorch is a complete VTT platform built around Aris, an AI game master that improvises worlds, tracks state, and runs sessions. I own the brand, website, product design, and the full production-grade platform: live multiplayer state and AI orchestration in one of the most interaction-heavy product categories there is.",
    image: "/assets/loretorch-hero.png",
    imageAlt:
      "LoreTorch virtual tabletop showing a fantasy map with the Aris AI game master interface",
    tags: ["Real-Time Multiplayer", "AI Game Master", "Live World State"],
    href: "/work/loretorch",
    externalHref: "https://loretorch.com",
    info: [
      { label: "01", value: "Full VTT platform" },
      { label: "02", value: "Aris AI game master" },
      { label: "03", value: "Live at loretorch.com" },
    ],
    outcomes: [
      {
        label: "Problem",
        value:
          "Digital tabletop tools handle maps and dice, but the soul of the game is the GM. That experience was missing from every VTT on the market.",
      },
      {
        label: "Design",
        value:
          "Brand, marketing website, and narrative-first UX for session setup, world state, and player interaction. High-fantasy depth without overwhelming new players.",
      },
      {
        label: "Platform",
        value:
          "Full VTT with complex state management, generative AI prompt chains for dungeon master mechanics, and real-time session orchestration across players and world data.",
      },
      {
        label: "Outcome",
        value:
          "Launching now at loretorch.com. An AI game master that improvises worlds and runs live multiplayer sessions. A category wedge no incumbent VTT is building.",
      },
    ],
  },
];

// Real testimonials only - never invent quotes.
export const HIRE_TESTIMONIALS: HireTestimonial[] = [
  {
    quote:
      "We were launching a global hackathon series at San Francisco Blockchain Week starting at zero and needed everything ready to launch within 2 weeks. Tie delivered. We received a lot of great comments on the branding during the kickoff SF Hackathon. You did a great job!",
    name: "Vincent",
    role: "Investment Director, BITMAIN",
  },
];

export const HIRE_CLIENT_WORK: HireClientProject[] = [
  {
    title: "WordPress store to a custom commerce, course, and AI platform",
    client: "Subtle Energy Sciences · 2026–present",
    outcome:
      "I led the migration off WordPress and WooCommerce (33,000+ orders reconciled) and built what the business runs on now: courses and community, an admin with AI coaching automation, iOS and Android apps, a quiz funnel, and AI support with ticketing.",
    tags: ["Platform Migration", "Full-Stack", "AI Features"],
    image: "/projects/subtle-energy/quiz.webp",
    href: "/work/subtle-energy",
  },
  {
    title: "A real estate marketing course with an AI coach on every task",
    client: "PorchLyte · 2026",
    outcome:
      "I turned a lesson-page course into a guided product: a diagnostic picks each agent's next step, task cards track the work, and an AI coach helps with each task. It runs inside PorchLyte's WordPress membership through a plugin and single sign-on I built.",
    tags: ["Product Design", "Full-Stack", "AI Features"],
    image: "/projects/porchlyte-success-path/roadmap.webp",
    imagePosition: "left top",
    href: "/work/porchlyte-success-path",
  },
  {
    title: "Global hackathon series, 0 to launch in 2 weeks",
    client: "BCH Devcon · Bitmain",
    outcome:
      "Bitmain needed a global hackathon brand, website, and growth automation from zero. I delivered the full identity, website, and launch systems inside a two-week runway.",
    tags: ["0→1 Launch", "Brand", "Web Development"],
    image: "/projects/bch-devcon/bch-event-badge.png",
    href: "/work/bch-devcon",
  },
  {
    title: "$50M crypto VC fund, brand and website in 3 weeks",
    client: "Permissionless Ventures · Bitmain",
    outcome:
      "A fund launch that needed to look institutional and move at startup speed. Brand system and marketing website, both designed and developed by me, shipped in three weeks.",
    tags: ["Brand", "Web Design", "Web Development"],
    image: "/projects/permissionless/hero-bg.png",
    video: "/projects/permissionless/Screen-Recording-2019-09-22-at-8.09.23-PM.mov",
    href: "/work/permissionless-ventures",
  },
  {
    title: "Tech corridor launch for a city ecosystem",
    client: "Windward Tech District · Alpharetta",
    outcome:
      "Positioned Alpharetta's tech corridor as a credible innovation hub with brand, launch website, and ecosystem storytelling delivered in four weeks.",
    tags: ["Brand", "Web Design", "Web Development"],
    image: "/projects/windward-tech-district/culture-screenshot.png",
    video: "/projects/windward-tech-district/home-page-animated-section.mov",
    videoSpeed: 0.33,
    href: "/work/windward-tech-district",
  },
];

export const HIRE_ROLES = [
  "Lead Product Designer",
  "Technical Product Lead",
  "Founding Designer",
  "AI Product Lead",
  "Principal Product Designer",
  "Founder in Residence",
];

export const HIRE_ROLES_NOTE =
  "I'm also open to founding roles where 0→1 ownership is the job, and to technical lead roles consolidating products that grew across too many systems.";

export const HIRE_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "proof", label: "Proof" },
  { id: "roles", label: "Open To" },
  { id: "stack", label: "Stack" },
  { id: "products", label: "Products" },
  { id: "client-work", label: "Client Work" },
  { id: "approach", label: "Approach" },
  { id: "contact", label: "Contact" },
];

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: [string, string];
  shortDescription: string;
  fullDescription: string;
  image: string;
  duration: string;
  cadence: string;
  investment: string;
  deliverables: string[];
  idealFor: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  sector: string;
  year: string;
  metric: string;
  client: string;
  logoShape: "grid" | "wave" | "compass" | "ribbon";
  summary: string;
  challenge: string;
  approach: string[];
  outcomes: { label: string; value: string }[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  company: string;
  avatar: string;
  logoShape: "ribbon" | "grid" | "wave" | "circle" | "compass" | "diamond";
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  linkedinUrl: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  hasCta?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_INFO = {
  brand: "NOON.CO",
  brandTitle: "Noon.Co",
  tagline:
    "We partner with founders to bring clarity to strategy, structure, and growth.",
  email: "hello@noon.co",
  phone: "+1 736 452 8200",
  address: "Rua da Misericórdia, 123, Lisbon",
  location: "Lisbon · San Francisco · Remote",
  hours: "Mon–Fri · 9:00 AM – 6:00 PM",
  copyright: "© 2026 Noon.Co. All rights reserved.",
};

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Cases", href: "/cases" },
  { label: "About", href: "/#about" },
];

export const CLIENT_LOGOS = [
  { name: "Confio", shape: "diamond" as const },
  { name: "WellPath", shape: "wave" as const },
  { name: "Northline", shape: "circle" as const },
  { name: "Finrise", shape: "ribbon" as const },
  { name: "Ommo", shape: "grid" as const },
  { name: "StartX", shape: "compass" as const },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "strategic-clarity-sessions",
    number: "01",
    title: "Strategic Clarity Sessions",
    shortTitle: ["Strategic Clarity", "Sessions"],
    shortDescription:
      "One-off, 90-minute workshops to untangle complexity and set direction",
    fullDescription:
      "Designed for founders and leadership teams facing an inflection point. In one structured 90-minute deep dive, we audit your priorities, cut competing initiatives, and leave you with an unambiguous quarterly plan.",
    image: "/images/service-clarity.jpg",
    duration: "90 mins",
    cadence: "One-off workshop",
    investment: "Fixed fee · $3,500",
    deliverables: [
      "Pre-session diagnostic & financial/product brief",
      "90-minute live executive working session",
      "One-page 90-day priority & owner matrix",
      "14-day async follow-up review",
    ],
    idealFor: [
      "Pre-Series A or post-raise realignment",
      "Leadership teams stuck between two strategic bets",
      "Founders preparing for an annual or quarterly reset",
    ],
  },
  {
    slug: "systems-and-processes",
    number: "02",
    title: "Systems & Processes",
    shortTitle: ["Systems &", "Processes"],
    shortDescription:
      "Practical frameworks that help your team work faster, smarter, and with less friction",
    fullDescription:
      "Growth breaks informal habits. We design lightweight operating systems—weekly scorecards, decision logs, handoff rituals, and cross-functional workflows—so your team moves faster without adding bureaucracy.",
    image: "/images/service-systems.jpg",
    duration: "4 – 6 weeks",
    cadence: "Embedded build",
    investment: "Fixed sprint · $9,500",
    deliverables: [
      "Operating cadence & meeting architecture overhaul",
      "Executive KPI scorecard & weekly review ritual",
      "Role clarity charter across Product, GTM, and Ops",
      "Team enablement playbook in Notion / Linear",
    ],
    idealFor: [
      "15–80 person teams feeling coordination drag",
      "Founders still acting as the bottleneck on every decision",
      "Post-merger or multi-team operational alignment",
    ],
  },
  {
    slug: "growth-partnerships",
    number: "03",
    title: "For Growth Partnerships",
    shortTitle: ["For Growth", "Partnerships"],
    shortDescription:
      "3–6 month collaboration to build and test strategies with you, not for you",
    fullDescription:
      "We partner directly with founders and revenue leaders to sharpen positioning, restructure pricing tiers, and fix conversion leaks across acquisition, onboarding, and expansion.",
    image: "/images/service-growth.jpg",
    duration: "3 – 6 months",
    cadence: "Weekly working cadence",
    investment: "Monthly · $8,000/mo",
    deliverables: [
      "ICP & messaging precision audit",
      "Pricing & packaging model with margin scenarios",
      "Funnel instrumentation & pipeline velocity playbook",
      "Weekly GTM sprint reviews with senior partners",
    ],
    idealFor: [
      "B2B SaaS teams preparing to double ARR",
      "Companies moving upmarket to mid-market or enterprise",
      "Products with strong retention needing repeatable acquisition",
    ],
  },
  {
    slug: "advisory-on-demand",
    number: "04",
    title: "Advisory on Demand",
    shortTitle: ["Advisory on", "Demand"],
    shortDescription:
      "Direct access to a consultant for quick questions, reviews, or second opinions",
    fullDescription:
      "An experienced operator in your corner every week. Use us for board prep, key executive hires, fundraising narratives, pricing calls, and high-stakes decisions that don't fit a rigid scope.",
    image: "/images/service-advisory.jpg",
    duration: "Ongoing (month-to-month)",
    cadence: "Weekly call + async Slack",
    investment: "Monthly · $4,500/mo",
    deliverables: [
      "Weekly 45-minute 1:1 partner sparring session",
      "Same-day async Slack & Loom feedback on decks/memos",
      "Board deck & investor update review",
      "Direct warm intros from the Noon operator network",
    ],
    idealFor: [
      "First-time CEOs navigating rapid scale",
      "Repeat founders who want an objective sounding board",
      "Executive teams preparing for a fundraise or expansion",
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "doubled-arr-in-6-months",
    title: "Doubled ARR in 6 Months",
    category: "B2B SOFTWARE",
    sector: "B2B Software",
    year: "2024",
    metric: "+104% ARR",
    client: "Confio SaaS",
    logoShape: "grid",
    summary:
      "Rebuilt pricing tiers, tightened enterprise onboarding, and aligned product and sales around a single expansion metric.",
    challenge:
      "Confio SaaS had strong product adoption among technical teams, yet net dollar retention had plateaued at 98% because legacy seat-based pricing penalized team-wide rollout.",
    approach: [
      "Audited 18 months of cohort retention and expansion behavior across 140 accounts.",
      "Replaced fragmented plans with three clear usage-plus-workspace tiers.",
      "Implemented a 14-day guided activation workflow that cut time-to-value in half.",
    ],
    outcomes: [
      { label: "ARR Growth", value: "2.04×" },
      { label: "Net Dollar Retention", value: "126%" },
      { label: "Sales Cycle Length", value: "-32%" },
    ],
  },
  {
    slug: "cut-burn-rate-by-30-percent",
    title: "Cut Burn Rate by 30%",
    category: "HEALTHCARE",
    sector: "Healthcare",
    year: "2023",
    metric: "-30% Burn",
    client: "WellPath Health",
    logoShape: "wave",
    summary:
      "Streamlined cross-functional cadences, eliminated redundant vendor spend, and extended runway by 14 months without slowing product velocity.",
    challenge:
      "Following rapid post-seed hiring, WellPath Health faced rising operational overhead, overlapping project ownership, and a tightening runway.",
    approach: [
      "Mapped every recurring expense and team ritual against core Q1–Q2 clinical milestones.",
      "Consolidated 19 status meetings into a single 35-minute Monday operating review.",
      "Established clear DRI ownership for infrastructure, vendor contracts, and roadmap bets.",
    ],
    outcomes: [
      { label: "Monthly Net Burn", value: "-30%" },
      { label: "Runway Added", value: "+14 mos" },
      { label: "Release Cadence", value: "1.6× faster" },
    ],
  },
  {
    slug: "scaled-to-5-new-markets",
    title: "Scaled to 5 New Markets",
    category: "E-COMMERCE",
    sector: "E-Commerce",
    year: "2024",
    metric: "5 Markets",
    client: "Northline Retail",
    logoShape: "compass",
    summary:
      "Built a repeatable international launch playbook covering localization, channel partnerships, and regional unit economics.",
    challenge:
      "After winning its domestic category, Northline Retail attempted an ad-hoc European rollout that burned budget without clear channel-market fit.",
    approach: [
      "Defined strict market-readiness gates before committing regional headcount.",
      "Designed a 6-week micro-launch sequence anchored by two flagship local partners per region.",
      "Standardized localization, pricing parity, and regional P&L tracking.",
    ],
    outcomes: [
      { label: "Markets Launched", value: "5 in 9 mos" },
      { label: "CAC Payback", value: "4.2 mos" },
      { label: "International Revenue", value: "38% share" },
    ],
  },
  {
    slug: "raised-12m-series-a",
    title: "Raised $12M Series A",
    category: "FINANCE",
    sector: "Finance",
    year: "2023",
    metric: "$12M Raised",
    client: "Finrise App",
    logoShape: "ribbon",
    summary:
      "Sharpened the Series A narrative, cleaned up KPI reporting, and coached the founding team through partner diligence.",
    challenge:
      "Finrise App had compelling user traction but struggled to connect operational metrics to a venture-scale category story.",
    approach: [
      "Distilled 40+ slides into a crisp 12-slide narrative grounded in real cohort economics.",
      "Built a live data room with transparent unit economics and retention curves.",
      "Ran weekly mock partner Q&A sessions ahead of Tier-1 VC meetings.",
    ],
    outcomes: [
      { label: "Round Closed", value: "$12M" },
      { label: "Term Sheets", value: "3 offers" },
      { label: "Raise Timeline", value: "7 weeks" },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Working with Inês helped us cut through months of indecision. Within two sessions, we had a clear direction and a plan that actually worked",
    name: "SARAH MITCHELL",
    company: "FINRISE APP",
    avatar: "/images/team-catalina.jpg",
    logoShape: "ribbon",
  },
  {
    id: "t2",
    quote:
      "We'd spent a year overcomplicating our internal processes. The team brought sharp, simple systems — and suddenly everything just clicked",
    name: "JAMES CHEN",
    company: "CONFIO SAAS",
    avatar: "/images/team-kai.jpg",
    logoShape: "grid",
  },
  {
    id: "t3",
    quote:
      "Their approach was refreshingly human. No fluff, no theory — just honest advice that moved our strategy forward",
    name: "MARIA GARCIA",
    company: "WELLPATH HEALTH",
    avatar: "/images/team-nadia.jpg",
    logoShape: "wave",
  },
  {
    id: "t4",
    quote:
      "The clarity we got in a single workshop saved us weeks of wasted effort. It's the kind of consulting that makes you feel lighter, not busier",
    name: "SOFIA R.",
    company: "NORTHLINE RETAIL",
    avatar: "/images/hero-portrait.jpg",
    logoShape: "circle",
  },
  {
    id: "t5",
    quote:
      "We came in with a vague idea and left with a clear roadmap and renewed energy. The process felt structured yet flexible — exactly what we needed to move forward",
    name: "EMMA THOMPSON",
    company: "OMMO",
    avatar: "/images/team-catalina.jpg",
    logoShape: "compass",
  },
  {
    id: "t6",
    quote:
      "I've worked with large firms before — this felt completely different. Real partnership, real accountability, and results that last",
    name: "PRIYA KAPOOR",
    company: "STARTX",
    avatar: "/images/team-nadia.jpg",
    logoShape: "diamond",
  },
];

export const STATS = [
  {
    target: 50,
    suffix: "+",
    label: "Founders we've worked with",
  },
  {
    target: 12,
    suffix: "",
    label: "Industries covered (from SaaS to retail)",
  },
  {
    target: 3,
    suffix: "",
    label: "Continents clients served",
  },
  {
    target: 0,
    suffix: "",
    label: "Vanity metrics — only real outcomes",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "ana-moreira",
    name: "Ana Moreira",
    role: "Strategy Consultant",
    image: "/images/hero-portrait.jpg",
    linkedinUrl: "https://linkedin.com",
  },
  {
    id: "miguel-rocharo",
    name: "Miguel Rocharo",
    role: "Operations & Partnerships",
    image: "/images/team-miguel.jpg",
    linkedinUrl: "https://linkedin.com",
  },
  {
    id: "sofia-almeida",
    name: "Sofia Almeida",
    role: "Communications & Research",
    image: "/images/team-nadia.jpg",
    linkedinUrl: "https://linkedin.com",
  },
  {
    id: "catalina-silva",
    name: "Catarina Silva",
    role: "Financial Strategy",
    image: "/images/team-catalina.jpg",
    linkedinUrl: "https://linkedin.com",
  },
  {
    id: "milo-vance",
    name: "Milo Vance",
    role: "Senior Strategist",
    image: "/images/team-milo.jpg",
    linkedinUrl: "https://linkedin.com",
  },
  {
    id: "kai-fernandes",
    name: "Kai Fernandes",
    role: "Product & Market Research",
    image: "/images/team-kai.jpg",
    linkedinUrl: "https://linkedin.com",
  },
  {
    id: "lucas-meyer",
    name: "Lucas Meyer",
    role: "Capital & Pricing Advisor",
    image: "/images/team-lucas.jpg",
    linkedinUrl: "https://linkedin.com",
  },
  {
    id: "clara-lindqvist",
    name: "Clara Lindqvist",
    role: "GTM & Product Systems",
    image: "/images/team-clara.jpg",
    linkedinUrl: "https://linkedin.com",
  },
  {
    id: "rafael-costa",
    name: "Rafael Costa",
    role: "Growth Architecture",
    image: "/images/team-rafael.jpg",
    linkedinUrl: "https://linkedin.com",
  },
  {
    id: "priya-kapoor",
    name: "Priya Kapoor",
    role: "Executive Advisor",
    image: "/images/team-priya.jpg",
    linkedinUrl: "https://linkedin.com",
  },
  {
    id: "emma-thompson",
    name: "Emma Thompson",
    role: "Research & Insights Lead",
    image: "/images/team-emma.jpg",
    linkedinUrl: "https://linkedin.com",
  },
  {
    id: "marcus-boucher",
    name: "Marcus Boucher",
    role: "Corporate Strategy VP",
    image: "/images/team-marcus.jpg",
    linkedinUrl: "https://linkedin.com",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "1",
    title: "Free 30-min Call",
    description:
      "We start with a conversation to understand your challenges, context, and goals. No strings attached",
    hasCta: true,
  },
  {
    number: "2",
    title: "Clear Plan of Action",
    description:
      "Within days, you get a sharp roadmap: what to focus on, what to drop, and how to move forward.",
  },
  {
    number: "3",
    title: "Hands-on Support",
    description:
      "We work side by side with your team to set up systems, test strategies, and keep momentum.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How long does a typical project take?",
    answer:
      "Most projects take between 4–8 weeks. We agree on the scope upfront and keep a clear timeline, so there are no surprises.",
  },
  {
    id: "faq-2",
    question: "Do you work with early-stage startups?",
    answer:
      "Yes. From pre-seed founders finding early traction to Series B teams building scalable systems, we tailor scope to your stage and runway.",
  },
  {
    id: "faq-3",
    question: "Can I hire you just for a workshop or short engagement?",
    answer:
      "Absolutely. Strategic Clarity Sessions are 90-minute standalone intensives designed to untangle a single high-stakes decision or quarterly plan.",
  },
  {
    id: "faq-4",
    question: "Which industries do you specialize in?",
    answer:
      "Across 12+ sectors including B2B SaaS, Healthcare, Finance, and E-Commerce—anywhere founders need practical strategy and operational speed.",
  },
  {
    id: "faq-5",
    question: "What do you need from me to get started?",
    answer:
      "Just a 30-minute intro call and open context on your current bottleneck. We handle the audit and deliver an actionable scope within 48 hours.",
  },
];

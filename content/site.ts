export const site = {
  name: "DetaLabs AI",
  description:
    "One team to build your AI and machine learning systems, turn your data into decisions, ship your web product, and run your marketing. Based in Colombo, Sri Lanka.",
  email: "info@detalabsai.com",
  phone: "+94 74 195 7668",
  location: "Colombo, Sri Lanka",
  address: "Level 12, One Galle Face Tower, 1A Centre Road, Colombo 00200, Sri Lanka",
  addressParts: {
    street: "Level 12, One Galle Face Tower, 1A Centre Road",
    locality: "Colombo",
    postalCode: "00200",
    country: "LK",
  },
  addressLines: ["Level 12, One Galle Face Tower", "1A Centre Road", "Colombo 00200", "Sri Lanka"],
  officeLabel: "Colombo (HQ)",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=One+Galle+Face+Tower%2C+1A+Centre+Road%2C+Colombo+00200",
  consultation: "Book a consultation",
  headerCta: "Let's talk",
  followLabel: "Follow us",
  footerLabels: {
    getInTouch: "Get in touch",
    menu: "Menu",
    products: "Products",
    office: "Office",
    directions: "Get directions",
  },
  footerMenu: [
    { label: "About us", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Real Estate", href: "/real-estate" },
    { label: "Insights", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  // Company profiles. An entry with an empty url is hidden until the link is added.
  social: [
    { network: "linkedin", label: "LinkedIn", url: "" },
    { network: "instagram", label: "Instagram", url: "" },
    { network: "youtube", label: "YouTube", url: "" },
  ],
  exploreProduct: "Explore StelVoice",
  nav: [
    { label: "Real Estate", href: "/real-estate" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/blog" },
  ],
  products: [
    { label: "StelVoice", href: "/products/stelvoice", description: "Sales call intelligence for real estate" },
    { label: "Exora AI", href: "/products/exora", description: "Sinhala exam papers for A/L teachers" },
  ],
  footer: "Build it. Ship it. Grow it.",
  footerDescription:
    "AI engineering, data science, marketing, and web development. Connected by one team.",
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  servicesLabel: "Services",
  productsLabel: "Products",
  menuOpen: "Open navigation",
  menuClose: "Close navigation",
  skip: "Skip to content",
  rights: "All rights reserved.",
} as const;
export const services = [
  {
    slug: "ai-engineering",
    title: "AI Engineering",
    intro: "Turn your data and workflows into systems your team can use.",
    capabilities: [
      "LLM fine-tuning & RAG systems",
      "AI agents & multi-agent systems",
      "Custom machine learning models",
      "MLOps & production deployment",
    ],
    link: "Explore AI engineering",
    icon: "engineering",
  },
  {
    slug: "data-science",
    title: "Data Science & Machine Learning",
    intro: "Turn your data into forecasts, insights, and decisions you can trust.",
    capabilities: [
      "Predictive modelling & forecasting",
      "Data analysis & business insights",
      "Computer vision & NLP models",
      "Data pipelines & dashboards",
    ],
    link: "Explore data science & ML",
    icon: "data",
  },
  {
    slug: "data-engineering",
    title: "Data Engineering",
    intro: "Build the pipelines and data foundations your reporting and AI depend on.",
    capabilities: [
      "Data pipelines & ETL / ELT",
      "Data warehouses & lakehouses",
      "Data quality & deduplication",
      "Cloud data platforms",
    ],
    link: "Explore data engineering",
    icon: "pipeline",
  },
  {
    slug: "ai-native-software-engineering",
    title: "AI-native Software Engineering",
    intro: "Custom software with AI built into the workflow, engineered to fit your business logic.",
    capabilities: [
      "AI-powered business applications",
      "Agent and LLM integrations",
      "APIs & system integrations",
      "Testing, CI/CD & maintenance",
    ],
    link: "Explore AI-native software engineering",
    icon: "software",
  },
  {
    slug: "ai-marketing",
    title: "AI Marketing",
    intro: "Connect your message to the right audience, then learn what works.",
    capabilities: [
      "Advertising & campaign management",
      "Property films & 3D visualisations",
      "Social content & audience targeting",
      "Performance analytics",
    ],
    link: "Explore AI marketing",
    icon: "marketing",
  },
  {
    slug: "web-development",
    title: "Web Development",
    intro: "Take your product from the first sketch to a working launch.",
    capabilities: [
      "Marketing websites",
      "Custom web applications",
      "SaaS product development",
      "Launch & ongoing support",
    ],
    link: "Explore web development",
    icon: "web",
  },
  {
    slug: "product-design-data-visualization",
    title: "Product Design & Data Visualization",
    intro: "Clear interfaces and dashboards that make complex systems easy to use.",
    capabilities: [
      "UX research & product design",
      "Prototypes & design systems",
      "Dashboards & data visualization",
      "Reporting for decision makers",
    ],
    link: "Explore product design & data visualization",
    icon: "design",
  },
] as const;
export type Service = (typeof services)[number];
/**
 * Publication gate for client proof. Only entries with an approval record and no
 * editorial tokens are rendered. Never add sample, invented or unapproved entries:
 * an empty list hides the section entirely.
 */
export type ProofApproval = {
  status: "approved";
  /** Person at DetaLabs AI who holds the client's written permission. */
  approvedBy: string;
  /** ISO date the client granted permission, e.g. "2027-01-15". */
  approvedOn: string;
  /** Whether the client agreed to be named or only to an anonymised description. */
  attribution: "named" | "anonymised";
};

export type CaseStudy = {
  slug: string;
  title: string;
  /** Service slug from `services`, so the story can link to the matching service. */
  service: string;
  /** Client name when attribution is "named"; a neutral descriptor otherwise. */
  client: string;
  problem: string;
  delivered: string;
  /** Approved, evidence-backed outcome. Omit rather than estimate. */
  outcome?: string;
  approval: ProofApproval;
};
// Add approved client stories here. None are approved yet.
export const caseStudies: CaseStudy[] = [];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  approval: ProofApproval;
};
// Add approved client feedback here. The previous five sample entries were removed
// from publication (audit R03) because none was verified as genuine client feedback.
export const testimonials: Testimonial[] = [];

const EDITORIAL_TOKEN = /\[[A-Z][^\]]*\]|\bTODO\b|\bTBC\b|placeholder/i;

/** True only for proof with a complete approval record and no unfinished text. */
export function isPublishableProof(entry: {
  approval?: Partial<ProofApproval>;
  [key: string]: unknown;
}): boolean {
  const approval = entry.approval;
  if (
    !approval ||
    approval.status !== "approved" ||
    !approval.approvedBy?.trim() ||
    !/^\d{4}-\d{2}-\d{2}$/.test(approval.approvedOn ?? "") ||
    (approval.attribution !== "named" && approval.attribution !== "anonymised")
  )
    return false;
  return Object.entries(entry).every(
    ([key, value]) =>
      key === "approval" ||
      value === undefined ||
      (typeof value === "string" && value.trim() !== "" && !EDITORIAL_TOKEN.test(value)),
  );
}

/** Client logos shown under the homepage hero. Add a client only with their permission. */
export type ClientLogo = {
  name: string;
  logo: string;
  width: number;
  height: number;
  /** How to render the supplied file as a dark monochrome mark on the light strip. */
  treatment: "multiply" | "darken" | "mono";
  /** Shown beside a symbol-only logo, as on the client's own site. */
  wordmark?: string;
};
export const clientLogos: ClientLogo[] = [
  { name: "Toyota Thailand", logo: "/clients/toyota-thailand.png", width: 903, height: 160, treatment: "darken" },
  { name: "Prime Lands Sri Lanka", logo: "/clients/prime-lands.png", width: 640, height: 160, treatment: "darken" },
  { name: "Home Lands Sri Lanka", logo: "/clients/home-lands.png", width: 814, height: 160, treatment: "darken" },
  { name: "Varvani Media", logo: "/clients/varvani-media-transparent.png", width: 600, height: 162, treatment: "darken" },
  { name: "Inner Circle Management", logo: "/clients/inner-circle.png", width: 240, height: 240, treatment: "mono", wordmark: "Inner Circle" },
  { name: "BenCo Realty", logo: "/clients/benco-realty.png", width: 640, height: 210, treatment: "darken" },
];

export const home = {
  basedIn: "Based in Colombo, Sri Lanka",
  servingWorld: "Serving clients worldwide",
  eyebrow: "AI & DIGITAL STUDIO",
  headline: "Build the AI. Ship the product. Grow the business.",
  subhead:
    "AI engineering, data science & machine learning, AI marketing, and web development, from one team that connects your idea to the people who need it.",
  heroNote: "From a focused first project to a full product launch.",
  servicesEyebrow: "SEVEN DISCIPLINES. ONE TEAM.",
  servicesTitle: "Everything your next idea needs.",
  servicesIntro:
    "Bring us a specific challenge or a product to build. We connect the technical work with the way it reaches your customers.",
  servicesUnsure: "Not sure which you need? Tell us the problem",
  productEyebrow: "OUR OWN SAAS PRODUCT",
  productTitle: "Meet StelVoice.",
  productDescription:
    "AI sales conversation intelligence for real estate teams. Turn recorded calls into transcripts, verified project claims, KPI scorecards, and practical coaching.",
  productBenefits: [
    "Review call quality with shared KPI scorecards.",
    "Check sales claims against approved project facts.",
    "Turn customer needs and objections into useful coaching.",
  ],
  productLink: "Explore StelVoice",
  productVideoLabel: "StelVoice product video",
  productVideoSrc: "/stelvoice/stelvoice-hero.mp4",
  productVideoPoster: "/stelvoice/stelvoice-hero-poster.jpg",
  productVideoFallback: "Watch the StelVoice product video",
  productImageLabel: "StelVoice preview",
  productImageNote: "Illustrative application screen · Sample data",
  workEyebrow: "CLIENT WORK",
  workTitle: "Approved client stories.",
  workLink: "View all work",
  problem: "The problem",
  built: "What we delivered",
  outcome: "The outcome",
  processEyebrow: "HOW WE WORK",
  processTitle: "A clear path from idea to launch.",
  steps: [
    {
      title: "Discover",
      description:
        "Understand your goals, your users, and the constraints. Agree on what success should look like.",
    },
    {
      title: "Design",
      description:
        "Map the experience and technical approach. Test the important assumptions before building.",
    },
    {
      title: "Build & launch",
      description:
        "Deliver in focused stages, review together, and prepare the product for real use.",
    },
    {
      title: "Support & grow",
      description:
        "Monitor, maintain, and improve. Use feedback to decide what comes next.",
    },
  ],
  realEstateEyebrow: "REAL ESTATE · CASE STUDY",
  realEstateTitle: "StelVoice for a Sri Lankan real estate developer.",
  realEstateIntro:
    "Every recorded sales call transcribed and scored against the team's own script, sentiment mapped across the call, and coaching points for each agent.",
  realEstateStat: "70%",
  realEstateStatLabel: "lower running cost after our redesign",
  realEstateStatNote: "DetaLabs internal measurement.",
  realEstateCaseLink: "Read the case study",
  realEstateLink: "See how we help real estate teams",
  clientsLabel: "Teams we work with",
  // Homepage layout (2026-11 redesign). Facts here must already be published elsewhere.
  heroKicker: "AI STUDIO · COLOMBO, SRI LANKA · SINCE 2022",
  heroCta: "Book a free consultation",
  deliverLabel: "WHAT WE DELIVER",
  deliverItems: [
    "70% lower running cost after our StelVoice redesign",
    "Every sales call scored, mapped and coached",
    "Sinhala A/L exam papers with marking schemes",
    "Property films from floor plans, before anything is built",
    "Small fine-tuned models for private, low-cost AI",
    "Forecasts with probabilities, not single guesses",
  ],
  industriesTitle: "Industries we work with",
  industriesIntro:
    "From property developers and insurers to classrooms and clinics, we learn how your industry works before we build for it.",
  industries: [
    { label: "Real estate and property", href: "/real-estate", icon: "building" },
    { label: "Education", href: "/products/exora", icon: "education" },
    { label: "Insurance", href: "/services/ai-native-software-engineering", icon: "insurance" },
    { label: "Marketing and advertising", href: "/services/ai-marketing", icon: "marketing" },
    { label: "Medical solutions", href: "/services/data-science", icon: "medical" },
    { label: "Sales teams and call centres", href: "/products/stelvoice", icon: "phone" },
    { label: "Fashion and retail brands", href: "/services/ai-marketing", icon: "retail" },
    { label: "Startups and SaaS", href: "/services/web-development", icon: "launch" },
  ],
  stats: [
    { value: "2022", label: "Building together since" },
    { value: "7", label: "Disciplines, one team" },
    { value: "2", label: "Products of our own" },
  ],
  statsText: "Meet the founders and see how we work.",
  statsLink: "More about us",
  projectsTitle: "Work we have delivered",
  projectsLink: "Explore our work",
  projects: [
    {
      tag: "Real estate",
      title: "StelVoice for a Sri Lankan real estate developer",
      href: "/real-estate#case-study",
      image: "/stelvoice/dashboard.webp",
    },
    {
      tag: "Property films",
      title: "Property films from floor plans and 3D models",
      href: "/real-estate",
      image: "/media/real-estate/posters/hero_villa_film.jpg",
    },
    {
      tag: "Education",
      title: "Exora AI: Sinhala exam papers for A/L teachers",
      href: "/products/exora",
      image: "/exora/paper-builder.webp",
    },
    {
      tag: "AI engineering",
      title: "From research trend to working prototype with AI agents",
      href: "/work/research-to-prototype-agents",
      caseSlug: "research-to-prototype-agents",
    },
    {
      tag: "Data science",
      title: "Forecasting under uncertainty with simulation",
      href: "/work/simulation-forecasting",
      caseSlug: "simulation-forecasting",
    },
  ],
  statementStart: "We bring",
  statementPillA: "AI engineering",
  statementMiddle: "and",
  statementPillB: "creative production",
  statementEnd: "together, under one roof.",
  statementCta: "Talk to our team",
  talkTitle: "Let's talk",
  talkText: "Book a free consultation. Tell us what you want to build, improve or bring to market.",
  talkNote: "You speak directly to the founders. Based in Sri Lanka (GMT+5:30), calls booked in your working hours.",
  insightsEyebrow: "LATEST INSIGHTS",
  insightsTitle: "Notes from the studio.",
  insightsIntro:
    "What we are learning about AI, products and growth, written up for the teams building them.",
  insightsLink: "View all insights",
  insightsRead: "Read article",
  testimonialsTitle: "What our clients say",
  testimonialsPause: "Pause scrolling",
  testimonialsResume: "Resume scrolling",
  ctaTitle: "Have a challenge worth solving?",
  ctaDescription:
    "Tell us what you want to build, improve, or bring to market.",
} as const;

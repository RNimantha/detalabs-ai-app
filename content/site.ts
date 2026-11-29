export const site = {
  name: "DetaLabs AI",
  description:
    "One team to build your AI and machine learning systems, turn your data into decisions, ship your web product, and run your marketing. Based in Colombo, Sri Lanka.",
  email: "info@detalabsai.com",
  phone: "+94 74 195 7668",
  location: "Colombo, Sri Lanka",
  consultation: "Book a consultation",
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
  { name: "Varvani Media", logo: "/clients/varvani-media.png", width: 600, height: 162, treatment: "multiply" },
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
  servicesEyebrow: "FOUR DISCIPLINES. ONE TEAM.",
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

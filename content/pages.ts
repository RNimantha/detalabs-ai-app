export type FAQItem = { question: string; answer: string };
export const pageLabels = {
  problems: "Problems we solve",
  capabilities: "What we can build",
  process: "How we approach it",
  faq: "Questions, answered",
  serviceEyebrow: "OUR SERVICES",
  servicesTag: "Services",
  servicesTitleLead: "Build, launch, and grow with",
  servicesTitlePill: "one team.",
  talkCta: "Let's talk",
  problemsIntro: "If any of these sound familiar, we can help.",
  capabilitiesIntro: "What we design, build and run for you in this area.",
  processTitle: "How we work",
  processIntro: "A clear path from the first conversation to a system in use.",
  servicesTitle: "Build, launch, and grow with one team.",
  servicesDescription:
    "Choose the support you need today. Connect the other disciplines as your project develops.",
};
export const serviceDetails: Record<
  string,
  {
    description: string;
    problems: string[];
    process: string[];
    faqs: FAQItem[];
  }
> = {
  "ai-engineering": {
    description:
      "Build AI around the information, decisions, and workflows that matter to your business.",
    problems: [
      "Useful knowledge is scattered across documents and systems.",
      "Teams repeat tasks that could benefit from an AI assistant.",
      "A promising model or prototype needs a dependable path to production.",
    ],
    process: [
      "Review your data, workflows, and evaluation criteria.",
      "Prototype the approach and test it against representative tasks.",
      "Integrate, evaluate, and deploy with monitoring and human oversight.",
    ],
    faqs: [
      {
        question: "Do we need to fine-tune a model?",
        answer:
          "Not always. We assess prompting, retrieval, and fine-tuning against your task, data, and budget before choosing an approach.",
      },
      {
        question: "Can you work with our existing systems?",
        answer:
          "We review your APIs, data sources, access requirements, and deployment environment during discovery.",
      },
      {
        question: "How do you evaluate an AI system?",
        answer:
          "We agree on representative test cases and acceptance criteria, including incorrect answers, latency, cost, and situations that need human review.",
      },
      {
        question: "Can you build multi-agent systems?",
        answer:
          "Yes. We scope the agents, their tools, coordination, and operational controls around the workflow. We use multiple agents when the task benefits from them.",
      },
    ],
  },
  "data-science": {
    description:
      "Use statistics and machine learning to find patterns in your data, predict what comes next, and act on it with confidence.",
    problems: [
      "Data is collected across systems but rarely turned into decisions.",
      "Forecasts and reports rely on spreadsheets and manual effort.",
      "A model works in a notebook but has no reliable path into daily use.",
    ],
    process: [
      "Understand the business question, the data available, and how success will be measured.",
      "Explore, clean, and model the data, comparing approaches against a clear baseline.",
      "Deliver the model, analysis, or dashboard into your workflow, with monitoring and documentation.",
    ],
    faqs: [
      {
        question: "What kind of data do we need to start?",
        answer:
          "Historical records related to the question you want to answer, such as sales, operations, customer, or sensor data. We review quality and coverage during discovery and tell you plainly if more data is needed.",
      },
      {
        question: "How is this different from AI engineering?",
        answer:
          "Data science and machine learning focus on analysing your data and building predictive models. AI engineering focuses on LLM-based systems such as assistants, RAG, and agents. Many projects combine both.",
      },
      {
        question: "Can you build dashboards and reports as well as models?",
        answer:
          "Yes. We can deliver analysis, dashboards, and data pipelines, and connect model outputs to the tools your team already uses.",
      },
      {
        question: "How do we know a model is accurate enough?",
        answer:
          "We agree on evaluation metrics and a baseline before modelling, test on data the model has not seen, and report results and limitations in plain language.",
      },
    ],
  },
  "product-design-data-visualization": {
    description:
      "Design products and dashboards that make complex systems easy to understand and pleasant to use.",
    problems: [
      "Powerful software is hard to use, so people avoid it.",
      "Dashboards show lots of numbers but do not answer the real questions.",
      "Teams need to test an idea with users before investing in a full build.",
    ],
    process: [
      "Research who uses the product or dashboard and the decisions they need to make.",
      "Prototype and test the design with real users and real data.",
      "Hand over a design system and build-ready designs, or build it with our engineers.",
    ],
    faqs: [
      {
        question: "Can you design dashboards for our existing data?",
        answer:
          "Yes. We start from the questions your team needs answered, then design charts and views that answer them clearly with your data.",
      },
      {
        question: "Do you only design, or also build?",
        answer:
          "Both. We can deliver designs for your team to build, or design and build the product with our engineers.",
      },
      {
        question: "Can we start with a prototype?",
        answer:
          "Yes. A clickable prototype is often the quickest way to test an idea with users before committing to development.",
      },
    ],
  },
  "ai-marketing": {
    description:
      "Create property films, social content and campaigns with a clear message, relevant targeting, and reporting your team can act on.",
    problems: [
      "Campaigns lack a clear connection between audience, message, and offer.",
      "Content production is taking time away from testing and learning.",
      "Reporting shows activity without explaining what to change next.",
    ],
    process: [
      "Review your offer, audience, channels, and measurement setup.",
      "Develop campaign concepts, content, and a testing plan.",
      "Launch, review performance, and adjust using the available evidence.",
    ],
    faqs: [
      {
        question: "What does AI add to the marketing process?",
        answer:
          "AI can support content development, audience analysis, and campaign review. Strategy, approvals, and decisions remain accountable to people.",
      },
      {
        question: "Can you manage an existing campaign?",
        answer:
          "We can review the account, creative, tracking, and campaign goals before agreeing on a management scope.",
      },
      {
        question: "Is advertising spend included?",
        answer:
          "Media spend and service fees will be set out separately in your proposal so the budget is clear.",
      },
      {
        question: "Can you guarantee results?",
        answer:
          "No. Results depend on the offer, audience, budget, market, and execution. We agree on useful measures and a review process rather than promise a return.",
      },
    ],
  },
  "data-engineering": {
    description:
      "Build reliable pipelines, warehouses and data foundations so your reports, dashboards and AI run on data you can trust.",
    problems: [
      "Data sits in spreadsheets, apps and databases that do not talk to each other.",
      "Reports disagree because the same customer or product appears many times.",
      "AI and analytics projects stall because the data is not ready for them.",
    ],
    process: [
      "Map your data sources, owners, volumes and the decisions the data must support.",
      "Design the pipelines and storage, then build and test them against real data.",
      "Automate, monitor and document the platform so your team can run it.",
    ],
    faqs: [
      {
        question: "Which data platforms do you work with?",
        answer:
          "We choose tools to fit your data and budget, from managed cloud databases to Spark-based lakehouses such as Delta Lake. We review your existing stack before recommending anything new.",
      },
      {
        question: "Can you clean up duplicate customer records?",
        answer:
          "Yes. We build entity resolution pipelines that match records across sources and keep one trusted master record per customer.",
      },
      {
        question: "Do we need data engineering before AI?",
        answer:
          "Often, yes. Most AI and forecasting work depends on clean, connected data. We assess your data readiness first and build only what the next step needs.",
      },
    ],
  },
  "ai-native-software-engineering": {
    description:
      "Design and build custom software with AI inside the workflow, engineered around your business logic and ready for real users.",
    problems: [
      "Off-the-shelf tools do not fit how your team actually works.",
      "AI features stay as demos because they are not built into a real product.",
      "Manual steps between systems slow the team down and cause errors.",
    ],
    process: [
      "Understand the workflow, the users and where AI genuinely helps.",
      "Build in focused releases with automated tests and regular reviews with you.",
      "Deploy with monitoring, then maintain and improve the software over time.",
    ],
    faqs: [
      {
        question: "What does AI-native mean?",
        answer:
          "The software is designed with AI as part of the workflow from the start, such as an assistant that drafts, checks or classifies inside the app, rather than an AI feature added later.",
      },
      {
        question: "Can you integrate with our existing systems?",
        answer:
          "Yes. We connect to your APIs, databases and tools, and we agree access and security requirements during discovery.",
      },
      {
        question: "Do you support the software after launch?",
        answer:
          "Yes. We offer ongoing maintenance and improvement, including model and prompt updates when the AI parts need them.",
      },
    ],
  },
  "web-development": {
    description:
      "Design and develop marketing sites, web applications, and SaaS products from the first requirements to launch.",
    problems: [
      "Your website does not clearly explain your offer or guide visitors to act.",
      "A product idea needs a focused first release.",
      "Disconnected tools and manual steps make a web workflow harder than it needs to be.",
    ],
    process: [
      "Define the users, journeys, requirements, and launch scope.",
      "Design the interface and build the product in reviewable stages.",
      "Test accessibility and core flows, launch, and plan ongoing support.",
    ],
    faqs: [
      {
        question: "Can you build both the interface and backend?",
        answer:
          "Yes. We scope the interface, application logic, data storage, integrations, and hosting together.",
      },
      {
        question: "Can you improve an existing website?",
        answer:
          "We can assess your current code and user journeys, then propose a targeted improvement or a rebuild where justified.",
      },
      {
        question: "How long does a project take?",
        answer:
          "Timing depends on scope, integrations, content readiness, and review cycles. We provide a delivery plan after discovery.",
      },
      {
        question: "What happens after launch?",
        answer:
          "We can agree on maintenance, monitoring, fixes, and further development as a separate support scope.",
      },
    ],
  },
};
export const about = {
  title: "One team, from the first idea to what comes next.",
  eyebrow: "ABOUT DETALABS AI",
  description:
    "DetaLabs AI is a studio based in Colombo, Sri Lanka. We bring AI engineering, data science, marketing, and web development together so the technical work and the way it reaches people can move in the same direction.",
  heading: "Connected work. Clear decisions.",
  paragraphs: [
    "A useful AI system needs a way into your workflow. A web product needs a clear experience. A campaign needs an offer that delivers. We work across these connections.",
    "We start by understanding the problem and agreeing on a focused scope. Then we design, build, and review the work with you, keeping decisions tied to your goals.",
  ],
  productHeading: "We build products, too.",
  productDescription:
    "StelVoice is our AI sales conversation intelligence platform for real estate teams. It brings together recorded-call analysis, project claim verification, KPI scoring, and coaching.",
  productLink: "Explore StelVoice",
  exoraDescription:
    "Exora AI is our exam paper studio for Sinhala-medium A/L teachers. It turns English, Singlish or Sinhala instructions into Sinhala questions, imports past papers with their diagrams, and prints papers with matching marking schemes. Teachers approve every question.",
  exoraLink: "Explore Exora AI",
  tag: "About DetaLabs AI",
  titleLead: "One team, from the first idea to",
  titlePill: "what comes next.",
  glanceTitle: "DetaLabs AI at a glance",
  glance: [
    { label: "Headquarters", value: "Colombo, Sri Lanka" },
    { label: "Office", value: "Level 12, One Galle Face Tower, 1A Centre Road, Colombo 00200" },
    {
      label: "Core expertise",
      value: ["AI Engineering", "Data Science & ML", "Data Engineering", "AI-native Software", "Web Development", "Product Design", "AI Marketing"],
    },
    {
      label: "Industries served",
      value: ["Real estate", "Education", "Insurance", "Marketing", "Medical solutions", "Retail"],
    },
    { label: "Markets served", value: "The Gulf, Europe, UK, Australia and Asia" },
  ],
  principlesEyebrow: "HOW WE WORK",
  principlesTitle: "A practical",
  principlesPill: "AI approach",
  principlesIntro: "Four principles we apply on every engagement, in this order.",
  principles: [
    {
      chip: "Problem first",
      title: "Start with the business problem",
      text: "We begin with the decision or workflow you want to improve, not with a model. If simpler software solves it better, we will say so.",
    },
    {
      chip: "Focused scope",
      title: "Agree a small, useful first step",
      text: "We agree a focused scope with clear success criteria, deliver it, review it with you, and then decide what comes next.",
    },
    {
      chip: "Safe AI",
      title: "Build in safeguards from the start",
      text: "Approved information, limited permissions, visible uncertainty and human review where the result matters.",
    },
    {
      chip: "One team",
      title: "Connect the build to the launch",
      text: "Engineering, data, design and marketing work together, so what we build reaches the people who need it.",
    },
  ],
  productsTitle: "We build products, too.",
};
export const work = {
  title: "The work, in motion.",
  tag: "Our work",
  titleLead: "The work, in",
  titlePill: "motion.",
  featuredTitle: "Featured work",
  productsTitle: "Products we have built",
  productsIntro: "Our own SaaS products, designed, engineered and run by our team.",
  products: [
    {
      tag: "Real estate",
      title: "StelVoice: every sales call scored, mapped and coached",
      href: "/products/stelvoice",
      image: "/stelvoice/call-analysis.webp",
    },
    {
      tag: "Education",
      title: "Exora AI: Sinhala exam papers for A/L teachers",
      href: "/products/exora",
      image: "/exora/ai-question-studio.webp",
    },
  ],
  eyebrow: "SELECTED WORK",
  description:
    "Explore our property production examples, from floor-plan walkthroughs and 3D-controlled films to social reels, our engineering case studies in AI, data science and web development, and our StelVoice product.",
};
export const legal = {
  privacy: {
    title: "Privacy policy",
    description:
      "Draft privacy notice for DetaLabs AI. Legal review and operational details are pending.",
    sections: [
      {
        title: "Draft notice: TODO",
        text: "This is placeholder legal text, not a completed privacy policy. TODO: Confirm the legal entity, effective date, applicable laws, and contact for privacy requests.",
      },
      {
        title: "Information you submit",
        text: "The consultation form requests your name, email, company, service interest, budget range, and message. TODO: Confirm lawful basis, purposes, retention periods, and how access and deletion requests are handled.",
      },
      {
        title: "Service providers and cookies",
        text: "TODO: Confirm hosting, database, email providers, international transfers, analytics, and any cookies or consent requirements before publishing this notice as final.",
      },
    ],
  },
  terms: {
    title: "Terms of use",
    description:
      "Draft website terms for DetaLabs AI. Legal review is pending.",
    sections: [
      {
        title: "Draft terms: TODO",
        text: "This is placeholder legal text, not final terms. TODO: Confirm the contracting entity, effective date, governing law, and dispute resolution process with legal counsel.",
      },
      {
        title: "Website information and inquiries",
        text: "The website describes services and invites inquiries. Project scope, fees, delivery terms, intellectual property, and support should be agreed in a separate written agreement. TODO: Review and approve this wording.",
      },
      {
        title: "Product terms and responsibilities",
        text: "TODO: Add approved terms for permitted use, third-party services, liability, and intellectual property. StelVoice requires confirmed product-specific terms before accepting subscriptions.",
      },
    ],
  },
};
export const notFoundContent = {
  eyebrow: "404 · PAGE NOT FOUND",
  title: "This page isn’t here.",
  description:
    "The address may have changed. Head back to the home page or tell us what you’re looking for.",
  link: "Back to home",
};
export const blog = {
  title: "Notes on AI, products, and growth.",
  tag: "Insights",
  titleLead: "Notes on AI, products,",
  titlePill: "and growth.",
  eyebrow: "DETALABS AI INSIGHTS",
  description: "Articles and perspectives from the studio.",
  empty: "No articles are available yet. Check back for new posts.",
  unavailable: "Articles are temporarily unavailable. Please try again later.",
  back: "Back to insights",
  read: "Read article",
};
export const contact = {
  tag: "Contact",
  titleLead: "Tell us what you want to build.",
  titlePill: "Let's talk.",
  formEyebrow: "START A CONVERSATION",
  formTitle: "Tell us about your project.",
  formDescription:
    "A few details will help us understand what you need and prepare for our conversation.",
  requiredNote:
    "* Required fields. Not sure about a budget? Choose “Not decided”.",
  messageHint:
    "Include your goals, timeline, and any existing tools or systems.",
  aside: {
    directTitle: "Reach us directly",
    emailLabel: "Email",
    phoneLabel: "Phone",
    locationLabel: "Office",
    nextTitle: "What happens next",
    steps: [
      {
        title: "We review your request",
        text: "Our team reads the details you shared and the service you chose.",
      },
      {
        title: "We get in touch",
        text: "We contact you using the details provided to arrange a conversation.",
      },
      {
        title: "We agree on a focused scope",
        text: "Together we define the problem, the goals, and a clear first step.",
      },
    ],
    exploreTitle: "Prefer to explore first?",
    stelvoiceLabel: "StelVoice for sales teams",
  },
  eyebrow: "LET’S TALK",
  title: "What would you like to build?",
  description:
    "Share the challenge, the context, and where you want to go. We’ll use your details to follow up on your inquiry.",
  fields: {
    name: "Name",
    email: "Email",
    company: "Company (optional)",
    service: "Service interest",
    budget: "Budget range (USD)",
    message: "Tell us about your project (optional)",
  },
  services: [
    "AI Engineering",
    "Data Science & ML",
    "AI Marketing",
    "Web Development",
    "StelVoice",
    "Not sure yet",
  ],
  budgets: [
    "Not decided",
    "Under $5,000",
    "$5,000–$15,000",
    "$15,000–$50,000",
    "$50,000+",
  ],
  choose: "Select a service",
  chooseBudget: "Select a budget range",
  chooseService: "Select a service",
  submit: "Send inquiry",
  pending: "Sending…",
  success: "Your inquiry has been saved. Thank you for getting in touch.",
  dialogTitle: "Thank you.",
  dialogMessage:
    "Your request has been received. Our team will contact you using the details provided.",
  dialogClose: "Close",
  error:
    "We couldn’t send your inquiry. Please try again or email info@detalabsai.com.",
  invalid: "Please check the highlighted fields.",
  privacy: "Read how we handle your information in our",
  privacyLink: "privacy policy",
  required: "Required",
  emailError: "Enter a valid email address.",
  messageError: "Please keep this under 5,000 characters.",
  nameError: "Please enter a name between 2 and 100 characters.",
  serviceError: "Choose one of the listed services.",
  budgetError: "Choose one of the listed budget ranges.",
  companyError: "Use 200 characters or fewer.",
  unavailable:
    "We can’t accept your inquiry right now. Please email info@detalabsai.com.",
  oversized: "Your submission is too large.",
  invalidBody: "Invalid submission.",
};

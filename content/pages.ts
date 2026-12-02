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
    "DetaLabs AI is an AI and technology company based in Colombo, Sri Lanka. We bring AI engineering, data science, marketing, and web development together so the technical work and the way it reaches people can move in the same direction.",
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
      image: "/media/product/StelVoice Call Intelligence Dashboard.png",
    },
    {
      tag: "Education",
      title: "Exora AI: Sinhala exam papers for A/L teachers",
      href: "/products/exora",
      image: "/media/product/Exora AI Physics Authoring Platform.png",
    },
  ],
  eyebrow: "SELECTED WORK",
  description:
    "Explore our property production examples, from floor-plan walkthroughs and 3D-controlled films to social reels, our engineering case studies in AI, data science and web development, and our StelVoice product.",
};
export type LegalBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] };

export type LegalDocument = {
  title: string;
  description: string;
  effectiveDate: string;
  sections: { title: string; blocks: LegalBlock[] }[];
};

// Transcribed from docs/website-audit/DetaLabs AI Privacy Policy and Terms and Conditions.docx.
// Bracketed business choices are retained as supplied; drafting notes are excluded.
export const legal = {
  privacy: {
    title: "Privacy Policy",
    description: "How DetaLabs AI (Private) Limited collects, uses, shares and protects personal data.",
    effectiveDate: "[1 January 2027]",
    sections: [
      {
        title: "1. Who we are",
        blocks: [
          {
            type: "paragraph",
            text: "DetaLabs AI (Private) Limited (\"DetaLabs\", \"we\", \"us\") is a company incorporated in Sri Lanka under registration number PV 00352895, with its registered office at 238/A, Batagama North, Ja Ela, Sri Lanka. We are an AI creative production and automation studio."
          },
          {
            type: "paragraph",
            text: "This policy explains what personal data we collect, why, and the choices you have. We act as the data controller for data we collect for our own purposes, such as enquiries, client accounts and marketing. When we process data on a client's behalf (for example, leads passing through an automation we built for them), we act as a data processor and follow that client's instructions."
          }
        ]
      },
      {
        title: "2. Scope",
        blocks: [
          {
            type: "paragraph",
            text: "This policy covers detalabsai.com, our email, phone and WhatsApp channels, our social media pages, and the services we deliver to clients, including AI image and video production, AI models and digital characters, real estate visuals and walkthroughs, chatbots, CRM and WhatsApp automations, AI agents, and the StelVoice call intelligence platform."
          }
        ]
      },
      {
        title: "3. Data we collect",
        blocks: [
          {
            type: "table",
            headers: [
              "Category",
              "Examples",
              "Where it comes from"
            ],
            rows: [
              [
                "Contact details",
                "Name, business name, job title, email, phone, WhatsApp number",
                "You, when you contact us or sign a contract"
              ],
              [
                "Business and billing details",
                "Company registration, billing address, invoices, payment records",
                "You, or your payment provider"
              ],
              [
                "Project inputs",
                "Briefs, brand assets, product photos, reference images, scripts, property plans",
                "You, for your project"
              ],
              [
                "Likeness data",
                "Photos, video or voice of a person to be recreated as an AI model or character",
                "You, with that person's written consent"
              ],
              [
                "Client end-user data",
                "Leads, enquiries, chat messages, CRM records, call recordings and transcripts",
                "Your customers, passing through systems we build or run for you"
              ],
              [
                "Communications",
                "Emails, WhatsApp chats, call notes, feedback",
                "You"
              ],
              [
                "Website and technical data",
                "IP address, browser, device, pages visited, referral source",
                "Cookies and analytics tools"
              ],
              [
                "Marketing data",
                "Whether you opened an email or replied to outreach",
                "Our email and messaging tools"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "We do not knowingly collect special categories of personal data (such as health, religion or biometric identifiers used to identify you). If a project involves a person's face or voice, we use it only to produce the agreed content, not to identify that person."
          }
        ]
      },
      {
        title: "4. How we use your data and why",
        blocks: [
          {
            type: "table",
            headers: [
              "Purpose",
              "Lawful basis"
            ],
            rows: [
              [
                "Answering enquiries and sending quotes",
                "Steps you asked for before a contract"
              ],
              [
                "Delivering projects, retainers and automations",
                "Performance of our contract with you"
              ],
              [
                "Invoicing, accounting and tax records",
                "Legal obligation"
              ],
              [
                "Running and securing our website and systems",
                "Legitimate interest"
              ],
              [
                "Showing work in our portfolio (see the Terms, section 11)",
                "Your consent or our contract with you"
              ],
              [
                "Sending updates, offers and outreach to businesses",
                "Legitimate interest; you can opt out at any time"
              ],
              [
                "Processing client end-user data",
                "Our client's instructions, as their processor"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "We do not sell personal data. We do not use your project inputs, likeness data or client end-user data to train our own models or to build products for anyone else, unless you agree in writing."
          }
        ]
      },
      {
        title: "5. AI tools and automated processing",
        blocks: [
          {
            type: "paragraph",
            text: "Our work uses third-party AI models for image, video, voice and text generation. When we run your project, relevant inputs (such as a brief, reference image or transcript) are sent to those providers to generate output. We choose providers whose terms say they do not train on API inputs where that option exists, but each provider's own policy applies to its processing."
          },
          {
            type: "paragraph",
            text: "Some systems we build make automated decisions, such as scoring or routing a lead. These are configured by and for our client. If you are a client's customer and want a human to review an automated decision, contact that business directly, or contact us and we will pass your request on."
          }
        ]
      },
      {
        title: "6. Who we share data with",
        blocks: [
          {
            type: "paragraph",
            text: "We share personal data only with:"
          },
          {
            type: "list",
            items: [
              "Service providers that host or process data for us: [cloud hosting and databases (for example Hostinger, Supabase, Vercel), Google Workspace, WhatsApp Business (Meta), AI model providers (for example kie.ai), payment and accounting tools]. Each acts under contract and only for the services it provides us.",
              "White-label and agency partners, when they bring us a project, limited to what that project needs.",
              "Professional advisers, such as accountants and lawyers, under confidentiality duties.",
              "Authorities, when the law requires it.",
              "A buyer or successor, if DetaLabs is merged or sold, under the same protections as this policy."
            ]
          }
        ]
      },
      {
        title: "7. International transfers",
        blocks: [
          {
            type: "paragraph",
            text: "Many of our providers store or process data outside Sri Lanka, including in the United States, the European Union and Singapore. Where we transfer personal data abroad, we rely on the safeguards the Personal Data Protection Act permits, such as contractual protections with the provider, and we transfer only what the service needs."
          }
        ]
      },
      {
        title: "8. How long we keep data",
        blocks: [
          {
            type: "table",
            headers: [
              "Data",
              "Kept for"
            ],
            rows: [
              [
                "Enquiries that do not become projects",
                "[12 months] after last contact"
              ],
              [
                "Project inputs and raw likeness data",
                "Until the project ends plus [90 days], then deleted unless you ask us to keep them"
              ],
              [
                "Final deliverables",
                "[3 years], so we can resend or revise them"
              ],
              [
                "Contracts, invoices and payment records",
                "As long as tax and company law require"
              ],
              [
                "Client end-user data",
                "As set in our agreement with that client, and deleted or returned when the service ends"
              ],
              [
                "Marketing contacts",
                "Until you opt out"
              ]
            ]
          }
        ]
      },
      {
        title: "9. Security",
        blocks: [
          {
            type: "paragraph",
            text: "We use access controls, encrypted connections, two-factor authentication on core accounts, and least-privilege access for staff and contractors. No system is fully secure. If a breach affects your personal data and puts you at risk, we will notify you and the Data Protection Authority of Sri Lanka as the law requires."
          }
        ]
      },
      {
        title: "10. Your rights",
        blocks: [
          {
            type: "paragraph",
            text: "Under the Personal Data Protection Act you can ask us to:"
          },
          {
            type: "list",
            items: [
              "give you access to, and a copy of, the personal data we hold about you;",
              "correct or complete inaccurate data;",
              "delete your data, where we no longer have a lawful reason to keep it;",
              "withdraw consent, or object to processing, including direct marketing;",
              "review a decision made solely by automated means that significantly affects you."
            ]
          },
          {
            type: "paragraph",
            text: "To use any right, email info@detalabsai.com. We may need to verify your identity first, and we will reply within the time the law requires. If you are unhappy with our response, you can complain to the Data Protection Authority of Sri Lanka at dpa.gov.lk."
          }
        ]
      },
      {
        title: "11. Children",
        blocks: [
          {
            type: "paragraph",
            text: "Our services are for businesses. We do not knowingly collect data from anyone under 18, and we do not create AI likenesses of minors."
          }
        ]
      },
      {
        title: "12. Cookies",
        blocks: [
          {
            type: "paragraph",
            text: "Our website uses essential cookies to work and [analytics cookies, for example Google Analytics] to understand traffic. You can block or delete cookies in your browser settings. Blocking essential cookies may stop parts of the site from working."
          }
        ]
      },
      {
        title: "13. Changes to this policy",
        blocks: [
          {
            type: "paragraph",
            text: "We may update this policy. The effective date at the top shows the latest version, and we will tell clients about significant changes by email."
          }
        ]
      },
      {
        title: "14. Contact",
        blocks: [
          {
            type: "paragraph",
            text: "DetaLabs AI (Private) Limited, 238/A, Batagama North, Ja Ela, Sri Lanka"
          },
          {
            type: "paragraph",
            text: "Email: info@detalabsai.com · Phone: +94 71 611 3385 · WhatsApp: +94 74 195 7668"
          },
          {
            type: "paragraph",
            text: "Data protection contact: [name of the director or Data Protection Officer responsible]"
          }
        ]
      }
    ]
  },
  terms: {
    title: "Terms and Conditions",
    description: "Terms and conditions for projects, retainers, AI creative production and automation services provided by DetaLabs AI (Private) Limited.",
    effectiveDate: "[1 January 2027]",
    sections: [
      {
        title: "1. Acceptance",
        blocks: [
          {
            type: "paragraph",
            text: "These Terms govern every service DetaLabs AI (Private) Limited (\"DetaLabs\", \"we\", \"us\") provides to a client (\"you\"). You accept them by signing a proposal, paying an invoice, or instructing us to start work. If a signed proposal or agreement conflicts with these Terms, the signed document wins for that project."
          }
        ]
      },
      {
        title: "2. Definitions",
        blocks: [
          {
            type: "list",
            items: [
              "Proposal: a quote, proposal or statement of work we send you, setting scope, price and timeline.",
              "Inputs: anything you give us, such as briefs, brand assets, product photos, reference images, likeness material, data and credentials.",
              "Deliverables: the final images, videos, characters, code, workflows, agents or other output named in the Proposal.",
              "Background IP: our tools, prompts, prompt structures, workflows, templates, code libraries, models and know-how that exist before or apart from your project.",
              "Retainer: a monthly service package with a set allowance of work."
            ]
          }
        ]
      },
      {
        title: "3. Services",
        blocks: [
          {
            type: "paragraph",
            text: "We provide AI creative production (campaign images, video, AI models and digital characters, real estate visuals and walkthroughs) and AI automation (chatbots, WhatsApp and CRM integrations, lead qualification, custom AI agents, and the StelVoice call intelligence platform). The exact scope of each project is what the Proposal states. Anything outside it is extra work, quoted separately."
          }
        ]
      },
      {
        title: "4. Proposals and retainers",
        blocks: [
          {
            type: "paragraph",
            text: "A Proposal is valid for [14 days]. Retainers renew monthly until either side gives [30 days'] written notice. Unused retainer allowance does not roll over to the next month unless the Proposal says otherwise."
          }
        ]
      },
      {
        title: "5. Fees and payment",
        blocks: [
          {
            type: "list",
            items: [
              "Projects: [50%] deposit before work starts, balance before final files are released.",
              "Retainers: paid monthly in advance, by the [5th] of each month.",
              "Invoices are due within [7 days]. We may pause work on overdue accounts and charge late interest of [2%] per month on overdue amounts.",
              "Prices are in [LKR or USD], as the Proposal states, and exclude taxes and bank or transfer charges, which you pay.",
              "Third-party costs you approve in advance (such as stock assets, voice licences, paid APIs or hosting) are billed at cost on top of our fees.",
              "Deposits are non-refundable once work has started, because they cover time and generation costs already spent."
            ]
          }
        ]
      },
      {
        title: "6. Your responsibilities",
        blocks: [
          {
            type: "paragraph",
            text: "You agree to give us complete, accurate Inputs and timely feedback, and to name one person who can approve work. You confirm you own or have permission to use every Input, including logos, product images, music, data and third-party content. Delays in Inputs or feedback move the timeline by at least the same amount."
          },
          {
            type: "paragraph",
            text: "For automations, you are responsible for your own accounts (such as WhatsApp Business, CRM and hosting), for following those platforms' rules, and for having a lawful basis and any consent needed to process your customers' data through the systems we build. We act as your data processor for that data, as our Privacy Policy describes."
          }
        ]
      },
      {
        title: "7. Likeness, consent and prohibited content",
        blocks: [
          {
            type: "paragraph",
            text: "If you ask us to recreate a real person as an AI model, character or voice, you must hold that person's written consent covering how the content will be used, and give us a copy on request. We will not create content that:"
          },
          {
            type: "list",
            items: [
              "depicts a real person without their consent, or anyone under 18 as an AI likeness;",
              "is sexual, defamatory, hateful, or designed to deceive (such as fake endorsements, fake reviews or impersonation of a real brand);",
              "infringes someone else's copyright, trademark or character rights;",
              "breaks the law, or the usage policies of the AI providers we use."
            ]
          },
          {
            type: "paragraph",
            text: "We may refuse or stop any request we reasonably believe falls into these categories, and keep fees for work already done."
          }
        ]
      },
      {
        title: "8. Revisions, delivery and approval",
        blocks: [
          {
            type: "paragraph",
            text: "Each Proposal states the number of revision rounds included, or, for Brand Builder retainers, that revisions are unlimited within the agreed scope. A revision changes existing work; a new concept, new scene or changed brief is new work. AI generation varies between runs, so we deliver to the brief and approved references, not to an exact copy of an imagined result."
          },
          {
            type: "paragraph",
            text: "Deliverables are treated as approved if you do not raise specific issues within [5 working days] of delivery. Timelines in a Proposal are good-faith estimates, not guarantees."
          }
        ]
      },
      {
        title: "9. Intellectual property",
        blocks: [
          {
            type: "paragraph",
            text: "Once you have paid in full, we assign to you whatever rights we hold in the final Deliverables, so you can use them for any lawful purpose. Until then, all rights stay with us and you may not use the Deliverables publicly."
          },
          {
            type: "paragraph",
            text: "We keep all rights in our Background IP. Where a Deliverable contains Background IP (for example a workflow template inside your automation), you get a non-exclusive, perpetual licence to use it as part of that Deliverable, but not to resell or extract it. Drafts, unused concepts, raw generations and source prompts are not Deliverables unless the Proposal says so."
          }
        ]
      },
      {
        title: "10. AI-generated output",
        blocks: [
          {
            type: "paragraph",
            text: "You understand that our Deliverables are made with generative AI. In many countries, purely AI-generated material may have limited or no copyright protection, so we cannot guarantee you exclusive legal ownership that you could enforce against others. AI models can also produce output that resembles existing material. We review output with reasonable care, but you are responsible for final legal checks, such as trademark clearance, before using a Deliverable in a major campaign."
          }
        ]
      },
      {
        title: "11. Portfolio and publicity",
        blocks: [
          {
            type: "paragraph",
            text: "We may show Deliverables in our portfolio, website and social media after you have published them, or after [60 days] from delivery if you have not. We will not name your business or use your logo without your written permission. If you need the work kept private, tell us before the project starts and we will not show it."
          }
        ]
      },
      {
        title: "12. Confidentiality",
        blocks: [
          {
            type: "paragraph",
            text: "Each side will keep the other's non-public business information confidential and use it only for the project. This does not cover information that is already public, already known to the receiving side, or required by law to be disclosed. This duty continues for [2 years] after the work ends. We sign a separate NDA on request."
          }
        ]
      },
      {
        title: "13. Third-party tools and hosting",
        blocks: [
          {
            type: "paragraph",
            text: "Our services rely on third-party platforms such as AI model providers, Meta's WhatsApp Business platform, CRM providers and cloud hosts. We are not responsible for their outages, price changes, policy changes or account suspensions. If a provider change affects a Deliverable, we will propose a fix, quoted as new work if it falls outside an active retainer. Ongoing hosting, monitoring and maintenance are included only if the Proposal says so."
          }
        ]
      },
      {
        title: "14. Warranties and disclaimers",
        blocks: [
          {
            type: "paragraph",
            text: "We will perform our services with reasonable skill and care. Apart from that, Deliverables are provided as described in the Proposal, without any promise of specific business results, such as sales, leads, engagement or ad performance. AI chatbots and agents can make mistakes; you are responsible for supervising them and for any message they send to your customers."
          }
        ]
      },
      {
        title: "15. Limitation of liability",
        blocks: [
          {
            type: "paragraph",
            text: "Our total liability for any claim connected to a project is limited to the fees you paid us for that project, or for retainers, the fees you paid in the [3 months] before the claim. We are not liable for indirect or consequential loss, including lost profits, lost data, or reputational harm. Nothing in these Terms limits liability that cannot be limited by law."
          }
        ]
      },
      {
        title: "16. Indemnity",
        blocks: [
          {
            type: "paragraph",
            text: "You will cover our reasonable losses and legal costs arising from a claim that your Inputs infringe someone's rights, that you lacked consent for a likeness or for customer data, or that you used a Deliverable unlawfully."
          }
        ]
      },
      {
        title: "17. Termination",
        blocks: [
          {
            type: "paragraph",
            text: "Either side may end a project by written notice if the other materially breaches these Terms and does not fix it within [14 days]. If you cancel a project early, you pay for work done up to that date, and the deposit is kept. When an automation service ends, we will hand over or delete your data as agreed, and disable access we hold to your accounts."
          }
        ]
      },
      {
        title: "18. Governing law and disputes",
        blocks: [
          {
            type: "paragraph",
            text: "These Terms are governed by the laws of Sri Lanka. Both sides will first try to settle a dispute through good-faith discussion for [30 days]. If that fails, the courts of [Colombo], Sri Lanka, have exclusive jurisdiction."
          }
        ]
      },
      {
        title: "19. General",
        blocks: [
          {
            type: "paragraph",
            text: "We may update these Terms; changes apply to Proposals signed after the update. You may not transfer your rights under these Terms without our written consent. If any clause is found unenforceable, the rest still applies. Neither side is liable for delays caused by events beyond its reasonable control, such as power cuts, internet outages or natural disasters."
          }
        ]
      },
      {
        title: "20. Contact",
        blocks: [
          {
            type: "paragraph",
            text: "DetaLabs AI (Private) Limited, 238/A, Batagama North, Ja Ela, Sri Lanka"
          },
          {
            type: "paragraph",
            text: "Email: info@detalabsai.com · Phone: +94 71 611 3385 · WhatsApp: +94 74 195 7668 · Web: detalabsai.com"
          }
        ]
      }
    ]
  }
} satisfies Record<"privacy" | "terms", LegalDocument>;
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
  description: "Articles and perspectives from our team.",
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

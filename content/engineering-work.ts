/**
 * Engineering case studies: systems DetaLabs AI has designed and built.
 *
 * Trust rules (see content/site.ts proof model):
 * - Most of these are internal R&D builds. Say so with `kind`; never imply a client or a result.
 * - Only describe what was built and how it works. No invented metrics, clients or outcomes.
 * - Numbers in `facts` must come from the build itself (dataset sizes, simulation runs).
 */
export type CaseKind = "Internal R&D build" | "Client build" | "In development";

export type EngineeringCase = {
  slug: string;
  /** Service slug from `content/site.ts`, so service pages show related cases. */
  service: "ai-engineering" | "data-science" | "data-engineering" | "web-development";
  discipline: string;
  kind: CaseKind;
  title: string;
  summary: string;
  challenge: string;
  approach: string[];
  built: string[];
  /** Steps drawn in the case diagram, left to right. */
  flow: string[];
  facts?: { value: string; label: string }[];
  stack: string[];
  /** What this means for a client project. */
  forYou: string;
};

export const engineeringWork = {
  eyebrow: "ENGINEERING CASE STUDIES",
  title: "Systems we have designed and built.",
  description:
    "AI agents, fine-tuned models, forecasting and data platforms. Each case shows the problem, how we approached it and how the system works.",
  serviceTitle: "Case studies in this area.",
  serviceDescription: "Systems our team has designed and built, and what they mean for your project.",
  readLabel: "Read the case study",
  backLabel: "All work",
  challengeLabel: "The challenge",
  approachLabel: "Our approach",
  builtLabel: "What we built",
  flowLabel: "How it works",
  stackLabel: "Technology",
  forYouLabel: "What this means for your project",
  kindNote: {
    "Internal R&D build":
      "This is an internal research and development build by the DetaLabs AI team. It shows how we design and engineer this kind of system; it is not a client engagement.",
    "Client build": "This was built for a client. Details are kept general to respect their privacy.",
    "In development":
      "This system is in active development. The design and working modules are shown; it has not yet been deployed with a client.",
  } satisfies Record<CaseKind, string>,
  cases: [
    {
      slug: "ai-support-resolution",
      service: "ai-engineering",
      discipline: "AI engineering",
      kind: "In development",
      title: "AI support that resolves the issue, not just the ticket",
      summary:
        "A support platform for broadband providers that diagnoses, guides and escalates, taking a customer from first contact to a verified fix.",
      challenge:
        "Broadband support teams answer the same faults again and again. Chatbots can reply, but they rarely confirm the service is actually working again, and handovers to people lose context.",
      approach: [
        "Ground every answer in the provider's own knowledge base with retrieval-augmented generation.",
        "Give agents real tools: diagnostics, case lookups and guided workflows, not just text replies.",
        "Close the loop by checking the service is restored, and escalate to a person with the full history when it is not.",
      ],
      built: [
        "RAG pipeline over support articles and troubleshooting guides",
        "Agent workflows for diagnosis, guidance and case management",
        "Human escalation with the conversation and checks attached",
        "Modular FastAPI services with automated tests and CI",
      ],
      flow: ["Customer contact", "Diagnose", "Guide the fix", "Verify service", "Escalate if needed"],
      stack: ["Python", "FastAPI", "RAG", "AI agents", "Azure (planned)"],
      forYou:
        "If your team handles repeat support issues, we can build an assistant that resolves them end to end and hands the hard cases to your people with context.",
    },
    {
      slug: "research-to-prototype-agents",
      service: "ai-engineering",
      discipline: "AI engineering",
      kind: "Internal R&D build",
      title: "From research trend to working prototype, with a team of AI agents",
      summary:
        "A multi-agent system that finds emerging AI techniques, writes verified technical reports and turns them into runnable proof-of-concept projects.",
      challenge:
        "AI moves faster than most teams can evaluate it. Reading papers and building quick prototypes to test an idea takes days of senior engineering time.",
      approach: [
        "Split the work across specialised agents: discovery, research, report writing, code generation and review.",
        "Verify claims and test generated code before anything is accepted.",
        "Keep a person in the loop: only approved reports and prototypes are published.",
      ],
      built: [
        "Topic discovery and research agents",
        "Report writer with verification steps",
        "Proof-of-concept generator that produces runnable projects",
        "Evaluation and approval gate before publishing",
        "A growing knowledge base of reports on RAG, agent frameworks and token optimisation",
      ],
      flow: ["Discover trends", "Research", "Write report", "Build prototype", "Evaluate and approve"],
      stack: ["Python", "Multi-agent orchestration", "LLMs", "Automated evaluation"],
      forYou:
        "We use the same pattern to automate research-heavy work in your business: agents that gather, check and draft, with your team approving the result.",
    },
    {
      slug: "small-model-text-to-sql",
      service: "ai-engineering",
      discipline: "AI engineering",
      kind: "Internal R&D build",
      title: "Asking your database in plain English, on a model you can afford to run",
      summary:
        "Fine-tuning a small open model to turn questions into SQL, and benchmarking small models against larger ones on accuracy, cost and speed.",
      challenge:
        "Large hosted models can write SQL, but they are costly at volume, slower, and send your schema to a third party. Many teams need something smaller they can run themselves.",
      approach: [
        "Fine-tune Qwen2.5 with QLoRA so training fits on a single GPU.",
        "Judge results by comparing SQL structure (AST match), not just text similarity.",
        "Benchmark small fine-tuned models against larger baselines on task quality, latency and cost.",
      ],
      built: [
        "Reproducible fine-tuning pipeline with typed configuration",
        "SQL evaluation using abstract syntax tree matching",
        "Adapter merging and model publishing for deployment",
        "A benchmark lab for comparing small and large models",
      ],
      flow: ["Training data", "QLoRA fine-tune", "Evaluate SQL", "Benchmark vs large model", "Deploy"],
      stack: ["Python", "Qwen2.5", "QLoRA", "Hugging Face", "PyTorch"],
      forYou:
        "When a task is narrow and repeated, a small fine-tuned model can be cheaper, faster and private. We measure that trade-off before you commit.",
    },
    {
      slug: "customer-entity-resolution",
      service: "data-engineering",
      discipline: "Data engineering",
      kind: "Internal R&D build",
      title: "One customer, one record: deduplication at scale",
      summary:
        "A PySpark pipeline that finds the same customer across messy records and rebuilds a clean master list.",
      challenge:
        "The same customer appears many times with different spellings, emails and addresses. Duplicates inflate counts, waste marketing spend and break reporting.",
      approach: [
        "Turn records into embeddings so similar customers sit close together.",
        "Use MinHash blocking so only likely matches are compared, keeping it fast on large data.",
        "Confirm matches semantically, then regenerate a single master record per customer.",
      ],
      built: [
        "Distributed PySpark matching pipeline",
        "Embedding and MinHash blocking stages",
        "Semantic match confirmation",
        "Master data regeneration in Delta Lake",
      ],
      flow: ["Raw records", "Embed", "Block (MinHash)", "Match", "Master record"],
      stack: ["PySpark", "Embeddings", "MinHash LSH", "Delta Lake"],
      forYou:
        "If your CRM or sales data has duplicates, we can give you one trusted record per customer before any dashboard or model is built on it.",
    },
    {
      slug: "forecasting-marketing-mix",
      service: "data-science",
      discipline: "Data science",
      kind: "Internal R&D build",
      title: "Where should the next marketing budget go?",
      summary:
        "Forecasting and marketing mix modelling run as a repeatable, orchestrated workflow instead of a one-off spreadsheet.",
      challenge:
        "Marketing budgets are often split by habit. Teams want to know which channels drive sales and what next quarter looks like, and they want the analysis to be repeatable.",
      approach: [
        "Model each channel's contribution to sales with marketing mix modelling.",
        "Forecast demand with deterministic, reproducible ML pipelines.",
        "Orchestrate the steps as a graph so the whole analysis reruns with new data.",
      ],
      built: [
        "Graph-based workflow orchestration",
        "Forecast generation and MMM analysis",
        "Visualisation of channel contribution",
        "Service or batch execution with reproducible outputs",
      ],
      flow: ["Sales and spend data", "Train models", "Channel contribution", "Forecast", "Budget view"],
      stack: ["Python", "LangGraph", "FastAPI", "Marketing mix modelling"],
      forYou:
        "We can show which channels are working and project the next period, in a form your team can rerun every month.",
    },
    {
      slug: "simulation-forecasting",
      service: "data-science",
      discipline: "Machine learning",
      kind: "Internal R&D build",
      title: "Forecasting under uncertainty: tournament prediction with simulation",
      summary:
        "Match models combined with Monte Carlo simulation to estimate who wins a whole tournament, not just the next game.",
      challenge:
        "A single prediction hides uncertainty. To answer \"who is most likely to win?\" you need the probability of every path through a bracket.",
      approach: [
        "Predict match outcomes with gradient-boosted models and Elo-style ratings.",
        "Model scorelines with a Poisson model.",
        "Simulate the full tournament thousands of times and read off the probabilities.",
      ],
      built: [
        "FIFA World Cup 2026 model: outcome, score and Elo rating features",
        "IPL 2026 model trained on ball-by-ball history",
        "10,000-run Monte Carlo bracket simulation",
        "An agent that learns from new results, served through FastAPI",
      ],
      flow: ["Historical data", "Match model", "Score model", "10,000 simulations", "Win probabilities"],
      facts: [
        { value: "283K", label: "ball-by-ball deliveries modelled (IPL)" },
        { value: "19", label: "seasons of history" },
        { value: "10,000", label: "simulated tournaments per run" },
      ],
      stack: ["XGBoost", "Poisson models", "Monte Carlo", "FastAPI"],
      forYou:
        "The same method answers business questions with risk in them: demand ranges, stock levels or pipeline scenarios, with probabilities instead of a single guess.",
    },
    {
      slug: "mlops-pipeline",
      service: "data-engineering",
      discipline: "MLOps",
      kind: "Internal R&D build",
      title: "Models that stay reliable after launch",
      summary:
        "An end-to-end MLOps pipeline that automates training, deployment, monitoring and safe rollback.",
      challenge:
        "Most models work on launch day and then drift quietly. Without monitoring and rollback, a bad model can stay live for weeks.",
      approach: [
        "Validate data before it reaches training.",
        "Track every experiment so any model can be reproduced.",
        "Deploy in containers, watch live metrics, and roll back automatically when quality drops.",
      ],
      built: [
        "Scheduled ingestion and validation",
        "Training with experiment tracking",
        "Containerised deployment through CI",
        "Monitoring dashboards and safe rollback",
      ],
      flow: ["Ingest", "Validate", "Train and track", "Deploy", "Monitor and roll back"],
      stack: ["Airflow", "MLflow", "GitHub Actions", "Kubernetes", "Prometheus", "Grafana"],
      forYou:
        "Whatever model we build for you, we can ship it with the monitoring and rollback that keep it trustworthy in production.",
    },
    {
      slug: "lead-generation-website",
      service: "web-development",
      discipline: "Web development",
      kind: "Client build",
      title: "A fast lead-generation site for a US home-services company",
      summary:
        "A mobile-first website built to load quickly and send every enquiry straight to the sales team.",
      challenge:
        "Most customers find a local service business on their phone, often in a hurry. A slow site or a form that goes nowhere means a lost job.",
      approach: [
        "Design mobile first, with the call and enquiry actions always in reach.",
        "Prerender the site to static pages so it loads fast and is easy for search engines to read.",
        "Send each enquiry straight into a shared Google Sheet the team already uses, and measure ad performance.",
      ],
      built: [
        "Mobile-first React and TypeScript site",
        "Prerendered static build hosted on Netlify",
        "Lead capture into Google Sheets",
        "Meta Pixel tracking for ad campaigns",
      ],
      flow: ["Ad or search", "Fast mobile page", "Enquiry form", "Google Sheet", "Sales follow-up"],
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Netlify"],
      forYou:
        "We build sites that load fast on a phone and put every lead where your team will see it, with tracking for your campaigns.",
    },
  ] satisfies EngineeringCase[],
};

export function getEngineeringCase(slug: string) {
  return engineeringWork.cases.find((c) => c.slug === slug);
}

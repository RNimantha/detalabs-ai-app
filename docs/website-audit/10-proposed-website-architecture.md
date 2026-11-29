# Proposed website architecture

## Information architecture

Retain existing URLs unless a migration has a clear buyer benefit. Navigation: **Services** (overview plus four disciplines), **Real estate** (existing solution page), **StelVoice** (product), **Work**, **About**, **Insights**, and primary **Discuss your project**. Keep privacy/terms/direct contact in footer. With limited mobile space, group deeper items inside an accessible menu rather than hiding primary contact.

| Existing destination | Proposed content / purpose | Conversion |
|---|---|---|
| `/` | Company fit, concise services, approved proof, product/vertical paths, process, leadership, FAQs | Discuss project |
| `/services` | Task-based comparison and clear boundaries between AI engineering and data science | Choose service or “Not sure yet” |
| Four existing service detail pages | Problem, fit/not-fit, deliverables, example, approach, constraints, related offering, FAQ | Context-retaining enquiry |
| `/real-estate` | Production source→output examples, required assets, generated-content disclosure, scope, StelVoice cross-link | Discuss property project |
| `/products/stelvoice` | Audience/problem, upload/review workflow, sample-labelled screens, language/limits/terms once verified, assisted pricing/trial | Request demo; assisted trial/pricing secondary |
| `/work` | Clearly labelled demonstration vs approved client work; searchable service relevance only if volume warrants | Discuss similar requirement |
| `/work/[slug]` (future, conditional) | Approved story with problem, scope, evidence, limitations and permission | Relevant service enquiry |
| `/about` | Actual team, responsibilities, delivery model, confirmed identity and profiles | Meet team / enquire |
| `/blog` and articles | Task-focused decision support with author/reviewer and contextual service links | Appropriate next step after useful answer |
| `/contact` | Short contextual enquiry, direct contact and accurate next-step expectations | Confirmed receipt |
| `/privacy`, `/terms` | Approved operational and legal information | Confidence, rights contact, return link |

Do not add thin pages for unverified industries or available voice/WhatsApp products. Keep in-development statements explicit. A pricing estimator/page is conditional on approved scope rules; bespoke services need not publish invented packages.

## Homepage wireframe and rationale

```mermaid
flowchart TD
    A[Header: services / real estate / product / work / about / insights] --> B[Hero: business problem and four disciplines]
    B --> C[Discuss your project + Explore services]
    C --> D[Compact problem-based service chooser]
    D --> E[Approved delivery evidence or honestly labelled demonstration]
    E --> F[Real estate: property films and separate StelVoice path]
    F --> G[Discover / design / build / support with concrete artifacts]
    G --> H[Named leadership and relevant verified experience]
    H --> I[Decision FAQs: scope, data, pricing process and next step]
    I --> J[Enquiry CTA with response expectation once approved]
    J --> K[Footer: identity / direct contact / approved privacy and terms]
```

Hero explains the offer; service chooser helps unsure buyers; evidence reduces perceived risk before deeper reading; the vertical/product block lets relevant visitors self-select without redefining every service around real estate. Process explains how work is purchased and reviewed. Team connects accountability to real people. FAQs handle objections at decision time. The final CTA allows action after evaluation. Technology badges are optional supporting detail, not substitutes for delivery evidence.

Suggested hero: **“Build useful AI systems. Launch web products. Reach your customers.”** Support: **“AI engineering, data science, web development and marketing from one Colombo-based team. Tell us the challenge; we’ll help define a focused first step.”** CTA: **“Discuss your project.”** Secondary: **“Find the right service.”** Do not add “free”, delivery-time promises or ROI figures without owner approval.

Service introductions can say: AI engineering — **“Make your business knowledge and workflows easier to use with evaluated AI systems.”** Data science — **“Turn historical data into forecasts and decisions your team can test.”** AI marketing — **“Connect your offer, content and campaigns with reporting you can act on.”** Web development — **“Take a focused website or web product from requirements to launch.”** These restate existing capabilities; they do not add certifications or results.

## Discovery and cross-selling

Visitor chooses a task: use knowledge/automate work → AI engineering; forecast/report → data science; improve reach/content → marketing; launch a website/product → web development; market a property → real estate; review property sales calls → StelVoice. Always retain an “I'm not sure” path.

Use related-service links only where the problem warrants it: AI prototype → deployment web interface; forecast → data pipeline/dashboard; film production → scoped campaign management; real-estate content → optional separate call-quality demo. Do not present every cross-sell as required or already integrated.

## Lead and onboarding journey

1. Retain originating page, selected service/product intent and eligible campaign metadata; never silently overwrite a visitor's explicit choice.
2. Collect minimal enquiry information and show the actual privacy notice and next step.
3. Validate/store with stable ID, then show receipt. Keep failures recoverable and offer direct contact.
4. Route to one operational queue with an owner, next-action date and follow-up expectation.
5. Qualify problem, fit, timeline, budget and data readiness in a human conversation; offer optional calendar scheduling.
6. Send agreed scope, deliverables, dependencies, acceptance criteria, commercial terms and data handling through an approved channel.
7. After acceptance, provision controlled access and collect requirements/assets securely; use the product team's approved process for StelVoice trials.
8. Review delivery against agreed criteria, record outcome, and request permission for a testimonial/case study only after real work exists.

Owner approval, completed legal/data terms, approved evidence and delivery staffing are dependencies. Measure confirmed leads, qualification, response time, proposal progression and won deals; avoid treating scroll depth or chatbot activity as business success.

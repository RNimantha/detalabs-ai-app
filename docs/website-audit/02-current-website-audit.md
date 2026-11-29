# Existing business and website

## Evidence and scope

Reviewed on 29 November 2026. “Verified source” means implemented in this working tree; “rendered” means observed with headless Chrome; “hypothesis” means an inference to validate. Business claims are not independently certified. This repository already contained extensive modified/untracked work; the audit includes it without attributing authorship. Dependencies, generated build folders, IDE files and raw product screenshot archives were inventoried but are not first-party application logic. The source inventory lists 166 text files across app, components, content, lib, hooks, integrations, scripts and Supabase, excluding app/Doc binaries. Core routes, shared marketing components, content, validation, data access, auth, delivery, SQL and deployment configuration received focused review; this is not a formal exhaustive security certification.

Evidence: [source inventory](evidence/source-inventory.json), [browser observations](evidence/browser-observations.json), [HTTP observations](evidence/http-observations.json), screenshots in report 04, and check logs in report 06. Read-only production GETs and browser navigation were used. Browser writes were blocked except intercepted local form responses; no real lead, purchase, comment or production transaction was created. The existing blog E2E uses a local Supabase stand-in.

## Business identity and verified scope

`content/site.ts` positions DetaLabs AI as one Colombo team for AI engineering, data science/ML, AI marketing and web development, serving worldwide. `content/leadership.ts` supplies three leadership profiles and professional links. No independent verification of employment, degrees, certifications, partnerships or customer contracts was available. Real estate is the only extensively developed vertical in this codebase; other industries remain unconfirmed.

| Offer | Implemented explanation | Buyer problem / outcome | Gap |
|---|---|---|---|
| AI Engineering | `/services/ai-engineering` | Scattered knowledge, repeated tasks, prototypes needing deployment | More jargon than demonstrated implementation evidence |
| Data Science & ML | `/services/data-science` | Forecasting, manual reporting, models disconnected from operations | No approved baseline/results example |
| AI Marketing | `/services/ai-marketing` | Audience/message alignment, content effort, actionable reporting | Service management scope and reporting examples need substantiation |
| Web Development | `/services/web-development` | Unclear websites, MVP delivery, disconnected workflows | No approved customer launch story |
| Property films | `/real-estate`, `/work`, shared film cards | Turn plans/photos/models into campaign visuals | Demonstrations do not establish client relationships or ROI |
| StelVoice | `/products/stelvoice` | Review uploaded real-estate calls, claims, KPIs and coaching | Marketed product; platform code and operational controls are outside this repo |

Voice and WhatsApp automation on `/real-estate` are explicitly **in development** and scoped case by case. They must not be advertised as generally available turnkey services. Interactive tours are a separately scoped possibility, not the same deliverable as the displayed videos.

## Stack and architecture

Next.js 15.5.29 App Router, React 18, TypeScript, Tailwind 3, Radix/shadcn components and Lucide. Most marketing pages are static or generated; blog and product request-context routes are dynamic. The root layout uses Inter/Manrope through Next fonts and global ProfessionalService/WebSite JSON-LD. Supabase stores blogs, moderation, interactions and admin sessions. Google Apps Script/Sheets is the active lead store and notification system. Nodemailer/Twilio are separate utilities, not evidence that website lead delivery uses WhatsApp. OpenNext/Cloudflare Workers and Netlify configuration coexist.

`content/site.ts` re-exports marketing content from `content/pages.ts`; the latter owns service FAQs, contact options and draft legal content. `content/readiness.ts` is useful editorial documentation but has stale references to case-study slots: current homepage/work rendering uses film examples instead. Distinguish unused placeholders from actual customer-facing content.

## Route and integration inventory

| Routes | Role and implementation |
|---|---|
| `/` | Company offer, four services, StelVoice, films, process, tech, unfinished industries, sample testimonials, CTA |
| `/services` | Four service choices; header dropdown links directly to details rather than this overview |
| `/services/{ai-engineering,data-science,ai-marketing,web-development}` | Problem/capability/process/FAQ/conversion templates |
| `/products/stelvoice` | Product overview, features, workflow, screenshots, audiences, pricing enquiry, FAQ and request form |
| `/stelvoice` | Permanent redirect to canonical product route |
| `/real-estate` | Film examples, production approach, product cross-sell and in-development automation |
| `/work` | Property examples plus StelVoice; not verified client case studies |
| `/about` | Company/process/product plus three leadership profiles |
| `/contact` | Consultation enquiry and direct contact; no time-slot reservation |
| `/blog`, `/blog/[slug]` | Supabase-backed published content, sanitized HTML, metadata, interactions and moderated comments |
| `/privacy`, `/terms` | Explicit draft/placeholder documents |
| `/admin/login`, `/admin/uploader`, `/admin/comments`, `/admin/contacts` | Login/editor/moderation/legacy contact management; noindex layout |
| `/robots.txt`, `/sitemap.xml`, `/llms.txt` | Search discovery and business summary |
| Unknown routes | Branded recovery page |

APIs: `POST /api/contact`; `GET /api/blog`; article `/view`, `/interactions`, `/comments`; admin `/login`, `/logout`, `/me`, `/blogs`, `/blogs/[id]`, `/upload-image`, `/comments`, `/comments/[id]`, `/contacts`, `/contacts/[id]`; diagnostics `/api/test` and `/api/test-notifications`. Methods and auth differ by route; the notification diagnostic lacks an auth gate. SQL, bucket policies and linked-admin handling live under `supabase/` and `lib/admin-auth.ts`. Setup/migration scripts were inspected, not executed against real services.

## Five-second customer test

This is an expert heuristic, not a timed user study.

| Customer question | Current answer | Assessment |
|---|---|---|
| What do you do? | AI, data, marketing and web studio | Clear after reading subhead |
| What problem? | Build/ship/grow | Broad; service detail pages are stronger |
| Is this for me? | Worldwide; real estate becomes specific later | Too little buyer context above fold |
| Why trust you? | Leadership and demos deeper in site | Sample quotes actively weaken trust |
| Why choose you? | One connected team | Plausible, but no substantiated delivery advantage |
| What next? | Book a consultation | Visible; action actually requests follow-up |

Proposed homepage headline: **“Build useful AI systems. Launch web products. Reach your customers.”** Subhead: **“DetaLabs AI brings AI engineering, data science, web development and marketing together in one Colombo-based team. Start with the business problem you need to solve.”** Primary CTA: **“Discuss your project.”** Secondary: **“Explore our services.”** Give StelVoice a clearly labelled product path rather than making it every visitor's secondary action.

## Production comparison and unavailable evidence

Direct production HTTP and Chrome inspection succeeded at `https://detalabsai.com`. Both apex and www serve 200 for checked homepage/contact/services/product URLs and emit apex canonicals; the extraction tool's www redirect was not reproduced by direct requests. This is duplicate-host availability rather than a verified apex→www redirect defect.

**Verified release differences:** local `/real-estate` returns 200; apex and www production return 404 and live sitemap omits it. The local homepage presents property films, while production still renders three placeholder case studies with `[CLIENT PROBLEM]`, `[APPROVED PROJECT DESCRIPTION]` and `[CLIENT RESULT]`. Both homepages show the industry TODO and sample testimonials. Production AI Marketing capabilities also retain older generic content/audience copy. Production `/work` still displays editorial case-study placeholders and production `/blog` shows an empty state; the local read-only blog list returns one StelVoice article dated 25 November 2026. A local article render was inspected without allowing its view/interaction POSTs. The discrepancy does not establish a specific database/configuration cause. See [production mobile screenshot](evidence/production-home-mobile.png) and [local mobile screenshot](evidence/local-home-mobile.png). Local film improvements are not yet live; do not send campaigns to the missing production route.

Production responses identify Cloudflare and lack the sampled security headers discussed in report 06. Live robots contains Cloudflare managed deny groups alongside the app's allow groups; this creates policy inconsistency but does not establish that all AI retrieval is blocked. No release SHA or host dashboard access was available.

Unavailable: analytics/Search Console/ads accounts, CRM records, contracts, approved client evidence, deployed secrets, Apps Script execution history and mail delivery, production release SHA, real StelVoice tenant, field CWV and customer research. Account-side verification or tag-manager injection could exist outside this repo. Scores describe inspected readiness, not observed sales performance.

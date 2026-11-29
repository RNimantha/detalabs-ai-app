# SEO, AEO and GEO audit

## Existing implementation

| Area | Verified source / rendered evidence | Assessment |
|---|---|---|
| Metadata | `lib/seo.ts`, root/page metadata | Page-specific titles, descriptions, canonical paths, OG/Twitter defaults already exist |
| Headings/HTML | Route templates and browser observations | Marketing uses headings, sections, lists and HTML copy; one principal h1 per reviewed marketing template |
| Index control | `app/robots.ts`, `app/admin/layout.tsx` | Admin noindex and robots exclusions for admin/API; robots is not authorization |
| Sitemap | `app/sitemap.ts` | Four services, product, real estate, company/legal pages; dynamic published blog entries with timestamps |
| Entity | `lib/structured-data.ts` | ProfessionalService/WebSite, phone, email, Colombo, founder/person links and service catalogue |
| Service schema | `app/services/[slug]/page.tsx` | Service and breadcrumbs align with displayed capabilities |
| Blog | Article page, sanitizer and metadata | BlogPosting, author/date, public-only queries; actual publishing/indexing unavailable |
| FAQ | shared FAQ and product content | Useful buyer questions; structured data is not a promise of search treatment |
| Media | next/image and film posters | Descriptive labels exist; large PNG posters bypass automatic image optimization |
| AI summary | `app/llms.txt/route.ts` | Useful business summary, but prose introduction omits data science while generated service list includes it |

The homepage title omits data science despite four-discipline messaging, and default OG alt text likewise mentions three disciplines. This is a consistency opportunity, not a critical ranking defect. Confirm the desired title length against actual search intent rather than mechanically listing every capability.

## Canonical host and production checks

The configured default is apex `https://detalabsai.com`. Direct HTTP finds both apex and www return 200 with apex canonicals on checked pages. Prefer one canonical origin and a verified single-hop redirect for the alternate host; the web extraction tool's www redirect was not reproduced directly. Live `/real-estate` returns 404 and is absent from live sitemap, while local route/sitemap include it. Keep campaign destinations and indexing submissions aligned to actual approved releases.

Live `/robots.txt` includes a Cloudflare managed section denying ChatGPT-User, Perplexity-User, Claude-User, Google-Extended and Applebot-Extended, followed by app groups allowing those agents. This confirms configuration overlap, not a universal crawler block: robots parsers may merge matching groups and resolve allow/disallow ties differently from edge enforcement. Inspect effective policy and crawler access deliberately. Do not disable every managed control as a blanket growth measure; separate search access, training permissions and abuse protection. Allowing a crawler never guarantees citation.

## Priority content work

1. Replace public samples/TODOs with approved evidence. Search and AI systems need consistent facts, not generic authority claims.
2. For each service, add one genuinely supported scenario: buyer problem, available inputs, delivery artifacts, evaluation method and limits. Publish client names/results only with permission and retained evidence.
3. Expand the already-supported real-estate page with decision questions: what source material is needed, review steps, generated-vs-actual imagery, deliverable formats, quotation process and ownership terms once approved.
4. Make StelVoice's uploaded-recording workflow explicit; do not imply native phone recording, available CRM connectors, unlimited usage, instant trials or certified controls without product verification.
5. Create internal links from related articles and work examples to service-specific enquiries. Add related services where they solve the same documented task, not an indiscriminate link grid.

## Search intent map

| Existing page | Intent hypothesis to validate in Search Console | Useful content |
|---|---|---|
| AI Engineering | AI development Sri Lanka; internal-document assistant | Inputs/access, evaluation, human oversight, deployment |
| Data Science | forecasting/data science services | Minimum data context, baseline, accuracy trade-offs, handover |
| AI Marketing | campaign management and property content | Scope, content approvals, media spend vs fees, reporting |
| Web Development | custom web application/SaaS development | Discovery outputs, launch criteria, support boundaries |
| Real estate | floor-plan walkthrough/property film production | Source-to-output examples and honest generated-content labels |
| StelVoice | real-estate call quality/coaching software | Supported languages, recording upload, review workflow, demo process |

These are planning hypotheses, not measured keyword volumes or rankings. Validate demand and qualified leads before producing large content clusters.

## Sustainable AEO/GEO

Use short direct answers, precise service definitions, named authors/reviewers, dates for substantive updates, source-backed original demonstrations and consistent entity information. Improve ordinary crawlable content first. Google's current guidance says established SEO practices remain relevant to AI features and no special optimization is required. [Google Search Central: AI features](https://developers.google.com/search/docs/appearance/ai-features).

Treat llms.txt as an optional maintained summary, not a ranking requirement. Keep facts synchronized with the public pages and correct its three-discipline introduction. The FAQ documentation URL redirected during this audit; do not build business forecasts around FAQ rich results. Schema must describe visible supported facts and must not contain fabricated reviews, prices or ratings.

## Local SEO

Colombo and Sri Lanka are consistently stated. Confirm the actual legal/business identity, customer-facing address or service-area eligibility, hours and public phone before maintaining eligible business listings. Do not invent a street address or create duplicate city pages. Profile ownership, citations and review authenticity were not inspected. Company/leadership links are useful identity anchors; they are not evidence of corporate partnerships.

## Acceptance and measurement

All public indexable routes should return correct final status, canonical origin, unique useful metadata and consistent schema; unknown pages should return 404; no private/draft blogs enter sitemap or public responses. Submit/verify sitemap and inspect representative URLs in Search Console. Monitor indexed eligible pages, query-to-qualified-lead paths, nonbrand search enquiries, referral quality and factual errors in sampled AI responses. Record exact prompts/date/source links when evaluating AI discovery. Never guarantee rankings or citations.

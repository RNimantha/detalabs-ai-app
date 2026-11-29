# Prioritized growth roadmap

This is an implementation proposal, not a record of changes made. Priority is ordered by acquisition risk and dependencies, not an unsupported percentage-lift estimate. All findings apply to the audited working tree unless production evidence is explicitly cited.

P0: essential lead functionality/operational protection. P1: high-impact trust, conversion, accessibility and security readiness. P2: measurable acquisition and operating improvements. P3: advanced experiments after fundamentals. S ≈ 1–2 engineer days, M ≈ 3–7, L ≈ 2+ weeks; estimates exclude external approval/content/procurement delays and are not quotes.

Recommended sequence: R01/R02 immediately; R03–R06 and R08–R11 in the first focused improvement cycle; R07 before meaningful campaign spend; R12–R17 as measurement/proof becomes available; R18 only after prerequisites. Owners can run independent tasks concurrently, but no deployment is authorized by this audit.

## R01 — Restrict notification diagnostic (P0)

- **Current problem and supporting evidence:** Unauthenticated POST can invoke outbound messages; source-confirmed, not invoked.
- **Affected pages/components and source files:** `app/api/test-notifications/route.ts`, `lib/notifications.ts`.
- **Recommended solution:** Remove from production or require operator authentication and isolated diagnostic recipients.
- **Expected business impact:** Protect provider quotas, sender reputation and notification availability.
- **Implementation effort:** S.
- **Owner and dependencies:** Engineering; approved operational diagnostic workflow.
- **Acceptance criteria:** Unauthenticated calls cannot invoke mail/Twilio; authorized staging check uses isolated services.
- **Measurement strategy:** Blocked unauthorized invocation counts; provider usage alerts.

## R02 — Prove enquiry receipt and ownership (P0)

- **Current problem and supporting evidence:** Live storage/mail/assignment unverified; build validation is informational and active leads bypass admin contacts.
- **Affected pages/components and source files:** `app/api/contact/route.ts`, `lib/google-leads.ts`, `scripts/validate-env.js`, `integrations/google-apps-script/Code.gs`, `app/admin/contacts/page.tsx`.
- **Recommended solution:** Run controlled staging delivery and retry checks; establish Sheets or CRM as single queue with owner and failure alerts. Do not infer deployed secrets from build warnings.
- **Expected business impact:** Prevent silent lost leads and missed follow-up.
- **Implementation effort:** M.
- **Owner and dependencies:** Engineering + sales owner; isolated Apps Script sheet/recipients, deployment configuration access.
- **Acceptance criteria:** A staged lead is stored once with ID; delayed notifications retry; team can find/assign it; missing config gives honest error and monitoring alert.
- **Measurement strategy:** Unconfirmed deliveries, notification backlog, unassigned lead age and human response time.

## R03 — Remove public sample proof and editorial TODOs (P1)

- **Current problem and supporting evidence:** Rendered homepage includes unverified names/results and industry TODO; production additionally publishes three bracketed case-study placeholders; draft legal copy is separately handled by R04.
- **Affected pages/components and source files:** `content/pages.ts`, `components/marketing/Testimonials.tsx`, `app/page.tsx`, `content/readiness.ts`.
- **Recommended solution:** Publish approved testimonials only; omit unfinished industry block and unused placeholder case-study content from publication paths. Use actual labelled demos/team until approved client proof exists.
- **Expected business impact:** Remove an immediate reason to distrust the business.
- **Implementation effort:** S.
- **Owner and dependencies:** Content owner; permissions for any replacement evidence.
- **Acceptance criteria:** No sample endorsements, bracketed editorial tokens or unsupported result claims in public HTML; demonstration disclosures remain.
- **Measurement strategy:** Trust objections in qualified calls; relevant service→enquiry progression, with baseline.

## R04 — Approve identity, privacy and product terms (P1)

- **Current problem and supporting evidence:** Privacy/terms explicitly drafts; product retention, usage limits and data handling not finalized in repository.
- **Affected pages/components and source files:** `content/pages.ts`, `content/stelvoice.ts`, `app/privacy/page.tsx`, `app/terms/page.tsx`.
- **Recommended solution:** Document actual entity, providers, purposes, retention, rights contact, cookie practice and product/onboarding terms; obtain qualified review for applicable requirements.
- **Expected business impact:** Enable informed enquiries and product evaluation.
- **Implementation effort:** M engineering; external review variable.
- **Owner and dependencies:** Owner/legal/product; actual data map and provider agreements.
- **Acceptance criteria:** No TODO legal notice; notice matches Sheets, mail, Supabase/visitor identifiers and deployed providers; sensitive trial data accepted only under approved process.
- **Measurement strategy:** Privacy questions, unresolved access/deletion requests and trial drop-off reasons.

## R05 — Reconcile live and local release coverage (P1)

- **Current problem and supporting evidence:** HTTP GET: local `/real-estate` 200; both production hosts 404; live sitemap excludes route; live work retains placeholders and blog is empty while local has an article.
- **Affected pages/components and source files:** `app/real-estate/page.tsx`, `app/sitemap.ts`, `components/layout/Footer.tsx`, deployment configuration.
- **Recommended solution:** Prepare an explicitly reviewed future release with route/assets/link/sitemap smoke checks; do not launch campaigns to missing live page. No deployment during audit.
- **Expected business impact:** Make the existing proposed vertical usable as an acquisition destination.
- **Implementation effort:** S–M.
- **Owner and dependencies:** Release owner; R03/R04 and approval of film publication rights.
- **Acceptance criteria:** Approved later release serves route 200 with assets and canonical; live sitemap/links agree; recorded release SHA.
- **Measurement strategy:** Landing-page 404s, route availability and attributable qualified enquiries.

## R06 — Clarify buyer fit and CTA promise (P1)

- **Current problem and supporting evidence:** Broad hero; booking labels lead to enquiry, not a calendar; service context is lost.
- **Affected pages/components and source files:** `content/site.ts`, `content/pages.ts`, `app/page.tsx`, `app/services/[slug]/page.tsx`, `components/marketing/ContactForm.tsx`, `app/products/stelvoice/page.tsx`.
- **Recommended solution:** Use proposed benefit-led copy and “Discuss your project” / “Request a demo”; preserve allowlisted service, intent and origin. Add approved response expectation.
- **Expected business impact:** Reduce uncertainty and repeated qualification.
- **Implementation effort:** M.
- **Owner and dependencies:** Content/sales owner; URL/server validation agreement.
- **Acceptance criteria:** Each service CTA retains editable service choice; no label implies confirmed appointment without booking; successful receipt explains next step.
- **Measurement strategy:** CTA→start→stored leads by service/device; booking expectation complaints.

## R07 — Connect lead measurement and attribution (P1)

- **Current problem and supporting evidence:** Only unconsumed product CustomEvents; no collector/UTM persistence in active code.
- **Affected pages/components and source files:** `lib/product-analytics.ts`, both marketing form components, `app/api/contact/route.ts`, Apps Script lead headers.
- **Recommended solution:** Implement report 07 event contract, eligible source persistence, deduped receipt event and qualified/won linkage.
- **Expected business impact:** Make campaign and funnel decisions accountable to lead quality/revenue.
- **Implementation effort:** M.
- **Owner and dependencies:** Marketing + engineering + sales; R04 privacy/consent decisions and collector selection.
- **Acceptance criteria:** Known campaign can be traced through lead to qualification; denial of tracking preserves form operation; no entered PII in telemetry; no duplicate success.
- **Measurement strategy:** Report 07 KPI dashboard and event/receipt reconciliation.

## R08 — Resolve editor browser-test failure (P1)

- **Current problem and supporting evidence:** Existing E2E stops on `<strong>` HTML assertion after image insertion; later checks not reached.
- **Affected pages/components and source files:** `scripts/test-blog-browser.cjs:260`, `components/blog/BlogEditor.tsx`, `lib/blog-content.ts`.
- **Recommended solution:** Define acceptable editor serialization; fix behavior or semantic assertion as appropriate; rerun full existing browser suite.
- **Expected business impact:** Restore evidence that publishing workflow is dependable.
- **Implementation effort:** S–M.
- **Owner and dependencies:** Engineering; isolated Supabase stand-in and Chrome.
- **Acceptance criteria:** Full E2E passes from draft through publish/moderation/delete; inline images and bold text persist as intended.
- **Measurement strategy:** E2E reliability and observed editorial save failures.

## R09 — Triage dependencies and abuse exposure (P1)

- **Current problem and supporting evidence:** Registry: 19 high/3 moderate/1 low dependency entries; no application throttling found in contact/login/comments.
- **Affected pages/components and source files:** `package.json`, `package-lock.json`, `app/api/contact/route.ts`, `app/api/admin/login/route.ts`, comment route.
- **Recommended solution:** Assess advisory reachability, upgrade tested compatible versions, add route/edge rate controls with minimal user friction. Avoid forced unreviewed major upgrades.
- **Expected business impact:** Protect lead delivery, admin access and maintenance continuity.
- **Implementation effort:** M–L.
- **Owner and dependencies:** Engineering; advisory review, host controls and adapter preview.
- **Acceptance criteria:** Reachable severe findings fixed or explicitly mitigated; lead/blog/type/build/adapter checks pass; abuse limits do not block ordinary retries.
- **Measurement strategy:** Reachable advisory age, rate-limit events and false-positive support reports.

## R10 — Fix measured accessibility findings (P1)

- **Current problem and supporting evidence:** Lighthouse flags 2.41:1 gold numbers and wordmark accessible-name mismatch.
- **Affected pages/components and source files:** `components/marketing/ServiceStack.tsx`, `components/layout/Header.tsx`, `app/globals.css`.
- **Recommended solution:** Adjust visible contrast and label text; validate menus/dialogs/forms with keyboard and screen reader.
- **Expected business impact:** Broaden successful discovery/enquiry access.
- **Implementation effort:** S–M.
- **Owner and dependencies:** Design/engineering; assistive-technology review.
- **Acceptance criteria:** Flagged nodes pass targeted checks; keyboard focus and dialog return work; 200% text and 320px content remain usable.
- **Measurement strategy:** Accessibility regression checks and device-segment form completion.

## R11 — Apply security policy on actual host (P1)

- **Current problem and supporting evidence:** Production GET headers lack X-Frame-Options, nosniff, CSP, HSTS and Referrer-Policy; Netlify configuration is not applied automatically on Cloudflare.
- **Affected pages/components and source files:** `next.config.mjs`, `netlify.toml`, `wrangler.jsonc`.
- **Recommended solution:** Define actual-host security headers, review CORS and stage CSP/reporting with all media/form paths before enforcement.
- **Expected business impact:** Reduce unnecessary browser-level exposure without breaking customer paths.
- **Implementation effort:** M.
- **Owner and dependencies:** Engineering; actual Cloudflare deployment ownership and runtime verification.
- **Acceptance criteria:** Approved headers present on production HTML/API as applicable; no form/media breakage; CORS scoped by endpoint needs.
- **Measurement strategy:** Header smoke checks, CSP reports, submission and asset failure rates.

## R12 — Compress film posters and preserve lazy media (P2)

- **Current problem and supporting evidence:** Lighthouse estimates 1,470 KiB image savings; posters are large PNGs even with video preload none.
- **Affected pages/components and source files:** `components/marketing/PropertyFilms.tsx`, `public/property-films/posters/`, product media components.
- **Recommended solution:** Generate appropriate WebP/AVIF poster sizes and defer offscreen loading where supported safely; keep playback explicit.
- **Expected business impact:** Reduce mobile data transfer while retaining tangible work evidence.
- **Implementation effort:** S–M.
- **Owner and dependencies:** Design/engineering; original assets and quality acceptance.
- **Acceptance criteria:** Poster payload materially below baseline without visible damage; no new layout shift, controls intact; production build remeasured.
- **Measurement strategy:** Transferred bytes, field LCP/CLS and media engagement tied to enquiries.

## R13 — Improve service/vertical discovery and proof (P2)

- **Current problem and supporting evidence:** Header omits overview/real-estate entry; no approved case-study outcomes verified.
- **Affected pages/components and source files:** `components/layout/Header.tsx`, `app/services/page.tsx`, service pages, `app/work/page.tsx`, `content/leadership.ts`.
- **Recommended solution:** Implement report 10 navigation and concise service chooser; add approved problem→deliverable examples and related services.
- **Expected business impact:** Help visitors select fit and reduce purchase risk.
- **Implementation effort:** M plus evidence gathering.
- **Owner and dependencies:** Content/sales/design; client permissions and R05 for live vertical.
- **Acceptance criteria:** All verified services and real-estate path discoverable on mobile; demos/client stories differentiated; no invented industries.
- **Measurement strategy:** Discovery→service→qualified-enquiry paths and objections.

## R14 — Reconcile canonical host, crawl policy and AI summary (P2)

- **Current problem and supporting evidence:** Both apex/www serve 200 with apex canonical; live managed robots adds deny groups alongside app allow groups; llms introduction omits data science.
- **Affected pages/components and source files:** `lib/seo.ts`, `app/robots.ts`, `app/llms.txt/route.ts`, Cloudflare configuration.
- **Recommended solution:** Choose/redirect canonical host, evaluate effective agent policy intentionally, align summaries and verify crawl access without removing all defenses.
- **Expected business impact:** Make entity interpretation and discovery more consistent.
- **Implementation effort:** M.
- **Owner and dependencies:** SEO + deployment owner; search-vs-training policy decision.
- **Acceptance criteria:** One canonical origin and consistent sitemap/schema; expected agent behavior checked; summary lists four disciplines; private routes remain protected.
- **Measurement strategy:** Search Console inspection/crawl errors, canonical consistency and sampled referral accuracy.

## R15 — Create useful search and campaign content (P2)

- **Current problem and supporting evidence:** Service skeleton is present; verified original expertise and revenue attribution are missing.
- **Affected pages/components and source files:** `app/blog/[slug]/page.tsx`, `lib/blog-db.ts`, service FAQs and marketing content.
- **Recommended solution:** Publish owner-reviewed decision articles/demos per report 05 and small measured service/real-estate campaigns; retain author/source evidence.
- **Expected business impact:** Acquire prospects with specific needs and assess fit.
- **Implementation effort:** M ongoing.
- **Owner and dependencies:** Marketing/content; R03–R07, approved claims and live landing routes.
- **Acceptance criteria:** Each asset answers real buyer question, links relevant service and tracks qualified outcomes; no mass-generated unsupported pages.
- **Measurement strategy:** Nonbrand qualified enquiries, proposal rate and attributed acquisition cost.

## R16 — Add scheduling, handoff and onboarding rules (P2)

- **Current problem and supporting evidence:** Current enquiries are asynchronous; no calendar, owner/SLA or customer onboarding integration found.
- **Affected pages/components and source files:** Contact/product forms, Apps Script integration, future CRM/calendar adapter.
- **Recommended solution:** Adopt single lead queue, optional calendar, next-action reminders and secure requirement collection; approved WhatsApp contact only if staffed.
- **Expected business impact:** Reduce manual back-and-forth and lost context.
- **Implementation effort:** M–L.
- **Owner and dependencies:** Sales owner; R02/R04/R07, calendar/CRM/provider access.
- **Acceptance criteria:** Timezones correct; cancellation/error paths work; one owner per lead; follow-up preferences respected; sensitive assets use controlled channel.
- **Measurement strategy:** Human response/meeting completion, mature lead-to-customer rate and onboarding delays.

## R17 — Measure field performance and align runtimes (P2)

- **Current problem and supporting evidence:** Only local lab metrics available; Node local/file/Netlify settings differ; blog/sitemap dynamic queries unmeasured.
- **Affected pages/components and source files:** `.node-version`, `netlify.toml`, `package.json`, `lib/blog-db.ts`, `lib/admin-auth.ts`, `app/sitemap.ts`.
- **Recommended solution:** Standardize supported runtime, collect consent-appropriate RUM/CrUX and API timing; optimize/cache only measured bottlenecks while preserving draft privacy.
- **Expected business impact:** Keep real customer experience reliable across releases.
- **Implementation effort:** M.
- **Owner and dependencies:** Engineering; host support, field volume and telemetry decisions.
- **Acceptance criteria:** Documented runtime CI/preview passes; device-segment field dashboard; private changes never leak through cache.
- **Measurement strategy:** p75 LCP/INP/CLS, API latency/error rates and DB load.

## R18 — Evaluate AI assistance and personalization only after basics (P3)

- **Current problem and supporting evidence:** No assistant implemented; approved content and product terms incomplete.
- **Affected pages/components and source files:** Future engagement components; current content/service data, `lib/product-analytics.ts`.
- **Recommended solution:** Pilot rules-based service discovery first; AI only if varied FAQs justify cost, with approved retrieval, limits and human handoff. Use report 07 controls for estimator/remarketing/personalization.
- **Expected business impact:** Potential out-of-hours guidance without misleading answers.
- **Implementation effort:** L for AI; S–M rules.
- **Owner and dependencies:** R03/R04/R07/R16; question-volume evidence, evaluation set and staffed escalation.
- **Acceptance criteria:** Answers never invent availability, price, clients or results; unknowns escalate; no sensitive recording ingestion; tracking respects preferences.
- **Measurement strategy:** Incremental qualified leads and resolved questions against operating cost; hallucination/escalation review.

## Release gates

Before increasing acquisition spend, confirm actual-host route availability, source/production version, approved evidence/legal content, receipt/assignment monitoring and tracking QA. Use isolated staging for outbound tests. Compare mature qualified-lead and customer cohorts after a baseline exists. Do not treat a Lighthouse score, event count or a public demo as evidence of revenue growth.

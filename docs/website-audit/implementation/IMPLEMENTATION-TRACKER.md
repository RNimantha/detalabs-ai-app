# Growth transformation: implementation tracker

Last updated: 29 Nov 2026 (Asia/Colombo). Baseline: [audit reports](../01-executive-summary.md). Roadmap IDs refer to [09-prioritized-growth-roadmap.md](../09-prioritized-growth-roadmap.md).

> **Implemented ≠ verified in production.** Everything marked IMPLEMENTED exists in the local working tree and has passed local tests. **Nothing has been committed or deployed.** Production still serves the previous release, including the sample testimonials and placeholder case studies. VERIFIED is used only where controlled evidence exists in the target environment; no item reaches it yet.

## Status overview

| ID | Priority | Title | Status | Blocker / next step |
|---|---|---|---|---|
| R01 | P0 | Restrict notification diagnostic | **IMPLEMENTED** | Deploy, then run production check P1 |
| R02 | P0 | Prove enquiry receipt and ownership | **IN_PROGRESS** | Owner confirms Sheets as system of record; run the [staging plan](R02-lead-system-of-record.md) |
| R03 | P1 | Remove sample proof and editorial TODOs | **IMPLEMENTED** | Deploy; collect approved client proof |
| R04 | P1 | Approve identity, privacy and product terms | **BLOCKED** | Legal and owner review of the [data inventory](R04-data-inventory-and-legal-review-pack.md) |
| R05 | P1 | Reconcile live and local release coverage | NOT_STARTED | Needs an approved release; R03 is now ready to ship |
| R06 | P1 | Clarify buyer fit and CTA promise | NOT_STARTED | Next package (Phase 3). Copy approval needed |
| R07 | P1 | Lead measurement and attribution | NOT_STARTED | R04 consent decision and collector choice |
| R08 | P1 | Editor browser-test failure | NOT_STARTED | Independent; can run in parallel |
| R09 | P1 | Dependency and abuse triage | NOT_STARTED | Independent. `nodemailer` and `twilio` are now unused by the site and are removal candidates |
| R10 | P1 | Measured accessibility findings | NOT_STARTED | Pairs with R06 (shared homepage files) |
| R11 | P1 | Security headers on the actual host | NOT_STARTED | Cloudflare access; CSP staging |
| R12 | P2 | Compress film posters | NOT_STARTED | Independent |
| R13 | P2 | Service and vertical discovery and proof | NOT_STARTED | After R06; approved proof (none yet) |
| R14 | P2 | Canonical host, crawl policy, AI summary | NOT_STARTED | Cloudflare and SEO owner |
| R15 | P2 | Search and campaign content | NOT_STARTED | Depends on R03–R07 |
| R16 | P2 | Scheduling, handoff, onboarding | NOT_STARTED | Depends on R02/R04/R07 |
| R17 | P2 | Field performance and runtimes | NOT_STARTED | Field data volume |
| R18 | P3 | AI assistance / personalisation | NOT_STARTED | Explicitly deferred until R03/R04/R07/R16 |

## R01: Restrict notification diagnostic

- **Problem:** `POST /api/test-notifications` was unauthenticated and called `sendNotifications`. When SMTP or Twilio is configured, that sends real email to `info@detalabsai.com` and WhatsApp messages. Anyone could exhaust quotas or harm sender reputation.
- **Status:** IMPLEMENTED.
- **Modified files:** `app/api/test-notifications/route.ts` (deleted); `lib/notifications.ts` (warning header only); `README.md`; `scripts/test-trust-and-guards.cjs` (new); `package.json` (`test:trust`).
- **Summary:** The route was **removed**, not gated. It had no safe use: it always targeted the real inbox, and nothing else uses the SMTP/Twilio utility, because the live lead path sends mail through Google Apps Script. A regression test fails if the route returns or if any `app/` file imports `@/lib/notifications`.
- **Acceptance criteria:** Unauthenticated calls cannot invoke mail or Twilio ✔ (route absent). An authorised staging check uses isolated services ✔ by design: lead diagnostics now use the staging plan in R02, never production recipients.
- **Test evidence:** Local `curl` against the dev server: `GET` and `POST /api/test-notifications` both return **404**. `npm run test:trust` R01 tests pass. The production build route list no longer contains the route.
- **Dependencies:** None.
- **Remaining risks:** Production keeps the route until the next deployment. `nodemailer` and `twilio` remain installed (R09).
- **External approvals:** Release approval only.

## R02: Prove enquiry receipt and ownership

- **Problem:** Live storage, mail and assignment were unverified. Build validation was informational and ignored `.env.local`. New leads go to Google Sheets while the admin "Contact Queries" page reads an unused Supabase table.
- **Status:** IN_PROGRESS. Code readiness is done; end-to-end delivery is **not verified**.
- **Modified files:** `lib/google-leads.ts` (shared endpoint check, `getLeadDeliveryReadiness()`; delivery behaviour unchanged); `app/api/admin/lead-health/route.ts` (new, admin-only, read-only); `scripts/validate-env.js` (rewritten: loads `.env*`, never prints values, adds strict mode and endpoint validation, removes the misleading Netlify text); `app/admin/contacts/page.tsx` (system-of-record notice); `README.md`; [R02-lead-system-of-record.md](R02-lead-system-of-record.md) (new).
- **Summary:** The system of record is documented as Google Sheets, and the Supabase discrepancy is explained, with a decision for the owner. Operators can check deployed configuration without sending a message. Release pipelines can fail on missing lead configuration (`VALIDATE_ENV_STRICT=1`). An isolated staging test plan (S1–S8) covers storage, idempotency, network and notification retry, a wrong or missing secret, and ownership.
- **Preserved:** Stable client lead IDs, the 2-attempt retry with the same ID, matching-ID storage confirmation and Apps Script deduplication are all unchanged. The 31 existing lead tests pass.
- **Acceptance criteria:** A staged lead is stored once with its ID ⏳. Delayed notifications retry ⏳. The team can find and assign it ⏳ (sheet columns pending owner decision). Missing configuration gives an honest error ✔ (503, unchanged and tested) and is now visible ✔ (`lead-health`, strict validation). Monitoring alert ⏳ (designed, not built).
- **Test evidence:** `npm run test:leads` 31/31; `npm run test:trust` R02 tests (4) pass; `validate-env` checked in normal mode, strict mode and with a bad endpoint (rejected); `GET /api/admin/lead-health` without a session returns 401.
- **Dependencies:** A Google Workspace staging sheet, script and test inbox; Cloudflare preview secrets.
- **Remaining risks:** Real delivery is unproven. The production Apps Script version was not inspected. There is no alerting yet. Leads have no owner or status fields yet.
- **External approvals:** The owner confirms the system of record and names the lead owner.

## R03: Remove public sample proof and editorial TODOs

- **Problem:** The homepage published five unverified "sample" testimonials (named people, invented percentages) and an `[TODO: Confirm industries…]` block. The case-study data held `[CLIENT PROBLEM]`-style placeholders, which production still renders.
- **Status:** IMPLEMENTED (local); production removal awaits release (R05).
- **Modified files:** `content/site.ts` (sample testimonials and placeholder case studies deleted; new `ProofApproval` record, approval-gated `Testimonial` and `CaseStudy` types, `isPublishableProof()`; industries and placeholder keys removed); `components/marketing/Testimonials.tsx` (renders only publishable proof; sample disclaimer removed); `components/marketing/shared.tsx` (`CaseStudyCard` uses the approved structure, with no placeholder label); `app/page.tsx` (industries TODO block removed); `app/globals.css` (now-unused rules removed; insights section tinted to keep section rhythm); `content/readiness.ts`; tests.
- **Summary:** Proof can now appear only with a complete client-permission record (`approvedBy`, an ISO `approvedOn` date, named or anonymised attribution) and no bracketed or TODO text. Empty lists hide their sections. Demonstration disclosures (StelVoice "Illustrative… sample data", property film notes) were left unchanged.
- **Acceptance criteria:** No sample endorsements ✔, no bracketed editorial tokens ✔ and no unsupported result claims ✔ in the homepage HTML. Demonstration disclosures remain ✔.
- **Test evidence:** Rendered homepage (local dev): sample names found before = 3 of 3 probes, **after = 0**; `[TODO…]`/`[CLIENT…]` tokens before = 2, **after = 0**; testimonial and industries sections absent. `npm run test:trust` R03 tests (5) pass. Screenshots are below.
- **Dependencies:** Approved client evidence for any future proof.
- **Remaining risks:** Production shows the old content until deployment. The homepage now has **no third-party proof at all**. This is honest but thin; see "Leadership visibility" under next packages.
- **External approvals:** Client permission for each future testimonial or case study.

## R04: Approve identity, privacy and product terms

- **Status:** BLOCKED (legal and owner review). Preparation is complete.
- **Modified files:** [R04-data-inventory-and-legal-review-pack.md](R04-data-inventory-and-legal-review-pack.md) (new). The public legal pages are **intentionally unchanged** and still labelled draft.
- **Summary:** An inventory built from the code covers seven data flows, cookies and storage, providers, and the questions the notice must answer. **New finding:** blog view and like records store the visitor's **raw IP address and user agent** with no retention limit. A hashing and retention change is recommended, pending a decision.
- **Acceptance criteria:** No TODO legal notice ✖. The notice matches the actual providers ✖ (input is ready).
- **External approvals:** Legal entity details, qualified legal review, the retention policy, and StelVoice product terms.

## Other changes in this working tree (same session, before this brief)

These were made at the owner's request before this brief and are uncommitted alongside the work above:

- **Homepage hero redesign:** navy band and a "studio console" visual. The copy is unchanged. Phase 3 (R06) will replace the copy and the three-node visual with the four-journey service chooser.
- **Latest insights** homepage section (`components/marketing/LatestInsights.tsx`, `getLatestPublicBlogs()`). The homepage is now rendered per request (`force-dynamic`), at a cost of one Supabase query per visit. Relevant to R15 and R17.
- **Blog post navigation:** a "Back to insights" link at the top, and Previous/Next cards at the end of the article; a mobile summary spacing fix.
- **Supabase migration** `supabase/migrations/20261129000000_blog_schema.sql`, applied to the production project with `supabase db push`.
- **`tsconfig.json`:** stopped type-checking other build folders' generated types (`.next-preview`, temporary folders), and excluded the git-ignored `tmp/`. Without this, **every** `next build` failed after R01, because the stale `.next-preview/types/validator.ts` referenced the deleted route.

## Test evidence (29 Nov 2026, local, Node 26.4.0)

| Check | Result |
|---|---|
| `npx tsc --noEmit --incremental false` | Pass (0 diagnostics) |
| `npm run lint` | Pass; 1 pre-existing warning (`app/admin/contacts/page.tsx:47`, hook dependency), unchanged from the audit |
| `npm run test:leads` | 31/31 pass |
| `npm run test:blog` | 22/22 pass |
| `npm run test:trust` (new) | 11/11 pass |
| `next build` (isolated output folder) | Pass; route list includes `/api/admin/lead-health` and excludes `/api/test-notifications` |
| `npm run test:blog:browser` | **Not run.** Known failure tracked as R08 |
| Lighthouse | **Not rerun.** Phase 8; no performance claim is made for these changes |
| Production | **Not checked or changed** (no deployment) |

## Before and after

| Before | After |
|---|---|
| ![Sample testimonials](screenshots/before-home-testimonials.png) | ![Lower homepage after](screenshots/after-home-lower.png) |
| ![Industries TODO](screenshots/before-home-industries.png) | *(block removed; see the right-hand image above)* |

`screenshots/before-privacy.png` and `after-privacy.png` are identical, because the legal pages are intentionally unchanged (R04).

## Customer experience improvements

- Visitors no longer see "What our clients say" followed by a disclaimer that the clients aren't verified. That contradiction undercut every other claim on the page.
- Visitors no longer see an unfinished `[TODO…]` note, which signalled an incomplete business.
- The lower homepage now runs from tools, to recent articles (real, published expertise), to the enquiry call to action.
- Operators can see where leads actually live, and can check deployed lead configuration safely.

## Release readiness checklist (for the next approved release)

- [ ] Owner reviews this tracker and the working-tree diff, then commits in reviewable packages: (1) R01, (2) R02 code and docs, (3) R03, (4) earlier UX changes, (5) `tsconfig`.
- [ ] `npm run lint && npx tsc --noEmit && npm run test:leads && npm run test:blog && npm run test:trust` all pass on the release commit.
- [ ] `npm run build:cloudflare` passes. Preview with `npm run preview:cloudflare`, then run checks P1–P4 against the preview.
- [ ] Worker secrets are present (`GOOGLE_LEADS_WEBHOOK_SECRET`, Supabase keys). `VALIDATE_ENV_STRICT=1 npm run validate-env` passes in the environment that holds them.
- [ ] R02 staging cases S1–S7 pass against the **staging** Apps Script (never production recipients).
- [ ] Record the release commit SHA. After deployment, purge the Cloudflare cache for `/` (production HTML had `s-maxage=31536000`).
- [ ] Do **not** start paid acquisition: R04, R06 and R07 remain open (audit release gates).

## Production verification instructions (after an approved deployment)

| # | Check | Command / action | Expected |
|---|---|---|---|
| P1 | Diagnostic removed | `curl -s -o /dev/null -w "%{http_code}" -X POST https://detalabsai.com/api/test-notifications` | `404` |
| P2 | No sample proof | `curl -s https://detalabsai.com/ \| grep -cE "Chamara Silva\|FlexiTech\|\[CLIENT\|\[TODO\|PLACEHOLDER CASE"` | `0` |
| P3 | Lead configuration | Sign in at `/admin`, then open `/api/admin/lead-health` | `"ready": true` |
| P4 | Lead-health protected | `curl -s -o /dev/null -w "%{http_code}" https://detalabsai.com/api/admin/lead-health` | `401` |
| P5 | Real delivery | Only after staging passes: the owner submits **one** clearly labelled internal test enquiry, confirms one sheet row and the team email, then deletes the row | One row, matching lead ID |
| P6 | Both hosts | Repeat P1/P2 on `https://www.detalabsai.com` | Same results |

Record each result with date, SHA and screenshot. Mark R01 and R03 **VERIFIED** only after P1, P2 and P6 pass in production.

## Updated readiness scorecard (original methodology)

Same method as the audit: four dimensions of 0–25 (completeness, clarity, reliability, evidence), category totals rounded to 5, overall = mean of 12. **These scores describe the local working tree. Production is unchanged until release.**

| Category | Audit | Now | Evidence for change |
|---|---:|---:|---|
| First impression and messaging | 70 | 70 | Hero copy unchanged (R06 not started) |
| Business positioning | 55 | 55 | — |
| Service communication | 75 | 75 | — |
| UI/UX design | 80 | 80 | Visual changes are not scored without accessibility re-measurement (R10) |
| Mobile experience | 75 | 75 | — |
| Conversion optimization | 55 | 55 | CTAs, context and calendar unchanged |
| Trust and credibility | 30 | **40** | Sample endorsements and the TODO block removed (test and HTML probe evidence). Still no approved client proof; legal pages still drafts |
| SEO | 75 | 75 | — |
| AEO/GEO readiness | 60 | 60 | — |
| Technical performance | 75 | **80** | The unauthenticated outbound route is removed, with a regression test. Advisories (R09), the E2E failure (R08) and headers (R11) remain |
| Marketing readiness | 25 | 25 | No collector or attribution (R07) |
| Customer engagement automation | 40 | 40 | Readiness visibility added; delivery and ownership still unverified |
| **Overall** | **60** | **60** | 730 / 12 = 60.8, rounded to the nearest 5 = 60 |

The overall score does not move yet. The largest remaining gaps (messaging, conversion, measurement, legal) are the next packages.

## Next work packages (parallelisable, with file ownership to avoid conflicts)

| Package | Scope | Owns these files | Must not touch | Prerequisite |
|---|---|---|---|---|
| A: Hero and journeys (R06, R10 part, R13 part) | Outcome headline; four journeys mapped to verified services; "Discuss your project"; `?service=` context carried to the form; keyboard, reduced-motion and contrast checks | `app/page.tsx`, `content/site.ts` (`home`), `components/marketing/ContactForm.tsx`, hero CSS block | Lead API, analytics | Copy approval (the brief supplies proposed copy) |
| B: Analytics contract (R07) | Typed events, UTM capture, dedupe, receipt-only `enquiry_submitted`; no collector until approved | `lib/analytics/*` (new), the event calls in the forms (coordinate with A) | Content files | R04 consent decision |
| C: Editor E2E (R08) | Fix the `<strong>`/image serialisation or the assertion | `components/blog/BlogEditor.tsx`, `scripts/test-blog-browser.cjs` | Marketing files | None |
| D: Posters (R12) | WebP/AVIF posters with no layout shift | `public/property-films/posters/`, `components/marketing/PropertyFilms.tsx` | — | None |
| E: Security headers (R11) | Header set for Cloudflare, staged CSP | `next.config.mjs` | — | Cloudflare preview |
| F: Blog privacy (R04 finding D5) | Hash IP, drop user agent, retention job | `lib/blog-interactions.ts`, a new migration | — | Owner retention decision |

**Leadership visibility (Phase 2 item, not yet done):** `content/leadership.ts` holds named leaders that the audit treated as company claims. Surfacing them on the homepage is part of Package A's section-order work (Phase 4), so the two don't edit `app/page.tsx` concurrently.

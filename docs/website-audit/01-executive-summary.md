# DetaLabs AI: website growth and acquisition audit

Audit date: 29 November 2026, Asia/Colombo. Scope: the current working tree, including pre-existing uncommitted changes, and read-only production observations. No deployment or application fixes were authorized or performed.

## Business verdict

A visitor can understand the four disciplines, inspect property-production examples, see StelVoice's intended workflow, and contact identifiable people in Colombo. The design provides a credible starting point. The largest obstacle to choosing DetaLabs AI is evidence: the homepage explicitly displays unverified sample customer feedback, industries remain a TODO, and the privacy and terms pages say they are drafts. A polished interface cannot resolve these contradictions.

The strongest acquisition opportunity is a focused real-estate journey connecting property films with StelVoice. This is supported by existing content and assets, but it is a positioning hypothesis, not evidence that this segment is the most profitable. Validate it against actual qualified enquiries before narrowing the whole company around it.

## What works

- Four dedicated service pages explain problems, capabilities, approach and FAQs. The business is more understandable than a generic list of AI technologies.
- StelVoice has a defined real-estate audience, screenshot disclosures, assisted trial wording and separate demo/trial/pricing intent.
- Property films provide tangible examples; generated visualisations are identified as such.
- Named leadership, profile links, email, phone and Colombo location give buyers people and contact routes to evaluate. Qualifications are company claims, not independently authenticated in this audit.
- Lead delivery uses server validation, stable retry IDs and matching storage acknowledgement. All 31 mocked lead tests and 21 blog/auth tests pass.
- The production build and type check pass. One local production-build Lighthouse mobile run scores performance 100, accessibility 96, best practices 100 and SEO 100. These are narrow automated checks, not business effectiveness or field performance scores.

## What is wrong or missing

The production homepage still publishes bracketed case-study placeholders. The homepage's sample testimonials undermine its own claim to client credibility; its industry TODO communicates unfinished preparation. No approved client outcomes were verified. Existing property films demonstrate output, not sales impact or client relationships. Draft legal notices do not explain the actual data lifecycle. Service CTAs discard the selected service, and “Book a consultation” opens an enquiry form rather than a booking calendar. There is no connected analytics collector or attribution-to-sale workflow in the inspected implementation. New enquiries go to Google Sheets; the admin contacts area reads a different Supabase store.

Production parity is demonstrably incomplete: the live homepage still shows bracketed case-study placeholders, and `/real-estate` returns 404. Real email delivery, trial provisioning, CRM usage, rankings and revenue remain distinct verification tasks; see the evidence and limitations in reports 02 and 06. Never interpret a successful build as proof that live leads arrive.

## Five most important improvements

1. Remove sample feedback and public editorial TODOs from publication; replace them only with approved evidence. Retain honest demonstration labels.
2. Verify the real lead operational chain in a controlled staging environment, establish an accountable inbox owner, and unify the lead queue or clearly identify Sheets as the system of record.
3. Complete the actual privacy/data handling and contracting information before asking prospects to entrust recordings or sensitive business material.
4. Make CTAs describe the real action: “Discuss your project” for general enquiries and “Request a StelVoice demo” for assisted product access. Preserve service and campaign context.
5. Connect consent-aware funnel measurement to qualified-lead and won-deal records, then test focused real-estate and service campaigns.

Also urgently restrict the unauthenticated notification diagnostic route identified in report 06. It can invoke outbound messaging if credentials are configured; it was not invoked.

## Implement first

P0 is operational protection: disable/restrict the diagnostic messaging route and validate controlled lead delivery/configuration monitoring. In the same release, remove publicly unverified testimonials and TODOs. Then complete the data notice and instrument the funnel before increasing paid acquisition. The detailed dependency-ordered backlog is in [09-prioritized-growth-roadmap.md](09-prioritized-growth-roadmap.md).

## Scorecard

These are expert readiness judgements for the inspected local implementation, not measured conversion rates. Each category rates four equally weighted dimensions: completeness, customer clarity, operational reliability and supporting evidence (each 0–25). A category total is rounded to the nearest five. A missing capability loses completeness points; inaccessible production evidence is identified as unverified rather than assumed absent. Overall is the rounded equal-weight mean of the twelve category scores. Confidence concerns evidence coverage, not score precision.

| Category | /100 | Confidence and reason |
|---|---:|---|
| First impression and messaging | 70 | High: visible offer and next action; audience too broad |
| Business positioning | 55 | Medium: connected disciplines; differentiation and segment economics unproven |
| Service communication | 75 | High: four full pages; jargon and weak output evidence |
| UI/UX design | 80 | High: coherent hierarchy; long scroll and measured accessibility issues |
| Mobile experience | 75 | Medium: responsive layouts; limited device and assistive-technology coverage |
| Conversion optimization | 55 | Medium: validated forms; no actual calendar or attribution and live delivery unverified |
| Trust and credibility | 30 | High: sample endorsements and draft legal content visible |
| SEO | 75 | Medium: metadata/schema/routes present; production indexing unverified |
| AEO/GEO readiness | 60 | Medium: entity information and FAQs; thin substantiated expertise |
| Technical performance | 75 | Medium: strong local lab run; advisories, diagnostic route and E2E failure |
| Marketing readiness | 25 | High for code: collector and revenue attribution absent; account-side tools unverified |
| Customer engagement automation | 40 | Medium: acknowledgement/retries implemented; sales handoff and provisioning unverified |
| Overall business effectiveness | 60 | Equal-weight readiness mean; production revenue effectiveness unverified |

Calculation: 715 / 12 = 59.58; rounded to nearest five = **60/100**. Production conversion, revenue, search visibility and field Core Web Vitals are **unverified** and are not scored as measured outcomes.

## Read the audit

[Current implementation](02-current-website-audit.md) · [Customer journey](03-conversion-and-customer-journey.md) · [UX](04-ui-ux-audit.md) · [Search](05-seo-aeo-geo-audit.md) · [Technical evidence](06-technical-performance-audit.md) · [Marketing and automation](07-marketing-and-automation-strategy.md) · [Competitors](08-competitor-analysis.md) · [Roadmap](09-prioritized-growth-roadmap.md) · [Proposed architecture](10-proposed-website-architecture.md).

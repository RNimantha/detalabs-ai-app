# Marketing, measurement and useful automation

## Current readiness

No GA4/Google Ads/Meta/LinkedIn collector, consent manager, UTM persistence, experimentation framework or session-replay integration was found in active application code. `lib/product-analytics.ts` dispatches local custom events for successful demo/trial/pricing requests and sign-in clicks; there is no configured collector/listener. This is a useful hook, not end-to-end analytics. Search Console can use DNS verification, so its absence from code does not establish an unverified account. Account-side campaigns, tag injection and CRM usage were unavailable.

Google Sheets capture, team email, visitor acknowledgement and notification retry already exist. Generic SMTP/Twilio utilities do not establish a working sales automation program. The property page labels WhatsApp and voice automation in development. Use those statements accurately.

## Measurement contract

| Event | Exact trigger | Non-sensitive properties | Business use |
|---|---|---|---|
| `service_view` | Service page visible once per navigation | service slug, route | Discovery quality |
| `cta_click` | User activates relevant CTA | page, CTA, service/intent | Offer relevance |
| `inquiry_start` | First meaningful form interaction | form kind, origin | Start rate |
| `inquiry_attempt` | Valid client submission attempted | form kind, intent | Delivery denominator |
| `inquiry_error` | Validation/transport/config/storage failure | normalized code, field key, no entered value | Friction/reliability |
| `inquiry_stored` | Server confirms durable receipt | opaque lead ID, service, source | Real conversion |
| Existing StelVoice request events | Confirmed API success | request intent | Retain compatibility; prevent double counting |
| `lead_qualified` / `proposal_sent` / `deal_won` | Sales owner changes authoritative record | opaque lead ID, status, approved value/currency | Sales quality and revenue |

No names, email, free-text requirements, call recordings, transcripts or full URLs containing sensitive query strings go to analytics. Use allowlisted campaign/source keys, normalize and bound values, and avoid persistent identifiers until the applicable consent/privacy decision permits them. A denied-consent visitor must still be able to enquire. Protect internal sales data separately from marketing telemetry. Define both first-touch and latest eligible touch, their retention window and deduplication rules.

## KPIs and denominator definitions

| KPI | Definition | Owner/source |
|---|---|---|
| Visitor-to-lead rate | Unique confirmed leads / eligible measured visitors in same period | Marketing + receipt store; disclose consent-related coverage |
| Qualified lead rate | Qualified unique leads / unique confirmed leads | Sales queue |
| CTA CTR | Unique relevant CTA clicks / eligible page viewers | Analytics |
| Form completion | Confirmed submissions / unique form starts | Receipt + analytics |
| Lead-to-customer | Won leads / leads in a sufficiently mature cohort | Sales owner |
| CPA | Attributed acquisition spend / new customers, fixed attribution rule | Ads + sales |
| Website revenue | Won/recognized revenue attributed to website under explicit rule | Sales/finance |
| Response time | First human response minus receipt time | Sales record, median and tail |
| Delivery health | Stored leads lacking timely mail/assignment; unconfirmed attempts | Integration monitor |

No actual baseline, lead volume, CAC or revenue was available. Establish tracking QA and a baseline period before setting numerical business targets. Use cohort reporting because deals can close weeks after the visit.

## Automation opportunities

Complexity is relative to this repository: S ≈ 1–2 engineer days, M ≈ 3–7, L ≈ 2+ weeks; these are planning estimates excluding procurement/legal/content delays. Value is a hypothesis to validate.

| Opportunity | Customer problem / expected value | Complexity and integrations | Privacy/security / AI needed? |
|---|---|---|---|
| Existing acknowledgement and retry monitoring | “Was my enquiry received?”; reduce uncertainty and unnoticed delivery gaps | S–M; current Apps Script/Sheets and internal alerting | Limit sheet sharing, retention and recipient access; **no AI** |
| Service discovery chooser | “Which service fits?”; route broad traffic to relevant offer | S–M; local rules and service taxonomy | Anonymous answers, no sensitive inputs; **no AI** |
| Qualification and ownership | Requests wait in inboxes; establish accountable next step | M; Sheets operational columns or approved CRM | Role access, minimal data, audit log; **no AI** |
| Consultation scheduling | Back-and-forth to find a time; faster agreed meeting | M; approved calendar provider, timezone and availability rules | Minimal attendee data, consent/provider disclosure, abuse controls; **no AI** |
| WhatsApp click-to-chat | Mobile visitor wants familiar channel | S; verified business number and staffed process | Disclose third party, avoid sensitive prefill; **no AI** |
| WhatsApp automation | Repetitive enquiries and unattended routing | L; Business Platform/provider, approved templates, webhook security and handoff | Opt-in for follow-ups, retention, scoped access; rules first, AI only for varied questions |
| Follow-up reminders | Lost prospects after initial contact | M; queue/CRM and email provider | Distinguish service responses from marketing subscription, opt-out where required; **no AI** |
| Requirement collection | Qualified customer lacks a structured brief | M; gated form, CRM/storage | No public recordings; controlled access, deletion and upload controls; **no AI** |
| Project cost estimator | Prospect cannot assess fit | M–L; owner-approved pricing assumptions | Explicit nonbinding estimate, no invented fees or hidden profiling; **no AI** |
| Onboarding automation | Accepted scope gets fragmented across email | M–L; proposal/project tools and secure document channel | Authorized access, retention, signed scope and owner handoff; **no AI** |
| FAQ/support assistant | Repetitive out-of-hours questions | L; approved content index, logging, evaluation and human escalation | Never invent prices/results or accept sensitive call data; minimize logs; **AI optional** |
| Personalized suggestions | Diverse buyer cannot prioritize relevant service | M rules, L AI; consent-aware state | Explain suggestions, no opaque sensitive profiling; rules first |
| Consent-based remarketing | Interested buyer leaves before decision | M; consent layer + selected ad platform | Opt-in where applicable, revocation, retention, no sensitive audience data; **no AI** |

Start with receipt visibility, qualification and scheduling. An AI assistant should come after approved content/data terms and evidence of repetitive questions. It cannot repair missing proof or undefined product limits. Compare assisted qualified enquiries and support workload before/after, not chat message count.

## Acquisition plan

Phase A: complete proof, notice, lead ownership and measurement. Phase B: run small, separately attributed campaigns to `/real-estate`, StelVoice and one service page with a concrete problem. Choose channels after confirming buyer location/budget and qualified-lead baseline; do not spread budget across every social network by default. Phase C: publish useful source-to-output film explanations and technical decision articles tied to actual capability. Phase D: test hero/CTA/brief length sequentially; low traffic may not support statistically useful A/B tests.

Promote the connected-team proposition through a documented deliverable journey, not vendor logos presented as partnerships. Ask satisfied real customers for permission-based feedback after delivery. Maintain a content/evidence owner and review cadence. No marketing messages or plugin communications were sent during this audit.

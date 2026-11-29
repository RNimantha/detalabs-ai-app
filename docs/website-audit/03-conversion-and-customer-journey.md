# Conversion and customer journey

## Current funnel

Traffic → homepage/service/product/real-estate page → explanation and demonstration → enquiry form → `/api/contact` → authenticated Apps Script → Website Leads sheet → team email + visitor acknowledgement → manual follow-up. Code supports the journey through storage/notifications; actual response speed and customer closing are unverified.

| Stage | What helps | Abandonment risk | Recommended action |
|---|---|---|---|
| Arrival | Clear disciplines, location, visible gold CTA | Broad audience and generic “grow” promise | Match landing page to buyer task and acquisition query |
| Discovery | Four service pages with problem lists | Property vertical mainly found through body/footer; product competes with services | Add solution path and service overview in navigation |
| Evaluation | Film examples, product screenshots, leadership | Sample feedback, no verified client outcome | Approved proof beside relevant offer; remove sample endorsements |
| Decision | Process/FAQs, assisted product expectations | Unknown response time, project fit, product handling limits | Explain first conversation and approved response window |
| Lead | Validated fields, pending state, error fallback | Required budget/service must be reselected, lost page context | Preserve service and intent; keep “Not decided” |
| Follow-up | Storage-confirmed success, acknowledgement retries | Admin contacts uses another database; no visible owner/SLA | One operational queue with owner and next action |
| Customer | Off-site/manual conversation | Proposal, acceptance and onboarding not represented | Controlled proposal and onboarding workflow after qualification |

## Primary goal by page

| Page | Primary goal | Secondary goal / copy |
|---|---|---|
| `/` | Service/project enquiry | Explore services; separate StelVoice link |
| `/services` | Choose appropriate service | “Not sure? Describe your challenge” |
| AI Engineering | Enquiry with AI Engineering retained | Review evaluation approach / approved demonstration |
| Data Science | Enquiry with Data Science retained | Discuss available data; no sensitive upload |
| AI Marketing | Campaign/film scoping enquiry | View property examples |
| Web Development | Website or product scoping enquiry | Read launch/support approach |
| `/real-estate` | Property production enquiry | Watch examples; explore StelVoice independently |
| `/work` | Enquiry about a relevant demonstrated deliverable | Go to corresponding service |
| `/products/stelvoice` | Request demonstration | Assisted trial or tailored pricing request |
| `/about` | Build confidence, then enquire | Inspect profiles and product |
| `/blog/[slug]` | Read useful answer and continue to related service | Contextual consultation; avoid intrusive popup |
| `/contact` | Confirmed stored enquiry | Direct email or phone fallback |
| Legal pages | Explain data/terms sufficiently to decide | Return to enquiry |

## Verified form behavior and safe checks

`ContactForm.tsx` and `ProductInquiryForm.tsx` share server delivery but use separate schemas. Consultation requires name, email, budget and service; company/message are optional. “Not decided” prevents mandatory price disclosure. Product requests require name, email and company; role/team-size/volume/message are optional. Product uses demo, trial and pricing radio intent.

The contact browser check submits empty fields, verifies first-error focus, fills reserved `example.com` data, simulates HTTP 502 and HTTP 201 by intercepting the browser request, and checks retained values and confirmation/reset. These checks validate UI behavior only. The lead tests additionally exercise storage acknowledgement, matching IDs, retries, deduplication, shared-secret restrictions and notification handling without external mail. No production valid-data POST was made. Results are retained in `evidence/browser-observations.json` and `evidence/leads.log`.

Storage success does not guarantee instant email: Apps Script retries notification status every ten minutes, subject to quotas, and mail plus sheet status cannot commit atomically. There is no measured delivery reliability percentage. Define monitoring around saved leads with missing notification status rather than conflating mail with receipt.

## Friction and concrete changes

**CTA expectation:** “Book a consultation” and “Book a Demo” imply scheduling. General enquiries should say “Discuss your project”; product should say “Request a demo” until a real calendar is integrated. After a saved enquiry, explain the next step and publish a response window only once the team commits to staffing it.

**Lost context:** service and property links all go to `/contact`. Add allowlisted service/intent URL context, preselect it, let visitors change it, and persist origin with the lead. Never trust the client value without server validation.

**Budget framing:** USD bands may be appropriate for international custom projects, but local property-film buyers may infer a $5,000 starting price from the first tier. That is a hypothesis to test, not the company's actual minimum. Explain that ranges are planning information; adapt film qualification to deliverables and starting assets without inventing pricing.

**Product intent:** make demo/trial/pricing links retain their intent, show assisted provisioning clearly, and confirm whether workspace duration, usage allowances and data terms are ready before access is granted. Requesting a trial is not instant signup or a paid subscription.

**Progressive qualification:** ask only required routing fields at first. Collect data samples, recordings, implementation constraints and detailed requirements after the team confirms fit through an access-controlled channel. Do not add public recording uploads to this marketing form.

## Sales handoff acceptance criteria

One stable lead ID links stored receipt, acknowledgement status, owner, service/intent, source, consent metadata where applicable, next action, qualification outcome, proposal and won/lost status. Each new lead enters exactly one queue. A team member can find and assign it without checking unrelated Supabase contacts. Failures preserve entered fields; storage-unconfirmed outcomes never show success. SLA breaches and pending notifications trigger internal alerts. Test success, timeout, duplicate, validation failure and mail-delay cases in isolated staging.

Measure form start→attempt→stored success, then qualified→proposal→won using unique lead records. Compare paths by device, service and campaign only after basic attribution and consent are reliable. Do not promise a conversion lift without a baseline.

## Completed product follow-up

All three product intents (demo, trial, pricing) were submitted against intercepted local HTTP 201 responses using reserved test email data. Each displayed confirmation and emitted its matching `stelvoice_*_request` event; no uncaught runtime exception was recorded. This verifies UI intent/event wiring, not real storage, email or provisioning. See [follow-up evidence](evidence/followup-browser-observations.json). Production contact/product/privacy/work/about/blog pages were also read-only rendered on mobile. Production blog was empty and work contained placeholders; local blog contained a readable StelVoice article.

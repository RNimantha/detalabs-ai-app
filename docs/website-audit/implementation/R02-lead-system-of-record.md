# R02: Lead system of record and staging verification plan

Status: **IN_PROGRESS**. The code-side readiness checks are implemented. Controlled end-to-end delivery has **not** been verified: no real or staging lead was sent while preparing this document.

## System of record

**Google Sheets is the lead system of record.** This is how the code works today. The business owner should confirm it as the operating decision.

| Path | What happens | Source |
|---|---|---|
| Visitor submits the contact or StelVoice form | The browser posts to `/api/contact` with a stable client lead ID, which it reuses for retries of unchanged data | `components/marketing/ContactForm.tsx`, `ProductInquiryForm.tsx` |
| Server validation | The server checks the Zod schema and size limit, then reuses the client ID or creates a UUID | `app/api/contact/route.ts` |
| Delivery | The server POSTs to the Apps Script `/exec` URL with the shared secret. It makes 2 attempts, each with a 15 s timeout, and reuses the same lead ID | `lib/google-leads.ts` |
| Storage | Apps Script checks the secret, deduplicates by lead ID, and appends a row to the **Website Leads** tab | `integrations/google-apps-script/Code.gs` |
| Notification | Apps Script emails the team (`nimantha@`, `info@`) and sends the visitor an acknowledgement. Each email is tracked separately, and pending emails are retried every 10 minutes | `Code.gs` (`LEADS_CONFIG.recipients`) |
| Success shown to the visitor | Only after `ok:true, stored:true` is returned with the **same** lead ID | `lib/google-leads.ts` |

### The discrepancy: Supabase admin "Contact Queries"

`/admin/contacts` reads `blog_contact_submissions` in Supabase. **Nothing in the website writes to that table any more.** `createContactSubmission()` in `lib/contact-db.ts` has no callers. The admin page therefore shows only older submissions, and a successful new lead will never appear there.

What changed now: the admin page shows a notice saying new enquiries live in the Website Leads sheet (`app/admin/contacts/page.tsx`).

Decision needed from the business owner, one of:

1. **Keep Sheets as the queue (recommended for now).** Add operational columns to the sheet (Owner, Status using the R16 lifecycle `NEW → CONTACTED → QUALIFIED → MEETING → PROPOSAL → WON/LOST`, Next action date). Retire the Supabase admin contacts page once older records are exported.
2. **Move to a CRM.** Apps Script forwards each stored lead to the CRM. Sheets remains the receipt log. This needs CRM selection and approval.

Do not write leads to both Supabase and Sheets without a reconciliation rule. Two partial queues are how leads get lost.

## Configuration validation and failure visibility (implemented)

| Control | Behaviour | Evidence |
|---|---|---|
| `npm run validate-env` | Loads `.env*` the same way Next.js does. It reports lead and Supabase variables as set or missing, never the values, and rejects a non-Apps-Script endpoint | Manual run, 29 Nov 2026: all set locally; a bad URL was rejected |
| `VALIDATE_ENV_STRICT=1` | Exits with status 1 when lead delivery is not configured. Use it in a release pipeline that holds the real runtime values | Manual run: the bad URL exited non-zero |
| `GET /api/admin/lead-health` | Admin session only (401 otherwise). Returns `{secretConfigured, endpointValid, endpointSource, ready}` and never contacts Google | `scripts/test-trust-and-guards.cjs`; local `curl` returned 401 without a session |
| Contact API status codes | Unchanged: `201` stored, `400` invalid, `413` oversized, `503` not configured, `502` delivery unconfirmed. The server logs only the operational code | `npm run test:leads`: 31/31 pass |

`ready: true` proves only that the deployed runtime holds a well-formed secret and endpoint. It does **not** prove that Google accepts the secret or that mail is delivered. Only a controlled staging lead proves that.

## Isolated staging test plan (to run; not yet executed)

**Do not use the production Apps Script deployment or recipients for these tests.** In the production `Code.gs`, `LEADS_CONFIG.spreadsheetId` and `recipients` are hard-coded. A staging copy must change them **before** running `setup()`.

### Prepare the isolated environment

1. Create a new Google Sheet named, for example, *DetaLabs Leads – STAGING*.
2. Create a standalone Apps Script project and paste in `integrations/google-apps-script/Code.gs`. In the copy only, set `spreadsheetId` to the staging sheet and `recipients` to a test inbox you control. Set `replyTo` to the test inbox as well.
3. Run `setup()`. Copy the generated `LEADS_WEBHOOK_SECRET` from Script properties.
4. Deploy it as a web app (Execute as: Me; Access: Anyone) and copy the `/exec` URL.
5. Run the site with staging values only, using either `next start` locally or a Cloudflare preview environment with Worker secrets:
   `GOOGLE_LEADS_WEBHOOK_URL=<staging exec>` and `GOOGLE_LEADS_WEBHOOK_SECRET=<staging secret>`.
   Confirm with `/api/admin/lead-health` that `ready` is `true` and `endpointSource` is `"environment"`.

### Test cases and expected evidence

| # | Case | Steps | Pass criteria |
|---|---|---|---|
| S1 | Consultation stored | Submit the contact form with test data | HTTP 201; exactly **one** sheet row with the same Lead ID; team and visitor emails arrive at the **test** inbox; sheet status columns show Sent |
| S2 | StelVoice request stored | Submit a demo request | As S1; Form and Request type columns are correct |
| S3 | Idempotent retry | Replay S1's exact JSON body, including `leadId`, with `curl` | HTTP 201; still **one** row (the duplicate is recognised) |
| S4 | Network retry | Throttle or briefly block the network during submission, then resubmit unchanged | The same Lead ID is reused; one row |
| S5 | Notification retry | Use a recipient that fails temporarily, or exhaust the quota in the test project | The row is stored and the visitor sees success; Email status is pending; the 10-minute trigger later sends it and updates the status |
| S6 | Wrong secret | Set a wrong secret in staging | HTTP 502 with an honest error (Apps Script returns `UNAUTHORIZED`, which the server reports as `REMOTE_UNAUTHORIZED`); **no** row; the server log shows the `REMOTE_UNAUTHORIZED` code only |
| S7 | Missing secret | Unset the secret | HTTP 503; `lead-health` shows `secretConfigured:false`; strict `validate-env` fails |
| S8 | Ownership | Assign S1 to an owner in the sheet (once the operational columns exist) | The team can find and assign it within the agreed response time |

Record for each case: date, staging commit SHA, HTTP status, Lead ID and a screenshot of the sheet row. Redact the secret and URL.

### Monitoring to set up after staging passes

- A daily Apps Script trigger that emails the owner when any row has Email status not `Sent` after 30 minutes, or when an unassigned lead is older than one working day.
- Cloudflare Worker log alerts on `Lead webhook failed:` codes (`NOT_CONFIGURED`, `DELIVERY_UNCONFIRMED`, `REMOTE_*`).
- A weekly reconciliation: count of 201 responses (from analytics `enquiry_submitted`, R07) against new sheet rows.

## External dependencies and blockers

- Business owner: confirm Sheets as the system of record and name the lead owner.
- Google Workspace access to create the staging sheet, script and test inbox.
- Cloudflare access to set Worker secrets for a preview or staging environment.

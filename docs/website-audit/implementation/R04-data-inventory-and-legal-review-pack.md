# R04: Data inventory and legal review pack

Status: **BLOCKED** on business owner and qualified legal review.

This pack records what the website **actually does with personal data**, as found in the source code on 29 Nov 2026. It is an input for writing the privacy notice and terms. It is **not** a privacy policy, it is not legal advice, and nothing here has been published. The public `/privacy` and `/terms` pages are unchanged: they still say they are drafts, and they must stay that way until a reviewer approves the final wording.

## 1. Personal data the website collects

| # | Feature | Data | Where it is stored | Who receives it | Retention in code | Source |
|---|---|---|---|---|---|---|
| D1 | Consultation enquiry (`/contact`, service pages) | Name, email, optional company, service, budget band, optional message (up to 5,000 characters), lead ID, received time | Google Sheet "Website Leads" (Google Workspace account that runs the Apps Script) | Team email to `nimantha@detalabsai.com` and `info@detalabsai.com`; acknowledgement email to the visitor | **None defined.** Rows stay until someone deletes them | `lib/contact-validation.ts`, `lib/google-leads.ts`, `integrations/google-apps-script/Code.gs` |
| D2 | StelVoice demo, trial or pricing request | As D1, plus required company, optional role, sales team size, monthly recording minutes, request type | Same sheet | Same recipients | **None defined** | same |
| D3 | Lead email status | Send status, timestamps and error text for team and visitor emails | Same sheet | Team | **None defined** | `Code.gs` |
| D4 | Blog comment | Name, email, comment text; held for moderation (`is_approved:false`) | Supabase `blog_comments` (project region: AWS `ap-south-1`, Mumbai, based on the connection pooler that answered) | Admins. Public pages show the name and comment only; **email is never shown publicly** | **None defined** | `lib/blog-comment-validation.ts`, `app/api/blog/[slug]/comments/route.ts`, `lib/blog-interactions.ts` (`publicCommentFields`) |
| D5 | Blog view and like counting | **Raw visitor IP address** (from `cf-connecting-ip` / `x-forwarded-for`), or a random ID in a `blog_visitor` cookie when no IP header is present; browser user agent (up to 500 characters); article ID; date | Supabase `blog_views`, `blog_likes` (`user_ip`, `user_agent` columns) | Admins (service role) | **None defined** | `lib/blog-interactions.ts`, `app/api/blog/[slug]/view/route.ts`, `interactions/route.ts` |
| D6 | Admin sign-in | Admin email, bcrypt password hash, session token | Supabase `blog_admin_users`, `blog_admin_sessions` | Admins | Sessions expire after 7 days; expired rows are deleted during later admin session checks | `lib/admin-auth.ts` |
| D7 | Older contact submissions | Name, email, subject, message, status | Supabase `blog_contact_submissions`. **No longer written**; see R02 | Admins | **None defined** | `lib/contact-db.ts` |

**Finding for review (D5):** view and like records store the raw IP address and user agent indefinitely. That is personal data in many jurisdictions. It is more than counting needs. Recommended engineering change, after the owner decides: store a salted daily hash of IP and article instead of the IP, drop the user agent, and delete rows older than the counting window. This has **not** been implemented, because it changes stored data and needs a retention decision.

## 2. Cookies and browser storage

| Name | Type | Purpose | Duration | Set when |
|---|---|---|---|---|
| `blog_visitor` | First-party, HttpOnly, SameSite=Lax | Counts one view or like per visitor when no proxy IP header exists | 365 days | Viewing or liking an article without an IP header (rare behind Cloudflare) |
| `admin_session` | First-party, HttpOnly, SameSite=Lax, Secure in production | Admin authentication | 7 days | Admin sign-in |
| `localStorage` draft key | Browser storage, admin only | Unsaved blog draft in the editor | Until saved or cleared | Admin editor use |

There are **no analytics, advertising or third-party tracking cookies** in the current code. Fonts load through `next/font` and are served from the site's own domain at runtime. If R07 analytics is approved, this table and the consent decision must be updated **before** deployment.

## 3. Service providers (sub-processors to confirm)

| Provider | Role | Evidence in repository | To confirm |
|---|---|---|---|
| Cloudflare (Workers) | Hosting and CDN; processes IP addresses for every request | `wrangler.jsonc`, `open-next.config.ts` | Account owner, data-processing terms, log retention |
| Google Workspace (Sheets, Apps Script, Gmail/MailApp) | Lead storage and email | `Code.gs` | Workspace edition, data region, who can open the sheet |
| Supabase | Blog, comments, view and like counts, admin auth, image storage | `supabase/`, `lib/blog-db.ts` | Organisation and plan, region (pooler indicates `ap-south-1`), backups and retention |
| Twilio and SMTP | **Not used** by the website (`lib/notifications.ts` is unused since R01) | `lib/notifications.ts` | Remove them from any notice unless they are re-introduced |

## 4. Questions the privacy notice must answer (owner and legal)

1. The legal entity name, registered address and contact for privacy requests.
2. Which laws apply, given the Colombo base and a worldwide audience (for example Sri Lanka's Personal Data Protection Act No. 9 of 2022, and GDPR or UK GDPR for visitors in those regions). Legal review decides this; it is not assumed here.
3. The lawful basis or purpose for D1–D7.
4. Retention periods for each of D1–D7, and who carries out deletion (sheet rows, Supabase rows, mailboxes).
5. How access, correction and deletion requests are received and fulfilled, including in Google Sheets and Gmail.
6. International transfers: Cloudflare (global), Google, Supabase (Mumbai region).
7. Whether StelVoice trial data (call recordings and transcripts) is ever received through the website. The current forms do **not** accept uploads; R16 requirement collection must not either, until terms exist.

## 5. Terms of use: decisions required

Contracting entity; effective date; governing law and disputes; the statement that project work is governed by a separate signed agreement (the existing draft wording); acceptable use of the site and comments; intellectual property in site content; links to third-party sites; liability limits; and StelVoice-specific product terms (trial allowance, usage limits, data handling). The last of these is a **prerequisite before accepting trials**, as `content/readiness.ts` already records.

## 6. Publication rule

When reviewed wording is approved, replace the `legal.privacy` and `legal.terms` sections in `content/pages.ts` and remove their "Draft" labels **in the same change**. Record who approved it and when in the commit message. `scripts/test-trust-and-guards.cjs` currently allows TODO tokens only inside `legal`. Once the legal text is final, tighten that test so no TODO is allowed anywhere.

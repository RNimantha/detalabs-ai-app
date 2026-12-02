/** Editorial and deployment items to resolve before treating this site as publication-ready. */
export const readiness = {
  placeholders: [
    "Testimonials: none published. The five unverified sample entries were removed (audit R03). Add genuine feedback to content/site.ts only with a complete approval record (approvedBy, approvedOn, attribution).",
    "Industries: the unfinished homepage industries block was removed. Re-introduce it only with confirmed industries served.",
    "Case studies: none published; the bracketed placeholder slots were removed. Add approved client stories to caseStudies in content/site.ts with a client-permission record.",
    "StelVoice: production sign-in URL, trial allowance/duration, plan limits, upload size/duration limits, and approved data-handling terms remain to be confirmed. Public pricing is quotation-based.",
    "Privacy: supplied policy is transcribed from docs/website-audit/DetaLabs AI Privacy Policy and Terms and Conditions.docx. Confirm its bracketed effective date, retention periods, service providers, analytics cookies, and data protection contact. The source requests legal review before publication.",
    "Terms: supplied terms are transcribed from the same document. Confirm bracketed effective date, proposal and retainer periods, payment terms, approval window, portfolio period, confidentiality period, liability cap, termination period, and dispute provisions. The source requests legal review before publication.",
  ],
  configuration: [
    "Confirm the canonical domain. NEXT_PUBLIC_SITE_URL currently defaults to https://detalabsai.com; metadata, sitemap, and robots use it.",
    "Configure NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY for blog/admin functionality. Lead forms now use Google Sheets independently.",
    "Configure GOOGLE_LEADS_WEBHOOK_SECRET to match LEADS_WEBHOOK_SECRET in Apps Script. The deployed /exec URL is configured in lib/google-leads.ts; GOOGLE_LEADS_WEBHOOK_URL can override it. Google sends both lead notifications; SMTP is not required for these forms.",
    "Set NEXT_PUBLIC_STELVOICE_SIGN_IN_URL to the verified HTTPS application sign-in URL to display Sign In. No destination is guessed.",
    "Consultation and StelVoice inquiries are saved to the Website Leads sheet and emailed to nimantha@detalabsai.com and info@detalabsai.com. Trial provisioning remains administrator-managed.",
    "Connect the stelvoice:analytics browser event hook in lib/product-analytics.ts to an approved analytics collector. It emits request-success and sign-in events without form data; no external collector is configured.",
    "Public previews are cropped/redacted from supplied screenshots and the proposal’s illustrative screens; sample labels are retained. Raw originals in app/Doc are not served as public assets.",
    "Testimonials and case studies render only when isPublishableProof() passes; empty lists hide their sections automatically.",
    "Social links are omitted because no verified URLs were supplied.",
  ],
} as const;

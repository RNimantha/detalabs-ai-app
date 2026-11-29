# UI/UX and mobile experience

## Evidence

Chrome screenshots use desktop 1440×1000, tablet 768×1024 and mobile 390×844. Full-page images show page length, not a single screen. Screenshots disable animation for capture; observed motion behavior is assessed separately from source. Chrome emulation is not testing on physical iOS/Android devices.

- [Desktop homepage](evidence/local-home-desktop.png)
- [Tablet homepage](evidence/local-home-tablet.png)
- [Mobile homepage](evidence/local-home-mobile.png)
- [Mobile contact](evidence/local-contact-mobile.png)
- [Mobile StelVoice](evidence/local-products-stelvoice-mobile.png)
- [Mobile real estate](evidence/local-real-estate-mobile.png)
- [Mobile about](evidence/local-about-mobile.png)
- [Mobile privacy](evidence/local-privacy-mobile.png)
- [Production desktop homepage](evidence/production-home-desktop.png)
- [Production tablet homepage](evidence/production-home-tablet.png)
- [Production mobile homepage](evidence/production-home-mobile.png)

## Visual findings

The white/navy/gold palette, large type, restrained border treatment and consistent section spacing support a professional studio identity. The primary gold CTA is conspicuous. Mobile service cards stack naturally; film controls and generated-content notes remain visible. Product screenshots are useful for understanding the intended application, with explicit sample labels. The company hero's diagram explains the connected disciplines but adds no delivery evidence.

The homepage is long: four large service cards precede product, property films, process, technology, industries, testimonials and final CTA. On mobile, repeated full cards impose substantial scrolling before visitors see leadership or an authentic reason to trust. This is a hierarchy issue, not a reason to remove useful service detail. Make the homepage service chooser concise, put detail on service pages, and move approved proof immediately after the offer. Keep the first CTA within the initial mobile viewport where practical at normal text size.

The “Your industry. Your context.” section visibly contains `[TODO: Confirm industries served and target markets.]`. Remove the unfinished section until editorial approval; do not populate it with invented sectors. “What our clients say” introduces sample entries with an unverified-content disclaimer. The disclaimer is honest, but the section still wastes attention and creates doubt. Remove sample entries from public presentation rather than restyling them.

The local work/home pages now offer production examples. **The production homepage still renders the three bracketed case-study placeholders**, confirmed in its screenshot and extracted text. Treat removal as a live credibility issue, while preserving the distinction from the newer local implementation. Document readiness drift so future edits cannot accidentally republish them.

## Navigation and interaction

`Header.tsx` provides skip-to-content, labelled mobile toggle, `aria-expanded`, click/outside dismissal, Escape handling and native details dropdowns. The header's service menu bypasses `/services`; include an overview choice for unsure buyers. Real estate has a footer/body route but no direct top-level discovery path. Product and company navigation need distinct labels as this vertical grows.

Contact inputs have labels, autocomplete, field errors, first-invalid focus, busy state and a live status region. Success uses a dialog. Test keyboard focus return and screen-reader announcement with real assistive technology before claiming compliance. Product screenshots have enlargement/close controls. No usability research, touch-device testing or screen-reader session was available.

## Measured accessibility issues

The local production-build Lighthouse run scores accessibility **96/100**, not a WCAG compliance certificate. It reports:

| Issue | Evidence | Fix and validation |
|---|---|---|
| Gold service numbers on white | `.stack-card-number`, foreground `#c9a227`; measured contrast 2.41:1 at 14px | Darken visible number color to at least 4.5:1 or make genuinely decorative treatment nontext; rerun contrast and inspect visually |
| Wordmark label mismatch | `a.wordmark`, visible DetaLabs/AI split vs `aria-label="DetaLabs AI"` | Normalize visible/accessibility text; verify label-in-name with audit and speech navigation |

Sources: `components/marketing/ServiceStack.tsx`, `components/layout/Header.tsx`, `app/globals.css`; detailed nodes in [Lighthouse evidence](evidence/lighthouse-local-production-build.json). Some flags may concern decorative content, but they deserve targeted review rather than blanket dismissal.

## Motion, media and readability

Testimonials offer pause/resume and reduced-motion CSS, but the sample content should be removed regardless. The service-stack animation and diagram should preserve reduced-motion behavior and keyboard reading order. Source CSS includes reduced-motion handling; that is stronger than assuming motion is accessible from static screenshots.

Videos use controls, playsInline and preload none, avoiding forced autoplay. Posters still download as images and are large: homepage film PNGs are a measured delivery opportunity. Provide text summaries for visual demonstrations; audit captions/audio-description needs per clip rather than claiming video labels alone make them accessible. On small screens, screenshots require enlargement for fine detail; key product benefits should remain readable HTML.

## Recommended layout order

Offer → concise problem-based service chooser → approved proof/demonstration → focused real-estate/product paths → delivery approach → leadership → decision FAQs → enquiry CTA. Explain why each example exists and label demonstrations consistently. Avoid extra decoration, blocking chat overlays or sticky elements that compete with mobile controls.

## Remaining validation

Check at 320px, landscape, 200% zoom and large text; physical Safari/Chrome; keyboard-only menus and dialogs; VoiceOver/NVDA; touch target sizes; all dynamic form states; product screenshot dialogs; and published blog typography with representative real content. Current observations do not establish all-route cross-browser accessibility.

The browser dimension checks detected no horizontal document overflow on the homepage at the three audited sizes or on the checked local routes at 390px. An initial DOM image snapshot can include pending/lazy images; it is not proof of a broken asset. Loaded-image follow-up observations must be used for actual image failures.

Additional production screenshots: [contact](evidence/production-contact-mobile.png), [product](evidence/production-products-stelvoice-mobile.png), [about](evidence/production-about-mobile.png), [work](evidence/production-work-mobile.png), [blog](evidence/production-blog-mobile.png), [privacy](evidence/production-privacy-mobile.png). The local article rendered without horizontal overflow at 390px. Its interaction-count error cannot be classified as a production defect because the audit deliberately blocked view/interaction writes. Hidden/lightbox and lazy image snapshots can report pending images with empty currentSrc; these were not classified as broken assets.

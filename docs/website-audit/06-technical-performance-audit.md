# Technical, performance and reliability audit

## Executed checks

| Check | Result | Evidence / qualification |
|---|---|---|
| `npm run dev -- --port 3127` | Started | Documented development workflow; isolated generated output under `/tmp` |
| `npm run build` | Pass | [build log](evidence/build.log); output isolated from existing builds |
| `npm start -- --port 3128` | Started | Served audit production build for lab checks |
| `npm run lint` | Pass with one warning | [lint](evidence/lint.log); missing `checkAuth` hook dependency in admin contacts, line 47 |
| `npx tsc --noEmit --incremental false` | Pass, no diagnostics | [type log](evidence/types.log); empty log indicates no diagnostic output |
| `npm run test:leads` | 31/31 pass | [lead tests](evidence/leads.log); mocked external services |
| `npm run test:blog` | 21/21 pass | [blog/auth tests](evidence/blog.log) |
| `npm run test:blog:browser` | Fail | [browser E2E log](evidence/blog-browser.log); image insertion alters expected HTML |
| Custom read-only Chrome audit | See observations | [browser evidence](evidence/browser-observations.json), screenshots; local contact responses intercepted |
| `npm audit --json` | 23 advisory-bearing dependency entries | [dependency evidence](evidence/dependency-audit.json); 19 high, 3 moderate, 1 low; no critical |
| Lighthouse 13.6.0, local production homepage | Completed | [lab evidence](evidence/lighthouse-local-production-build.json) |

Actual shell Node was **26.4.0**; `.node-version` specifies 24.22.1, while Netlify selects Node 20. These results do not establish compatibility on every deployment runtime. No package/lockfile updates, database migrations, Cloudflare builds/deployments or real notification tests were performed. Next automatically adjusted generated type includes during execution; audit-added changes are restored at completion.

## Measured lab performance

One mobile Lighthouse run, default simulated mobile throttling, local Node production server, not deployed Cloudflare/Netlify. See retained config/environment for exact run settings. No statistical repeatability claim is made.

| Measure | Observed |
|---|---:|
| Performance | 100/100 |
| Accessibility | 96/100 |
| Best practices | 100/100 |
| SEO automated checks | 100/100 |
| First Contentful Paint | 1.2 s |
| Largest Contentful Paint | 1.2 s |
| Total Blocking Time | 10 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 2.2 s |
| Total transferred bytes | 1,862 KiB |

These excellent local loading results do not establish production Core Web Vitals. INP and 75th-percentile field experience are unverified; TBT is not INP. Field targets are LCP ≤2.5s, INP ≤200ms and CLS ≤0.1 at the 75th percentile, segmented by device. [Google Web Vitals](https://web.dev/articles/vitals).

Lighthouse estimates 1,470 KiB potential image-delivery savings, chiefly PNG video posters, and 19 KiB unused CSS. These are tool estimates, not savings already achieved. Poster compression is more justified than speculative architecture replacement. Videos already use preload none. Public assets occupy roughly 37 MB on disk, including about 26 MB property films and 9.2 MB StelVoice assets; this is not initial page transfer. Do not use total repository/media weight as a page-load metric.

Build output reports shared first-load JS 103 kB; home 112 kB, product 137 kB and admin editor 208 kB. These Next build estimates are not directly equivalent to Lighthouse network transfer. Keep the editor isolated from public routes; no evidence warrants replacing the current framework.

## Confirmed reliability strengths

Contact schema checks permitted services/budgets and bounded strings on client/server. The API limits body length and returns differentiated validation/configuration/delivery errors. The Google webhook target is restricted to the expected HTTPS Apps Script format. Stored success requires matching lead ID; unknown transport outcomes retry with stable IDs. Apps Script validates secret, deduplicates and tracks notification/confirmation separately, with retry scheduling. Blog content is sanitized, uploads have MIME/signature restrictions and public comments exclude author email. Authenticated admin operations use database sessions and an HttpOnly, SameSite Lax cookie with production Secure.

## Actionable technical findings

### T01: unauthenticated outbound diagnostic (P0)

`app/api/test-notifications/route.ts` accepts POST and calls `sendNotifications` with no auth gate or production-disable check. Configured utilities can send email and WhatsApp. It was **not invoked**. Restrict to authorized operators or remove from production, and make diagnostics use isolated recipients. This is potential abuse/quota exhaustion, not evidence of exploitation or currently configured delivery.

### T02: lead operational configuration is not a build gate (P0 verification)

`scripts/validate-env.js` checks shell environment and proceeds; it does not load `.env.local` itself. The audit build's warning therefore does not establish that deployed or Next-loaded values are absent. Verify runtime readiness in staging without exposing secrets. Monitor delivery failure codes and sheet/mail status. The website's admin contacts is a separate data source, so a successful lead is not expected there today.

### T03: abuse controls absent from inspected request handlers (P1)

Contact, comments and admin login lack application-level throttling in the reviewed implementation. Edge controls are unknown. The shared secret protects the upstream webhook from direct unauthorized use; it does not protect the public contact endpoint from spam submissions. Add bounded rate controls and risk-based friction, plus monitoring; retain accessibility and avoid unnecessary CAPTCHA for every customer. No load or brute-force tests were run.

### T04: dependency advisories need exposure triage (P1)

The registry scan flags direct Next, Nodemailer, Zod, Quill, OpenNext, Wrangler and rclone.js plus transitive packages. Counts refer to dependency entries, not 23 separately exploitable application vulnerabilities. Some findings concern build/dev tooling. Review advisory ranges, actual import paths and deployment artifact reachability; update in a branch, rerun this test suite and Cloudflare preview. npm's offered fixes include major upgrades and a surprising Quill version suggestion; do not run blind `npm audit fix --force`. Advisory URLs/ranges and offered versions are retained in the evidence, not treated as an approved upgrade plan.

### T05: browser test fails at editor/image formatting assertion (P1)

`scripts/test-blog-browser.cjs:260` expects `<strong>Bold text</strong>`. The stored HTML contains an uploaded `<img>` inside `<strong>` before the bold text. Draft storage and image upload occurred against the stand-in before the assertion stopped the suite. This demonstrates an expectation/serialization discrepancy; it does not prove content loss. Decide desired formatting semantics, then correct editor behavior or assertion and rerun the whole suite. Later publishing, moderation and mobile cases in that run remain unverified.

### T06: hosting settings diverge (P1/P2)

Security headers in `netlify.toml` do not automatically apply to Cloudflare Workers; `next.config.mjs` defines no equivalent header set. The captured production HTML responses lack X-Frame-Options, X-Content-Type-Options, Content-Security-Policy, Strict-Transport-Security and Referrer-Policy. This is observed response coverage, not proof of an exploit. Netlify's wildcard CORS and legacy X-XSS-Protection deserve review, but neither alone proves a credentialed cross-origin exploit. Harmonize runtime versions and actual-host security policy, test media/font/forms against any proposed CSP, and avoid adding untested blanket policies.

### T07: cache/data access efficiency (P2)

Marketing is mostly static; blog listing/article and sitemap are dynamic. Blog responses explicitly avoid cache, stats use several count queries and session validation cleans expired sessions during requests. Measure production DB/query latency before adding caching or moving cleanup to scheduled work. Preserve immediate draft/privacy enforcement when changing caches. No production API timing/SLO was measured.

### T08: accessibility and media (P1/P2)

Gold card-number contrast and wordmark label mismatch are measured in report 04. Film poster PNGs are the largest observed optimization opportunity. Cloudflare explicitly disables Next image optimization; pre-generate appropriate poster sizes/formats and verify the actual served asset path rather than assuming next/image will transform `<video poster>`.

## Limitations

No penetration test, malware review, production auth session, real tenant data, outbound notifications, transactions, concurrency/load test, physical-device check, production field CWV or actual deployed runtime audit. Browser console results distinguish expected 404/failed requests from uncaught runtime exceptions. No sensitive configuration values are reproduced. Build, screenshots and tests create generated artifacts; existing application source and user work must be preserved.

## Production and browser results

Direct HTTP: homepage, contact, services, product, robots, sitemap and llms return 200 on apex/www; `/real-estate` returns 404 on both. Apex and www both serve content with apex canonicals. Production homepage visibly retains placeholder case studies; local instead uses property films. Production static HTML reports `s-maxage=31536000`; product/404 responses are no-store. Verify cache purge/version behavior during the next approved release rather than assuming long cache duration alone proves stale content.

Chrome local homepage and checked routes show no document overflow at sampled sizes. The synthetic missing route returns 404; `/stelvoice` resolves to product. Contact tests confirmed first-error focus, retained values on mocked 502, reset/success dialog on mocked 201 and mobile navigation expansion. No uncaught runtime exception was recorded in that run. Local console errors include the deliberately requested 404 and simulated 502. Production produced three `net::ERR_FAILED` console entries in the write-blocked browser context; blocked requests are not evidence of a live application defect. See browser observations for exact coverage.

A development-server Lighthouse attempt was not used as a performance baseline; the completed retained run uses the local production build. Temporary browser harness runs initially failed on an ambiguous Close selector and a hydration timing issue; those harness issues were corrected for the completed contact run. The separate existing blog browser assertion failure remains unresolved and reported above.

The final product follow-up confirms three intercepted success flows and matching analytics events, with no uncaught runtime errors. A local published article was readable; production blog listing was empty. The article's view POST was blocked to avoid modifying real data, so its displayed count-unavailable message is not a validated backend defect. No mutations were performed against the configured real Supabase instance.

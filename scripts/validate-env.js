/**
 * Report configuration readiness before a build. Values are never printed.
 *
 * Default mode never blocks a build, so static marketing pages can still build
 * where runtime secrets are injected later (for example Cloudflare Worker secrets).
 * Set VALIDATE_ENV_STRICT=1 (or pass --strict) in a release pipeline that holds
 * the real runtime values to fail when lead delivery is not configured.
 *
 * A passing check proves only that values are present and well-formed in THIS
 * process. It does not prove Google accepts the secret or that mail is delivered;
 * use the admin lead-health check and a controlled staging lead for that.
 */
const path = require("node:path");

try {
  // Load .env, .env.local etc. the same way Next.js does, so local runs are accurate.
  require("@next/env").loadEnvConfig(path.resolve(__dirname, ".."));
} catch {
  // @next/env ships with Next.js; if unavailable, fall back to the shell environment.
}

const strict =
  process.argv.includes("--strict") || process.env.VALIDATE_ENV_STRICT === "1";

const has = (name) => Boolean(process.env[name] && process.env[name].trim());

const groups = [
  {
    title: "Lead delivery (contact and StelVoice forms → Google Sheets)",
    required: ["GOOGLE_LEADS_WEBHOOK_SECRET"],
    optional: ["GOOGLE_LEADS_WEBHOOK_URL"],
    blocking: true,
  },
  {
    title: "Insights blog and admin (Supabase)",
    required: [
      "NEXT_PUBLIC_SUPABASE_URL",
      "NEXT_PUBLIC_SUPABASE_ANON_KEY",
      "SUPABASE_SERVICE_ROLE_KEY",
    ],
    optional: [],
    blocking: false,
  },
];

function leadEndpointProblem() {
  const value = process.env.GOOGLE_LEADS_WEBHOOK_URL;
  if (!value) return null; // lib/google-leads.ts falls back to the deployed /exec URL.
  try {
    const url = new URL(value);
    if (
      url.origin === "https://script.google.com" &&
      /^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname) &&
      !url.search &&
      !url.hash
    )
      return null;
  } catch {
    // fall through
  }
  return "GOOGLE_LEADS_WEBHOOK_URL must be a deployed Apps Script /exec URL; leads will fail with INVALID_ENDPOINT.";
}

console.log("Validating environment configuration (values are not shown)\n");
let blockingProblems = 0;

for (const group of groups) {
  console.log(group.title);
  for (const name of group.required) {
    const ok = has(name);
    console.log(`  ${ok ? "set    " : "MISSING"}  ${name}`);
    if (!ok && group.blocking) blockingProblems++;
  }
  for (const name of group.optional)
    console.log(`  ${has(name) ? "set    " : "default"}  ${name} (optional)`);
  console.log("");
}

const endpointProblem = leadEndpointProblem();
if (endpointProblem) {
  console.error(endpointProblem + "\n");
  blockingProblems++;
}

if (blockingProblems) {
  const message =
    "Lead delivery is NOT configured in this environment: enquiries would return 503/502 instead of being stored.";
  if (strict) {
    console.error(message + " Failing because strict mode is on.");
    process.exit(1);
  }
  console.warn(
    message +
      "\nIf this host injects runtime secrets after the build (e.g. `wrangler secret put`), verify them with the admin lead-health check after deployment.\n",
  );
}

console.log(
  "Notes: SMTP and Twilio variables are not used by the website's lead forms. Google Apps Script sends lead and acknowledgement emails.",
);
console.log("Proceeding with build.\n");

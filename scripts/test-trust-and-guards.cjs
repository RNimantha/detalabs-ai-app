// Regression tests for audit R01 (diagnostic messaging), R02 (lead readiness) and
// R03 (published proof). Offline: never contacts Google, Supabase, SMTP or Twilio.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");

function loadTs(relative, env = {}) {
  const module = { exports: {} };
  const code = ts.transpileModule(read(relative), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  let fetchCalls = 0;
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    process: { env },
    URL,
    fetch: async () => {
      fetchCalls++;
      throw new Error("network disabled in tests");
    },
    require: (name) => {
      if (name.startsWith("@/")) return {}; // type-only imports in these modules
      return require(name);
    },
  });
  return { exports: module.exports, fetchCalls: () => fetchCalls };
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

// R01 ---------------------------------------------------------------------------
test("R01: the unauthenticated notification diagnostic route is not served", () => {
  assert.equal(fs.existsSync(path.join(root, "app/api/test-notifications")), false);
});

test("R01: no route or page can reach the SMTP/Twilio notification utility", () => {
  const importers = walk(path.join(root, "app"))
    .filter((file) => /\.(ts|tsx)$/.test(file))
    .filter((file) => /["']@\/lib\/notifications["']/.test(fs.readFileSync(file, "utf8")))
    .map((file) => path.relative(root, file));
  assert.deepEqual(importers, []);
});

// R02 ---------------------------------------------------------------------------
test("R02: readiness reports a missing secret without contacting Google", () => {
  const { exports, fetchCalls } = loadTs("lib/google-leads.ts", {});
  // JSON copy: objects created inside the vm sandbox have a different prototype realm.
  assert.deepEqual(JSON.parse(JSON.stringify(exports.getLeadDeliveryReadiness())), {
    ready: false,
    secretConfigured: false,
    endpointValid: true,
    endpointSource: "default",
  });
  assert.equal(fetchCalls(), 0);
});

test("R02: readiness rejects an endpoint that is not an Apps Script /exec URL", () => {
  const { exports } = loadTs("lib/google-leads.ts", {
    GOOGLE_LEADS_WEBHOOK_SECRET: "mock-secret",
    GOOGLE_LEADS_WEBHOOK_URL: "https://attacker.example/macros/s/abc/exec",
  });
  const readiness = exports.getLeadDeliveryReadiness();
  assert.equal(readiness.ready, false);
  assert.equal(readiness.endpointValid, false);
  assert.equal(readiness.endpointSource, "environment");
});

test("R02: readiness output never contains the secret or endpoint", () => {
  const { exports } = loadTs("lib/google-leads.ts", {
    GOOGLE_LEADS_WEBHOOK_SECRET: "very-secret-value",
    GOOGLE_LEADS_WEBHOOK_URL: "https://script.google.com/macros/s/AbC_123-x/exec",
  });
  const serialized = JSON.stringify(exports.getLeadDeliveryReadiness());
  assert.equal(JSON.parse(serialized).ready, true);
  assert.ok(!serialized.includes("very-secret-value"));
  assert.ok(!serialized.includes("script.google.com"));
});

test("R02: the lead-health route requires an admin session", () => {
  const source = read("app/api/admin/lead-health/route.ts");
  assert.match(source, /validateAdminSession\(token\)/);
  assert.match(source, /status: 401/);
  assert.doesNotMatch(source, /sendGoogleLead|fetch\(/);
});

// R03 ---------------------------------------------------------------------------
const site = loadTs("content/site.ts").exports;
const approval = {
  status: "approved",
  approvedBy: "Account owner",
  approvedOn: "2027-01-15",
  attribution: "anonymised",
};

test("R03: proof without a complete approval record is never publishable", () => {
  const quote = { quote: "Great work.", name: "A. Person", role: "Director" };
  assert.equal(site.isPublishableProof(quote), false);
  assert.equal(site.isPublishableProof({ ...quote, approval: { status: "sample" } }), false);
  assert.equal(
    site.isPublishableProof({ ...quote, approval: { ...approval, approvedOn: "soon" } }),
    false,
  );
  assert.equal(site.isPublishableProof({ ...quote, approval }), true);
});

test("R03: bracketed editorial tokens block publication", () => {
  const study = {
    slug: "x",
    title: "Knowledge retrieval system",
    service: "ai-engineering",
    client: "Regional distributor",
    problem: "[CLIENT PROBLEM]",
    delivered: "A retrieval assistant.",
    approval,
  };
  assert.equal(site.isPublishableProof(study), false);
  assert.equal(site.isPublishableProof({ ...study, problem: "Staff could not find policies." }), true);
});

test("R03: every testimonial and case study in content is publishable", () => {
  for (const entry of [...site.testimonials, ...site.caseStudies])
    assert.equal(site.isPublishableProof(entry), true, JSON.stringify(entry).slice(0, 80));
});

test("R03: homepage content has no sample endorsements or editorial TODOs", () => {
  const source = read("content/site.ts");
  for (const removed of ["Chamara Silva", "Michael Rodriguez", "FlexiTech", "[CLIENT", "[TODO", "PLACEHOLDER CASE STUDY"])
    assert.ok(!source.includes(removed), `content/site.ts still contains ${removed}`);
});

test("R03: remaining TODOs in page content are confined to the draft legal notice (R04)", () => {
  const lines = read("content/pages.ts").split("\n");
  const legalStart = lines.findIndex((line) => line.startsWith("export const legal"));
  const legalEnd = lines.findIndex((line, i) => i > legalStart && line.startsWith("export const"));
  lines.forEach((line, i) => {
    if (/\bTODO\b|\[[A-Z][A-Z /]+\]/.test(line))
      assert.ok(i > legalStart && i < legalEnd, `editorial token outside legal draft at content/pages.ts:${i + 1}`);
  });
});

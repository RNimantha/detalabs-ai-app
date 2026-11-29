const { test } = require("node:test");
const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");
const vm = require("node:vm");
const bcrypt = require("bcryptjs");
function fixture({ row, userId = "auth-user", authError = null } = {}) {
  let signIns = 0,
    signOuts = 0;
  const query = {
    select() {
      return this;
    },
    eq() {
      return this;
    },
    single: async () => ({ data: row, error: null }),
  };
  const module = { exports: {} };
  vm.runInNewContext(
    ts.transpileModule(fs.readFileSync("lib/admin-auth.ts", "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
      },
    }).outputText,
    {
      module,
      exports: module.exports,
      Date,
      process: {
        env: {
          NEXT_PUBLIC_SUPABASE_URL: "https://test.invalid",
          NEXT_PUBLIC_SUPABASE_ANON_KEY: "mock",
        },
      },
      require(name) {
        if (name === "@/lib/supabase-config")
          return {
            getSupabaseConfig: () => ({
              url: "https://test.invalid",
              anonKey: "mock",
            }),
          };
        if (name === "@/supabase/server")
          return { supabaseAdmin: { from: () => query } };
        if (name === "@supabase/supabase-js")
          return {
            createClient: () => ({
              auth: {
                signInWithPassword: async () => {
                  signIns++;
                  return {
                    data: { user: userId ? { id: userId } : null },
                    error: authError,
                  };
                },
                signOut: async () => {
                  signOuts++;
                  return { error: null };
                },
              },
            }),
          };
        return require(name);
      },
    },
  );
  return {
    authenticate: module.exports.authenticateAdmin,
    counts: () => ({ signIns, signOuts }),
  };
}
const linked = {
  id: "admin-id",
  email: "writer@example.com",
  name: "Writer",
  password: "supabase-auth:auth-user",
};
test("explicitly linked Auth account signs in as its allowlisted admin", async () => {
  const f = fixture({ row: linked });
  const admin = await f.authenticate("writer@example.com", "existing-password");
  assert.equal(admin.id, "admin-id");
  assert.equal("password" in admin, false);
  assert.deepEqual(f.counts(), { signIns: 1, signOuts: 1 });
});
test("a Supabase account without an admin row cannot sign in", async () => {
  const f = fixture();
  await assert.rejects(
    f.authenticate("other@example.com", "password"),
    /Invalid email or password/,
  );
  assert.equal(f.counts().signIns, 0);
});
test("an Auth user ID mismatch does not grant admin access", async () => {
  const f = fixture({ row: linked, userId: "someone-else" });
  await assert.rejects(
    f.authenticate("writer@example.com", "password"),
    /Invalid email or password/,
  );
});
test("incorrect Auth credentials do not create an admin session", async () => {
  const f = fixture({
    row: linked,
    userId: null,
    authError: { message: "Invalid credentials" },
  });
  await assert.rejects(
    f.authenticate("writer@example.com", "wrong"),
    /Invalid email or password/,
  );
});
test("existing bcrypt admins retain their login", async () => {
  const f = fixture({
    row: { ...linked, password: await bcrypt.hash("legacy-password", 4) },
  });
  assert.equal(
    (await f.authenticate("writer@example.com", "legacy-password")).id,
    "admin-id",
  );
  await assert.rejects(
    f.authenticate("writer@example.com", "wrong"),
    /Invalid email or password/,
  );
  assert.equal(f.counts().signIns, 0);
});

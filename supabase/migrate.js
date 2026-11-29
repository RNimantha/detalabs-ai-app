/** Apply the reviewed blog schema and storage policies using a private Postgres URL. */
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { loadEnvConfig } = require("@next/env");
loadEnvConfig(path.resolve(__dirname, ".."));

const value = process.env.SUPABASE_DB_URL;
if (!value) {
  console.error("Add SUPABASE_DB_URL to .env.local, or use the Supabase integration to apply the SQL files.");
  process.exit(1);
}
let url;
try { url = new URL(value); } catch {
  console.error("SUPABASE_DB_URL must be a valid Postgres connection string."); process.exit(1);
}
if (!["postgres:", "postgresql:"].includes(url.protocol) || !url.hostname || !url.username || !url.password) {
  console.error("Use a complete Postgres connection string with a username and database password."); process.exit(1);
}
const project = process.env.NEXT_PUBLIC_SUPABASE_URL;
if (!project) { console.error("NEXT_PUBLIC_SUPABASE_URL is required to identify the target project."); process.exit(1); }
let ref;
try { ref = new URL(project).hostname.split(".")[0]; } catch {
  console.error("NEXT_PUBLIC_SUPABASE_URL is invalid."); process.exit(1);
}
// Supabase direct hosts and pooler usernames identify the target project.
if (url.hostname !== `db.${ref}.supabase.co` && decodeURIComponent(url.username) !== `postgres.${ref}`) {
  console.error("The Postgres URL does not match NEXT_PUBLIC_SUPABASE_URL. Use this project's direct or session-pooler connection string."); process.exit(1);
}
const files = ["complete-schema.sql", "storage-policies.sql"];
// The policy file includes its own BEGIN/COMMIT; wrap the entire migration once.
const sql = "BEGIN;\nSET LOCAL search_path = public, extensions;\n" + files.map(name => fs.readFileSync(path.join(__dirname, name), "utf8").replace(/^BEGIN;\s*|^COMMIT;\s*/gm, "")).join("\n") + "\nNOTIFY pgrst, 'reload schema';\nCOMMIT;\n";
const result = spawnSync("psql", ["-X", "-v", "ON_ERROR_STOP=1", "-f", "-"], {
  input: sql,
  encoding: "utf8",
  env: {
    ...process.env,
    PGHOST: url.hostname,
    PGPORT: url.port || "5432",
    PGDATABASE: decodeURIComponent(url.pathname.slice(1)) || "postgres",
    PGUSER: decodeURIComponent(url.username),
    PGPASSWORD: decodeURIComponent(url.password),
    PGSSLMODE: "require",
    PGCONNECT_TIMEOUT: "15",
  },
});
if (result.error) {
  console.error(result.error.code === "ENOENT" ? "Install PostgreSQL command-line tools (psql) before running this migration." : "Unable to start the migration.");
  process.exit(1);
}
// SQL contains no credentials; the connection password is passed only through the child environment.
if (result.stdout) process.stdout.write(result.stdout);
if (result.stderr) process.stderr.write(result.stderr.split(value).join("[redacted]"));
if (result.status !== 0) { console.error("Migration did not complete. The transaction was rolled back."); process.exit(result.status || 1); }
console.log("Blog schema and storage policies applied successfully.");

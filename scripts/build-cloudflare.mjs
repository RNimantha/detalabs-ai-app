import { spawnSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Workers Static Assets rejects individual files larger than 25 MiB.
// Check before the Next.js build so an oversized upload fails with its source path.
const maxAssetBytes = 25 * 1024 * 1024;
function checkAssets(directory) {
  let valid = true;
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      if (!checkAssets(path)) valid = false;
    } else {
      const bytes = statSync(path).size;
      if (bytes > maxAssetBytes) {
        console.error(
          `Cloudflare asset too large: ${path} (${(bytes / 1024 / 1024).toFixed(2)} MiB). Compress it to 25 MiB or less before building.`,
        );
        valid = false;
      }
    }
  }
  return valid;
}
if (!checkAssets("public")) process.exit(1);

// OpenNext reads the Next.js build from the default ".next" directory, so the
// build must not override distDir. Stop any local `next dev` server first, as
// it writes to the same directory.
const build = spawnSync(
  process.execPath,
  ["node_modules/@opennextjs/cloudflare/dist/cli/index.js", "build"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      CLOUDFLARE_BUILD: "1",
    },
  },
);
if (build.error) {
  console.error("Could not start the Cloudflare build.");
  process.exit(1);
}
process.exit(build.status ?? 1);

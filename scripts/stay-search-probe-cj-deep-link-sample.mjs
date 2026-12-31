#!/usr/bin/env node
/**
 * Gate Livello 2 in CI/locale (nessuna rete).
 * Per smoke redirect CJ con secret, usare stay-search:probe-cj (tsx).
 */

import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const run = spawnSync("npx", ["tsx", "scripts/stay-search-validate-property-url.test.ts"], {
  cwd: root,
  stdio: "inherit",
});
process.exit(run.status ?? 1);
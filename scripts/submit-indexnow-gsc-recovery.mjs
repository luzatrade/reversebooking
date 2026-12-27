#!/usr/bin/env node
/**
 * IndexNow per URL da audit GSC (schede OK, target redirect, hub recovery).
 * Uso: node scripts/submit-indexnow-gsc-recovery.mjs --file gsc-404-full-audit.csv [--dry-run]
 */

import fs from "node:fs";
import path from "node:path";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const origin = (process.env.SITE_ORIGIN ?? "https://www.hotelsdrop.com").replace(/\/$/, "");
const dryRun = process.argv.includes("--dry-run");

function parseArgs() {
  let file = null;
  for (let i = 2; i < process.argv.length; i += 1) {
    if (process.argv[i] === "--file") file = process.argv[++i];
  }
  return { file };
}

function loadKey() {
  const envKey = process.env.INDEXNOW_API_KEY?.trim();
  if (envKey) return envKey;
  try {
    return readFileSync(resolve(__dirname, "../public/6cfc69986d924392bf34861a5187da1d.txt"), "utf8").trim();
  } catch {
    return null;
  }
}

function collectUrls(csvPath) {
  const text = fs.readFileSync(path.resolve(csvPath), "utf8");
  const urls = new Set();
  for (const line of text.split(/\r?\n/).slice(1)) {
    if (!line.trim()) continue;
    const cols = line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((c) => c.replace(/^"|"$/g, ""));
    const [url, , action, target] = cols;
    if (action === "SKIP_NOT_HOTEL") continue;
    if (action === "OK_INDEXABLE" && url?.startsWith("http")) urls.add(url.split("?")[0]);
    if (action === "REDIRECT_SLUG_PREVIOUS" && target?.startsWith("http")) urls.add(target.split("?")[0]);
    if (action === "NOT_IN_DB" && url?.startsWith("http")) {
      urls.add(url.split("?")[0]);
    }
  }
  return [...urls];
}

async function submitBatch(urlList, key) {
  const keyLocation = `${origin}/${key}.txt`;
  const body = JSON.stringify({
    host: new URL(origin).host,
    key,
    keyLocation,
    urlList,
  });
  for (const endpoint of [
    "https://api.indexnow.org/indexnow",
    "https://www.bing.com/indexnow",
  ]) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body,
    });
    console.log(`${endpoint} → ${res.status} (${urlList.length} URL)`);
  }
}

async function main() {
  const { file } = parseArgs();
  if (!file) {
    console.error("Uso: node scripts/submit-indexnow-gsc-recovery.mjs --file audit.csv [--dry-run]");
    process.exit(1);
  }

  const key = loadKey();
  if (!key) {
    console.error("INDEXNOW_API_KEY mancante");
    process.exit(1);
  }

  const urls = collectUrls(file);
  console.log(`URL IndexNow: ${urls.length}`);
  if (dryRun) {
    urls.slice(0, 20).forEach((u) => console.log(" ", u));
    if (urls.length > 20) console.log(` … +${urls.length - 20}`);
    return;
  }

  const chunk = 8000;
  for (let i = 0; i < urls.length; i += chunk) {
    await submitBatch(urls.slice(i, i + chunk), key);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
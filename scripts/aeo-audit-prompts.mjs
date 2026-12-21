#!/usr/bin/env node
/**
 * Stampa la prompt library AEO per audit manuale (ChatGPT, Perplexity, Gemini, Copilot).
 * Nessuna chiamata API — registra le risposte in un foglio esterno.
 *
 * Uso: npm run aeo:prompts
 *      npm run aeo:prompts -- --locale it
 */
import { readFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const localeFilter = process.argv.includes("--locale")
  ? process.argv[process.argv.indexOf("--locale") + 1]
  : null;

const lib = JSON.parse(readFileSync(resolve(root, "data/aeo/prompt-library.json"), "utf8"));
const prompts = lib.prompts.filter((p) => !localeFilter || p.locale === localeFilter);

console.log(`# AEO prompt library — ${lib.brand} (updated ${lib.updated})`);
console.log("");
console.log("## Expected facts (check citations against site)");
for (const [key, value] of Object.entries(lib.expectedFacts)) {
  console.log(`- ${key}: ${value}`);
}
console.log("");
console.log("## Prompts to run manually");
console.log("| id | locale | query | cited? | correct? | notes |");
console.log("|----|--------|-------|--------|----------|-------|");
for (const p of prompts) {
  console.log(`| ${p.id} | ${p.locale} | ${p.query.replace(/\|/g, "\\|")} | | | |`);
}
console.log("");
console.log(`Total: ${prompts.length} prompts`);
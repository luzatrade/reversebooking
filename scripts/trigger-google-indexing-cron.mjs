/**
 * Invoca il cron Google Indexing in produzione (serve CRON_SECRET).
 * Uso: CRON_SECRET=... node scripts/trigger-google-indexing-cron.mjs
 */
const origin = (process.env.SITE_ORIGIN ?? "https://www.hotelsdrop.com").replace(/\/$/, "");
const secret = process.env.CRON_SECRET?.trim();
if (!secret) {
  console.error("CRON_SECRET mancante");
  process.exit(1);
}
const res = await fetch(`${origin}/api/cron/google-indexing?secret=${encodeURIComponent(secret)}`);
const body = await res.text();
console.log(res.status, body);
process.exit(res.ok ? 0 : 1);
/**
 * Prova CJ → catalogo travel (Booking) — max 100 hotel in una chiamata GraphQL.
 *
 * Secrets (Cursor / .env.local, mai in repo):
 *   CJ_ACCESS_TOKEN          Personal Access Token
 *   CJ_PUBLISHER_COMPANY_ID  Il tuo publisher Company ID (CID)
 *   CJ_WEBSITE_PID           Website / Property ID per linkCode(pid: …)
 *   CJ_BOOKING_PARTNER_IDS   Opzionale, CSV di advertiser CID Booking su CJ (es. 4347407)
 *
 * Usage:
 *   node scripts/cj-booking-probe.mjs
 *   node scripts/cj-booking-probe.mjs --limit 100 --serviceable IT
 *   node scripts/cj-booking-probe.mjs --out /opt/cursor/artifacts/cj-booking-probe.json
 */

import { resolve } from "path";
import { writeFileSync, mkdirSync } from "fs";
import dotenv from "dotenv";

dotenv.config({ path: resolve(process.cwd(), ".env.local"), override: true });

const CJ_GRAPHQL = "https://ads.api.cj.com/query";
const CJ_ADV_LOOKUP = "https://advertiser-lookup.api.cj.com/v2/advertiser-lookup";

const token = process.env.CJ_ACCESS_TOKEN?.trim();
const companyId = process.env.CJ_PUBLISHER_COMPANY_ID?.trim();
const websitePid = process.env.CJ_WEBSITE_PID?.trim();
const partnerIdsFromEnv = (process.env.CJ_BOOKING_PARTNER_IDS ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const limitArg = process.argv.find((a, i) => process.argv[i - 1] === "--limit");
const LIMIT = limitArg && Number(limitArg) > 0 ? Math.min(Number(limitArg), 1000) : 100;
const serviceable =
  process.argv.find((a, i) => process.argv[i - 1] === "--serviceable")?.toUpperCase() ?? "IT";
const outPath =
  process.argv.find((a, i) => process.argv[i - 1] === "--out") ??
  "/opt/cursor/artifacts/cj-booking-probe.json";

function requireConfig() {
  const missing = [];
  if (!token) missing.push("CJ_ACCESS_TOKEN");
  if (!companyId) missing.push("CJ_PUBLISHER_COMPANY_ID");
  if (!websitePid) missing.push("CJ_WEBSITE_PID");
  if (missing.length) {
    console.error(
      "Mancano variabili:\n" +
        missing.map((k) => `  - ${k}`).join("\n") +
        "\n\nAggiungile in Cursor Secrets (scope reversebooking) e riavvia l'agent run.",
    );
    process.exit(1);
  }
}

async function cjGraphql(query, variables = {}) {
  const res = await fetch(CJ_GRAPHQL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ query, variables }),
  });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error(`CJ GraphQL non-JSON (HTTP ${res.status}): ${text.slice(0, 500)}`);
  }
  if (!res.ok) {
    throw new Error(`CJ GraphQL HTTP ${res.status}: ${JSON.stringify(json).slice(0, 800)}`);
  }
  if (json.errors?.length) {
    throw new Error(`CJ GraphQL errors: ${JSON.stringify(json.errors, null, 2)}`);
  }
  return json.data;
}

async function discoverBookingPartners() {
  if (partnerIdsFromEnv.length) {
    return partnerIdsFromEnv;
  }

  const lookupUrl = new URL(CJ_ADV_LOOKUP);
  lookupUrl.searchParams.set("requestor-cid", companyId);
  lookupUrl.searchParams.set("keywords", "booking.com");
  lookupUrl.searchParams.set("records-per-page", "20");

  const res = await fetch(lookupUrl, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const xml = await res.text();
  const cids = [...xml.matchAll(/<advertiser-id>(\d+)<\/advertiser-id>/gi)].map((m) => m[1]);
  const unique = [...new Set(cids)];
  console.log(`Advertiser lookup "booking.com": ${unique.length} CID trovati`, unique.slice(0, 10));
  return unique;
}

async function listProductFeeds(partnerIds) {
  const partnerList = partnerIds.map((id) => `"${id}"`).join(", ");
  const query = `
    query ProductFeeds($companyId: ID!) {
      productFeeds(companyId: $companyId, partnerIds: [${partnerList}], partnerStatus: joined) {
        totalCount
        count
        resultList {
          adId
          feedName
          advertiserId
          advertiserName
          productCount
          advertiserCountry
          sourceFeedType
          lastUpdated
        }
      }
    }
  `;
  const data = await cjGraphql(query, { companyId });
  return data?.productFeeds ?? null;
}

async function fetchTravelHotels(partnerIds) {
  const partnerList = partnerIds.map((id) => `"${id}"`).join(", ");
  const pid = websitePid;
  const query = `
    query TravelItaly($companyId: ID!) {
      travelExperienceProducts(
        companyId: $companyId
        partnerIds: [${partnerList}]
        partnerStatus: joined
        serviceableAreas: ["${serviceable}"]
        keywords: ["hotel"]
        limit: ${LIMIT}
      ) {
        totalCount
        count
        limit
        resultList {
          id
          title
          travelType
          description
          destinationName
          destinationCity
          destinationCountry
          destinationCode
          link
          mobileLink
          starRating
          advertiserId
          catalogId
          linkCode(pid: "${pid}") {
            clickUrl
          }
        }
      }
    }
  `;
  const data = await cjGraphql(query, { companyId });
  return data?.travelExperienceProducts ?? null;
}

async function main() {
  requireConfig();
  console.log(`CJ probe — publisher CID ${companyId}, PID ${websitePid}, limit ${LIMIT}, serviceable ${serviceable}`);

  const partnerIds = await discoverBookingPartners();
  if (!partnerIds.length) {
    console.error(
      "Nessun advertiser Booking trovato. Imposta CJ_BOOKING_PARTNER_IDS con i CID del tuo account CJ (programmi Booking a cui sei joined).",
    );
    process.exit(1);
  }

  let feeds = null;
  try {
    feeds = await listProductFeeds(partnerIds);
    console.log(
      `productFeeds: totalCount=${feeds?.totalCount ?? 0}, count=${feeds?.count ?? 0}`,
    );
    for (const f of feeds?.resultList ?? []) {
      console.log(
        `  feed adId=${f.adId} advertiser=${f.advertiserName} (${f.advertiserId}) products=${f.productCount} type=${f.sourceFeedType}`,
      );
    }
  } catch (err) {
    console.warn("productFeeds skip:", err.message ?? err);
  }

  const travel = await fetchTravelHotels(partnerIds);
  console.log(
    `\ntravelExperienceProducts: totalCount=${travel?.totalCount ?? 0}, returned=${travel?.count ?? 0}`,
  );

  const sample = (travel?.resultList ?? []).slice(0, 3);
  for (const row of sample) {
    console.log(`  · ${row.title} | ${row.destinationCity}, ${row.destinationCountry} | ${row.link?.slice(0, 80)}…`);
  }

  const payload = {
    probedAt: new Date().toISOString(),
    config: {
      publisherCompanyId: companyId,
      websitePid,
      partnerIds,
      limit: LIMIT,
      serviceableAreas: [serviceable],
    },
    productFeeds: feeds,
    travelExperienceProducts: travel,
  };

  mkdirSync(resolve(outPath, ".."), { recursive: true });
  writeFileSync(outPath, JSON.stringify(payload, null, 2) + "\n");
  console.log(`\nSalvato: ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
#!/usr/bin/env bash
# Booking-First — enrich → describe → import per una città (docs/booking-first-pipeline.md).
set -euo pipefail
cd "$(dirname "$0")/.."
CITY="${1:?city name e.g. Roma}"
SLUG="$(node -e "console.log(process.argv[1].normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-'))" "$CITY")"
FILE="data/urban-3star-30/${SLUG}-dataset.json"
echo "=== PIPELINE $CITY ($FILE) ==="
node scripts/batch-urban-3star-30.mjs --enrich --city "$CITY" --retry-skipped
node scripts/batch-urban-3star-30.mjs --describe --city "$CITY"
node scripts/import-urban-hotels.mjs --file "$FILE"
node -e "
const d=JSON.parse(require('fs').readFileSync('$FILE','utf8'));
const imp=d.hotels.filter(h=>h.imported).length;
const ready=d.hotels.filter(h=>!h.skipped&&!h.imported&&h.booking_com_url&&h.latitude&&h.address).length;
console.log('SUMMARY $CITY imported='+imp+' ready_pending='+ready+' ready_count='+(d.ready_count??'-'));
"
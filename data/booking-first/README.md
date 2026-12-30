# Booking-First — batch link utente

**Nome flusso:** `booking-first`  
**Guida completa:** [`docs/booking-first-pipeline.md`](../../docs/booking-first-pipeline.md)

## Input

Lista di URL Booking puliti, uno per riga, es.:

`https://www.booking.com/hotel/it/nome-struttura.it.html`

## Comandi (ordine fisso)

```bash
# 1. Crea dataset da lista URL
printf '%s\n' 'https://www.booking.com/hotel/it/esempio.it.html' | \
  node scripts/booking-urls-to-dataset.mjs \
  --label user-2026-12-14 \
  --out data/booking-first/manual-user-2026-12-14.json

# 2. Pipeline unica (enrich → import → mint CJ → verify)
npm run booking-first:batch -- --file data/booking-first/manual-user-2026-12-14.json

# Opzionale foto Google
npm run booking-first:batch -- --file data/booking-first/manual-user-2026-12-14.json --places
```

## File da committare dopo ogni batch

| File | Perché |
|------|--------|
| `data/booking-first/manual-user-*.json` | tracciabilità batch utente |
| `lib/affiliate/booking-hotel-url-by-slug.ts` | URL property per slug |
| `lib/affiliate/cj-minted-deep-link-by-slug.ts` | **CTA commissioni** (1 API CJ per slug) |

## Discovery Roma (Apify search + anti-doppioni)

1. Run Apify `automation_craft/booking-scraper` con `search: ["Roma"]` (vedi run id nel JSON).
2. Dedupe vs `BOOKING_HOTEL_URL_BY_SLUG` (alias `.html` / `.it.html`):

```bash
npm run booking-first:apify-dedupe -- \
  --file /path/apify-raw.json \
  --city Roma \
  --run-id <RUN_ID> \
  --dataset-id <DATASET_ID> \
  --out data/booking-first/apify-roma-discovery-YYYY-MM-DD.json
```

Output: `stats`, array `hotels` (solo **nuovi**), `already_catalog` (match URL mappa).

## Prova Apify + CJ (catalogo esistente)

Dopo scrape Apify (`automation_craft/booking-scraper`), dataset es. `apify-roma-4star-proof-2026-12-30.json`:

```bash
npm run booking-first:apify-proof -- --file data/booking-first/apify-roma-4star-proof-2026-12-30.json --live
node scripts/verify-booking-first-dataset.mjs --file data/booking-first/apify-roma-4star-proof-2026-12-30.json
```

## Regole che non si saltano

1. **Mai** `import-urban-hotels.mjs --skip-cj-deep-link` su batch utente.
2. **Sempre** `mint-cj-deep-links-from-dataset.mjs` dopo import (commissioni property = file `CJ_MINTED_DEEP_LINK_BY_SLUG`).
3. **Sempre** `verify-booking-first-dataset.mjs` prima del merge.
4. CTA live: mint API → se manca mint, hop CJ fisso (`sid=bookinghotelsdrop`); **mai** link property ricostruiti a runtime.
5. Dopo merge: spot-check `curl -sS https://www.hotelsdrop.com/it/hotel/<slug> | grep -E 'click-|n9121zw41w3'`.

## Naming batch

`manual-user-YYYYMMDD-batchN.json` oppure `manual-user-list-30-<tema>.json`
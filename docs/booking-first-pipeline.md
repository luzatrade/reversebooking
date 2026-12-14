# Booking-First

**Codice interno:** `booking-first`

Flusso ufficiale HotelsDrop per onboarding **hotel in centro** (batch urban 3★ o singole strutture) **senza dipendere da Google Places**: si parte sempre da un **URL Booking.com canonico** (o link CJ con `url=` Booking), poi si completa catalogo, SEO e affiliate.

## Principio

1. **Input:** URL `https://www.booking.com/hotel/it/<slug>.html` (pulito, senza date/query) oppure link CJ equivalente.
2. **Metadati:** pagina Booking / sito ufficiale (JSON-LD) / Nominatim; opzionale discover Serper per ampliare il pool.
3. **Output:** riga in `onboarding_hotels`, copy IT/EN, foto (sito o placeholder), `seo_indexable`, IndexNow, voce in `BOOKING_HOTEL_URL_BY_SLUG` → CTA CJ in produzione.

## Script (nomi file storici `urban-3star-*`)

| Step | Comando |
|------|---------|
| Singola struttura (manuale) | JSON in `data/booking-first/manual-*.json` o `data/urban-3star-30/manual-*.json` → `node scripts/enrich-booking-first-manual.mjs --file …` → `node scripts/import-urban-hotels.mjs --file …` |
| Pipeline per città | `./scripts/run-urban-3star-pipeline-city.sh "Roma"` |
| Discover / enrich / describe | `node scripts/batch-urban-3star-30.mjs --discover \| --enrich \| --describe --city …` |
| Reset tentativi | `node scripts/reset-urban-3star-skips.mjs --reason no_booking,geo_mancante` |

Config batch: `data/urban-3star-centro-30-config.json` · dataset: `data/urban-3star-30/<città>-dataset.json`

## Esempio singolo hotel (come Royal Central Room Bologna)

```json
{
  "city": "Bologna",
  "hotels": [{
    "name": "Royal Central Room",
    "city": "Bologna",
    "address": "Via Nazario Sauro, 26, 40121 Bologna",
    "latitude": 44.4978674,
    "longitude": 11.3395606,
    "booking_com_url": "https://www.booking.com/hotel/it/houses-in-dreams.it.html"
  }]
}
```

Poi: copy con `--describe` o `applyUrban3StarCopy` in pipeline, import con `import-urban-hotels.mjs`.

Dopo import: per ogni hotel viene generato il **deep link CJ** con **CJ Link Search API** (`clickUrl`) + `url=` property Booking + `sid=bookinghotelsdrop` (stesso modello di `createCjDeepLinkForCleanBookingPropertyUrl`). Richiede `CJ_PERSONAL_ACCESS_TOKEN` + `CJ_WEBSITE_PID` nei secrets agente/Vercel. In produzione la scheda SSR usa lo stesso ordine: API CJ → env `NEXT_PUBLIC_CJ_BOOKING_CLICK_BASE` → fallback.

`import-urban-hotels.mjs --skip-cj-deep-link` salta solo la verifica/log API in import (sconsigliato).

## Secret utili

- **Obbligatori:** Supabase (`NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`)
- **CJ CTA:** `CJ_BOOKING_CLICK_URL` / sync script, mapping slug
- **Opzionali:** `SERPER_API_KEY` (discover + resolve Booking se non hai l’URL), `GEMINI_API_KEY` (altri flussi descrizioni)
- **Non richiesto:** `GOOGLE_PLACES_API_KEY` (Places è un’appendice opzionale, non parte del core Booking-First)

## PR / branch di riferimento

Batch urbano multi-città: branch `cursor/urban-3star-30-cities-6b56`, PR #178 (nome prodotto **Booking-First**, path dati `urban-3star-30`).
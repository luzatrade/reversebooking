# Booking-First

**Codice interno:** `booking-first`

Flusso ufficiale HotelsDrop per onboarding hotel **partendo da URL Booking.com** (o link CJ con `url=` Booking): catalogo Supabase, SEO, **deep link CJ mintati uno-a-uno**, CTA in scheda.

## Principio

1. **Input:** URL `https://www.booking.com/hotel/it/<slug>.html` (pulito, senza date/query).
2. **Metadati:** pagina Booking / sito ufficiale / Nominatim; opzionale Google Places solo per foto.
3. **Output:** `onboarding_hotels`, copy IT/EN, foto, `seo_indexable`, IndexNow, `BOOKING_HOTEL_URL_BY_SLUG`, **`CJ_MINTED_DEEP_LINK_BY_SLUG`** → CTA «Viaggia sereno, prenota su Booking.com».

---

## Runbook — lista link dall’utente (obbligatorio per agente e umano)

### Cosa significa “deep link reale”

| ✅ Corretto | ❌ Sbagliato |
|------------|-------------|
| **1 chiamata** CJ Link Search API **per hotel** → `clickUrl` unico → salvato in `lib/affiliate/cj-minted-deep-link-by-slug.ts` | Ricostruire solo `clickBase + url=` a runtime senza mint |
| CTA legge `CJ_MINTED_DEEP_LINK_BY_SLUG[slug]` per primo (`lib/affiliate/cj-booking.ts`) | Dire “fatto” dopo import se non c’è voce in `cj-minted-deep-link-by-slug.ts` |
| `url=` = Booking property canonico + `sid=bookinghotelsdrop` | Solo link CJ generico senza property |

`import-urban-hotels.mjs` può chiamare l’API CJ in import, ma **non aggiorna** il file minted: lo step **mint** resta obbligatorio.

### Ordine comandi (non invertire)

```bash
# A) URL → dataset JSON
printf '%s\n' 'https://www.booking.com/hotel/it/foo.it.html' | \
  node scripts/booking-urls-to-dataset.mjs \
  --label user-batch \
  --out data/booking-first/manual-user-YYYY-MM-DD.json

# B) Tutto il batch (enrich → import → mint → verify)
npm run booking-first:batch -- --file data/booking-first/manual-user-YYYY-MM-DD.json

# C) Opzionale: foto Google se mancano (scheda 200)
npm run booking-first:batch -- --file data/booking-first/manual-user-YYYY-MM-DD.json --places
```

| Step | Script | Effetto |
|------|--------|---------|
| 1 | `enrich-booking-first-manual.mjs` | Geo, copy IT/EN, immagini da Booking/sito |
| 2 | `import-urban-hotels.mjs` | Supabase + `BOOKING_HOTEL_URL_BY_SLUG` (**senza** `--skip-cj-deep-link`) |
| 3 | `mint-cj-deep-links-from-dataset.mjs` | **1× API CJ per slug nuovo** → `cj-minted-deep-link-by-slug.ts` |
| 4 | `verify-booking-first-dataset.mjs` | Fallisce se manca mappa o mint |

### Commit + deploy

Ogni batch utente va in PR con almeno:

- `data/booking-first/manual-user-*.json`
- `lib/affiliate/booking-hotel-url-by-slug.ts`
- `lib/affiliate/cj-minted-deep-link-by-slug.ts`

Dopo merge: controllo live (es. Cecil / Colosseum):

```bash
curl -sS -o /dev/null -w '%{http_code}\n' 'https://www.hotelsdrop.com/it/hotel/<slug>'
curl -sS 'https://www.hotelsdrop.com/it/hotel/<slug>' | grep -o 'click-[0-9]*-15734767[^"]*'
```

**Definizione di “fatto” (agente):** import Supabase + verify locale **non** bastano. Il batch è completo solo se (1) PR mergiata su `main`, (2) deploy Vercel terminato, (3) CTA hero in prod contiene `url=` verso il path Booking della property (non il CJ generico `is75vpyvpx…`). Prompt utente copia-incolla: [`data/booking-first/PROMPT-BATCH-UTENTE.md`](../data/booking-first/PROMPT-BATCH-UTENTE.md).

### CTA in produzione (`lib/affiliate/cj-booking.ts`)

Per ogni slug, il bottone «prenota su Booking.com» riceve **un solo** href, in questo ordine:

1. **Mint API** — voce in `CJ_MINTED_DEEP_LINK_BY_SLUG` (commissioni sulla property).
2. **Catalogo senza mint** — hop CJ fisso HotelsDrop (`anrdoezrs.net/n9121zw41w3JLKLTOKMOTJLONTSORT?sid=bookinghotelsdrop`; override opzionale `NEXT_PUBLIC_CJ_BOOKING_UNMINTED_FALLBACK_URL`).
3. **Slug senza URL property in mappa** — link CJ generico legacy.

**Mai** ricostruire `clickBase + url=` a runtime per le property in catalogo.

### Duplicati e edge case

- **Stesso URL Booking già in mappa:** enrich segna `booking_url_mapped` → non re-importare; eventualmente solo mint se slug già esiste senza mint.
- **Stesso hotel fisico, altro path Booking:** due slug possibili (es. `hotelcolosseum` vs `colosseum`) — evitare se possibile; non riusare `place_id` Google su seconda riga se collide in DB.
- **Batch grandi:** ~30 URL per messaggio; mint ha pacing ~2,6 s tra chiamate CJ.

Cartella batch: [`data/booking-first/README.md`](../data/booking-first/README.md).

---

## Script legacy (batch urban / città)

| Step | Comando |
|------|---------|
| Singola struttura (manuale JSON) | `enrich-booking-first-manual.mjs` → `import-urban-hotels.mjs` → **`mint-cj-deep-links-from-dataset.mjs`** → `verify-booking-first-dataset.mjs` |
| Pipeline per città | `./scripts/run-urban-3star-pipeline-city.sh "Roma"` (+ mint per dataset) |
| Discover / enrich / describe | `node scripts/batch-urban-3star-30.mjs --discover \| --enrich \| --describe --city …` |
| Mint settimana Supabase | `node scripts/mint-cj-deep-links-supabase-week.mjs` |
| Reset tentativi | `node scripts/reset-urban-3star-skips.mjs --reason no_booking,geo_mancante` |

Config batch urbano: `data/urban-3star-centro-30-config.json` · dataset: `data/urban-3star-30/<città>-dataset.json`

## Esempio JSON manuale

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

## Secret

| Variabile | Ruolo |
|-----------|--------|
| `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Import |
| `CJ_PERSONAL_ACCESS_TOKEN`, `CJ_WEBSITE_PID` | **Mint obbligatorio** |
| `SERPER_API_KEY` | Discover (opzionale) |
| `GEMINI_API_KEY` | Altri flussi descrizioni |
| `GOOGLE_PLACES_API_KEY` | Solo foto Places (opzionale) |

Verifica agente: `node scripts/check-agent-secrets.mjs`
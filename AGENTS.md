<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:cursor-cloud-agent -->
# Cursor Cloud Agent — autonomia operativa

## Architettura (Vercel ≠ database)

| Componente | Ruolo |
|------------|--------|
| **Vercel** | Host del sito Next.js (pagine, API, console admin) |
| **Supabase** | Database PostgreSQL + storage foto (`onboarding_hotels`, `hotel_accounts`) |

Il deploy su Vercel aggiorna solo il **codice**. I dati hotel vanno **scritti su Supabase** via script o console.

## Secret obbligatori (Dashboard Cursor)

Configurare in https://cursor.com/dashboard/cloud-agents → **Secrets**  
Tipo: **Environment Variable** (runtime), scope repo `luzatrade/reversebooking`.

| Variabile | Perché |
|-----------|--------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL progetto Supabase prod |
| `SUPABASE_SERVICE_ROLE_KEY` | Scrittura DB, upload foto, import onboarding |
| `GOOGLE_PLACES_API_KEY` | Import completi (foto, telefono, sito, coordinate) |
| `GEMINI_API_KEY` | Generazione automatica descrizioni SEO (blocchi 35) |

Opzionali: `GOOGLE_PLACES_PHOTOS_KEY`, `RESEND_API_KEY`, `CRON_SECRET`, `GEMINI_MODEL` (default `gemini-2.0-flash`).

**Home — «Confronta i prezzi» (Booking + Expedia via Apify):** non esiste un prodotto Vercel «stay search»; è il flusso `/api/stay-search/compare` + form in homepage.

| Variabile | Dove | Perché |
|-----------|------|--------|
| `APIFY_API_TOKEN` | **Vercel Production** (obbligatorio per il confronto) | 2 actor/run (Booking + Expedia). Senza token → HTTP 503. |
| `STAY_SEARCH_APIFY_CACHE_SECONDS` | Vercel opz. | Default codice **21600** (6h). Non serve crearla se va bene il default. |
| `STAY_SEARCH_APIFY_MAX_ITEMS` | Vercel opz. | Default **28** hotel per canale. |
| CJ (tabella sopra) + Expedia click base | Vercel | Deep link mintati sui CTA in griglia confronto. |

Cloud Agent: aggiungere `APIFY_API_TOKEN` nei Secrets solo se l’agente deve testare il confronto da VM. Verifica prod: `curl -sS "https://www.hotelsdrop.com/api/stay-search/compare?city=Reggio%20Calabria&checkIn=YYYY-MM-DD&checkOut=YYYY-MM-DD&adults=2&rooms=1"` (date ≥ oggi Italia).

**CTA «Viaggia sereno, prenota su Booking.com» (commissioni CJ):** ogni href property-specific deve essere un **deep link CJ** (`clickUrl` Link Search + `url=` property Booking), mai solo `booking.com?aid=` sul CTA.

| Variabile | Perché |
|-----------|--------|
| `CJ_PERSONAL_ACCESS_TOKEN` | CJ Link Search API → `clickUrl` evergreen Booking |
| `CJ_WEBSITE_PID` | PID sito (es. `101940249`) |
| `CJ_BOOKING_CLICK_URL` o `NEXT_PUBLIC_CJ_BOOKING_CLICK_BASE` | Output di `node scripts/sync-cj-booking-click-base.mjs` (obbligatorio in produzione) |

Pipeline import: URL Booking pulito verificato → `node scripts/build-cj-property-deep-link.mjs` → mapping slug → CTA (`createCjDeepLinkForCleanBookingPropertyUrl` in `lib/affiliate/cj-booking.ts`).

## Booking-First (`booking-first`)

Flusso ufficiale: **URL Booking → struttura HotelsDrop → deep link CJ mintato 1× API per hotel → CTA**. Guida: `docs/booking-first-pipeline.md` · batch utente: `data/booking-first/README.md`.

**Regole agente (non negoziabili)**

1. Lista URL utente → `booking-urls-to-dataset.mjs` → **`npm run booking-first:batch -- --file …`** (enrich → import → **mint** → verify).
2. **Mai** considerare completato un hotel senza voce in `lib/affiliate/cj-minted-deep-link-by-slug.ts` (commissioni property = mint; senza mint il CTA usa solo l’hop CJ fisso, non link fabbricati).
3. **Mai** `import-urban-hotels.mjs --skip-cj-deep-link` su batch commissioni utente.
4. PR: commit dataset + `booking-hotel-url-by-slug.ts` + `cj-minted-deep-link-by-slug.ts`; poi spot-check `https://www.hotelsdrop.com/it/hotel/<slug>`.
5. CTA runtime: mint → hop unminted fisso → generico; **no** assembly runtime `clickBase+url=` su property in catalogo.

```bash
# Batch link utente (ordine completo)
npm run booking-first:batch -- --file data/booking-first/manual-user-....json

# Città urbano legacy
./scripts/run-urban-3star-pipeline-city.sh "Bologna"
# Poi mint sul dataset città: mint-cj-deep-links-from-dataset.mjs --file ...
```

Google Indexing API: **non usare per hotel/destinazioni** — Google accetta solo pagine con `JobPosting` o livestream (`BroadcastEvent`). Il cron `/api/cron/google-indexing` è **spento** di default (rimosso da `vercel.json`); non impostare `GOOGLE_INDEXING_CRON_ENABLED=true` salvo pagine supportate. Per Google: `sitemap.xml`, indicizzazione manuale GSC, link interni; per Bing: IndexNow (`/api/cron/indexnow`). Secrets opzionali: `GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON`, `GOOGLE_INDEXING_DAILY_LIMIT`.

`CRON_SECRET` è **obbligatorio in produzione** su Vercel (Settings → Environment Variables) per i cron job, incluso il keep-alive Supabase (`/api/cron/supabase-ping`, ogni 3 giorni via `vercel.json`). Vercel invia `Authorization: Bearer <CRON_SECRET>`; in locale/test anche `?secret=`.

Opzionale Cloud Agent: `SUPABASE_ACCESS_TOKEN` (token personale Supabase) per `supabase projects resume` se il progetto Free va in pausa.

Verifica: `node scripts/check-agent-secrets.mjs`

**Non** mettere secret in `.cursor/environment.json` (è nel repo in chiaro).

## Descrizioni SEO automatiche (Gemini API)

Con `GEMINI_API_KEY` + Supabase:

```bash
npm run gemini:probe
node scripts/generate-block-descriptions-gemini.mjs --block 011 --import
node scripts/run-seo-description-block.mjs --from 011 --to 015
```

Flusso: legge `data/missing-descriptions/blocks/block-NNN.json` → Gemini (1 hotel/chiamata) → validazione → `data/gemini-responses/block-NNN-updates.json` → import Supabase + `seo_indexable`.

## Cosa fare l'agente quando ha i secret

Import onboarding completi (foto + email + mappa):

```bash
node scripts/check-agent-secrets.mjs
npm run import:italy-premier-hotels          # batch da JSON
node scripts/import-onboarding-hotels-batch.mjs --file data/regina-canada-hotels-4.json --manual --placeholder-photo
```

Migrations SQL: preferire `supabase db push` o eseguire file in `supabase/migrations/` se il CLI è linkato; altrimenti fornire SQL idempotente all'utente solo se i secret Supabase mancano.

## Cosa NON chiedere all'utente se i secret ci sono

- Eseguire SQL manualmente su Supabase SQL Editor
- Lanciare script import dal PC locale
- Copiare chiavi API

Procedere in autonomia: import, seed, verifica console, commit, merge, deploy.

## Bridge n8n ↔ Cursor (coda handoff)

n8n **non** è accessibile direttamente. Il bridge è l’API HotelsDrop + coda `admin_audit_log`.

| Direzione | Come |
|-----------|------|
| n8n → Cursor | POST `.../n8n-descriptions?secret=CRON` (senza `publish=true`) → coda |
| Cursor → n8n | Secret `N8N_WEBHOOK_URL` + `npm run n8n:trigger` |
| Cursor legge coda | `npm run n8n:list-pending` |
| Publish dopo ok utente | `npm run n8n:publish-approved -- --queue-id <uuid>` |

Guida setup: `data/n8n/CURSOR-BRIDGE.md`

**Regola:** mai pubblicare senza approvazione utente («ok inserisci»).

## Cosa chiedere all'utente solo se i secret mancano

Indicare **una sola volta** di aggiungere i secret nel dashboard Cursor (lista sopra), poi riavviare l'agent run.

## Supabase Free — keep-alive e resilienza SEO

Progetto prod: `tavbgqcsizqdceobauli` (org reversebooking, piano Free). Dopo ~7 giorni senza query il progetto va in **Paused** → homepage/destinazioni/schede hotel rischiano HTTP 500.

| Azione | Dettaglio |
|--------|-----------|
| **Keep-alive automatico** | `GET/POST /api/cron/supabase-ping` — query leggera + count `onboarding_hotels`; cron Vercel `0 7 */3 * *` (ogni 3 giorni, 07:00 UTC) |
| **Secret Vercel** | `CRON_SECRET` obbligatorio; Vercel Cron passa header `Authorization: Bearer …` |
| **Graceful degradation** | Pagine pubbliche (homepage, destinazioni, hotel) non devono restituire 500 se Supabase è down — vedi PR resilience su `main` |
| **Resume manuale** | Dashboard Supabase → Resume; opzionale agente con `SUPABASE_ACCESS_TOKEN` |

Test manuale (con secret configurato):

```bash
curl -sS -H "Authorization: Bearer $CRON_SECRET" "https://www.hotelsdrop.com/api/cron/supabase-ping"
```

AEO/GEO audit manuale (prompt library, nessuna API):

```bash
npm run aeo:prompts
npm run seo:indexnow-entity   # dopo cambi copy entity (cos'è, glossario, vs-ota)
```

Vedi `docs/AEO-PLAYBOOK.md`.
<!-- END:cursor-cloud-agent -->

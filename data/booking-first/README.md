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

## Prompt utente (copia-incolla)

Template completo per chat agente: **[PROMPT-BATCH-UTENTE.md](./PROMPT-BATCH-UTENTE.md)**.

## Regole che non si saltano

1. **Mai** `import-urban-hotels.mjs --skip-cj-deep-link` su batch utente.
2. **Sempre** `mint-cj-deep-links-from-dataset.mjs` dopo import (commissioni property = file `CJ_MINTED_DEEP_LINK_BY_SLUG`).
3. **Sempre** `verify-booking-first-dataset.mjs` prima del merge.
4. CTA live: mint API → se manca mint, hop CJ fisso (`sid=bookinghotelsdrop`); **mai** link property ricostruiti a runtime.
5. **Definizione di “fatto”:** batch **non** completato finché la PR è **mergiata su `main`** e Vercel ha deployato. Solo Supabase aggiornato → CTA hero può restare **generico** (`lib/affiliate/cj-booking.ts` legge le mappe dal codice deployato).
6. Dopo merge + deploy: verifica CTA hero in prod — `url=` deve puntare al path Booking della property:

   ```bash
   curl -sS "https://www.hotelsdrop.com/it/hotel/<slug>" | grep -oE 'click-101940249[^"]+edition[^"]+' | head -1
   ```

   Segnale generico (da correggere): `kqzyfj.com/is75vpyvpxCEDEMHDFHMCEKGKDDLI` senza `url=https%3A%2F%2Fwww.booking.com%2Fhotel%2F…` nel CTA principale sotto il titolo.

## Naming batch

`manual-user-YYYYMMDD-batchN.json` oppure `manual-user-list-30-<tema>.json`
# Prompt riutilizzabile — batch Booking-First (utente → agente)

Copia il blocco sotto in chat (Cloud Agent / Cursor), sostituisci `[…]` e compila la tabella URL.

```
Batch Booking-First HotelsDrop — [NOME_BATCH / città]

Regole dati (obbligatorie):
- Solo URL Booking.com verificati da me (incollo sotto). Non inventare voti, indirizzi o amenities non presenti nel mio messaggio.
- Se un nome Booking è ambiguo (es. "London"), usa indirizzo dalla scheda Booking o chiedimi prima di pubblicare geo/foto sbagliate.
- Copy IT/EN: solo fatti da me + indirizzo/area verificati; niente punteggi recensioni se non li ho forniti.

Pipeline (ordine obbligatorio, vedi docs/booking-first-pipeline.md):
1) Crea `data/booking-first/[nome-batch].json` con `source: user_booking_urls`.
2) `npm run booking-first:batch -- --file data/booking-first/[file].json --places`
   - Mai `import-urban-hotels.mjs --skip-cj-deep-link`.
3) CJ deep link solo da CJ Link Search API → `mint-cj-deep-links-from-dataset.mjs` (1 mint per slug nuovo).
4) `verify-booking-first-dataset.mjs` deve passare (mappa Booking + mint per ogni slug importato).
5) Se la struttura esiste già in catalogo: aggiorna URL Booking canonico + mint CJ, non duplicare la scheda.
6) Places: region US/GB/FR/MC/AE/MV corretta (`enrich-onboarding-slug-from-places.mjs`); se Places non matcha il nome Booking, correggi manualmente o foto Booking (bstatic) / placeholder città — mai foto di altro POI.
7) Import Supabase + `seo_indexable` (foto + indirizzo).

Git / deploy (obbligatorio per CTA non generico):
8) Branch `cursor/[nome]-6b56`, commit dataset + booking-hotel-url-by-slug.ts + cj-minted-deep-link-by-slug.ts.
9) PR su main; attendi CI verde.
10) Mergia la PR su main (oppure scrivi «mergia #NNN») — senza merge il sito resta con CJ generico (es. kqzyfj.com/is75vpyvpx…) anche se Supabase è aggiornato.
11) Dopo deploy Vercel: verifica in produzione che il CTA hero «Viaggia sereno, prenota su Booking.com» contenga click-101940249 con url= verso il path Booking della property, non la homepage Booking generica.

Deliverable in risposta:
- Link IT schede HotelsDrop
- Link PR + conferma merge/deploy
- Tabella slug → URL Booking → deep link CJ property-specific
- Note su correzioni geo/foto

Elenco strutture (URL canonici Booking):

| # | Nome | Città/area | URL Booking |
|---|------|------------|-------------|
| 1 | … | … | https://www.booking.com/hotel/... |

Dettagli testuali (amenities, zone) — solo ciò che scrivo io:

[incolla snippet]

[opzionale] «mergia la PR appena CI è verde»
```

## Versione breve

```
Import batch Booking-First: elenco URL verificati sotto; pipeline completa batch+places+mint CJ API+verify; PR con mappe affiliate; mergia su main quando CI verde; verifica CTA hero non generico in prod. [tabella URL]
```
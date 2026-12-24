# Batch 001 — audit URL Booking (post remint CJ `sid`)

Generato dopo remint **100** slug (`data/cj-remint-sid/batch-001.json`, PR #230).  
Tool: `node scripts/validate-booking-property-urls.mjs --file data/cj-remint-sid/batch-001.json --out data/cj-remint-sid/batch-001-audit.json`

## Sintesi probe automatico

| Esito | Conteggio | Nota |
|--------|-----------|------|
| `probe_inconclusive` | 83 | Booking spesso risponde HTTP 202 senza HTML hotel al bot |
| `slug_path_mismatch` | 17 | Path Booking ≠ slug HotelsDrop — **non implica hotel sbagliato** |
| `booking_404` | 0 | Il probe non ha confermato 404 in batch (limitazioni bot) |
| `ok` | 0 | Nessuna pagina con schema Hotel nel HTML scaricato |

## Caso confermato e corretto

- **Albergo Minuetto** — URL inventato `…/albergo-minuetto-adria.it.html` → 404; corretto in `…/albergo-minuetto.it.html` (PR #231).

## I 17 `slug_path_mismatch` — interpretazione

Molti sono **slug legacy su Booking** dopo rebrand o nomi commerciali diversi. Spot check manuale:

| Slug HotelsDrop | Path Booking | Verifica |
|-----------------|--------------|----------|
| `38-aira-hotels-palermo` | `moderno-gestione-gesa` | OK — pagina = 38 Aira / Moderno |
| `939-hotel-roma` | `marcusroma` | OK — 939 Hotel Roma |

Gli altri 15 meritano controllo spot (link su scheda HD) prima di “fissare” l’URL; **non** vanno esclusi dal remint solo per mismatch.

Serper (`--serper-suggest`) non disponibile in agent (crediti): nessun suggerimento automatico alternativo.

## Rischio “echo guess” (slug = path Booking)

43 slug nel batch hanno **path Booking normalizzato = slug HD** (pattern tipico import block-guess). La maggior parte è plausibile; Minuetto era lo stesso pattern ma URL inesistente su Booking. Per batch successivi:

1. Eseguire validate (+ campione manuale su echo-exact ad alto rischio).
2. Remint batch con **`--preflight`** (salta solo `booking_404` / URL mancante).

## Gate batch 002 (comando)

```bash
# 1) Lista candidati (dry-run)
node scripts/remint-cj-per-hotel-sid-batch.mjs --limit 100 --offset 100 --batch batch-002 --dry-run

# 2) Opzionale: audit file dei 100 candidati (slug list da step 1 → --slugs o file temporaneo)

# 3) Remint con probe pre-mint (salta 404 confermati)
node scripts/remint-cj-per-hotel-sid-batch.mjs --limit 100 --offset 100 --batch batch-002 --preflight
```

Coda remint residua stimata: ~**862** slug con `sid=bookinghotelsdrop` dopo batch 001.
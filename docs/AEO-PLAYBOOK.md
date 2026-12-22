# AEO / GEO playbook — HotelsDrop

Operational checklist aligned with Google AI guidance, Ahrefs AEO, and Princeton GEO research. **Layout unchanged** — citability lives in visible HTML, schema, and off-site consistency.

## Brand boilerplate (use verbatim in PR, partner pages, bios)

**IT:** HotelsDrop è un marketplace italiano di reverse booking: il viaggiatore pubblica una richiesta di soggiorno gratuita e hotel, B&B e appartamenti rispondono con offerte dirette personalizzate — zero commissione di prenotazione per chi viaggia. Operato da FINEHOST (P.IVA 03324910805). https://www.hotelsdrop.com

**EN:** HotelsDrop is an Italian reverse booking marketplace: travellers publish one free stay request and hotels, B&Bs and apartments reply with direct personalised offers — no booking commission for travellers. Operated by FINEHOST (VAT 03324910805). https://www.hotelsdrop.com

## Canonical URLs to cite

| Page | Path |
|------|------|
| About | `/cos-e-hotelsdrop` |
| Glossary | `/glossario` |
| Reverse booking vs OTA | `/reverse-booking-vs-ota` |
| For properties (B2B) | `/per-le-strutture` |
| Booking.com offers | `/offerte-booking` |
| llms.txt | `/llms.txt` |

## On-site (already in codebase)

- `CitationBlock` + catalog metrics from Supabase (`fetchLlmsCatalogStats`)
- `Organization` JSON-LD + `sameAs` (LinkedIn, Facebook)
- Destination hub intros: reverse-booking lead sentence (no UI moves)
- Monthly: bump `AEO_ENTITY_LAST_UPDATED` in `lib/seo/aeo-brand.ts` when facts/copy change

## Off-site (required to fix LLM hallucinations)

1. Repeat the boilerplate on LinkedIn company page, press releases.
2. **Email partner/onboarding:** footer AEO in `lib/notifications/email-layout.ts` (`partnerEmailAeoBlurbHtml`) — attivo su notifiche richieste e registrazione.
3. Trade press: invia `docs/pr/articolo-ospite-reverse-booking.md` (testo + pitch); pubblicazione manuale sulla redazione.
3. Do not claim Wikidata/Wikipedia until notability criteria are met — use consistent third-party listings instead.

## Measurement

```bash
npm run aeo:prompts
npm run aeo:prompts -- --locale it
```

Run each prompt on Google (AI Overview if shown), Perplexity, ChatGPT (browse), Copilot. Log: cited URL, brand mention, factual errors.

## IndexNow after entity copy changes

```bash
npm run seo:indexnow-entity
```
# Gemini — URL Booking.com per strutture HotelsDrop

Sei un ricercatore accurato. Per ogni struttura italiana nell’elenco devi trovare la **pagina ufficiale dell’hotel su Booking.com** (dominio `booking.com` o `www.booking.com`).

## Regole

1. **Output:** JSON array; ogni elemento: `id` (UUID da input), `booking_com_url` (string o `null`), opzionale `booking_match_note`.
2. **URL pulito:** solo schema + host + path fino a `.html` (es. `https://www.booking.com/hotel/it/nome-struttura-citta.it.html`). **Niente** query `aid`, `label`, `sid`, `checkin`, ecc.
3. **Match:** stesso nome commerciale (tollera B&B, Rooms, Hotel) e stessa città/indirizzo. In caso di dubbio → `null` e nota (es. "omonimo a Milano").
4. **Non inventare:** se non c’è listing Booking verificabile → `null`.
5. **Non usare** solo l’ipotesi `booking_url_guess`: va **verificata** su Booking (o fonte affidabile).
6. Lingua path Italia: preferisci `/hotel/it/...` quando esiste.

## Esempio riga output

```json
{
  "id": "142be37a-7cb5-4485-a0fe-9198d0511980",
  "booking_com_url": "https://www.booking.com/hotel/it/garibaldi-rooms-reggio-calabria.it.html",
  "booking_match_note": "Via Caprera 20, Reggio Calabria"
}
```

Dopo il batch, l’agente HotelsDrop userà CJ API (Link Search + Evergreen) per creare i deep link affiliati e salvarli per slug.

## Batch 114 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Residence Moulin
- **id:** `3e240aeb-c8cb-4f19-9d5c-cca82f0a460b`
- **source:** onboarding
- **slug:** `residence-moulin-aymavilles`
- **città:** Aymavilles
- **indirizzo:** Frazione Moulins, 66, 11010 Aymavilles AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-moulin-aymavilles
- **sito:** https://residencemoulin.holiduhost.com/
- **Google Maps:** https://maps.google.com/?cid=5575425887008090652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-moulin-aymavilles.it.html

### 2. Cascina Via Piane Azeglio
- **id:** `9fc8fc4f-0792-48a7-b5ea-db1fcbb3500d`
- **source:** onboarding
- **slug:** `cascina-via-piane-azeglio-azeglio`
- **città:** Azeglio
- **indirizzo:** Via Piane, 78 bis, 10010 Azeglio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-via-piane-azeglio-azeglio
- **sito:** https://abnb.me/syUa5MbAyCb
- **Google Maps:** https://maps.google.com/?cid=10763082081356592944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-via-piane-azeglio-azeglio.it.html

### 3. Country House - Residenza di Campagna Fuori Porta d'Azeglio
- **id:** `4709c3fb-3f1d-4d63-8989-3a771348fed4`
- **source:** onboarding
- **slug:** `country-house-residenza-di-campagna-fuori-porta-azeglio`
- **città:** Azeglio
- **indirizzo:** Via Roma, 1 bis, 10010 Azeglio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-residenza-di-campagna-fuori-porta-azeglio
- **sito:** http://www.fuoriportadazeglio.com/
- **Google Maps:** https://maps.google.com/?cid=10973049817131691751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-residenza-di-campagna-fuori-porta-azeglio.it.html

### 4. Il Giardino dei Semplici
- **id:** `1a1ee1be-7132-49ec-9a52-673978c8a100`
- **source:** onboarding
- **slug:** `il-giardino-dei-semplici-azeglio`
- **città:** Azeglio
- **indirizzo:** Via Roma, 78, 10010 Azeglio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-dei-semplici-azeglio
- **sito:** http://www.giardinodeisemplici.com/
- **Google Maps:** https://maps.google.com/?cid=10909411673011475455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-dei-semplici-azeglio.it.html

### 5. B&B Lanterna delle Fate
- **id:** `af7aac0c-2d7b-441e-bba9-af658db48a4f`
- **source:** onboarding
- **slug:** `b-b-lanterna-delle-fate-azzano-d-asti`
- **città:** Azzano d'Asti
- **indirizzo:** Via Montemarzo, 26, 14030 Azzano d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lanterna-delle-fate-azzano-d-asti
- **sito:** https://lanternadellefate.com/
- **Google Maps:** https://maps.google.com/?cid=16111368072073596181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lanterna-delle-fate-azzano-d-asti.it.html

### 6. B&B Locanda dei fiori
- **id:** `6570fd8b-24e2-4e8e-b116-050fb3519806`
- **source:** onboarding
- **slug:** `b-b-locanda-dei-fiori-azzano-d-asti`
- **città:** Azzano d'Asti
- **indirizzo:** Via Montemarzo, 2, 14030 Azzano d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-locanda-dei-fiori-azzano-d-asti
- **sito:** http://www.beblocandadeifiori.com/
- **Google Maps:** https://maps.google.com/?cid=13242853593091332849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-locanda-dei-fiori-azzano-d-asti.it.html

### 7. Il Fiordaliso
- **id:** `dad54008-59ab-4491-848d-a456eed5eb8e`
- **source:** onboarding
- **slug:** `il-fiordaliso-azzano-d-asti`
- **città:** Azzano d'Asti
- **indirizzo:** Via de Pianca, 14030 Azzano d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-fiordaliso-azzano-d-asti
- **sito:** http://www.agriturismoilfiordaliso.it/
- **Google Maps:** https://maps.google.com/?cid=1307477310030233260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-fiordaliso-azzano-d-asti.it.html

### 8. Albergo Ristorante AL PORTICO
- **id:** `eac78b27-1076-4e24-90ff-664562bf69a6`
- **source:** onboarding
- **slug:** `albergo-ristorante-al-portico-azzano-decimo`
- **città:** Azzano Decimo
- **indirizzo:** Via Zuiano, 14, 33082 Azzano Decimo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-al-portico-azzano-decimo
- **sito:** http://www.albergoalportico.com/
- **Google Maps:** https://maps.google.com/?cid=8468788952851341394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-al-portico-azzano-decimo.it.html

### 9. B&B La Barchessa
- **id:** `197d288e-197f-4e9c-b06c-6798310e545a`
- **source:** onboarding
- **slug:** `b-b-la-barchessa-azzano-decimo`
- **città:** Azzano Decimo
- **indirizzo:** Via S. Pietro in Piagno, 4, 33082 Azzano Decimo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-barchessa-azzano-decimo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3613628615049032674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-barchessa-azzano-decimo.it.html

### 10. Ca' Muliner
- **id:** `3a119941-cedd-4d74-8dd5-81d122a9da3d`
- **source:** onboarding
- **slug:** `ca-muliner-azzano-decimo`
- **città:** Azzano Decimo
- **indirizzo:** Via Colle, 22, 33082 Azzano Decimo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-muliner-azzano-decimo
- **sito:** https://www.camuliner.com/
- **Google Maps:** https://maps.google.com/?cid=9425994214508055450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-muliner-azzano-decimo.it.html

### 11. Camere da Mirna di Claudio Piccolo
- **id:** `37d29486-8a51-48f2-b252-5b71ffb95a2b`
- **source:** onboarding
- **slug:** `camere-da-mirna-di-claudio-piccolo-azzano-decimo`
- **città:** Azzano Decimo
- **indirizzo:** Via Italia, 33083 Villotta PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-da-mirna-di-claudio-piccolo-azzano-decimo
- **sito:** http://www.cameredamirna.it/
- **Google Maps:** https://maps.google.com/?cid=10290410429576430760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-da-mirna-di-claudio-piccolo-azzano-decimo.it.html

### 12. Ch Hotel Decimo Massimo
- **id:** `f82dd672-876d-47a2-a856-de25dcc871c1`
- **source:** onboarding
- **slug:** `ch-hotel-decimo-massimo-azzano-decimo`
- **città:** Azzano Decimo
- **indirizzo:** Via Don Bosco, 3, 33082 Azzano Decimo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ch-hotel-decimo-massimo-azzano-decimo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7826251729302879745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ch-hotel-decimo-massimo-azzano-decimo.it.html

### 13. Hotel Ristorante Prata Verde
- **id:** `c55a6783-49f0-4170-8443-8993d19a91fb`
- **source:** onboarding
- **slug:** `hotel-ristorante-prata-verde-azzano-decimo`
- **città:** Azzano Decimo
- **indirizzo:** Via Angelo Dino de Carli, 42, 33080 Prata di Pordenone PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-prata-verde-azzano-decimo
- **sito:** http://www.prataverde.it/
- **Google Maps:** https://maps.google.com/?cid=3204869254196761627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-prata-verde-azzano-decimo.it.html

### 14. B&B Aeroporto
- **id:** `24e9fb2e-90ef-4112-a2df-188f2298c28e`
- **source:** onboarding
- **slug:** `b-b-aeroporto-azzano-san-paolo`
- **città:** Azzano San Paolo
- **indirizzo:** Piazza IV Novembre, 22, 24052 Azzano San Paolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aeroporto-azzano-san-paolo
- **sito:** https://www.airportrooms.it/it
- **Google Maps:** https://maps.google.com/?cid=11115107237472274309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aeroporto-azzano-san-paolo.it.html

### 15. Bonne Nuit Guest House - Airport Orio al Serio BGY
- **id:** `17b7688f-7e6e-44ac-a6ff-bce28940db72`
- **source:** onboarding
- **slug:** `bonne-nuit-guest-house-airport-orio-al-serio-bgy-azzano-san-paolo`
- **città:** Azzano San Paolo
- **indirizzo:** Via Cascina Portichetto, 3B, 24052 Azzano San Paolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bonne-nuit-guest-house-airport-orio-al-serio-bgy-azzano-san-paolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6663369624577530544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bonne-nuit-guest-house-airport-orio-al-serio-bgy-azzano-san-paolo.it.html

### 16. Casa Leonardo Airport
- **id:** `8dc66fb6-97a8-4c09-a50d-39f4939a90b4`
- **source:** onboarding
- **slug:** `casa-leonardo-airport-azzano-san-paolo`
- **città:** Azzano San Paolo
- **indirizzo:** Viale Trieste, 29, 24052 Azzano San Paolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-leonardo-airport-azzano-san-paolo
- **sito:** http://www.casaleonardoairport.com/
- **Google Maps:** https://maps.google.com/?cid=176462757710686636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-leonardo-airport-azzano-san-paolo.it.html

### 17. Elements B&B
- **id:** `e1cc5450-7b71-46ca-b8b5-c66c7a70d21e`
- **source:** onboarding
- **slug:** `elements-b-b-azzano-san-paolo`
- **città:** Azzano San Paolo
- **indirizzo:** Piazza F.lli Piacentini, 16, 24052 Azzano San Paolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elements-b-b-azzano-san-paolo
- **sito:** http://www.elementsbeb.com/
- **Google Maps:** https://maps.google.com/?cid=5934009395833002618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elements-b-b-azzano-san-paolo.it.html

### 18. Hotel Cascata
- **id:** `8752fb34-2380-4842-967e-c53401778519`
- **source:** onboarding
- **slug:** `hotel-cascata-azzano-san-paolo`
- **città:** Azzano San Paolo
- **indirizzo:** Viale Trieste, 28, 24052 Azzano San Paolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cascata-azzano-san-paolo
- **sito:** https://www.hotelcascata.it/
- **Google Maps:** https://maps.google.com/?cid=5348645965268291612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cascata-azzano-san-paolo.it.html

### 19. Like Home - Boutique Hotel Bergamo
- **id:** `02688344-ef23-4a19-b195-227496515552`
- **source:** onboarding
- **slug:** `like-home-boutique-hotel-bergamo-azzano-san-paolo`
- **città:** Azzano San Paolo
- **indirizzo:** Via Giacomo Leopardi, 1, 24052 Azzano San Paolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/like-home-boutique-hotel-bergamo-azzano-san-paolo
- **sito:** http://www.like-home.it/
- **Google Maps:** https://maps.google.com/?cid=8461723674145512708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/like-home-boutique-hotel-bergamo-azzano-san-paolo.it.html

### 20. Little House Leonardo Airport
- **id:** `82a95840-9d8e-4d6c-95fd-548ce2c21cf5`
- **source:** onboarding
- **slug:** `little-house-leonardo-airport-azzano-san-paolo`
- **città:** Azzano San Paolo
- **indirizzo:** Via Galileo Galilei, 1, 24052 Azzano San Paolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/little-house-leonardo-airport-azzano-san-paolo
- **sito:** https://casaleonardoairport.com/
- **Google Maps:** https://maps.google.com/?cid=8039338789849460305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/little-house-leonardo-airport-azzano-san-paolo.it.html

### 21. VILLAFIORE
- **id:** `51a31eff-5614-4834-abfd-060348a4de23`
- **source:** onboarding
- **slug:** `villafiore-azzano-san-paolo`
- **città:** Azzano San Paolo
- **indirizzo:** Via Giosuè Carducci, 21, 24052 Azzano San Paolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villafiore-azzano-san-paolo
- **sito:** https://villafiore.bb-floridiataormina.com/
- **Google Maps:** https://maps.google.com/?cid=1015339559820695767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villafiore-azzano-san-paolo.it.html

### 22. Ermo Colle
- **id:** `624a6288-86e9-42e7-9d1a-088932ffb370`
- **source:** onboarding
- **slug:** `ermo-colle-azzate`
- **città:** Azzate
- **indirizzo:** Via Giacomo Leopardi, 31, 21022 Azzate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ermo-colle-azzate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13068978107597379576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ermo-colle-azzate.it.html

### 23. Hotel Locanda Dei Mai Intees
- **id:** `8ee646da-5cfe-46da-ac6d-e3dacc4c9a7c`
- **source:** onboarding
- **slug:** `hotel-locanda-dei-mai-intees-azzate`
- **città:** Azzate
- **indirizzo:** Via Monte Grappa, 22, 21022 Azzate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-locanda-dei-mai-intees-azzate
- **sito:** http://www.mai-intees.it/
- **Google Maps:** https://maps.google.com/?cid=2256536638850728829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-locanda-dei-mai-intees-azzate.it.html

### 24. Appartamenti del Vecchio Convento
- **id:** `4a2f9403-d02c-4229-b104-b522090a2f37`
- **source:** onboarding
- **slug:** `appartamenti-del-vecchio-convento-azzio`
- **città:** Azzio
- **indirizzo:** Via Guglielmo Marconi, 17, 21030 Azzio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-del-vecchio-convento-azzio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12621325854390803008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-del-vecchio-convento-azzio.it.html

### 25. B&B LA CORTE DEL POETA
- **id:** `0f4bad5a-5adb-4627-9ac6-ba983dcdd8e0`
- **source:** onboarding
- **slug:** `b-b-la-corte-del-poeta-azzio`
- **città:** Azzio
- **indirizzo:** Via Sant'Antonio, 21030 Arcumeggia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-del-poeta-azzio
- **sito:** https://la-corte-del-poeta.italyfun.top/
- **Google Maps:** https://maps.google.com/?cid=8979570422824820727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-del-poeta-azzio.it.html

### 26. Locanda del Pittore
- **id:** `d414fff3-ac07-4cfd-98ce-b3cbd9cd92f1`
- **source:** onboarding
- **slug:** `locanda-del-pittore-azzio`
- **città:** Azzio
- **indirizzo:** Via Malcotti, 1, 21030 Arcumeggia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-pittore-azzio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8153241132272153113&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-pittore-azzio.it.html

### 27. Albergo Brescia
- **id:** `a413f59a-8e06-4014-94bf-993f53a39a8c`
- **source:** onboarding
- **slug:** `albergo-brescia-azzone`
- **città:** Azzone
- **indirizzo:** Piazza Giustizia, 6, 24020 Vilminore BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-brescia-azzone
- **sito:** http://www.albergobresciavilminore.it/
- **Google Maps:** https://maps.google.com/?cid=2439184780790033496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-brescia-azzone.it.html

### 28. Hotel Alpino Ristorante
- **id:** `e59270e4-6b41-480e-99e6-df47ccbb6df3`
- **source:** onboarding
- **slug:** `hotel-alpino-ristorante-azzone`
- **città:** Azzone
- **indirizzo:** Via Cantoniera, 7, 24020 Passo della Presolana BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alpino-ristorante-azzone
- **sito:** http://www.hotelalpinopresolana.com/
- **Google Maps:** https://maps.google.com/?cid=18220484590807216584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alpino-ristorante-azzone.it.html

### 29. Hotel Gioan
- **id:** `6a227bad-0580-4492-8168-9cb11f22adaf`
- **source:** onboarding
- **slug:** `hotel-gioan-azzone`
- **città:** Azzone
- **indirizzo:** Via Onorevole T. Pacati, 91, 24020 Lizzola BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gioan-azzone
- **sito:** https://www.hotelgioan.it/
- **Google Maps:** https://maps.google.com/?cid=6816198101290080514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gioan-azzone.it.html

### 30. Albergo Ristorante del Ponte
- **id:** `b6a3d68e-84ab-4b73-8795-9b6cd51a1979`
- **source:** onboarding
- **slug:** `albergo-ristorante-del-ponte-baceno`
- **città:** Baceno
- **indirizzo:** Frazione Piedilago, 3, 28866 Piedilago VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-del-ponte-baceno
- **sito:** http://www.delponte.it/
- **Google Maps:** https://maps.google.com/?cid=5198839296177833032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-del-ponte-baceno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

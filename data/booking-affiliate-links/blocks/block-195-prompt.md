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

## Batch 195 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Casa Bellodi
- **id:** `a1da6c49-1987-40e2-b34a-ccdd28520af5`
- **source:** onboarding
- **slug:** `casa-bellodi-borgo-mantovano`
- **città:** Borgo Mantovano
- **indirizzo:** Via II Giugno, 37, 41016 Novi di Modena MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-bellodi-borgo-mantovano
- **sito:** https://www.casabellodi.it/
- **Google Maps:** https://maps.google.com/?cid=18015736085016493451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-bellodi-borgo-mantovano.it.html

### 2. Agriturismo Sacchiafarm
- **id:** `b1a6cf00-61d4-4ef5-a1af-e20b10cbcce3`
- **source:** onboarding
- **slug:** `agriturismo-sacchiafarm-borgo-pace`
- **città:** Borgo Pace
- **indirizzo:** Località Sacchia, 61040 Borgo Pace PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sacchiafarm-borgo-pace
- **sito:** http://www.sacchiafarm.it/
- **Google Maps:** https://maps.google.com/?cid=11020833276860820484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sacchiafarm-borgo-pace.it.html

### 3. Antica Locanda La Diligenza
- **id:** `791ac597-56aa-406d-bba3-e98d258c1383`
- **source:** onboarding
- **slug:** `antica-locanda-la-diligenza-borgo-pace`
- **città:** Borgo Pace
- **indirizzo:** Piazza del Pino, 9, 61040 Borgo Pace PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-locanda-la-diligenza-borgo-pace
- **sito:** http://www.anticalocandaladiligenza.it/
- **Google Maps:** https://maps.google.com/?cid=5413792922701152239&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-locanda-la-diligenza-borgo-pace.it.html

### 4. Bed and Breakfast Quiete sul Meta
- **id:** `6a68d3bd-75d1-40f9-9dc0-43ac6f5047ca`
- **source:** onboarding
- **slug:** `bed-and-breakfast-quiete-sul-meta-borgo-pace`
- **città:** Borgo Pace
- **indirizzo:** Via Papa Clemente XIV, 4, 61040 Borgo Pace PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-quiete-sul-meta-borgo-pace
- **sito:** http://www.quietesulmeta.com/
- **Google Maps:** https://maps.google.com/?cid=2138351007090728853&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-quiete-sul-meta-borgo-pace.it.html

### 5. ValdericArte creative residence
- **id:** `32c9e9a7-9c56-40d2-81d4-dfcd3ae2e22c`
- **source:** onboarding
- **slug:** `valdericarte-creative-residence-borgo-pace`
- **città:** Borgo Pace
- **indirizzo:** Località Valderica, 08, 61040 Lamoli PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/valdericarte-creative-residence-borgo-pace
- **sito:** http://www.valdericarte.com/
- **Google Maps:** https://maps.google.com/?cid=15913652154587462041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/valdericarte-creative-residence-borgo-pace.it.html

### 6. Agriturismo Il Castagno
- **id:** `8fe7d8d1-e8c6-445f-877d-45b11b16c793`
- **source:** onboarding
- **slug:** `agriturismo-il-castagno-borgo-priolo`
- **città:** Borgo Priolo
- **indirizzo:** Località Biancanigi, 12, 27040 Borgo Priolo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-castagno-borgo-priolo
- **sito:** http://www.agriturismoilcastagno.it/
- **Google Maps:** https://maps.google.com/?cid=8007851983236194948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-castagno-borgo-priolo.it.html

### 7. B&B Casa Percivalle
- **id:** `85494701-77df-4925-a754-cf9c9386c757`
- **source:** onboarding
- **slug:** `b-b-casa-percivalle-borgo-priolo`
- **città:** Borgo Priolo
- **indirizzo:** Località Casa Percivalle, 1, 27040 Casa Percivalle PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-percivalle-borgo-priolo
- **sito:** https://www.casapercivalle.com/
- **Google Maps:** https://maps.google.com/?cid=85011748715091165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-percivalle-borgo-priolo.it.html

### 8. Torrazzetta Natural Winery Agriturismo
- **id:** `3e0f4424-f1db-4e01-a106-e37213c14694`
- **source:** onboarding
- **slug:** `torrazzetta-natural-winery-agriturismo-borgo-priolo`
- **città:** Borgo Priolo
- **indirizzo:** Loc. Torrazzetta, 1, 27040 Borgo Priolo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torrazzetta-natural-winery-agriturismo-borgo-priolo
- **sito:** http://www.torrazzetta.com/
- **Google Maps:** https://maps.google.com/?cid=16930310168644894845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torrazzetta-natural-winery-agriturismo-borgo-priolo.it.html

### 9. B&B Giravento
- **id:** `28fed7d2-c65e-441b-b1c3-913508b1c40b`
- **source:** onboarding
- **slug:** `b-b-giravento-borgo-san-dalmazzo`
- **città:** Borgo San Dalmazzo
- **indirizzo:** Via Monte Carbonet, 39, 12011 Borgo San Dalmazzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giravento-borgo-san-dalmazzo
- **sito:** https://www.giraventobsd.com/
- **Google Maps:** https://maps.google.com/?cid=12168960971981770401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giravento-borgo-san-dalmazzo.it.html

### 10. B&B La Piazzetta Del Borgo
- **id:** `92a1f3f7-005f-4bd4-9782-e8a4215aaa31`
- **source:** onboarding
- **slug:** `b-b-la-piazzetta-del-borgo-borgo-san-dalmazzo`
- **città:** Borgo San Dalmazzo
- **indirizzo:** Piazza Falcone e Borsellino, 2, 12011 Borgo San Dalmazzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-piazzetta-del-borgo-borgo-san-dalmazzo
- **sito:** http://www.lapiazzettadelborgo.com/
- **Google Maps:** https://maps.google.com/?cid=5196802862142285655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-piazzetta-del-borgo-borgo-san-dalmazzo.it.html

### 11. B&B Villa Rina
- **id:** `68e70e51-b212-4c5e-8e2c-854595a3161f`
- **source:** onboarding
- **slug:** `b-b-villa-rina-borgo-san-dalmazzo`
- **città:** Borgo San Dalmazzo
- **indirizzo:** Via Madonna del Campo, 19, 12011 Borgo San Dalmazzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-rina-borgo-san-dalmazzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2991075638199916114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-rina-borgo-san-dalmazzo.it.html

### 12. Il melograno
- **id:** `9dfbefe9-7c2b-411c-8d2a-e0d30044fe44`
- **source:** onboarding
- **slug:** `il-melograno-borgo-san-dalmazzo`
- **città:** Borgo San Dalmazzo
- **indirizzo:** Via Dalmazzo Grasso, 6, 12011 Borgo San Dalmazzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-melograno-borgo-san-dalmazzo
- **sito:** https://www.ilmelograno.cuneo.it/
- **Google Maps:** https://maps.google.com/?cid=10540557155949363034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-melograno-borgo-san-dalmazzo.it.html

### 13. Le Lanterne
- **id:** `6dc371e7-204d-4774-a9fa-0538d3f0a39c`
- **source:** onboarding
- **slug:** `le-lanterne-borgo-san-dalmazzo`
- **città:** Borgo San Dalmazzo
- **indirizzo:** S.da Beguda, 105, 12011 Borgo San Dalmazzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-lanterne-borgo-san-dalmazzo
- **sito:** http://www.lelanternehotel.com/
- **Google Maps:** https://maps.google.com/?cid=4576463817164460062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-lanterne-borgo-san-dalmazzo.it.html

### 14. Agriturismo Padernello
- **id:** `ac499b8c-7add-4e6c-a9c8-a618a2233152`
- **source:** onboarding
- **slug:** `agriturismo-padernello-azzanello`
- **città:** Borgo San Giacomo
- **indirizzo:** Via Cavour, 2, 25022 Borgo San Giacomo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-padernello-azzanello
- **sito:** http://padernello.it/
- **Google Maps:** https://maps.google.com/?cid=2033872920663595228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-padernello-azzanello.it.html

### 15. Affittacamere Vittoria
- **id:** `a2ae33c9-8803-4715-b712-2123fbf64ca4`
- **source:** onboarding
- **slug:** `affittacamere-vittoria-borgo-san-giovanni`
- **città:** Borgo San Giovanni
- **indirizzo:** Via della Vittoria, 15, 20098 Sesto Ulteriano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-vittoria-borgo-san-giovanni
- **sito:** https://affittacamere-vittoria.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=2310781538513908807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-vittoria-borgo-san-giovanni.it.html

### 16. Agriturismo San Bruno
- **id:** `f5ac7a2b-95f0-4e51-97ea-356e43643c93`
- **source:** onboarding
- **slug:** `agriturismo-san-bruno-borgo-san-giovanni`
- **città:** Borgo San Giovanni
- **indirizzo:** Cascina S.Bruno, 20078 San Colombano al Lambro MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-bruno-borgo-san-giovanni
- **sito:** http://www.bedandbreakfastsanbruno.it/
- **Google Maps:** https://maps.google.com/?cid=17410451993589555782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-bruno-borgo-san-giovanni.it.html

### 17. Agriturismo Borgo Scaffaia
- **id:** `fecc4269-3500-4053-9462-ed9b328ce197`
- **source:** onboarding
- **slug:** `agriturismo-borgo-scaffaia-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** Località S. Giusto a Fortuna, 27, 50037 San Piero a Sieve FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-scaffaia-borgo-san-lorenzo
- **sito:** https://schifanoia.farm/borgo-scaffaia
- **Google Maps:** https://maps.google.com/?cid=5663726063951709463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-scaffaia-borgo-san-lorenzo.it.html

### 18. Agriturismo Palazzo Vecchio
- **id:** `fd199427-6377-43bb-ad4d-56a966bc58a1`
- **source:** onboarding
- **slug:** `agriturismo-palazzo-vecchio-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** Località Piazzano, 41, 50032 Borgo San Lorenzo FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-palazzo-vecchio-borgo-san-lorenzo
- **sito:** http://www.palazzovecchio.eu/
- **Google Maps:** https://maps.google.com/?cid=2866238165809918283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-palazzo-vecchio-borgo-san-lorenzo.it.html

### 19. Agriturismo Podere Badia ValDrago
- **id:** `a9aa67c4-6fd8-4ce3-89f3-c8975556518b`
- **source:** onboarding
- **slug:** `agriturismo-podere-badia-valdrago-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** Podere Badia, via di Grezzano, 113, 50032 Borgo San Lorenzo FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-badia-valdrago-borgo-san-lorenzo
- **sito:** https://poderebadia.com/
- **Google Maps:** https://maps.google.com/?cid=1327255663939587112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-badia-valdrago-borgo-san-lorenzo.it.html

### 20. Albergo La Rosa
- **id:** `e11035fc-9a0e-4ee9-aba1-f92218534c71`
- **source:** onboarding
- **slug:** `albergo-la-rosa-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** Via Faentina, 105, 50032 Ronta FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-rosa-borgo-san-lorenzo
- **sito:** https://www.hotellarosamugello.it/
- **Google Maps:** https://maps.google.com/?cid=16410728099404546126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-rosa-borgo-san-lorenzo.it.html

### 21. Albergo Ristorante Tre Fiumi
- **id:** `7efb6be4-ae29-409f-9f31-a5d40085a7d6`
- **source:** onboarding
- **slug:** `albergo-ristorante-tre-fiumi-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** Via Madonna dei Tre Fiumi, 16, 50032 Borgo San Lorenzo FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-tre-fiumi-borgo-san-lorenzo
- **sito:** https://www.albergoristorantetrefiumi.it/
- **Google Maps:** https://maps.google.com/?cid=8032994377387054431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-tre-fiumi-borgo-san-lorenzo.it.html

### 22. B&B Figura Apartaments CIN: IT048004B4DUJ2WWGU
- **id:** `be4b85f5-6b99-4c48-ad5b-c0367a13546a`
- **source:** onboarding
- **slug:** `b-b-figura-apartaments-cin-it048004b4duj2wwgu-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** Via Benedetto Croce, 35, 50032 Borgo San Lorenzo FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-figura-apartaments-cin-it048004b4duj2wwgu-borgo-san-lorenzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16920603731946745314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-figura-apartaments-cin-it048004b4duj2wwgu-borgo-san-lorenzo.it.html

### 23. B&B Il Borghetto
- **id:** `a7477250-60d3-46f0-8f60-f311fb72a84c`
- **source:** onboarding
- **slug:** `b-b-il-borghetto-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** località Ferracciano, 11, 50032 Borgo San Lorenzo FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-borghetto-borgo-san-lorenzo
- **sito:** https://bbilborghetto.com/
- **Google Maps:** https://maps.google.com/?cid=7053408063482894509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-borghetto-borgo-san-lorenzo.it.html

### 24. Calamandrei
- **id:** `ae7973ab-6353-4be3-a8d4-6206756b0ec4`
- **source:** onboarding
- **slug:** `calamandrei-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** beb calamandrei, Via Piero Calamandrei, 1, 50032 Borgo San Lorenzo FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/calamandrei-borgo-san-lorenzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15257657754707975238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/calamandrei-borgo-san-lorenzo.it.html

### 25. Diamond Suite
- **id:** `59fdf1c7-8723-4db4-955a-3f6a5fdee129`
- **source:** onboarding
- **slug:** `diamond-suite-casaluce`
- **città:** Borgo San Lorenzo
- **indirizzo:** Via Lemitone I Tratto, 198, 81030 Borgo San Lorenzo CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/diamond-suite-casaluce
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4555122211446388061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/diamond-suite-casaluce.it.html

### 26. Hotel Locanda degli Artisti
- **id:** `e79a00f6-debb-42c2-89c1-a0103065864b`
- **source:** onboarding
- **slug:** `hotel-locanda-degli-artisti-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** Piazza Romagnoli, 2, 50032 Borgo San Lorenzo FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-locanda-degli-artisti-borgo-san-lorenzo
- **sito:** http://www.locandartisti.it/
- **Google Maps:** https://maps.google.com/?cid=8765698935075845629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-locanda-degli-artisti-borgo-san-lorenzo.it.html

### 27. HOTEL MARRANI
- **id:** `3f3ccdaa-dc74-43f3-86b2-8b72d1a28f7b`
- **source:** onboarding
- **slug:** `hotel-marrani-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** Via Faentina, 128, 50032 Ronta FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marrani-borgo-san-lorenzo
- **sito:** http://www.hotelmarrani.it/
- **Google Maps:** https://maps.google.com/?cid=5963954192417705802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marrani-borgo-san-lorenzo.it.html

### 28. La Felicina, Accademia con Albergo®
- **id:** `65a3e39e-04ce-4edc-a9d9-b5dc5f7a7b02`
- **source:** onboarding
- **slug:** `la-felicina-accademia-con-albergo-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** Piazza Colonna, 14, 50037 San Piero a Sieve FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-felicina-accademia-con-albergo-borgo-san-lorenzo
- **sito:** https://www.lafelicinahotels.com/
- **Google Maps:** https://maps.google.com/?cid=18262104276804968327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-felicina-accademia-con-albergo-borgo-san-lorenzo.it.html

### 29. Locanda Di Alberi
- **id:** `66c13227-0a4a-4a22-9574-001017fe3940`
- **source:** onboarding
- **slug:** `locanda-di-alberi-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** Via Gricignano, 17, 50032 Poggiolo-Salaiole, Borgo San Lorenzo FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-di-alberi-borgo-san-lorenzo
- **sito:** http://www.locandadialberi.it/
- **Google Maps:** https://maps.google.com/?cid=2081283017500245790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-di-alberi-borgo-san-lorenzo.it.html

### 30. Monsignor della Casa Country Resort & Spa
- **id:** `b78f770f-415b-493b-8542-6975ba2ec0d2`
- **source:** onboarding
- **slug:** `monsignor-della-casa-country-resort-spa-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** V. di Mucciano, 7, 50032 Borgo San Lorenzo FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monsignor-della-casa-country-resort-spa-borgo-san-lorenzo
- **sito:** https://www.monsignordellacasa.com/it/
- **Google Maps:** https://maps.google.com/?cid=16456933823843066221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monsignor-della-casa-country-resort-spa-borgo-san-lorenzo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

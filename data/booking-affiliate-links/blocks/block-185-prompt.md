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

## Batch 185 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Le Casette Fiastra
- **id:** `71e8f8bc-f649-4923-8712-b6bb9af43e4a`
- **source:** onboarding
- **slug:** `agriturismo-le-casette-fiastra-bolognola`
- **città:** Bolognola
- **indirizzo:** Via Campobonomo, 26, 62035 Campobonomo MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-casette-fiastra-bolognola
- **sito:** http://www.lecasetteagriturismo.com/
- **Google Maps:** https://maps.google.com/?cid=12623968923381467257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-casette-fiastra-bolognola.it.html

### 2. Agriturismo Nonnu Luì
- **id:** `35d77da7-c1be-4a2f-92b4-e8c2ca97bb7a`
- **source:** onboarding
- **slug:** `agriturismo-nonnu-lui-bolognola`
- **città:** Bolognola
- **indirizzo:** villa, 8, 63857 Garulla Superiore FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-nonnu-lui-bolognola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12426968774375929332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-nonnu-lui-bolognola.it.html

### 3. Hotel Bocaneve Ristorante
- **id:** `2d5d5c14-b850-4b1b-bea0-d90b804e5f12`
- **source:** onboarding
- **slug:** `hotel-bocaneve-ristorante-bolognola`
- **città:** Bolognola
- **indirizzo:** 62035 Bolognola MC, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bocaneve-ristorante-bolognola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18061031421309921075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bocaneve-ristorante-bolognola.it.html

### 4. LA CAPANNA - Pintura di Bolognola
- **id:** `f5fd3e8c-cfe1-43e4-ae26-0275c46865c4`
- **source:** onboarding
- **slug:** `la-capanna-pintura-di-bolognola-bolognola`
- **città:** Bolognola
- **indirizzo:** 62035 Pintura MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-capanna-pintura-di-bolognola-bolognola
- **sito:** https://www.facebook.com/lacapannabolognola
- **Google Maps:** https://maps.google.com/?cid=5779499780365389360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-capanna-pintura-di-bolognola-bolognola.it.html

### 5. B&B Baddesalighes
- **id:** `b524d813-2c8f-43d3-8fc3-d4b27bcb6c14`
- **source:** onboarding
- **slug:** `b-b-baddesalighes-aidomaggiore`
- **città:** Bolotana
- **indirizzo:** Via Badde Salighes, 77, 08011 Bolotana NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-baddesalighes-aidomaggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=456084026985490281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-baddesalighes-aidomaggiore.it.html

### 6. B&b da Zia Carmela
- **id:** `71096b76-f8e5-42fc-b4c9-e28d9f44f082`
- **source:** onboarding
- **slug:** `b-b-da-zia-carmela-bolotana`
- **città:** Bolotana
- **indirizzo:** Vico Martini, 17, 08011 Bolotana NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-zia-carmela-bolotana
- **sito:** https://www.bolotanaturismo360.it/
- **Google Maps:** https://maps.google.com/?cid=17376471726412661229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-zia-carmela-bolotana.it.html

### 7. B&b sa sartoria
- **id:** `9d8637d1-3738-40d3-8967-538a24139337`
- **source:** onboarding
- **slug:** `b-b-sa-sartoria-bolotana`
- **città:** Bolotana
- **indirizzo:** Piazza Corte Bella, 1, 08011 Bolotana NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sa-sartoria-bolotana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9657772094115354854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sa-sartoria-bolotana.it.html

### 8. Hotel Ristorante Badde Rosa
- **id:** `cefacfb9-a9ac-41b2-b37d-54092f631cd9`
- **source:** onboarding
- **slug:** `hotel-ristorante-badde-rosa-aidomaggiore`
- **città:** Bolotana
- **indirizzo:** Localita' Minadorzu, 08011 Bolotana NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-badde-rosa-aidomaggiore
- **sito:** https://www.hotelbadderosa.com/
- **Google Maps:** https://maps.google.com/?cid=15982478266987368533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-badde-rosa-aidomaggiore.it.html

### 9. Il melograno
- **id:** `d78eadd3-042f-4f64-87a5-da8718fd06ac`
- **source:** onboarding
- **slug:** `il-melograno-bolotana`
- **città:** Bolotana
- **indirizzo:** Via G. Marconi, 202, 08011 Bolotana NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-melograno-bolotana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17296907582815453136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-melograno-bolotana.it.html

### 10. Agriturismo Le Vigne lago di Bolsena
- **id:** `236b3a12-5018-4f9f-b2be-1a2fb1c849d1`
- **source:** onboarding
- **slug:** `agriturismo-le-vigne-lago-di-bolsena-bolsena`
- **città:** Bolsena
- **indirizzo:** Località le Vigne, 157/B, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-vigne-lago-di-bolsena-bolsena
- **sito:** https://www.levigne.it/
- **Google Maps:** https://maps.google.com/?cid=11252827308977405145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-vigne-lago-di-bolsena-bolsena.it.html

### 11. B&b ANNA
- **id:** `36ee1c4d-3d40-4fd5-8775-577cbc6c483b`
- **source:** onboarding
- **slug:** `b-b-anna-bolsena`
- **città:** Bolsena
- **indirizzo:** Via Giuseppe Savastano, 40, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-anna-bolsena
- **sito:** https://bb-anna.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=7076050624564898404&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-anna-bolsena.it.html

### 12. B&B Podere Ospedaletto
- **id:** `501c2dd9-4c72-4146-83ea-3c0544ddec65`
- **source:** onboarding
- **slug:** `b-b-podere-ospedaletto-bolsena`
- **città:** Bolsena
- **indirizzo:** Loc. Podere Ospedaletto, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-podere-ospedaletto-bolsena
- **sito:** http://www.bebpodereospedaletto.it/
- **Google Maps:** https://maps.google.com/?cid=18216201055298196763&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-podere-ospedaletto-bolsena.it.html

### 13. Casale 1541
- **id:** `7c95371d-9787-4da6-8b62-369bdbd740f5`
- **source:** onboarding
- **slug:** `casale-1541-bolsena`
- **città:** Bolsena
- **indirizzo:** Via Acqua della Croce, 25, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-1541-bolsena
- **sito:** http://www.casale1541.com/
- **Google Maps:** https://maps.google.com/?cid=14160289037876688238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-1541-bolsena.it.html

### 14. Hotel Columbus sul Lago 4 stelle
- **id:** `e7dcfb8d-2163-4c1f-b7e2-ed5374f2a4b2`
- **source:** onboarding
- **slug:** `hotel-columbus-sul-lago-4-stelle-bolsena`
- **città:** Bolsena
- **indirizzo:** LUNGOLAGO, Viale Nicola Colesanti, 27, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-columbus-sul-lago-4-stelle-bolsena
- **sito:** https://www.bolsena.com/hotelcolumbus
- **Google Maps:** https://maps.google.com/?cid=5835099573194868908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-columbus-sul-lago-4-stelle-bolsena.it.html

### 15. Hotel Eden
- **id:** `7196e18c-7354-44dd-bf09-2cde3bcf7d00`
- **source:** onboarding
- **slug:** `hotel-eden-bolsena`
- **città:** Bolsena
- **indirizzo:** Via Cassia Nord, km 114/200, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-bolsena
- **sito:** https://www.hoteledenbolsena.it/
- **Google Maps:** https://maps.google.com/?cid=15496359622293099408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-bolsena.it.html

### 16. Hotel Holiday
- **id:** `66f79994-f60e-4e29-ac84-38ecc57e71a8`
- **source:** onboarding
- **slug:** `hotel-holiday-bolsena`
- **città:** Bolsena
- **indirizzo:** Viale Armando Diaz, 38, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-holiday-bolsena
- **sito:** http://lnx.hotelholidaybolsena.it/
- **Google Maps:** https://maps.google.com/?cid=1970610930147300500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-holiday-bolsena.it.html

### 17. Hotel Lido Beach & Palace
- **id:** `6610b0c9-ef30-4448-b832-1bed1b541779`
- **source:** onboarding
- **slug:** `hotel-lido-beach-palace-bolsena`
- **città:** Bolsena
- **indirizzo:** km 114, 800, Via Cassia Nord, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lido-beach-palace-bolsena
- **sito:** https://hotellidobolsena.it/
- **Google Maps:** https://maps.google.com/?cid=3316930995955315624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lido-beach-palace-bolsena.it.html

### 18. Hotel Nazionale
- **id:** `fd9ffdd4-0661-42c2-ade3-42779647b609`
- **source:** onboarding
- **slug:** `hotel-nazionale-bolsena`
- **città:** Bolsena
- **indirizzo:** Via Antonio Gramsci, 50, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nazionale-bolsena
- **sito:** https://www.hotelnazionale.net/
- **Google Maps:** https://maps.google.com/?cid=17597142179448123321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nazionale-bolsena.it.html

### 19. Hotel Royal
- **id:** `b28f174b-c51a-418b-b25f-a8e66bce03ba`
- **source:** onboarding
- **slug:** `hotel-royal-bolsena`
- **città:** Bolsena
- **indirizzo:** Piazzale Dante Alighieri, 8/10, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-royal-bolsena
- **sito:** http://www.hotelroyalbolsena.it/
- **Google Maps:** https://maps.google.com/?cid=3515263369174544277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-royal-bolsena.it.html

### 20. Hotel Zodiaco - Bolsena
- **id:** `d56f6c05-6a96-4463-8806-68cf36c2c08c`
- **source:** onboarding
- **slug:** `hotel-zodiaco-bolsena-bolsena`
- **città:** Bolsena
- **indirizzo:** Via IV Novembre, 8, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-zodiaco-bolsena-bolsena
- **sito:** http://www.hotelzodiacobolsena.it/
- **Google Maps:** https://maps.google.com/?cid=7620481528735673969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-zodiaco-bolsena-bolsena.it.html

### 21. Il Palazzetto
- **id:** `f2a53ea4-d9f1-45bc-afa6-c30d530f505a`
- **source:** onboarding
- **slug:** `il-palazzetto-bolsena`
- **città:** Bolsena
- **indirizzo:** Corso della Repubblica, 16, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-palazzetto-bolsena
- **sito:** https://www.guesthouseilpalazzetto.it/
- **Google Maps:** https://maps.google.com/?cid=15280459973876388520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-palazzetto-bolsena.it.html

### 22. Il VesConte
- **id:** `c780a285-353c-4413-a6cb-c18f8ab45a84`
- **source:** onboarding
- **slug:** `il-vesconte-bolsena`
- **città:** Bolsena
- **indirizzo:** Piazza S. Rocco, 12, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vesconte-bolsena
- **sito:** https://www.vesconteresidenza.com/
- **Google Maps:** https://maps.google.com/?cid=13671741339736235647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vesconte-bolsena.it.html

### 23. Le Naiadi Park Hotel
- **id:** `2fdf247c-44fd-480b-9ce8-76d9a70b75e4`
- **source:** onboarding
- **slug:** `le-naiadi-park-hotel-bolsena`
- **città:** Bolsena
- **indirizzo:** Viale Luigi Cadorna, 95, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-naiadi-park-hotel-bolsena
- **sito:** http://hotelbolsena.it/
- **Google Maps:** https://maps.google.com/?cid=1833478365859362764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-naiadi-park-hotel-bolsena.it.html

### 24. Loriana Park Hotel sul Lago
- **id:** `2aee4bfa-91d3-4571-821d-bdb63d404b26`
- **source:** onboarding
- **slug:** `loriana-park-hotel-sul-lago-bolsena`
- **città:** Bolsena
- **indirizzo:** Viale Luigi Cadorna, 33, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/loriana-park-hotel-sul-lago-bolsena
- **sito:** http://www.hotellagodibolsena.it/
- **Google Maps:** https://maps.google.com/?cid=9740817562829965214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/loriana-park-hotel-sul-lago-bolsena.it.html

### 25. Ludwig Boutique Hotel & Spa
- **id:** `c5377da9-a8c8-45ed-8f1d-685322729b8a`
- **source:** onboarding
- **slug:** `ludwig-boutique-hotel-spa-bolsena`
- **città:** Bolsena
- **indirizzo:** Viale Luigi Cadorna, 15/B, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ludwig-boutique-hotel-spa-bolsena
- **sito:** https://www.ludwigboutiquehotel.com/
- **Google Maps:** https://maps.google.com/?cid=15173251051678140201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ludwig-boutique-hotel-spa-bolsena.it.html

### 26. PALAZZO BOTTINO a Bolsena
- **id:** `d5ed5817-3de7-44c5-a9b9-8eae7d86f170`
- **source:** onboarding
- **slug:** `palazzo-bottino-a-bolsena-bolsena`
- **città:** Bolsena
- **indirizzo:** Via del Bottino, 28, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-bottino-a-bolsena-bolsena
- **sito:** https://www.palazzobottinobolsena.it/
- **Google Maps:** https://maps.google.com/?cid=9229422829865924280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-bottino-a-bolsena-bolsena.it.html

### 27. Pensione Italia
- **id:** `bef05bdb-5609-4f23-9a20-5acf596d9e8c`
- **source:** onboarding
- **slug:** `pensione-italia-bolsena`
- **città:** Bolsena
- **indirizzo:** Corso Cavour, 53, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-italia-bolsena
- **sito:** http://www.pensioneitalia.online/
- **Google Maps:** https://maps.google.com/?cid=11714664115320539646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-italia-bolsena.it.html

### 28. Platani Hotel & SPA
- **id:** `9a544f20-02ae-4c81-8e44-e821d1057c2a`
- **source:** onboarding
- **slug:** `platani-hotel-spa-bolsena`
- **città:** Bolsena
- **indirizzo:** Via Roma, 2, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/platani-hotel-spa-bolsena
- **sito:** https://www.bolsena.com/hotelplatani
- **Google Maps:** https://maps.google.com/?cid=17459041229082498766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/platani-hotel-spa-bolsena.it.html

### 29. Villa Gualterio
- **id:** `532a180f-4c30-4b18-ba54-a0caeff656ba`
- **source:** onboarding
- **slug:** `villa-gualterio-bolsena`
- **città:** Bolsena
- **indirizzo:** Viale Nicola Colesanti, 38, 01023 Bolsena VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-gualterio-bolsena
- **sito:** https://staying-at.eu/villa-gualterio-italy
- **Google Maps:** https://maps.google.com/?cid=16289487846562457889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-gualterio-bolsena.it.html

### 30. Bes Hotel Villa Zoia
- **id:** `9b2368e3-ab34-49e3-b770-7c9a27043ab1`
- **source:** onboarding
- **slug:** `bes-hotel-villa-zoia-boltiere`
- **città:** Boltiere
- **indirizzo:** Via Cardinal G. Testa, 12, 24040 Boltiere BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bes-hotel-villa-zoia-boltiere
- **sito:** https://besgroup.it/
- **Google Maps:** https://maps.google.com/?cid=16048256705449713143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bes-hotel-villa-zoia-boltiere.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

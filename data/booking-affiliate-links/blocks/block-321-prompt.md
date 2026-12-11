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

## Batch 321 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Breakfast Le Fontane del Re
- **id:** `747c5392-b0b4-4d54-a0b8-e0fdcb85eee2`
- **source:** onboarding
- **slug:** `bed-breakfast-le-fontane-del-re-caserta`
- **città:** Caserta
- **indirizzo:** Piazza Luigi Vanvitelli, 4/D, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-le-fontane-del-re-caserta
- **sito:** http://www.lefontanedelre.com/
- **Google Maps:** https://maps.google.com/?cid=8564728461741449456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-le-fontane-del-re-caserta.it.html

### 2. Bed And Breakfast - Conte Spencer
- **id:** `b807760a-c417-4c0c-a936-3810bde311a5`
- **source:** onboarding
- **slug:** `bed-and-breakfast-conte-spencer-caserta`
- **città:** Caserta
- **indirizzo:** Via S. Michele Arcangelo, 15, 81100 Caserta Vecchia CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-conte-spencer-caserta
- **sito:** http://www.contespencer.it/
- **Google Maps:** https://maps.google.com/?cid=7014131508592958663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-conte-spencer-caserta.it.html

### 3. home josephine Bed and Breakfast B&B Caserta
- **id:** `92567ae2-7457-4888-93eb-158c2161e6a9`
- **source:** onboarding
- **slug:** `home-josephine-bed-and-breakfast-b-b-caserta-caserta`
- **città:** Caserta
- **indirizzo:** Via Fulvio Renella, 107, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/home-josephine-bed-and-breakfast-b-b-caserta-caserta
- **sito:** http://www.homejosephinecaserta.it/home
- **Google Maps:** https://maps.google.com/?cid=16169011929789732115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/home-josephine-bed-and-breakfast-b-b-caserta-caserta.it.html

### 4. Hotel Baby
- **id:** `016276c0-e0d3-47e9-b6fc-d7f27e50bc8c`
- **source:** onboarding
- **slug:** `hotel-baby-caserta`
- **città:** Caserta
- **indirizzo:** Via Giuseppe Verdi, 41, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-baby-caserta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15844750363172131017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-baby-caserta.it.html

### 5. Hotel Belvedere
- **id:** `dcf4db1f-703f-4746-bdc0-eea57c8ce513`
- **source:** onboarding
- **slug:** `hotel-belvedere-caserta`
- **città:** Caserta
- **indirizzo:** SS87, 85, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-caserta
- **sito:** http://www.hotelbelvederesanleucio.it/
- **Google Maps:** https://maps.google.com/?cid=7581618887334703862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-caserta.it.html

### 6. Hotel Caserta Antica
- **id:** `2d35bb40-b7ea-45b4-8f99-7e820bdd661a`
- **source:** onboarding
- **slug:** `hotel-caserta-antica-caserta`
- **città:** Caserta
- **indirizzo:** Via Tiglio, 75, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-caserta-antica-caserta
- **sito:** http://www.hotelcaserta-antica.it/it/hotel_caserta_antica
- **Google Maps:** https://maps.google.com/?cid=6684392236227717521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-caserta-antica-caserta.it.html

### 7. Hotel Nuovo Eden
- **id:** `9edbfd50-80e2-410a-a62d-e6c24cd4430d`
- **source:** onboarding
- **slug:** `hotel-nuovo-eden-caserta`
- **città:** Caserta
- **indirizzo:** Via Giuseppe Verdi, 26, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nuovo-eden-caserta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=944261178168842311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nuovo-eden-caserta.it.html

### 8. Hotel Plana
- **id:** `99466502-59d3-42df-a1ec-e557e1b54c39`
- **source:** onboarding
- **slug:** `hotel-plana-caserta`
- **città:** Caserta
- **indirizzo:** Via Domenico Mondo, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-plana-caserta
- **sito:** http://planahotel.it/
- **Google Maps:** https://maps.google.com/?cid=2158436400970191569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-plana-caserta.it.html

### 9. Hotel Royal Caserta
- **id:** `31dad8f0-5242-44bc-a022-29ffe36c8a2a`
- **source:** onboarding
- **slug:** `hotel-royal-caserta-caserta`
- **città:** Caserta
- **indirizzo:** Viale Vittorio Veneto, 13, 81020 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-royal-caserta-caserta
- **sito:** http://www.royalcaserta.it/
- **Google Maps:** https://maps.google.com/?cid=3047055726506981347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-royal-caserta-caserta.it.html

### 10. il giardino segreto
- **id:** `47360ecb-54a2-4bb8-96ab-aab6512f9d41`
- **source:** onboarding
- **slug:** `il-giardino-segreto-caserta`
- **città:** Caserta
- **indirizzo:** Viale Abramo Lincoln, 90, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-segreto-caserta
- **sito:** https://www.booking.com/hotel/it/il-giardino-segreto-caserta12.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=10258234680793796012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-segreto-caserta.it.html

### 11. Le Sale Resort
- **id:** `b5ed828b-be9e-43f1-96b7-25b8aa7e49c1`
- **source:** onboarding
- **slug:** `le-sale-resort-caserta`
- **città:** Caserta
- **indirizzo:** Via Francesco Landi, 47, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-sale-resort-caserta
- **sito:** https://www.lesaleresort.it/
- **Google Maps:** https://maps.google.com/?cid=1314886996594797155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-sale-resort-caserta.it.html

### 12. Little Sweet Escape
- **id:** `a17abb1a-4dfa-47bf-b8b9-5eae2c9c0df5`
- **source:** onboarding
- **slug:** `little-sweet-escape-caserta`
- **città:** Caserta
- **indirizzo:** Via Guglielmo Marconi, 31, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/little-sweet-escape-caserta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16856425989281473466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/little-sweet-escape-caserta.it.html

### 13. Oliveto ristorante pizzeria Bed and Breakfast
- **id:** `d670cc7b-6805-4a79-a155-211701c76565`
- **source:** onboarding
- **slug:** `oliveto-ristorante-pizzeria-bed-and-breakfast-caserta`
- **città:** Caserta
- **indirizzo:** Via S. Leucio, 30, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oliveto-ristorante-pizzeria-bed-and-breakfast-caserta
- **sito:** https://www.olivetocaserta.com/
- **Google Maps:** https://maps.google.com/?cid=418227454987475288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oliveto-ristorante-pizzeria-bed-and-breakfast-caserta.it.html

### 14. PISANI HOTEL SRL
- **id:** `127ef96f-c5d3-42ed-92cf-47d2bc3c7d41`
- **source:** onboarding
- **slug:** `pisani-hotel-srl-caserta`
- **città:** Caserta
- **indirizzo:** Viale Carlo III, 166, 81020 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pisani-hotel-srl-caserta
- **sito:** https://www.hotelpisani.it/
- **Google Maps:** https://maps.google.com/?cid=11585692471472739619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pisani-hotel-srl-caserta.it.html

### 15. Real Borbone
- **id:** `3f22e47a-ab5f-4428-857d-334b0424c5ac`
- **source:** onboarding
- **slug:** `real-borbone-caserta`
- **città:** Caserta
- **indirizzo:** Via A.S. Mazzocchi, 1, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/real-borbone-caserta
- **sito:** http://www.realborbone.it/
- **Google Maps:** https://maps.google.com/?cid=9359712534938339846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/real-borbone-caserta.it.html

### 16. Reggia & Dintorni ROOMS a Caserta
- **id:** `d1cb133c-eae6-4a66-ba77-d5a464c01d83`
- **source:** onboarding
- **slug:** `reggia-dintorni-rooms-a-caserta-caserta`
- **città:** Caserta
- **indirizzo:** Corso Trieste, 146, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/reggia-dintorni-rooms-a-caserta-caserta
- **sito:** http://www.reggiaedintornirooms.it/
- **Google Maps:** https://maps.google.com/?cid=8817786588813532063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/reggia-dintorni-rooms-a-caserta-caserta.it.html

### 17. Stile Raro
- **id:** `d62e07b5-5fd8-40bc-be58-1ce8e5bdcad3`
- **source:** onboarding
- **slug:** `stile-raro-caserta`
- **città:** Caserta
- **indirizzo:** Via del Redentore, 14-15, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stile-raro-caserta
- **sito:** http://www.stileraro.it/
- **Google Maps:** https://maps.google.com/?cid=5812730283227650863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stile-raro-caserta.it.html

### 18. Sweet Dream
- **id:** `b0cf0117-eb72-464e-96f5-6f8b42d74551`
- **source:** onboarding
- **slug:** `sweet-dream-caserta`
- **città:** Caserta
- **indirizzo:** Via Roma, 105, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sweet-dream-caserta
- **sito:** https://bb-sweetdream.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=9501900345732770317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sweet-dream-caserta.it.html

### 19. The Essential
- **id:** `1ad9261e-a376-498e-ab3e-0be6becc1ccc`
- **source:** onboarding
- **slug:** `the-essential-caserta`
- **città:** Caserta
- **indirizzo:** Via Fulvio Renella, 103, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-essential-caserta
- **sito:** https://www.instagram.com/theessential_caserta?igsh=MW82Zzh1d3UydTlocQ==
- **Google Maps:** https://maps.google.com/?cid=7946582341515542696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-essential-caserta.it.html

### 20. Villa Maria Cristina
- **id:** `3083f0aa-f3c9-42d3-b249-46802c8850cd`
- **source:** onboarding
- **slug:** `villa-maria-cristina-caserta`
- **città:** Caserta
- **indirizzo:** VIA GIULIO ANTONIO ACQUAVIVA 24, Via Archivio, 16, 81100 Caserta CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maria-cristina-caserta
- **sito:** http://villamariacristina.eu/
- **Google Maps:** https://maps.google.com/?cid=9284008105734479314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maria-cristina-caserta.it.html

### 21. Infinity House
- **id:** `b63c6ffa-cf8b-40fb-839d-0cf36c446573`
- **source:** onboarding
- **slug:** `infinity-house-casier`
- **città:** Casier
- **indirizzo:** Via Principale, 105, 31030 Casier TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/infinity-house-casier
- **sito:** https://infinityhouse.eatbu.com/
- **Google Maps:** https://maps.google.com/?cid=4584236641697598756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/infinity-house-casier.it.html

### 22. Agriturismo Ceratti
- **id:** `8ec08534-b77e-45ef-83a1-9070a370cab0`
- **source:** onboarding
- **slug:** `agriturismo-ceratti-casignana`
- **città:** Casignana
- **indirizzo:** CONTRADA PALAZZI, S.da Statale 106 Jonica, KM 82/5, 89030 Casignana RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ceratti-casignana
- **sito:** http://www.ceratti.it/
- **Google Maps:** https://maps.google.com/?cid=8274718112472068763&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ceratti-casignana.it.html

### 23. Agriturismo Terre di Casalia
- **id:** `17a346da-a37f-4525-ab44-e217b954f976`
- **source:** onboarding
- **slug:** `agriturismo-terre-di-casalia-casina`
- **città:** Casina
- **indirizzo:** Località Casalia – Paullo di Casina – 42034, 42034 Casina RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terre-di-casalia-casina
- **sito:** https://www.terredicasalia.it/
- **Google Maps:** https://maps.google.com/?cid=3403521215606712297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terre-di-casalia-casina.it.html

### 24. Albergo Sara
- **id:** `7d1f495c-a5c5-4b62-82cc-84a88107698c`
- **source:** onboarding
- **slug:** `albergo-sara-casina`
- **città:** Casina
- **indirizzo:** Via Foina, 8, 42034 Casina RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sara-casina
- **sito:** http://sararesidence.it/
- **Google Maps:** https://maps.google.com/?cid=2961424071037898276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sara-casina.it.html

### 25. Azienda Agrituristica Riserva del Re
- **id:** `93d48a8e-a385-4530-a615-0a8fc5fe906d`
- **source:** onboarding
- **slug:** `azienda-agrituristica-riserva-del-re-casina`
- **città:** Casina
- **indirizzo:** Via della Braglia, 1/A, 42034 Casina RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-riserva-del-re-casina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18006085862499156184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-riserva-del-re-casina.it.html

### 26. B&B Borgo del Folletto
- **id:** `46e6f58c-d07e-4bec-a809-947f4feefdbb`
- **source:** onboarding
- **slug:** `b-b-borgo-del-folletto-casina`
- **città:** Casina
- **indirizzo:** Via Crocicchio, 9/1, 42034 Casina RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-del-folletto-casina
- **sito:** http://www.borgodelfolletto.it/
- **Google Maps:** https://maps.google.com/?cid=6340239470203777054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-del-folletto-casina.it.html

### 27. B&B La Costa
- **id:** `2f2c2035-ed62-483c-a91e-d32ffea27a0c`
- **source:** onboarding
- **slug:** `b-b-la-costa-casina`
- **città:** Casina
- **indirizzo:** Via Mulino di Cortogno, 21, 42034 Casina RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-costa-casina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=898155815728663795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-costa-casina.it.html

### 28. Bed & Breakfast L'Uva Fragolina
- **id:** `d2d2001c-0ae0-4d2a-9219-03d800607d44`
- **source:** onboarding
- **slug:** `bed-breakfast-l-uva-fragolina-casina`
- **città:** Casina
- **indirizzo:** Via Leguigno Faggeto, 15, 42034 Casina RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-l-uva-fragolina-casina
- **sito:** http://www.bebluvafragolina.com/
- **Google Maps:** https://maps.google.com/?cid=13538739297241328821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-l-uva-fragolina-casina.it.html

### 29. Madonna della Corte
- **id:** `807613e3-cdd9-4d41-87a8-5e57c54cdf90`
- **source:** onboarding
- **slug:** `madonna-della-corte-casina`
- **città:** Casina
- **indirizzo:** Via il Crocicchio, 13, 42034 Crocicchio RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/madonna-della-corte-casina
- **sito:** https://www.madonnadellacorte.com/
- **Google Maps:** https://maps.google.com/?cid=7861090390669298997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/madonna-della-corte-casina.it.html

### 30. B&B ARCOBALENO
- **id:** `6e0e71c4-8f5d-44db-8e82-8c0320eee26b`
- **source:** onboarding
- **slug:** `b-b-arcobaleno-caslino-d-erba`
- **città:** Caslino d'Erba
- **indirizzo:** Via S. Carlo, 2, 22030 Longone Al Segrino CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-arcobaleno-caslino-d-erba
- **sito:** https://b-b-arcobaleno1.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=14011531897361929491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-arcobaleno-caslino-d-erba.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

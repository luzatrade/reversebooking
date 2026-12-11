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

## Batch 316 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. attico marsiglie
- **id:** `7e250de5-b2fd-4614-9a01-af3410bec973`
- **source:** onboarding
- **slug:** `attico-marsiglie-casalfiumanese`
- **città:** Casalfiumanese
- **indirizzo:** Via Marsiglie, 6, 40020 Casalfiumanese BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/attico-marsiglie-casalfiumanese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2420472817315595793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/attico-marsiglie-casalfiumanese.it.html

### 2. Hotel Dozza
- **id:** `1978e996-1fed-4a08-a904-6346282e508d`
- **source:** onboarding
- **slug:** `hotel-dozza-casalfiumanese`
- **città:** Casalfiumanese
- **indirizzo:** Via Emilia, 42, 40060 Toscanella BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dozza-casalfiumanese
- **sito:** http://www.dozzahotel.it/
- **Google Maps:** https://maps.google.com/?cid=10317433898324906190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dozza-casalfiumanese.it.html

### 3. Villa Casetti
- **id:** `492a4822-1510-4d16-b38d-49e79b904ce5`
- **source:** onboarding
- **slug:** `villa-casetti-casalfiumanese`
- **città:** Casalfiumanese
- **indirizzo:** Via Casalino, 3, 40026 Casalfiumanese BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-casetti-casalfiumanese
- **sito:** http://www.villacasetti.it/
- **Google Maps:** https://maps.google.com/?cid=5611313061545187707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-casetti-casalfiumanese.it.html

### 4. Agriturismo Al Ghèt
- **id:** `8f2e9b7b-d2dc-47c4-837a-a720e7ed462a`
- **source:** onboarding
- **slug:** `agriturismo-al-ghet-casalgrande`
- **città:** Casalgrande
- **indirizzo:** Via Bassa, 20, 42013 Salvaterra RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-ghet-casalgrande
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7371375114151258429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-ghet-casalgrande.it.html

### 5. Agriturismo Casa Fonsi
- **id:** `0b4bb5aa-f8ea-4d0a-96b4-3262bd8dd448`
- **source:** onboarding
- **slug:** `agriturismo-casa-fonsi-casalgrande`
- **città:** Casalgrande
- **indirizzo:** Via Campomaggiore, 9, 40050 Monteveglio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-fonsi-casalgrande
- **sito:** http://www.casafonsi.it/
- **Google Maps:** https://maps.google.com/?cid=10606378982122068627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-fonsi-casalgrande.it.html

### 6. BED AND BREAKFAST LA SFINGE
- **id:** `eb6ffe44-56ff-41a1-96dc-5abcb9f3769f`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-sfinge-casalgrande`
- **città:** Casalgrande
- **indirizzo:** Via G. Garibaldi, 12, 42013 Casalgrande RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-sfinge-casalgrande
- **sito:** http://www.bandblasfinge.it/
- **Google Maps:** https://maps.google.com/?cid=17918121461585433186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-sfinge-casalgrande.it.html

### 7. Borgo Del Castello
- **id:** `7871a96b-63b6-4dbd-aa27-c063394e069a`
- **source:** onboarding
- **slug:** `borgo-del-castello-casalgrande`
- **città:** Casalgrande
- **indirizzo:** Via Castello Casalgrande, 6, 42013 Casalgrande RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-del-castello-casalgrande
- **sito:** http://www.affittosubito.com/emiliaromagna/reggioemilia/BBBorgodelCastello.php
- **Google Maps:** https://maps.google.com/?cid=9886345502673924734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-del-castello-casalgrande.it.html

### 8. Casa Agostino
- **id:** `b70c2740-9532-4fd3-ad9b-c426e61fbb4a`
- **source:** onboarding
- **slug:** `casa-agostino-casalgrande`
- **città:** Casalgrande
- **indirizzo:** Via Europa, 50, 42013 Casalgrande RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-agostino-casalgrande
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8443036885262584517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-agostino-casalgrande.it.html

### 9. Casa della Ludo B&B
- **id:** `f393a606-b3b9-4f63-9a84-6e8ddffbb4c0`
- **source:** onboarding
- **slug:** `casa-della-ludo-b-b-casalgrande`
- **città:** Casalgrande
- **indirizzo:** di, Via Statutaria, 152, 42013 Sant'Antonino RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-della-ludo-b-b-casalgrande
- **sito:** http://casadellaludo.it/
- **Google Maps:** https://maps.google.com/?cid=11710402364835195912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-della-ludo-b-b-casalgrande.it.html

### 10. CASA EMANUELA 'Il nostro nido d'amore "
- **id:** `2f78fc26-5b50-47b0-92fd-a0976af3fd7e`
- **source:** onboarding
- **slug:** `casa-emanuela-il-nostro-nido-d-amore-casalgrande`
- **città:** Casalgrande
- **indirizzo:** Via Canale, 44, 42013 Casalgrande RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-emanuela-il-nostro-nido-d-amore-casalgrande
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=555391204859295695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-emanuela-il-nostro-nido-d-amore-casalgrande.it.html

### 11. Casalgrande Hotel
- **id:** `a5263a52-a0d5-4ff2-9f00-6328b54a99ba`
- **source:** onboarding
- **slug:** `casalgrande-hotel-casalgrande`
- **città:** Casalgrande
- **indirizzo:** Via XXV Aprile, 27, 42013 Casalgrande RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casalgrande-hotel-casalgrande
- **sito:** http://www.casalgrandehotel.it/
- **Google Maps:** https://maps.google.com/?cid=16314659512118524045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casalgrande-hotel-casalgrande.it.html

### 12. Giada Bed & Breakfast
- **id:** `f9a586c7-2c7b-49b4-b529-9025f627085f`
- **source:** onboarding
- **slug:** `giada-bed-breakfast-casalgrande`
- **città:** Casalgrande
- **indirizzo:** 42013 Casalgrande RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giada-bed-breakfast-casalgrande
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7471481512094333759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giada-bed-breakfast-casalgrande.it.html

### 13. La Riserva
- **id:** `b8a2609e-9444-4bc8-8b8d-dbde7854dd36`
- **source:** onboarding
- **slug:** `la-riserva-casalgrande`
- **città:** Casalgrande
- **indirizzo:** Via Colatore, 36, 42013 Casalgrande RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-riserva-casalgrande
- **sito:** http://www.lariserva.org/
- **Google Maps:** https://maps.google.com/?cid=592758194085905066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-riserva-casalgrande.it.html

### 14. La Ruota Rooms
- **id:** `93e5121d-1e13-4a87-8b38-af04541d3e75`
- **source:** onboarding
- **slug:** `la-ruota-rooms-casalgrande`
- **città:** Casalgrande
- **indirizzo:** Via Livatino Rosario, 8, 42013 Casalgrande RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ruota-rooms-casalgrande
- **sito:** https://laruotarooms.it/
- **Google Maps:** https://maps.google.com/?cid=17430571072892525856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ruota-rooms-casalgrande.it.html

### 15. Trattoria Dei Due Citroni
- **id:** `96aef32f-ea53-4c51-b637-04aac2e561bc`
- **source:** onboarding
- **slug:** `trattoria-dei-due-citroni-carmagnola`
- **città:** Casalgrasso
- **indirizzo:** Via Torino, 75, 12030 Casalgrasso CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-dei-due-citroni-carmagnola
- **sito:** https://www.trattoriaduecitroni.it/
- **Google Maps:** https://maps.google.com/?cid=9255855751861944889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-dei-due-citroni-carmagnola.it.html

### 16. Agriturismo Camigliatello "La Corte dei Pini"
- **id:** `42907e73-7d68-4e22-aeee-2a752a9f2817`
- **source:** onboarding
- **slug:** `agriturismo-camigliatello-la-corte-dei-pini-casali-del-manco`
- **città:** Casali del Manco
- **indirizzo:** Contrada Colle Lungo snc, 87058 Colle Lungo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-camigliatello-la-corte-dei-pini-casali-del-manco
- **sito:** https://www.lacortedeipini.it/
- **Google Maps:** https://maps.google.com/?cid=3923471359190744158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-camigliatello-la-corte-dei-pini-casali-del-manco.it.html

### 17. Centro Sportivo lorica, B&BForesteria, Canoe, Pedalò, Bar Ristorante, Sala eventi, Terrazza panoramica.
- **id:** `52507d06-8c53-47d9-9d5d-0d5b0ddb5324`
- **source:** onboarding
- **slug:** `centro-sportivo-lorica-b-bforesteria-canoe-pedal-casali-del-manco`
- **città:** Casali del Manco
- **indirizzo:** Lungolago, 87055 San Giovanni in Fiore CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/centro-sportivo-lorica-b-bforesteria-canoe-pedal-casali-del-manco
- **sito:** http://www.centrosportivolorica.it/
- **Google Maps:** https://maps.google.com/?cid=9909474128997063485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/centro-sportivo-lorica-b-bforesteria-canoe-pedal-casali-del-manco.it.html

### 18. Hotel Casa del Maestro - Lorica
- **id:** `079d04d5-3680-4c83-8bfa-119e40a106f7`
- **source:** onboarding
- **slug:** `hotel-casa-del-maestro-lorica-casali-del-manco`
- **città:** Casali del Manco
- **indirizzo:** Via Nazionale, 14, 87050 Lorica CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casa-del-maestro-lorica-casali-del-manco
- **sito:** https://www.facebook.com/profile.php?id=61588602233901
- **Google Maps:** https://maps.google.com/?cid=7036928416740857584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casa-del-maestro-lorica-casali-del-manco.it.html

### 19. HOTEL PARK 108 - SPA - Centro Benessere - Palestra - Ristorante in Sila
- **id:** `8585958d-ecb6-4d25-9db4-bd61f52d7560`
- **source:** onboarding
- **slug:** `hotel-park-108-spa-centro-benessere-palestra-ris-casali-del-manco`
- **città:** Casali del Manco
- **indirizzo:** Via Nazionale, 86, 87055 Lorica CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-park-108-spa-centro-benessere-palestra-ris-casali-del-manco
- **sito:** http://www.hotelpark108.it/
- **Google Maps:** https://maps.google.com/?cid=13240778614667574375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-park-108-spa-centro-benessere-palestra-ris-casali-del-manco.it.html

### 20. Hotel Ristorante Aquila & Edelweiss
- **id:** `3fab6925-558d-4135-b660-c0d6be88f000`
- **source:** onboarding
- **slug:** `hotel-ristorante-aquila-edelweiss-casali-del-manco`
- **città:** Casali del Manco
- **indirizzo:** Via Stazione, 15, 87052 Camigliatello Silano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-aquila-edelweiss-casali-del-manco
- **sito:** http://www.hotelaquilaedelweiss.com/
- **Google Maps:** https://maps.google.com/?cid=17706148402893343644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-aquila-edelweiss-casali-del-manco.it.html

### 21. Lorica Suite Lago
- **id:** `aadb8060-93e2-4ddb-9f28-c619e133cf2e`
- **source:** onboarding
- **slug:** `lorica-suite-lago-casali-del-manco`
- **città:** Casali del Manco
- **indirizzo:** SP245, 87059 Lorica CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lorica-suite-lago-casali-del-manco
- **sito:** http://www.loricasuitelago.it/
- **Google Maps:** https://maps.google.com/?cid=4995153301529216703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lorica-suite-lago-casali-del-manco.it.html

### 22. LorichiAmo B&b
- **id:** `32b15965-91cd-4e6b-85ba-b17e6b723015`
- **source:** onboarding
- **slug:** `lorichiamo-b-b-casali-del-manco`
- **città:** Casali del Manco
- **indirizzo:** Via Nazionale, 62, 87055 Lorica CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lorichiamo-b-b-casali-del-manco
- **sito:** https://www.lorichiamo.com/
- **Google Maps:** https://maps.google.com/?cid=5184253060878402646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lorichiamo-b-b-casali-del-manco.it.html

### 23. Old Calabria Torre Camigliati
- **id:** `a1b8ae57-a865-4c00-b731-fd150e4af1ce`
- **source:** onboarding
- **slug:** `old-calabria-torre-camigliati-casali-del-manco`
- **città:** Casali del Manco
- **indirizzo:** Via dei Camigliati, 18, 87052 Camigliatello Silano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/old-calabria-torre-camigliati-casali-del-manco
- **sito:** http://www.torrecamigliati.com/
- **Google Maps:** https://maps.google.com/?cid=4022261595082457311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/old-calabria-torre-camigliati-casali-del-manco.it.html

### 24. Residenza Lorica - Prenota Hotel in Sila, sul lago Arvo - Parco Nazionale della Sila - Ristorante - Pizzeria
- **id:** `c4371a62-887d-4e34-9fa6-3ce361f748ef`
- **source:** onboarding
- **slug:** `residenza-lorica-prenota-hotel-in-sila-sul-lago-casali-del-manco`
- **città:** Casali del Manco
- **indirizzo:** SS108bis, 87055 Lorica CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-lorica-prenota-hotel-in-sila-sul-lago-casali-del-manco
- **sito:** https://www.residenzalorica.it/
- **Google Maps:** https://maps.google.com/?cid=6413644442781331798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-lorica-prenota-hotel-in-sila-sul-lago-casali-del-manco.it.html

### 25. Affittacamere Borgocapo
- **id:** `f742a119-24e0-49f8-bafe-8a7ce926e4cf`
- **source:** onboarding
- **slug:** `affittacamere-borgocapo-casalincontrada`
- **città:** Casalincontrada
- **indirizzo:** Via Maiella, 151, 66012 Casalincontrada CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-borgocapo-casalincontrada
- **sito:** http://www.borgocapo.it/
- **Google Maps:** https://maps.google.com/?cid=2110485503546844971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-borgocapo-casalincontrada.it.html

### 26. Agriturismo Ciuccunit
- **id:** `22902567-0f7f-4a5d-93fd-9db43589c097`
- **source:** onboarding
- **slug:** `agriturismo-ciuccunit-casalincontrada`
- **città:** Casalincontrada
- **indirizzo:** Via Alento Strada Conunale, 107, 66012 Casalincontrada CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ciuccunit-casalincontrada
- **sito:** http://www.agriturismociuccunit.it/
- **Google Maps:** https://maps.google.com/?cid=13846360711423382013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ciuccunit-casalincontrada.it.html

### 27. B&B La Casa di Anna
- **id:** `e114ff44-1862-45f9-af9b-ad8bb8cea8ba`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-anna-casalincontrada`
- **città:** Casalincontrada
- **indirizzo:** via alento, 66, 66012 Casalincontrada CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-anna-casalincontrada
- **sito:** https://www.lacasadiannabnb.it/
- **Google Maps:** https://maps.google.com/?cid=9198953028807028680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-anna-casalincontrada.it.html

### 28. Agriturismo Cascina Graziosa AGMA
- **id:** `9b7ab95a-7f3d-4b66-bd60-0ca7bf07f2f3`
- **source:** onboarding
- **slug:** `agriturismo-cascina-graziosa-agma-casalino`
- **città:** Casalino
- **indirizzo:** Cascina Graziosa, 1, 28060 Casalino NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-graziosa-agma-casalino
- **sito:** http://agriturismograziosa.it/
- **Google Maps:** https://maps.google.com/?cid=5016465157067047792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-graziosa-agma-casalino.it.html

### 29. Il Giarolo Bed & Breakfast cameriano casalino novara
- **id:** `f93c8808-4eaa-49b8-8cec-031061488174`
- **source:** onboarding
- **slug:** `il-giarolo-bed-breakfast-cameriano-casalino-nova-casalino`
- **città:** Casalino
- **indirizzo:** Via Giarolo, 9, 28060 Cameriano NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giarolo-bed-breakfast-cameriano-casalino-nova-casalino
- **sito:** http://www.ilgiarolo.it/
- **Google Maps:** https://maps.google.com/?cid=4461527479559654695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giarolo-bed-breakfast-cameriano-casalino-nova-casalino.it.html

### 30. Al Torrione - Foresteria
- **id:** `96254c2a-4d8b-4a45-b120-697795ac360a`
- **source:** onboarding
- **slug:** `al-torrione-foresteria-casalmaggiore`
- **città:** Casalmaggiore
- **indirizzo:** Via Vaghi, 13, 26041 Casalmaggiore CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-torrione-foresteria-casalmaggiore
- **sito:** http://www.altorrione.it/
- **Google Maps:** https://maps.google.com/?cid=8965493603409001007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-torrione-foresteria-casalmaggiore.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

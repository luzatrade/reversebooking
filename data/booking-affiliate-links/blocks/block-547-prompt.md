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

## Batch 547 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villa Dell'Annunziata
- **id:** `87018859-fadc-4e66-b0de-42106c2698cf`
- **source:** onboarding
- **slug:** `villa-dell-annunziata-rieti`
- **città:** Rieti
- **indirizzo:** Via Foresta, 26, 02100 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-dell-annunziata-rieti
- **sito:** http://www.villadellannunziata.com/
- **Google Maps:** https://maps.google.com/?cid=2968676180483588954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-dell-annunziata-rieti.it.html

### 2. Villa Vallerosa
- **id:** `27785503-676d-4c4f-97d7-b1fcbe31d090`
- **source:** onboarding
- **slug:** `villa-vallerosa-rieti`
- **città:** Rieti
- **indirizzo:** Via Vallerosa, 27, 02040 Rieti RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-vallerosa-rieti
- **sito:** http://www.villavallerosa.it/
- **Google Maps:** https://maps.google.com/?cid=17805078755953933795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-vallerosa-rieti.it.html

### 3. Bed e Breakfast Casa La Preziosa Mondovì
- **id:** `beefb6d2-b7c6-4d5d-9959-5530e0549df9`
- **source:** onboarding
- **slug:** `bed-e-breakfast-casa-la-preziosa-mondovi-rifreddo`
- **città:** Rifreddo
- **indirizzo:** Str. Rifreddo, 67, 12084 Rifreddo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-e-breakfast-casa-la-preziosa-mondovi-rifreddo
- **sito:** https://www.facebook.com/Casa-La-Preziosa-Mondov%C3%AC-174315963087035/
- **Google Maps:** https://maps.google.com/?cid=6399256820130393191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-e-breakfast-casa-la-preziosa-mondovi-rifreddo.it.html

### 4. La Casa Nel Bosco
- **id:** `b06ac7f0-3cc2-4058-ae70-67d0508e5af4`
- **source:** onboarding
- **slug:** `la-casa-nel-bosco-anzi`
- **città:** Rifreddo
- **indirizzo:** Località Casone, Caprara Bosco, di, 85010 Rifreddo PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-nel-bosco-anzi
- **sito:** http://villaggiolacasanelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=9674933335398949771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-nel-bosco-anzi.it.html

### 5. Agrimar
- **id:** `86aa7967-e19a-4321-b07d-1c6491cfcf3a`
- **source:** onboarding
- **slug:** `agrimar-calcata`
- **città:** Rignano Flaminio
- **indirizzo:** Località Monte Cerasa, 2, 00068 Rignano Flaminio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrimar-calcata
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17003610908992673287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrimar-calcata.it.html

### 6. Agriturismo "I Tre Tigli" - Ristorante - Pizzeria - Eventi - Camere
- **id:** `b10ea2e2-c64b-4a3c-afb9-9a519aafb71f`
- **source:** onboarding
- **slug:** `agriturismo-i-tre-tigli-ristorante-pizzeria-even-calcata`
- **città:** Rignano Flaminio
- **indirizzo:** Località Monte Cerasa, 00068 Rignano Flaminio RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-tre-tigli-ristorante-pizzeria-even-calcata
- **sito:** https://www.agriturismoitretigli.it/
- **Google Maps:** https://maps.google.com/?cid=7323333828973799897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-tre-tigli-ristorante-pizzeria-even-calcata.it.html

### 7. Albergo Ristorante Fontana
- **id:** `708a5017-b69d-4f24-aa2e-45a7601998ad`
- **source:** onboarding
- **slug:** `albergo-ristorante-fontana-rimella`
- **città:** Rimella
- **indirizzo:** Localita' Centro 15, 13020 Rimella VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-fontana-rimella
- **sito:** http://www.rimellawalser.it/albergo_fontana.htm
- **Google Maps:** https://maps.google.com/?cid=12937810110823313703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-fontana-rimella.it.html

### 8. Casa Gemma
- **id:** `4019b049-2412-47a9-868f-8915f58aefcb`
- **source:** onboarding
- **slug:** `casa-gemma-rimella`
- **città:** Rimella
- **indirizzo:** Localita' Centro, 15, 13020 Rimella VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-gemma-rimella
- **sito:** https://www.walserhouse.com/
- **Google Maps:** https://maps.google.com/?cid=7934478763902536215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-gemma-rimella.it.html

### 9. Walser House Albergo Diffuso
- **id:** `4c7432b1-e103-4512-ac2f-72f188d993a7`
- **source:** onboarding
- **slug:** `walser-house-albergo-diffuso-bannio-anzino`
- **città:** Rimella
- **indirizzo:** Via per San Gottardo, 13020 Rimella VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/walser-house-albergo-diffuso-bannio-anzino
- **sito:** https://www.walserhouse.com/
- **Google Maps:** https://maps.google.com/?cid=11965460808832185899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/walser-house-albergo-diffuso-bannio-anzino.it.html

### 10. A casa da noi
- **id:** `52caca56-e7c1-4232-b2b9-189a281fcbae`
- **source:** onboarding
- **slug:** `a-casa-da-noi-rimini`
- **città:** Rimini
- **indirizzo:** Via Trai, 6/8, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-da-noi-rimini
- **sito:** http://www.acasadanoi.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=15892703981209110745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-da-noi-rimini.it.html

### 11. ACM ACasaMia welcHome hotel
- **id:** `8175639e-4794-4e57-be52-9c786a5995c8`
- **source:** onboarding
- **slug:** `acm-acasamia-welchome-hotel-rimini`
- **città:** Rimini
- **indirizzo:** Viale Renato Parisano, 34, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acm-acasamia-welchome-hotel-rimini
- **sito:** http://www.hotelacasamia.it/
- **Google Maps:** https://maps.google.com/?cid=15927246167892482935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acm-acasamia-welchome-hotel-rimini.it.html

### 12. Ada
- **id:** `5e6e6a37-bb37-470d-bede-75eb4c95e9e4`
- **source:** onboarding
- **slug:** `ada-rimini`
- **città:** Rimini
- **indirizzo:** Viale Giosuè Carducci, 3, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ada-rimini
- **sito:** http://www.hoteladarimini.it/
- **Google Maps:** https://maps.google.com/?cid=17342605786506428152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ada-rimini.it.html

### 13. Albergo Arcade
- **id:** `08a73df1-bc3d-46cd-9287-fa1a8cc0969a`
- **source:** onboarding
- **slug:** `albergo-arcade-arcade`
- **città:** Rimini
- **indirizzo:** Via Lagomaggio, 143/C, 47921 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-arcade-arcade
- **sito:** http://www.albergoarcade.com/
- **Google Maps:** https://maps.google.com/?cid=558234156960839969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-arcade-arcade.it.html

### 14. Albergo Serafini Rimini
- **id:** `a376be95-2559-4fc0-8f02-7b2d7520219f`
- **source:** onboarding
- **slug:** `albergo-serafini-rimini-rimini`
- **città:** Rimini
- **indirizzo:** Via Vincenzo Rinaldi, 20, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-serafini-rimini-rimini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11100598802308168096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-serafini-rimini-rimini.it.html

### 15. Aria
- **id:** `d4ca3d6d-63df-429c-83b4-c9511a41b452`
- **source:** onboarding
- **slug:** `aria-rimini`
- **città:** Rimini
- **indirizzo:** Viale Dandolo, 13, 47921 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aria-rimini
- **sito:** http://www.ariahotel.it/
- **Google Maps:** https://maps.google.com/?cid=669973987616381835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aria-rimini.it.html

### 16. Astoria Suite Hotel
- **id:** `8fbacbca-7d93-4a47-ac61-8c88494d6701`
- **source:** onboarding
- **slug:** `astoria-suite-hotel-rimini`
- **città:** Rimini
- **indirizzo:** Viale Amerigo Vespucci, 27, 47921 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/astoria-suite-hotel-rimini
- **sito:** https://www.astoriasuitehotel.com/
- **Google Maps:** https://maps.google.com/?cid=6242481593137501396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/astoria-suite-hotel-rimini.it.html

### 17. B&B Maria Serena
- **id:** `f10c5465-3c2b-462b-9cce-37f14941db40`
- **source:** onboarding
- **slug:** `b-b-maria-serena-rimini`
- **città:** Rimini
- **indirizzo:** Viale Ortigara, 31, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-maria-serena-rimini
- **sito:** https://www.hotelmariaserena.com/
- **Google Maps:** https://maps.google.com/?cid=614985857024289010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-maria-serena-rimini.it.html

### 18. B&B Suite Riviera
- **id:** `176858c5-a099-42f1-aa64-fcc06cb1e8a6`
- **source:** onboarding
- **slug:** `suite-riviera-bb-rimini-viserba`
- **città:** Rimini
- **indirizzo:** Viale Pietro Toscanelli, 48, 47921 Rimini (RN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-riviera-bb-rimini-viserba
- **sito:** https://www.suiterivierarimini.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=B%26B%20Suite%20Riviera%2044.08121%2012.556201
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-riviera-bb-rimini-viserba.it.html

### 19. Club House Rimini
- **id:** `141c3dfa-83a5-4a15-a0fe-e42b69ae6c7e`
- **source:** onboarding
- **slug:** `club-house-rimini-rimini`
- **città:** Rimini
- **indirizzo:** Viale Amerigo Vespucci, 52, 47900 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/club-house-rimini-rimini
- **sito:** https://www.clubhouse.it/
- **Google Maps:** https://maps.google.com/?cid=17578522752239220730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/club-house-rimini-rimini.it.html

### 20. Corso51 Suite Apartments - Rimini
- **id:** `21ab2c02-ce5a-4b5f-9fca-fda22376f78c`
- **source:** onboarding
- **slug:** `corso51-suite-apartments-rimini-rimini`
- **città:** Rimini
- **indirizzo:** Corso d'Augusto, 51, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corso51-suite-apartments-rimini-rimini
- **sito:** https://www.corso51.it/it
- **Google Maps:** https://maps.google.com/?cid=2050879796466650472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corso51-suite-apartments-rimini-rimini.it.html

### 21. DuoMo Hotel
- **id:** `161577f7-16a1-44f3-82f8-e41cdd00a4f1`
- **source:** onboarding
- **slug:** `duomo-hotel-rimini`
- **città:** Rimini
- **indirizzo:** Via Giordano Bruno, 28, 47921 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/duomo-hotel-rimini
- **sito:** http://www.duomohotel.com/
- **Google Maps:** https://maps.google.com/?cid=4052613568875162951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/duomo-hotel-rimini.it.html

### 22. Grand Hotel Rimini
- **id:** `3baf63a5-add8-40eb-ab68-1622e8bb282c`
- **source:** onboarding
- **slug:** `grand-hotel-rimini-rimini`
- **città:** Rimini
- **indirizzo:** Parco Federico Fellini, 1, 47921 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-rimini-rimini
- **sito:** https://grandhotelrimini.com/
- **Google Maps:** https://maps.google.com/?cid=16886380438505902988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-rimini-rimini.it.html

### 23. Hotel Accademia
- **id:** `dafd5ed4-0fa5-4f00-abcc-41c172247845`
- **source:** onboarding
- **slug:** `hotel-accademia-rimini`
- **città:** Rimini
- **indirizzo:** Viale Sabotino, 6, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-accademia-rimini
- **sito:** http://www.hotelaccademiarimini.com/
- **Google Maps:** https://maps.google.com/?cid=3640147830740987876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-accademia-rimini.it.html

### 24. Hotel Adria Nuova
- **id:** `de4baa55-d3d1-462a-8298-ba0b0f34828d`
- **source:** onboarding
- **slug:** `hotel-adria-nuova-adria`
- **città:** Rimini
- **indirizzo:** Viale Gabriele D'Annunzio, 6, 47921 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adria-nuova-adria
- **sito:** https://hoteladrianuova.it/
- **Google Maps:** https://maps.google.com/?cid=3727098228204389204&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adria-nuova-adria.it.html

### 25. Hotel Albergo Fatima
- **id:** `6d5dc6f6-54af-42bf-8138-47ced4e4c4c4`
- **source:** onboarding
- **slug:** `hotel-albergo-fatima-rimini`
- **città:** Rimini
- **indirizzo:** Viale Biagio Duranti, 2, 47922 Viserbella RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-fatima-rimini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=356296632942336580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-fatima-rimini.it.html

### 26. Hotel Albergo Miraggio
- **id:** `250d3a4c-1197-4a08-b5a7-09b2f91abc9f`
- **source:** onboarding
- **slug:** `hotel-albergo-miraggio-rimini`
- **città:** Rimini
- **indirizzo:** Viale Gabriele D'Annunzio, 23, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-miraggio-rimini
- **sito:** https://www.hotelmiraggio.com/
- **Google Maps:** https://maps.google.com/?cid=11811561358339643975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-miraggio-rimini.it.html

### 27. Hotel Ambasciatori Rimini
- **id:** `f6c8df96-5354-4b7e-ad27-91e0e9fee9ca`
- **source:** onboarding
- **slug:** `hotel-ambasciatori-rimini-rimini`
- **città:** Rimini
- **indirizzo:** Viale Amerigo Vespucci, 22, 47921 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ambasciatori-rimini-rimini
- **sito:** https://www.hotelambasciatori.it/
- **Google Maps:** https://maps.google.com/?cid=3760062838399132474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ambasciatori-rimini-rimini.it.html

### 28. Hotel Arno Rimini
- **id:** `2ebf4162-09a3-4121-93a9-95f503c8808d`
- **source:** onboarding
- **slug:** `hotel-arno-rimini-armo`
- **città:** Rimini
- **indirizzo:** Viale Giacinto Martinelli, 9, 47924 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-arno-rimini-armo
- **sito:** https://www.adriaticovacanze.info/
- **Google Maps:** https://maps.google.com/?cid=1915430281219689972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-arno-rimini-armo.it.html

### 29. Hotel Ausonia B&B RiMiNi - Sito Ufficiale
- **id:** `ea7eb513-7146-4037-bb4f-972799fcc804`
- **source:** onboarding
- **slug:** `hotel-ausonia-b-b-rimini-sito-ufficiale-rimini`
- **città:** Rimini
- **indirizzo:** Viale Misurata, 51, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ausonia-b-b-rimini-sito-ufficiale-rimini
- **sito:** http://www.hotelinrimini.it/
- **Google Maps:** https://maps.google.com/?cid=1052038833047134801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ausonia-b-b-rimini-sito-ufficiale-rimini.it.html

### 30. Hotel B&B Ardea Rimini
- **id:** `432975b3-c7ae-47b9-a6af-db1a5d56abe6`
- **source:** onboarding
- **slug:** `hotel-b-b-ardea-rimini-rimini`
- **città:** Rimini
- **indirizzo:** Viale Brescia, 6, 47924 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-b-b-ardea-rimini-rimini
- **sito:** https://www.hotelardearimini.it/
- **Google Maps:** https://maps.google.com/?cid=11515038463232188423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-b-b-ardea-rimini-rimini.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

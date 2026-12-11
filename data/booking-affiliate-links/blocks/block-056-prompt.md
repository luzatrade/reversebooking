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

## Batch 056 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Breakfast Amalfi Coast
- **id:** `568d640d-b9f8-4b3f-b663-7e7c47f2e6ab`
- **source:** onboarding
- **slug:** `bed-breakfast-amalfi-coast-amalfi`
- **città:** Amalfi
- **indirizzo:** Via XXV Luglio, 155, 84013 Cava de' Tirreni SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-amalfi-coast-amalfi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11903264599737101379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-amalfi-coast-amalfi.it.html

### 2. Bed & Breakfast Ercole di Amalfi
- **id:** `92bb1d55-2275-4dd8-aa0c-7c5049fb37c0`
- **source:** onboarding
- **slug:** `bed-breakfast-ercole-di-amalfi-amalfi`
- **città:** Amalfi
- **indirizzo:** Via Giovanni d'Amalfi, 29 bis, 84011 Amalfi SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-ercole-di-amalfi-amalfi
- **sito:** http://www.ercolediamalfi.it/
- **Google Maps:** https://maps.google.com/?cid=7494079192716590435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-ercole-di-amalfi-amalfi.it.html

### 3. Cava Resort Costa d'Amalfi
- **id:** `3ef817fa-0f08-4edc-96e5-4c24fed63ed0`
- **source:** onboarding
- **slug:** `cava-resort-costa-d-amalfi-amalfi`
- **città:** Amalfi
- **indirizzo:** Via Edoardo de Filippis, 72, 84013 Cava de' Tirreni SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cava-resort-costa-d-amalfi-amalfi
- **sito:** http://www.booking.com/Share-klMBHW
- **Google Maps:** https://maps.google.com/?cid=3457507668558621877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cava-resort-costa-d-amalfi-amalfi.it.html

### 4. Dint' a Torre Bed & Breakfast
- **id:** `af24b56f-d27e-4984-bbc4-676d8923a49b`
- **source:** onboarding
- **slug:** `dint-a-torre-bed-breakfast-amalfi`
- **città:** Amalfi
- **indirizzo:** Via Valle delle Ferriere, 52, 84010 Pontone SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dint-a-torre-bed-breakfast-amalfi
- **sito:** http://www.dint-a-torre.com/
- **Google Maps:** https://maps.google.com/?cid=4067735018423823104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dint-a-torre-bed-breakfast-amalfi.it.html

### 5. Donna Giulia
- **id:** `920ed86b-7ae1-44f7-86c9-af7a9e277386`
- **source:** onboarding
- **slug:** `donna-giulia-amalfi`
- **città:** Amalfi
- **indirizzo:** Via Roberto Il Guiscardo, 47, 84011 Amalfi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donna-giulia-amalfi
- **sito:** http://airbnb.it/h/depandance-donnagiulia-amalfi
- **Google Maps:** https://maps.google.com/?cid=11231454024052243006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donna-giulia-amalfi.it.html

### 6. Hotel Amalfi
- **id:** `7f8760ed-c891-4d4b-816f-9af1500e86a9`
- **source:** onboarding
- **slug:** `hotel-amalfi-amalfi`
- **città:** Amalfi
- **indirizzo:** Via dei Pastai, 3, 84011 Amalfi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-amalfi-amalfi
- **sito:** https://www.hamalfi.it/
- **Google Maps:** https://maps.google.com/?cid=4786384870780642206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-amalfi-amalfi.it.html

### 7. Hotel Aurora Amalfi
- **id:** `17d03e57-7c58-4dc0-9ead-6c77e91f44e9`
- **source:** onboarding
- **slug:** `hotel-aurora-amalfi-amalfi`
- **città:** Amalfi
- **indirizzo:** Piazzale dei Protontini, 7, 84011 Amalfi SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aurora-amalfi-amalfi
- **sito:** http://www.aurora-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=15570629246994043547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aurora-amalfi-amalfi.it.html

### 8. Hotel Croce di Amalfi
- **id:** `62d02dc0-8b64-4296-9d70-9f713319b0f5`
- **source:** onboarding
- **slug:** `hotel-croce-di-amalfi-amalfi`
- **città:** Amalfi
- **indirizzo:** Salita S. Nicola dei Greci, 13/15, 84011 Amalfi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-croce-di-amalfi-amalfi
- **sito:** http://www.hotelcrocediamalfi.it/
- **Google Maps:** https://maps.google.com/?cid=10367623047005950151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-croce-di-amalfi-amalfi.it.html

### 9. Hotel Fontana
- **id:** `85a6fead-b1f6-4a02-874d-53f3f79def82`
- **source:** onboarding
- **slug:** `hotel-fontana-amalfi`
- **città:** Amalfi
- **indirizzo:** Piazza Duomo, 7, 84011 Amalfi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fontana-amalfi
- **sito:** https://www.hotelfontanaamalfi.it/
- **Google Maps:** https://maps.google.com/?cid=7441235463844924414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fontana-amalfi.it.html

### 10. Hotel Luna Convento
- **id:** `18d6b01d-e54f-4fc7-a77e-14f1eeec301a`
- **source:** onboarding
- **slug:** `hotel-luna-convento-amalfi`
- **città:** Amalfi
- **indirizzo:** Via Pantaleone Comite, 33, 84011 Amalfi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-luna-convento-amalfi
- **sito:** http://www.lunahotel.it/
- **Google Maps:** https://maps.google.com/?cid=1058070478111094026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-luna-convento-amalfi.it.html

### 11. Hotel Santa Caterina
- **id:** `da43d0f3-7d0a-46ee-80a6-0132efc9c5d6`
- **source:** onboarding
- **slug:** `hotel-santa-caterina-amalfi`
- **città:** Amalfi
- **indirizzo:** Via Nazionale Statale Amalfitana, 9, 84011 Amalfi (SA), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-caterina-amalfi
- **sito:** https://www.hotelsantacaterina.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Hotel%20Santa%20Caterina%2040.630556%2014.593611
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-caterina-amalfi.it.html

### 12. Il Porticciolo di Amalfi room & breakfast
- **id:** `647ce448-0b3b-4267-865b-fd218842b1bb`
- **source:** onboarding
- **slug:** `il-porticciolo-di-amalfi-room-breakfast-amalfi`
- **città:** Amalfi
- **indirizzo:** V. Annunziatella, 38, 84011 Amalfi SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-porticciolo-di-amalfi-room-breakfast-amalfi
- **sito:** http://www.amalfiporticciolo.it/
- **Google Maps:** https://maps.google.com/?cid=923869235687369108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-porticciolo-di-amalfi-room-breakfast-amalfi.it.html

### 13. La Bambagina Bed and Breakfast
- **id:** `88a415c4-57da-4498-8ce8-3cb604f4a0c0`
- **source:** onboarding
- **slug:** `la-bambagina-bed-and-breakfast-amalfi`
- **città:** Amalfi
- **indirizzo:** Largo Duchi Piccolomini, 2, 84011 Amalfi SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bambagina-bed-and-breakfast-amalfi
- **sito:** https://labambagina.it/
- **Google Maps:** https://maps.google.com/?cid=10620060371726625953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bambagina-bed-and-breakfast-amalfi.it.html

### 14. La Dimora del Maestro
- **id:** `fa60f55d-ae97-4239-aca6-b4e7db95e0fb`
- **source:** onboarding
- **slug:** `la-dimora-del-maestro-amalfi`
- **città:** Amalfi
- **indirizzo:** Via Mauro Comite, 39, 84011 Amalfi SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-del-maestro-amalfi
- **sito:** http://www.dimoradelmaestro.it/
- **Google Maps:** https://maps.google.com/?cid=5120051609499496102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-del-maestro-amalfi.it.html

### 15. Locanda Costa D'Amalfi
- **id:** `86a6acf6-92e5-4788-a3a4-d4b84cb49515`
- **source:** onboarding
- **slug:** `locanda-costa-d-amalfi-amalfi`
- **città:** Amalfi
- **indirizzo:** Via Giovanni Augustariccio, 50, 84011 Amalfi SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-costa-d-amalfi-amalfi
- **sito:** https://www.locandacostadamalfi.it/
- **Google Maps:** https://maps.google.com/?cid=14880007424167079008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-costa-d-amalfi-amalfi.it.html

### 16. Palazzo Vitagliano
- **id:** `aac59aca-11a2-4b42-ae09-a5cafc35ab98`
- **source:** onboarding
- **slug:** `palazzo-vitagliano-amalfi`
- **città:** Amalfi
- **indirizzo:** Via Matteo Camera, 5, 84011 Amalfi SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-vitagliano-amalfi
- **sito:** http://www.palazzovitagliano.it/
- **Google Maps:** https://maps.google.com/?cid=5097145012334704332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-vitagliano-amalfi.it.html

### 17. Villa Lara Hotel
- **id:** `92c72d2d-06c8-4561-aece-4ecff807b013`
- **source:** onboarding
- **slug:** `villa-lara-hotel-amalfi`
- **città:** Amalfi
- **indirizzo:** Via delle Cartiere, 1, 84011 Amalfi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lara-hotel-amalfi
- **sito:** http://www.villalara.it/
- **Google Maps:** https://maps.google.com/?cid=4552877887968698365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lara-hotel-amalfi.it.html

### 18. Villa Maria B&B - Pogerola di Amalfi
- **id:** `69b0fd88-5231-4531-8b86-5f386d83c742`
- **source:** onboarding
- **slug:** `villa-maria-b-b-pogerola-di-amalfi-amalfi`
- **città:** Amalfi
- **indirizzo:** Piazza Gaetano Amodio, 1, 84011 Amalfi SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maria-b-b-pogerola-di-amalfi-amalfi
- **sito:** http://www.villamariaamalfi.it/
- **Google Maps:** https://maps.google.com/?cid=9983235647541034965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maria-b-b-pogerola-di-amalfi-amalfi.it.html

### 19. Vista d’ Amalfi
- **id:** `d9efe3a8-90cd-4742-8574-d3cac73f1fa5`
- **source:** onboarding
- **slug:** `vista-d-amalfi-amalfi`
- **città:** Amalfi
- **indirizzo:** Via Matteo Camera, 17, 84011 Amalfi SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vista-d-amalfi-amalfi
- **sito:** http://www.vistadamalfi.it/
- **Google Maps:** https://maps.google.com/?cid=6963341996668589725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vista-d-amalfi-amalfi.it.html

### 20. Agriturismo Madonna di Piana, di Masili Luigi
- **id:** `86d2ada2-adc3-4096-b5d2-243a471c6c58`
- **source:** onboarding
- **slug:** `agriturismo-madonna-di-piana-di-masili-luigi-amandola`
- **città:** Amandola
- **indirizzo:** Contrada Madonna di Piana, 63857 Amandola FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-madonna-di-piana-di-masili-luigi-amandola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10178682578617375743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-madonna-di-piana-di-masili-luigi-amandola.it.html

### 21. Area Sosta Camper Sibillini
- **id:** `b9fccf7f-b79c-451a-9196-cf26d635d8ba`
- **source:** onboarding
- **slug:** `area-sosta-camper-sibillini-amandola`
- **città:** Amandola
- **indirizzo:** V. Ugo la Malfa, 12, 63857 Amandola FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/area-sosta-camper-sibillini-amandola
- **sito:** https://www.sibillini.net/chiedi_sibilla/areeCamper/index.php
- **Google Maps:** https://maps.google.com/?cid=2551485823299806267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/area-sosta-camper-sibillini-amandola.it.html

### 22. B&B Borgo delle fate
- **id:** `8a28518c-1fc9-483b-85fd-7a580c2690a0`
- **source:** onboarding
- **slug:** `b-b-borgo-delle-fate-amandola`
- **città:** Amandola
- **indirizzo:** Via Guglielmucci, 2, 63857 Amandola FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-delle-fate-amandola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5844608813313606084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-delle-fate-amandola.it.html

### 23. B&B Casa Friano
- **id:** `742076c5-63ef-4ce7-b31a-8f72b62dd62b`
- **source:** onboarding
- **slug:** `b-b-casa-friano-amandola`
- **città:** Amandola
- **indirizzo:** Friano 1, 63857 Amandola FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-friano-amandola
- **sito:** https://goo.gl/gCtUKO
- **Google Maps:** https://maps.google.com/?cid=14167121764721860589&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-friano-amandola.it.html

### 24. Borgo al Bosco
- **id:** `8799c1a9-a78c-428b-b85f-366b08f7ed60`
- **source:** onboarding
- **slug:** `borgo-al-bosco-amandola`
- **città:** Amandola
- **indirizzo:** Via Cappuccini, 63857 Amandola FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-al-bosco-amandola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=165298899369892868&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-al-bosco-amandola.it.html

### 25. Casa vacanze il Vicolo
- **id:** `6b98e582-ad70-4d80-b5d3-f46ad53f5d82`
- **source:** onboarding
- **slug:** `casa-vacanze-il-vicolo-amandola`
- **città:** Amandola
- **indirizzo:** Via Vicolo Capocci n, 1, 63857 Amandola FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-il-vicolo-amandola
- **sito:** https://staid-hotel.com/casa-vacanze-quot-il-vicolo-quot-italy
- **Google Maps:** https://maps.google.com/?cid=15304730627149016033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-il-vicolo-amandola.it.html

### 26. DORMI DA ME DORMI DA RE
- **id:** `222b0223-7adc-4033-b9ef-4ca97086861c`
- **source:** onboarding
- **slug:** `dormi-da-me-dormi-da-re-amandola`
- **città:** Amandola
- **indirizzo:** Via Giovanni XXIII, 63857 Amandola FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dormi-da-me-dormi-da-re-amandola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7159933455100489643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dormi-da-me-dormi-da-re-amandola.it.html

### 27. Hotel Paradiso
- **id:** `7587be31-4daa-4de0-a2ff-179678f88687`
- **source:** onboarding
- **slug:** `hotel-paradiso-amandola`
- **città:** Amandola
- **indirizzo:** P.za Umberto I, 7, 63021 Amandola FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paradiso-amandola
- **sito:** http://www.sibillinihotels.it/
- **Google Maps:** https://maps.google.com/?cid=7855386756834136823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paradiso-amandola.it.html

### 28. La Mela Rosa
- **id:** `c518df43-7f88-43dd-bf33-c429f7bb90be`
- **source:** onboarding
- **slug:** `la-mela-rosa-amandola`
- **città:** Amandola
- **indirizzo:** Villa Caccianebbia, 4, 63857 Amandola FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-mela-rosa-amandola
- **sito:** https://www.lamelarosa.it/
- **Google Maps:** https://maps.google.com/?cid=6263748824813561022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-mela-rosa-amandola.it.html

### 29. Sibilroom ~ rooms & wellness
- **id:** `dcf65d71-2b0e-4c0a-86f2-c19fa81f6170`
- **source:** onboarding
- **slug:** `sibilroom-rooms-wellness-amandola`
- **città:** Amandola
- **indirizzo:** Via Guglielmucci, 63857 Amandola FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sibilroom-rooms-wellness-amandola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7675320407575654354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sibilroom-rooms-wellness-amandola.it.html

### 30. Villa Andreina
- **id:** `6181358e-44be-403a-9175-f8214cf6ea5b`
- **source:** onboarding
- **slug:** `villa-andreina-amandola`
- **città:** Amandola
- **indirizzo:** Via Cappuccini, 7, 63857 Amandola FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-andreina-amandola
- **sito:** http://villa-andreina.it/
- **Google Maps:** https://maps.google.com/?cid=13327299401978900739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-andreina-amandola.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

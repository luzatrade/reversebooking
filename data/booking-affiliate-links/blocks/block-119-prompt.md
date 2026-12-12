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

## Batch 119 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Baglio delle Rondini
- **id:** `e04e0a10-f48e-42cd-a1c8-392ae2af8509`
- **source:** onboarding
- **slug:** `baglio-delle-rondini-bagheria`
- **città:** Bagheria
- **indirizzo:** Viale Sant'Isidoro, 84, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baglio-delle-rondini-bagheria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8323633480110003858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baglio-delle-rondini-bagheria.it.html

### 2. Da Franco il Conte
- **id:** `7710ef0f-800d-41ad-ab30-2f819631bffe`
- **source:** onboarding
- **slug:** `da-franco-il-conte-bagheria`
- **città:** Bagheria
- **indirizzo:** Via Vallone de Spuches, 29/31, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-franco-il-conte-bagheria
- **sito:** http://www.oliveri1964.it/
- **Google Maps:** https://maps.google.com/?cid=2815412888303716438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-franco-il-conte-bagheria.it.html

### 3. Hotel Centrale
- **id:** `031bc2f0-0ada-4379-862d-b6dad01781a1`
- **source:** onboarding
- **slug:** `hotel-centrale-bagheria`
- **città:** Bagheria
- **indirizzo:** Via Greco, 5, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centrale-bagheria
- **sito:** http://www.hotelcentrale.biz/
- **Google Maps:** https://maps.google.com/?cid=11702861945301906647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centrale-bagheria.it.html

### 4. La Dimora dei Paladini
- **id:** `1dca3a78-ca26-4f63-bd76-b55ff63a9ec8`
- **source:** onboarding
- **slug:** `la-dimora-dei-paladini-bagheria`
- **città:** Bagheria
- **indirizzo:** Corso Butera, 232, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-dei-paladini-bagheria
- **sito:** https://www.ladimoradeipaladini.com/
- **Google Maps:** https://maps.google.com/?cid=9103566503018438899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-dei-paladini-bagheria.it.html

### 5. Oliver Hotel Di Oliveri Oliver
- **id:** `2da6930f-f54e-4cfd-97bc-b4a14140012a`
- **source:** onboarding
- **slug:** `oliver-hotel-di-oliveri-oliver-bagheria`
- **città:** Bagheria
- **indirizzo:** Via Dottor Filippo Buttitta, 41, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oliver-hotel-di-oliveri-oliver-bagheria
- **sito:** https://oliver-hotel-di-oliveri-oliver.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=8172853549395870802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oliver-hotel-di-oliveri-oliver-bagheria.it.html

### 6. Room Galletti-Inguaggiato
- **id:** `aa2db1d9-325e-4da8-bb31-3cbf429029f0`
- **source:** onboarding
- **slug:** `room-galletti-inguaggiato-casteldaccia`
- **città:** Bagheria
- **indirizzo:** Corso Butera, 116, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-galletti-inguaggiato-casteldaccia
- **sito:** https://roomgallettiinguag.wixsite.com/room-in-villa-gallet
- **Google Maps:** https://maps.google.com/?cid=15299719921901342361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-galletti-inguaggiato-casteldaccia.it.html

### 7. The Blue and Red Rooms - Bed and Breakfast Bagheria - B&B -
- **id:** `f0137dba-05a7-43e8-9007-7ded7d1609af`
- **source:** onboarding
- **slug:** `the-blue-and-red-rooms-bed-and-breakfast-bagheri-bagheria`
- **città:** Bagheria
- **indirizzo:** Via Dante Alighieri, 107, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-blue-and-red-rooms-bed-and-breakfast-bagheri-bagheria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15743349873089012349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-blue-and-red-rooms-bed-and-breakfast-bagheri-bagheria.it.html

### 8. Villa Buscemi
- **id:** `7014a457-4027-4653-858c-9489ba829b9b`
- **source:** onboarding
- **slug:** `villa-buscemi-bagheria`
- **città:** Bagheria
- **indirizzo:** Vicinale Parisi IV, 5, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-buscemi-bagheria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6031631237045288843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-buscemi-bagheria.it.html

### 9. Villa Oltremare resort
- **id:** `78ae1368-ceab-4ce5-845d-ae9251c61000`
- **source:** onboarding
- **slug:** `villa-oltremare-resort-bagheria`
- **città:** Bagheria
- **indirizzo:** Via S. Giovanni Bosco, 109, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-oltremare-resort-bagheria
- **sito:** http://www.villaoltremareresort.it/
- **Google Maps:** https://maps.google.com/?cid=11264767481213246630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-oltremare-resort-bagheria.it.html

### 10. Villa Scaduto Residence
- **id:** `8a85327d-6a81-4ba1-9ddb-ba92c1ab689d`
- **source:** onboarding
- **slug:** `villa-scaduto-residence-bagheria`
- **città:** Bagheria
- **indirizzo:** Corso Baldassare Scaduto, 9, 90011 Bagheria PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-scaduto-residence-bagheria
- **sito:** https://www.villascadutoresidence.it/
- **Google Maps:** https://maps.google.com/?cid=12889214550939547107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-scaduto-residence-bagheria.it.html

### 11. Alla Pieve
- **id:** `e471060b-87d5-44ae-b0cc-2116965c292f`
- **source:** onboarding
- **slug:** `alla-pieve-bagnacavallo`
- **città:** Bagnacavallo
- **indirizzo:** Piazzale Luciano Lama, 1, 48012 Bagnacavallo RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-pieve-bagnacavallo
- **sito:** https://hotel-stay.eu/alla-pieve-bagnacavallo-italy
- **Google Maps:** https://maps.google.com/?cid=12824184358272494773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-pieve-bagnacavallo.it.html

### 12. Antico Convento San Francesco
- **id:** `f9b025d7-ca6c-415a-8c60-086a940153ba`
- **source:** onboarding
- **slug:** `antico-convento-san-francesco-bagnacavallo`
- **città:** Bagnacavallo
- **indirizzo:** Via Luigi Cadorna, 10, 48012 Bagnacavallo RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-convento-san-francesco-bagnacavallo
- **sito:** https://www.anticoconventosanfrancesco.it/
- **Google Maps:** https://maps.google.com/?cid=4622829543747791209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-convento-san-francesco-bagnacavallo.it.html

### 13. B&B Villa dei Gelsi a Cotignola
- **id:** `76d5e003-d86c-45c0-8f49-bd967f1af90c`
- **source:** onboarding
- **slug:** `b-b-villa-dei-gelsi-a-cotignola-bagnacavallo`
- **città:** Bagnacavallo
- **indirizzo:** Via S. Giovanni, 8, 48033 Barbiano RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-dei-gelsi-a-cotignola-bagnacavallo
- **sito:** http://www.villadeigelsi.it/
- **Google Maps:** https://maps.google.com/?cid=9101044267410389940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-dei-gelsi-a-cotignola-bagnacavallo.it.html

### 14. Hotel Al Flor
- **id:** `4767d97e-4a42-4a9e-bcd9-2614bed3e572`
- **source:** onboarding
- **slug:** `hotel-al-flor-bagnacavallo`
- **città:** Bagnacavallo
- **indirizzo:** Via Chiusa, 37, 48012 Bagnacavallo RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-flor-bagnacavallo
- **sito:** https://www.hotelalflor.com/
- **Google Maps:** https://maps.google.com/?cid=11022655044142022374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-flor-bagnacavallo.it.html

### 15. Porta Mazzini Central Rooms
- **id:** `049bf596-a8d1-4c1c-90cd-c71e441bd62f`
- **source:** onboarding
- **slug:** `porta-mazzini-central-rooms-bagnacavallo`
- **città:** Bagnacavallo
- **indirizzo:** Via Giuseppe Mazzini, 39, 48012 Bagnacavallo RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/porta-mazzini-central-rooms-bagnacavallo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13046383192637453441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/porta-mazzini-central-rooms-bagnacavallo.it.html

### 16. Relais Casetta56
- **id:** `e09d61f0-77a4-47a2-aead-44d5f77f9a62`
- **source:** onboarding
- **slug:** `relais-casetta56-bagnacavallo`
- **città:** Bagnacavallo
- **indirizzo:** Via Chiusa, 56, 48012 Bagnacavallo RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-casetta56-bagnacavallo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16568028600478466899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-casetta56-bagnacavallo.it.html

### 17. Albergo delle Rose
- **id:** `e929276c-0ee7-4d5a-bd5e-bb5dfa247384`
- **source:** onboarding
- **slug:** `albergo-delle-rose-bagnara-calabra`
- **città:** Bagnara Calabra
- **indirizzo:** Corso Vittorio Emanuele II, 37, 89011 Bagnara Calabra RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-delle-rose-bagnara-calabra
- **sito:** https://www.albergodellerosebagnara.it/
- **Google Maps:** https://maps.google.com/?cid=9325712576076628389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-delle-rose-bagnara-calabra.it.html

### 18. B&B Bagnara Vista Mare
- **id:** `f3ea081a-48b1-491a-b63b-4da35c346985`
- **source:** onboarding
- **slug:** `b-b-bagnara-vista-mare-bagnara-calabra`
- **città:** Bagnara Calabra
- **indirizzo:** Via Don Giovanni Minzoni, 13, 89011 Bagnara Calabra RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bagnara-vista-mare-bagnara-calabra
- **sito:** https://www.bagnaravistamare.it/
- **Google Maps:** https://maps.google.com/?cid=16384523828029566402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bagnara-vista-mare-bagnara-calabra.it.html

### 19. B&B Da Nonna Rita
- **id:** `8b6539ab-8f58-47a5-abf5-3751166e297e`
- **source:** onboarding
- **slug:** `b-b-da-nonna-rita-bagnara-calabra`
- **città:** Bagnara Calabra
- **indirizzo:** Via Vittorio Emanuele III, n 38, 89011 Bagnara Calabra RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-nonna-rita-bagnara-calabra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12165180013595370445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-nonna-rita-bagnara-calabra.it.html

### 20. B&B Il Gabbiano
- **id:** `944d89da-d50d-48f4-8070-adacdd597929`
- **source:** onboarding
- **slug:** `b-b-il-gabbiano-bagnara-calabra`
- **città:** Bagnara Calabra
- **indirizzo:** Viale Filippo Turati, 61, 89011 Bagnara Calabra RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-gabbiano-bagnara-calabra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11560178701474742052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-gabbiano-bagnara-calabra.it.html

### 21. Bed & Breakfast Anna
- **id:** `4069b697-a043-458f-89f8-9cd5429cc0e8`
- **source:** onboarding
- **slug:** `bed-breakfast-anna-bagnara-calabra`
- **città:** Bagnara Calabra
- **indirizzo:** Uscita autostrada, SS 18 Tirrena Inferiore, 89011 Bagnara Calabra RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-anna-bagnara-calabra
- **sito:** https://francescastraveltips.com/bed-and-breakfast-quot-anna-quot-italy
- **Google Maps:** https://maps.google.com/?cid=3898388830955075730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-anna-bagnara-calabra.it.html

### 22. CHIUSO
- **id:** `118ef5b7-b571-4b9d-84b0-77e2698d022f`
- **source:** onboarding
- **slug:** `chiuso-bagnara-calabra`
- **città:** Bagnara Calabra
- **indirizzo:** Vico Parini, 1, 89011 Bagnara Calabra RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chiuso-bagnara-calabra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5177440838490886081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chiuso-bagnara-calabra.it.html

### 23. Dimora Don Ciccillo B&B
- **id:** `43809020-68de-41ae-ad99-7c031b25a9d5`
- **source:** onboarding
- **slug:** `dimora-don-ciccillo-b-b-bagnara-calabra`
- **città:** Bagnara Calabra
- **indirizzo:** Corso Vittorio Emanuele II, 124, 89011 Bagnara Calabra RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-don-ciccillo-b-b-bagnara-calabra
- **sito:** https://www.dimoradonciccillo.it/
- **Google Maps:** https://maps.google.com/?cid=3947366592169567969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-don-ciccillo-b-b-bagnara-calabra.it.html

### 24. Grand Hotel Victoria
- **id:** `08c3c87b-18ea-44d6-9bf0-3845e8751d8d`
- **source:** onboarding
- **slug:** `grand-hotel-victoria-bagnara-calabra`
- **città:** Bagnara Calabra
- **indirizzo:** Piazza Guglielmo Marconi, 4, 89011 Bagnara Calabra RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-victoria-bagnara-calabra
- **sito:** http://www.victoriagrandhotel.it/
- **Google Maps:** https://maps.google.com/?cid=9787700533335763619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-victoria-bagnara-calabra.it.html

### 25. GREEN PARK RESIDENCE
- **id:** `a3fa3df6-a6f7-44e9-a89c-a512c5a6915b`
- **source:** onboarding
- **slug:** `green-park-residence-bagnara-calabra`
- **città:** Bagnara Calabra
- **indirizzo:** SP2, 1, 89011 Bagnara Calabra RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-park-residence-bagnara-calabra
- **sito:** http://www.greenparkbagnara.com/
- **Google Maps:** https://maps.google.com/?cid=10989169610495075854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-park-residence-bagnara-calabra.it.html

### 26. Maresol Residence
- **id:** `8577849e-3895-4b51-a0a0-45152ff4bf2a`
- **source:** onboarding
- **slug:** `maresol-residence-bagnara-calabra`
- **città:** Bagnara Calabra
- **indirizzo:** Vico Parini, 1, 89011 Bagnara Calabra RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maresol-residence-bagnara-calabra
- **sito:** https://www.maresolresidence.it/
- **Google Maps:** https://maps.google.com/?cid=13835027063754581824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maresol-residence-bagnara-calabra.it.html

### 27. Samuel Fish
- **id:** `0bd8c3f6-2bd4-483e-82f3-7195b1ba3c3c`
- **source:** onboarding
- **slug:** `samuel-fish-bagnara-calabra`
- **città:** Bagnara Calabra
- **indirizzo:** Piazza A. Gramsci, 89011 Bagnara Calabra RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/samuel-fish-bagnara-calabra
- **sito:** https://travellingjosh.eu/b-amp-b-samuel-fish-italy
- **Google Maps:** https://maps.google.com/?cid=5371049654049432015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/samuel-fish-bagnara-calabra.it.html

### 28. veranda sul mare
- **id:** `2e040dde-2ed6-4b70-870e-698d04b6809f`
- **source:** onboarding
- **slug:** `veranda-sul-mare-bagnara-calabra`
- **città:** Bagnara Calabra
- **indirizzo:** Via Cortile I, 89011 Bagnara Calabra RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/veranda-sul-mare-bagnara-calabra
- **sito:** https://www.facebook.com/verandasulmare/
- **Google Maps:** https://maps.google.com/?cid=8383740966916204287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/veranda-sul-mare-bagnara-calabra.it.html

### 29. B&B I Pioppi
- **id:** `f6c1087b-d60e-4059-a230-49193532dbab`
- **source:** onboarding
- **slug:** `b-b-i-pioppi-bagnara-di-romagna`
- **città:** Bagnara di Romagna
- **indirizzo:** Via Spadarino, 1, 48031 Bagnara di Romagna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-pioppi-bagnara-di-romagna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11463475218597953889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-pioppi-bagnara-di-romagna.it.html

### 30. B&B L'Arcobaleno
- **id:** `8c3baaba-5151-4efd-acdb-3f320e399adc`
- **source:** onboarding
- **slug:** `b-b-l-arcobaleno-bagnara-di-romagna`
- **città:** Bagnara di Romagna
- **indirizzo:** 48031 Bagnara di Romagna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-arcobaleno-bagnara-di-romagna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9168941585749785841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-arcobaleno-bagnara-di-romagna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

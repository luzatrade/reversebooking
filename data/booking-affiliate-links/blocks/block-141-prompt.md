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

## Batch 141 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. ASILO LUX APARTMENTS
- **id:** `11b5c5f7-8778-4aed-9927-52973d38c763`
- **source:** onboarding
- **slug:** `asilo-lux-apartments-barolo`
- **città:** Barolo
- **indirizzo:** Via Enrico Ghisolfi, Via Asilo, 6, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/asilo-lux-apartments-barolo
- **sito:** http://www.asiloinbarolo.com/
- **Google Maps:** https://maps.google.com/?cid=13508150869147979428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/asilo-lux-apartments-barolo.it.html

### 2. B&B Casa in Barolo
- **id:** `0aca0a27-90e8-4dc9-b88b-e18255606f8b`
- **source:** onboarding
- **slug:** `b-b-casa-in-barolo-barolo`
- **città:** Barolo
- **indirizzo:** Vicolo del Pozzo, 3, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-in-barolo-barolo
- **sito:** http://www.casainbarolo.it/
- **Google Maps:** https://maps.google.com/?cid=15817666945155789433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-in-barolo-barolo.it.html

### 3. Ca' San Ponzio - Affittacamere
- **id:** `0a6da68b-33c1-4e0b-bea8-44811c3d091a`
- **source:** onboarding
- **slug:** `ca-san-ponzio-affittacamere-barolo`
- **città:** Barolo
- **indirizzo:** Via Rittane, 7, 12060 Vergne CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-san-ponzio-affittacamere-barolo
- **sito:** http://www.casanponzio.com/
- **Google Maps:** https://maps.google.com/?cid=8065856246365955319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-san-ponzio-affittacamere-barolo.it.html

### 4. Casa Svizzera - Agriturismo in Barolo
- **id:** `6e01cfba-1ce6-4142-94c3-c556ab8cca0f`
- **source:** onboarding
- **slug:** `casa-svizzera-agriturismo-in-barolo-barolo`
- **città:** Barolo
- **indirizzo:** Via Roma, 65, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-svizzera-agriturismo-in-barolo-barolo
- **sito:** http://www.casasvizzera.com/
- **Google Maps:** https://maps.google.com/?cid=13464619106288650430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-svizzera-agriturismo-in-barolo-barolo.it.html

### 5. Casacolbert , Barolo
- **id:** `cfbb4cec-f261-4978-af8e-aa53d0a14114`
- **source:** onboarding
- **slug:** `casacolbert-barolo-barolo`
- **città:** Barolo
- **indirizzo:** Via Acqua Gelata, 1, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casacolbert-barolo-barolo
- **sito:** http://www.langheholiday.com/
- **Google Maps:** https://maps.google.com/?cid=5873569900329534925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casacolbert-barolo-barolo.it.html

### 6. Ciabot delle Aie - Dormi nelle Langhe di Barolo
- **id:** `b3f3e60b-3ed1-4a92-9006-1b82fa3bacbf`
- **source:** onboarding
- **slug:** `ciabot-delle-aie-dormi-nelle-langhe-di-barolo-barolo`
- **città:** Barolo
- **indirizzo:** Via Preda, 1, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ciabot-delle-aie-dormi-nelle-langhe-di-barolo-barolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18304470116738786932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ciabot-delle-aie-dormi-nelle-langhe-di-barolo-barolo.it.html

### 7. Dimora Palma Barolo
- **id:** `616449f1-ce5d-4f7f-92f9-bca909d38c25`
- **source:** onboarding
- **slug:** `dimora-palma-barolo-barolo`
- **città:** Barolo
- **indirizzo:** Via XXV Aprile, 22, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-palma-barolo-barolo
- **sito:** https://www.dimorapalma.it/
- **Google Maps:** https://maps.google.com/?cid=4599405735185031354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-palma-barolo-barolo.it.html

### 8. Eleìra Luxury Accommodations
- **id:** `99e77533-c492-4775-86fa-7c0a9ab8d13c`
- **source:** onboarding
- **slug:** `eleira-luxury-accommodations-barolo`
- **città:** Barolo
- **indirizzo:** Via Cavour, 5, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eleira-luxury-accommodations-barolo
- **sito:** http://www.eleirabarolo.it/
- **Google Maps:** https://maps.google.com/?cid=3145168218222662986&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eleira-luxury-accommodations-barolo.it.html

### 9. Hotel Barolo
- **id:** `6aae8279-261e-4990-9c55-a06a8ad0767d`
- **source:** onboarding
- **slug:** `hotel-barolo-barolo`
- **città:** Barolo
- **indirizzo:** Via Lomondo, 2, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-barolo-barolo
- **sito:** http://www.hotelbarolo.it/
- **Google Maps:** https://maps.google.com/?cid=2219323781444189474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-barolo-barolo.it.html

### 10. La Giolitta Accomodations di Daniela Vacca
- **id:** `46ceb4a9-6fcb-4f86-8efa-42fd94c421d1`
- **source:** onboarding
- **slug:** `la-giolitta-accomodations-di-daniela-vacca-barolo`
- **città:** Barolo
- **indirizzo:** Via Cesare Battisti, 13, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-giolitta-accomodations-di-daniela-vacca-barolo
- **sito:** https://www.lagiolitta.it/
- **Google Maps:** https://maps.google.com/?cid=2575736254391935521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-giolitta-accomodations-di-daniela-vacca-barolo.it.html

### 11. La Rosa Gialla - Bio Appartamenti e camere di charme a Barolo
- **id:** `efcaf45f-00d5-4c0d-82b4-23b6e2380d6c`
- **source:** onboarding
- **slug:** `la-rosa-gialla-bio-appartamenti-e-camere-di-char-barolo`
- **città:** Barolo
- **indirizzo:** Via Vergne, 2, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-gialla-bio-appartamenti-e-camere-di-char-barolo
- **sito:** https://www.larosagialla.it/
- **Google Maps:** https://maps.google.com/?cid=18012590066890178981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-gialla-bio-appartamenti-e-camere-di-char-barolo.it.html

### 12. La Terrazza Sul Bosco
- **id:** `44c375f7-4279-4d53-84bb-b717e0856044`
- **source:** onboarding
- **slug:** `la-terrazza-sul-bosco-barolo`
- **città:** Barolo
- **indirizzo:** Via Conforso, 5, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-sul-bosco-barolo
- **sito:** http://www.camerano1875.com/
- **Google Maps:** https://maps.google.com/?cid=6672459708039583234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-sul-bosco-barolo.it.html

### 13. The Green Guesthouse
- **id:** `e28d3ebc-a041-4701-a4f1-b3964a0f9f2b`
- **source:** onboarding
- **slug:** `the-green-guesthouse-barolo`
- **città:** Barolo
- **indirizzo:** Frazione Vergne, 83, 12068 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-green-guesthouse-barolo
- **sito:** http://www.green-guesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=8197454312065925998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-green-guesthouse-barolo.it.html

### 14. TorreBarolo
- **id:** `a7e8e12a-9fb1-4455-9b45-825fe4749b87`
- **source:** onboarding
- **slug:** `torrebarolo-barolo`
- **città:** Barolo
- **indirizzo:** Via Gioberti, 4, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torrebarolo-barolo
- **sito:** http://www.torrebarolo.com/
- **Google Maps:** https://maps.google.com/?cid=16552503022853579735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torrebarolo-barolo.it.html

### 15. Villa Carla Barolo
- **id:** `4bac5abe-f887-455e-8d37-55099c8ca313`
- **source:** onboarding
- **slug:** `villa-carla-barolo-barolo`
- **città:** Barolo
- **indirizzo:** Via Monforte, 10, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-carla-barolo-barolo
- **sito:** https://www.villacarlabarolo.com/
- **Google Maps:** https://maps.google.com/?cid=4554280117525258301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-carla-barolo-barolo.it.html

### 16. Vineho
- **id:** `c97c8193-6def-44e9-96d4-1bc6f901f563`
- **source:** onboarding
- **slug:** `vineho-barolo`
- **città:** Barolo
- **indirizzo:** Via delle Viole, 3, 12060 Barolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vineho-barolo
- **sito:** http://www.vineho.it/
- **Google Maps:** https://maps.google.com/?cid=12854444128344008639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vineho-barolo.it.html

### 17. B&B da Nonna Teresa
- **id:** `8dfba7ab-712f-4049-9cdc-3527ef030a38`
- **source:** onboarding
- **slug:** `b-b-da-nonna-teresa-baronissi`
- **città:** Baronissi
- **indirizzo:** Via Ferreria, 15, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-nonna-teresa-baronissi
- **sito:** https://www.airbnb.com/h/da-nonna-teresa-baronissi-sa-camera3
- **Google Maps:** https://maps.google.com/?cid=14221694331167519471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-nonna-teresa-baronissi.it.html

### 18. B&B Gli Agrumi | Bed and Breakfast Salerno - Università
- **id:** `180d8c8a-7e3c-4e4d-a05c-fbf63c3057f3`
- **source:** onboarding
- **slug:** `b-b-gli-agrumi-bed-and-breakfast-salerno-univers-baronissi`
- **città:** Baronissi
- **indirizzo:** Via Vigna, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gli-agrumi-bed-and-breakfast-salerno-univers-baronissi
- **sito:** http://gliagrumi.wixsite.com/bedandbreakfast
- **Google Maps:** https://maps.google.com/?cid=1108748200299209021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gli-agrumi-bed-and-breakfast-salerno-univers-baronissi.it.html

### 19. B&B IL CAVALIERE
- **id:** `c273f0de-2a73-403b-93fe-3a39ecc68769`
- **source:** onboarding
- **slug:** `b-b-il-cavaliere-baronissi`
- **città:** Baronissi
- **indirizzo:** Via D. Cirillo, 71, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cavaliere-baronissi
- **sito:** https://www.salernobb.com/
- **Google Maps:** https://maps.google.com/?cid=14510445146720221014&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cavaliere-baronissi.it.html

### 20. B&B La Casetta Rossa
- **id:** `61374b5c-1a0a-4f9f-9626-409b0f5ca9d1`
- **source:** onboarding
- **slug:** `b-b-la-casetta-rossa-baronissi`
- **città:** Baronissi
- **indirizzo:** Via Bellini, 27, 84081 Orignano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casetta-rossa-baronissi
- **sito:** https://www.beblacasettarossa.it/
- **Google Maps:** https://maps.google.com/?cid=10761513949580856386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casetta-rossa-baronissi.it.html

### 21. B&B La Tinta
- **id:** `763b05f2-5bdb-49b8-95cc-fe4abc3bc57f`
- **source:** onboarding
- **slug:** `b-b-la-tinta-baronissi`
- **città:** Baronissi
- **indirizzo:** Via Trinità, 22, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-tinta-baronissi
- **sito:** https://www.latintabedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=6438421333649406524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-tinta-baronissi.it.html

### 22. b&b Mariele
- **id:** `dda08c19-3e7b-4982-95ec-75c45c6c8860`
- **source:** onboarding
- **slug:** `b-b-mariele-baronissi`
- **città:** Baronissi
- **indirizzo:** Via Bellini, 33, 84081 Orignano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mariele-baronissi
- **sito:** https://www.allogi-campania.it/bb-mariele/
- **Google Maps:** https://maps.google.com/?cid=3081901409422290367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mariele-baronissi.it.html

### 23. B&B Michela
- **id:** `33527f52-3ad5-4528-b59c-32fad04a4c40`
- **source:** onboarding
- **slug:** `b-b-michela-baronissi`
- **città:** Baronissi
- **indirizzo:** Via Salvador Allende, 90/A, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-michela-baronissi
- **sito:** http://bbmichela.it/
- **Google Maps:** https://maps.google.com/?cid=10645927854161254726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-michela-baronissi.it.html

### 24. B&B Vento e Amore
- **id:** `5e5927d5-73a9-47f0-aa6b-625c23de074c`
- **source:** onboarding
- **slug:** `b-b-vento-e-amore-baronissi`
- **città:** Baronissi
- **indirizzo:** Via la Fora, 5, 84081 Caprecano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vento-e-amore-baronissi
- **sito:** https://vento-e-amore.italypassion.top/
- **Google Maps:** https://maps.google.com/?cid=5092649210999661458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vento-e-amore-baronissi.it.html

### 25. B&B Veronica
- **id:** `90fc504f-e906-4a0e-b91e-73815dd00dd5`
- **source:** onboarding
- **slug:** `b-b-veronica-baronissi`
- **città:** Baronissi
- **indirizzo:** Viale Ferrovia, 29, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-veronica-baronissi
- **sito:** http://bnbveronica-sa.com.es/
- **Google Maps:** https://maps.google.com/?cid=7393048606462380700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-veronica-baronissi.it.html

### 26. Bed And Breakfast Iride
- **id:** `4c0619e4-07d9-41fe-9483-1a538b001d75`
- **source:** onboarding
- **slug:** `bed-and-breakfast-iride-baronissi`
- **città:** Baronissi
- **indirizzo:** Via Cappella, 6, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-iride-baronissi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5576751025262150318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-iride-baronissi.it.html

### 27. Hotel Dei Principati
- **id:** `7c2ff5fd-fd26-4b55-b127-8c17326640f5`
- **source:** onboarding
- **slug:** `hotel-dei-principati-baronissi`
- **città:** Baronissi
- **indirizzo:** Via Salvador Allende, 88, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-principati-baronissi
- **sito:** http://www.hoteldeiprincipati.it/
- **Google Maps:** https://maps.google.com/?cid=6694290355434109907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-principati-baronissi.it.html

### 28. La magnolia B&B
- **id:** `8e1ec3f4-6446-4e30-ab4b-6ee96070bd53`
- **source:** onboarding
- **slug:** `la-magnolia-b-b-baronissi`
- **città:** Baronissi
- **indirizzo:** Piazza Trivio (ex, Via Corte, 10, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-magnolia-b-b-baronissi
- **sito:** https://antioniostraveltips.com/la-magnolia-baronissi-italy
- **Google Maps:** https://maps.google.com/?cid=3774698274291506081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-magnolia-b-b-baronissi.it.html

### 29. Mezzaluna Guest House
- **id:** `785953a6-1613-4407-91b0-46e177c9c7e4`
- **source:** onboarding
- **slug:** `mezzaluna-guest-house-baronissi`
- **città:** Baronissi
- **indirizzo:** Via Pozzillo, 2, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mezzaluna-guest-house-baronissi
- **sito:** https://stayo.eu/mezzaluna-guest-house-baronissi/
- **Google Maps:** https://maps.google.com/?cid=16311973796642000319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mezzaluna-guest-house-baronissi.it.html

### 30. nilu' e sagio'
- **id:** `cf4b5975-27b4-4290-80a1-5865822dd252`
- **source:** onboarding
- **slug:** `nilu-e-sagio-baronissi`
- **città:** Baronissi
- **indirizzo:** Via Villari, 67, 84081 Antessano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nilu-e-sagio-baronissi
- **sito:** https://francescastraveltips.com/nilu-39-e-sagio-39-italy
- **Google Maps:** https://maps.google.com/?cid=10461573079526527452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nilu-e-sagio-baronissi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 043 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La casa di Babà
- **id:** `99761e3a-e131-4de3-b142-731976d478d5`
- **source:** onboarding
- **slug:** `la-casa-di-baba-alfiano-natta`
- **città:** Alfiano Natta
- **indirizzo:** via casa, Località Casa Paletti, 9, 15021 Alfiano Natta AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-baba-alfiano-natta
- **sito:** https://the-hotel-check.com/la-casa-di-baba-39-italy
- **Google Maps:** https://maps.google.com/?cid=9526701898091806788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-baba-alfiano-natta.it.html

### 2. Agriturismo l'Angelina
- **id:** `702c94a9-8d04-466b-8e5a-2597569508ef`
- **source:** onboarding
- **slug:** `agriturismo-l-angelina-alfonsine`
- **città:** Alfonsine
- **indirizzo:** Via Puglie, 18, 48011 Alfonsine RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-angelina-alfonsine
- **sito:** http://www.langelina.it/
- **Google Maps:** https://maps.google.com/?cid=121090191928702013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-angelina-alfonsine.it.html

### 3. Al Gallo Trattoria & Locanda
- **id:** `d6119a42-0e56-4d01-b406-5751a3949f29`
- **source:** onboarding
- **slug:** `al-gallo-trattoria-locanda-alfonsine`
- **città:** Alfonsine
- **indirizzo:** Piazza Vincenzo Monti, 36/39, 48011 Alfonsine RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-gallo-trattoria-locanda-alfonsine
- **sito:** http://www.algalloalfonsine.it/
- **Google Maps:** https://maps.google.com/?cid=17072230049377063394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-gallo-trattoria-locanda-alfonsine.it.html

### 4. HOTEL LA CANTINA
- **id:** `29d084cd-c535-4d58-87de-d9e7b6d25d85`
- **source:** onboarding
- **slug:** `hotel-la-cantina-alfonsine`
- **città:** Alfonsine
- **indirizzo:** Corso Giuseppe Garibaldi, 67/A, 48011 Alfonsine RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-cantina-alfonsine
- **sito:** https://directstayer.eu/hotel-la-cantina-alfonsine
- **Google Maps:** https://maps.google.com/?cid=4746569671207389753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-cantina-alfonsine.it.html

### 5. R&B Hotel
- **id:** `a6022fc3-90ec-42f5-a880-dbb048304031`
- **source:** onboarding
- **slug:** `r-b-hotel-alfonsine`
- **città:** Alfonsine
- **indirizzo:** Corso Giacomo Matteotti, 12, 48011 Alfonsine RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/r-b-hotel-alfonsine
- **sito:** http://www.rbhotel.it/
- **Google Maps:** https://maps.google.com/?cid=4926930972238568577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/r-b-hotel-alfonsine.it.html

### 6. Ristorante Pizzeria Albergo San Carlo
- **id:** `13856af4-d1b3-4479-85c1-5f4fdb6edcb1`
- **source:** onboarding
- **slug:** `ristorante-pizzeria-albergo-san-carlo-alfonsine`
- **città:** Alfonsine
- **indirizzo:** Via Tancredi, Via Duccio Galimberti, 48011 Alfonsine RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-pizzeria-albergo-san-carlo-alfonsine
- **sito:** https://ristorantealbergosancarlo.it/
- **Google Maps:** https://maps.google.com/?cid=12508276021290370907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-pizzeria-albergo-san-carlo-alfonsine.it.html

### 7. Villa Roncuzzi
- **id:** `07c64018-f0c2-4102-adf5-b6e787a7ca3b`
- **source:** onboarding
- **slug:** `villa-roncuzzi-alfonsine`
- **città:** Alfonsine
- **indirizzo:** Via M. Silvestroni, 6/10, 48026 San Pancrazio RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-roncuzzi-alfonsine
- **sito:** http://www.villaroncuzzi.com/
- **Google Maps:** https://maps.google.com/?cid=7689507048450005287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-roncuzzi-alfonsine.it.html

### 8. Alghero Sunrise
- **id:** `d42e4315-c994-4dd8-858c-fee1c9e415ba`
- **source:** onboarding
- **slug:** `alghero-sunrise-alghero`
- **città:** Alghero
- **indirizzo:** Via Nuoro, 10, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alghero-sunrise-alghero
- **sito:** https://algherosunrise.mydirectstay.com/
- **Google Maps:** https://maps.google.com/?cid=12999218314716422883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alghero-sunrise-alghero.it.html

### 9. Alghero Vacanze Hotel
- **id:** `f8f9e7e0-fb57-4f23-a25c-b98962219099`
- **source:** onboarding
- **slug:** `alghero-vacanze-hotel-alghero`
- **città:** Alghero
- **indirizzo:** Via Gallura, 15, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alghero-vacanze-hotel-alghero
- **sito:** http://www.algherovacanzehotel.com/
- **Google Maps:** https://maps.google.com/?cid=18083374442989470372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alghero-vacanze-hotel-alghero.it.html

### 10. Alguest
- **id:** `d252191b-991b-4e56-9dcb-6ee88a4b2e62`
- **source:** onboarding
- **slug:** `alguest-alghero`
- **città:** Alghero
- **indirizzo:** Via L. Canepa, 71, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alguest-alghero
- **sito:** http://www.alguest.it/
- **Google Maps:** https://maps.google.com/?cid=2931549449284643303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alguest-alghero.it.html

### 11. Azienda Agrituristica Sa Mandra
- **id:** `5109f4d5-d345-4d39-ab6e-35777c6eaf87`
- **source:** onboarding
- **slug:** `azienda-agrituristica-sa-mandra-balangero`
- **città:** Alghero
- **indirizzo:** Strada Provinciale 44, 1, 07041 Alghero SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-sa-mandra-balangero
- **sito:** http://www.samandra.it/
- **Google Maps:** https://maps.google.com/?cid=14362537523206266029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-sa-mandra-balangero.it.html

### 12. B&B Alghero Aigua centro
- **id:** `ee94c54b-c90d-4ce5-a12e-bb9dcf76182b`
- **source:** onboarding
- **slug:** `b-b-alghero-aigua-centro-alghero`
- **città:** Alghero
- **indirizzo:** Via Ambrogio Machin, 22, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alghero-aigua-centro-alghero
- **sito:** https://www.aigua.it/
- **Google Maps:** https://maps.google.com/?cid=13625861796015961969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alghero-aigua-centro-alghero.it.html

### 13. B&B Alghero Horizon
- **id:** `132c0f92-cc3e-431b-b8e6-4a88abf5346b`
- **source:** onboarding
- **slug:** `b-b-alghero-horizon-alghero`
- **città:** Alghero
- **indirizzo:** Via Asfodelo, 17, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alghero-horizon-alghero
- **sito:** https://algherohorizon.com/
- **Google Maps:** https://maps.google.com/?cid=15119714749112880536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alghero-horizon-alghero.it.html

### 14. B&B DaBi
- **id:** `87ef38d3-f45a-4e40-8b4d-0c94c9e0a472`
- **source:** onboarding
- **slug:** `b-b-dabi-alghero`
- **città:** Alghero
- **indirizzo:** Via Brigata Sassari, 40, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dabi-alghero
- **sito:** https://www.dabialghero.it/
- **Google Maps:** https://maps.google.com/?cid=13880022569057283143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dabi-alghero.it.html

### 15. B&B Sardegna Sole e Mare (Sardenya Sol i Mar)
- **id:** `a93ce25a-c0c2-4c23-8aea-16cd1b3ef768`
- **source:** onboarding
- **slug:** `b-b-sardegna-sole-e-mare-sardenya-sol-i-mar-alghero`
- **città:** Alghero
- **indirizzo:** Via Caravaggio, 33, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sardegna-sole-e-mare-sardenya-sol-i-mar-alghero
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10654499481215555980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sardegna-sole-e-mare-sardenya-sol-i-mar-alghero.it.html

### 16. Bed and Breakfast Casa Mia
- **id:** `64bc010b-1857-4c93-bb41-ba71d0426d93`
- **source:** onboarding
- **slug:** `bed-and-breakfast-casa-mia-alghero`
- **città:** Alghero
- **indirizzo:** Via XX Settembre, 205, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-casa-mia-alghero
- **sito:** http://www.bbcasamiaalghero.it/
- **Google Maps:** https://maps.google.com/?cid=14499368515432063673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-casa-mia-alghero.it.html

### 17. Boipeba Guest House
- **id:** `a1f28ee1-9180-4bb0-a20d-cec61b17c38c`
- **source:** onboarding
- **slug:** `boipeba-guest-house-alghero`
- **città:** Alghero
- **indirizzo:** Via L. Canepa, 12, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boipeba-guest-house-alghero
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12956784256833382282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boipeba-guest-house-alghero.it.html

### 18. Casa dei Liuti Luxury Guest House
- **id:** `260dbe85-544f-4679-83aa-85a66a63c075`
- **source:** onboarding
- **slug:** `casa-dei-liuti-luxury-guest-house-alghero`
- **città:** Alghero
- **indirizzo:** Via Carlo Alberto, 70, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dei-liuti-luxury-guest-house-alghero
- **sito:** http://www.casadeiliuti.com/
- **Google Maps:** https://maps.google.com/?cid=7054520948095757720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dei-liuti-luxury-guest-house-alghero.it.html

### 19. Casa Felicidad Alguer
- **id:** `087021c9-478c-4707-aa04-f0d26f2a44dd`
- **source:** onboarding
- **slug:** `casa-felicidad-alguer-alghero`
- **città:** Alghero
- **indirizzo:** Via Rodolfo Morandi, 2, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-felicidad-alguer-alghero
- **sito:** http://www.casafelicidadalguer.com/
- **Google Maps:** https://maps.google.com/?cid=8187738372787285431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-felicidad-alguer-alghero.it.html

### 20. Da Marilù Alghero - Guest House
- **id:** `62cd0c8b-551b-4edb-9aef-2bb01c00450c`
- **source:** onboarding
- **slug:** `da-marilu-alghero-guest-house-alghero`
- **città:** Alghero
- **indirizzo:** Via Catalogna, 30, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-marilu-alghero-guest-house-alghero
- **sito:** https://www.facebook.com/damarilubeb/?ref=bookmarks
- **Google Maps:** https://maps.google.com/?cid=6883887207121987648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-marilu-alghero-guest-house-alghero.it.html

### 21. Dolmen Guest House
- **id:** `05e2f477-3480-4f34-ac2b-eb005dc60ac5`
- **source:** onboarding
- **slug:** `dolmen-guest-house-alghero`
- **città:** Alghero
- **indirizzo:** Via E. Porrino, 62, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolmen-guest-house-alghero
- **sito:** http://dolmenguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=806011375032563244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolmen-guest-house-alghero.it.html

### 22. Garden Hotel Alghero
- **id:** `7a50ed3f-659e-4f9a-b040-af5c798df811`
- **source:** onboarding
- **slug:** `garden-hotel-alghero-alghero`
- **città:** Alghero
- **indirizzo:** Località Arenosu, 1, 07041 Alghero SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-hotel-alghero-alghero
- **sito:** http://www.gardenhotelalghero.com/
- **Google Maps:** https://maps.google.com/?cid=17572564578371540502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-hotel-alghero-alghero.it.html

### 23. Hotel Alma di Alghero
- **id:** `7b3b7e88-91db-454c-bda1-788caa196a30`
- **source:** onboarding
- **slug:** `hotel-alma-di-alghero-alghero`
- **città:** Alghero
- **indirizzo:** Via Lido, 29, 07041 Alghero SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alma-di-alghero-alghero
- **sito:** http://www.hotel-alma-alghero.it/
- **Google Maps:** https://maps.google.com/?cid=3776074557978039980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alma-di-alghero-alghero.it.html

### 24. Hotel dei Pini
- **id:** `19646ebf-658d-47e7-b3a9-c3002b3bde1b`
- **source:** onboarding
- **slug:** `hotel-dei-pini-alghero`
- **città:** Alghero
- **indirizzo:** Str. Vicinale del Lazzaretto, 07041 Alghero SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-pini-alghero
- **sito:** https://www.hoteldeipini.it/
- **Google Maps:** https://maps.google.com/?cid=12836830159255558700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-pini-alghero.it.html

### 25. Hotel Giardino La Playa
- **id:** `b9c138fa-e6a9-41a4-a78e-dca4d5415268`
- **source:** onboarding
- **slug:** `hotel-giardino-la-playa-alghero`
- **città:** Alghero
- **indirizzo:** Via Pantelleria, 14, 07041 Alghero SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardino-la-playa-alghero
- **sito:** https://www.hotelgiardinolaplaya.it/
- **Google Maps:** https://maps.google.com/?cid=14533760134039569610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardino-la-playa-alghero.it.html

### 26. Hotel Il Gabbiano
- **id:** `accc0684-f0d9-49c8-ae19-938264f9057b`
- **source:** onboarding
- **slug:** `hotel-il-gabbiano-alghero`
- **città:** Alghero
- **indirizzo:** Via Giuseppe Garibaldi, 97, 07041 Alghero SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-gabbiano-alghero
- **sito:** https://www.hotelilgabbianoalghero.it/
- **Google Maps:** https://maps.google.com/?cid=14927611890789825742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-gabbiano-alghero.it.html

### 27. Hotel Mistral
- **id:** `ae8308e7-ecfe-41bc-a69d-c215e209144b`
- **source:** onboarding
- **slug:** `hotel-mistral-alghero`
- **città:** Alghero
- **indirizzo:** Via Liguria, 41, 07041 Alghero SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mistral-alghero
- **sito:** https://www.hotelmistral.it/
- **Google Maps:** https://maps.google.com/?cid=1935783018525738658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mistral-alghero.it.html

### 28. Hotel Punta Negra l'Alguer/Alghero
- **id:** `41d2f9a3-8b0c-4d16-98cf-606c574b5c36`
- **source:** onboarding
- **slug:** `hotel-punta-negra-l-alguer-alghero-alghero`
- **città:** Alghero
- **indirizzo:** SS127bis, 07041 Alghero SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-punta-negra-l-alguer-alghero-alghero
- **sito:** http://www.hotelpuntanegra.it/
- **Google Maps:** https://maps.google.com/?cid=17320723043590617854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-punta-negra-l-alguer-alghero-alghero.it.html

### 29. Hotel San Francesco
- **id:** `8b35eee7-f1d8-4831-a191-acc60d1f8953`
- **source:** onboarding
- **slug:** `hotel-san-francesco-alghero`
- **città:** Alghero
- **indirizzo:** Via Ambrogio Machin, 2, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-francesco-alghero
- **sito:** https://www.sanfrancescohotel.com/
- **Google Maps:** https://maps.google.com/?cid=9696285408336455830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-francesco-alghero.it.html

### 30. Hotel San Marco
- **id:** `0dc91ca4-a2bc-4db7-a390-9f1f25977c1b`
- **source:** onboarding
- **slug:** `hotel-san-marco-alghero`
- **città:** Alghero
- **indirizzo:** Via Lido, 57, 07041 Alghero SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-marco-alghero
- **sito:** https://hotelsanmarcoalghero.com/
- **Google Maps:** https://maps.google.com/?cid=12371162464797316134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-marco-alghero.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

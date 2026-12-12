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

## Batch 641 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Butterfly Verona
- **id:** `f124278f-2c15-401d-adc1-e6654434126c`
- **source:** onboarding
- **slug:** `butterfly-verona-verona`
- **città:** Verona
- **indirizzo:** Via Ponte Rofiolo, 1, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/butterfly-verona-verona
- **sito:** https://www.butterflyverona.it/
- **Google Maps:** https://maps.google.com/?cid=16546873638671171424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/butterfly-verona-verona.it.html

### 2. Camping Verona Village
- **id:** `8368c379-d22e-47c4-b580-75c801094436`
- **source:** onboarding
- **slug:** `camping-verona-village-verona`
- **città:** Verona
- **indirizzo:** Via Forte Tomba, 44, 37135 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-verona-village-verona
- **sito:** http://www.campingverona.com/
- **Google Maps:** https://maps.google.com/?cid=16491559022599018419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-verona-village-verona.it.html

### 3. Casa Babbuino
- **id:** `f52e054c-1dd2-4c59-864e-533f4c746056`
- **source:** onboarding
- **slug:** `casa-babbuino-verona`
- **città:** Verona
- **indirizzo:** Via Venti Settembre, 120/A, 37129 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-babbuino-verona
- **sito:** https://www.casababbuino.com/
- **Google Maps:** https://maps.google.com/?cid=11994418809438300022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-babbuino-verona.it.html

### 4. Casa Ferrovieri
- **id:** `eec7a1bd-a971-4ac9-95fb-e2aa1163695c`
- **source:** onboarding
- **slug:** `casa-ferrovieri-verona`
- **città:** Verona
- **indirizzo:** Case Ferrovieri Porta Nuova, 12, 37138 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ferrovieri-verona
- **sito:** http://www.casaferrovieri.it/
- **Google Maps:** https://maps.google.com/?cid=11188478496515317841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ferrovieri-verona.it.html

### 5. Casa Flora Verona
- **id:** `e9af3339-bca5-4704-9c89-6f261dc2618a`
- **source:** onboarding
- **slug:** `casa-flora-verona-verona`
- **città:** Verona
- **indirizzo:** Via S. Vitale, 7, 37129 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-flora-verona-verona
- **sito:** http://www.casafloraverona.it/
- **Google Maps:** https://maps.google.com/?cid=3324902499233557273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-flora-verona-verona.it.html

### 6. Casa Fola - City Centre Rooms
- **id:** `87ffc4b5-2088-4217-8fb1-6f99d0164a68`
- **source:** onboarding
- **slug:** `casa-fola-city-centre-rooms-verona`
- **città:** Verona
- **indirizzo:** Vicolo Pietrone, 8, 37123 Verona VR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-fola-city-centre-rooms-verona
- **sito:** http://www.casafola.com/
- **Google Maps:** https://maps.google.com/?cid=15898229254506781560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-fola-city-centre-rooms-verona.it.html

### 7. Casa Vittoria
- **id:** `a0f38896-7d39-4da2-b739-0cb280a791ac`
- **source:** onboarding
- **slug:** `casa-vittoria-verona`
- **città:** Verona
- **indirizzo:** Corso Porta Nuova, 39, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vittoria-verona
- **sito:** http://www.casavittoriabb.it/
- **Google Maps:** https://maps.google.com/?cid=5137776085124221343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vittoria-verona.it.html

### 8. Cittadella
- **id:** `11d476bf-104e-4cc5-8407-5f0b038b813d`
- **source:** onboarding
- **slug:** `cittadella-verona`
- **città:** Verona
- **indirizzo:** Vicolo Volto Cittadella, 16, 37122 Verona VR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cittadella-verona
- **sito:** http://www.cittadellavr.it/
- **Google Maps:** https://maps.google.com/?cid=792302831994150319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cittadella-verona.it.html

### 9. Corte Realdi Suites
- **id:** `544b1afc-c05f-4636-bff3-bdfa498d1821`
- **source:** onboarding
- **slug:** `corte-realdi-suites-verona`
- **città:** Verona
- **indirizzo:** via Mazzanti, 3/A, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-realdi-suites-verona
- **sito:** https://www.corterealdi.com/property/verona-piazza-erbe/
- **Google Maps:** https://maps.google.com/?cid=14024978511382939609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-realdi-suites-verona.it.html

### 10. Corte Realdi Suites Arena Verona
- **id:** `7f119810-cc0a-4a71-9cd4-7ae32d748215`
- **source:** onboarding
- **slug:** `corte-realdi-suites-arena-verona-verona`
- **città:** Verona
- **indirizzo:** Via Alberto Mario, 7/Secondo Piano, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-realdi-suites-arena-verona-verona
- **sito:** https://www.corterealdi.com/
- **Google Maps:** https://maps.google.com/?cid=4674147261385336111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-realdi-suites-arena-verona-verona.it.html

### 11. Delle Rose Rooms - Le Arche Verona
- **id:** `55a2105a-5eab-4d61-a66b-ce9bf76c0131`
- **source:** onboarding
- **slug:** `delle-rose-rooms-le-arche-verona-verona`
- **città:** Verona
- **indirizzo:** Via del Risorgimento, 27, 37126 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/delle-rose-rooms-le-arche-verona-verona
- **sito:** https://www.learche-verona.com/it
- **Google Maps:** https://maps.google.com/?cid=10925952716792268504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/delle-rose-rooms-le-arche-verona-verona.it.html

### 12. Dolce Notte B&B
- **id:** `1c573828-fbd9-481d-ae23-eeeda05f2b96`
- **source:** onboarding
- **slug:** `dolce-notte-b-b-verona`
- **città:** Verona
- **indirizzo:** Via Guglielmo Marconi, 40, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolce-notte-b-b-verona
- **sito:** https://www.dolcenotteverona.com/
- **Google Maps:** https://maps.google.com/?cid=11877535516975683651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolce-notte-b-b-verona.it.html

### 13. Domus 44 Rooms - Porta Nuova
- **id:** `c4bdea2f-d3f0-409e-8e35-510994f08a65`
- **source:** onboarding
- **slug:** `domus-44-rooms-porta-nuova-verona`
- **città:** Verona
- **indirizzo:** Via Franco Faccio, 4, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-44-rooms-porta-nuova-verona
- **sito:** https://domus44.it/
- **Google Maps:** https://maps.google.com/?cid=5093824531909686335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-44-rooms-porta-nuova-verona.it.html

### 14. Dormire alla Ruota
- **id:** `ad95da4d-7e9a-4c4b-810c-7348df2586cf`
- **source:** onboarding
- **slug:** `dormire-alla-ruota-verona`
- **città:** Verona
- **indirizzo:** Via S. Marco, 7, 37020 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dormire-alla-ruota-verona
- **sito:** https://purestay.eu/dormire-alla-ruota-negrar
- **Google Maps:** https://maps.google.com/?cid=16447940504568406748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dormire-alla-ruota-verona.it.html

### 15. Due Torri Hotel
- **id:** `def417c2-6eb1-4042-9514-8fef0588596b`
- **source:** onboarding
- **slug:** `due-torri-hotel-verona`
- **città:** Verona
- **indirizzo:** Piazza Sant'anastasia 4, 37121 Verona (VR), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/due-torri-hotel-verona
- **sito:** https://www.duetorrihotel.com/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Due%20Torri%20Hotel%20Piazza%20Sant'anastasia%204%2C%2037121%20Verona%20(VR)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/due-torri-hotel-verona.it.html

### 16. Escalus Luxury Suites, an SLH Hotel
- **id:** `4f60a54b-3221-4a35-b4be-42866eb77bde`
- **source:** onboarding
- **slug:** `escalus-luxury-suites-an-slh-hotel-verona`
- **città:** Verona
- **indirizzo:** Via Tre Marchetti, 12, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/escalus-luxury-suites-an-slh-hotel-verona
- **sito:** http://www.escalusverona.com/
- **Google Maps:** https://maps.google.com/?cid=8726059515206341765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/escalus-luxury-suites-an-slh-hotel-verona.it.html

### 17. Gabbia D'Oro
- **id:** `a1b40fbc-fe3f-4fe2-9787-4c914d63f1c1`
- **source:** onboarding
- **slug:** `gabbia-d-oro-verona`
- **città:** Verona
- **indirizzo:** Angolo Piazza Erbe, Corso Porta Borsari, 4A, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gabbia-d-oro-verona
- **sito:** http://www.hotelgabbiadoro.it/
- **Google Maps:** https://maps.google.com/?cid=1985180119228843924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gabbia-d-oro-verona.it.html

### 18. Gabrielli Rooms & Apartments
- **id:** `f3b7754e-b8aa-45b5-bc2a-78003d6686a7`
- **source:** onboarding
- **slug:** `gabrielli-rooms-apartments-verona`
- **città:** Verona
- **indirizzo:** Viale della Fiera, 6, 37136 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gabrielli-rooms-apartments-verona
- **sito:** http://www.gabriellirooms.it/
- **Google Maps:** https://maps.google.com/?cid=15418781232779901084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gabrielli-rooms-apartments-verona.it.html

### 19. Gabrielli Rooms & Apartments - Alloggio # 2 (Porta Palio)
- **id:** `9ddc4bf9-26be-4edd-8740-1096a9295af7`
- **source:** onboarding
- **slug:** `gabrielli-rooms-apartments-alloggio-2-porta-pali-verona`
- **città:** Verona
- **indirizzo:** Circonvallazione Maroncelli, 11, 37123 Verona VR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gabrielli-rooms-apartments-alloggio-2-porta-pali-verona
- **sito:** http://www.gabriellirooms.it/
- **Google Maps:** https://maps.google.com/?cid=3567043620743566223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gabrielli-rooms-apartments-alloggio-2-porta-pali-verona.it.html

### 20. Gallery Room
- **id:** `d2d04d1e-c7b8-4f71-9d54-272d8adacb2a`
- **source:** onboarding
- **slug:** `gallery-room-verona`
- **città:** Verona
- **indirizzo:** Via di Sant'Antonio, 6, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gallery-room-verona
- **sito:** https://galleryroom.it/
- **Google Maps:** https://maps.google.com/?cid=14659338898185712063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gallery-room-verona.it.html

### 21. Giardino Giusti House & Court
- **id:** `4b62829b-0168-4c4e-8c89-0ad1049c1c03`
- **source:** onboarding
- **slug:** `giardino-giusti-house-court-verona`
- **città:** Verona
- **indirizzo:** Via Francesco Rismondo, 1, 37129 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardino-giusti-house-court-verona
- **sito:** http://www.casagiardinogiusti.it/
- **Google Maps:** https://maps.google.com/?cid=6768193610820675431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardino-giusti-house-court-verona.it.html

### 22. Guesthouse Verona
- **id:** `6c311005-633a-4c61-9b80-514665483eaa`
- **source:** onboarding
- **slug:** `guesthouse-verona-verona`
- **città:** Verona
- **indirizzo:** Reception c/o HOTEL MARTINI, Via G. Camuzzoni, 2, 37138 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guesthouse-verona-verona
- **sito:** https://www.hotelsverona.it/
- **Google Maps:** https://maps.google.com/?cid=16639890808588683843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guesthouse-verona-verona.it.html

### 23. Hotel Accademia
- **id:** `55518fa2-0338-4f13-bfe1-b5a6c4ac223c`
- **source:** onboarding
- **slug:** `hotel-accademia-verona`
- **città:** Verona
- **indirizzo:** Via Scala, 12, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-accademia-verona
- **sito:** https://www.hotelaccademiaverona.it/
- **Google Maps:** https://maps.google.com/?cid=15627234378596776151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-accademia-verona.it.html

### 24. Hotel Aurora
- **id:** `bad58af4-d5c0-4614-9afa-d374cc09756a`
- **source:** onboarding
- **slug:** `hotel-aurora-verona`
- **città:** Verona
- **indirizzo:** Piazzetta XIV Novembre, 2, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aurora-verona
- **sito:** https://www.hotelaurora.biz/
- **Google Maps:** https://maps.google.com/?cid=16359215576540514442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aurora-verona.it.html

### 25. Hotel Bologna
- **id:** `82feec86-d972-4061-adf4-bc0ed25e549c`
- **source:** onboarding
- **slug:** `hotel-bologna-verona`
- **città:** Verona
- **indirizzo:** Piazza, Piazzetta Scalette Rubiani, 3, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bologna-verona
- **sito:** http://www.hotelbologna.vr.it/
- **Google Maps:** https://maps.google.com/?cid=7218894943306342459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bologna-verona.it.html

### 26. Hotel Colomba d'Oro
- **id:** `820ce7fa-47fd-43ac-b2d1-f5c83dd02394`
- **source:** onboarding
- **slug:** `hotel-colomba-d-oro-verona`
- **città:** Verona
- **indirizzo:** Via Carlo Cattaneo, 10, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-colomba-d-oro-verona
- **sito:** http://www.colombahotel.com/
- **Google Maps:** https://maps.google.com/?cid=5776862778749912977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-colomba-d-oro-verona.it.html

### 27. Hotel Due Torri
- **id:** `460875fa-e5f9-429a-bc0a-5483bb0c8c97`
- **source:** onboarding
- **slug:** `hotel-due-torri-verona`
- **città:** Verona
- **indirizzo:** Piazza Sant'anastasia, 4, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-due-torri-verona
- **sito:** http://hotelduetorri.duetorrihotels.com/
- **Google Maps:** https://maps.google.com/?cid=3713552152086486762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-due-torri-verona.it.html

### 28. Hotel Europa
- **id:** `4740359c-602f-4674-bee7-5899825a45a8`
- **source:** onboarding
- **slug:** `hotel-europa-verona`
- **città:** Verona
- **indirizzo:** Via Roma, 8, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-verona
- **sito:** https://www.veronahoteleuropa.com/
- **Google Maps:** https://maps.google.com/?cid=13555597479017300793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-verona.it.html

### 29. Hotel Firenze
- **id:** `aadf7188-8995-4851-b445-55019ad1cb45`
- **source:** onboarding
- **slug:** `hotel-firenze-verona`
- **città:** Verona
- **indirizzo:** Corso Porta Nuova, 88, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-firenze-verona
- **sito:** https://www.hotelfirenzeveronacentro.com/
- **Google Maps:** https://maps.google.com/?cid=12347389237226472239&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-firenze-verona.it.html

### 30. Hotel Gelmini
- **id:** `c7213193-8766-44f8-a7f5-926011a132a0`
- **source:** onboarding
- **slug:** `hotel-gelmini-verona`
- **città:** Verona
- **indirizzo:** Via Belfiore, 54, 37135 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gelmini-verona
- **sito:** http://www.hotelgelmini.it/
- **Google Maps:** https://maps.google.com/?cid=2946044031067094686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gelmini-verona.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

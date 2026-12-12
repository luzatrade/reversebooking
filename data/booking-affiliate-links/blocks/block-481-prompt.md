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

## Batch 481 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Decumani Hotel De Charme
- **id:** `bb252f5d-178b-46f5-911e-bdbbc40c1a5e`
- **source:** onboarding
- **slug:** `decumani-hotel-de-charme-napoli`
- **città:** Napoli
- **indirizzo:** Via S. Giovanni Maggiore Pignatelli, 15, 80134 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/decumani-hotel-de-charme-napoli
- **sito:** http://www.decumani.com/
- **Google Maps:** https://maps.google.com/?cid=15949755449932176344&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/decumani-hotel-de-charme-napoli.it.html

### 2. Dimora delle Arti - Camere e Suites
- **id:** `2dd212c7-d03f-4caa-bf24-5c4b7a499d7e`
- **source:** onboarding
- **slug:** `dimora-delle-arti-camere-e-suites-napoli`
- **città:** Napoli
- **indirizzo:** Via Santa Maria di Costantinopoli, 30, 80138 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-delle-arti-camere-e-suites-napoli
- **sito:** https://www.booking.com/Share-KaoOMPK
- **Google Maps:** https://maps.google.com/?cid=15175188810124808302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-delle-arti-camere-e-suites-napoli.it.html

### 3. Direlo Guest House B&B
- **id:** `21f2f554-bb0a-4e79-ad46-68ca6aec5750`
- **source:** onboarding
- **slug:** `direlo-guest-house-b-b-napoli`
- **città:** Napoli
- **indirizzo:** Vico Santa Maria a Cappella Vecchia, 11, 80121 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/direlo-guest-house-b-b-napoli
- **sito:** http://www.direloguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=5110406008125925329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/direlo-guest-house-b-b-napoli.it.html

### 4. Downtown Napoli b&b “E si nun canto Moro..”
- **id:** `a6e8df99-c070-4afe-8bdb-a45c309fddab`
- **source:** onboarding
- **slug:** `downtown-napoli-b-b-e-si-nun-canto-moro-napoli`
- **città:** Napoli
- **indirizzo:** Via Duomo, 45, 80138 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/downtown-napoli-b-b-e-si-nun-canto-moro-napoli
- **sito:** https://downtownnapoli.com/
- **Google Maps:** https://maps.google.com/?cid=14366249271308633041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/downtown-napoli-b-b-e-si-nun-canto-moro-napoli.it.html

### 5. Gaisa Naples Bed & Breakfast
- **id:** `253a8a5d-dc3e-4720-814b-85e52dccbcba`
- **source:** onboarding
- **slug:** `gaisa-naples-bed-breakfast-napoli`
- **città:** Napoli
- **indirizzo:** Via Carriera Grande, 32, 80139 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gaisa-naples-bed-breakfast-napoli
- **sito:** http://gaisanaples.it/?utm_source=gmb&utm_medium=referral
- **Google Maps:** https://maps.google.com/?cid=6133754191333508293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gaisa-naples-bed-breakfast-napoli.it.html

### 6. Garibaldi 136
- **id:** `d01faff0-3093-46bc-b8fc-b960bf2e55dc`
- **source:** onboarding
- **slug:** `garibaldi-136-napoli`
- **città:** Napoli
- **indirizzo:** P.za Giuseppe Garibaldi, 136, 80142 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garibaldi-136-napoli
- **sito:** https://www.garibaldi136.it/
- **Google Maps:** https://maps.google.com/?cid=8679677981253238742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garibaldi-136-napoli.it.html

### 7. Gold Tower Lifestyle Hotel - Napoli
- **id:** `49bf5cfe-4386-4079-87f2-3bbb73b9e079`
- **source:** onboarding
- **slug:** `gold-tower-lifestyle-hotel-napoli-napoli`
- **città:** Napoli
- **indirizzo:** Via Brecce a S. Erasmo, 185, 80146 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gold-tower-lifestyle-hotel-napoli-napoli
- **sito:** https://goldtowerhotel.it/
- **Google Maps:** https://maps.google.com/?cid=7700177933818278073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gold-tower-lifestyle-hotel-napoli-napoli.it.html

### 8. Grand Hotel Vesuvio
- **id:** `7e31af4d-f173-43a3-ad83-c95c93912bad`
- **source:** onboarding
- **slug:** `grand-hotel-vesuvio-napoli`
- **città:** Napoli
- **indirizzo:** Via Partenope 45, 80121 Napoli (NA), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-vesuvio-napoli
- **sito:** https://www.vesuvio.it/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Grand%20Hotel%20Vesuvio%20Via%20Partenope%2045%2C%2080121%20Napoli%20(NA)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-vesuvio-napoli.it.html

### 9. Hostel Partenope
- **id:** `aa9b79ec-8aef-47e5-8c10-3cad3ff06e63`
- **source:** onboarding
- **slug:** `hostel-partenope-napoli`
- **città:** Napoli
- **indirizzo:** Via Filippo Maria Briganti, 388, 80141 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hostel-partenope-napoli
- **sito:** https://www.hostelpartenope.com/
- **Google Maps:** https://maps.google.com/?cid=13893261686221807988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hostel-partenope-napoli.it.html

### 10. Hotel Bella Capri
- **id:** `924472a4-0e0d-45d7-bc92-bee95ffad875`
- **source:** onboarding
- **slug:** `hotel-bella-capri-napoli`
- **città:** Napoli
- **indirizzo:** Via Guglielmo Melisurgo, 4, 80133 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bella-capri-napoli
- **sito:** http://hotelbellacapri.it/
- **Google Maps:** https://maps.google.com/?cid=18322430294079245386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bella-capri-napoli.it.html

### 11. Hotel Casanova
- **id:** `6023550c-be0d-4546-89f6-e55147a01305`
- **source:** onboarding
- **slug:** `hotel-casanova-napoli`
- **città:** Napoli
- **indirizzo:** Corso garibaldi 333, Via Venezia, 2, 80142 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casanova-napoli
- **sito:** http://www.hotelcasanova.com/
- **Google Maps:** https://maps.google.com/?cid=17434617759432811140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casanova-napoli.it.html

### 12. Hotel Clarean
- **id:** `ac8151c7-33bd-49ec-b6e2-3c261b8bc661`
- **source:** onboarding
- **slug:** `hotel-clarean-napoli`
- **città:** Napoli
- **indirizzo:** P.za Giuseppe Garibaldi, 49, 80142 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-clarean-napoli
- **sito:** http://www.hotelclarean.it/
- **Google Maps:** https://maps.google.com/?cid=11505993376527821620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-clarean-napoli.it.html

### 13. Hotel Diamond
- **id:** `4d2299e6-e04e-450f-958d-9e26fd7f49f1`
- **source:** onboarding
- **slug:** `hotel-diamond-napoli`
- **città:** Napoli
- **indirizzo:** Piazza Guglielmo Pepe, 11, 80142 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diamond-napoli
- **sito:** http://www.hoteldiamondnapoli.com/
- **Google Maps:** https://maps.google.com/?cid=13182181478211229375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diamond-napoli.it.html

### 14. Hotel Europa
- **id:** `c88d5ea0-718f-4069-86e7-159a67740091`
- **source:** onboarding
- **slug:** `hotel-europa-napoli`
- **città:** Napoli
- **indirizzo:** SP1, 206, 80144 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-napoli
- **sito:** http://www.hoteleuropanet.it/
- **Google Maps:** https://maps.google.com/?cid=9702096112316294852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-napoli.it.html

### 15. Hotel Ferrari
- **id:** `7e48144e-6299-4e76-a8c5-4cf2c913bd6f`
- **source:** onboarding
- **slug:** `hotel-ferrari-napoli`
- **città:** Napoli
- **indirizzo:** Via Circumvallazione Esterna, 6, 80144 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ferrari-napoli
- **sito:** https://hotel-ferrari.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=3110195749180418084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ferrari-napoli.it.html

### 16. Hotel Ginevra
- **id:** `5d6f6cbd-a5c0-4e10-a946-69bea3043d29`
- **source:** onboarding
- **slug:** `hotel-ginevra-napoli`
- **città:** Napoli
- **indirizzo:** Hotel ginevra stazione centrale, Via Genova, 116, 80142 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ginevra-napoli
- **sito:** http://www.hotelginevra.it/
- **Google Maps:** https://maps.google.com/?cid=17193164214626462073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ginevra-napoli.it.html

### 17. Hotel Il Convento
- **id:** `25761c65-bfd2-4f36-a1f6-6637c45037f2`
- **source:** onboarding
- **slug:** `hotel-il-convento-napoli`
- **città:** Napoli
- **indirizzo:** Via Speranzella, 137/a, 80132 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-convento-napoli
- **sito:** https://www.hotelilconvento.it/
- **Google Maps:** https://maps.google.com/?cid=10049684690831200870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-convento-napoli.it.html

### 18. Hotel Kursaal - Camera day use - Napoli
- **id:** `647b713a-88ef-4a19-880f-f679d27fd63d`
- **source:** onboarding
- **slug:** `hotel-kursaal-camera-day-use-napoli-napoli`
- **città:** Napoli
- **indirizzo:** Via Raffaele Ruggiero, 289, 80125 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kursaal-camera-day-use-napoli-napoli
- **sito:** https://albergokursal.it/
- **Google Maps:** https://maps.google.com/?cid=4939521686185766595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kursaal-camera-day-use-napoli-napoli.it.html

### 19. Hotel La Pace
- **id:** `94f53646-557b-4873-a181-d277224f5e4a`
- **source:** onboarding
- **slug:** `hotel-la-pace-napoli`
- **città:** Napoli
- **indirizzo:** Via Cesare Rosaroll, 11/15, 80139 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-pace-napoli
- **sito:** http://www.hotellapacenapoli.it/
- **Google Maps:** https://maps.google.com/?cid=16390914622063180914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-pace-napoli.it.html

### 20. Hotel San Pietro
- **id:** `24ccf22d-a38b-46a4-9413-b42d070e2010`
- **source:** onboarding
- **slug:** `hotel-san-pietro-napoli`
- **città:** Napoli
- **indirizzo:** Via San Pietro ad Aram, 18, 80139 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-pietro-napoli
- **sito:** http://www.sanpietrohotel.it/
- **Google Maps:** https://maps.google.com/?cid=900220332904819832&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-pietro-napoli.it.html

### 21. Hotel Vergilius Billia
- **id:** `f5fcc43a-3136-4b0c-9397-d70a65f1d83e`
- **source:** onboarding
- **slug:** `hotel-vergilius-billia-napoli`
- **città:** Napoli
- **indirizzo:** Via Giuseppe Pica, 2/16, 80142 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vergilius-billia-napoli
- **sito:** http://www.hotelvergiliusbillia.it/
- **Google Maps:** https://maps.google.com/?cid=11065494266788131496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vergilius-billia-napoli.it.html

### 22. In...Napoli storica room
- **id:** `dbd3b366-519e-4ac0-a5c8-dd2e49a6f33a`
- **source:** onboarding
- **slug:** `in-napoli-storica-room-napoli`
- **città:** Napoli
- **indirizzo:** Vico SS. Filippo e Giacomo, 14b, 80134 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/in-napoli-storica-room-napoli
- **sito:** https://www.hotels-italiano.com/in-napoli-bb/
- **Google Maps:** https://maps.google.com/?cid=10454351789302684898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/in-napoli-storica-room-napoli.it.html

### 23. La Strada Parlata
- **id:** `1c3f7ac6-1c55-4850-9da2-48d53531fa4d`
- **source:** onboarding
- **slug:** `la-strada-parlata-napoli`
- **città:** Napoli
- **indirizzo:** Vico Santa Luciella, 20, 80138 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-strada-parlata-napoli
- **sito:** http://www.lastradaparlata.com/
- **Google Maps:** https://maps.google.com/?cid=7101240355097862059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-strada-parlata-napoli.it.html

### 24. Napoli Central Station Studio
- **id:** `9c0f6386-2b65-4156-b4ba-29a418f8180c`
- **source:** onboarding
- **slug:** `napoli-central-station-studio-napoli`
- **città:** Napoli
- **indirizzo:** Corso Arnaldo Lucci, 121, 80142 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/napoli-central-station-studio-napoli
- **sito:** http://www.napolicentralstation.com/
- **Google Maps:** https://maps.google.com/?cid=5131743075488777358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/napoli-central-station-studio-napoli.it.html

### 25. Napoli Mitologica Bed and Breakfast
- **id:** `2db611ad-8ec3-47c1-809c-aac66d83f2d9`
- **source:** onboarding
- **slug:** `napoli-mitologica-bed-and-breakfast-napoli`
- **città:** Napoli
- **indirizzo:** Via Santa Teresa degli Scalzi, 147, 80135 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/napoli-mitologica-bed-and-breakfast-napoli
- **sito:** http://www.napolimitologica.it/
- **Google Maps:** https://maps.google.com/?cid=267087469473088127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/napoli-mitologica-bed-and-breakfast-napoli.it.html

### 26. Napoli Suite
- **id:** `504f6dfe-dfd7-482e-b554-466b6f378495`
- **source:** onboarding
- **slug:** `napoli-suite-napoli`
- **città:** Napoli
- **indirizzo:** C.so Umberto I, 284, 80138 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/napoli-suite-napoli
- **sito:** http://www.napolisuite.com/
- **Google Maps:** https://maps.google.com/?cid=11559187203921869901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/napoli-suite-napoli.it.html

### 27. Napoliday bed & breakfast - residence
- **id:** `293431b5-6afa-474f-83aa-5bbad2df1c7e`
- **source:** onboarding
- **slug:** `napoliday-bed-breakfast-residence-napoli`
- **città:** Napoli
- **indirizzo:** Vico Santa Maria a Cappella Vecchia, 11, 80121 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/napoliday-bed-breakfast-residence-napoli
- **sito:** http://www.napoliday.it/
- **Google Maps:** https://maps.google.com/?cid=2733814608886895359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/napoliday-bed-breakfast-residence-napoli.it.html

### 28. Palazzo Caracciolo Naples
- **id:** `b782839e-a9f6-4a60-acdd-247bfdeedeba`
- **source:** onboarding
- **slug:** `palazzo-caracciolo-naples-napoli`
- **città:** Napoli
- **indirizzo:** Via Carbonara, 112, 80139 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-caracciolo-naples-napoli
- **sito:** https://www.hilton.com/en/hotels/napitup-palazzo-caracciolo-naples/?SEO_id=GMB-EMEA-UP-NAPITUP
- **Google Maps:** https://maps.google.com/?cid=9775321546564192803&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-caracciolo-naples-napoli.it.html

### 29. Paradisea Club and Residences
- **id:** `53ea4396-9a03-4dbd-99ed-ceca77f0cfa4`
- **source:** onboarding
- **slug:** `paradisea-club-and-residences-napoli`
- **città:** Napoli
- **indirizzo:** Via Rossi, 197, 80040 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paradisea-club-and-residences-napoli
- **sito:** https://paradiseaclubandresidences.com/
- **Google Maps:** https://maps.google.com/?cid=17850834007860718776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paradisea-club-and-residences-napoli.it.html

### 30. Relax In Suite
- **id:** `7c78af83-cba0-47e9-b446-b46ca54ae22d`
- **source:** onboarding
- **slug:** `relax-in-suite-napoli`
- **città:** Napoli
- **indirizzo:** Via Emilio Scaglione, 281, 80145 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relax-in-suite-napoli
- **sito:** https://www.hotelsitaloweb.com/relax-in-suite/
- **Google Maps:** https://maps.google.com/?cid=148600031352761204&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relax-in-suite-napoli.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

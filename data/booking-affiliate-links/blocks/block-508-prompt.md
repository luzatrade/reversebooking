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

## Batch 508 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Le Stanze del Moro
- **id:** `7852e271-a8f4-45af-af33-80828695ef14`
- **source:** onboarding
- **slug:** `b-b-le-stanze-del-moro-pallare`
- **città:** Pallare
- **indirizzo:** Via 25 Aprile, 17, 17040 Pallare SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-stanze-del-moro-pallare
- **sito:** http://www.prolocopallare.it/turismo.php?sub=ospiti
- **Google Maps:** https://maps.google.com/?cid=5028834317610068734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-stanze-del-moro-pallare.it.html

### 2. Hotel Saturday
- **id:** `9e8dd319-6ef4-4d08-b56f-90b84bc69bce`
- **source:** onboarding
- **slug:** `hotel-saturday-palma-campania`
- **città:** Palma Campania
- **indirizzo:** Via Nuova Sarno, 80036 Palma Campania NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-saturday-palma-campania
- **sito:** http://www.saturdayhotel.it/
- **Google Maps:** https://maps.google.com/?cid=5851526307709949739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-saturday-palma-campania.it.html

### 3. Albergo Commercio
- **id:** `c0f5b1c7-8c3e-4b75-8da7-c6c53ffb278c`
- **source:** onboarding
- **slug:** `albergo-commercio-palmanova`
- **città:** Palmanova
- **indirizzo:** Borgo Cividale, 15, 33057 Palmanova UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-commercio-palmanova
- **sito:** http://www.albergocommercio.it/
- **Google Maps:** https://maps.google.com/?cid=3410501731787189361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-commercio-palmanova.it.html

### 4. Camere Room Zimmer Palmanova
- **id:** `73ebddaf-4416-4a43-8da6-3a4d19bfcb45`
- **source:** onboarding
- **slug:** `camere-room-zimmer-palmanova-palmanova`
- **città:** Palmanova
- **indirizzo:** Via Bandiera Moro, 2, 33057 Palmanova UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-room-zimmer-palmanova-palmanova
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3465278244986609934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-room-zimmer-palmanova-palmanova.it.html

### 5. Hotel Ai Dogi
- **id:** `757b705c-f813-46db-9a02-27ed08333de8`
- **source:** onboarding
- **slug:** `hotel-ai-dogi-palmanova`
- **città:** Palmanova
- **indirizzo:** Piazza Grande, 11A, 33057 Palmanova UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ai-dogi-palmanova
- **sito:** http://www.hotelaidogi.it/
- **Google Maps:** https://maps.google.com/?cid=5219644563487060368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ai-dogi-palmanova.it.html

### 6. Hotel Roma
- **id:** `1af67f17-4175-4de7-afed-ad0c494aec2b`
- **source:** onboarding
- **slug:** `hotel-roma-palmanova`
- **città:** Palmanova
- **indirizzo:** Borgo Cividale, 27, 33057 Palmanova UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roma-palmanova
- **sito:** https://www.hotelromapalmanova.eu/
- **Google Maps:** https://maps.google.com/?cid=17947762891083598446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roma-palmanova.it.html

### 7. Palmamore
- **id:** `abf26d26-0280-4b70-86f5-6f716b09c220`
- **source:** onboarding
- **slug:** `palmamore-palmanova`
- **città:** Palmanova
- **indirizzo:** Contrada Foscarini, 31, 33057 Palmanova UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palmamore-palmanova
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13404921392501780971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palmamore-palmanova.it.html

### 8. Il Corbezzolo
- **id:** `61c5d891-ee0c-40d1-8bf8-dec2c670054d`
- **source:** onboarding
- **slug:** `il-corbezzolo-palmas-arborea`
- **città:** Palmas Arborea
- **indirizzo:** Via Antonio Gramsci, 2, 09090 Palmas Arborea OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-corbezzolo-palmas-arborea
- **sito:** http://www.ilcorbezzolo.it/
- **Google Maps:** https://maps.google.com/?cid=4224364011883442533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-corbezzolo-palmas-arborea.it.html

### 9. Isprocilis House
- **id:** `df4c5c2d-fbd3-4c07-98a0-3b4fa4f44210`
- **source:** onboarding
- **slug:** `isprocilis-house-palmas-arborea`
- **città:** Palmas Arborea
- **indirizzo:** Via Sebastiano Satta, 22, 09090 Palmas Arborea OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/isprocilis-house-palmas-arborea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3776587952748037193&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/isprocilis-house-palmas-arborea.it.html

### 10. B&B Centrum Palmi
- **id:** `8f3cee5f-fe88-4eb2-9c1d-0d14660813ac`
- **source:** onboarding
- **slug:** `b-b-centrum-palmi-palmi`
- **città:** Palmi
- **indirizzo:** Via Francesco Crispi, 42, 89015 Palmi RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-centrum-palmi-palmi
- **sito:** http://www.bbcentrumpalmi.it/
- **Google Maps:** https://maps.google.com/?cid=17468053045759250442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-centrum-palmi-palmi.it.html

### 11. B&B degli Artisti
- **id:** `025beb1d-18d4-4bab-acbd-c1237947905b`
- **source:** onboarding
- **slug:** `b-b-degli-artisti-palmi`
- **città:** Palmi
- **indirizzo:** Via Nazario Sauro, 13, 89015 Palmi RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-degli-artisti-palmi
- **sito:** http://www.bnbdegliartisti.it/
- **Google Maps:** https://maps.google.com/?cid=4597147437258943072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-degli-artisti-palmi.it.html

### 12. B&B Domus Palmi CIN IT080057C1ROZIM64U
- **id:** `f9bb606c-7e25-489b-b27a-cdafe688e3e0`
- **source:** onboarding
- **slug:** `b-b-domus-palmi-cin-it080057c1rozim64u-palmi`
- **città:** Palmi
- **indirizzo:** Via A. Gramsci, 18, 89015 Palmi RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-palmi-cin-it080057c1rozim64u-palmi
- **sito:** http://www.domuspalmi.it/
- **Google Maps:** https://maps.google.com/?cid=18148997277433769260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-palmi-cin-it080057c1rozim64u-palmi.it.html

### 13. Grand Hotel Stella Maris
- **id:** `18ab6fc8-3bc6-4199-a3d7-8d264033f8a1`
- **source:** onboarding
- **slug:** `grand-hotel-stella-maris-palmi`
- **città:** Palmi
- **indirizzo:** Contrada S. Gaetano, 89015 Palmi RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-stella-maris-palmi
- **sito:** http://www.grandhotelstellamaris.com/
- **Google Maps:** https://maps.google.com/?cid=8493564030290780437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-stella-maris-palmi.it.html

### 14. San Rocco Rooms - Affittacamere
- **id:** `9d3efbb2-0f90-46b1-929b-2b1956048526`
- **source:** onboarding
- **slug:** `san-rocco-rooms-affittacamere-palmi`
- **città:** Palmi
- **indirizzo:** Via S. Rocco, 59, 89015 Palmi RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-rocco-rooms-affittacamere-palmi
- **sito:** https://www.sanroccorooms.it/
- **Google Maps:** https://maps.google.com/?cid=18334813747578269119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-rocco-rooms-affittacamere-palmi.it.html

### 15. b&b savarini
- **id:** `cb5e6db9-9c38-4bd7-a0b9-f7bad62d8ab8`
- **source:** onboarding
- **slug:** `b-b-savarini-palo-del-colle`
- **città:** Palo del Colle
- **indirizzo:** Via della Minerva, 7, 70027 Palo del Colle BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-savarini-palo-del-colle
- **sito:** http://facebook.com/bb-savarini-100231679284240
- **Google Maps:** https://maps.google.com/?cid=15272507258660113071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-savarini-palo-del-colle.it.html

### 16. Comeacasa B&B
- **id:** `727558e0-2f03-4a12-8463-ba345507a530`
- **source:** onboarding
- **slug:** `comeacasa-b-b-palo-del-colle`
- **città:** Palo del Colle
- **indirizzo:** Via Lunga dei Greci, 47, 70027 Palo del Colle BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/comeacasa-b-b-palo-del-colle
- **sito:** https://www.comeacasabb.it/
- **Google Maps:** https://maps.google.com/?cid=8658483024504589313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/comeacasa-b-b-palo-del-colle.it.html

### 17. La Torre Storica
- **id:** `610e33b3-bebd-4ab3-8704-ec690c6342f3`
- **source:** onboarding
- **slug:** `la-torre-storica-palo-del-colle`
- **città:** Palo del Colle
- **indirizzo:** Piazza Santa Croce, 18, 70027 Palo del Colle BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torre-storica-palo-del-colle
- **sito:** http://www.latorrestorica.it/
- **Google Maps:** https://maps.google.com/?cid=1787572470912781847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torre-storica-palo-del-colle.it.html

### 18. San Vito Apartment
- **id:** `24f00dc0-86ba-4297-b192-13090a596c93`
- **source:** onboarding
- **slug:** `san-vito-apartment-palo-del-colle`
- **città:** Palo del Colle
- **indirizzo:** Via Forges Davanzati, 70, 70027 Palo del Colle BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-vito-apartment-palo-del-colle
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14848390324147825337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-vito-apartment-palo-del-colle.it.html

### 19. Villa delle Querce Resort – Hotel - Wedding – Meeting
- **id:** `e456c261-2e6a-4c7f-b1e7-77abbf6a93a4`
- **source:** onboarding
- **slug:** `villa-delle-querce-resort-hotel-wedding-meeting-palo-del-colle`
- **città:** Palo del Colle
- **indirizzo:** Contrada Auricarro, Snc, 70027 Palo del Colle BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-delle-querce-resort-hotel-wedding-meeting-palo-del-colle
- **sito:** http://www.villadellequerce.it/
- **Google Maps:** https://maps.google.com/?cid=6008962643961452341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-delle-querce-resort-hotel-wedding-meeting-palo-del-colle.it.html

### 20. B&B L'arcobaleno
- **id:** `e416f158-30ce-4bee-96db-3539b50029d0`
- **source:** onboarding
- **slug:** `b-b-l-arcobaleno-palombaro`
- **città:** Palombaro
- **indirizzo:** contrada pagani, 23, 66010 Palombaro CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-arcobaleno-palombaro
- **sito:** http://www.arcobalenopalombaro.it/
- **Google Maps:** https://maps.google.com/?cid=11346158290626334605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-arcobaleno-palombaro.it.html

### 21. Hotel Ristorante Pizzeria Ponte Cherio
- **id:** `11b14f4b-185d-49f1-b821-568f9bb0b4fc`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-ponte-cherio-palosco`
- **città:** Palosco
- **indirizzo:** Viale Papa Giovanni XXIII, 183, 24050 Palosco BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-ponte-cherio-palosco
- **sito:** https://www.pontecherio.com/
- **Google Maps:** https://maps.google.com/?cid=13045369177567040933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-ponte-cherio-palosco.it.html

### 22. Piccolo Hotel Motel
- **id:** `391a31fe-d7f2-4855-bd5a-3b8f55bb7b75`
- **source:** onboarding
- **slug:** `piccolo-hotel-motel-palosco`
- **città:** Palosco
- **indirizzo:** SP94, 24050 Palosco BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccolo-hotel-motel-palosco
- **sito:** http://www.piccolohotelpalosco.it/
- **Google Maps:** https://maps.google.com/?cid=3028416947380080085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccolo-hotel-motel-palosco.it.html

### 23. Albergo Galles
- **id:** `f9d92f68-10ca-400d-a5dc-e92e707aa9bf`
- **source:** onboarding
- **slug:** `albergo-galles-paluzza`
- **città:** Paluzza
- **indirizzo:** Via Divisione Julia, 89 Casteons, 33026 Paluzza UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-galles-paluzza
- **sito:** https://hotel-galles.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=12890675989719681798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-galles-paluzza.it.html

### 24. Albergo ristorante pizzeria Italia
- **id:** `f17f12e7-797f-4442-ac3a-612f2015e679`
- **source:** onboarding
- **slug:** `albergo-ristorante-pizzeria-italia-paluzza`
- **città:** Paluzza
- **indirizzo:** Via Roma, 48, 33026 Paluzza UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-pizzeria-italia-paluzza
- **sito:** http://www.albergoitaliapaluzza.it/
- **Google Maps:** https://maps.google.com/?cid=18114411331252489303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-pizzeria-italia-paluzza.it.html

### 25. Cattleya Rooms & Breakfast
- **id:** `9d333a33-f42d-4870-919f-01000a965916`
- **source:** onboarding
- **slug:** `cattleya-rooms-breakfast-borgo-san-giovanni`
- **città:** Pandino
- **indirizzo:** Via Milano, 30, 26025 Pandino CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cattleya-rooms-breakfast-borgo-san-giovanni
- **sito:** https://www.cattleya-rooms.it/
- **Google Maps:** https://maps.google.com/?cid=1842874713316731541&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cattleya-rooms-breakfast-borgo-san-giovanni.it.html

### 26. Galli Guest House
- **id:** `309aa9ec-0e8f-48d1-8d42-2bbc9f80843d`
- **source:** onboarding
- **slug:** `galli-guest-house-pandino`
- **città:** Pandino
- **indirizzo:** Via Umberto I°, 29, 26025 Pandino CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/galli-guest-house-pandino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9071789755259327079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/galli-guest-house-pandino.it.html

### 27. EF Luxury Living B&B - Rooms and SPA
- **id:** `a652f5e4-513a-48ed-ac06-77982817d24c`
- **source:** onboarding
- **slug:** `ef-luxury-living-b-b-rooms-and-spa-paolisi`
- **città:** Paolisi
- **indirizzo:** Via Ponte di Ferro, SS7, 82011 Paolisi BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ef-luxury-living-b-b-rooms-and-spa-paolisi
- **sito:** https://efluxuryliving.it/
- **Google Maps:** https://maps.google.com/?cid=16635112220455605655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ef-luxury-living-b-b-rooms-and-spa-paolisi.it.html

### 28. Crespi House - Cin IT015168C1KNATKFXZ
- **id:** `6a6b2b3d-d573-42cc-8cf1-cb8de72d279c`
- **source:** onboarding
- **slug:** `crespi-house-cin-it015168c1knatkfxz-parabiago`
- **città:** Parabiago
- **indirizzo:** Via Valsugana, 1, 20015 Parabiago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/crespi-house-cin-it015168c1knatkfxz-parabiago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1089908141238377142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/crespi-house-cin-it015168c1knatkfxz-parabiago.it.html

### 29. Expo Hotel Milan
- **id:** `198edede-adc2-4d6b-a906-fd09246d99fb`
- **source:** onboarding
- **slug:** `expo-hotel-milan-parabiago`
- **città:** Parabiago
- **indirizzo:** Via Achille Grandi, 4, 20015 Parabiago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/expo-hotel-milan-parabiago
- **sito:** http://www.expohotelmilan.it/
- **Google Maps:** https://maps.google.com/?cid=668693200380884101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/expo-hotel-milan-parabiago.it.html

### 30. Hotel del Riale
- **id:** `c087886b-f074-442c-aaaf-f079c9fd06d1`
- **source:** onboarding
- **slug:** `hotel-del-riale-parabiago`
- **città:** Parabiago
- **indirizzo:** Via S. Giuseppe, 1, 20015 Parabiago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-riale-parabiago
- **sito:** http://www.hotelriale.it/
- **Google Maps:** https://maps.google.com/?cid=17871288216839833940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-riale-parabiago.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

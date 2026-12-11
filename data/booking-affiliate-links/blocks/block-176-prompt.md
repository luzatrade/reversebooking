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

## Batch 176 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B da Erica
- **id:** `ade003a3-d26d-49b2-a702-73001e0f11e9`
- **source:** onboarding
- **slug:** `b-b-da-erica-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** Frazione Madice, 15, 38071 Bleggio Superiore TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-erica-bleggio-superiore
- **sito:** https://www.bbdaerica.com/
- **Google Maps:** https://maps.google.com/?cid=15846748510170986254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-erica-bleggio-superiore.it.html

### 2. Casariga
- **id:** `236823d8-a8a4-4798-8c64-fae5e1c60611`
- **source:** onboarding
- **slug:** `casariga-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** SP213, 38077 Poia TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casariga-bleggio-superiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10113188709346550571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casariga-bleggio-superiore.it.html

### 3. Hotel Carlone
- **id:** `d4161f68-9e0f-4c60-bf09-a68c6ebdd6d5`
- **source:** onboarding
- **slug:** `hotel-carlone-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** Via Roma, 40, 38087 Breguzzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-carlone-bleggio-superiore
- **sito:** http://www.hotelcarlone.it/
- **Google Maps:** https://maps.google.com/?cid=10889446656378510708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-carlone-bleggio-superiore.it.html

### 4. Hotel Delle Rose
- **id:** `a985b6a9-e68f-459f-9d6a-17e14c1ec10e`
- **source:** onboarding
- **slug:** `hotel-delle-rose-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** Via Arco, 34, 38074 Ceniga TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delle-rose-bleggio-superiore
- **sito:** http://www.hotelgarnidellerose.com/
- **Google Maps:** https://maps.google.com/?cid=12655422649306952684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delle-rose-bleggio-superiore.it.html

### 5. Hotel Posta
- **id:** `bf3cd34c-4fe1-42ca-bcfe-036a32ef5b8e`
- **source:** onboarding
- **slug:** `hotel-posta-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** Via Cesare Battisti, 8, 38077 Ponte Arche TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-posta-bleggio-superiore
- **sito:** http://www.postahotel.com/
- **Google Maps:** https://maps.google.com/?cid=6413419640471405142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-posta-bleggio-superiore.it.html

### 6. Il Moleta Affittacamere
- **id:** `c664b28c-62b3-4d37-8c00-2cadc869f237`
- **source:** onboarding
- **slug:** `il-moleta-affittacamere-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** Frazione Rango, 37, 38071 Bleggio Superiore TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-moleta-affittacamere-bleggio-superiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11851654441425491472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-moleta-affittacamere-bleggio-superiore.it.html

### 7. Ristorante Albergo Dolomiti
- **id:** `2b4405ca-c87d-4153-b8ac-31f80eec895c`
- **source:** onboarding
- **slug:** `ristorante-albergo-dolomiti-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** Via 4 Novembre, 35, 38079 Tione di Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-dolomiti-bleggio-superiore
- **sito:** http://hoteldolomitisaone.it/
- **Google Maps:** https://maps.google.com/?cid=9767511548050777930&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-dolomiti-bleggio-superiore.it.html

### 8. Agriturismo L'Introvabile
- **id:** `f4ecf107-1daa-4560-a40d-b88631839b60`
- **source:** onboarding
- **slug:** `agriturismo-l-introvabile-blera`
- **città:** Blera
- **indirizzo:** Strada Provinciale Blerana km 6+600, 01010 Blera VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-introvabile-blera
- **sito:** http://www.agriturismolintrovabile.it/
- **Google Maps:** https://maps.google.com/?cid=7024123022490223015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-introvabile-blera.it.html

### 9. B&b La Locanda Cistercense
- **id:** `ff91483d-40ab-4663-8f36-01cbcbc1bd67`
- **source:** onboarding
- **slug:** `b-b-la-locanda-cistercense-blera`
- **città:** Blera
- **indirizzo:** Piazza del Duomo, 3, 01100 San Martino Al Cimino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-locanda-cistercense-blera
- **sito:** http://www.lalocandacistercense.com/
- **Google Maps:** https://maps.google.com/?cid=14492796390096163509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-locanda-cistercense-blera.it.html

### 10. Da Beccone - Albergo Ristorante Pizzeria
- **id:** `26ae09c7-1fb1-4258-a568-77eb1beca0f9`
- **source:** onboarding
- **slug:** `da-beccone-albergo-ristorante-pizzeria-blera`
- **città:** Blera
- **indirizzo:** Via Guglielmo Marconi, 26, 01010 Blera VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-beccone-albergo-ristorante-pizzeria-blera
- **sito:** http://www.dabeccone.it/
- **Google Maps:** https://maps.google.com/?cid=13151531228396345280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-beccone-albergo-ristorante-pizzeria-blera.it.html

### 11. La Ripa
- **id:** `ac6909c6-a76f-49e4-8752-7b4f9f26a15f`
- **source:** onboarding
- **slug:** `la-ripa-blera`
- **città:** Blera
- **indirizzo:** Via Marco Spurinas, 12, 01010 Blera VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ripa-blera
- **sito:** http://www.bblaripa.com/people/blera-for-you/
- **Google Maps:** https://maps.google.com/?cid=14931709782696246205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ripa-blera.it.html

### 12. Agriturismo La Cascina
- **id:** `9e64201b-75fd-4597-8b1c-0241132ac53f`
- **source:** onboarding
- **slug:** `agriturismo-la-cascina-blessagno`
- **città:** Blessagno
- **indirizzo:** Piazzo Sotto, 22023 San Fedele Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-cascina-blessagno
- **sito:** http://www.lacascinagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=14158149643654007088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-cascina-blessagno.it.html

### 13. Casa Gianna
- **id:** `8ee4ff49-e1ec-47de-ac9b-6fef6e784313`
- **source:** onboarding
- **slug:** `casa-gianna-blessagno`
- **città:** Blessagno
- **indirizzo:** Via alla Chiesa, 6, 22023 Castiglione D'intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-gianna-blessagno
- **sito:** https://www.libro24.it/casa-gianna/
- **Google Maps:** https://maps.google.com/?cid=16358236572439431067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-gianna-blessagno.it.html

### 14. Le Radici Agriturismo
- **id:** `a241988f-ff96-41be-af0f-b801bf050a99`
- **source:** onboarding
- **slug:** `le-radici-agriturismo-blessagno`
- **città:** Blessagno
- **indirizzo:** Località Alpe di, 22028 Blessagno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-radici-agriturismo-blessagno
- **sito:** https://www.leradiciagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=6317532163383971012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-radici-agriturismo-blessagno.it.html

### 15. Albergo Milano
- **id:** `af467e5a-6659-4830-8a07-2eead2b14f32`
- **source:** onboarding
- **slug:** `albergo-milano-blevio`
- **città:** Blevio
- **indirizzo:** Via E. Caronti, 48, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-milano-blevio
- **sito:** http://www.albergomilano1920.it/
- **Google Maps:** https://maps.google.com/?cid=5444183031889976521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-milano-blevio.it.html

### 16. B&B 104
- **id:** `e0279a92-f859-48b1-bd0c-d3a564959ffa`
- **source:** onboarding
- **slug:** `b-b-104-blevio`
- **città:** Blevio
- **indirizzo:** Via E. Caronti, 104, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-104-blevio
- **sito:** http://www.bb104.it/
- **Google Maps:** https://maps.google.com/?cid=7496493463653962882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-104-blevio.it.html

### 17. BBB ComoLake
- **id:** `b55d7c82-ae7b-4ef2-90f8-805517576b7c`
- **source:** onboarding
- **slug:** `bbb-comolake-blevio`
- **città:** Blevio
- **indirizzo:** Frazione Sopravilla, 5, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bbb-comolake-blevio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8295667834688521497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bbb-comolake-blevio.it.html

### 18. Casa Alba, Blevio Lago di Como
- **id:** `e075f080-4440-4f37-affa-143ebed07dfe`
- **source:** onboarding
- **slug:** `casa-alba-blevio-lago-di-como-blevio`
- **città:** Blevio
- **indirizzo:** Frazione Cazzanore, 3, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-alba-blevio-lago-di-como-blevio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14016146799523897708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-alba-blevio-lago-di-como-blevio.it.html

### 19. Casa Giulietta Caronti with view of lake Como
- **id:** `d85a3e22-99a9-48a3-ab0a-e4e0b5142b83`
- **source:** onboarding
- **slug:** `casa-giulietta-caronti-with-view-of-lake-como-blevio`
- **città:** Blevio
- **indirizzo:** Via E. Caronti, 104, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-giulietta-caronti-with-view-of-lake-como-blevio
- **sito:** https://www.giuliettaallago.it/prenota-albergo.asp
- **Google Maps:** https://maps.google.com/?cid=6674750079758321895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-giulietta-caronti-with-view-of-lake-como-blevio.it.html

### 20. Casa Giulietta Junior20 with private parking
- **id:** `539cfd1d-caad-4ddd-89ed-e4a60091aa7c`
- **source:** onboarding
- **slug:** `casa-giulietta-junior20-with-private-parking-blevio`
- **città:** Blevio
- **indirizzo:** Via E. Caronti, 20, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-giulietta-junior20-with-private-parking-blevio
- **sito:** https://www.giuliettaallago.it/prenota-albergo.asp
- **Google Maps:** https://maps.google.com/?cid=7706153085978800384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-giulietta-junior20-with-private-parking-blevio.it.html

### 21. Como Lake Vista by MyHomeInComo
- **id:** `4012a0be-54ec-43b2-a9cc-eca9c0928bb4`
- **source:** onboarding
- **slug:** `como-lake-vista-by-myhomeincomo-blevio`
- **città:** Blevio
- **indirizzo:** Via E. Caronti, 38, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/como-lake-vista-by-myhomeincomo-blevio
- **sito:** http://www.myhomeincomo.com/
- **Google Maps:** https://maps.google.com/?cid=2971660531121983902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/como-lake-vista-by-myhomeincomo-blevio.it.html

### 22. L’Etoile du Lac
- **id:** `9bfbc4b7-bfcc-440d-8805-a19a4be1e8eb`
- **source:** onboarding
- **slug:** `l-etoile-du-lac-blevio`
- **città:** Blevio
- **indirizzo:** Via E. Caronti, 36, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-etoile-du-lac-blevio
- **sito:** https://www.instagram.com/alenalakecomo?igsh=MWxjdGhnNGEzZGs5aQ==
- **Google Maps:** https://maps.google.com/?cid=12906972210885151867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-etoile-du-lac-blevio.it.html

### 23. Locanda Bella Fra
- **id:** `79e7941f-c226-4c24-aae4-9836f2404325`
- **source:** onboarding
- **slug:** `locanda-bella-fra-blevio`
- **città:** Blevio
- **indirizzo:** Via E. Caronti, n.22, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-bella-fra-blevio
- **sito:** https://amandastraveltips.com/xxxxxxxx-italy
- **Google Maps:** https://maps.google.com/?cid=6283044958868966459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-bella-fra-blevio.it.html

### 24. Luxury Como Lake
- **id:** `7412f58d-3b11-4f83-809e-fd1151b628d3`
- **source:** onboarding
- **slug:** `luxury-como-lake-blevio`
- **città:** Blevio
- **indirizzo:** Frazione Cazzanore, 8, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-como-lake-blevio
- **sito:** http://luxurycomolake.com/
- **Google Maps:** https://maps.google.com/?cid=904319978029642130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-como-lake-blevio.it.html

### 25. Luxury Guest House Bella Dutchy
- **id:** `2cf89c92-0a64-467d-89aa-3bc16087dd93`
- **source:** onboarding
- **slug:** `luxury-guest-house-bella-dutchy-blevio`
- **città:** Blevio
- **indirizzo:** Frazione Sopravilla, 93A, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-guest-house-bella-dutchy-blevio
- **sito:** http://belladutchy.com/?utm_source=gmb&utm_medium=referral
- **Google Maps:** https://maps.google.com/?cid=17335740473596342743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-guest-house-bella-dutchy-blevio.it.html

### 26. Mandarin Oriental, Lago di Como
- **id:** `7ec48640-c6ff-4f86-a07a-9b05cb3d0ab7`
- **source:** onboarding
- **slug:** `mandarin-oriental-lago-di-como-blevio`
- **città:** Blevio
- **indirizzo:** Via Édouard Castaing, 28, 22020 Blevio (CO), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mandarin-oriental-lago-di-como-blevio
- **sito:** https://www.mandarinoriental.com/en/lake-como/blevio
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Mandarin%20Oriental%2C%20Lago%20di%20Como%2045.836111%209.098889
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mandarin-oriental-lago-di-como-blevio.it.html

### 27. Pietralago
- **id:** `d13efc47-d1f8-48a3-be2d-5babf67ea219`
- **source:** onboarding
- **slug:** `pietralago-blevio`
- **città:** Blevio
- **indirizzo:** Frazione Capovico, 28, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pietralago-blevio
- **sito:** https://www.pietralago.it/
- **Google Maps:** https://maps.google.com/?cid=4948560920106125476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pietralago-blevio.it.html

### 28. Villa Costanza
- **id:** `4cd64b66-3535-4e34-909f-500d4528f1e3`
- **source:** onboarding
- **slug:** `villa-costanza-blevio`
- **città:** Blevio
- **indirizzo:** Via E. Caronti, 86, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-costanza-blevio
- **sito:** https://www.villacostanzacomo.it/
- **Google Maps:** https://maps.google.com/?cid=14186889061568356158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-costanza-blevio.it.html

### 29. VILLA lake view, Jacuzzi Spa and Private Pool
- **id:** `6aa61641-b65e-4ae0-ad85-1bce97d24554`
- **source:** onboarding
- **slug:** `villa-lake-view-jacuzzi-spa-and-private-pool-blevio`
- **città:** Blevio
- **indirizzo:** Frazione Sopravilla, 2, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lake-view-jacuzzi-spa-and-private-pool-blevio
- **sito:** https://www.giuliettaallago.it/prenota-albergo.asp
- **Google Maps:** https://maps.google.com/?cid=16285182201480610752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lake-view-jacuzzi-spa-and-private-pool-blevio.it.html

### 30. Villa Sardagna Lake Como - Luxury Rental Venue
- **id:** `1a63d82d-238e-4744-a55b-daaefa2a7bb3`
- **source:** onboarding
- **slug:** `villa-sardagna-lake-como-luxury-rental-venue-blevio`
- **città:** Blevio
- **indirizzo:** Frazione Girola, 23, 22020 Blevio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sardagna-lake-como-luxury-rental-venue-blevio
- **sito:** https://www.villasardagnacomolake.com/
- **Google Maps:** https://maps.google.com/?cid=3127882777384182189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sardagna-lake-como-luxury-rental-venue-blevio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

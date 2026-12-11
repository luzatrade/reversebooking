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

## Batch 161 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Entro Le Mura
- **id:** `15cba2db-167d-4987-a326-b6dd6922692d`
- **source:** onboarding
- **slug:** `b-b-entro-le-mura-bergamo`
- **città:** Bergamo
- **indirizzo:** Via S. Lorenzo, 26, 24129 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-entro-le-mura-bergamo
- **sito:** http://www.entrolemurabergamo.it/
- **Google Maps:** https://maps.google.com/?cid=13938297430680820044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-entro-le-mura-bergamo.it.html

### 2. B&B HOTEL Bergamo City
- **id:** `b5d41862-6544-4c69-a27e-df1f93a2abae`
- **source:** onboarding
- **slug:** `b-b-hotel-bergamo-city-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Autostrada, 2/A, 24126 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-bergamo-city-bergamo
- **sito:** https://www.hotel-bb.com/it/hotel/bergamo?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=4211143454326807270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-bergamo-city-bergamo.it.html

### 3. B&B L'Angolo del Poeta
- **id:** `62107ff9-0029-455a-b8fd-d05b08657c94`
- **source:** onboarding
- **slug:** `b-b-l-angolo-del-poeta-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Borgo Palazzo, 39, 24125 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-angolo-del-poeta-bergamo
- **sito:** https://www.hotelsitaloweb.com/angolo-del-poeta/
- **Google Maps:** https://maps.google.com/?cid=1406399545628545708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-angolo-del-poeta-bergamo.it.html

### 4. B&B Monteverdi
- **id:** `098f9fcf-07ce-4e62-8cf6-b643b45b1b23`
- **source:** onboarding
- **slug:** `b-b-monteverdi-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Monteverdi Claudio, 7, 24129 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-monteverdi-bergamo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16728067137649678184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-monteverdi-bergamo.it.html

### 5. B&b My Bergamo
- **id:** `9653722b-50d1-4233-b75d-9cd82f37802e`
- **source:** onboarding
- **slug:** `b-b-my-bergamo-bergamo`
- **città:** Bergamo
- **indirizzo:** Galleria Fanzago, 3, 24121 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-my-bergamo-bergamo
- **sito:** http://www.labella-lombardia.it/bb-my-bergamo/
- **Google Maps:** https://maps.google.com/?cid=11553035226361681844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-my-bergamo-bergamo.it.html

### 6. B&B Santa Lucia
- **id:** `d48cf14e-9ab5-48ea-8e69-d935c11618e5`
- **source:** onboarding
- **slug:** `b-b-santa-lucia-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Giuseppe Garibaldi, 16, 24122 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santa-lucia-bergamo
- **sito:** http://www.bbsantaluciabergamo.com/
- **Google Maps:** https://maps.google.com/?cid=9564812523224570607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santa-lucia-bergamo.it.html

### 7. Bed & Breakfast Luisa Bergamo
- **id:** `2418b23b-a8ca-4902-9e81-65b165f43b99`
- **source:** onboarding
- **slug:** `bed-breakfast-luisa-bergamo-bergamo`
- **città:** Bergamo
- **indirizzo:** Viale Caduti sul Lavoro, 55, 24126 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-luisa-bergamo-bergamo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11080308405667395233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-luisa-bergamo-bergamo.it.html

### 8. Bed & Breakfast Room Italy
- **id:** `8a3ec384-7558-4c89-9ec4-1a7ad5a12546`
- **source:** onboarding
- **slug:** `bed-breakfast-room-italy-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Pietro Paleocapa, 18, 24122 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-room-italy-bergamo
- **sito:** http://www.bebroomitaly.it/
- **Google Maps:** https://maps.google.com/?cid=15353321029927973283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-room-italy-bergamo.it.html

### 9. BED and BIKE - BERGAMO Dream House
- **id:** `88e2201a-cf92-4ba7-935c-1de2b3c0e993`
- **source:** onboarding
- **slug:** `bed-and-bike-bergamo-dream-house-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Francesco Cucchi, 3, 24122 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-bike-bergamo-dream-house-bergamo
- **sito:** http://www.bedandbikebergamo.com/
- **Google Maps:** https://maps.google.com/?cid=4405370710187237092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-bike-bergamo-dream-house-bergamo.it.html

### 10. Bed and breakfast Sant'Erasmo
- **id:** `38e87cb5-708f-49a2-a20d-1a445694434e`
- **source:** onboarding
- **slug:** `bed-and-breakfast-sant-erasmo-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Borgo Canale, 58, 24129 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-sant-erasmo-bergamo
- **sito:** https://bed-and-breakfast-saint-erasmus-bergamo.italyfun.top/
- **Google Maps:** https://maps.google.com/?cid=1742111455687678012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-sant-erasmo-bergamo.it.html

### 11. Bergamo Alta Guest House
- **id:** `df1496f9-a251-453b-b654-b72e448d9b59`
- **source:** onboarding
- **slug:** `bergamo-alta-guest-house-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Gombito, 4, 24129 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bergamo-alta-guest-house-bergamo
- **sito:** http://www.bnbbergamoalta.it/
- **Google Maps:** https://maps.google.com/?cid=16262776077044998300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bergamo-alta-guest-house-bergamo.it.html

### 12. Bergamo City - Self Check-in
- **id:** `1b8ef3f3-74ab-4ce7-bb44-a75fc748ec69`
- **source:** onboarding
- **slug:** `bergamo-city-self-check-in-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Edmondo de Amicis, 4, 24127 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bergamo-city-self-check-in-bergamo
- **sito:** https://wa.me/message/BVCR45KQR2OWG1
- **Google Maps:** https://maps.google.com/?cid=2235066639389672844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bergamo-city-self-check-in-bergamo.it.html

### 13. Bergamo Self Check-in | Le Muraine
- **id:** `5857652c-f61c-4cf6-b2f9-f65e2d2dcf2b`
- **source:** onboarding
- **slug:** `bergamo-self-check-in-le-muraine-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Alberico da Rosciate, 9, 24124 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bergamo-self-check-in-le-muraine-bergamo
- **sito:** https://www.lemurainebergamo.it/
- **Google Maps:** https://maps.google.com/?cid=4776432880704677659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bergamo-self-check-in-le-muraine-bergamo.it.html

### 14. Bergamo SottoSopra
- **id:** `b9272592-2623-446f-95a9-203c3f4fb6c8`
- **source:** onboarding
- **slug:** `bergamo-sottosopra-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Giacomo Quarenghi, 16, 24124 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bergamo-sottosopra-bergamo
- **sito:** http://www.bergamosottosopra.com/
- **Google Maps:** https://maps.google.com/?cid=8570304119121107382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bergamo-sottosopra-bergamo.it.html

### 15. Bergamoincity
- **id:** `3b31f677-c06e-42f9-bf1c-d762f3c198f3`
- **source:** onboarding
- **slug:** `bergamoincity-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Angelo Maj, 24, 24121 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bergamoincity-bergamo
- **sito:** http://www.bergamoincity.it/
- **Google Maps:** https://maps.google.com/?cid=10116931852921271893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bergamoincity-bergamo.it.html

### 16. Bergamoinhome
- **id:** `51796038-8b6d-4da0-9911-3d9bb627bd72`
- **source:** onboarding
- **slug:** `bergamoinhome-bergamo`
- **città:** Bergamo
- **indirizzo:** Via S. Bernardino, 88, 24126 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bergamoinhome-bergamo
- **sito:** http://www.bergamoincity.it/
- **Google Maps:** https://maps.google.com/?cid=14936478560742315470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bergamoinhome-bergamo.it.html

### 17. Bergamum F.L.
- **id:** `898c303e-6490-490d-ae52-c61cb2bd21af`
- **source:** onboarding
- **slug:** `bergamum-f-l-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Burattini, 5, 24123 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bergamum-f-l-bergamo
- **sito:** http://www.bergamum.it/
- **Google Maps:** https://maps.google.com/?cid=6950187672540433345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bergamum-f-l-bergamo.it.html

### 18. BnB La Casa Di Campagna
- **id:** `eb649072-2d19-4381-be4f-92f2e501ec67`
- **source:** onboarding
- **slug:** `bnb-la-casa-di-campagna-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Castagneta, 41, 24123 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnb-la-casa-di-campagna-bergamo
- **sito:** http://www.lacasadicampagnabg.com/
- **Google Maps:** https://maps.google.com/?cid=513064588898596300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnb-la-casa-di-campagna-bergamo.it.html

### 19. Borghetto Airport/Hospital
- **id:** `aa0b7078-41cb-469d-8982-2b2ea8fc026d`
- **source:** onboarding
- **slug:** `borghetto-airport-hospital-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Boccaleone, 1, 24125 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borghetto-airport-hospital-bergamo
- **sito:** https://www.borghettoairporthospital.com/
- **Google Maps:** https://maps.google.com/?cid=7020052560359586808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borghetto-airport-hospital-bergamo.it.html

### 20. Borgo d'Oro Loft CIN:It016024c17jkcaxkv
- **id:** `d8910ece-c241-4bad-90a0-cfd688877e9a`
- **source:** onboarding
- **slug:** `borgo-d-oro-loft-cin-it016024c17jkcaxkv-bergamo`
- **città:** Bergamo
- **indirizzo:** Via F. Corridoni, 4, 24124 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-d-oro-loft-cin-it016024c17jkcaxkv-bergamo
- **sito:** https://borgodoro.my.canva.site/bg
- **Google Maps:** https://maps.google.com/?cid=15746584201747162240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-d-oro-loft-cin-it016024c17jkcaxkv-bergamo.it.html

### 21. Botton d'Oro Pelabrocco
- **id:** `b43fe622-317e-4ef1-aaa3-9eb61eb7462d`
- **source:** onboarding
- **slug:** `botton-d-oro-pelabrocco-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Pelabrocco, 3, 24121 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/botton-d-oro-pelabrocco-bergamo
- **sito:** https://www.hotelsitaloweb.com/botton-doro-pelabrocco/
- **Google Maps:** https://maps.google.com/?cid=6359577573649888474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/botton-d-oro-pelabrocco-bergamo.it.html

### 22. Casa Mario Lupo
- **id:** `767d5944-649d-48ff-8f07-da10279847dd`
- **source:** onboarding
- **slug:** `casa-mario-lupo-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Mario Lupo, 12, 24129 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-mario-lupo-bergamo
- **sito:** http://www.casamariolupo.it/
- **Google Maps:** https://maps.google.com/?cid=8157576186989669179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-mario-lupo-bergamo.it.html

### 23. CityWalls - Guest House
- **id:** `92a13442-d437-46e8-9ee5-7b6ccd28d5cc`
- **source:** onboarding
- **slug:** `citywalls-guest-house-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Cesare Tallone, 2, 24128 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/citywalls-guest-house-bergamo
- **sito:** http://citywallsbergamo.it/?utm_source=google&utm_medium=gmb
- **Google Maps:** https://maps.google.com/?cid=6881704269203822094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/citywalls-guest-house-bergamo.it.html

### 24. Dimora del Riccio
- **id:** `008a01a2-cea3-43d8-9d52-8477225fdcff`
- **source:** onboarding
- **slug:** `dimora-del-riccio-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Valverde, 45, 24123 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-del-riccio-bergamo
- **sito:** https://www.dimoradelriccio.it/
- **Google Maps:** https://maps.google.com/?cid=14865952560285022275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-del-riccio-bergamo.it.html

### 25. Foresteria Bergamo Bella B&B
- **id:** `2bc1da0e-72f2-4f74-a464-0cb6a62c8f62`
- **source:** onboarding
- **slug:** `foresteria-bergamo-bella-b-b-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Carlo Alberto, 18a, 24126 Bergamo BG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-bergamo-bella-b-b-bergamo
- **sito:** https://www.hotelsitaloweb.com/bergamo-bella-bb/
- **Google Maps:** https://maps.google.com/?cid=10547045633533202689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-bergamo-bella-b-b-bergamo.it.html

### 26. Foresteria Giulia
- **id:** `2eca9590-6fa9-440b-9691-85633cf96779`
- **source:** onboarding
- **slug:** `foresteria-giulia-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Ferruccio dell'Orto, 24, 24126 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-giulia-bergamo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2432185936673290587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-giulia-bergamo.it.html

### 27. GIO’EL Happiness Guest House
- **id:** `fd0b24aa-0841-402f-8988-631fd012253b`
- **source:** onboarding
- **slug:** `gio-el-happiness-guest-house-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Vittore Ghislandi, 55, 24125 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gio-el-happiness-guest-house-bergamo
- **sito:** https://www.gioelbergamo.it/
- **Google Maps:** https://maps.google.com/?cid=13474476117103831328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gio-el-happiness-guest-house-bergamo.it.html

### 28. Golden Teal & Silver Birch apartments
- **id:** `22463bd4-92d6-42e9-bee5-f54a7a6a07e0`
- **source:** onboarding
- **slug:** `golden-teal-silver-birch-apartments-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Palma Il Vecchio, 4, 24128 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/golden-teal-silver-birch-apartments-bergamo
- **sito:** http://www.quarenghi16.com/
- **Google Maps:** https://maps.google.com/?cid=11689967192165875181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/golden-teal-silver-birch-apartments-bergamo.it.html

### 29. Green Stay - Foresteria Bergamo
- **id:** `6ffa4a02-4cec-4419-9a64-c0e46829aff5`
- **source:** onboarding
- **slug:** `green-stay-foresteria-bergamo-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Pietro Mascagni, 81, 24129 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-stay-foresteria-bergamo-bergamo
- **sito:** https://www.facebook.com/GreenstayBG
- **Google Maps:** https://maps.google.com/?cid=9027469223579465925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-stay-foresteria-bergamo-bergamo.it.html

### 30. Hotel Piazza Vecchia
- **id:** `bac261b9-036b-4a29-bb88-09bf8fc2274e`
- **source:** onboarding
- **slug:** `hotel-piazza-vecchia-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Bartolomeo Colleoni, 3, 24129 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-piazza-vecchia-bergamo
- **sito:** https://www.hotelpiazzavecchia.it/
- **Google Maps:** https://maps.google.com/?cid=10638263700249553676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-piazza-vecchia-bergamo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

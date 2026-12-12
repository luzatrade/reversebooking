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

## Batch 613 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Urbani
- **id:** `a033b166-9254-4bd3-84f3-16b8473cbcde`
- **source:** onboarding
- **slug:** `hotel-urbani-torino`
- **città:** Torino
- **indirizzo:** Via Saluzzo, 7, 10125 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-urbani-torino
- **sito:** http://www.hotelurbani.it/
- **Google Maps:** https://maps.google.com/?cid=5122977590240739372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-urbani-torino.it.html

### 2. Hotel Victoria Torino
- **id:** `b07d3a91-08f7-4987-9212-2d7187418d17`
- **source:** onboarding
- **slug:** `hotel-victoria-torino-torino`
- **città:** Torino
- **indirizzo:** Via Nino Costa, 4, 10123 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-victoria-torino-torino
- **sito:** http://hotelvictoria-torino.com/
- **Google Maps:** https://maps.google.com/?cid=12597010007597275866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-victoria-torino-torino.it.html

### 3. Hotel Vinzaglio
- **id:** `4f695ae5-8cd1-4814-846f-d830ae1c138d`
- **source:** onboarding
- **slug:** `hotel-vinzaglio-torino`
- **città:** Torino
- **indirizzo:** Corso Vinzaglio, 12, 10121 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vinzaglio-torino
- **sito:** https://www.albergovinzaglio.it/
- **Google Maps:** https://maps.google.com/?cid=14365946318990585413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vinzaglio-torino.it.html

### 4. Idea Hotel Torino Mirafiori
- **id:** `a9b772c0-ad28-48fb-81c8-c79f57166e64`
- **source:** onboarding
- **slug:** `idea-hotel-torino-mirafiori-torino`
- **città:** Torino
- **indirizzo:** Via Paolo Gaidano, 113, 10137 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/idea-hotel-torino-mirafiori-torino
- **sito:** https://torino.ideahotel.it/
- **Google Maps:** https://maps.google.com/?cid=13488796451595156518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/idea-hotel-torino-mirafiori-torino.it.html

### 5. La Boheme SMART Hotel
- **id:** `2e5251d4-15ff-4508-b916-4a0ec1f437c6`
- **source:** onboarding
- **slug:** `la-boheme-smart-hotel-torino`
- **città:** Torino
- **indirizzo:** Str. delle Vallette, 52, 10151 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-boheme-smart-hotel-torino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18207101629523846331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-boheme-smart-hotel-torino.it.html

### 6. Loft Regio Parco
- **id:** `061191e3-2166-47c4-b835-9926a98e5fbf`
- **source:** onboarding
- **slug:** `loft-regio-parco-torino`
- **città:** Torino
- **indirizzo:** Via Modena, 31, 10152 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/loft-regio-parco-torino
- **sito:** https://staylio.eu/loft-regio-parco-torino
- **Google Maps:** https://maps.google.com/?cid=148572653509810824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/loft-regio-parco-torino.it.html

### 7. Merano
- **id:** `9879254f-a8b7-4d91-b126-75c9594ba68f`
- **source:** onboarding
- **slug:** `merano-torino`
- **città:** Torino
- **indirizzo:** Corso Moncalieri, 246, 10133 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/merano-torino
- **sito:** https://d-amp-m-apartment.worhot.com/
- **Google Maps:** https://maps.google.com/?cid=16952677583956248440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/merano-torino.it.html

### 8. Metro Station Mini Van CAPSULA House
- **id:** `7140ef5d-917f-4e64-a5f5-bd081d819556`
- **source:** onboarding
- **slug:** `metro-station-mini-van-capsula-house-torino`
- **città:** Torino
- **indirizzo:** Via Rochemolles, 15, 10146 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/metro-station-mini-van-capsula-house-torino
- **sito:** https://metro-station-mini-van-capsula-house.italygetaway.top/
- **Google Maps:** https://maps.google.com/?cid=13804904910510593105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/metro-station-mini-van-capsula-house-torino.it.html

### 9. Principi di Piemonte
- **id:** `87939f16-2f64-4f72-8aa6-4cdc681292d4`
- **source:** onboarding
- **slug:** `principi-di-piemonte-torino`
- **città:** Torino
- **indirizzo:** Via Piero Gobetti 15, 10123 Torino (TO), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/principi-di-piemonte-torino
- **sito:** https://www.principidipiemonte.com/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Principi%20di%20Piemonte%20Via%20Piero%20Gobetti%2015%2C%2010123%20Torino%20(TO)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/principi-di-piemonte-torino.it.html

### 10. Ristorante Hotel Belvedere
- **id:** `06edf225-51b5-42da-a620-f7586c9ef0c2`
- **source:** onboarding
- **slug:** `ristorante-hotel-belvedere-torino`
- **città:** Torino
- **indirizzo:** Via Annibale Caro, 12, 10156 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-belvedere-torino
- **sito:** http://www.belvederetorino.com/
- **Google Maps:** https://maps.google.com/?cid=1155128603624287610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-belvedere-torino.it.html

### 11. SUYTE Torino Centro
- **id:** `60932c8d-e45a-438d-9972-4a5b558bc4fd`
- **source:** onboarding
- **slug:** `suyte-torino-centro-torino`
- **città:** Torino
- **indirizzo:** Via XX Settembre, 64, 10121 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suyte-torino-centro-torino
- **sito:** https://www.suyte.it/torino-centro/
- **Google Maps:** https://maps.google.com/?cid=17400266383098320720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suyte-torino-centro-torino.it.html

### 12. Turin Art Experience Bed & Breakfast
- **id:** `5bddc603-25bd-4a87-8c39-c49f60fb0217`
- **source:** onboarding
- **slug:** `turin-art-experience-bed-breakfast-torino`
- **città:** Torino
- **indirizzo:** Via Po, 11, 10124 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/turin-art-experience-bed-breakfast-torino
- **sito:** https://www.turinartexperience.com/
- **Google Maps:** https://maps.google.com/?cid=1678117549926013228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/turin-art-experience-bed-breakfast-torino.it.html

### 13. Turin Metro Young - Hostel
- **id:** `b5813163-d54a-49fe-a9b3-4d6cb16c5366`
- **source:** onboarding
- **slug:** `turin-metro-young-hostel-torino`
- **città:** Torino
- **indirizzo:** Via Brione, 20, 10143 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/turin-metro-young-hostel-torino
- **sito:** https://stayly.it/hoteles/hostel-turin-metro-young
- **Google Maps:** https://maps.google.com/?cid=16705629912594325244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/turin-metro-young-hostel-torino.it.html

### 14. B&b La Neviera Toritto
- **id:** `d3072496-c15c-4a88-b6c5-bf3b7c966826`
- **source:** onboarding
- **slug:** `b-b-la-neviera-toritto-toritto`
- **città:** Toritto
- **indirizzo:** Via Alcide De Gasperi, 1A, 70020 Toritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-neviera-toritto-toritto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7590680668801083045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-neviera-toritto-toritto.it.html

### 15. Agriturismo Vignarello
- **id:** `77c02508-28a1-45e7-85ac-efe56f761452`
- **source:** onboarding
- **slug:** `agriturismo-vignarello-tornaco`
- **città:** Tornaco
- **indirizzo:** Via Barbavara, 2, 28070 Tornaco NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-vignarello-tornaco
- **sito:** http://www.vignarello.com/
- **Google Maps:** https://maps.google.com/?cid=9186437815301263611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-vignarello-tornaco.it.html

### 16. BAITA MIRELLA
- **id:** `3fc739c1-1276-4dd5-80f6-c69f77c19dc0`
- **source:** onboarding
- **slug:** `baita-mirella-torno`
- **città:** Torno
- **indirizzo:** Via per Molina, 312 Loc Piazzaga, 22020, 22020 Torno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baita-mirella-torno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4857009457158989984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baita-mirella-torno.it.html

### 17. Hotel Ristorante Glavjc
- **id:** `8d417002-a65a-4f3a-bd9d-034f3a67c8a8`
- **source:** onboarding
- **slug:** `hotel-ristorante-glavjc-torno`
- **città:** Torno
- **indirizzo:** Via Cesare Poggi, 25/A, 22020 Torno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-glavjc-torno
- **sito:** http://www.hotelglavjc.it/
- **Google Maps:** https://maps.google.com/?cid=13751142009270494036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-glavjc-torno.it.html

### 18. Hotel Ristorante il Belvedere
- **id:** `d673c4dd-8ba1-461a-98a8-9b84ae516992`
- **source:** onboarding
- **slug:** `hotel-ristorante-il-belvedere-torno`
- **città:** Torno
- **indirizzo:** Piazza Casartelli, 3, 22020 Torno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-il-belvedere-torno
- **sito:** https://hotelilbelvedere.com/contatti/
- **Google Maps:** https://maps.google.com/?cid=17819224615518446743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-il-belvedere-torno.it.html

### 19. Il Sereno
- **id:** `6553a2ee-a349-4896-8f98-c0e9be9592f6`
- **source:** onboarding
- **slug:** `il-sereno-torno`
- **città:** Torno
- **indirizzo:** Via Torrazza, 10, 22020 Torno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sereno-torno
- **sito:** http://ilsereno.com/
- **Google Maps:** https://maps.google.com/?cid=5082089288553036219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sereno-torno.it.html

### 20. B&B La Provenzale
- **id:** `fe5e7880-a45e-43f9-8c37-2b93c1e73a84`
- **source:** onboarding
- **slug:** `b-b-la-provenzale-tornolo`
- **città:** Tornolo
- **indirizzo:** Via Lusardi, 13, 43059 Tornolo PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-provenzale-tornolo
- **sito:** https://www.booking.com/hotel/it/la-provenzale.it.html
- **Google Maps:** https://maps.google.com/?cid=894831513676868623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-provenzale-tornolo.it.html

### 21. Casale delle farfalle
- **id:** `19614b8c-b5a8-40ec-b060-1f130c677961`
- **source:** onboarding
- **slug:** `casale-delle-farfalle-tornolo`
- **città:** Tornolo
- **indirizzo:** 43059 Tornolo PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-delle-farfalle-tornolo
- **sito:** http://casaledellefarfalle.nl/
- **Google Maps:** https://maps.google.com/?cid=17593953426780938876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-delle-farfalle-tornolo.it.html

### 22. Hostel San Mercurio
- **id:** `6458c8ed-0ae2-40d2-8fde-698bbf98f6cb`
- **source:** onboarding
- **slug:** `hostel-san-mercurio-toro`
- **città:** Toro
- **indirizzo:** vicolo del piano, 2, 86018 Toro CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hostel-san-mercurio-toro
- **sito:** http://www.hostelsanmercurio.com/
- **Google Maps:** https://maps.google.com/?cid=14561356445952945888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hostel-san-mercurio-toro.it.html

### 23. Sant'Antonio Hotel
- **id:** `5d62435f-c29f-48fe-acb8-579452ff86a7`
- **source:** onboarding
- **slug:** `sant-antonio-hotel-torraca`
- **città:** Torraca
- **indirizzo:** Via S. Rocco, 84030 Torraca SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sant-antonio-hotel-torraca
- **sito:** http://www.santantoniohotel.it/
- **Google Maps:** https://maps.google.com/?cid=6682357550533401784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sant-antonio-hotel-torraca.it.html

### 24. Sa domo de su re
- **id:** `d1bf2544-ad82-4c3b-9877-237954127c46`
- **source:** onboarding
- **slug:** `sa-domo-de-su-re-torralba`
- **città:** Torralba
- **indirizzo:** Via Carlo Felice, 55, 07048 Torralba SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-domo-de-su-re-torralba
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16505011137421204242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-domo-de-su-re-torralba.it.html

### 25. Pangea Luxury Rooms Oplonti
- **id:** `4e55d9c6-f66d-42a9-8268-2e2cd3d37245`
- **source:** onboarding
- **slug:** `pangea-luxury-rooms-oplonti-torre-annunziata`
- **città:** Torre Annunziata
- **indirizzo:** Via Vittorio Veneto, 390, 80058 Torre Annunziata NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pangea-luxury-rooms-oplonti-torre-annunziata
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1068272931126112481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pangea-luxury-rooms-oplonti-torre-annunziata.it.html

### 26. Tenuta Nunziata - food / relax / biofarm
- **id:** `c631e3d9-fc6f-41a6-b70a-c1716e8f9fc6`
- **source:** onboarding
- **slug:** `tenuta-nunziata-food-relax-biofarm-torre-annunziata`
- **città:** Torre Annunziata
- **indirizzo:** Via Carola, 14/a, 80041 Torre Annunziata NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-nunziata-food-relax-biofarm-torre-annunziata
- **sito:** http://www.tenutanunziata.com/
- **Google Maps:** https://maps.google.com/?cid=2838367453978001541&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-nunziata-food-relax-biofarm-torre-annunziata.it.html

### 27. La Cascina di Bea
- **id:** `4276ed10-d450-4980-9d3a-f28b9ca1722d`
- **source:** onboarding
- **slug:** `la-cascina-di-bea-torre-boldone`
- **città:** Torre Boldone
- **indirizzo:** Via Fenile, 10, 24020 Torre Boldone BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cascina-di-bea-torre-boldone
- **sito:** https://www.lacascinadibea.com/
- **Google Maps:** https://maps.google.com/?cid=1623436864045661402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cascina-di-bea-torre-boldone.it.html

### 28. Agriturismo Casa del principe
- **id:** `ace3f6af-870b-44b8-943e-cfbf47ea8d6b`
- **source:** onboarding
- **slug:** `agriturismo-casa-del-principe-torre-bormida`
- **città:** Torre Bormida
- **indirizzo:** Località Fontane, 15, 12050 Torre Bormida CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-del-principe-torre-bormida
- **sito:** https://www.agriturismocasadelprincipe.it/
- **Google Maps:** https://maps.google.com/?cid=17091046237487175635&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-del-principe-torre-bormida.it.html

### 29. B&B Le Coccinelle
- **id:** `255a3ded-efdf-45fc-9e57-09cf14b4ad6e`
- **source:** onboarding
- **slug:** `b-b-le-coccinelle-torre-bormida`
- **città:** Torre Bormida
- **indirizzo:** scaravascio, 10, 12050 Torre Bormida CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-coccinelle-torre-bormida
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16716820407197397393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-coccinelle-torre-bormida.it.html

### 30. B&B Il Laghetto
- **id:** `1984010e-d52d-493d-87c7-ad6909793662`
- **source:** onboarding
- **slug:** `b-b-il-laghetto-torre-canavese`
- **città:** Torre Canavese
- **indirizzo:** Via S. Grato, 33, 10010 Torre Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-laghetto-torre-canavese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16050126610887333069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-laghetto-torre-canavese.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

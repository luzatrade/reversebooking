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

## Batch 601 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Le Corti di Montepitti Residence
- **id:** `0928e278-3b7c-40ae-8c16-fa38b1f04931`
- **source:** onboarding
- **slug:** `le-corti-di-montepitti-residence-suvereto`
- **città:** Suvereto
- **indirizzo:** Via Suveretana, 232, 57028 Suvereto LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-corti-di-montepitti-residence-suvereto
- **sito:** https://www.lecortidimontepitti.com/
- **Google Maps:** https://maps.google.com/?cid=4574293723925930189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-corti-di-montepitti-residence-suvereto.it.html

### 2. Zara Rooms & Suites
- **id:** `20d11ff8-2afd-483f-82b6-e29cfd8d2a46`
- **source:** onboarding
- **slug:** `zara-rooms-suites-suzzara`
- **città:** Suzzara
- **indirizzo:** Via Cairoli, 46029 Suzzara MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zara-rooms-suites-suzzara
- **sito:** http://www.zarasuzzara.it/
- **Google Maps:** https://maps.google.com/?cid=3610191055649958752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zara-rooms-suites-suzzara.it.html

### 3. Hotel Vita Serena
- **id:** `d339c090-fdc4-4b91-b574-0075e458b75f`
- **source:** onboarding
- **slug:** `hotel-vita-serena-taggia`
- **città:** Taggia
- **indirizzo:** Via Candido Queirolo, 102, 18018 Taggia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vita-serena-taggia
- **sito:** http://www.vitaserena.it/
- **Google Maps:** https://maps.google.com/?cid=8854220376846486681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vita-serena-taggia.it.html

### 4. Albergo Ristorante Gatto D'Oro
- **id:** `0107ea7c-1af4-4a6b-8414-ea83d89f3944`
- **source:** onboarding
- **slug:** `albergo-ristorante-gatto-d-oro-camerata-nuova`
- **città:** Tagliacozzo
- **indirizzo:** Viale Aldo Moro, 18, 67069 Tagliacozzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-gatto-d-oro-camerata-nuova
- **sito:** https://albergo-ristorante-gatto-doro.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=7880289484627510804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-gatto-d-oro-camerata-nuova.it.html

### 5. Albergo Ristorante La Lucciola
- **id:** `00d0fd4b-24c6-487f-90fb-bf15b37d9460`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-lucciola-tagliacozzo`
- **città:** Tagliacozzo
- **indirizzo:** Via Giorgina, 4, 67069 Tagliacozzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-lucciola-tagliacozzo
- **sito:** https://www.facebook.com/albergo.lalucciola.7
- **Google Maps:** https://maps.google.com/?cid=10265474509084561450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-lucciola-tagliacozzo.it.html

### 6. Azienda Agrituristica La Giarda
- **id:** `3b04c7af-9c31-4868-8d17-96a2ed515ffc`
- **source:** onboarding
- **slug:** `azienda-agrituristica-la-giarda-tagliacozzo`
- **città:** Tagliacozzo
- **indirizzo:** Via Valeria, km 102/200, 67069 Tagliacozzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-la-giarda-tagliacozzo
- **sito:** https://www.lagiarda.it/
- **Google Maps:** https://maps.google.com/?cid=12124327172707358053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-la-giarda-tagliacozzo.it.html

### 7. B&B La Grotta
- **id:** `2cc53d25-3aa9-4a77-ba78-fe3be4a2c714`
- **source:** onboarding
- **slug:** `b-b-la-grotta-camerata-nuova`
- **città:** Tagliacozzo
- **indirizzo:** Via Lungo Imele, 4, 67069 Tagliacozzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-grotta-camerata-nuova
- **sito:** https://www.bblagrotta.it/
- **Google Maps:** https://maps.google.com/?cid=7359393611021111826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-grotta-camerata-nuova.it.html

### 8. Europing Di Marsia
- **id:** `0067b784-0aee-4cdf-a7bb-7846cd6b36fc`
- **source:** onboarding
- **slug:** `europing-di-marsia-tagliacozzo`
- **città:** Tagliacozzo
- **indirizzo:** 67069 Tagliacozzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/europing-di-marsia-tagliacozzo
- **sito:** https://europing-di-marsia.amolitalia.top/
- **Google Maps:** https://maps.google.com/?cid=4062568531215608994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/europing-di-marsia-tagliacozzo.it.html

### 9. Hotel Park
- **id:** `7042cb61-9755-40f4-987f-a23000156848`
- **source:** onboarding
- **slug:** `hotel-park-tagliacozzo`
- **città:** Tagliacozzo
- **indirizzo:** Via Tiburtina Valeria, Km 99, 67069 Tagliacozzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-park-tagliacozzo
- **sito:** http://www.hotelparktagliacozzo.it/
- **Google Maps:** https://maps.google.com/?cid=5324393095221280019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-park-tagliacozzo.it.html

### 10. Hotel ristorante pizzeria MIRAMONTI
- **id:** `e5c78848-0b8c-4b6c-992c-a73cc476395b`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-miramonti-tagliacozzo`
- **città:** Tagliacozzo
- **indirizzo:** SS 5 Tiburtina Valeria var, 87, 67069 Tagliacozzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-miramonti-tagliacozzo
- **sito:** http://miramontitagliacozzo.it/
- **Google Maps:** https://maps.google.com/?cid=13413655316671429397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-miramonti-tagliacozzo.it.html

### 11. I Casali
- **id:** `7bfd7c84-3878-4cee-97dc-b7d01c496dfe`
- **source:** onboarding
- **slug:** `i-casali-camerata-nuova`
- **città:** Tagliacozzo
- **indirizzo:** Via Camerata, snc, 67069 Tagliacozzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-casali-camerata-nuova
- **sito:** https://beb.it/icasalitagliacozzo
- **Google Maps:** https://maps.google.com/?cid=11530866151778935386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-casali-camerata-nuova.it.html

### 12. La Rondine
- **id:** `6ce56cc0-1ec6-4805-a975-4925f9c28de9`
- **source:** onboarding
- **slug:** `la-rondine-tagliacozzo`
- **città:** Tagliacozzo
- **indirizzo:** Via Borgo Nuovo, 22, 67069 Tagliacozzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rondine-tagliacozzo
- **sito:** https://larondine.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=7859172095716377913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rondine-tagliacozzo.it.html

### 13. Al Chiar di Luna
- **id:** `61df24c0-c37a-48f8-9da9-02631239b3f6`
- **source:** onboarding
- **slug:** `al-chiar-di-luna-tagliolo-monferrato`
- **città:** Tagliolo Monferrato
- **indirizzo:** Cascina Bensi, 32, 15070 Tagliolo Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-chiar-di-luna-tagliolo-monferrato
- **sito:** https://agriturismoalchiardiluna.it/
- **Google Maps:** https://maps.google.com/?cid=6403307073464236821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-chiar-di-luna-tagliolo-monferrato.it.html

### 14. Casa T Bed and Breakfast & Home Restaurant
- **id:** `bc8e3efc-e1ab-48df-94f4-7a82f55d95b9`
- **source:** onboarding
- **slug:** `casa-t-bed-and-breakfast-home-restaurant-tagliolo-monferrato`
- **città:** Tagliolo Monferrato
- **indirizzo:** Via Provinciale Ovada, 33, 15070 Tagliolo Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-t-bed-and-breakfast-home-restaurant-tagliolo-monferrato
- **sito:** https://www.bbcasa-t.it/
- **Google Maps:** https://maps.google.com/?cid=6821877572396651357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-t-bed-and-breakfast-home-restaurant-tagliolo-monferrato.it.html

### 15. Agriturismo Busa dei Sbrase
- **id:** `78ebc4df-b07a-465c-a144-3195749bec67`
- **source:** onboarding
- **slug:** `agriturismo-busa-dei-sbrase-taibon-agordino`
- **città:** Taibon Agordino
- **indirizzo:** via busa dei sbrase, 1, 32027 Taibon Agordino BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-busa-dei-sbrase-taibon-agordino
- **sito:** https://busadeisbrase.it/
- **Google Maps:** https://maps.google.com/?cid=7285849308619902445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-busa-dei-sbrase-taibon-agordino.it.html

### 16. Albergo Ristorante Monte Civetta
- **id:** `833bde28-d3e4-459a-ada7-f94c3afe39df`
- **source:** onboarding
- **slug:** `albergo-ristorante-monte-civetta-taibon-agordino`
- **città:** Taibon Agordino
- **indirizzo:** Località Listolade, 44, 32027 Taibon Agordino BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-monte-civetta-taibon-agordino
- **sito:** https://albergo-ristorante-monte-civetta.avventurainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=5555902279235382885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-monte-civetta-taibon-agordino.it.html

### 17. Agriturismo La Camelia
- **id:** `fb677d20-ac19-4694-8b78-1b38a6880eeb`
- **source:** onboarding
- **slug:** `agriturismo-la-camelia-taino`
- **città:** Taino
- **indirizzo:** Via Prati Bassi, 62, 21020 Taino VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-camelia-taino
- **sito:** https://www.lacamelialagomaggiore.com/
- **Google Maps:** https://maps.google.com/?cid=11866530697099713530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-camelia-taino.it.html

### 18. Relais Cascina al Campaccio
- **id:** `53a3570c-02c8-4481-a7d8-8c330c496f06`
- **source:** onboarding
- **slug:** `relais-cascina-al-campaccio-taino`
- **città:** Taino
- **indirizzo:** Via Campaccio, 1, 21020 Taino VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-cascina-al-campaccio-taino
- **sito:** http://www.cascinacampaccio.it/
- **Google Maps:** https://maps.google.com/?cid=2965938617382936573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-cascina-al-campaccio-taino.it.html

### 19. La Vrata Gialla - B&B Taipana
- **id:** `3dc18faa-8a47-45cb-9ea1-1108590808d1`
- **source:** onboarding
- **slug:** `la-vrata-gialla-b-b-taipana-taipana`
- **città:** Taipana
- **indirizzo:** Frazione Montemaggiore, 2, 33040 Taipana UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vrata-gialla-b-b-taipana-taipana
- **sito:** https://www.lavratagialla.com/
- **Google Maps:** https://maps.google.com/?cid=6717219677593134276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vrata-gialla-b-b-taipana-taipana.it.html

### 20. La Locanda dell'Ambra
- **id:** `d6209ba6-1a10-4238-b751-b5bbdb3aeb18`
- **source:** onboarding
- **slug:** `la-locanda-dell-ambra-carpegna`
- **città:** Talamello
- **indirizzo:** Via Garibaldi, 28, 47867 Talamello RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-dell-ambra-carpegna
- **sito:** http://lalocandadellambra.com/index.html
- **Google Maps:** https://maps.google.com/?cid=4590104023840522637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-dell-ambra-carpegna.it.html

### 21. Hotel Sant'Efisio
- **id:** `afafb036-0e3f-4567-87fa-08f8226c6811`
- **source:** onboarding
- **slug:** `hotel-sant-efisio-talana`
- **città:** Talana
- **indirizzo:** Strada Provinciale per Talana Km. 4, 500, 1, 08040 Talana OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sant-efisio-talana
- **sito:** http://www.hotel-santefisio.com/
- **Google Maps:** https://maps.google.com/?cid=15395596737791512129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sant-efisio-talana.it.html

### 22. Agriturismo Molinvecchio sul Capraia
- **id:** `8bbf523c-95d8-44f0-93e2-c6009c29c013`
- **source:** onboarding
- **slug:** `agriturismo-molinvecchio-sul-capraia-talla`
- **città:** Talla
- **indirizzo:** Località L'Abate, 52010 Talla AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-molinvecchio-sul-capraia-talla
- **sito:** https://molin-vecchio.com/
- **Google Maps:** https://maps.google.com/?cid=4873501459018252877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-molinvecchio-sul-capraia-talla.it.html

### 23. B&B Nono Tilio
- **id:** `8fb9e57d-647d-4368-a7b5-ef74e5e58291`
- **source:** onboarding
- **slug:** `b-b-nono-tilio-talmassons`
- **città:** Talmassons
- **indirizzo:** Via Piave, 52/1, 33030 Talmassons UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nono-tilio-talmassons
- **sito:** https://tilio.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=7527766136820803746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nono-tilio-talmassons.it.html

### 24. Albergo Al Sasso
- **id:** `abc0983f-1d31-4988-8433-21ecbfe03f9b`
- **source:** onboarding
- **slug:** `albergo-al-sasso-tambre`
- **città:** Tambre
- **indirizzo:** Via Cansiglio, 9, 32010 Tambre BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-sasso-tambre
- **sito:** http://www.alsasso.com/
- **Google Maps:** https://maps.google.com/?cid=14639381583744205780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-sasso-tambre.it.html

### 25. Albergo All'Alba
- **id:** `f8604e59-5b23-4990-b3ba-05c0502a2306`
- **source:** onboarding
- **slug:** `albergo-all-alba-tambre`
- **città:** Tambre
- **indirizzo:** Via Tambruz, 89, 32010 Tambre BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-all-alba-tambre
- **sito:** https://m.facebook.com/Hotel.AllAlba/?locale2=it_IT
- **Google Maps:** https://maps.google.com/?cid=4235949848203907386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-all-alba-tambre.it.html

### 26. Albergo Victoria
- **id:** `ba8907f1-f172-4389-ad46-2cbbd68070e2`
- **source:** onboarding
- **slug:** `albergo-victoria-taormina`
- **città:** Taormina
- **indirizzo:** Corso Umberto, 81, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-victoria-taormina
- **sito:** http://www.albergovictoria.it/
- **Google Maps:** https://maps.google.com/?cid=3638490392935820775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-victoria-taormina.it.html

### 27. B&B Dionisio a Taormina
- **id:** `3f50f519-1fbf-4744-8313-14cebebb2641`
- **source:** onboarding
- **slug:** `b-b-dionisio-a-taormina-taormina`
- **città:** Taormina
- **indirizzo:** Via Dionisio I, 3/A, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dionisio-a-taormina-taormina
- **sito:** http://www.bedandbreakfastdionisio.com/
- **Google Maps:** https://maps.google.com/?cid=15828800756822115765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dionisio-a-taormina-taormina.it.html

### 28. B&B Evelyne
- **id:** `424b7194-2596-4281-88ae-8d82f855ad6d`
- **source:** onboarding
- **slug:** `b-b-evelyne-taormina`
- **città:** Taormina
- **indirizzo:** Via degli Strategi, 2, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-evelyne-taormina
- **sito:** http://www.bbevelyne.com/
- **Google Maps:** https://maps.google.com/?cid=7989314504220880833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-evelyne-taormina.it.html

### 29. B&B Fontana Vecchia
- **id:** `299547c7-24bc-48cf-b341-677c62e9d06e`
- **source:** onboarding
- **slug:** `b-b-fontana-vecchia-taormina`
- **città:** Taormina
- **indirizzo:** Via David Herbert Lawrence, 8, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fontana-vecchia-taormina
- **sito:** http://www.fontana-vecchia.com/
- **Google Maps:** https://maps.google.com/?cid=5579817364329419847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fontana-vecchia-taormina.it.html

### 30. B&B Giulia
- **id:** `efd0d366-0bb5-495d-ba3e-028e5fe08881`
- **source:** onboarding
- **slug:** `b-b-giulia-taormina`
- **città:** Taormina
- **indirizzo:** Via David Herbert Lawrence, 60, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giulia-taormina
- **sito:** http://www.bedandbreakfastgiulia.it/
- **Google Maps:** https://maps.google.com/?cid=15273477784555401705&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giulia-taormina.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

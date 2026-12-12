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

## Batch 394 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Palazzo dei Ciompi
- **id:** `771e42f2-b1a7-43b2-8c9a-eee0d0d844d3`
- **source:** onboarding
- **slug:** `palazzo-dei-ciompi-firenze`
- **città:** Firenze
- **indirizzo:** Via Pietrapiana, 18, 50121 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-dei-ciompi-firenze
- **sito:** http://www.palazzodeiciompi.it/
- **Google Maps:** https://maps.google.com/?cid=9020736937874975474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-dei-ciompi-firenze.it.html

### 2. Palazzo Firenze by Baglioni Hotels & Resorts
- **id:** `49559874-2482-409c-b81c-e1f3c597dc29`
- **source:** onboarding
- **slug:** `palazzo-firenze-by-baglioni-hotels-resorts-firenze`
- **città:** Firenze
- **indirizzo:** Via Ghibellina, 87, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-firenze-by-baglioni-hotels-resorts-firenze
- **sito:** https://florence.baglionihotels.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing
- **Google Maps:** https://maps.google.com/?cid=17474604311631110584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-firenze-by-baglioni-hotels-resorts-firenze.it.html

### 3. Palazzo Magnani Ferroni
- **id:** `67ece26f-a836-4156-9d2e-d7abdd93b1bd`
- **source:** onboarding
- **slug:** `palazzo-magnani-ferroni-florence`
- **città:** Firenze
- **indirizzo:** Borgo San Frediano, 5, 50124 Firenze (FI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-magnani-ferroni-florence
- **sito:** https://www.palazzomagnaniferroni.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Palazzo%20Magnani%20Ferroni%2043.76912%2011.24689
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-magnani-ferroni-florence.it.html

### 4. Palazzo Martellini Residenza d'Epoca
- **id:** `2a6de325-c074-4222-b134-bbf5acc30630`
- **source:** onboarding
- **slug:** `palazzo-martellini-residenza-d-epoca-firenze`
- **città:** Firenze
- **indirizzo:** V. Maggio, 9, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-martellini-residenza-d-epoca-firenze
- **sito:** http://www.palazzomartellini.it/
- **Google Maps:** https://maps.google.com/?cid=12071605434506074062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-martellini-residenza-d-epoca-firenze.it.html

### 5. Palazzo Montebello Firenze
- **id:** `b781cac4-2817-411a-a1b1-4502eb212ae8`
- **source:** onboarding
- **slug:** `palazzo-montebello-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Via Giuseppe Garibaldi, 14, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-montebello-firenze-firenze
- **sito:** https://www.palazzomontebello.com/it/
- **Google Maps:** https://maps.google.com/?cid=162253960598964572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-montebello-firenze-firenze.it.html

### 6. Palazzo Ridolfi - Residenza d'Epoca
- **id:** `49a1021e-b191-48f3-86f7-fca0950fef7a`
- **source:** onboarding
- **slug:** `palazzo-ridolfi-residenza-d-epoca-firenze`
- **città:** Firenze
- **indirizzo:** V. Maggio, 13, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-ridolfi-residenza-d-epoca-firenze
- **sito:** https://www.palazzoridolfi.com/
- **Google Maps:** https://maps.google.com/?cid=15028435000456224538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-ridolfi-residenza-d-epoca-firenze.it.html

### 7. Piazza Pitti Palace
- **id:** `0344e4b6-3359-43f8-b53d-9270840e605c`
- **source:** onboarding
- **slug:** `piazza-pitti-palace-firenze`
- **città:** Firenze
- **indirizzo:** Piazza de' Pitti, 13, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piazza-pitti-palace-firenze
- **sito:** https://www.piazzapittipalace.com/
- **Google Maps:** https://maps.google.com/?cid=9406539999381209061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piazza-pitti-palace-firenze.it.html

### 8. Piccolo Hotel
- **id:** `81b677ea-80c3-4d7d-98f1-a198ee1d2c91`
- **source:** onboarding
- **slug:** `piccolo-hotel-firenze`
- **città:** Firenze
- **indirizzo:** Via S. Gallo, 51, 50129 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccolo-hotel-firenze
- **sito:** http://piccolohotelfirenze.com/
- **Google Maps:** https://maps.google.com/?cid=690496758549039089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccolo-hotel-firenze.it.html

### 9. QK Costa58 Home Tower
- **id:** `5b91e9b5-3418-4b0b-b62a-5b9905690cde`
- **source:** onboarding
- **slug:** `qk-costa58-home-tower-firenze`
- **città:** Firenze
- **indirizzo:** Costa S. Giorgio, 58, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/qk-costa58-home-tower-firenze
- **sito:** https://www.costa58.com/
- **Google Maps:** https://maps.google.com/?cid=10987916221808411162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/qk-costa58-home-tower-firenze.it.html

### 10. Relais Hotel Centrale Dimora Storica
- **id:** `a83810a5-57fe-4b86-9938-5b61718f729a`
- **source:** onboarding
- **slug:** `relais-hotel-centrale-dimora-storica-firenze`
- **città:** Firenze
- **indirizzo:** Via dei Conti, 3, 50100 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-hotel-centrale-dimora-storica-firenze
- **sito:** http://www.hotelcentralefirenze.it/
- **Google Maps:** https://maps.google.com/?cid=80853683109529763&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-hotel-centrale-dimora-storica-firenze.it.html

### 11. Residenza Marchesi Pontenani
- **id:** `14c3941b-336d-4016-84fa-84f09f278992`
- **source:** onboarding
- **slug:** `residenza-marchesi-pontenani-firenze`
- **città:** Firenze
- **indirizzo:** Via Tripoli, 28, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-marchesi-pontenani-firenze
- **sito:** http://www.pontenani.com/
- **Google Maps:** https://maps.google.com/?cid=14743777110156512206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-marchesi-pontenani-firenze.it.html

### 12. Rivoli Boutique Hotel
- **id:** `2313eb36-7417-4146-b75d-4464bdbe8503`
- **source:** onboarding
- **slug:** `rivoli-boutique-hotel-firenze`
- **città:** Firenze
- **indirizzo:** Via della Scala, 33, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rivoli-boutique-hotel-firenze
- **sito:** http://www.hotelrivoli.it/
- **Google Maps:** https://maps.google.com/?cid=14664320593277875814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rivoli-boutique-hotel-firenze.it.html

### 13. San Firenze Suites & Spa
- **id:** `dd4ac1e2-d5e0-4c4b-801d-190000425e16`
- **source:** onboarding
- **slug:** `san-firenze-suites-spa-firenze`
- **città:** Firenze
- **indirizzo:** Piazza di S. Firenze, 3/A, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-firenze-suites-spa-firenze
- **sito:** https://www.sanfirenzesuites.com/
- **Google Maps:** https://maps.google.com/?cid=12682178504269670429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-firenze-suites-spa-firenze.it.html

### 14. Sognando Firenze Bed & Breakfast
- **id:** `a69efab6-6094-4dc6-acd7-bf0cb3a63602`
- **source:** onboarding
- **slug:** `sognando-firenze-bed-breakfast-firenze`
- **città:** Firenze
- **indirizzo:** Via Giampaolo Orsini, 115, 50126 Firenze FI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sognando-firenze-bed-breakfast-firenze
- **sito:** https://www.sognandofirenze.it/
- **Google Maps:** https://maps.google.com/?cid=629685194216033355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sognando-firenze-bed-breakfast-firenze.it.html

### 15. Solo Experience Hotel
- **id:** `5af50d7d-7bb4-43b6-9307-8379dd4aca49`
- **source:** onboarding
- **slug:** `solo-experience-hotel-firenze`
- **città:** Firenze
- **indirizzo:** Via del Canto dei Nelli, 4, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/solo-experience-hotel-firenze
- **sito:** https://www.soloexperiencehotel.com/?utm_source=google&utm_medium=organic&utm_campaign=Knowledge_Graph
- **Google Maps:** https://maps.google.com/?cid=17241364045443928200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/solo-experience-hotel-firenze.it.html

### 16. Spirit of Florence Boutique Rooms
- **id:** `648a5db8-ca4b-4b63-aff6-3e08c0a2bf46`
- **source:** onboarding
- **slug:** `spirit-of-florence-boutique-rooms-firenze`
- **città:** Firenze
- **indirizzo:** Piazza Santo Spirito, 4, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/spirit-of-florence-boutique-rooms-firenze
- **sito:** https://www.spiritoflorence.com/
- **Google Maps:** https://maps.google.com/?cid=17808577183305788412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/spirit-of-florence-boutique-rooms-firenze.it.html

### 17. The Market Urban Hotel
- **id:** `4e4c9988-bbb4-4195-b8a3-034ed6641e9c`
- **source:** onboarding
- **slug:** `the-market-urban-hotel-firenze`
- **città:** Firenze
- **indirizzo:** Via Nazionale, 15, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-market-urban-hotel-firenze
- **sito:** https://www.themarketurbanhotel.com/
- **Google Maps:** https://maps.google.com/?cid=3889120913580394009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-market-urban-hotel-firenze.it.html

### 18. The Place Firenze
- **id:** `f6b77245-0608-405b-b540-808cb5a9fe6f`
- **source:** onboarding
- **slug:** `the-place-firenze-firenze`
- **città:** Firenze
- **indirizzo:** P.za di Santa Maria Novella, 7, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-place-firenze-firenze
- **sito:** https://www.theplacefirenze.com/
- **Google Maps:** https://maps.google.com/?cid=15228714325413323569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-place-firenze-firenze.it.html

### 19. Tivoli Palazzo Gaddi Firenze Hotel
- **id:** `bdc7ed29-9a64-4720-b33a-70583e96d6ba`
- **source:** onboarding
- **slug:** `tivoli-palazzo-gaddi-firenze-hotel-firenze`
- **città:** Firenze
- **indirizzo:** Via del Giglio, 9, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tivoli-palazzo-gaddi-firenze-hotel-firenze
- **sito:** https://www.tivolihotels.com/en/tivoli-palazzo-gaddi-firenze?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=6248015735667558161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tivoli-palazzo-gaddi-firenze-hotel-firenze.it.html

### 20. TORNABUONI VIEW Luxury Bed and Breakfast Firenze
- **id:** `fab5013d-851f-40d8-9574-d607a56bd322`
- **source:** onboarding
- **slug:** `tornabuoni-view-luxury-bed-and-breakfast-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Via del Parione, 50123 Firenze FI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tornabuoni-view-luxury-bed-and-breakfast-firenze-firenze
- **sito:** http://www.tornabuoniview.com/
- **Google Maps:** https://maps.google.com/?cid=13245760327108439597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tornabuoni-view-luxury-bed-and-breakfast-firenze-firenze.it.html

### 21. Toscanelli Residenza d'Epoca
- **id:** `164a2e09-ec1c-4e82-85ff-a234190d600f`
- **source:** onboarding
- **slug:** `toscanelli-residenza-d-epoca-firenze`
- **città:** Firenze
- **indirizzo:** Piazza de' Pitti, 17 nero, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/toscanelli-residenza-d-epoca-firenze
- **sito:** http://www.residenzatoscanelli.com/
- **Google Maps:** https://maps.google.com/?cid=7013426413128408902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/toscanelli-residenza-d-epoca-firenze.it.html

### 22. Villa Cora
- **id:** `b879ca62-24c3-45c7-b418-e9615436a6e8`
- **source:** onboarding
- **slug:** `villa-cora-florence`
- **città:** Firenze
- **indirizzo:** Viale Machiavelli, 18, 50125 Firenze (FI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cora-florence
- **sito:** https://www.villacora.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Villa%20Cora%2043.757778%2011.246667
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cora-florence.it.html

### 23. Ville sull'Arno
- **id:** `402ab8d4-9dec-4529-a452-f2b2e9248111`
- **source:** onboarding
- **slug:** `ville-sull-arno-armo`
- **città:** Firenze
- **indirizzo:** Lungarno Cristoforo Colombo, 1/3/5, 50136 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ville-sull-arno-armo
- **sito:** http://www.hotelvillesullarno.com/
- **Google Maps:** https://maps.google.com/?cid=7386391970424502726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ville-sull-arno-armo.it.html

### 24. Albergo Ristorante Hotel Santa Caterina
- **id:** `7d036447-73ee-440c-ab01-17fb2f52597f`
- **source:** onboarding
- **slug:** `albergo-ristorante-hotel-santa-caterina-fisciano`
- **città:** Fisciano
- **indirizzo:** Via Antinori, 2, 84084 Fisciano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-hotel-santa-caterina-fisciano
- **sito:** http://www.santacaterinahotel.it/
- **Google Maps:** https://maps.google.com/?cid=11186294469336227540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-hotel-santa-caterina-fisciano.it.html

### 25. B&B Pozzo dei Desideri
- **id:** `29535f0a-52bb-42e0-878c-229debccf3d1`
- **source:** onboarding
- **slug:** `b-b-pozzo-dei-desideri-fisciano`
- **città:** Fisciano
- **indirizzo:** Vicolo Pacileo, 3, 84084 Fisciano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pozzo-dei-desideri-fisciano
- **sito:** http://b-b-pozzo-dei-desideri.org.es/
- **Google Maps:** https://maps.google.com/?cid=4811462280533293821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pozzo-dei-desideri-fisciano.it.html

### 26. Locanda della Bottega
- **id:** `8ed0f2aa-ca0f-4ca2-915d-8490d0f817e7`
- **source:** onboarding
- **slug:** `locanda-della-bottega-fisciano`
- **città:** Fisciano
- **indirizzo:** Via Roma, 33/1 piano, 84084 Fisciano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-della-bottega-fisciano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14894125682919945360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-della-bottega-fisciano.it.html

### 27. Vignadonica Resort
- **id:** `d32a878a-4e0b-48ad-9fbf-c65ce5c90994`
- **source:** onboarding
- **slug:** `vignadonica-resort-fisciano`
- **città:** Fisciano
- **indirizzo:** Via Vignadonica, 84084 Fisciano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vignadonica-resort-fisciano
- **sito:** http://www.vignadonicaresort.com/
- **Google Maps:** https://maps.google.com/?cid=1681464756033808807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vignadonica-resort-fisciano.it.html

### 28. Agriturismo San Lorenzo
- **id:** `a1ebcf68-44bc-443e-86a9-f21800e56eeb`
- **source:** onboarding
- **slug:** `agriturismo-san-lorenzo-fiuggi`
- **città:** Fiuggi
- **indirizzo:** Via Prenestina, 96, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-lorenzo-fiuggi
- **sito:** http://www.agriturismosanlorenzo.info/
- **Google Maps:** https://maps.google.com/?cid=7056971666548872127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-lorenzo-fiuggi.it.html

### 29. Albergo King
- **id:** `0ca5dfd2-a56a-4174-87d1-69ad0a3e8d0f`
- **source:** onboarding
- **slug:** `albergo-king-arcinazzo-romano`
- **città:** Fiuggi
- **indirizzo:** Via Colle della Volpe, 6, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-king-arcinazzo-romano
- **sito:** http://www.kinghotelfiuggi.it/
- **Google Maps:** https://maps.google.com/?cid=12681652028041477976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-king-arcinazzo-romano.it.html

### 30. Ambasciatori Place Hotel
- **id:** `456c44b3-07c0-4914-9500-127c5a81e42d`
- **source:** onboarding
- **slug:** `ambasciatori-place-hotel-arcinazzo-romano`
- **città:** Fiuggi
- **indirizzo:** Via dei Villini, 8, 03014 Fiuggi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ambasciatori-place-hotel-arcinazzo-romano
- **sito:** https://www.ambasciatoriplacehotel.com/?utm_source=googlelocal&utm_medium=organic&utm_campaign=localtab
- **Google Maps:** https://maps.google.com/?cid=9469093662527144303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ambasciatori-place-hotel-arcinazzo-romano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

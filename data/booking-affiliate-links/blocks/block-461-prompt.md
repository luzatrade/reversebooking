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

## Batch 461 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Rosa Grand Milano - Starhotels Collezione
- **id:** `bfcdff9f-538c-44af-a7b0-4435382a0a08`
- **source:** onboarding
- **slug:** `rosa-grand-milano-starhotels-collezione-milano`
- **città:** Milano
- **indirizzo:** Piazza Fontana, 3, 20122 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosa-grand-milano-starhotels-collezione-milano
- **sito:** https://collezione.starhotels.com/en/our-hotels/rosa-grand-milan/
- **Google Maps:** https://maps.google.com/?cid=12009103241427597824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosa-grand-milano-starhotels-collezione-milano.it.html

### 2. RossoSegnale B&B
- **id:** `8036140e-6be9-4c0d-a598-2fbac39dfd2c`
- **source:** onboarding
- **slug:** `rossosegnale-b-b-milano`
- **città:** Milano
- **indirizzo:** Via Antonio Sacchini, 18, 20131 Milano MI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rossosegnale-b-b-milano
- **sito:** http://www.rossosegnale.it/
- **Google Maps:** https://maps.google.com/?cid=18297345194400620793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rossosegnale-b-b-milano.it.html

### 3. Sant Ambroeus Mokinba Hotels
- **id:** `19a2a295-ca52-4515-95e7-05ac1e12458f`
- **source:** onboarding
- **slug:** `sant-ambroeus-mokinba-hotels-milano`
- **città:** Milano
- **indirizzo:** Viale Papiniano, 14, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sant-ambroeus-mokinba-hotels-milano
- **sito:** https://www.hotelsantambroeus.it/
- **Google Maps:** https://maps.google.com/?cid=18386586969731308320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sant-ambroeus-mokinba-hotels-milano.it.html

### 4. Sant'Ambrogio Apartments
- **id:** `2feedbdc-e5fa-4097-9374-70615df32bd1`
- **source:** onboarding
- **slug:** `sant-ambrogio-apartments-milano`
- **città:** Milano
- **indirizzo:** Via Edmondo de Amicis, 28, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sant-ambrogio-apartments-milano
- **sito:** https://www.santambrogioapartments.it/
- **Google Maps:** https://maps.google.com/?cid=10359725307968194331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sant-ambrogio-apartments-milano.it.html

### 5. Scarlatti Hotel Milano
- **id:** `445be1fa-7a03-49d7-832e-dc7639e56075`
- **source:** onboarding
- **slug:** `scarlatti-hotel-milano-milano`
- **città:** Milano
- **indirizzo:** Via Domenico Scarlatti, 22, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/scarlatti-hotel-milano-milano
- **sito:** https://scarlattihotelmilano.it/
- **Google Maps:** https://maps.google.com/?cid=10990285483900754721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/scarlatti-hotel-milano-milano.it.html

### 6. Senato Hotel Milano
- **id:** `4f8cbdfc-8eaf-41a1-ba44-889fe3567531`
- **source:** onboarding
- **slug:** `senato-hotel-milano-milano`
- **città:** Milano
- **indirizzo:** Via Senato, 22, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/senato-hotel-milano-milano
- **sito:** http://www.senatohotelmilano.it/
- **Google Maps:** https://maps.google.com/?cid=10967471887963493121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/senato-hotel-milano-milano.it.html

### 7. Serendipity Rooms
- **id:** `e5bce3ab-42a7-41d8-b9dc-25a67eb13c43`
- **source:** onboarding
- **slug:** `serendipity-rooms-milano`
- **città:** Milano
- **indirizzo:** Corso Italia, 15/A, 20122 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/serendipity-rooms-milano
- **sito:** http://www.serendipityrooms.it/
- **Google Maps:** https://maps.google.com/?cid=11574697292707428003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/serendipity-rooms-milano.it.html

### 8. Sheva Boutique Hotel
- **id:** `24b14daf-c35d-4f30-bbe2-137433ddf434`
- **source:** onboarding
- **slug:** `sheva-boutique-hotel-milano`
- **città:** Milano
- **indirizzo:** Via Dogana, 3, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sheva-boutique-hotel-milano
- **sito:** https://book.octorate.com/octobook/site/reservation/index.xhtml?codice=727355
- **Google Maps:** https://maps.google.com/?cid=15725747469262420331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sheva-boutique-hotel-milano.it.html

### 9. Sina De La Ville
- **id:** `574a04bf-b559-4091-88bb-c4b93adef787`
- **source:** onboarding
- **slug:** `sina-de-la-ville-milano`
- **città:** Milano
- **indirizzo:** Via Ulrico Hoepli, 6, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sina-de-la-ville-milano
- **sito:** https://www.sinahotels.com/en/h/sina-de-la-ville-milan/?utm_source=google&utm_medium=local&utm_campaign=glocal
- **Google Maps:** https://maps.google.com/?cid=16655268539030963730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sina-de-la-ville-milano.it.html

### 10. Sina The Gray, an SLH Hotel
- **id:** `a2f724f3-4de7-48db-8d17-e3225d4280a3`
- **source:** onboarding
- **slug:** `sina-the-gray-an-slh-hotel-milano`
- **città:** Milano
- **indirizzo:** Via S. Raffaele, 6, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sina-the-gray-an-slh-hotel-milano
- **sito:** https://www.sinahotels.com/en/h/sina-the-gray-milan/?utm_source=google&utm_medium=local&utm_campaign=glocal
- **Google Maps:** https://maps.google.com/?cid=7197866855549317751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sina-the-gray-an-slh-hotel-milano.it.html

### 11. Smart Hotel Milano
- **id:** `aaa8c7a8-e305-46eb-a6e8-f72d67ebe6f4`
- **source:** onboarding
- **slug:** `smart-hotel-milano-milano`
- **città:** Milano
- **indirizzo:** Via Napo Torriani, 28, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/smart-hotel-milano-milano
- **sito:** https://www.smarthotelmilano.it/
- **Google Maps:** https://maps.google.com/?cid=11604058842426448970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/smart-hotel-milano-milano.it.html

### 12. Sospeso Boutique Hotel
- **id:** `84e7d83f-9325-4901-bec2-dad0202aab04`
- **source:** onboarding
- **slug:** `sospeso-boutique-hotel-milano`
- **città:** Milano
- **indirizzo:** Corso Venezia, 2/a, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sospeso-boutique-hotel-milano
- **sito:** http://www.hotelsospeso.com/
- **Google Maps:** https://maps.google.com/?cid=5424896127416631085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sospeso-boutique-hotel-milano.it.html

### 13. Speronari Suites
- **id:** `4bb57daa-7aec-40ce-88f0-68744bc80fb7`
- **source:** onboarding
- **slug:** `speronari-suites-milano`
- **città:** Milano
- **indirizzo:** Via Speronari, 4, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/speronari-suites-milano
- **sito:** https://www.speronarisuites.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=6449019816777859631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/speronari-suites-milano.it.html

### 14. Starhotels Ritz
- **id:** `1c31dc1c-8037-40b4-bccf-476645d87087`
- **source:** onboarding
- **slug:** `starhotels-ritz-milano`
- **città:** Milano
- **indirizzo:** Via Lazzaro Spallanzani, 40, 20129 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/starhotels-ritz-milano
- **sito:** http://www.starhotels.com/en/our-hotels/ritz-milan/
- **Google Maps:** https://maps.google.com/?cid=6987005679317677972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/starhotels-ritz-milano.it.html

### 15. STRAFhotel
- **id:** `075df708-6cfb-49db-9d24-fdc08e63045c`
- **source:** onboarding
- **slug:** `strafhotel-milano`
- **città:** Milano
- **indirizzo:** Via S. Raffaele, 3, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/strafhotel-milano
- **sito:** https://www.straf.it/
- **Google Maps:** https://maps.google.com/?cid=10807470640773066429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/strafhotel-milano.it.html

### 16. The Best Hotel
- **id:** `266704a4-e9a8-4793-b679-74fcdc77adbd`
- **source:** onboarding
- **slug:** `the-best-hotel-milano`
- **città:** Milano
- **indirizzo:** Via Benedetto Marcello, 83, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-best-hotel-milano
- **sito:** https://www.thebesthotel.it/
- **Google Maps:** https://maps.google.com/?cid=2915746318016788543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-best-hotel-milano.it.html

### 17. The Carlton, a Rocco Forte hotel
- **id:** `7ecdbba5-aa27-459e-bd13-827ac1640135`
- **source:** onboarding
- **slug:** `the-carlton-a-rocco-forte-hotel-milano`
- **città:** Milano
- **indirizzo:** Via Senato, 5, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-carlton-a-rocco-forte-hotel-milano
- **sito:** https://www.roccofortehotels.com/hotels-and-resorts/the-carlton-milan/
- **Google Maps:** https://maps.google.com/?cid=5585828121013121271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-carlton-a-rocco-forte-hotel-milano.it.html

### 18. The Corner Duomo Hotel
- **id:** `17d16f58-9b9e-4d24-a033-c35a897e1e4c`
- **source:** onboarding
- **slug:** `the-corner-duomo-hotel-milano`
- **città:** Milano
- **indirizzo:** Via Adalberto Catena, 2, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-corner-duomo-hotel-milano
- **sito:** http://www.thecornerduomo.com/
- **Google Maps:** https://maps.google.com/?cid=16029601784361961760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-corner-duomo-hotel-milano.it.html

### 19. The Dream Suites Milano Centro
- **id:** `db4cd8b7-8b41-4465-82f0-0ea517febf90`
- **source:** onboarding
- **slug:** `the-dream-suites-milano-centro-milano`
- **città:** Milano
- **indirizzo:** Viale Piave, 13, 20129 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-dream-suites-milano-centro-milano
- **sito:** https://thedreamsuites.it/
- **Google Maps:** https://maps.google.com/?cid=12287168306230410226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-dream-suites-milano-centro-milano.it.html

### 20. The Glamore Milano Duomo
- **id:** `99a3de5e-dae6-49a0-8db6-427555d5267b`
- **source:** onboarding
- **slug:** `the-glamore-milano-duomo-milano`
- **città:** Milano
- **indirizzo:** Via Silvio Pellico, 2, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-glamore-milano-duomo-milano
- **sito:** https://theglamoremilano.com/
- **Google Maps:** https://maps.google.com/?cid=11777393874411027490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-glamore-milano-duomo-milano.it.html

### 21. The Plein Hotel, Small Luxury Hotels of the World
- **id:** `2c5c5eb4-9fdc-4f52-beba-8c04570961c9`
- **source:** onboarding
- **slug:** `the-plein-hotel-small-luxury-hotels-of-the-world-milano`
- **città:** Milano
- **indirizzo:** Via Daniele Manin, 19, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-plein-hotel-small-luxury-hotels-of-the-world-milano
- **sito:** https://thepleinhotel.com/
- **Google Maps:** https://maps.google.com/?cid=17261164531237789325&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-plein-hotel-small-luxury-hotels-of-the-world-milano.it.html

### 22. The ROOMS MILANO HOTEL
- **id:** `aa3bd09b-389b-4f60-8742-088c43ce4bd5`
- **source:** onboarding
- **slug:** `the-rooms-milano-hotel-milano`
- **città:** Milano
- **indirizzo:** Via Torino, 68, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-rooms-milano-hotel-milano
- **sito:** https://theroomsmilano.com/
- **Google Maps:** https://maps.google.com/?cid=16139489651586079092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-rooms-milano-hotel-milano.it.html

### 23. The Street Milano Duomo I a Design Boutique Hotel
- **id:** `d9fd08b7-fc2c-4492-bdbe-f3d38535c2b3`
- **source:** onboarding
- **slug:** `the-street-milano-duomo-i-a-design-boutique-hote-milano`
- **città:** Milano
- **indirizzo:** Via Santa Radegonda, 14, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-street-milano-duomo-i-a-design-boutique-hote-milano
- **sito:** https://www.thestreetmilano.com/
- **Google Maps:** https://maps.google.com/?cid=14924829153964769009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-street-milano-duomo-i-a-design-boutique-hote-milano.it.html

### 24. Tivoli President Milano Hotel
- **id:** `577d9e5c-b279-4218-9f96-400b04fd53e1`
- **source:** onboarding
- **slug:** `tivoli-president-milano-hotel-milano`
- **città:** Milano
- **indirizzo:** Largo Augusto, 10, 20122 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tivoli-president-milano-hotel-milano
- **sito:** https://www.tivolihotels.com/en/tivoli-president-milano-hotel?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=7962869645916834671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tivoli-president-milano-hotel-milano.it.html

### 25. Uptown Palace
- **id:** `e9cec1bb-862a-45d2-b969-277359f88496`
- **source:** onboarding
- **slug:** `uptown-palace-milano`
- **città:** Milano
- **indirizzo:** Via Santa Sofia, 10/Piano 13, 20122 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/uptown-palace-milano
- **sito:** http://www.uptownpalace.com/
- **Google Maps:** https://maps.google.com/?cid=9424618845440863770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/uptown-palace-milano.it.html

### 26. Urban Hive Milano
- **id:** `e8b0862f-7108-48e9-a259-60df17bcae29`
- **source:** onboarding
- **slug:** `urban-hive-milano-milano`
- **città:** Milano
- **indirizzo:** Corso Garibaldi, 84, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/urban-hive-milano-milano
- **sito:** https://www.urbanhivehotels.com/
- **Google Maps:** https://maps.google.com/?cid=7894657193599092449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/urban-hive-milano-milano.it.html

### 27. Velvet Grey Boutique Hotel
- **id:** `9b0c611a-1a83-4ba1-92b4-6c052051ad77`
- **source:** onboarding
- **slug:** `velvet-grey-boutique-hotel-milano`
- **città:** Milano
- **indirizzo:** Via Monte Napoleone, 13, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/velvet-grey-boutique-hotel-milano
- **sito:** https://velvetgreymilano.com/
- **Google Maps:** https://maps.google.com/?cid=7241580343914867303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/velvet-grey-boutique-hotel-milano.it.html

### 28. Victor Boutique Hotel
- **id:** `08892a5a-d63d-4fec-9c6d-56571c19fd87`
- **source:** onboarding
- **slug:** `victor-boutique-hotel-milano`
- **città:** Milano
- **indirizzo:** Via Victor Hugo, 4, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/victor-boutique-hotel-milano
- **sito:** https://www.victorboutiquehotel.com/
- **Google Maps:** https://maps.google.com/?cid=8874261954434310284&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/victor-boutique-hotel-milano.it.html

### 29. Vmaison Hotel Milano Brera
- **id:** `80097495-5114-4f8d-b9ea-ea717c807e83`
- **source:** onboarding
- **slug:** `vmaison-hotel-milano-brera-milano`
- **città:** Milano
- **indirizzo:** Via Tommaso da Cazzaniga, 2, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vmaison-hotel-milano-brera-milano
- **sito:** https://www.vmaison.it/hotel-milano-ita/
- **Google Maps:** https://maps.google.com/?cid=7121264638571504654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vmaison-hotel-milano-brera-milano.it.html

### 30. Wbh Bovisa
- **id:** `087461ad-06fc-4a0b-87c5-78547169da6f`
- **source:** onboarding
- **slug:** `wbh-bovisa-milano`
- **città:** Milano
- **indirizzo:** Via Fra Giovanni Pantaleo, 3, 20158 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wbh-bovisa-milano
- **sito:** https://wbh-bovisa.tipsitaly.top/
- **Google Maps:** https://maps.google.com/?cid=18272013214759630651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wbh-bovisa-milano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

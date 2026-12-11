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

## Batch 061 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Stube
- **id:** `e11ab459-2775-43eb-bf1d-fc6d771a5321`
- **source:** onboarding
- **slug:** `la-stube-ampezzo`
- **città:** Ampezzo
- **indirizzo:** V. Nazionale, 276, 33024 Forni di Sopra UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stube-ampezzo
- **sito:** http://www.lastube.it/
- **Google Maps:** https://maps.google.com/?cid=14655528801146624207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stube-ampezzo.it.html

### 2. Rifugio Tita Piaz / Perkhhite Tita Piaz
- **id:** `5bab48d4-78b4-464d-924b-21258583bdda`
- **source:** onboarding
- **slug:** `rifugio-tita-piaz-perkhhite-tita-piaz-ampezzo`
- **città:** Ampezzo
- **indirizzo:** Loc. Passo Pura, Strada del Monte Pura, 33021 Ampezzo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-tita-piaz-perkhhite-tita-piaz-ampezzo
- **sito:** http://www.rifugiotitapiaz.com/
- **Google Maps:** https://maps.google.com/?cid=16086549907080935149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-tita-piaz-perkhhite-tita-piaz-ampezzo.it.html

### 3. Armada Hotel Amsterdam
- **id:** `81ff692f-839e-430c-abe7-b7bad34697e5`
- **source:** onboarding
- **slug:** `armada-hotel-amsterdam-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Keizersgracht 713-715, 1017 DX Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/armada-hotel-amsterdam-amsterdam
- **sito:** https://www.ozo-hotels.com/hotels/ozo-hotels-armada-amsterdam?utm_source=GMBlisting&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=2983174214635575648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/armada-hotel-amsterdam-amsterdam.it.html

### 4. Ciao Papa Hotel Amsterdam Central Station
- **id:** `48b9c57e-7846-46b9-a639-fa876627afa2`
- **source:** onboarding
- **slug:** `ciao-papa-hotel-amsterdam-central-station-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Nieuwendijk 15-1, 1012 LZ Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ciao-papa-hotel-amsterdam-central-station-amsterdam
- **sito:** https://www.ciaopapahotel.com/
- **Google Maps:** https://maps.google.com/?cid=1678210622287823819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ciao-papa-hotel-amsterdam-central-station-amsterdam.it.html

### 5. Hotel City Garden Amsterdam
- **id:** `2ea43c77-1cab-4a9c-9cc8-2956018c8134`
- **source:** onboarding
- **slug:** `hotel-city-garden-amsterdam-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Pieter Cornelisz Hooftstraat 162, 1071 CH Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-city-garden-amsterdam-amsterdam
- **sito:** https://hotelcitygardenamsterdam.com/?utm_source=GoogleBusiness
- **Google Maps:** https://maps.google.com/?cid=14061557750283883972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-city-garden-amsterdam-amsterdam.it.html

### 6. Hotel Espresso City Center
- **id:** `3c7b3cf4-d026-4aca-be39-d6e42c845831`
- **source:** onboarding
- **slug:** `hotel-espresso-city-center-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Overtoom 57, 1054 HC Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-espresso-city-center-amsterdam
- **sito:** http://www.hotelespresso.nl/fr/index.html
- **Google Maps:** https://maps.google.com/?cid=17831408101909554017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-espresso-city-center-amsterdam.it.html

### 7. Hotel Estherea
- **id:** `15c5e3eb-03b4-47c3-8096-9e65dcfa1ffe`
- **source:** onboarding
- **slug:** `hotel-estherea-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Singel 303-309, 1012 WJ Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-estherea-amsterdam
- **sito:** https://www.estherea.nl/?utm_source=google&utm_medium=gmb&utm_campaign=gmb
- **Google Maps:** https://maps.google.com/?cid=10566327641239268516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-estherea-amsterdam.it.html

### 8. Hotel Mai Amsterdam
- **id:** `c8e333ea-dc4b-4a39-9735-3b1dcc698d6c`
- **source:** onboarding
- **slug:** `hotel-mai-amsterdam-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Geldersekade 30, 1012 BJ Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mai-amsterdam-amsterdam
- **sito:** https://www.hotelmaiamsterdam.com/en
- **Google Maps:** https://maps.google.com/?cid=6211184586169979296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mai-amsterdam-amsterdam.it.html

### 9. Hotel NH City Centre Amsterdam
- **id:** `cadcd3eb-84bd-4397-ae01-1308c0da82a5`
- **source:** onboarding
- **slug:** `hotel-nh-city-centre-amsterdam-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Spuistraat 288-292, 1012 VX Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-city-centre-amsterdam-amsterdam
- **sito:** https://www.nh-hotels.com/en/hotel/nh-city-centre-amsterdam?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=2859313487796462248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-city-centre-amsterdam-amsterdam.it.html

### 10. Hotel Notting Hill Amsterdam
- **id:** `acfa3bf0-affc-4570-b6b0-6dbb435c82ee`
- **source:** onboarding
- **slug:** `hotel-notting-hill-amsterdam-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Westeinde 26, 1017 ZP Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-notting-hill-amsterdam-amsterdam
- **sito:** https://www.hotelnottinghill.nl/?utm_source=GoogleBusiness
- **Google Maps:** https://maps.google.com/?cid=1231517045522002982&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-notting-hill-amsterdam-amsterdam.it.html

### 11. Inntel Hotels Amsterdam Centre
- **id:** `a54d8d1f-bfda-4f00-b056-09ef3187cb5e`
- **source:** onboarding
- **slug:** `inntel-hotels-amsterdam-centre-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Nieuwezijds Kolk 19, 1012 PV Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/inntel-hotels-amsterdam-centre-amsterdam
- **sito:** https://www.inntelhotels.nl/amsterdamcentre/?utm_source=GMB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=4995637509938077502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/inntel-hotels-amsterdam-centre-amsterdam.it.html

### 12. Leonardo Eden Hotel Amsterdam City Center
- **id:** `b44b00d2-cebf-4fa2-93d2-46b822391954`
- **source:** onboarding
- **slug:** `leonardo-eden-hotel-amsterdam-city-center-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Amstel 144, 1017 AE Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leonardo-eden-hotel-amsterdam-city-center-amsterdam
- **sito:** https://www.leonardo-hotels.com/amsterdam/leonardo-eden-hotel-amsterdam-city-center
- **Google Maps:** https://maps.google.com/?cid=11105840629229533852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leonardo-eden-hotel-amsterdam-city-center-amsterdam.it.html

### 13. Park Plaza Victoria Amsterdam
- **id:** `d4dc4252-041e-4fab-9f4c-188b2a3d3b92`
- **source:** onboarding
- **slug:** `park-plaza-victoria-amsterdam-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Damrak 1-5, 1012 LG Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-plaza-victoria-amsterdam-amsterdam
- **sito:** https://www.parkplazavictoriaamsterdam.com/
- **Google Maps:** https://maps.google.com/?cid=17105126899032724240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-plaza-victoria-amsterdam-amsterdam.it.html

### 14. Royal Amsterdam Hotel & Restaurant
- **id:** `6cbe0b3a-b04f-42cc-9ae8-a31650719513`
- **source:** onboarding
- **slug:** `royal-amsterdam-hotel-restaurant-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Rembrandtplein 44, 1017 CV Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/royal-amsterdam-hotel-restaurant-amsterdam
- **sito:** http://www.royal-amsterdam.com/
- **Google Maps:** https://maps.google.com/?cid=16707113830078566164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/royal-amsterdam-hotel-restaurant-amsterdam.it.html

### 15. SUPPER Hotel
- **id:** `1d257956-5bf4-41b8-893d-8af41006674e`
- **source:** onboarding
- **slug:** `supper-hotel-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Singel 462, 1017 AW Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/supper-hotel-amsterdam
- **sito:** https://supper.nl/hotel/
- **Google Maps:** https://maps.google.com/?cid=7272870553150183486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/supper-hotel-amsterdam.it.html

### 16. WestCord City Centre Hotel Amsterdam
- **id:** `83adbd1d-7397-4ecf-90c8-9a5fba79230b`
- **source:** onboarding
- **slug:** `westcord-city-centre-hotel-amsterdam-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Nieuwezijds Voorburgwal 50, 1012 SC Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/westcord-city-centre-hotel-amsterdam-amsterdam
- **sito:** https://westcordhotels.nl/hotel/city-centre-hotel-amsterdam/?utm_source=google-my-business&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=7609900771373824440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/westcord-city-centre-hotel-amsterdam-amsterdam.it.html

### 17. XO Hotels City Centre
- **id:** `867b0660-89ff-4dfa-bbae-1bff429a6598`
- **source:** onboarding
- **slug:** `xo-hotels-city-centre-amsterdam`
- **città:** Amsterdam
- **indirizzo:** Beursstraat 11-19, 1012 JT Amsterdam
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/xo-hotels-city-centre-amsterdam
- **sito:** https://xohotels.com/hotel/xo-hotels-city-centre-amsterdam/?utm_source=gmb-listingTER&utm_medium=organic&utm_campaign=gmbTER
- **Google Maps:** https://maps.google.com/?cid=12792347371705227182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/xo-hotels-city-centre-amsterdam.it.html

### 18. Amamì B&B
- **id:** `d67c2bfc-a370-4d13-a103-95e25ac1cba6`
- **source:** onboarding
- **slug:** `amami-b-b-anacapri`
- **città:** Anacapri
- **indirizzo:** Vicolo Portico, 9, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amami-b-b-anacapri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16194719667101329510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amami-b-b-anacapri.it.html

### 19. Amira Resort Capri
- **id:** `f4ae9a03-a949-4e2d-83ea-04480aeaf70a`
- **source:** onboarding
- **slug:** `amira-resort-capri-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Rio Lincian, 96, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amira-resort-capri-anacapri
- **sito:** http://www.amiraresort.it/
- **Google Maps:** https://maps.google.com/?cid=14458126003830867734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amira-resort-capri-anacapri.it.html

### 20. B&B Il Paradiso di Capri
- **id:** `4c87e9d0-85e1-4c60-a7c5-1bd37aa589c6`
- **source:** onboarding
- **slug:** `b-b-il-paradiso-di-capri-anacapri`
- **città:** Anacapri
- **indirizzo:** Via la Guardia, 59, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-paradiso-di-capri-anacapri
- **sito:** https://stayincapri.bookpage.io/
- **Google Maps:** https://maps.google.com/?cid=9801189934246830807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-paradiso-di-capri-anacapri.it.html

### 21. B&B Le Ginestre
- **id:** `ccd05cac-859f-423a-b395-312953efdcd1`
- **source:** onboarding
- **slug:** `b-b-le-ginestre-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Migliara, 53/A, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-ginestre-anacapri
- **sito:** https://www.google.com/url?sa=t&source=web&rct=j&opi=89978449&url=https://beb.it/alleginestrecapri/it/&ved=2ahUKEwjorbml18qPAxUPENAFHSURJ3oQFnoFCKYBEAE&sqi=2&usg=AOvVaw0Q9685d9E1r9tjmyLcOOTm
- **Google Maps:** https://maps.google.com/?cid=4776476612300018991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-ginestre-anacapri.it.html

### 22. Bed & Breakfast Antico Monastero di Anacapri
- **id:** `c759af5a-0800-49b4-80eb-1bbe63ae3125`
- **source:** onboarding
- **slug:** `bed-breakfast-antico-monastero-di-anacapri-capri`
- **città:** Anacapri
- **indirizzo:** Piazza San Nicola, 80071 Anacapri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-antico-monastero-di-anacapri-capri
- **sito:** https://www.anticomonasteroanacapri.com/
- **Google Maps:** https://maps.google.com/?cid=15618631760869427298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-antico-monastero-di-anacapri-capri.it.html

### 23. Bed & Breakfast Cavalluccio Marino Anacapri
- **id:** `c49461e6-cb7a-45e1-a35e-46c79b8fcc73`
- **source:** onboarding
- **slug:** `bed-breakfast-cavalluccio-marino-anacapri-capri`
- **città:** Anacapri
- **indirizzo:** Via Vignola, 26, 80071 Anacapri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-cavalluccio-marino-anacapri-capri
- **sito:** http://www.cavallucciomarinocapri.it/
- **Google Maps:** https://maps.google.com/?cid=12331169721150290104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-cavalluccio-marino-anacapri-capri.it.html

### 24. Bed & Breakfast Il Sogno
- **id:** `48fd023f-86b6-4e80-b19e-5efbf9f6e6ad`
- **source:** onboarding
- **slug:** `bed-breakfast-il-sogno-capri`
- **città:** Anacapri
- **indirizzo:** Via Vignola, 20, 80071 Anacapri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-il-sogno-capri
- **sito:** https://b-b-il-sogno.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=17637266785998987778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-il-sogno-capri.it.html

### 25. Bed & Breakfast Monte Solaro
- **id:** `9f049ae3-f662-4acb-a26e-b5a6e6b2341c`
- **source:** onboarding
- **slug:** `bed-breakfast-monte-solaro-capri`
- **città:** Anacapri
- **indirizzo:** Via Monte Solaro, 30, Via Caposcuro, 19, 80071 Anacapri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-monte-solaro-capri
- **sito:** http://www.montesolarocapri.com/
- **Google Maps:** https://maps.google.com/?cid=7976089807292178341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-monte-solaro-capri.it.html

### 26. Bussola Di Hermes Hotel Capri
- **id:** `02bc9601-c36c-4af5-ad25-928fee6b1ea1`
- **source:** onboarding
- **slug:** `bussola-di-hermes-hotel-capri-capri`
- **città:** Anacapri
- **indirizzo:** Traversa la Vigna, 14, 80071 Anacapri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bussola-di-hermes-hotel-capri-capri
- **sito:** https://www.bussolahermes.com/
- **Google Maps:** https://maps.google.com/?cid=10389200721201817358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bussola-di-hermes-hotel-capri-capri.it.html

### 27. Capri Palace Jumeirah
- **id:** `ca6f5f50-74e2-4dc0-af3c-97da8b72fd54`
- **source:** onboarding
- **slug:** `capri-palace-jumeirah-capri`
- **città:** Anacapri
- **indirizzo:** Via Capodimonte 2, 80071 Anacapri (NA), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capri-palace-jumeirah-capri
- **sito:** https://www.capripalace.com/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Capri%20Palace%20Jumeirah%20Via%20Capodimonte%202%2C%2080071%20Anacapri%20(NA)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capri-palace-jumeirah-capri.it.html

### 28. Casa Adriana
- **id:** `9bd6f546-509d-4ab1-8f31-90645678436d`
- **source:** onboarding
- **slug:** `casa-adriana-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Filietto, 52a, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-adriana-anacapri
- **sito:** https://www.booking.com/hotel/it/casa-adriana-anacapri.it.html
- **Google Maps:** https://maps.google.com/?cid=10224648473723296437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-adriana-anacapri.it.html

### 29. Casa Astra
- **id:** `f3b1ac31-1541-4075-80f8-f78852800f20`
- **source:** onboarding
- **slug:** `casa-astra-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Rio, Via Linciano, 63, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-astra-anacapri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17542261316585894788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-astra-anacapri.it.html

### 30. Casa Blu
- **id:** `1496d538-ac33-4a8c-96d0-ffec04466f91`
- **source:** onboarding
- **slug:** `casa-blu-anacapri`
- **città:** Anacapri
- **indirizzo:** Via Cagliari, 11, 80071 Anacapri NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-blu-anacapri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11239298393989662309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-blu-anacapri.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

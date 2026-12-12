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

## Batch 460 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Vittoria
- **id:** `7c0d59ad-c045-48c8-b6dc-6ce83d688b43`
- **source:** onboarding
- **slug:** `hotel-vittoria-milano`
- **città:** Milano
- **indirizzo:** Via Pietro Calvi, 32, 20129 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vittoria-milano
- **sito:** http://www.hotelvittoriamilano.it/
- **Google Maps:** https://maps.google.com/?cid=13488221883709645404&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vittoria-milano.it.html

### 2. Hotel VIU Milan
- **id:** `66468260-7371-4304-95b1-84cbb9b23305`
- **source:** onboarding
- **slug:** `hotel-viu-milan`
- **città:** Milano
- **indirizzo:** Via Aristotile Fioravanti, 6, 20154 Milano (MI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-viu-milan
- **sito:** https://www.hotelviumilan.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Hotel%20VIU%20Milan%2045.48321%209.181204
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-viu-milan.it.html

### 3. Hotel VIU Milan
- **id:** `6e01f2ce-ae09-4a8a-80ab-54e7a76cf470`
- **source:** onboarding
- **slug:** `hotel-viu-milan-milano`
- **città:** Milano
- **indirizzo:** Via Aristotile Fioravanti, 6, 20154 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-viu-milan-milano
- **sito:** http://www.hotelviumilan.com/en
- **Google Maps:** https://maps.google.com/?cid=4345932693731633773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-viu-milan-milano.it.html

### 4. Hotel Windsor Milano
- **id:** `4865bba4-c296-429f-8a22-5876b65f2502`
- **source:** onboarding
- **slug:** `hotel-windsor-milano-milano`
- **città:** Milano
- **indirizzo:** V. Galileo Galilei, 2, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-windsor-milano-milano
- **sito:** https://www.hotelwindsormilan.com/
- **Google Maps:** https://maps.google.com/?cid=10488827476792855295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-windsor-milano-milano.it.html

### 5. Idea Hotel Milano San Siro
- **id:** `0a13e86a-c30b-498b-b59b-9d641bbf8dbc`
- **source:** onboarding
- **slug:** `idea-hotel-milano-san-siro-milano`
- **città:** Milano
- **indirizzo:** Via Gaetano Airaghi, 125, 20153 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/idea-hotel-milano-san-siro-milano
- **sito:** https://sansiro.ideahotel.it/
- **Google Maps:** https://maps.google.com/?cid=7921191059801439716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/idea-hotel-milano-san-siro-milano.it.html

### 6. iH Hotels Milano Ambasciatori
- **id:** `6f7dffc8-5c8a-4bc8-8ebd-8647cff2adbc`
- **source:** onboarding
- **slug:** `ih-hotels-milano-ambasciatori-milano`
- **città:** Milano
- **indirizzo:** Galleria del Corso, P.za Cesare Beccaria, 3, 20122 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ih-hotels-milano-ambasciatori-milano
- **sito:** https://ih-hotels.com/city-hotel/milano/ih-hotels-milano-ambasciatori/
- **Google Maps:** https://maps.google.com/?cid=1136993270557539828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ih-hotels-milano-ambasciatori-milano.it.html

### 7. iH Hotels Milano Centrale
- **id:** `f2a91fbc-c096-4a7b-b117-9a5793adf5ce`
- **source:** onboarding
- **slug:** `ih-hotels-milano-centrale-milano`
- **città:** Milano
- **indirizzo:** Via Antonio da Recanate, 4, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ih-hotels-milano-centrale-milano
- **sito:** https://ih-hotels.com/city-hotel/milano/ih-hotels-milano-centrale/
- **Google Maps:** https://maps.google.com/?cid=3689058325746576440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ih-hotels-milano-centrale-milano.it.html

### 8. il Sole di Baggio - Rooms
- **id:** `9a25178c-5cc6-4abb-8d21-cc31ecb6d6e3`
- **source:** onboarding
- **slug:** `il-sole-di-baggio-rooms-milano`
- **città:** Milano
- **indirizzo:** Via delle Forze Armate, 376, 20152 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sole-di-baggio-rooms-milano
- **sito:** http://www.ilsoledibaggio.it/
- **Google Maps:** https://maps.google.com/?cid=4689636349557543609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sole-di-baggio-rooms-milano.it.html

### 9. INTOMILAN Galleria Duomo I Boutique & Design Aparthotel
- **id:** `c687f0ab-6961-4bb7-ab9a-4f2c87fb62d7`
- **source:** onboarding
- **slug:** `intomilan-galleria-duomo-i-boutique-design-apart-milano`
- **città:** Milano
- **indirizzo:** Corso Vittorio Emanuele II, 22, 20122 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/intomilan-galleria-duomo-i-boutique-design-apart-milano
- **sito:** http://www.intomilan.it/
- **Google Maps:** https://maps.google.com/?cid=4217450646865937331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/intomilan-galleria-duomo-i-boutique-design-apart-milano.it.html

### 10. iQ Hotel Milano
- **id:** `4b96219b-cc97-408a-b6a8-d4cb0dbb844b`
- **source:** onboarding
- **slug:** `iq-hotel-milano-milano`
- **città:** Milano
- **indirizzo:** Via Giovanni Battista Pirelli, 5, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/iq-hotel-milano-milano
- **sito:** https://www.iqhotelmilano.it/it?utm_source=google&utm_medium=organic&utm_campaign=gmb_profile
- **Google Maps:** https://maps.google.com/?cid=10264109376151177423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/iq-hotel-milano-milano.it.html

### 11. Just Hotel
- **id:** `c49af19b-10ae-46fe-86e6-fb8e0ea0be7e`
- **source:** onboarding
- **slug:** `just-hotel-milano`
- **città:** Milano
- **indirizzo:** Via Napo Torriani, 29, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/just-hotel-milano
- **sito:** https://www.justhotelmilano.it/
- **Google Maps:** https://maps.google.com/?cid=1733750730314816069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/just-hotel-milano.it.html

### 12. King Mokinba Hotels
- **id:** `44a33377-142b-4442-bdfe-fd06a0f1ccf6`
- **source:** onboarding
- **slug:** `king-mokinba-hotels-milano`
- **città:** Milano
- **indirizzo:** Corso Magenta, 19, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/king-mokinba-hotels-milano
- **sito:** http://www.hotelkingmilano.com/
- **Google Maps:** https://maps.google.com/?cid=11313527062135079557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/king-mokinba-hotels-milano.it.html

### 13. Klima Hotel Milano Fiere
- **id:** `3916a0b8-6aa3-4c8d-ab9a-bb79db415715`
- **source:** onboarding
- **slug:** `klima-hotel-milano-fiere-milano`
- **città:** Milano
- **indirizzo:** Via Privata Venezia Giulia, 8, 20157 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/klima-hotel-milano-fiere-milano
- **sito:** http://www.klimahotelmilano.com/
- **Google Maps:** https://maps.google.com/?cid=2470084307759125524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/klima-hotel-milano-fiere-milano.it.html

### 14. Loft G Hospitality
- **id:** `67445cfd-81bd-4c1f-926c-de203753dec3`
- **source:** onboarding
- **slug:** `loft-g-hospitality-milano`
- **città:** Milano
- **indirizzo:** Via Morimondo, 26, 20143 Milano MI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/loft-g-hospitality-milano
- **sito:** https://www.loftghospitality.com/
- **Google Maps:** https://maps.google.com/?cid=686491920935988446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/loft-g-hospitality-milano.it.html

### 15. M20 Boutique Hotel
- **id:** `be6f00f1-d3be-422c-8c5b-a62dae2f8973`
- **source:** onboarding
- **slug:** `m20-boutique-hotel-milano`
- **città:** Milano
- **indirizzo:** Via Giuseppe Mazzini, 20, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/m20-boutique-hotel-milano
- **sito:** https://m20milano.com/
- **Google Maps:** https://maps.google.com/?cid=14471819068307753565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/m20-boutique-hotel-milano.it.html

### 16. Milan Royal Suites & Luxury Apartments
- **id:** `367decd9-0321-4a9b-9984-49897dd28274`
- **source:** onboarding
- **slug:** `milan-royal-suites-luxury-apartments-milano`
- **città:** Milano
- **indirizzo:** Via Romagnosi, 4, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/milan-royal-suites-luxury-apartments-milano
- **sito:** https://www.milanroyalsuites.com/
- **Google Maps:** https://maps.google.com/?cid=17475352944683552620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/milan-royal-suites-luxury-apartments-milano.it.html

### 17. milano affittacamere stazione centrale metropolitana
- **id:** `fda28b41-1fae-4e25-851d-d538ab39f35a`
- **source:** onboarding
- **slug:** `milano-affittacamere-stazione-centrale-metropoli-milano`
- **città:** Milano
- **indirizzo:** Viale Monza, 38, 20125 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/milano-affittacamere-stazione-centrale-metropoli-milano
- **sito:** http://www.milanoaffittacamere.it/
- **Google Maps:** https://maps.google.com/?cid=2605321017250800587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/milano-affittacamere-stazione-centrale-metropoli-milano.it.html

### 18. Naitly Milano Dergano
- **id:** `3f9a3ef0-b963-438c-b24a-774b4768a06d`
- **source:** onboarding
- **slug:** `naitly-milano-dergano-milano`
- **città:** Milano
- **indirizzo:** Via Privata Don Bartolomeo Grazioli, 4, 20161 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/naitly-milano-dergano-milano
- **sito:** https://www.staynaitly.com/share/NMDE-gmb-asset-page?utm_source=gmb_listing&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=15230585292708352109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/naitly-milano-dergano-milano.it.html

### 19. Navigli Suites
- **id:** `2629ed5b-86b7-447e-878f-1d7713750fe8`
- **source:** onboarding
- **slug:** `navigli-suites-milano`
- **città:** Milano
- **indirizzo:** Via Mortara, 2, 20144 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/navigli-suites-milano
- **sito:** https://www.naviglisuites.com/
- **Google Maps:** https://maps.google.com/?cid=12250344438351413496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/navigli-suites-milano.it.html

### 20. Ora Hotels City Milano
- **id:** `9ee8ff07-8e5f-44bc-b6d6-a5d1b3698f20`
- **source:** onboarding
- **slug:** `ora-hotels-city-milano-milano`
- **città:** Milano
- **indirizzo:** Via XXV Aprile, 49, 20091 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ora-hotels-city-milano-milano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5321655918439608636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ora-hotels-city-milano-milano.it.html

### 21. Palazzo Parigi Hotel & Grand Spa Milano
- **id:** `940b4f9c-0d9b-4abf-8268-58650c663a7d`
- **source:** onboarding
- **slug:** `palazzo-parigi-hotel-grand-spa-milano-milano`
- **città:** Milano
- **indirizzo:** C.so di Porta Nuova, 1, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-parigi-hotel-grand-spa-milano-milano
- **sito:** http://www.palazzoparigi.com/
- **Google Maps:** https://maps.google.com/?cid=8783720010330406631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-parigi-hotel-grand-spa-milano-milano.it.html

### 22. Palazzo Segreti - Boutique Hotel Milano
- **id:** `076613fd-65a0-436c-8a86-d72a3105b49c`
- **source:** onboarding
- **slug:** `palazzo-segreti-boutique-hotel-milano-milano`
- **città:** Milano
- **indirizzo:** Via S. Tomaso, 8, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-segreti-boutique-hotel-milano-milano
- **sito:** https://palazzosegreti.com/
- **Google Maps:** https://maps.google.com/?cid=16683914335771447813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-segreti-boutique-hotel-milano-milano.it.html

### 23. Palazzo Touring Club Milan, A Radisson Collection Hotel
- **id:** `7cdef328-b5c3-48ad-b5d5-f4c878ff8fc4`
- **source:** onboarding
- **slug:** `palazzo-touring-club-milan-a-radisson-collection-milano`
- **città:** Milano
- **indirizzo:** Corso Italia, 10, 20122 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-touring-club-milan-a-radisson-collection-milano
- **sito:** https://www.radissonhotels.com/en-us/hotels/radisson-collection-milan-palazzo-touring-club?cid=a:se+b:gmb+c:emea+i:local+e:rco+d:cese+h:ITMILTCI
- **Google Maps:** https://maps.google.com/?cid=645158073509021326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-touring-club-milan-a-radisson-collection-milano.it.html

### 24. Park Hyatt Milano
- **id:** `2e2fc58a-8b6d-4b48-8905-54759a407108`
- **source:** onboarding
- **slug:** `park-hyatt-milan`
- **città:** Milano
- **indirizzo:** Via Tommaso Grossi, 1, 20121 Milano (MI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hyatt-milan
- **sito:** https://www.hyatt.com/en-US/hotel/italy/park-hyatt-milan/milph
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Park%20Hyatt%20Milano%2045.466111%209.189722
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hyatt-milan.it.html

### 25. Portrait Milano
- **id:** `8812d788-f62b-414a-92c1-9ba1e3e80174`
- **source:** onboarding
- **slug:** `portrait-milano`
- **città:** Milano
- **indirizzo:** Corso Venezia, 11, 20121 Milano (MI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/portrait-milano
- **sito:** https://www.portraitcollection.com/milano/en/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Portrait%20Milano%2045.467778%209.198333
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/portrait-milano.it.html

### 26. Portrait Milano
- **id:** `df318ec4-4f86-4c3d-acf8-7272d67bb85b`
- **source:** onboarding
- **slug:** `portrait-milano-milano`
- **città:** Milano
- **indirizzo:** Corso Venezia, 11, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/portrait-milano-milano
- **sito:** https://www.lungarnocollection.com/portrait-milano-hotel/
- **Google Maps:** https://maps.google.com/?cid=12404475441289064433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/portrait-milano-milano.it.html

### 27. Poste Regie - Milan Guest House
- **id:** `1ba7f086-33d5-4dd7-84b0-265a579a11ee`
- **source:** onboarding
- **slug:** `poste-regie-milan-guest-house-milano`
- **città:** Milano
- **indirizzo:** Via Giovanni Battista Cassinis, 76, 20139 Milano MI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/poste-regie-milan-guest-house-milano
- **sito:** http://www.posteregie.it/
- **Google Maps:** https://maps.google.com/?cid=7095654246612896196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/poste-regie-milan-guest-house-milano.it.html

### 28. Poste Regie - Milan Guest House
- **id:** `7cfb5fb7-0617-46a0-9489-b4d3dbd7a904`
- **source:** onboarding
- **slug:** `poste-regie-milan-guest-house-bascap`
- **città:** Milano
- **indirizzo:** Via Giovanni Battista Cassinis, 76, 20139 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/poste-regie-milan-guest-house-bascap
- **sito:** https://www.posteregie.it/
- **Google Maps:** https://maps.google.com/?cid=5670518641568167655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/poste-regie-milan-guest-house-bascap.it.html

### 29. Residenze Niguarda
- **id:** `e14fe27d-2da3-4f88-bf3b-4a3568b63aeb`
- **source:** onboarding
- **slug:** `residenze-niguarda-milano`
- **città:** Milano
- **indirizzo:** Via Luigi Ornato, 18, 20162 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenze-niguarda-milano
- **sito:** http://residenzeniguarda.com/?utm_source=gmb&utm_medium=referral
- **Google Maps:** https://maps.google.com/?cid=1643109535400951122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenze-niguarda-milano.it.html

### 30. Room Mate Giulia
- **id:** `89fcd5eb-d388-451e-bbc0-8f696c3ee4a9`
- **source:** onboarding
- **slug:** `room-mate-giulia-milano`
- **città:** Milano
- **indirizzo:** Via Silvio Pellico, 4, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-mate-giulia-milano
- **sito:** https://room-matehotels.com/gb/hotel-giulia-milan/?utm_source=google&utm_medium=organic&utm_campaign=google-my-business-giulia
- **Google Maps:** https://maps.google.com/?cid=13585770515713595396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-mate-giulia-milano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

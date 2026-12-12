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

## Batch 162 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Post
- **id:** `175565c2-88c5-433d-a505-54f2b0a4a472`
- **source:** onboarding
- **slug:** `hotel-post-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Borgo Palazzo, 191, 24125 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-post-bergamo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14253785865347460847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-post-bergamo.it.html

### 2. Hotel Relais San Vigilio
- **id:** `3d1f8130-aab4-49b1-8438-f54f42ed4115`
- **source:** onboarding
- **slug:** `hotel-relais-san-vigilio-bergamo`
- **città:** Bergamo
- **indirizzo:** Via al Castello, 7, 24129 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-relais-san-vigilio-bergamo
- **sito:** http://www.relaissanvigilio.it/
- **Google Maps:** https://maps.google.com/?cid=4663862141545324854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-relais-san-vigilio-bergamo.it.html

### 3. Il Sole
- **id:** `eeeaf2d5-509b-47bf-baae-41b8ac0e8722`
- **source:** onboarding
- **slug:** `il-sole-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Bartolomeo Colleoni, 1, 24129 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sole-bergamo
- **sito:** http://www.ilsolebergamo.com/
- **Google Maps:** https://maps.google.com/?cid=4390638355618968566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sole-bergamo.it.html

### 4. Locanda Gatto Bianco
- **id:** `c8e76a43-cd58-4377-b0cf-fada8eb7e7a5`
- **source:** onboarding
- **slug:** `locanda-gatto-bianco-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Borgo Santa Caterina, 40, 24124 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-gatto-bianco-bergamo
- **sito:** https://locandagattobianco.it/
- **Google Maps:** https://maps.google.com/?cid=16689041057156321781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-gatto-bianco-bergamo.it.html

### 5. Radisson Blu Hotel
- **id:** `1420471d-c911-4e15-9df5-4bbc9b242d17`
- **source:** onboarding
- **slug:** `radisson-blu-hotel-bergamo`
- **città:** Bergamo
- **indirizzo:** Via Carlo Serassi, 26, 24124 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/radisson-blu-hotel-bergamo
- **sito:** https://www.radissonhotels.com/en-us/hotels/radisson-blu-bergamo-choruslife?cid=a:se+b:gmb+c:emea+i:local+e:rdb+d:cese+h:ITBGOAAA
- **Google Maps:** https://maps.google.com/?cid=1234403430143782784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/radisson-blu-hotel-bergamo.it.html

### 6. Stay Bergamo Guesthouse
- **id:** `9d36ee73-62e8-4062-a121-67a3686443ef`
- **source:** onboarding
- **slug:** `stay-bergamo-guesthouse-bergamo`
- **città:** Bergamo
- **indirizzo:** Via S. Giorgio, 17, 24122 Bergamo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stay-bergamo-guesthouse-bergamo
- **sito:** https://www.staybergamo.it/
- **Google Maps:** https://maps.google.com/?cid=17958075570709485041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stay-bergamo-guesthouse-bergamo.it.html

### 7. Agriturismo Corte Matiola
- **id:** `498620f2-7d3b-4806-91a4-f9e53d98851a`
- **source:** onboarding
- **slug:** `agriturismo-corte-matiola-bergantino`
- **città:** Bergantino
- **indirizzo:** Strada Libioli, 15, 46020 Libioli MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-matiola-bergantino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16584753168474127313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-matiola-bergantino.it.html

### 8. Albergo Cavallucci
- **id:** `550bcccd-3511-4af8-907d-08551a4e101f`
- **source:** onboarding
- **slug:** `albergo-cavallucci-bergantino`
- **città:** Bergantino
- **indirizzo:** Via XXIX Luglio 1848, 29, 46028 Sermide MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cavallucci-bergantino
- **sito:** https://irenelovestotravel.eu/albergo-quot-cavallucci-quot-italy
- **Google Maps:** https://maps.google.com/?cid=16897291784216747740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cavallucci-bergantino.it.html

### 9. Albergo Hotel La Gardenia
- **id:** `6d8b0e04-5c63-4848-bc49-39330b3cc233`
- **source:** onboarding
- **slug:** `albergo-hotel-la-gardenia-bergantino`
- **città:** Bergantino
- **indirizzo:** Via Arginino, 4304, 45032 Bergantino RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-la-gardenia-bergantino
- **sito:** http://www.lagardeniabergantino.it/
- **Google Maps:** https://maps.google.com/?cid=18277401821511381093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-la-gardenia-bergantino.it.html

### 10. B&B da Mary
- **id:** `6c373489-c619-4bf7-b503-188062cb21fa`
- **source:** onboarding
- **slug:** `b-b-da-mary-bergantino`
- **città:** Bergantino
- **indirizzo:** Via Santo, 2, 37060 Pampuro VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-mary-bergantino
- **sito:** https://www.bebdamary.it/
- **Google Maps:** https://maps.google.com/?cid=4677535187445556961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-mary-bergantino.it.html

### 11. Hotel Passacor
- **id:** `6a81a955-733c-497c-a52e-6afe6e1eadca`
- **source:** onboarding
- **slug:** `hotel-passacor-bergantino`
- **città:** Bergantino
- **indirizzo:** Str. Prov. Ferrarese, 4, 46021 Carbonara di Po MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-passacor-bergantino
- **sito:** https://www.hotelpassacor.it/
- **Google Maps:** https://maps.google.com/?cid=11212383543059661749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-passacor-bergantino.it.html

### 12. Locanda Bepa
- **id:** `01f9eacc-127b-485c-88cf-825594ed0848`
- **source:** onboarding
- **slug:** `locanda-bepa-bergantino`
- **città:** Bergantino
- **indirizzo:** Via Tartaro, 10, 46035 Loc. Bastion San Michele, MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-bepa-bergantino
- **sito:** http://www.locandabepa.com/
- **Google Maps:** https://maps.google.com/?cid=11289070665431364000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-bepa-bergantino.it.html

### 13. B&B Casa dell'ancora codice CIN: IT009010B4X85AVHXI
- **id:** `6f5d05db-5226-453b-bba8-49acb3f2a1d0`
- **source:** onboarding
- **slug:** `b-b-casa-dell-ancora-codice-cin-it009010b4x85avh-bergeggi`
- **città:** Bergeggi
- **indirizzo:** Via XXV Aprile, 29, 17042 Bergeggi SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-dell-ancora-codice-cin-it009010b4x85avh-bergeggi
- **sito:** https://www.bbcasadellancora.it/
- **Google Maps:** https://maps.google.com/?cid=14930445595525015704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-dell-ancora-codice-cin-it009010b4x85avh-bergeggi.it.html

### 14. Dominio Mare Resort
- **id:** `44c75c6a-f51a-4f82-a0bc-8205cc64c3bd`
- **source:** onboarding
- **slug:** `dominio-mare-resort-bergeggi`
- **città:** Bergeggi
- **indirizzo:** Via XXV Aprile, 64, 17042 Bergeggi SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dominio-mare-resort-bergeggi
- **sito:** http://www.dominiomarebergeggi.it/
- **Google Maps:** https://maps.google.com/?cid=3236512129365459137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dominio-mare-resort-bergeggi.it.html

### 15. Guest house Berzefi
- **id:** `a3e99325-86f7-43b9-8b4a-0e6cfd07a526`
- **source:** onboarding
- **slug:** `guest-house-berzefi-bergeggi`
- **città:** Bergeggi
- **indirizzo:** Via Torre d'Ere, 40/1e, 17042 Bergeggi SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-berzefi-bergeggi
- **sito:** http://www.berzefi.it/
- **Google Maps:** https://maps.google.com/?cid=8831014204916931871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-berzefi-bergeggi.it.html

### 16. Hotel Ristorante Casa Vacanze Claudio
- **id:** `381ac393-2ed5-40e1-8c60-2d9441626127`
- **source:** onboarding
- **slug:** `hotel-ristorante-casa-vacanze-claudio-bergeggi`
- **città:** Bergeggi
- **indirizzo:** Via XXV Aprile, 37, 17028 Bergeggi SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-casa-vacanze-claudio-bergeggi
- **sito:** https://www.hotelclaudiobergeggi.it/
- **Google Maps:** https://maps.google.com/?cid=7863479382788366934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-casa-vacanze-claudio-bergeggi.it.html

### 17. OroVerde
- **id:** `627f663d-02d6-49d7-8bc3-bcb26e5d4a3a`
- **source:** onboarding
- **slug:** `oroverde-bergeggi`
- **città:** Bergeggi
- **indirizzo:** Str. Com. Alla Gola di S. Elena, 11, 17042 Bergeggi SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oroverde-bergeggi
- **sito:** http://www.hoteloroverde.it/
- **Google Maps:** https://maps.google.com/?cid=4298762725058636148&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oroverde-bergeggi.it.html

### 18. Residence Borgo San Sebastiano
- **id:** `3701b252-b3b1-449d-9fef-dd730df3a99a`
- **source:** onboarding
- **slug:** `residence-borgo-san-sebastiano-bergeggi`
- **città:** Bergeggi
- **indirizzo:** Via XXV Aprile, 37, 17042 Bergeggi SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-borgo-san-sebastiano-bergeggi
- **sito:** http://www.residenceborgosansebastiano.it/
- **Google Maps:** https://maps.google.com/?cid=16595241872441254201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-borgo-san-sebastiano-bergeggi.it.html

### 19. Villa Bice
- **id:** `d7973dba-0984-44fb-9b57-a94ad345a9e4`
- **source:** onboarding
- **slug:** `villa-bice-bergeggi`
- **città:** Bergeggi
- **indirizzo:** Via Ademaro de Mari, 7, 17042 Bergeggi SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-bice-bergeggi
- **sito:** http://www.villabice.com/
- **Google Maps:** https://maps.google.com/?cid=4419457399765977538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-bice-bergeggi.it.html

### 20. Ristorante Albergo 'l bunet
- **id:** `bd084077-0867-475e-b339-f3bf3525089b`
- **source:** onboarding
- **slug:** `ristorante-albergo-l-bunet-bergolo`
- **città:** Bergolo
- **indirizzo:** Via Roma, 24, 12074 Bergolo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-l-bunet-bergolo
- **sito:** http://www.lbunet.com/
- **Google Maps:** https://maps.google.com/?cid=7126863209622108248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-l-bunet-bergolo.it.html

### 21. Adina Berlin Mitte
- **id:** `edc05176-28d1-4597-a7f4-76d15d7c1e48`
- **source:** onboarding
- **slug:** `adina-berlin-mitte-berlin`
- **città:** Berlin
- **indirizzo:** Platz vor dem Neuen Tor 6, 10115 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/adina-berlin-mitte-berlin
- **sito:** https://adinahotels.com/de/apartments/berlin-mitte?utm_source=googleplaces&utm_medium=organic&utm_campaign=hotellink&utm_content=adina-berlin-mitte
- **Google Maps:** https://maps.google.com/?cid=536611912599740419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/adina-berlin-mitte-berlin.it.html

### 22. ARCOTEL John F Berlin
- **id:** `e8ae7465-336b-47c8-8901-2f8167c718bd`
- **source:** onboarding
- **slug:** `arcotel-john-f-berlin-berlin`
- **città:** Berlin
- **indirizzo:** Werderscher Markt 11, 10117 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arcotel-john-f-berlin-berlin
- **sito:** https://johnf.arcotel.com/
- **Google Maps:** https://maps.google.com/?cid=8272962007327385693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arcotel-john-f-berlin-berlin.it.html

### 23. ARCOTEL Velvet Berlin
- **id:** `6efbcacf-24ca-42c9-8086-02558e218851`
- **source:** onboarding
- **slug:** `arcotel-velvet-berlin-berlin`
- **città:** Berlin
- **indirizzo:** Oranienburger Str. 52, 10117 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arcotel-velvet-berlin-berlin
- **sito:** https://velvet.arcotel.com/
- **Google Maps:** https://maps.google.com/?cid=12265780168889385595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arcotel-velvet-berlin-berlin.it.html

### 24. art'otel Berlin Mitte, Powered by Radisson Hotels
- **id:** `2e0b797f-4126-4722-bbfd-0391edbdc17d`
- **source:** onboarding
- **slug:** `art-otel-berlin-mitte-powered-by-radisson-hotels-berlin`
- **città:** Berlin
- **indirizzo:** Wallstraße 70-73, 10179 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/art-otel-berlin-mitte-powered-by-radisson-hotels-berlin
- **sito:** https://artotel.com/en/hotels/berlin/berlin-mitte/
- **Google Maps:** https://maps.google.com/?cid=7404927282072592547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/art-otel-berlin-mitte-powered-by-radisson-hotels-berlin.it.html

### 25. Casa Camper Berlin
- **id:** `bcb6c115-3846-43a6-99a9-d6f349601032`
- **source:** onboarding
- **slug:** `casa-camper-berlin-berlin`
- **città:** Berlin
- **indirizzo:** Weinmeisterstraße 1, 10178 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-camper-berlin-berlin
- **sito:** https://www.casacamper.com/en/berlin/hotel.html?utm_source=gmb&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=14311583686871637368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-camper-berlin-berlin.it.html

### 26. Classik Hotel Alexander Plaza, Berlin-Mitte
- **id:** `4795cb0a-8492-4d99-87c4-3fc109861c61`
- **source:** onboarding
- **slug:** `classik-hotel-alexander-plaza-berlin-mitte-berlin`
- **città:** Berlin
- **indirizzo:** Rosenstraße 1, 10178 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/classik-hotel-alexander-plaza-berlin-mitte-berlin
- **sito:** https://classik-hotel-collection.com/hotels/classik-hotel-alexander-plaza-berlin-mitte/
- **Google Maps:** https://maps.google.com/?cid=12524729476025878945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/classik-hotel-alexander-plaza-berlin-mitte-berlin.it.html

### 27. Garner Hotel Berlin - Mitte by IHG
- **id:** `69854044-683d-4daf-993b-341f9a6b55f1`
- **source:** onboarding
- **slug:** `garner-hotel-berlin-mitte-by-ihg-berlin`
- **città:** Berlin
- **indirizzo:** Zimmerstraße 88, 10117 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garner-hotel-berlin-mitte-by-ihg-berlin
- **sito:** https://www.ihg.com/garner-hotels/hotels/gb/en/berlin/bertw/hoteldetail?cm_mmc=GoogleMaps-_-RN-_-DE-_-BERTW
- **Google Maps:** https://maps.google.com/?cid=7511469871738788050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garner-hotel-berlin-mitte-by-ihg-berlin.it.html

### 28. Gat Point Charlie Hotel
- **id:** `40a86b60-cf1f-4043-946c-ccea2aaccb0b`
- **source:** onboarding
- **slug:** `gat-point-charlie-hotel-berlin`
- **città:** Berlin
- **indirizzo:** Mauerstraße 81-82, 10117 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gat-point-charlie-hotel-berlin
- **sito:** https://hotelgatpointcharlie.com/en?utm_source=gmb&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=8711573087547162167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gat-point-charlie-hotel-berlin.it.html

### 29. HONIGMOND - Boutique Hotel & Boardinghouse
- **id:** `02978fff-8178-4bcd-9550-913d9abcc91d`
- **source:** onboarding
- **slug:** `honigmond-boutique-hotel-boardinghouse-berlin`
- **città:** Berlin
- **indirizzo:** Tieckstraße 11, 10115 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/honigmond-boutique-hotel-boardinghouse-berlin
- **sito:** http://www.honigmond.de/
- **Google Maps:** https://maps.google.com/?cid=3398770522368004913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/honigmond-boutique-hotel-boardinghouse-berlin.it.html

### 30. Hotel Neuer Fritz Berlin
- **id:** `ecfbc55e-ee2e-41c7-9a1a-a644a3ecea06`
- **source:** onboarding
- **slug:** `hotel-neuer-fritz-berlin-berlin`
- **città:** Berlin
- **indirizzo:** Friedrichstraße 105, 10117 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-neuer-fritz-berlin-berlin
- **sito:** https://neuerfritz.com/?utm_source=google&utm_medium=GMB
- **Google Maps:** https://maps.google.com/?cid=13743646022883859268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-neuer-fritz-berlin-berlin.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

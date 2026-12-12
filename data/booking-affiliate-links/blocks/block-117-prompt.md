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

## Batch 117 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo La Bicocca
- **id:** `74a17986-36e3-4d7f-a809-68abfd88b618`
- **source:** onboarding
- **slug:** `agriturismo-la-bicocca-badia-polesine`
- **città:** Badia Polesine
- **indirizzo:** Via Giuseppe Garibaldi, 170, 46028 Felonica MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-bicocca-badia-polesine
- **sito:** https://www.agriturismolabicocca.net/
- **Google Maps:** https://maps.google.com/?cid=7569047460689002221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-bicocca-badia-polesine.it.html

### 2. Agriturismo Le Clementine
- **id:** `a24dd613-012e-4f7e-b31b-589d8427e904`
- **source:** onboarding
- **slug:** `agriturismo-le-clementine-badia-polesine`
- **città:** Badia Polesine
- **indirizzo:** Via Colombano, 1239/B, 45021 Badia Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-clementine-badia-polesine
- **sito:** http://www.leclementine.it/
- **Google Maps:** https://maps.google.com/?cid=16659596864984266670&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-clementine-badia-polesine.it.html

### 3. Amy&Julie Bed&Breakfast
- **id:** `86f362e8-feb4-4425-9315-1f6fe547d857`
- **source:** onboarding
- **slug:** `amy-julie-bed-breakfast-badia-polesine`
- **città:** Badia Polesine
- **indirizzo:** Via Cà Giovanelli, 13, 45021 Crocetta RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amy-julie-bed-breakfast-badia-polesine
- **sito:** https://staynow.eu/bb-amy-julie-badia-polesine/
- **Google Maps:** https://maps.google.com/?cid=15929459273515076791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amy-julie-bed-breakfast-badia-polesine.it.html

### 4. B&B Il Glicine
- **id:** `e24c9750-1ce2-4d10-8e8b-9f2ba3243a2d`
- **source:** onboarding
- **slug:** `b-b-il-glicine-angiari`
- **città:** Badia Polesine
- **indirizzo:** Riviera Luigi Balzan, 604, 45021 Badia Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-glicine-angiari
- **sito:** http://www.glicinebadia.it/
- **Google Maps:** https://maps.google.com/?cid=11011815039623179382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-glicine-angiari.it.html

### 5. B&B Lilla All'Adige
- **id:** `b4dc8e37-6805-4e8f-bc1e-ecfd3132347b`
- **source:** onboarding
- **slug:** `b-b-lilla-all-adige-badia-polesine`
- **città:** Badia Polesine
- **indirizzo:** Via S. Luigi Gonzaga, 10, 37045 Ocara VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lilla-all-adige-badia-polesine
- **sito:** http://www.bblillalladige.it/
- **Google Maps:** https://maps.google.com/?cid=13648571559069922176&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lilla-all-adige-badia-polesine.it.html

### 6. B&B Sweet Home
- **id:** `ba62e38a-3402-4689-a8de-c5f94b71ff59`
- **source:** onboarding
- **slug:** `b-b-sweet-home-badia-polesine`
- **città:** Badia Polesine
- **indirizzo:** Via G. Ghirardini, 100, 45021 Badia Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sweet-home-badia-polesine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5485418046218905587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sweet-home-badia-polesine.it.html

### 7. beb manfredini
- **id:** `290e4dbc-3cf4-4a5a-89d0-346b4b804760`
- **source:** onboarding
- **slug:** `beb-manfredini-badia-polesine`
- **città:** Badia Polesine
- **indirizzo:** Riviera Giovanni Miani, 45021 Badia Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-manfredini-badia-polesine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9722856069207674982&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-manfredini-badia-polesine.it.html

### 8. La Bussola Badia Polesine - Camere & Appartamenti
- **id:** `ffa4d178-d48e-4cd8-92df-adc61b362f21`
- **source:** onboarding
- **slug:** `la-bussola-badia-polesine-camere-appartamenti-badia-polesine`
- **città:** Badia Polesine
- **indirizzo:** Via Leonardo Da Vinci, 185, 45021 Badia Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bussola-badia-polesine-camere-appartamenti-badia-polesine
- **sito:** http://www.labussola-badia.com/
- **Google Maps:** https://maps.google.com/?cid=9453248433962989674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bussola-badia-polesine-camere-appartamenti-badia-polesine.it.html

### 9. Relax a Badia Polesine
- **id:** `9508bf48-f1d5-4868-8c69-6fb574987482`
- **source:** onboarding
- **slug:** `relax-a-badia-polesine-badia-polesine`
- **città:** Badia Polesine
- **indirizzo:** V. Fratelli Rosselli, 72, 45021 Badia Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relax-a-badia-polesine-badia-polesine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6189032024416421331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relax-a-badia-polesine-badia-polesine.it.html

### 10. Agriturismo Il Casalone
- **id:** `0b5bf57c-4787-4b8e-a57d-275070101b44`
- **source:** onboarding
- **slug:** `agriturismo-il-casalone-badia-tedalda`
- **città:** Badia Tedalda
- **indirizzo:** Località San Patrignano, 53, 52032 Badia Tedalda AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-casalone-badia-tedalda
- **sito:** http://www.selviturismo.it/
- **Google Maps:** https://maps.google.com/?cid=9299975390136344159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-casalone-badia-tedalda.it.html

### 11. Agriturismo Il Falco
- **id:** `37744e7a-60d8-4c0f-936b-d6c372d94002`
- **source:** onboarding
- **slug:** `agriturismo-il-falco-badia-tedalda`
- **città:** Badia Tedalda
- **indirizzo:** Località Trappola, 7, 47028 Alfero FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-falco-badia-tedalda
- **sito:** http://www.agriturismoilfalco.it/
- **Google Maps:** https://maps.google.com/?cid=12746496767140528057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-falco-badia-tedalda.it.html

### 12. Agriturismo Pian di Botta
- **id:** `d88d782b-d714-42e8-a172-3517f635c2fc`
- **source:** onboarding
- **slug:** `agriturismo-pian-di-botta-badia-tedalda`
- **città:** Badia Tedalda
- **indirizzo:** Strada Comunale Pian di Botta, 13, 52032 Badia Tedalda AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pian-di-botta-badia-tedalda
- **sito:** http://www.agriturismo-piandibotta.com/
- **Google Maps:** https://maps.google.com/?cid=3219144566143204374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pian-di-botta-badia-tedalda.it.html

### 13. Albergo Bellavista - Monte Fumaiolo
- **id:** `dacb9a7e-0fa7-4c71-8501-8e03c73255db`
- **source:** onboarding
- **slug:** `albergo-bellavista-monte-fumaiolo-badia-tedalda`
- **città:** Badia Tedalda
- **indirizzo:** Via Campo Madonna, 3, 47020 Balze FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bellavista-monte-fumaiolo-badia-tedalda
- **sito:** http://www.albergobellavistabalze.com/
- **Google Maps:** https://maps.google.com/?cid=17575014926219781676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bellavista-monte-fumaiolo-badia-tedalda.it.html

### 14. B&B fam. ACCIAI
- **id:** `a290e22d-e1f0-4c96-ae59-e6adac8dca0d`
- **source:** onboarding
- **slug:** `b-b-fam-acciai-badia-tedalda`
- **città:** Badia Tedalda
- **indirizzo:** forlì, cesena, di, Via Campo Madonna, 5, 47028 Balze FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fam-acciai-badia-tedalda
- **sito:** http://www.montefumaiolo.it/
- **Google Maps:** https://maps.google.com/?cid=1594723660063662435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fam-acciai-badia-tedalda.it.html

### 15. B&B Il Gelso
- **id:** `6a2a3b72-5d36-4680-b4aa-61810ea5cf9b`
- **source:** onboarding
- **slug:** `b-b-il-gelso-badia-tedalda`
- **città:** Badia Tedalda
- **indirizzo:** Via Serra di Sotto, 57, 47864 Maciano, Pennabilli RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-gelso-badia-tedalda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8781379526127303700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-gelso-badia-tedalda.it.html

### 16. Casa Prato alla Fonte
- **id:** `58dca15d-257e-4a50-8e14-7120e855c72d`
- **source:** onboarding
- **slug:** `casa-prato-alla-fonte-badia-tedalda`
- **città:** Badia Tedalda
- **indirizzo:** 52032 Badia Tedalda AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-prato-alla-fonte-badia-tedalda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15260576771764352601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-prato-alla-fonte-badia-tedalda.it.html

### 17. Monastero di Sant'Alberico Relais
- **id:** `582aa6a3-3508-40d0-bb84-736951d553dd`
- **source:** onboarding
- **slug:** `monastero-di-sant-alberico-relais-badia-tedalda`
- **città:** Badia Tedalda
- **indirizzo:** Località Sant'Alberico, 47028 Balze FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monastero-di-sant-alberico-relais-badia-tedalda
- **sito:** https://www.monasterosantalberico.com/?utm_source=googlemaps&utm_medium=mybusiness&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=1265211689938049763&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monastero-di-sant-alberico-relais-badia-tedalda.it.html

### 18. Oasi Cocchiola S.r.l.
- **id:** `c72770d1-73b5-4315-b2c3-f1731d649fc4`
- **source:** onboarding
- **slug:** `oasi-cocchiola-s-r-l-badia-tedalda`
- **città:** Badia Tedalda
- **indirizzo:** Strada vecchia di Cocchiola, Loca.ità Cocchiola, 52032 Badia Tedalda AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-cocchiola-s-r-l-badia-tedalda
- **sito:** http://www.oasicocchiola.it/
- **Google Maps:** https://maps.google.com/?cid=8848054567515428019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-cocchiola-s-r-l-badia-tedalda.it.html

### 19. Ristorante Albergo Lago Verde
- **id:** `350b336c-fff4-4770-8ee6-5c6a927827b3`
- **source:** onboarding
- **slug:** `ristorante-albergo-lago-verde-badia-tedalda`
- **città:** Badia Tedalda
- **indirizzo:** Via Strada per Soanne, 1, 47864 Soanne RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-lago-verde-badia-tedalda
- **sito:** http://www.albergolagoverde.it/
- **Google Maps:** https://maps.google.com/?cid=5090340046157174812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-lago-verde-badia-tedalda.it.html

### 20. Albergo Dolomia
- **id:** `05fe28ad-f1ca-4dab-b692-9e27970a832e`
- **source:** onboarding
- **slug:** `albergo-dolomia-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. Pedraces, 25, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dolomia-badia-abtei
- **sito:** https://www.albergodolomia.it/index_it.html
- **Google Maps:** https://maps.google.com/?cid=7618452144023470810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dolomia-badia-abtei.it.html

### 21. Garnì Ciadinat
- **id:** `f586bb8e-b799-47d3-ab74-96a68a2f4846`
- **source:** onboarding
- **slug:** `garni-ciadinat-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. Pantansarè, 19, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-ciadinat-badia-abtei
- **sito:** http://www.garniciadinat.it/
- **Google Maps:** https://maps.google.com/?cid=4138969946709930005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-ciadinat-badia-abtei.it.html

### 22. Garni Ciasa Urban
- **id:** `372da010-5221-4d2d-b55a-71c82d1d9654`
- **source:** onboarding
- **slug:** `garni-ciasa-urban-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. Pantansarè, 35, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-ciasa-urban-badia-abtei
- **sito:** http://www.ciasaurban.it/
- **Google Maps:** https://maps.google.com/?cid=3943239857001590761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-ciasa-urban-badia-abtei.it.html

### 23. Hotel Gardenazza
- **id:** `3c0ce489-a117-4242-b1a5-1815f8705ce6`
- **source:** onboarding
- **slug:** `hotel-gardenazza-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. Damez, 55, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gardenazza-badia-abtei
- **sito:** https://hotelgardenazza.it/
- **Google Maps:** https://maps.google.com/?cid=4968302565501159201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gardenazza-badia-abtei.it.html

### 24. Hotel Gran Ander
- **id:** `a055f022-fa2d-46ef-9b18-4a91b6a5eb18`
- **source:** onboarding
- **slug:** `hotel-gran-ander-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. Runcac, 29, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gran-ander-badia-abtei
- **sito:** http://www.granander.it/
- **Google Maps:** https://maps.google.com/?cid=1643378760808345235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gran-ander-badia-abtei.it.html

### 25. Hotel La Müda
- **id:** `16d5f8ab-fb5b-4846-aefd-ec5a4dd07fb2`
- **source:** onboarding
- **slug:** `hotel-la-muda-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Strada la Müda, 13, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-muda-badia-abtei
- **sito:** https://www.lamuda.it/
- **Google Maps:** https://maps.google.com/?cid=5264061359006455912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-muda-badia-abtei.it.html

### 26. Hotel Melodia del Bosco
- **id:** `8231b857-b7d4-4634-bb58-fc51aa55b236`
- **source:** onboarding
- **slug:** `hotel-melodia-del-bosco-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. Runcac, 8, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-melodia-del-bosco-badia-abtei
- **sito:** http://www.melodiadelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=10625444674547224420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-melodia-del-bosco-badia-abtei.it.html

### 27. Hotel Miramonti
- **id:** `b17c6c3b-7b2c-4620-9de5-934bf0071e22`
- **source:** onboarding
- **slug:** `hotel-miramonti-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. Damez, 42, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-badia-abtei
- **sito:** https://miramontihotel.it/
- **Google Maps:** https://maps.google.com/?cid=5010201699368120847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-badia-abtei.it.html

### 28. Hotel San Leonardo
- **id:** `6828e7c9-c41a-4909-9277-7609c67e930a`
- **source:** onboarding
- **slug:** `hotel-san-leonardo-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. S. Linert, 23, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-leonardo-badia-abtei
- **sito:** http://www.albergo-sanleonardo.it/
- **Google Maps:** https://maps.google.com/?cid=9268477071284508757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-leonardo-badia-abtei.it.html

### 29. Hotel Serena Badia
- **id:** `5b4d3c59-857a-41a0-87a5-fc1db2c4c26f`
- **source:** onboarding
- **slug:** `hotel-serena-badia-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. Pedraces, 32, 39036 Pedraces BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-serena-badia-badia-abtei
- **sito:** http://www.hotel-serena.com/
- **Google Maps:** https://maps.google.com/?cid=5168430052885316015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-serena-badia-badia-abtei.it.html

### 30. Naturhotel Miraval
- **id:** `787632bf-e2a7-4aab-9d5b-c82480984908`
- **source:** onboarding
- **slug:** `naturhotel-miraval-badia-abtei`
- **città:** Badia/Abtei
- **indirizzo:** Str. Sompunt, 19, 39036 Badia BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/naturhotel-miraval-badia-abtei
- **sito:** http://www.naturhotelmiraval.com/
- **Google Maps:** https://maps.google.com/?cid=15774381131132258690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/naturhotel-miraval-badia-abtei.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

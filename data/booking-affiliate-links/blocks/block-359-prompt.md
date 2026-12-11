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

## Batch 359 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Antica Locanda
- **id:** `29e7955f-f1c8-42fa-b9a3-708758847ab9`
- **source:** onboarding
- **slug:** `antica-locanda-clusone`
- **città:** Clusone
- **indirizzo:** Piazza Uccelli, 3, 24023 Clusone BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-locanda-clusone
- **sito:** http://www.albergoanticalocanda.it/
- **Google Maps:** https://maps.google.com/?cid=14212916538014548025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-locanda-clusone.it.html

### 2. B&B Angela Casa Vacanze Piccolo Appartamento
- **id:** `80228d32-0396-497d-875d-b8802ec60927`
- **source:** onboarding
- **slug:** `b-b-angela-casa-vacanze-piccolo-appartamento-clusone`
- **città:** Clusone
- **indirizzo:** Via Giuseppe Mazzini, 90, 24023 Clusone BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-angela-casa-vacanze-piccolo-appartamento-clusone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7168049204487085285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-angela-casa-vacanze-piccolo-appartamento-clusone.it.html

### 3. Collina Luxury Relais
- **id:** `67625302-aa7c-4592-b9f7-e29aa7229562`
- **source:** onboarding
- **slug:** `collina-luxury-relais-clusone`
- **città:** Clusone
- **indirizzo:** Via Collina Verde, 2, 24023 Clusone BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/collina-luxury-relais-clusone
- **sito:** https://www.collinarelais.com/?utm_source=google&utm_medium=wix_google_business_profile&utm_campaign=14201037629934805096
- **Google Maps:** https://maps.google.com/?cid=13461344783924849362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/collina-luxury-relais-clusone.it.html

### 4. Hotel Italia - Coassolo
- **id:** `8e5cdca7-b122-4efe-b036-0eaf7b9854c2`
- **source:** onboarding
- **slug:** `hotel-italia-coassolo-coassolo-torinese`
- **città:** Coassolo Torinese
- **indirizzo:** Via Capoluogo, 188, 10070 Coassolo Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-coassolo-coassolo-torinese
- **sito:** http://www.hotelitaliasaber.it/
- **Google Maps:** https://maps.google.com/?cid=2273870767033086811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-coassolo-coassolo-torinese.it.html

### 5. B&B La Marmotta
- **id:** `aff03513-41ed-4f8b-b990-0c60aea4ed33`
- **source:** onboarding
- **slug:** `b-b-la-marmotta-coazze`
- **città:** Coazze
- **indirizzo:** borgata, Via Ruffinera, 28, 10050 Coazze TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-marmotta-coazze
- **sito:** https://lamarmottacoazze-it7.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=10567494374463199321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-marmotta-coazze.it.html

### 6. B&B La Petite Maison Coazze
- **id:** `f0be10c4-fb98-40f4-8921-077c27b093e5`
- **source:** onboarding
- **slug:** `b-b-la-petite-maison-coazze-coazze`
- **città:** Coazze
- **indirizzo:** Via Matteotti, 130, 10050 Coazze TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-petite-maison-coazze-coazze
- **sito:** https://lapetitemaisoncoazze.beddy.io/
- **Google Maps:** https://maps.google.com/?cid=1086812984993406844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-petite-maison-coazze-coazze.it.html

### 7. Bed and breakfast al riccio
- **id:** `200bd2f5-da80-4dd1-b07e-e8f749d2e363`
- **source:** onboarding
- **slug:** `bed-and-breakfast-al-riccio-cocconato`
- **città:** Cocconato
- **indirizzo:** Str. Roletto - Rocca, 4, 14023 Cocconato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-al-riccio-cocconato
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4906474905902348678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-al-riccio-cocconato.it.html

### 8. Cannon d'Oro
- **id:** `9ae28c96-be52-4dec-87da-a7c62d37024d`
- **source:** onboarding
- **slug:** `cannon-d-oro-cocconato`
- **città:** Cocconato
- **indirizzo:** Piazza Camillo Benso Conte di Cavour, 21, 14023 Cocconato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cannon-d-oro-cocconato
- **sito:** http://cannondoro.it/
- **Google Maps:** https://maps.google.com/?cid=16999121749423229914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cannon-d-oro-cocconato.it.html

### 9. Cascina Rosengana
- **id:** `9df033d9-07c8-4bc8-94ef-0db558d45b82`
- **source:** onboarding
- **slug:** `cascina-rosengana-cocconato`
- **città:** Cocconato
- **indirizzo:** Via E. Liprandi, 50, 14023 Cocconato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-rosengana-cocconato
- **sito:** https://linktr.ee/cascinarosengana
- **Google Maps:** https://maps.google.com/?cid=17372121250722789081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-rosengana-cocconato.it.html

### 10. Locanda Martelletti
- **id:** `ac22192e-6d1a-45f8-9493-c4a9e97a4470`
- **source:** onboarding
- **slug:** `locanda-martelletti-cocconato`
- **città:** Cocconato
- **indirizzo:** Piazza Statuto, 10, 14023 Cocconato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-martelletti-cocconato
- **sito:** http://www.locandamartelletti.it/
- **Google Maps:** https://maps.google.com/?cid=14349790238084713416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-martelletti-cocconato.it.html

### 11. Sotto la Luna Bruna B&B
- **id:** `548346a7-32dc-49f1-8fe6-856d3752e437`
- **source:** onboarding
- **slug:** `sotto-la-luna-bruna-b-b-brozolo`
- **città:** Cocconato
- **indirizzo:** Fraz. Cocconito, Str. Cocconito, 18, 14023 Cocconato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sotto-la-luna-bruna-b-b-brozolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17707316394605395296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sotto-la-luna-bruna-b-b-brozolo.it.html

### 12. Bioagriturismo SOFIA
- **id:** `f7c64d01-30f7-4def-8ecd-c47c27f296de`
- **source:** onboarding
- **slug:** `bioagriturismo-sofia-cocullo`
- **città:** Cocullo
- **indirizzo:** Via Forno Vecchio, 9, 67030 Cocullo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bioagriturismo-sofia-cocullo
- **sito:** https://www.facebook.com/bioagriturismosofia/
- **Google Maps:** https://maps.google.com/?cid=6464025719377825378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bioagriturismo-sofia-cocullo.it.html

### 13. Balabuska Rooms & Garden
- **id:** `424fb32b-b6bc-4564-9230-738b553db858`
- **source:** onboarding
- **slug:** `balabuska-rooms-garden-codevigo`
- **città:** Codevigo
- **indirizzo:** Str. Romea, 8/b, 35020 Codevigo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/balabuska-rooms-garden-codevigo
- **sito:** http://www.balabuskarooms.it/
- **Google Maps:** https://maps.google.com/?cid=2514673074638702853&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/balabuska-rooms-garden-codevigo.it.html

### 14. Hotel Ristorante da Toni
- **id:** `fefded33-cecd-4376-b83e-cedd30d90832`
- **source:** onboarding
- **slug:** `hotel-ristorante-da-toni-codevigo`
- **città:** Codevigo
- **indirizzo:** Str. Romea, 12, 35020 Codevigo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-da-toni-codevigo
- **sito:** https://hotelristorantedatoni.webnode.it/contatto/
- **Google Maps:** https://maps.google.com/?cid=1626523216538854558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-da-toni-codevigo.it.html

### 15. B&B Felix House
- **id:** `ca946aea-3db7-4891-9e33-3baf6a9991f1`
- **source:** onboarding
- **slug:** `b-b-felix-house-codevilla`
- **città:** Codevilla
- **indirizzo:** Via L. Negrotto, 40, 27050 Codevilla PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-felix-house-codevilla
- **sito:** https://francescarecommends.eu/felix-house-italy
- **Google Maps:** https://maps.google.com/?cid=13721334511832556004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-felix-house-codevilla.it.html

### 16. B&B la Mafalda in Oltrepo
- **id:** `f60c510e-30a8-4cdf-82fc-d3a7399f3a15`
- **source:** onboarding
- **slug:** `b-b-la-mafalda-in-oltrepo-codevilla`
- **città:** Codevilla
- **indirizzo:** Frazione Piana, 5, 27050 Codevilla PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-mafalda-in-oltrepo-codevilla
- **sito:** https://www.lamafaldainoltrepo.it/
- **Google Maps:** https://maps.google.com/?cid=16619856490863943744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-mafalda-in-oltrepo-codevilla.it.html

### 17. Albergo L'Oasi Cannevié
- **id:** `737847d6-0d98-4948-902f-b951a64b7bc7`
- **source:** onboarding
- **slug:** `albergo-l-oasi-cannevie-ariano-nel-polesine`
- **città:** Codigoro
- **indirizzo:** Via per Volano, 45, 44021 Codigoro FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-l-oasi-cannevie-ariano-nel-polesine
- **sito:** http://www.oasicannevie.com/
- **Google Maps:** https://maps.google.com/?cid=7996724031304880852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-l-oasi-cannevie-ariano-nel-polesine.it.html

### 18. Corte Stella - R.T.A.
- **id:** `2f7151fc-e5e4-4845-a3d2-582c284003f0`
- **source:** onboarding
- **slug:** `corte-stella-r-t-a-codogno`
- **città:** Codogno
- **indirizzo:** Via Antonio Zoncada, 56, 26845 Codogno LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-stella-r-t-a-codogno
- **sito:** http://www.cortestella.com/
- **Google Maps:** https://maps.google.com/?cid=11488414741776434207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-stella-r-t-a-codogno.it.html

### 19. Ai Gelsi Hotel
- **id:** `9e573abe-daa5-406d-9ff0-042552776d32`
- **source:** onboarding
- **slug:** `ai-gelsi-hotel-codroipo`
- **città:** Codroipo
- **indirizzo:** Via Circonvallazione Ovest, 12, 33033 Codroipo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-gelsi-hotel-codroipo
- **sito:** http://www.gelsi.com/
- **Google Maps:** https://maps.google.com/?cid=13694611415998714676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-gelsi-hotel-codroipo.it.html

### 20. Comfort Zone Codroipo
- **id:** `7215eae9-e2d7-42b0-b20d-acc0268ac3c1`
- **source:** onboarding
- **slug:** `comfort-zone-codroipo-codroipo`
- **città:** Codroipo
- **indirizzo:** Via Foro Boario, 1, 33033 Codroipo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/comfort-zone-codroipo-codroipo
- **sito:** http://comfortzone-codroipo.it/
- **Google Maps:** https://maps.google.com/?cid=15656760042346511125&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/comfort-zone-codroipo-codroipo.it.html

### 21. Hotel Belvedere
- **id:** `681d5ded-4ca1-4282-8ce1-71d7bcff10cb`
- **source:** onboarding
- **slug:** `hotel-belvedere-codroipo`
- **città:** Codroipo
- **indirizzo:** Viale Venezia, 66, 33033 Codroipo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-codroipo
- **sito:** http://www.belvedereud.it/
- **Google Maps:** https://maps.google.com/?cid=13937861479380033249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-codroipo.it.html

### 22. Resort Villa Manin
- **id:** `8975f19d-1162-4821-8916-8a551f29a3d3`
- **source:** onboarding
- **slug:** `resort-villa-manin-codroipo`
- **città:** Codroipo
- **indirizzo:** Via dei Dogi, 7, 33033 Codroipo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-villa-manin-codroipo
- **sito:** http://www.villamaninresort.it/
- **Google Maps:** https://maps.google.com/?cid=12131096422557504372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-villa-manin-codroipo.it.html

### 23. Agriturismo La ferme du Grand Paradis
- **id:** `34073987-bf82-4d76-9f8d-a9dca8bde209`
- **source:** onboarding
- **slug:** `agriturismo-la-ferme-du-grand-paradis-ala-di-stura`
- **città:** Cogne
- **indirizzo:** Frazione Valnontey, 32, 11012 Cogne AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-ferme-du-grand-paradis-ala-di-stura
- **sito:** http://www.lafermedugrandparadis.it/
- **Google Maps:** https://maps.google.com/?cid=9632315781167550244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-ferme-du-grand-paradis-ala-di-stura.it.html

### 24. Agriturismo Plan de la Tour
- **id:** `7022a91d-3f0c-4518-acc3-3983047d2516`
- **source:** onboarding
- **slug:** `agriturismo-plan-de-la-tour-ala-di-stura`
- **città:** Cogne
- **indirizzo:** Frazione Epinel, 198, 11012 Cogne AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-plan-de-la-tour-ala-di-stura
- **sito:** http://www.agriturismoplandelatour.com/
- **Google Maps:** https://maps.google.com/?cid=15096829028418393337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-plan-de-la-tour-ala-di-stura.it.html

### 25. Albergo Eco del Mare
- **id:** `d9118751-e3e3-4550-abad-900304cbfda0`
- **source:** onboarding
- **slug:** `albergo-eco-del-mare-cogoleto`
- **città:** Cogoleto
- **indirizzo:** Via Madonnina Inferiore, 5, 16016 Cogoleto GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-eco-del-mare-cogoleto
- **sito:** http://www.hotelecodelmare.info/
- **Google Maps:** https://maps.google.com/?cid=13368893079783376270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-eco-del-mare-cogoleto.it.html

### 26. Hotel Ristorante La Pineta
- **id:** `81901928-24b0-4707-967b-8663be8fc80d`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-pineta-cogoleto`
- **città:** Cogoleto
- **indirizzo:** Via al Deserto, 2, 16016 Cogoleto GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-pineta-cogoleto
- **sito:** http://www.hotellapineta.it/
- **Google Maps:** https://maps.google.com/?cid=5245033008341288789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-pineta-cogoleto.it.html

### 27. La Casa di Alice
- **id:** `bed1b9b1-288b-4752-81a3-0a0636384488`
- **source:** onboarding
- **slug:** `la-casa-di-alice-cogollo-del-cengio`
- **città:** Cogollo del Cengio
- **indirizzo:** Via Giovanni Pascoli, 6, 36010 Cogollo del Cengio VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-alice-cogollo-del-cengio
- **sito:** http://www.alicehouse.it/
- **Google Maps:** https://maps.google.com/?cid=6191110733188349843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-alice-cogollo-del-cengio.it.html

### 28. Ca' da Tollo B&B
- **id:** `b38735a7-93d1-4215-b057-3b4c2d8fc103`
- **source:** onboarding
- **slug:** `ca-da-tollo-b-b-cogorno`
- **città:** Cogorno
- **indirizzo:** Via degli Ulivi, 49, 16030 Cogorno GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-da-tollo-b-b-cogorno
- **sito:** http://www.cadatollo.it/
- **Google Maps:** https://maps.google.com/?cid=4172799670151922363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-da-tollo-b-b-cogorno.it.html

### 29. B&B Al Cantico
- **id:** `ae34e6cf-19fd-4778-bf2c-1446ea5f1810`
- **source:** onboarding
- **slug:** `b-b-al-cantico-colceresa`
- **città:** Colceresa
- **indirizzo:** Via Costa, 4 - loc, 36064 Colceresa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-cantico-colceresa
- **sito:** https://www.alcantico.it/it/
- **Google Maps:** https://maps.google.com/?cid=6699614846324598921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-cantico-colceresa.it.html

### 30. Villa San Biagio
- **id:** `069052e2-a56d-4e3d-8ec0-380840dd6f97`
- **source:** onboarding
- **slug:** `villa-san-biagio-colceresa`
- **città:** Colceresa
- **indirizzo:** Via S. Biagio, 29, 36064 Colceresa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-san-biagio-colceresa
- **sito:** http://www.villasanbiagio.it/
- **Google Maps:** https://maps.google.com/?cid=11201261898223240959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-san-biagio-colceresa.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

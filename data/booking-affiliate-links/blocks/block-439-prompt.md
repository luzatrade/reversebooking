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

## Batch 439 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Grandpa Mau
- **id:** `d3c2a022-afa2-4616-aec1-653403d15b76`
- **source:** onboarding
- **slug:** `grandpa-mau-lucca`
- **città:** Lucca
- **indirizzo:** Viale Castruccio Castracani, 1184, 55100 Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grandpa-mau-lucca
- **sito:** https://grandpa-mau.bb-floridiataormina.com/
- **Google Maps:** https://maps.google.com/?cid=15192255386753129137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grandpa-mau-lucca.it.html

### 2. Guest house Nonna Adriana
- **id:** `f26d55f6-dc4c-402c-97c7-9ca397eab2bd`
- **source:** onboarding
- **slug:** `guest-house-nonna-adriana-lucca`
- **città:** Lucca
- **indirizzo:** Via Borgo Giannotti, 19, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-nonna-adriana-lucca
- **sito:** http://www.nonna-adriana.com/
- **Google Maps:** https://maps.google.com/?cid=13391085208631335287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-nonna-adriana-lucca.it.html

### 3. Hotel Bernardino
- **id:** `6fb6f2e8-2bab-4e88-9c4c-d4e301842d6f`
- **source:** onboarding
- **slug:** `hotel-bernardino-lucca`
- **città:** Lucca
- **indirizzo:** Via di Tiglio, 109, 55100 Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bernardino-lucca
- **sito:** https://www.hotelbernardino.net/
- **Google Maps:** https://maps.google.com/?cid=11357548551499329554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bernardino-lucca.it.html

### 4. Hotel Carignano
- **id:** `155b2369-19d2-4cea-9f12-95ce814ca56d`
- **source:** onboarding
- **slug:** `hotel-carignano-carignano-2`
- **città:** Lucca
- **indirizzo:** Via di Sant'Alessio, 3680, 55100 Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-carignano-carignano-2
- **sito:** http://www.carignanohotel.it/
- **Google Maps:** https://maps.google.com/?cid=15626020044372706794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-carignano-carignano-2.it.html

### 5. Hotel da Carlos
- **id:** `c13849c1-faa6-4ab3-9338-bdee9b376d04`
- **source:** onboarding
- **slug:** `hotel-da-carlos-calci`
- **città:** Lucca
- **indirizzo:** Via Nuova per Pisa, 5901, 55100 Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-da-carlos-calci
- **sito:** http://www.hoteldacarlos.it/
- **Google Maps:** https://maps.google.com/?cid=17453799314748172261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-da-carlos-calci.it.html

### 6. Hotel Melecchi Sas Di Clocchiatti Marino E C.
- **id:** `372a45fb-67a1-43bf-b262-f014725f8326`
- **source:** onboarding
- **slug:** `hotel-melecchi-sas-di-clocchiatti-marino-e-c-lucca`
- **città:** Lucca
- **indirizzo:** Via Romana, 37, 55100 Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-melecchi-sas-di-clocchiatti-marino-e-c-lucca
- **sito:** http://www.hotelmelecchi.it/
- **Google Maps:** https://maps.google.com/?cid=15080941707492201354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-melecchi-sas-di-clocchiatti-marino-e-c-lucca.it.html

### 7. Hotel Stipino
- **id:** `62991434-dbd5-4552-8eb9-ce839c000f5b`
- **source:** onboarding
- **slug:** `hotel-stipino-lucca`
- **città:** Lucca
- **indirizzo:** Via Romana, 95, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stipino-lucca
- **sito:** http://www.hotelstipino.com/
- **Google Maps:** https://maps.google.com/?cid=3141345921854363393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stipino-lucca.it.html

### 8. Hotel Villa Volpi
- **id:** `7ec162f0-41f9-4d56-b5ff-be2b9500a55f`
- **source:** onboarding
- **slug:** `hotel-villa-volpi-lucca`
- **città:** Lucca
- **indirizzo:** V. di Mastiano e Gugliano, 3597, 55100 Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-volpi-lucca
- **sito:** http://www.hotelvillavolpi.com/
- **Google Maps:** https://maps.google.com/?cid=16313027305589244885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-volpi-lucca.it.html

### 9. Il Ponte Affittacamere
- **id:** `b1dbae5d-d6d7-4b6e-9d45-e745de9b0e7d`
- **source:** onboarding
- **slug:** `il-ponte-affittacamere-lucca`
- **città:** Lucca
- **indirizzo:** via sarzanese trav. III n 11 Ponte San Pietro, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-ponte-affittacamere-lucca
- **sito:** http://www.affittacamereilponte.com/
- **Google Maps:** https://maps.google.com/?cid=11535123086041522497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-ponte-affittacamere-lucca.it.html

### 10. Le Camere di Caterina
- **id:** `79df37fb-482b-41a3-9959-03cf4c00188b`
- **source:** onboarding
- **slug:** `le-camere-di-caterina-lucca`
- **città:** Lucca
- **indirizzo:** V. Galli Tassi, 85, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-di-caterina-lucca
- **sito:** http://www.lecameredicaterina.it/
- **Google Maps:** https://maps.google.com/?cid=9349673237638480600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-di-caterina-lucca.it.html

### 11. Morianese Residence
- **id:** `6e236e2f-61c6-4894-a61a-aead8484dffe`
- **source:** onboarding
- **slug:** `morianese-residence-lucca`
- **città:** Lucca
- **indirizzo:** Via di Moriano, 5975, 55100 Lucca LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/morianese-residence-lucca
- **sito:** https://residenza-morianese.wixsite.com/morianeseresidence
- **Google Maps:** https://maps.google.com/?cid=6571077797057205439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/morianese-residence-lucca.it.html

### 12. VERDERAME Rooms & Suite in Lucca
- **id:** `208239a9-2c4c-4dce-b1e0-fe003b0298d5`
- **source:** onboarding
- **slug:** `verderame-rooms-suite-in-lucca-lucca`
- **città:** Lucca
- **indirizzo:** Via S. Donato, 1423, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/verderame-rooms-suite-in-lucca-lucca
- **sito:** https://www.booking.com/hotel/it/leone-di-san-donato.it.html
- **Google Maps:** https://maps.google.com/?cid=12416415670262798609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/verderame-rooms-suite-in-lucca-lucca.it.html

### 13. Villa Grespola
- **id:** `ae011842-c7ae-4437-b7ec-2abf8cfaaff4`
- **source:** onboarding
- **slug:** `villa-grespola-lucca`
- **città:** Lucca
- **indirizzo:** Via della Chiesa XXXII, 36, 55100 Lucca LU, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-grespola-lucca
- **sito:** https://www.booking.com/hotel/it/villa-grey-lucca.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=18227375200925860488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-grespola-lucca.it.html

### 14. B&B Casa Cavalli
- **id:** `3729d0c8-e353-43d9-8154-3af25fc1cbf5`
- **source:** onboarding
- **slug:** `b-b-casa-cavalli-lucera`
- **città:** Lucera
- **indirizzo:** Piazza del Duomo, 5, 71036 Lucera FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-cavalli-lucera
- **sito:** http://www.palazzocavalli.it/
- **Google Maps:** https://maps.google.com/?cid=8577131699502254557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-cavalli-lucera.it.html

### 15. Borgo Vinceri
- **id:** `272f1ede-71f1-41d2-9334-e1b4243746db`
- **source:** onboarding
- **slug:** `borgo-vinceri-lucera`
- **città:** Lucera
- **indirizzo:** Sentiero della Fortezza Svevo-Angioina, 71036 Lucera FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-vinceri-lucera
- **sito:** https://www.borgovinceri.it/
- **Google Maps:** https://maps.google.com/?cid=9660173741338072675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-vinceri-lucera.it.html

### 16. Hori Balconata 2.0
- **id:** `9d911eb1-76b9-4fe7-bcf4-beb1ced9c9d3`
- **source:** onboarding
- **slug:** `hori-balconata-2-0-lucera`
- **città:** Lucera
- **indirizzo:** Viale Ferrovia, 15, 71036 Lucera FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hori-balconata-2-0-lucera
- **sito:** http://www.villaimperialehotel.com/
- **Google Maps:** https://maps.google.com/?cid=11598482999892623455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hori-balconata-2-0-lucera.it.html

### 17. Hotel Palace Lucera
- **id:** `9b53205a-7787-43d4-94f1-fa53c8b64057`
- **source:** onboarding
- **slug:** `hotel-palace-lucera-lucera`
- **città:** Lucera
- **indirizzo:** G78R+48 Zona Industriale di Lucera, SP5, 71036 Lucera FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-lucera-lucera
- **sito:** https://www.nsmitalia.com/hotel/nsm-hotel-palace-lucera/
- **Google Maps:** https://maps.google.com/?cid=16490887888923601270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-lucera-lucera.it.html

### 18. Relais in Contrada
- **id:** `8df42610-5aeb-43cf-8850-22c89365113b`
- **source:** onboarding
- **slug:** `relais-in-contrada-lucera`
- **città:** Lucera
- **indirizzo:** Str. Vicinale Perazzo, 5, 71036 Lucera FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-in-contrada-lucera
- **sito:** http://www.relaisincontrada.it/
- **Google Maps:** https://maps.google.com/?cid=3693179302075724714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-in-contrada-lucera.it.html

### 19. Agriturismo Nonni Devia
- **id:** `69fb4452-2b57-49c7-b38c-ff6bfa37baa5`
- **source:** onboarding
- **slug:** `agriturismo-nonni-devia-lucinasco`
- **città:** Lucinasco
- **indirizzo:** Via Roma, 17, 18023 Lucinasco IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-nonni-devia-lucinasco
- **sito:** http://www.olioarmato.it/
- **Google Maps:** https://maps.google.com/?cid=13404832763479278191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-nonni-devia-lucinasco.it.html

### 20. Villa Desideri Agriturismo Dinoabbo
- **id:** `e4e08299-6c86-49c0-b2c0-46ba69a25b63`
- **source:** onboarding
- **slug:** `villa-desideri-agriturismo-dinoabbo-lucinasco`
- **città:** Lucinasco
- **indirizzo:** Via roma, regione vissai snc, 18023 Lucinasco IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-desideri-agriturismo-dinoabbo-lucinasco
- **sito:** https://francescastraveltips.com/villa-desideri-italy
- **Google Maps:** https://maps.google.com/?cid=7487098381255494205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-desideri-agriturismo-dinoabbo-lucinasco.it.html

### 21. La Locanda dei Cavalieri
- **id:** `c6df10c5-9f28-48b4-bc0f-f11a95acdaf2`
- **source:** onboarding
- **slug:** `la-locanda-dei-cavalieri-lugagnano-val-d-arda`
- **città:** Lugagnano Val d'Arda
- **indirizzo:** Via Ca Ciani, 1, 29018 Lugagnano Val d'Arda PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-dei-cavalieri-lugagnano-val-d-arda
- **sito:** http://www.lalocandadeicavalieri.it/
- **Google Maps:** https://maps.google.com/?cid=1037285432544620496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-dei-cavalieri-lugagnano-val-d-arda.it.html

### 22. Antica Corte Lugo - Affitti Brevi e Appartamenti Vacanza
- **id:** `3ca7d535-10ea-4066-8f43-0bc76f50d8f5`
- **source:** onboarding
- **slug:** `antica-corte-lugo-affitti-brevi-e-appartamenti-v-lugo`
- **città:** Lugo
- **indirizzo:** Corso Mazzini, 17, 48022 Lugo RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-corte-lugo-affitti-brevi-e-appartamenti-v-lugo
- **sito:** https://www.anticacortelugo.it/
- **Google Maps:** https://maps.google.com/?cid=12187607240256453828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-corte-lugo-affitti-brevi-e-appartamenti-v-lugo.it.html

### 23. B&B La Quercia In Giardino
- **id:** `539343df-9ec2-436f-a2b1-6efd543002de`
- **source:** onboarding
- **slug:** `b-b-la-quercia-in-giardino-lugo`
- **città:** Lugo
- **indirizzo:** Carrara Turchia, 7, 48022 Lugo RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-quercia-in-giardino-lugo
- **sito:** http://www.bblaquercialugo.it/
- **Google Maps:** https://maps.google.com/?cid=7526319682464063899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-quercia-in-giardino-lugo.it.html

### 24. B&B Villa Erika
- **id:** `24a59af0-5b65-410c-b5eb-46ed4d6799ec`
- **source:** onboarding
- **slug:** `b-b-villa-erika-lugo`
- **città:** Lugo
- **indirizzo:** Via Provinciale Bagnara, 46, 48022 Lugo RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-erika-lugo
- **sito:** https://villaerikalugo.com/
- **Google Maps:** https://maps.google.com/?cid=16798224437639886731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-erika-lugo.it.html

### 25. Dimora Decò
- **id:** `d855fc3f-fd0c-4fc7-bf0a-43d46f8131d6`
- **source:** onboarding
- **slug:** `dimora-deco-lugo`
- **città:** Lugo
- **indirizzo:** Corso Giuseppe Garibaldi, 91, 48022 Lugo RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-deco-lugo
- **sito:** https://www.dimoradeco.it/
- **Google Maps:** https://maps.google.com/?cid=257276725638566629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-deco-lugo.it.html

### 26. Hotel Ala d'Oro
- **id:** `bde380f4-74e7-4bc2-affd-304ec1686dbf`
- **source:** onboarding
- **slug:** `hotel-ala-d-oro-lugo`
- **città:** Lugo
- **indirizzo:** Via Giacomo Matteotti, 56, 48022 Lugo RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ala-d-oro-lugo
- **sito:** https://www.hotelaladoro.it/
- **Google Maps:** https://maps.google.com/?cid=3265864637601320603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ala-d-oro-lugo.it.html

### 27. Locanda Zabotto
- **id:** `f1e4f9b6-0287-431f-939b-b26a6e8a0336`
- **source:** onboarding
- **slug:** `locanda-zabotto-arzergrande`
- **città:** Lugo
- **indirizzo:** Via D. Manin, 61, 30010 Lugo di Campagna Lupia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-zabotto-arzergrande
- **sito:** http://www.locandazabotto.com/
- **Google Maps:** https://maps.google.com/?cid=7024648798025719661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-zabotto-arzergrande.it.html

### 28. Agriturismo ristorante Voeuja
- **id:** `44d5a343-9b5b-4f83-bbe7-c6667aa0d0d1`
- **source:** onboarding
- **slug:** `agriturismo-ristorante-voeuja-luino`
- **città:** Luino
- **indirizzo:** Via Longhirolo, 9, 21016 Luino VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ristorante-voeuja-luino
- **sito:** http://www.voeuja.it/
- **Google Maps:** https://maps.google.com/?cid=7780226618766489612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ristorante-voeuja-luino.it.html

### 29. La Corte Antica
- **id:** `929ab903-0220-4dc0-92ce-afc0837c9812`
- **source:** onboarding
- **slug:** `la-corte-antica-luino`
- **città:** Luino
- **indirizzo:** Via Alessandro Manzoni, 34, 21016 Luino VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-antica-luino
- **sito:** https://bnblacorteantica.it/
- **Google Maps:** https://maps.google.com/?cid=3140699959505778516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-antica-luino.it.html

### 30. Villa Porta Colmegna
- **id:** `678e8781-9a15-4963-80d1-56b1691b152e`
- **source:** onboarding
- **slug:** `villa-porta-colmegna-luino`
- **città:** Luino
- **indirizzo:** Via Angelo Palazzi, 1, 21016 Luino VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-porta-colmegna-luino
- **sito:** https://www.villaporta.style/it/
- **Google Maps:** https://maps.google.com/?cid=12004485454416628830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-porta-colmegna-luino.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

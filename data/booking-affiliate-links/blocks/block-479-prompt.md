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

## Batch 479 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Murahera Guest House
- **id:** `d785b192-a508-48f0-856b-a6997c7a767c`
- **source:** onboarding
- **slug:** `murahera-guest-house-muravera`
- **città:** Muravera
- **indirizzo:** Via Roma, 132, 09043 Muravera CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/murahera-guest-house-muravera
- **sito:** http://www.murahera.com/
- **Google Maps:** https://maps.google.com/?cid=15904796233029942633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/murahera-guest-house-muravera.it.html

### 2. Sienda Cesira
- **id:** `8438af93-dca4-40bc-8699-55d142702665`
- **source:** onboarding
- **slug:** `sienda-cesira-muravera`
- **città:** Muravera
- **indirizzo:** Via Santa Lucia, 15, 09043 Muravera CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sienda-cesira-muravera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18188143588976288028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sienda-cesira-muravera.it.html

### 3. Su Cunventu
- **id:** `58296e78-1114-46d7-b41f-d95e58775a7d`
- **source:** onboarding
- **slug:** `su-cunventu-muravera`
- **città:** Muravera
- **indirizzo:** V. Sarrabus, 17, 09043 Muravera CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/su-cunventu-muravera
- **sito:** https://guestarea.eu/su-cunventu-muravera
- **Google Maps:** https://maps.google.com/?cid=7335850719974003192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/su-cunventu-muravera.it.html

### 4. La Corte di San Rocco
- **id:** `4c9deaf8-ce13-46c2-b2c8-3c9069835026`
- **source:** onboarding
- **slug:** `la-corte-di-san-rocco-murazzano`
- **città:** Murazzano
- **indirizzo:** Via Roma, 88, 12060 Murazzano CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-di-san-rocco-murazzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8548642944477182136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-di-san-rocco-murazzano.it.html

### 5. La Tana dello Scoiattolo CIR 004245beb00002 CIN IT004145C1JLAW3JYF
- **id:** `8916b1c3-dc91-4175-8646-d851056fc203`
- **source:** onboarding
- **slug:** `la-tana-dello-scoiattolo-cir-004245beb00002-cin-murazzano`
- **città:** Murazzano
- **indirizzo:** Via Berico, 17, 12060 Murazzano CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tana-dello-scoiattolo-cir-004245beb00002-cin-murazzano
- **sito:** http://www.latanadelloscoiattolo.it/
- **Google Maps:** https://maps.google.com/?cid=3546878765427166217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tana-dello-scoiattolo-cir-004245beb00002-cin-murazzano.it.html

### 6. Ristorante Albergo San Candido
- **id:** `48c28071-d330-4232-8f23-a6b960a75d99`
- **source:** onboarding
- **slug:** `ristorante-albergo-san-candido-murisengo`
- **città:** Murisengo
- **indirizzo:** Via Casale, 7, 15020 Murisengo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-san-candido-murisengo
- **sito:** http://www.ristorantesancandido.com/
- **Google Maps:** https://maps.google.com/?cid=7440167193401031432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-san-candido-murisengo.it.html

### 7. Affittacamere MIOE
- **id:** `328f556c-2556-4079-98ed-554d6ab267ff`
- **source:** onboarding
- **slug:** `affittacamere-mioe-al`
- **città:** Muro Leccese
- **indirizzo:** Via Napoli, 29, 73036 Muro Leccese LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-mioe-al
- **sito:** http://www.mioe.it/
- **Google Maps:** https://maps.google.com/?cid=10147132087771337519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-mioe-al.it.html

### 8. Hotel Messapi Di Pedio Luigi
- **id:** `23099f89-ba5f-4e10-b8bd-319129fe8136`
- **source:** onboarding
- **slug:** `hotel-messapi-di-pedio-luigi-muro-leccese`
- **città:** Muro Leccese
- **indirizzo:** Via della Resistenza, 19, 73036 Muro Leccese LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-messapi-di-pedio-luigi-muro-leccese
- **sito:** https://hotel-dei-messapi.vacanzeinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=10047559057973731092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-messapi-di-pedio-luigi-muro-leccese.it.html

### 9. L'incanto salentino
- **id:** `d82b9d74-2030-4401-8f8e-f240dbd421f8`
- **source:** onboarding
- **slug:** `l-incanto-salentino-muro-leccese`
- **città:** Muro Leccese
- **indirizzo:** Via Napoli, 120, 73036 Muro Leccese LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-incanto-salentino-muro-leccese
- **sito:** https://recommendedbydavid.eu/le-magie-del-salento-muro-leccese-italy
- **Google Maps:** https://maps.google.com/?cid=13655222678017841972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-incanto-salentino-muro-leccese.it.html

### 10. La Nicchiarica
- **id:** `a10d7893-74bd-4662-83b0-343edd272528`
- **source:** onboarding
- **slug:** `la-nicchiarica-muro-leccese`
- **città:** Muro Leccese
- **indirizzo:** Strada Comunale Conca Marau, 4, 73036 Muro Leccese LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-nicchiarica-muro-leccese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15414685834319856131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-nicchiarica-muro-leccese.it.html

### 11. Motel S.16
- **id:** `054a41ff-cd76-417d-84a0-5e1466c9446e`
- **source:** onboarding
- **slug:** `motel-s-16-muro-leccese`
- **città:** Muro Leccese
- **indirizzo:** 73036 Muro Leccese LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-s-16-muro-leccese
- **sito:** http://www.petrolgrillarea.it/index.php?option=com_content&view=article&id=26&catid=11&Itemid=246
- **Google Maps:** https://maps.google.com/?cid=3252424953973546052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-s-16-muro-leccese.it.html

### 12. Villa Sitrie
- **id:** `84106322-ab1f-4912-bfb9-c49246bb141d`
- **source:** onboarding
- **slug:** `villa-sitrie-muro-leccese`
- **città:** Muro Leccese
- **indirizzo:** Via Vittorio Veneto, 151, 73036 Muro Leccese LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sitrie-muro-leccese
- **sito:** http://www.letresorelle.it/villa-sitrie
- **Google Maps:** https://maps.google.com/?cid=12868850122684438616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sitrie-muro-leccese.it.html

### 13. Agriturismo La Bontà
- **id:** `c9319ca4-f2f2-4c6d-b9a1-7d745f07531b`
- **source:** onboarding
- **slug:** `agriturismo-la-bonta-calitri`
- **città:** Muro Lucano
- **indirizzo:** Contrada Piano del Casino, 85054 Muro Lucano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-bonta-calitri
- **sito:** http://www.labonta.it/
- **Google Maps:** https://maps.google.com/?cid=13395649085208107184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-bonta-calitri.it.html

### 14. B&B il Querceto
- **id:** `e9e6ba5d-9740-4097-8aef-e8547e34b171`
- **source:** onboarding
- **slug:** `b-b-il-querceto-muro-lucano`
- **città:** Muro Lucano
- **indirizzo:** Via Fontanile, 85054 Muro Lucano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-querceto-muro-lucano
- **sito:** https://staysit.cyou/il-querceto-rhkj2y
- **Google Maps:** https://maps.google.com/?cid=2829318577836624516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-querceto-muro-lucano.it.html

### 15. Hotel delle Colline
- **id:** `1767d1a8-762f-4520-bbd2-1fd7cf1ff63a`
- **source:** onboarding
- **slug:** `hotel-delle-colline-muro-lucano`
- **città:** Muro Lucano
- **indirizzo:** Via Belvedere, snc, 85054 Muro Lucano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delle-colline-muro-lucano
- **sito:** http://www.hoteldellecolline.com/
- **Google Maps:** https://maps.google.com/?cid=5442360097955725479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delle-colline-muro-lucano.it.html

### 16. Nonna Felicia B&B
- **id:** `9c71267e-a37c-426d-97d4-bc0c35d04397`
- **source:** onboarding
- **slug:** `nonna-felicia-b-b-muro-lucano`
- **città:** Muro Lucano
- **indirizzo:** Vico I, Via Contigua Raia, 25, 85054 Muro Lucano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nonna-felicia-b-b-muro-lucano
- **sito:** https://booking.inreception.com/nonnafeliciabb/it
- **Google Maps:** https://maps.google.com/?cid=13582839707649321149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nonna-felicia-b-b-muro-lucano.it.html

### 17. Nonna Dora
- **id:** `210c684d-50fc-4c74-b855-621867c178d4`
- **source:** onboarding
- **slug:** `nonna-dora-muros`
- **città:** Muros
- **indirizzo:** Via IV Novembre, 17, 07030 Muros SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nonna-dora-muros
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5540325387630407696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nonna-dora-muros.it.html

### 18. Hotel Villa Palma by AGF Hotels SRL
- **id:** `e50b70ae-24c2-46d9-9bc8-6a58ed83698c`
- **source:** onboarding
- **slug:** `hotel-villa-palma-by-agf-hotels-srl-mussolente`
- **città:** Mussolente
- **indirizzo:** Via Chemin Palma, 30, 36065 Mussolente VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-palma-by-agf-hotels-srl-mussolente
- **sito:** http://www.villapalmahotel.it/
- **Google Maps:** https://maps.google.com/?cid=551385594495301506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-palma-by-agf-hotels-srl-mussolente.it.html

### 19. Agriturismo Monticelli
- **id:** `6e106279-6068-4706-9cc1-2b060bc4ed98`
- **source:** onboarding
- **slug:** `agriturismo-monticelli-mussomeli`
- **città:** Mussomeli
- **indirizzo:** Contrada Monticelli, 93014 Mussomeli CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-monticelli-mussomeli
- **sito:** http://www.agriturismomonticelli.it/
- **Google Maps:** https://maps.google.com/?cid=6097871701568813127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-monticelli-mussomeli.it.html

### 20. Luna d'Arte
- **id:** `543c6e5f-cff0-461f-ae03-047638f5aa2f`
- **source:** onboarding
- **slug:** `luna-d-arte-mussomeli`
- **città:** Mussomeli
- **indirizzo:** Via Corsica, 9, 93014 Mussomeli CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luna-d-arte-mussomeli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5110536705514475715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luna-d-arte-mussomeli.it.html

### 21. Manfredomus
- **id:** `3b665bbf-d28f-40a7-bd6f-7a35d23f282d`
- **source:** onboarding
- **slug:** `manfredomus-mussomeli`
- **città:** Mussomeli
- **indirizzo:** Viale del Castello, Snc, 93014 Mussomeli CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/manfredomus-mussomeli
- **sito:** http://www.manfredomus.it/
- **Google Maps:** https://maps.google.com/?cid=10674320044493758788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/manfredomus-mussomeli.it.html

### 22. Musmelia Rooms
- **id:** `20ec1813-a09f-47f2-944e-6815f5330b5f`
- **source:** onboarding
- **slug:** `musmelia-rooms-mussomeli`
- **città:** Mussomeli
- **indirizzo:** Piazza Umberto 1°, 26, 93014 Mussomeli CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/musmelia-rooms-mussomeli
- **sito:** http://www.bbmusmelia.it/
- **Google Maps:** https://maps.google.com/?cid=7511024092294192678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/musmelia-rooms-mussomeli.it.html

### 23. Sorge Palace Room and Breakfast
- **id:** `57fc49df-f89a-4e3f-b136-4d0006d455db`
- **source:** onboarding
- **slug:** `sorge-palace-room-and-breakfast-mussomeli`
- **città:** Mussomeli
- **indirizzo:** Via Andrea Chiaramonte, 20, 93014 Mussomeli CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sorge-palace-room-and-breakfast-mussomeli
- **sito:** http://www.sorgepalace.it/
- **Google Maps:** https://maps.google.com/?cid=9358479087634130269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sorge-palace-room-and-breakfast-mussomeli.it.html

### 24. Viola Bed & Breakfast
- **id:** `072d68d8-8cc9-44e4-bbe8-3de548747eac`
- **source:** onboarding
- **slug:** `viola-bed-breakfast-mussomeli`
- **città:** Mussomeli
- **indirizzo:** Via Boccaccio, 7, 93014 Mussomeli CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/viola-bed-breakfast-mussomeli
- **sito:** http://www.viola-bedandbreakfast-sicily.com/
- **Google Maps:** https://maps.google.com/?cid=284999275077849159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/viola-bed-breakfast-mussomeli.it.html

### 25. B&B
- **id:** `6b4b74d3-15bc-47ab-9c96-af50358d7623`
- **source:** onboarding
- **slug:** `b-b-muzzano`
- **città:** Muzzano
- **indirizzo:** Via Vobbia, 4, 13895 Muzzano BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-muzzano
- **sito:** https://www.inmansardabeb.it/
- **Google Maps:** https://maps.google.com/?cid=5672180521456169474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-muzzano.it.html

### 26. Cascina Serra Bed & Breakfast eco-house
- **id:** `e7205909-9c40-41da-9dc8-6eb0afdfc8f1`
- **source:** onboarding
- **slug:** `cascina-serra-bed-breakfast-eco-house-muzzano`
- **città:** Muzzano
- **indirizzo:** Str. Case Sparse, 7, 13895 Muzzano BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-serra-bed-breakfast-eco-house-muzzano
- **sito:** https://www.cascinaserrabedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=737588107816958312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-serra-bed-breakfast-eco-house-muzzano.it.html

### 27. Albergo Garnì Toresela
- **id:** `fe58943e-875a-4717-b66b-57322f77534f`
- **source:** onboarding
- **slug:** `albergo-garni-toresela-nago-torbole`
- **città:** Nago-Torbole
- **indirizzo:** Strada Rivana, 5, 38060 Nago-Torbole TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-garni-toresela-nago-torbole
- **sito:** http://www.hoteltoresela.it/
- **Google Maps:** https://maps.google.com/?cid=2442959544934211675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-garni-toresela-nago-torbole.it.html

### 28. Hotel Benaco Torbole
- **id:** `175abd7d-1a7c-42eb-80d4-20f4c706047f`
- **source:** onboarding
- **slug:** `hotel-benaco-torbole-nago-torbole`
- **città:** Nago-Torbole
- **indirizzo:** Via Benaco, 7, 38069 Nago-Torbole TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-benaco-torbole-nago-torbole
- **sito:** http://www.onbenaco.com/
- **Google Maps:** https://maps.google.com/?cid=3451483367701069836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-benaco-torbole-nago-torbole.it.html

### 29. Hotel Continental - Tonelli Hotels
- **id:** `14e27425-bbb1-469b-a40d-70b9d28cf60b`
- **source:** onboarding
- **slug:** `hotel-continental-tonelli-hotels-nago-torbole`
- **città:** Nago-Torbole
- **indirizzo:** Via Stazione, 21, 38069 Nago-Torbole TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-continental-tonelli-hotels-nago-torbole
- **sito:** https://www.hotelcontinental-lagodigarda.it/?utm_source=google&utm_medium=organic&utm_campaign=googlemybusiness
- **Google Maps:** https://maps.google.com/?cid=6706624268338906657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-continental-tonelli-hotels-nago-torbole.it.html

### 30. Hotel De Nac
- **id:** `ec51ccd2-5ac3-4acf-863c-b00c68b1cd3f`
- **source:** onboarding
- **slug:** `hotel-de-nac-nago-torbole`
- **città:** Nago-Torbole
- **indirizzo:** Strada Rivana, 10, 38069 Nago-Torbole TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-de-nac-nago-torbole
- **sito:** https://www.hoteldenac.com/
- **Google Maps:** https://maps.google.com/?cid=15562270549042713299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-de-nac-nago-torbole.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

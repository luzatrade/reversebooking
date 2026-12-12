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

## Batch 002 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Casa la Rosa Abbadia Lariana
- **id:** `46ade759-8e4d-41a1-bfe1-0c7b0f686ce1`
- **source:** onboarding
- **slug:** `casa-la-rosa-abbadia-lariana-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via Nazionale, 170, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-la-rosa-abbadia-lariana-abbadia-lariana
- **sito:** http://www.casalarosaabbadialariana.com/
- **Google Maps:** https://maps.google.com/?cid=7336814206039133158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-la-rosa-abbadia-lariana-abbadia-lariana.it.html

### 2. Casa Lu'
- **id:** `45414d0d-143f-4822-9535-6c84a292a171`
- **source:** onboarding
- **slug:** `casa-lu-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via all'Asilo, 13, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-lu-abbadia-lariana
- **sito:** https://abnb.me/zAW4pTB6ufb
- **Google Maps:** https://maps.google.com/?cid=6394175447240920999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-lu-abbadia-lariana.it.html

### 3. Casa vacanze da Carla
- **id:** `a8ebb551-ed1a-4728-9f53-073ddadfc848`
- **source:** onboarding
- **slug:** `casa-vacanze-da-carla-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via della Corona, 3, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-da-carla-abbadia-lariana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17088950112650252936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-da-carla-abbadia-lariana.it.html

### 4. JungleHouse Abbadia Lariana
- **id:** `be6a566a-8a08-4730-aaeb-5f8eeb26ab43`
- **source:** onboarding
- **slug:** `junglehouse-abbadia-lariana-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via all'Asilo, 23, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/junglehouse-abbadia-lariana-abbadia-lariana
- **sito:** https://www.airbnb.it/h/junglehouse-abbadialariana
- **Google Maps:** https://maps.google.com/?cid=18445690637532726179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/junglehouse-abbadia-lariana-abbadia-lariana.it.html

### 5. La casa di Nonna Anita
- **id:** `4b213f43-0502-41c4-86e5-a10032aba5aa`
- **source:** onboarding
- **slug:** `la-casa-di-nonna-anita-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via alla Chiesetta, 3, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-nonna-anita-abbadia-lariana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16323736411192548324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-nonna-anita-abbadia-lariana.it.html

### 6. La cascina della vigna del viandante
- **id:** `aa138af1-b4d8-47d6-ab86-a6f66db295f7`
- **source:** onboarding
- **slug:** `la-cascina-della-vigna-del-viandante-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Str. della Piazza, 4, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cascina-della-vigna-del-viandante-abbadia-lariana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2757786848375960747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cascina-della-vigna-del-viandante-abbadia-lariana.it.html

### 7. Park Hotel Lecco
- **id:** `51f72de4-4be6-467d-9719-02871f2c4dff`
- **source:** onboarding
- **slug:** `park-hotel-lecco-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via Nazionale, 142, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-lecco-abbadia-lariana
- **sito:** https://www.hotelparkcomolago.com/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=2896717541396581292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-lecco-abbadia-lariana.it.html

### 8. Villa Onedo - Lake Como
- **id:** `30b5e548-c3b4-40e2-be04-2e64c2fb029b`
- **source:** onboarding
- **slug:** `villa-onedo-lake-como-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via Nazionale, 168, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-onedo-lake-como-abbadia-lariana
- **sito:** http://www.villaonedo.com/
- **Google Maps:** https://maps.google.com/?cid=15625364943077981976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-onedo-lake-como-abbadia-lariana.it.html

### 9. VILLINO BICE bed and breakfast
- **id:** `58f37d9b-485c-4d17-93af-849c5caaba00`
- **source:** onboarding
- **slug:** `villino-bice-bed-and-breakfast-abbadia-lariana`
- **città:** Abbadia Lariana
- **indirizzo:** Via Nazionale, 150G, 23821 Abbadia Lariana (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villino-bice-bed-and-breakfast-abbadia-lariana
- **sito:** http://www.villinobice.it/
- **Google Maps:** https://maps.google.com/?cid=1602309161077336592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villino-bice-bed-and-breakfast-abbadia-lariana.it.html

### 10. Albergo Generale Cantore - Monte Amiata -
- **id:** `16122841-ba3c-4182-a521-5b30a26a0fc2`
- **source:** onboarding
- **slug:** `albergo-generale-cantore-monte-amiata-arcidosso`
- **città:** Abbadia San Salvatore
- **indirizzo:** Località secondo rifugio Cantore,70, 53021 Abbadia San Salvatore SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-generale-cantore-monte-amiata-arcidosso
- **sito:** http://www.albergogeneralecantore.it/
- **Google Maps:** https://maps.google.com/?cid=16323648746331465274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-generale-cantore-monte-amiata-arcidosso.it.html

### 11. Albergo Hotel Relais San Lorenzo
- **id:** `b51082f0-3058-4fd9-b047-57b1d5adea75`
- **source:** onboarding
- **slug:** `albergo-hotel-relais-san-lorenzo-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Località S. Lorenzo, 8, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-relais-san-lorenzo-abbadia-san-salvatore
- **sito:** https://www.relaissanlorenzo.it/
- **Google Maps:** https://maps.google.com/?cid=15880543410493288824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-relais-san-lorenzo-abbadia-san-salvatore.it.html

### 12. Albergo Italia
- **id:** `c998bf49-2970-436d-ba0c-67a2e3ed9953`
- **source:** onboarding
- **slug:** `albergo-italia-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Viale Roma, 30, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-italia-abbadia-san-salvatore
- **sito:** http://www.overplace.com/albergo-italia-abbadia-san-salvatore
- **Google Maps:** https://maps.google.com/?cid=15664422734530750938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-italia-abbadia-san-salvatore.it.html

### 13. Albergo La Bussola
- **id:** `2963dd0c-9175-4108-a211-f99d95a94e3c`
- **source:** onboarding
- **slug:** `albergo-la-bussola-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Adua, 11/13, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-bussola-abbadia-san-salvatore
- **sito:** https://albergobussola.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=3770095662571439293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-bussola-abbadia-san-salvatore.it.html

### 14. Albergo Ristorante Olimpia
- **id:** `84b9891f-fb00-461d-b17f-e27ed6c8ccfb`
- **source:** onboarding
- **slug:** `albergo-ristorante-olimpia-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Trieste, 22, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-olimpia-abbadia-san-salvatore
- **sito:** http://www.albergoristoranteolimpia.it/
- **Google Maps:** https://maps.google.com/?cid=10606607285264500033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-olimpia-abbadia-san-salvatore.it.html

### 15. Albergo Ristorante Sella Monte Amiata
- **id:** `0224ce55-068e-4e79-a9bc-b8c4f221d186`
- **source:** onboarding
- **slug:** `albergo-ristorante-sella-monte-amiata-arcidosso`
- **città:** Abbadia San Salvatore
- **indirizzo:** Località Vetta Amiata, 53021 Abbadia San Salvatore SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-sella-monte-amiata-arcidosso
- **sito:** http://www.albergosella.it/
- **Google Maps:** https://maps.google.com/?cid=1486233910380853260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-sella-monte-amiata-arcidosso.it.html

### 16. Amiata Suite
- **id:** `67ef901b-1ee3-42d9-9971-1709fd57afa8`
- **source:** onboarding
- **slug:** `amiata-suite-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Trieste, 10, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amiata-suite-abbadia-san-salvatore
- **sito:** https://www.amiatasuite.com/
- **Google Maps:** https://maps.google.com/?cid=8825318869729772444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amiata-suite-abbadia-san-salvatore.it.html

### 17. B&B Gli Archi
- **id:** `3891a634-e336-4f8d-9695-7eea118c59b4`
- **source:** onboarding
- **slug:** `b-b-gli-archi-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Cavour, 2a, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gli-archi-abbadia-san-salvatore
- **sito:** http://www.bbgliarchi.it/
- **Google Maps:** https://maps.google.com/?cid=7044395168471014237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gli-archi-abbadia-san-salvatore.it.html

### 18. B&B Il Biancospino
- **id:** `5676f9de-a20f-4fbc-abb5-4b4e967daa3f`
- **source:** onboarding
- **slug:** `b-b-il-biancospino-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Adua, 33, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-biancospino-abbadia-san-salvatore
- **sito:** http://www.bbilbiancospino.com/
- **Google Maps:** https://maps.google.com/?cid=7322081265793235262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-biancospino-abbadia-san-salvatore.it.html

### 19. B&B La Castellina
- **id:** `5874df54-2456-4316-be05-34ced8cb2d8f`
- **source:** onboarding
- **slug:** `b-b-la-castellina-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Giuseppe Mazzini, 13, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-castellina-abbadia-san-salvatore
- **sito:** http://bblacastellina.it/
- **Google Maps:** https://maps.google.com/?cid=634494406621422134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-castellina-abbadia-san-salvatore.it.html

### 20. B&B Le Scalette | B&B San Marco
- **id:** `3cb9891d-3f29-4b2b-a847-a5879de7c507`
- **source:** onboarding
- **slug:** `b-b-le-scalette-b-b-san-marco-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Giacomo Matteotti, 19, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-scalette-b-b-san-marco-abbadia-san-salvatore
- **sito:** http://www.bnblescalettesanmarco.com/
- **Google Maps:** https://maps.google.com/?cid=15398764460202565699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-scalette-b-b-san-marco-abbadia-san-salvatore.it.html

### 21. Hotel Adriana Snc
- **id:** `3f03dd2c-078a-4cda-ac25-d0883efc87d3`
- **source:** onboarding
- **slug:** `hotel-adriana-snc-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Serdini, 76, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adriana-snc-abbadia-san-salvatore
- **sito:** http://www.hoteladrianaamiata.com/
- **Google Maps:** https://maps.google.com/?cid=3323899369216304327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adriana-snc-abbadia-san-salvatore.it.html

### 22. Hotel Fabbrini
- **id:** `60491e3a-28e8-4588-9954-4da12b99b595`
- **source:** onboarding
- **slug:** `hotel-fabbrini-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Cavour, 53, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fabbrini-abbadia-san-salvatore
- **sito:** http://www.hotelfabbrini.com/
- **Google Maps:** https://maps.google.com/?cid=11814676468301254741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fabbrini-abbadia-san-salvatore.it.html

### 23. Hotel Giardino
- **id:** `87193815-9b05-4dfe-99c2-035788570870`
- **source:** onboarding
- **slug:** `hotel-giardino-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via I Maggio, 63, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardino-abbadia-san-salvatore
- **sito:** http://www.hotelgiardinoamiata.com/
- **Google Maps:** https://maps.google.com/?cid=13247712747861809850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardino-abbadia-san-salvatore.it.html

### 24. Hotel Milano
- **id:** `15713ac5-5858-4733-b66e-6e3c37fba0fb`
- **source:** onboarding
- **slug:** `hotel-milano-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via della Pace, 74, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-abbadia-san-salvatore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14772485813552558967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-abbadia-san-salvatore.it.html

### 25. Hotel Parco Erosa
- **id:** `0350c3ce-ce6d-4a91-9859-d4e46fe16bc9`
- **source:** onboarding
- **slug:** `hotel-parco-erosa-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Remedi, 108, 53201 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parco-erosa-abbadia-san-salvatore
- **sito:** http://www.parcoerosa.it/
- **Google Maps:** https://maps.google.com/?cid=5722623977625920729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parco-erosa-abbadia-san-salvatore.it.html

### 26. Hotel Ristorante StellAmiata
- **id:** `4b02bc2f-0b4a-41e5-8e10-781d3f40acca`
- **source:** onboarding
- **slug:** `hotel-ristorante-stellamiata-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Trieste, 30, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-stellamiata-abbadia-san-salvatore
- **sito:** https://www.stellamiata.it/
- **Google Maps:** https://maps.google.com/?cid=6607614460992985325&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-stellamiata-abbadia-san-salvatore.it.html

### 27. La Bocca di Bacco
- **id:** `92a320b2-e46d-4003-8c04-596e2e77ea6e`
- **source:** onboarding
- **slug:** `la-bocca-di-bacco-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Cavour, 80, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bocca-di-bacco-abbadia-san-salvatore
- **sito:** http://www.laboccadibacco.com/
- **Google Maps:** https://maps.google.com/?cid=3161824846794938491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bocca-di-bacco-abbadia-san-salvatore.it.html

### 28. La corteccia del faggio
- **id:** `c53acc5a-5f9d-43f7-864e-8673a08652d1`
- **source:** onboarding
- **slug:** `la-corteccia-del-faggio-arcidosso`
- **città:** Abbadia San Salvatore
- **indirizzo:** Primo rifugio amiatino 33, 53021 Abbadia San Salvatore SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corteccia-del-faggio-arcidosso
- **sito:** http://www.lacortecciadelfaggio.it/
- **Google Maps:** https://maps.google.com/?cid=13215310733067528338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corteccia-del-faggio-arcidosso.it.html

### 29. Osteria dei Locandieri-Ex Cesaretti(Albergo,Ristorante e Pizzeria)
- **id:** `efde8a4e-338c-4f8b-a370-515d2c38802a`
- **source:** onboarding
- **slug:** `osteria-dei-locandieri-ex-cesaretti-albergo-rist-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Trento, 37, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/osteria-dei-locandieri-ex-cesaretti-albergo-rist-abbadia-san-salvatore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17581468062580517077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/osteria-dei-locandieri-ex-cesaretti-albergo-rist-abbadia-san-salvatore.it.html

### 30. Piccolo Hotel Aurora
- **id:** `794595ea-0cb5-438c-811a-40a7a5d8a74a`
- **source:** onboarding
- **slug:** `piccolo-hotel-aurora-abbadia-san-salvatore`
- **città:** Abbadia San Salvatore
- **indirizzo:** Via Piscinello, 51, 53021 Abbadia San Salvatore (SI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccolo-hotel-aurora-abbadia-san-salvatore
- **sito:** http://www.piccolohotelaurora.com/
- **Google Maps:** https://maps.google.com/?cid=5425869783121096378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccolo-hotel-aurora-abbadia-san-salvatore.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

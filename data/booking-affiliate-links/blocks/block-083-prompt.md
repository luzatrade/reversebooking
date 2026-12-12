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

## Batch 083 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Fattoria le Vegre - Azienda vitivinicola - Agriturismo con camere - Degustazione Vini Colli Berici
- **id:** `855f1228-1b67-405c-af2d-871e7d8da08a`
- **source:** onboarding
- **slug:** `fattoria-le-vegre-azienda-vitivinicola-agrituris-arcugnano`
- **città:** Arcugnano
- **indirizzo:** Via Vegre, 36, 36057 Arcugnano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-le-vegre-azienda-vitivinicola-agrituris-arcugnano
- **sito:** http://www.fattorialevegre.it/
- **Google Maps:** https://maps.google.com/?cid=17055852521139956289&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-le-vegre-azienda-vitivinicola-agrituris-arcugnano.it.html

### 2. Locanda Degli Ulivi (Hotel e Ristorante sui Colli Berici) - Arcugnano (VI)
- **id:** `ae40e817-9893-4ecf-b4ad-13aa76f9fe2b`
- **source:** onboarding
- **slug:** `locanda-degli-ulivi-hotel-e-ristorante-sui-colli-arcugnano`
- **città:** Arcugnano
- **indirizzo:** Via S. Giustina, 6, 36057 Arcugnano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-degli-ulivi-hotel-e-ristorante-sui-colli-arcugnano
- **sito:** https://www.locandadegliulivi.com/
- **Google Maps:** https://maps.google.com/?cid=13639618709322140869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-degli-ulivi-hotel-e-ristorante-sui-colli-arcugnano.it.html

### 3. Relais Villa Gozzi B&B
- **id:** `a3ad3d24-1b39-421a-a4fa-98494e051547`
- **source:** onboarding
- **slug:** `relais-villa-gozzi-b-b-arcugnano`
- **città:** Arcugnano
- **indirizzo:** Via Pilla, 6, 36057 Arcugnano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-villa-gozzi-b-b-arcugnano
- **sito:** http://www.villagozzi.it/
- **Google Maps:** https://maps.google.com/?cid=12832155815603326932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-villa-gozzi-b-b-arcugnano.it.html

### 4. Villa Magnolia
- **id:** `8b15629e-f5ac-4454-8fda-8cb0d13a2efe`
- **source:** onboarding
- **slug:** `villa-magnolia-arcugnano`
- **città:** Arcugnano
- **indirizzo:** Via Spianzana, 15, 36057 Arcugnano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-magnolia-arcugnano
- **sito:** https://www.airbnb.it/rooms/850596828473029716?adults=2&children=0&enable_m3_private_room=false&infants=0&pets=0&check_in=2023-04-11&check_out=2023-04-16&federated_search_id=4579fdd0-fdf1-49fa-bf5a-3b3ce587e9fa&source_impression_id=p3_1680528454_%2FqHyCHMjt3Xoo3G7
- **Google Maps:** https://maps.google.com/?cid=12339070237577623280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-magnolia-arcugnano.it.html

### 5. Villa Michelangelo Vicenza - Starhotels Collezione
- **id:** `53b6291e-2f61-4748-ae6d-510fc7e74d1e`
- **source:** onboarding
- **slug:** `villa-michelangelo-vicenza-starhotels-collezione-arcugnano`
- **città:** Arcugnano
- **indirizzo:** Via Sacco, 35, 36057 Arcugnano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-michelangelo-vicenza-starhotels-collezione-arcugnano
- **sito:** https://collezione.starhotels.com/en/our-hotels/hotel-villa-michelangelo-vicenza/
- **Google Maps:** https://maps.google.com/?cid=9308863603706786373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-michelangelo-vicenza-starhotels-collezione-arcugnano.it.html

### 6. Austinu&Bingedda's home
- **id:** `fe8569e5-d703-4238-80b2-66b906098696`
- **source:** onboarding
- **slug:** `austinu-bingedda-s-home-ardara`
- **città:** Ardara
- **indirizzo:** Via Comita, 3, 07010 Ardara SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/austinu-bingedda-s-home-ardara
- **sito:** https://www.instagram.com/austinubingeddahome?igsh=MXhpeHh0NXo5b3k3OQ==
- **Google Maps:** https://maps.google.com/?cid=7737126318332452964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/austinu-bingedda-s-home-ardara.it.html

### 7. B&B Adelasia
- **id:** `0044b9c4-671f-4de5-92f0-119e6b0b051d`
- **source:** onboarding
- **slug:** `b-b-adelasia-ardara`
- **città:** Ardara
- **indirizzo:** Via Vittorio Emanuele, 7, 07010 Ardara SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-adelasia-ardara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13964490083840468084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-adelasia-ardara.it.html

### 8. Agriturismo Corte in Fiore
- **id:** `33413a39-ed70-45b3-92e2-4953de54819c`
- **source:** onboarding
- **slug:** `agriturismo-corte-in-fiore-ardea`
- **città:** Ardea
- **indirizzo:** Via degli Olivi, 16, 00040 Ardea RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-in-fiore-ardea
- **sito:** https://www.corteinfiore.com/
- **Google Maps:** https://maps.google.com/?cid=1947694170229402852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-in-fiore-ardea.it.html

### 9. B Palace
- **id:** `45eaf89d-35b3-410f-bbab-2e00dabd0db5`
- **source:** onboarding
- **slug:** `b-palace-ardea`
- **città:** Ardea
- **indirizzo:** Lungomare degli Ardeatini, 447, km 19.500/km 19.500, 00040 Ardea RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-palace-ardea
- **sito:** https://www.facebook.com/bpalace.ardea/
- **Google Maps:** https://maps.google.com/?cid=1506631266882616084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-palace-ardea.it.html

### 10. B&B Colle Tiziano Lucchini Eva
- **id:** `624ef30c-436d-4f39-a1d7-07782b27ebed`
- **source:** onboarding
- **slug:** `b-b-colle-tiziano-lucchini-eva-ardea`
- **città:** Ardea
- **indirizzo:** Via Nazareno Strampelli, 61, 00040 Ardea RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-colle-tiziano-lucchini-eva-ardea
- **sito:** http://www.colletiziano.it/
- **Google Maps:** https://maps.google.com/?cid=7984116796453875840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-colle-tiziano-lucchini-eva-ardea.it.html

### 11. B&B Mirella's House - Via Verona
- **id:** `cb53306d-04a3-4bf0-bb51-dfcccc46827b`
- **source:** onboarding
- **slug:** `b-b-mirella-s-house-via-verona-ardea`
- **città:** Ardea
- **indirizzo:** Via Verona, 95, 00040 Ardea RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mirella-s-house-via-verona-ardea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2229832015656697018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mirella-s-house-via-verona-ardea.it.html

### 12. CAMERE SUL MARE
- **id:** `778dc986-4fe0-4bb1-af0f-ff87bbfdc112`
- **source:** onboarding
- **slug:** `camere-sul-mare-ardea`
- **città:** Ardea
- **indirizzo:** Lungomare degli Ardeatini, 00040 Marina di Ardea RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-sul-mare-ardea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1236277575380632644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-sul-mare-ardea.it.html

### 13. Hotel Calypso
- **id:** `042bb075-c913-40ec-8046-daaecdcf80ed`
- **source:** onboarding
- **slug:** `hotel-calypso-ardea`
- **città:** Ardea
- **indirizzo:** Lungomare degli Ardeatini, 50, 00040 Marina di Ardea RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-calypso-ardea
- **sito:** http://www.hotelcalypso.net/
- **Google Maps:** https://maps.google.com/?cid=9440776918188996495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-calypso-ardea.it.html

### 14. Hotel La Pineta dei Liberti
- **id:** `f4351cb9-8625-4311-bc4a-1ad48c0d0535`
- **source:** onboarding
- **slug:** `hotel-la-pineta-dei-liberti-ardea`
- **città:** Ardea
- **indirizzo:** Via delle Pinete, 140, 00042 Marina di Ardea RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-pineta-dei-liberti-ardea
- **sito:** https://www.lapinetadeiliberti.it/
- **Google Maps:** https://maps.google.com/?cid=7719464122363247997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-pineta-dei-liberti-ardea.it.html

### 15. Hotel Torvaianica
- **id:** `881b6d9a-e015-40a9-9465-f5ef1373e4e8`
- **source:** onboarding
- **slug:** `hotel-torvaianica-ardea`
- **città:** Ardea
- **indirizzo:** Piazza Ungheria, 30, 00071 Torvaianica RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torvaianica-ardea
- **sito:** http://www.albergoitaliatorvaianica.it/
- **Google Maps:** https://maps.google.com/?cid=4103665589600418429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torvaianica-ardea.it.html

### 16. Il Casale del Sogno
- **id:** `c0d666d4-8b87-4346-a7f9-424b33164528`
- **source:** onboarding
- **slug:** `il-casale-del-sogno-ardea`
- **città:** Ardea
- **indirizzo:** Via dell'Incastrino, 2A, 00040 Ardea RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-del-sogno-ardea
- **sito:** http://www.ilcasaledelsogno.com/
- **Google Maps:** https://maps.google.com/?cid=4877184033649043515&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-del-sogno-ardea.it.html

### 17. Residence Del Mare
- **id:** `787dc33d-cda5-4a3a-a628-856708a4c2ff`
- **source:** onboarding
- **slug:** `residence-del-mare-ardea`
- **città:** Ardea
- **indirizzo:** Viale Gorizia, 1, 00040 Ardea RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-del-mare-ardea
- **sito:** https://residencedelmareardea.it/
- **Google Maps:** https://maps.google.com/?cid=6121162382565454399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-del-mare-ardea.it.html

### 18. Albergo Ristorante Genzianella di Sara Fiorelli
- **id:** `abde550e-6977-4fe6-8086-cbd039cb5095`
- **source:** onboarding
- **slug:** `albergo-ristorante-genzianella-di-sara-fiorelli-ardenno`
- **città:** Ardenno
- **indirizzo:** Via Ezio Vanoni, 19, 23010 San Martino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-genzianella-di-sara-fiorelli-ardenno
- **sito:** http://www.genzianellavalmasino.com/
- **Google Maps:** https://maps.google.com/?cid=2794873619077665621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-genzianella-di-sara-fiorelli-ardenno.it.html

### 19. Albergo Ristorante Innocenti
- **id:** `a76d085d-ca35-4e27-8d6d-1c142f1519d2`
- **source:** onboarding
- **slug:** `albergo-ristorante-innocenti-ardenno`
- **città:** Ardenno
- **indirizzo:** Via Gaggio, 1, 23011 Ardenno SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-innocenti-ardenno
- **sito:** https://www.albergo-innocenti.it/
- **Google Maps:** https://maps.google.com/?cid=5441837131449729514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-innocenti-ardenno.it.html

### 20. Hotel Badile
- **id:** `ba9a696b-8233-4494-8c8e-81db7ad2c8fa`
- **source:** onboarding
- **slug:** `hotel-badile-ardenno`
- **città:** Ardenno
- **indirizzo:** Via Mulini, 23010 San Martino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-badile-ardenno
- **sito:** http://www.hotelbadile.it/
- **Google Maps:** https://maps.google.com/?cid=12162935938848990564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-badile-ardenno.it.html

### 21. Hotel Ristorante Pizzeria Culmine
- **id:** `4b72f121-4419-4835-a659-b2c981daaaad`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-culmine-ardenno`
- **città:** Ardenno
- **indirizzo:** Via Merlina, 50, 23011 Ardenno SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-culmine-ardenno
- **sito:** https://www.albergoculmine.it/
- **Google Maps:** https://maps.google.com/?cid=7030205477087879546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-culmine-ardenno.it.html

### 22. Albergo Bigoni
- **id:** `395bbaba-3d8d-442a-b19b-c5819ae35808`
- **source:** onboarding
- **slug:** `albergo-bigoni-ardesio`
- **città:** Ardesio
- **indirizzo:** Piazza B.V. Moretto 25, Piazza Madonna delle Grazie, 24020 Ardesio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bigoni-ardesio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16248463056882837495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bigoni-ardesio.it.html

### 23. Baita Valle Azzurra - Ostello e ristorante
- **id:** `6bb66a78-487f-4a4c-93a5-25296198e120`
- **source:** onboarding
- **slug:** `baita-valle-azzurra-ostello-e-ristorante-ardesio`
- **città:** Ardesio
- **indirizzo:** Via Valzurio, 9, 24020 Valzurio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baita-valle-azzurra-ostello-e-ristorante-ardesio
- **sito:** http://www.baitavalleazzurra.it/
- **Google Maps:** https://maps.google.com/?cid=1825435232026870536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baita-valle-azzurra-ostello-e-ristorante-ardesio.it.html

### 24. Da Giorgio Ardesio- Hotel-Ristorante- atelier da Giorgio
- **id:** `4fb4f159-32dc-469f-98c8-813f9698f8fc`
- **source:** onboarding
- **slug:** `da-giorgio-ardesio-hotel-ristorante-atelier-da-g-ardesio`
- **città:** Ardesio
- **indirizzo:** Via Guglielmo Marconi, 19, 24020 Ardesio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-giorgio-ardesio-hotel-ristorante-atelier-da-g-ardesio
- **sito:** https://www.albergoardesio.com/
- **Google Maps:** https://maps.google.com/?cid=11425859155522004429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-giorgio-ardesio-hotel-ristorante-atelier-da-g-ardesio.it.html

### 25. Hotel Ristorante Morandi
- **id:** `48fe7fe4-69e6-4b36-b552-9ddaab11dbb2`
- **source:** onboarding
- **slug:** `hotel-ristorante-morandi-ardesio`
- **città:** Ardesio
- **indirizzo:** Via Dante, 19, 24020 Fiumenero BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-morandi-ardesio
- **sito:** https://www.hotelristorantemorandi.it/
- **Google Maps:** https://maps.google.com/?cid=14367875847810905320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-morandi-ardesio.it.html

### 26. Hotel Vittoria
- **id:** `b76157bb-7b47-41dc-ba3b-eedb84676297`
- **source:** onboarding
- **slug:** `hotel-vittoria-ardesio`
- **città:** Ardesio
- **indirizzo:** Via Spiazzi, 136, 24020 Boario Spiazzi BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vittoria-ardesio
- **sito:** http://www.vittoriahotel.it/
- **Google Maps:** https://maps.google.com/?cid=5231745626535365408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vittoria-ardesio.it.html

### 27. CASA DI MAMRE
- **id:** `cdfed3b0-786c-4a93-a663-eeebf822022a`
- **source:** onboarding
- **slug:** `casa-di-mamre-ardore`
- **città:** Ardore
- **indirizzo:** Via XX Settembre, 1, 89031 Ardore RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-mamre-ardore
- **sito:** https://casadimamre.traveleto.com/
- **Google Maps:** https://maps.google.com/?cid=4489971839868719140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-mamre-ardore.it.html

### 28. Riva del Mare
- **id:** `6e8b92a3-d99c-4574-b62b-684f99413ac4`
- **source:** onboarding
- **slug:** `riva-del-mare-ardore`
- **città:** Ardore
- **indirizzo:** Via Marina, 45, 89037 Ardore Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riva-del-mare-ardore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3942022258198235580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riva-del-mare-ardore.it.html

### 29. B&B Domenico Cesarelli
- **id:** `527078b0-cff0-4af5-8b44-026afb9e7bab`
- **source:** onboarding
- **slug:** `b-b-domenico-cesarelli-arena`
- **città:** Arena
- **indirizzo:** Via Giudecca, 127, 89832 Arena VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domenico-cesarelli-arena
- **sito:** http://www.cesarellidomenicobb.com/
- **Google Maps:** https://maps.google.com/?cid=1210856145227118948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domenico-cesarelli-arena.it.html

### 30. b&b il Maggiolino
- **id:** `67eedf92-4663-4ae9-8d13-f21fe4e28ea0`
- **source:** onboarding
- **slug:** `b-b-il-maggiolino-arena`
- **città:** Arena
- **indirizzo:** Via Toscana, località, 89900 San Pietro di Bivona VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-maggiolino-arena
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8930337294273052992&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-maggiolino-arena.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

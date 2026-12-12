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

## Batch 122 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Miramonti
- **id:** `36278eb0-92a3-4c57-9ece-41a6352fe828`
- **source:** onboarding
- **slug:** `hotel-miramonti-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Via Acquapartita, 103, 47021 Bagno di Romagna FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-bagno-di-romagna
- **sito:** https://www.hmiramonti.it/
- **Google Maps:** https://maps.google.com/?cid=13523445863337177235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-bagno-di-romagna.it.html

### 2. Hotel Tosco Romagnolo - Ristorante Paolo Teverini
- **id:** `6d468c16-0edc-4950-9b62-e351d5e614b0`
- **source:** onboarding
- **slug:** `hotel-tosco-romagnolo-ristorante-paolo-teverini-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** V. del Popolo, 2, 47021 Bagno di Romagna FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tosco-romagnolo-ristorante-paolo-teverini-bagno-di-romagna
- **sito:** https://www.hoteltoscoromagnolo.it/
- **Google Maps:** https://maps.google.com/?cid=17092924746443461647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tosco-romagnolo-ristorante-paolo-teverini-bagno-di-romagna.it.html

### 3. Il Respiro del Bosco
- **id:** `209c7788-119c-4c01-8d8e-29fc5a980c33`
- **source:** onboarding
- **slug:** `il-respiro-del-bosco-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Località Ca' Banditina, 97, 47021 San Piero In Bagno FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-respiro-del-bosco-bagno-di-romagna
- **sito:** http://www.ilrespirodelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=5588128720365778909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-respiro-del-bosco-bagno-di-romagna.it.html

### 4. Locanda dei Baroni
- **id:** `23edae7d-8296-41f0-8205-f4548475e26a`
- **source:** onboarding
- **slug:** `locanda-dei-baroni-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Via di Camaldoli, 7, 52010 Camaldoli AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-dei-baroni-bagno-di-romagna
- **sito:** http://www.alberghicamaldoli.it/home/
- **Google Maps:** https://maps.google.com/?cid=397867954445434928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-dei-baroni-bagno-di-romagna.it.html

### 5. Pensione Giardino
- **id:** `61766d68-5918-4d4a-9313-969aaf119a83`
- **source:** onboarding
- **slug:** `pensione-giardino-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Via Nazionale, 15, 52014 Badia Prataglia AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-giardino-bagno-di-romagna
- **sito:** https://ilovecasentino.it/il-giardino-badia-prataglia.php
- **Google Maps:** https://maps.google.com/?cid=573032585408088381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-giardino-bagno-di-romagna.it.html

### 6. Ròseo Euroterme
- **id:** `4ac78f4c-cacf-46f5-9417-00494891a758`
- **source:** onboarding
- **slug:** `roseo-euroterme-bagno-di-romagna`
- **città:** Bagno di Romagna
- **indirizzo:** Via Lungo Savio, 2, 47021 Bagno di Romagna FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/roseo-euroterme-bagno-di-romagna
- **sito:** https://www.euroterme.com/
- **Google Maps:** https://maps.google.com/?cid=10664488154927808162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/roseo-euroterme-bagno-di-romagna.it.html

### 7. B&B Da Nonna Pina
- **id:** `798d01bd-79ca-4584-9d18-2be7b868943e`
- **source:** onboarding
- **slug:** `b-b-da-nonna-pina-bagnoli-del-trigno`
- **città:** Bagnoli del Trigno
- **indirizzo:** san giocondino, 15, 86081 Villa Canale IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-nonna-pina-bagnoli-del-trigno
- **sito:** https://timothylovestotravel.com/da-nonna-pina-agnone-italy
- **Google Maps:** https://maps.google.com/?cid=2078446419902555947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-nonna-pina-bagnoli-del-trigno.it.html

### 8. Bagnoli del Trigno
- **id:** `d046366c-0693-4824-ba2a-3b6a99dbcd69`
- **source:** onboarding
- **slug:** `bagnoli-del-trigno-bagnoli-del-trigno`
- **città:** Bagnoli del Trigno
- **indirizzo:** Via Giuseppe Nicola Rossi, 8, 86091 Bagnoli del Trigno IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bagnoli-del-trigno-bagnoli-del-trigno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4159184683185347971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bagnoli-del-trigno-bagnoli-del-trigno.it.html

### 9. Domus Hotel Resort & Spa
- **id:** `4b424df0-46e5-4ecf-9a1a-423f58567ec7`
- **source:** onboarding
- **slug:** `domus-hotel-resort-spa-bagnoli-del-trigno`
- **città:** Bagnoli del Trigno
- **indirizzo:** Variante Esterna, 86091 Bagnoli del Trigno IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-hotel-resort-spa-bagnoli-del-trigno
- **sito:** https://www.domushotelbagnoli.it/
- **Google Maps:** https://maps.google.com/?cid=10463820762732999070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-hotel-resort-spa-bagnoli-del-trigno.it.html

### 10. Nel verde di Carinci
- **id:** `963d5404-48c6-47d1-abd7-49042934490d`
- **source:** onboarding
- **slug:** `nel-verde-di-carinci-bagnoli-del-trigno`
- **città:** Bagnoli del Trigno
- **indirizzo:** Via Coniglio, 45, 86090 Indiprete IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nel-verde-di-carinci-bagnoli-del-trigno
- **sito:** http://www.nelverdedicarinci.it/
- **Google Maps:** https://maps.google.com/?cid=9960286197816182811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nel-verde-di-carinci-bagnoli-del-trigno.it.html

### 11. Corte Carezzabella
- **id:** `b2436721-d016-43e9-8585-8bc4cec75b25`
- **source:** onboarding
- **slug:** `corte-carezzabella-bagnoli-di-sopra`
- **città:** Bagnoli di Sopra
- **indirizzo:** Via Marconi Guglielmo, 752, 45030 San Martino di Venezze RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-carezzabella-bagnoli-di-sopra
- **sito:** http://www.cortecarezzabella.com/
- **Google Maps:** https://maps.google.com/?cid=17429059865525320246&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-carezzabella-bagnoli-di-sopra.it.html

### 12. Dominio di Bagnoli S.S. di Lorenzo Borletti e C.
- **id:** `fbb0db2f-59b7-4a69-b7cf-53c7d08c6b81`
- **source:** onboarding
- **slug:** `dominio-di-bagnoli-s-s-di-lorenzo-borletti-e-c-bagnoli-di-sopra`
- **città:** Bagnoli di Sopra
- **indirizzo:** Piazza Guglielmo Marconi, 63, 35023 Bagnoli di Sopra PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dominio-di-bagnoli-s-s-di-lorenzo-borletti-e-c-bagnoli-di-sopra
- **sito:** http://www.ildominiodibagnoli.it/
- **Google Maps:** https://maps.google.com/?cid=8652248122010838324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dominio-di-bagnoli-s-s-di-lorenzo-borletti-e-c-bagnoli-di-sopra.it.html

### 13. Al Campanile
- **id:** `75151f76-5695-45af-88ce-ca8fb3d91c1e`
- **source:** onboarding
- **slug:** `al-campanile-bagnoli-irpino`
- **città:** Bagnoli Irpino
- **indirizzo:** Via Michele Lenzi, 24, 83043 Bagnoli Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-campanile-bagnoli-irpino
- **sito:** http://www.alcampanilecamere.com/
- **Google Maps:** https://maps.google.com/?cid=13023333898287140378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-campanile-bagnoli-irpino.it.html

### 14. AP APARTMENT B&B
- **id:** `cbb8cfa5-ebcc-4346-95df-f4730bf3f1d8`
- **source:** onboarding
- **slug:** `ap-apartment-b-b-bagnoli-irpino`
- **città:** Bagnoli Irpino
- **indirizzo:** Vico III Bonelli, 2, 83043 Bagnoli Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ap-apartment-b-b-bagnoli-irpino
- **sito:** https://www.apbedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=3260314535005835365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ap-apartment-b-b-bagnoli-irpino.it.html

### 15. Country House " Il Papavero"
- **id:** `3b4013e5-5048-41ed-a114-556c6628abae`
- **source:** onboarding
- **slug:** `country-house-il-papavero-bagnoli-irpino`
- **città:** Bagnoli Irpino
- **indirizzo:** Contrada Quercia di Loica, 83043 Bagnoli Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-il-papavero-bagnoli-irpino
- **sito:** http://www.ilpapavero.eu/
- **Google Maps:** https://maps.google.com/?cid=17997546726117501980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-il-papavero-bagnoli-irpino.it.html

### 16. Country House Nonna Pina Di Belingo Pascal
- **id:** `0c34716c-5c22-4948-b962-f634005c8586`
- **source:** onboarding
- **slug:** `country-house-nonna-pina-di-belingo-pascal-bagnoli-irpino`
- **città:** Bagnoli Irpino
- **indirizzo:** Contrada S. Donato, 3, 83043 Bagnoli Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-nonna-pina-di-belingo-pascal-bagnoli-irpino
- **sito:** http://www.countryhousenonnapina.com/
- **Google Maps:** https://maps.google.com/?cid=14891862095442651721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-nonna-pina-di-belingo-pascal-bagnoli-irpino.it.html

### 17. Grand Hotel Grisone
- **id:** `2888e55b-e772-469b-8e57-bec37c4926f3`
- **source:** onboarding
- **slug:** `grand-hotel-grisone-acerno`
- **città:** Bagnoli Irpino
- **indirizzo:** Via Serroncelli, 46, 83043 Bagnoli Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-grisone-acerno
- **sito:** http://www.grandhotelgrisone.it/
- **Google Maps:** https://maps.google.com/?cid=8129415177347750074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-grisone-acerno.it.html

### 18. Hotel Cervialto
- **id:** `bcab7ca1-bf9d-4a08-9262-0a600289e2d6`
- **source:** onboarding
- **slug:** `hotel-cervialto-bagnoli-irpino`
- **città:** Bagnoli Irpino
- **indirizzo:** Via Serroncelli, 12, 83043 Laceno AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cervialto-bagnoli-irpino
- **sito:** https://hotel-cervialto.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=7274276421203581661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cervialto-bagnoli-irpino.it.html

### 19. Hotel ristorante La Lucciola
- **id:** `f7c6e4df-14a1-4484-85c2-d8738b4734fc`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-lucciola-bagnoli-irpino`
- **città:** Bagnoli Irpino
- **indirizzo:** Hotel ristorante La Lucciola, Via dei Prati, 2, 83043 Bagnoli Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-lucciola-bagnoli-irpino
- **sito:** http://www.hotellalucciola.eu/
- **Google Maps:** https://maps.google.com/?cid=7536623341782807514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-lucciola-bagnoli-irpino.it.html

### 20. Hotel Ristorante Locanda degli Hirpini di Rosiello Angelica
- **id:** `13f8e730-0c0b-4782-93ec-a6b90acf644d`
- **source:** onboarding
- **slug:** `hotel-ristorante-locanda-degli-hirpini-di-rosiel-bagnoli-irpino`
- **città:** Bagnoli Irpino
- **indirizzo:** Via delle Sorgenti Tronola, 3, 83043 Laceno AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-locanda-degli-hirpini-di-rosiel-bagnoli-irpino
- **sito:** http://www.lalocandadeglihirpini.it/
- **Google Maps:** https://maps.google.com/?cid=302337033488452968&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-locanda-degli-hirpini-di-rosiel-bagnoli-irpino.it.html

### 21. Relais 5 Sensi
- **id:** `e973ca95-d1cf-4dc0-ab3e-b895c2b8164f`
- **source:** onboarding
- **slug:** `relais-5-sensi-bagnoli-irpino`
- **città:** Bagnoli Irpino
- **indirizzo:** Contrada Agnolivieri, 83043 Bagnoli Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-5-sensi-bagnoli-irpino
- **sito:** https://www.facebook.com/profile.php?id=61550996949879
- **Google Maps:** https://maps.google.com/?cid=9192282445398720885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-5-sensi-bagnoli-irpino.it.html

### 22. Ristorante Locanda La Frasca
- **id:** `e3635374-d72c-4568-84ff-afe0a39f7990`
- **source:** onboarding
- **slug:** `ristorante-locanda-la-frasca-bagnoli-irpino`
- **città:** Bagnoli Irpino
- **indirizzo:** Via Serroncelli, 10, 83043 Bagnoli Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-locanda-la-frasca-bagnoli-irpino
- **sito:** http://www.locandalafrasca.com/
- **Google Maps:** https://maps.google.com/?cid=845288056627618534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-locanda-la-frasca-bagnoli-irpino.it.html

### 23. I Colori della Vita - Centro Benessere & Pernottamento
- **id:** `e98a3fb5-8b8b-451c-9c4f-0a2d54a6b3b8`
- **source:** onboarding
- **slug:** `i-colori-della-vita-centro-benessere-pernottamen-bagnolo-cremasco`
- **città:** Bagnolo Cremasco
- **indirizzo:** Via Crema, 54, 26010 Bagnolo Cremasco CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-colori-della-vita-centro-benessere-pernottamen-bagnolo-cremasco
- **sito:** http://www.icoloridellavitabenessere.it/
- **Google Maps:** https://maps.google.com/?cid=17299615949378676454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-colori-della-vita-centro-benessere-pernottamen-bagnolo-cremasco.it.html

### 24. Podere Ombrianello
- **id:** `008951b8-4937-4929-8282-e5e160066552`
- **source:** onboarding
- **slug:** `podere-ombrianello-bagnolo-cremasco`
- **città:** Bagnolo Cremasco
- **indirizzo:** Via Ombrianello, 21, 26013 Ombriano CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/podere-ombrianello-bagnolo-cremasco
- **sito:** http://www.agrihotelcrema.it/
- **Google Maps:** https://maps.google.com/?cid=7364249391722732400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/podere-ombrianello-bagnolo-cremasco.it.html

### 25. Albergo San Rocco
- **id:** `d69f7d6e-9ba1-490b-935a-0fb99544b87a`
- **source:** onboarding
- **slug:** `albergo-san-rocco-bagnolo-del-salento`
- **città:** Bagnolo del Salento
- **indirizzo:** Via Roma, 100, 73020 Bagnolo del Salento LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-san-rocco-bagnolo-del-salento
- **sito:** http://www.albergosanrocco.it/
- **Google Maps:** https://maps.google.com/?cid=12235899795602513125&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-san-rocco-bagnolo-del-salento.it.html

### 26. Antico Aranceto B&B
- **id:** `b5f6678e-c6a9-4099-85d5-36486053a9ef`
- **source:** onboarding
- **slug:** `antico-aranceto-b-b-bagnolo-del-salento`
- **città:** Bagnolo del Salento
- **indirizzo:** P.zza San Giorgio, 32, 73020 Bagnolo del Salento LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-aranceto-b-b-bagnolo-del-salento
- **sito:** http://www.anticoaranceto.it/
- **Google Maps:** https://maps.google.com/?cid=8199586973431863175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-aranceto-b-b-bagnolo-del-salento.it.html

### 27. Derentò B&B
- **id:** `9e41efdd-0ad8-43f0-951f-f8886a4df3aa`
- **source:** onboarding
- **slug:** `derento-b-b-bagnolo-del-salento`
- **città:** Bagnolo del Salento
- **indirizzo:** Via Croce Savoia, 46D, 73020 Bagnolo del Salento LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/derento-b-b-bagnolo-del-salento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14320990306758969028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/derento-b-b-bagnolo-del-salento.it.html

### 28. Il Corallo del Salento
- **id:** `a47e80ec-07a5-413b-8854-e19d668d6f32`
- **source:** onboarding
- **slug:** `il-corallo-del-salento-bagnolo-del-salento`
- **città:** Bagnolo del Salento
- **indirizzo:** Via Paolo VI, 13, 73030 Vignacastrisi LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-corallo-del-salento-bagnolo-del-salento
- **sito:** https://www.ilcorallo1.com/
- **Google Maps:** https://maps.google.com/?cid=541872824782244991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-corallo-del-salento-bagnolo-del-salento.it.html

### 29. Le Murge Del Salento B&B
- **id:** `f428cfb9-fd1f-4bef-bdf1-f0a2ff6a7115`
- **source:** onboarding
- **slug:** `le-murge-del-salento-b-b-bagnolo-del-salento`
- **città:** Bagnolo del Salento
- **indirizzo:** Via Sardegna, 13, 73020 Uggiano la Chiesa LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-murge-del-salento-b-b-bagnolo-del-salento
- **sito:** https://www.lemurgedelsalento.it/
- **Google Maps:** https://maps.google.com/?cid=4167682372868475529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-murge-del-salento-b-b-bagnolo-del-salento.it.html

### 30. Sanlu Hotel
- **id:** `fcb24d23-2383-4888-870e-fff7151f79d6`
- **source:** onboarding
- **slug:** `sanlu-hotel-bagnolo-del-salento`
- **città:** Bagnolo del Salento
- **indirizzo:** Via Provinciale Martano, 73020 Serrano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sanlu-hotel-bagnolo-del-salento
- **sito:** http://www.sanlu.it/
- **Google Maps:** https://maps.google.com/?cid=18434905561568867038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sanlu-hotel-bagnolo-del-salento.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

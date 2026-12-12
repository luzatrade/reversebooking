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

## Batch 462 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Welcome Milano Guest House
- **id:** `5562d1b7-1c70-4953-abb7-7099b6fe70ec`
- **source:** onboarding
- **slug:** `welcome-milano-guest-house-milano`
- **città:** Milano
- **indirizzo:** Via Padova, 370, 20132 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/welcome-milano-guest-house-milano
- **sito:** https://www.welcomemilanoguesthouse.it/it
- **Google Maps:** https://maps.google.com/?cid=17059758805480701044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/welcome-milano-guest-house-milano.it.html

### 2. Agriturismo Il Gelsomino Ritrovato
- **id:** `eff84035-47af-44fb-b1cb-4ff794777a14`
- **source:** onboarding
- **slug:** `agriturismo-il-gelsomino-ritrovato-milazzo`
- **città:** Milazzo
- **indirizzo:** Via Orgaz, 19, 98057 Milazzo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-gelsomino-ritrovato-milazzo
- **sito:** http://www.ilgelsominoritrovato.it/
- **Google Maps:** https://maps.google.com/?cid=7692475847889524935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-gelsomino-ritrovato-milazzo.it.html

### 3. Albergo Mendolia
- **id:** `c7ec2a84-12e7-4445-904c-6c6679a7fe0d`
- **source:** onboarding
- **slug:** `albergo-mendolia-milazzo`
- **città:** Milazzo
- **indirizzo:** Via Madonna delle Grazie, 48, 98057 Milazzo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-mendolia-milazzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3520262501579580337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-mendolia-milazzo.it.html

### 4. La Casetta B&B
- **id:** `63d8eeb8-fdd9-478b-99db-d9a954800faf`
- **source:** onboarding
- **slug:** `la-casetta-b-b-milazzo`
- **città:** Milazzo
- **indirizzo:** Via Piave, 35, 98057 Milazzo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-b-b-milazzo
- **sito:** http://lacasettabedandbreakfast.net/
- **Google Maps:** https://maps.google.com/?cid=11356980027586863613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-b-b-milazzo.it.html

### 5. B&B Villa Mery
- **id:** `8a38ef68-78ac-42a1-ab95-042cd72048c7`
- **source:** onboarding
- **slug:** `b-b-villa-mery-mileto`
- **città:** Mileto
- **indirizzo:** Località Gianmondo, 89852 Mileto VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-mery-mileto
- **sito:** https://www.bbvillamery.it/
- **Google Maps:** https://maps.google.com/?cid=4276102077018236281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-mery-mileto.it.html

### 6. Donna Melina B&B
- **id:** `393c8d96-701e-44dc-8e63-6a9c3b8e7388`
- **source:** onboarding
- **slug:** `donna-melina-b-b-mileto`
- **città:** Mileto
- **indirizzo:** Via Real Badia, 35, 89852 Mileto VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donna-melina-b-b-mileto
- **sito:** https://donna-melina.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=18339308172784986628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donna-melina-b-b-mileto.it.html

### 7. Sonia e Alessia
- **id:** `6e64884b-d849-46c7-b00a-9474f001eebf`
- **source:** onboarding
- **slug:** `sonia-e-alessia-mileto`
- **città:** Mileto
- **indirizzo:** Via Ospedale, 130, 89852 Mileto VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sonia-e-alessia-mileto
- **sito:** https://francescastraveltips.com/sonia-e-alessia-italy
- **Google Maps:** https://maps.google.com/?cid=7694026365009232205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sonia-e-alessia-mileto.it.html

### 8. Hotel La Gaietta
- **id:** `76c6d8b5-231c-4ac5-afe5-651577d058dc`
- **source:** onboarding
- **slug:** `hotel-la-gaietta-millesimo`
- **città:** Millesimo
- **indirizzo:** Piazza della Libertà, 98, 17017 Millesimo SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-gaietta-millesimo
- **sito:** https://hotel-la-gaietta.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=2850087887000756383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-gaietta-millesimo.it.html

### 9. Hotel Santa Lucia
- **id:** `1f9b59cb-66f2-4124-a64b-15727656a3fd`
- **source:** onboarding
- **slug:** `hotel-santa-lucia-minori`
- **città:** Minori
- **indirizzo:** V Alfonso Gatto, 44, 84010 Minori SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-lucia-minori
- **sito:** https://www.hotelsantalucia.it/
- **Google Maps:** https://maps.google.com/?cid=2779216224396442413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-lucia-minori.it.html

### 10. B&B La Volpe e la Luna
- **id:** `96f6bcfa-7949-426f-adee-2d6e87d098bf`
- **source:** onboarding
- **slug:** `b-b-la-volpe-e-la-luna-cartosio`
- **città:** Mioglia
- **indirizzo:** Via Dogli, 26 c, 17040 Mioglia SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-volpe-e-la-luna-cartosio
- **sito:** https://francescastraveltips.com/la-volpe-e-la-luna-italy
- **Google Maps:** https://maps.google.com/?cid=6180296192777372603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-volpe-e-la-luna-cartosio.it.html

### 11. Hotel Relais Alcova del Doge
- **id:** `76fc36d2-c23d-4c3e-b064-dda4c6ae5ad0`
- **source:** onboarding
- **slug:** `hotel-relais-alcova-del-doge-mira`
- **città:** Mira
- **indirizzo:** Via Nazionale, 39/40, 30034 Mira VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-relais-alcova-del-doge-mira
- **sito:** http://www.alcovadeldoge.it/
- **Google Maps:** https://maps.google.com/?cid=9661670203031346229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-relais-alcova-del-doge-mira.it.html

### 12. Hotel Ristorante Poppi Di Poppi Adriano & C. S.N.C.
- **id:** `e179d326-7284-4f2e-a0af-11adbaba34c5`
- **source:** onboarding
- **slug:** `hotel-ristorante-poppi-di-poppi-adriano-c-s-n-c-mira`
- **città:** Mira
- **indirizzo:** Strada Statale 309 Romea, 80, 30034 Mira VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-poppi-di-poppi-adriano-c-s-n-c-mira
- **sito:** http://hotelpoppi.com/
- **Google Maps:** https://maps.google.com/?cid=1142780823375856238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-poppi-di-poppi-adriano-c-s-n-c-mira.it.html

### 13. Hotel Riviera dei Dogi
- **id:** `40c61aae-990c-4e06-9791-9d32a7de2f81`
- **source:** onboarding
- **slug:** `hotel-riviera-dei-dogi-mira`
- **città:** Mira
- **indirizzo:** Via Don G. Minzoni, 33, 30034 Mira VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riviera-dei-dogi-mira
- **sito:** http://www.rivieradeidogi.com/
- **Google Maps:** https://maps.google.com/?cid=14934944855353063923&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riviera-dei-dogi-mira.it.html

### 14. B&B Domus D'Italia
- **id:** `ff265c28-d811-44ba-83b6-6bfecbc0d3f2`
- **source:** onboarding
- **slug:** `b-b-domus-d-italia-apice`
- **città:** Mirabella Eclano
- **indirizzo:** Contrada Pozzillo, 16, 83036 Mirabella Eclano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-d-italia-apice
- **sito:** http://b-b-domus-d-italia.org.es/
- **Google Maps:** https://maps.google.com/?cid=15956618952457841934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-d-italia-apice.it.html

### 15. B&B Relais Aeclanum
- **id:** `e13aa927-60c4-4c20-a9fa-ffeb11be3f9b`
- **source:** onboarding
- **slug:** `b-b-relais-aeclanum-apice`
- **città:** Mirabella Eclano
- **indirizzo:** Via Bosco, 53, 83036 Mirabella Eclano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-relais-aeclanum-apice
- **sito:** https://relaisaeclanum.it/
- **Google Maps:** https://maps.google.com/?cid=9740946628104248977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-relais-aeclanum-apice.it.html

### 16. Balneum Rooms & Spa
- **id:** `5d814622-2292-4a8a-a7e1-80a549ad65d1`
- **source:** onboarding
- **slug:** `balneum-rooms-spa-mirabella-eclano`
- **città:** Mirabella Eclano
- **indirizzo:** Via Capuozzo Pianopantano, 41, 83036 Mirabella Eclano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/balneum-rooms-spa-mirabella-eclano
- **sito:** https://balneumitalia.it/
- **Google Maps:** https://maps.google.com/?cid=5348875155253953522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/balneum-rooms-spa-mirabella-eclano.it.html

### 17. Bed and Breakfast La Maddalena
- **id:** `f627ef18-8327-4c14-9005-25dbf0d11427`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-maddalena-mirabella-eclano`
- **città:** Mirabella Eclano
- **indirizzo:** Via Sommito, 83036 Mirabella Eclano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-maddalena-mirabella-eclano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12906141068165235457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-maddalena-mirabella-eclano.it.html

### 18. Hotel l'Ulivo
- **id:** `09ab236f-c013-4784-b012-40af8c5edcc3`
- **source:** onboarding
- **slug:** `hotel-l-ulivo-apice`
- **città:** Mirabella Eclano
- **indirizzo:** Via Santa Caterina, 85, 83036 Mirabella Eclano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-l-ulivo-apice
- **sito:** http://www.hotellulivo.it/
- **Google Maps:** https://maps.google.com/?cid=8478587364025878800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-l-ulivo-apice.it.html

### 19. Hotel Ristorante Aeclanum
- **id:** `bb37b681-8d2a-4a28-82ea-17b8d7053336`
- **source:** onboarding
- **slug:** `hotel-ristorante-aeclanum-apice`
- **città:** Mirabella Eclano
- **indirizzo:** Via Nazionale, 32, 83036 Mirabella Eclano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-aeclanum-apice
- **sito:** https://www.hotelristoranteaeclanum.it/
- **Google Maps:** https://maps.google.com/?cid=109303474132745896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-aeclanum-apice.it.html

### 20. Mirabella Hotel Ristorante
- **id:** `4cc28bae-1f4c-412e-9404-59ae1c285256`
- **source:** onboarding
- **slug:** `mirabella-hotel-ristorante-mirabella-eclano`
- **città:** Mirabella Eclano
- **indirizzo:** Via Bosco S. Prisco, 83036 Mirabella Eclano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mirabella-hotel-ristorante-mirabella-eclano
- **sito:** https://www.mirabellahotel.it/
- **Google Maps:** https://maps.google.com/?cid=12204483724729032042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mirabella-hotel-ristorante-mirabella-eclano.it.html

### 21. Radici Resort
- **id:** `ed651eb0-26ed-42eb-8a5e-2020bc2665cd`
- **source:** onboarding
- **slug:** `radici-resort-mirabella-eclano`
- **città:** Mirabella Eclano
- **indirizzo:** Contrada Corpo di Cristo, 83036 Mirabella Eclano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/radici-resort-mirabella-eclano
- **sito:** http://www.radiciresort.com/
- **Google Maps:** https://maps.google.com/?cid=8698318530584856990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/radici-resort-mirabella-eclano.it.html

### 22. Parco degli Ulivi Ricevimenti Hotel
- **id:** `bf4d4e9f-2ee9-4f23-bcdc-5dc6274d63c8`
- **source:** onboarding
- **slug:** `parco-degli-ulivi-ricevimenti-hotel-aidone`
- **città:** Mirabella Imbaccari
- **indirizzo:** Via Vecchia Ferrovia, 95040 Mirabella Imbaccari CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parco-degli-ulivi-ricevimenti-hotel-aidone
- **sito:** https://www.parcoulivi.it/
- **Google Maps:** https://maps.google.com/?cid=4510622909359943305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parco-degli-ulivi-ricevimenti-hotel-aidone.it.html

### 23. Amoler Agriturismo
- **id:** `48975256-e049-4bcc-a5b6-5a68b447a76d`
- **source:** onboarding
- **slug:** `amoler-agriturismo-borgoricco`
- **città:** Mirano
- **indirizzo:** Via Le Basse, 29, 30035 Mirano VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amoler-agriturismo-borgoricco
- **sito:** http://www.amoler.it/
- **Google Maps:** https://maps.google.com/?cid=5306398719770276158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amoler-agriturismo-borgoricco.it.html

### 24. Park Hotel Villa Giustinian
- **id:** `ddb2b238-7536-43f2-ac0d-60a8ae801960`
- **source:** onboarding
- **slug:** `park-hotel-villa-giustinian-borgoricco`
- **città:** Mirano
- **indirizzo:** Via Miranese, 85, 30035 Mirano VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-villa-giustinian-borgoricco
- **sito:** http://www.villagiustinian.com/
- **Google Maps:** https://maps.google.com/?cid=9069704637787673048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-villa-giustinian-borgoricco.it.html

### 25. Villa Myosotis
- **id:** `3085b362-9f43-41f0-801b-2c6cd6a26db6`
- **source:** onboarding
- **slug:** `villa-myosotis-borgoricco`
- **città:** Mirano
- **indirizzo:** V. Cavin di Sala, 78, 30035 Mirano VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-myosotis-borgoricco
- **sito:** http://www.villamyosotis.com/
- **Google Maps:** https://maps.google.com/?cid=8034131894996194722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-myosotis-borgoricco.it.html

### 26. Agorà Vulcano B&B
- **id:** `9e00a83f-855f-4220-8d10-acd454addc39`
- **source:** onboarding
- **slug:** `agora-vulcano-b-b-calopezzati`
- **città:** Mirto
- **indirizzo:** Via Risorgimento, 10, 87060 Mirto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agora-vulcano-b-b-calopezzati
- **sito:** https://www.agoravulcanobeb.it/
- **Google Maps:** https://maps.google.com/?cid=5565810202519295123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agora-vulcano-b-b-calopezzati.it.html

### 27. B&B & VITA con piscina
- **id:** `8811a481-eab1-4714-8291-cf6e72e13baa`
- **source:** onboarding
- **slug:** `b-b-vita-con-piscina-bocchigliero`
- **città:** Mirto
- **indirizzo:** Via Bulgaria, 17, 87060 Mirto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vita-con-piscina-bocchigliero
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13246898183939523448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vita-con-piscina-bocchigliero.it.html

### 28. Hotel Anthony Mirto Crosia - Ristorante i sapori del mare
- **id:** `f9c55975-208c-4c02-b647-aca7bccd9636`
- **source:** onboarding
- **slug:** `hotel-anthony-mirto-crosia-ristorante-i-sapori-d-calopezzati`
- **città:** Mirto
- **indirizzo:** Via Nazionale, 169, 87060 Mirto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-anthony-mirto-crosia-ristorante-i-sapori-d-calopezzati
- **sito:** http://hotel-anthony.it/
- **Google Maps:** https://maps.google.com/?cid=5798941655431915115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-anthony-mirto-crosia-ristorante-i-sapori-d-calopezzati.it.html

### 29. Hotel Adria
- **id:** `09cf0608-26ad-4f99-8e73-0d23134327bd`
- **source:** onboarding
- **slug:** `hotel-adria-adria-3`
- **città:** Misano Adriatico
- **indirizzo:** Via Gabriele D'Annunzio, 19, 47843 Misano Adriatico RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adria-adria-3
- **sito:** https://www.hoteladriamisano.com/
- **Google Maps:** https://maps.google.com/?cid=1357740701039292907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adria-adria-3.it.html

### 30. Hotel Arno
- **id:** `1458283f-4a43-435c-aca7-4a8ff1d70a64`
- **source:** onboarding
- **slug:** `hotel-arno-armo-2`
- **città:** Misano Adriatico
- **indirizzo:** Via Sicilia, 42, 47843 Misano Adriatico RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-arno-armo-2
- **sito:** http://www.hotelarnomisano.it/
- **Google Maps:** https://maps.google.com/?cid=6808576316832735893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-arno-armo-2.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

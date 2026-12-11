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

## Batch 261 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Podere Il Sorbo
- **id:** `8b1edea1-02bb-47c2-93ab-88f71d4b7549`
- **source:** onboarding
- **slug:** `agriturismo-podere-il-sorbo-campagnatico`
- **città:** Campagnatico
- **indirizzo:** Località Granaione, 50, 58042 Granaione GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-il-sorbo-campagnatico
- **sito:** https://podereilsorbo.it/
- **Google Maps:** https://maps.google.com/?cid=7678214188926087506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-il-sorbo-campagnatico.it.html

### 2. AGRITURISMO TAMANTINO
- **id:** `f8a0a4a4-7258-415b-9305-933e471ff473`
- **source:** onboarding
- **slug:** `agriturismo-tamantino-campagnatico`
- **città:** Campagnatico
- **indirizzo:** PODERE TAMANTINO, 58042, 58042 Campagnatico GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tamantino-campagnatico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4391706573109578578&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tamantino-campagnatico.it.html

### 3. Agriturismo Villa Bellaria
- **id:** `da568acc-d737-4194-a458-b39ab6a947bd`
- **source:** onboarding
- **slug:** `agriturismo-villa-bellaria-campagnatico`
- **città:** Campagnatico
- **indirizzo:** Via dei Granai, 1, 58042 Campagnatico GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-bellaria-campagnatico
- **sito:** http://www.villabellaria.it/
- **Google Maps:** https://maps.google.com/?cid=8525915606789230958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-bellaria-campagnatico.it.html

### 4. BioAgriturismo CORTE DEGLI ULIVI - Maremma Toscana
- **id:** `13363f20-73c9-45f6-91c4-07b601bd59c9`
- **source:** onboarding
- **slug:** `bioagriturismo-corte-degli-ulivi-maremma-toscana-campagnatico`
- **città:** Campagnatico
- **indirizzo:** Strada Provinciale dello Sbirro, 58100 Roselle GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bioagriturismo-corte-degli-ulivi-maremma-toscana-campagnatico
- **sito:** https://www.cortedegliulivi.net/
- **Google Maps:** https://maps.google.com/?cid=17506265756757225962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bioagriturismo-corte-degli-ulivi-maremma-toscana-campagnatico.it.html

### 5. Castello Di Vicarello
- **id:** `c013ed90-88cb-47f5-be9a-c70ec47d5baf`
- **source:** onboarding
- **slug:** `castello-di-vicarello-campagnatico`
- **città:** Campagnatico
- **indirizzo:** Loc, Via Vicarello, 1, 58044 Poggi del Sasso GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-vicarello-campagnatico
- **sito:** http://castellodivicarello.com/
- **Google Maps:** https://maps.google.com/?cid=1717211623752810445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-vicarello-campagnatico.it.html

### 6. Guest House
- **id:** `cb13d07a-b94a-4a0f-8e7f-beebec760576`
- **source:** onboarding
- **slug:** `guest-house-campagnatico`
- **città:** Campagnatico
- **indirizzo:** Via Mazzini, 19, 58042 Campagnatico GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-campagnatico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=425964855376359149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-campagnatico.it.html

### 7. Hotel Rifugio da Giulia
- **id:** `87349ee5-8bc8-4b24-bb14-b4367972b157`
- **source:** onboarding
- **slug:** `hotel-rifugio-da-giulia-campagnatico`
- **città:** Campagnatico
- **indirizzo:** SP64, Km 2/00, 58045 Paganico GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rifugio-da-giulia-campagnatico
- **sito:** https://rifugiodagiulia.it/
- **Google Maps:** https://maps.google.com/?cid=18176411224959620535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rifugio-da-giulia-campagnatico.it.html

### 8. Locanda del glicine
- **id:** `ee829b81-d051-4668-a3fb-9eea7849b601`
- **source:** onboarding
- **slug:** `locanda-del-glicine-campagnatico`
- **città:** Campagnatico
- **indirizzo:** Piazza Garibaldi, 6, 58042 Campagnatico GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-glicine-campagnatico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9872513092037071235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-glicine-campagnatico.it.html

### 9. Locanda nel Cassero Camere
- **id:** `8a927b8b-a458-42b3-b017-2bfce81da3a5`
- **source:** onboarding
- **slug:** `locanda-nel-cassero-camere-campagnatico`
- **città:** Campagnatico
- **indirizzo:** Via del Cassero, 29, 58045 Civitella Marittima GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-nel-cassero-camere-campagnatico
- **sito:** https://www.locandanelcassero.com/
- **Google Maps:** https://maps.google.com/?cid=5327886280830626588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-nel-cassero-camere-campagnatico.it.html

### 10. Monte di Bù affittacamere
- **id:** `e037b270-4ad8-4371-9e78-aba166916611`
- **source:** onboarding
- **slug:** `monte-di-bu-affittacamere-campagnatico`
- **città:** Campagnatico
- **indirizzo:** Loc.marrucheti, Podere Monte di Bù, 76, 58042 Bagno Roselle GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monte-di-bu-affittacamere-campagnatico
- **sito:** http://www.montedibu.it/
- **Google Maps:** https://maps.google.com/?cid=18132074291324991596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monte-di-bu-affittacamere-campagnatico.it.html

### 11. PIERINIeBRUGI/AGRITURISMO BELVEDERE
- **id:** `9f52948c-3548-4312-aa28-d5d39c0905cb`
- **source:** onboarding
- **slug:** `pieriniebrugi-agriturismo-belvedere-campagnatico`
- **città:** Campagnatico
- **indirizzo:** Podere Belvedere, 12, 58042 Campagnatico GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pieriniebrugi-agriturismo-belvedere-campagnatico
- **sito:** http://www.pieriniebrugi.it/
- **Google Maps:** https://maps.google.com/?cid=17461735000419968386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pieriniebrugi-agriturismo-belvedere-campagnatico.it.html

### 12. Hotel Sporting
- **id:** `40c45881-79a8-4362-88fd-d2d4d2e1d256`
- **source:** onboarding
- **slug:** `hotel-sporting-campagnola-emilia`
- **città:** Campagnola Emilia
- **indirizzo:** Via G. Fontanesi, 2, 42012 Campagnola Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sporting-campagnola-emilia
- **sito:** https://www.nuovohotelsporting.it/
- **Google Maps:** https://maps.google.com/?cid=18392124232063305345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sporting-campagnola-emilia.it.html

### 13. Tenuta Santo Stefano - Hotel
- **id:** `83d30c4a-b7e9-4998-afc5-55d177c04c84`
- **source:** onboarding
- **slug:** `tenuta-santo-stefano-hotel-campagnola-emilia`
- **città:** Campagnola Emilia
- **indirizzo:** V. Vettigano, 26, 42012 Campagnola Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-santo-stefano-hotel-campagnola-emilia
- **sito:** http://www.tenutasantostefano.eu/
- **Google Maps:** https://maps.google.com/?cid=2305996587896533413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-santo-stefano-hotel-campagnola-emilia.it.html

### 14. B&B Domus Purpurea
- **id:** `5a17d72c-11f6-483e-b35f-8acf32974428`
- **source:** onboarding
- **slug:** `b-b-domus-purpurea-campana`
- **città:** Campana
- **indirizzo:** Piazza Duomo, snc, 87064 Rossano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-purpurea-campana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17367100702254063480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-purpurea-campana.it.html

### 15. Agriturismo Fattoria Marchesini
- **id:** `9d4e7ed2-aa3e-405a-8d71-9553012e45e8`
- **source:** onboarding
- **slug:** `agriturismo-fattoria-marchesini-campegine`
- **città:** Campegine
- **indirizzo:** Via F.lli, Via Fratelli Gennaroli, 43, 42043 Praticello RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fattoria-marchesini-campegine
- **sito:** http://www.fattoriamarchesini.it/
- **Google Maps:** https://maps.google.com/?cid=12771319797780457899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fattoria-marchesini-campegine.it.html

### 16. B&b Casa Pratina
- **id:** `6270892e-18e1-4480-96ff-4f64878023f6`
- **source:** onboarding
- **slug:** `b-b-casa-pratina-campegine`
- **città:** Campegine
- **indirizzo:** Viottolo Basso, 42040 Campegine RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-pratina-campegine
- **sito:** https://www.facebook.com/share/15w8Fhip1m/?mibextid=wwXIfr
- **Google Maps:** https://maps.google.com/?cid=2971850248702822978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-pratina-campegine.it.html

### 17. CASCINA ANTICHE TERRE
- **id:** `8f2ce140-d4d7-469c-b298-d7aab50b3e8b`
- **source:** onboarding
- **slug:** `cascina-antiche-terre-campegine`
- **città:** Campegine
- **indirizzo:** Via Giacomo Matteotti, 47, 42040 Case Cocconi RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-antiche-terre-campegine
- **sito:** https://staycentral.eu/cascina-antiche-terre-campegine/
- **Google Maps:** https://maps.google.com/?cid=13326907341629960799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-antiche-terre-campegine.it.html

### 18. Valdenza Hotel
- **id:** `22270a28-a548-4066-992d-ed838c4b8b77`
- **source:** onboarding
- **slug:** `valdenza-hotel-campegine`
- **città:** Campegine
- **indirizzo:** Via P. Nenni, 2, 42040 Caprara RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/valdenza-hotel-campegine
- **sito:** http://www.valdenzahotel.it/
- **Google Maps:** https://maps.google.com/?cid=8176484629369041883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/valdenza-hotel-campegine.it.html

### 19. Agriturismo Ristorante Pettino
- **id:** `c651137f-33f4-4f24-ad5f-76c36d0ef96f`
- **source:** onboarding
- **slug:** `agriturismo-ristorante-pettino-campello-sul-clitunno`
- **città:** Campello sul Clitunno
- **indirizzo:** Frazione Pettino, 1, 06042 Campello sul Clitunno PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ristorante-pettino-campello-sul-clitunno
- **sito:** https://www.facebook.com/agriturismoristorantepettino.it
- **Google Maps:** https://maps.google.com/?cid=6043531933031254208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ristorante-pettino-campello-sul-clitunno.it.html

### 20. Albergo Le Casaline
- **id:** `a3c79628-8173-422b-a1d3-c702ff84342f`
- **source:** onboarding
- **slug:** `albergo-le-casaline-campello-sul-clitunno`
- **città:** Campello sul Clitunno
- **indirizzo:** Campello sul Clitunno Localita' Casaline, 06042 Campello sul Clitunno PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-le-casaline-campello-sul-clitunno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10070594449274582102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-le-casaline-campello-sul-clitunno.it.html

### 21. Albergo Ristorante Benedetti
- **id:** `dae9160c-01dd-4307-98e6-6e228e8c8258`
- **source:** onboarding
- **slug:** `albergo-ristorante-benedetti-campello-sul-clitunno`
- **città:** Campello sul Clitunno
- **indirizzo:** Via Giuseppe Verdi, 32, 06042 Campello Sul Clitunno PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-benedetti-campello-sul-clitunno
- **sito:** http://www.hotelbenedetti.it/
- **Google Maps:** https://maps.google.com/?cid=5244378068583037408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-benedetti-campello-sul-clitunno.it.html

### 22. B&B Dimora Umbra al Civico 65
- **id:** `f3503361-11e3-4ebb-b52e-9dcdcffa7a20`
- **source:** onboarding
- **slug:** `b-b-dimora-umbra-al-civico-65-campello-sul-clitunno`
- **città:** Campello sul Clitunno
- **indirizzo:** Via Filippo da Campello, 65, 06042 Campello Sul Clitunno PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-umbra-al-civico-65-campello-sul-clitunno
- **sito:** https://www.alcivico65.it/
- **Google Maps:** https://maps.google.com/?cid=12907123078539461750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-umbra-al-civico-65-campello-sul-clitunno.it.html

### 23. B&b piccola parigi
- **id:** `1abc94a5-d177-4274-8665-d5ac86c12db0`
- **source:** onboarding
- **slug:** `b-b-piccola-parigi-campello-sul-clitunno`
- **città:** Campello sul Clitunno
- **indirizzo:** Corso Flaminio, 53, 06049 San Giacomo PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piccola-parigi-campello-sul-clitunno
- **sito:** https://www.bbpiccolaparigi.it/
- **Google Maps:** https://maps.google.com/?cid=6891867420526352053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piccola-parigi-campello-sul-clitunno.it.html

### 24. Bed and Breakfast "Il Giovine"
- **id:** `7c2c1adc-b70e-4823-9ad1-718c53858b85`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-giovine-campello-sul-clitunno`
- **città:** Campello sul Clitunno
- **indirizzo:** Via Plinio il Giovane, 18, 06042 Campello Sul Clitunno PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-giovine-campello-sul-clitunno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2169253634001630219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-giovine-campello-sul-clitunno.it.html

### 25. Bed and Breakfast Le Torrette
- **id:** `f2e208a4-1173-4cd6-bfc4-ef82beafcaa3`
- **source:** onboarding
- **slug:** `bed-and-breakfast-le-torrette-campello-sul-clitunno`
- **città:** Campello sul Clitunno
- **indirizzo:** Via delle Torrette, 85, 06042 Campello Sul Clitunno PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-le-torrette-campello-sul-clitunno
- **sito:** http://bed-and-breakfast-le-torrette.com/
- **Google Maps:** https://maps.google.com/?cid=11481490446440546392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-le-torrette-campello-sul-clitunno.it.html

### 26. Guest Art House Aurora GAHA
- **id:** `4df8e1fe-8eef-4e3c-beec-5cf7fa91084f`
- **source:** onboarding
- **slug:** `guest-art-house-aurora-gaha-campello-sul-clitunno`
- **città:** Campello sul Clitunno
- **indirizzo:** via, Via Flaminia, 30, 06042 Campello Sul Clitunno PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-art-house-aurora-gaha-campello-sul-clitunno
- **sito:** http://www.guestarthouseaurora.eu/
- **Google Maps:** https://maps.google.com/?cid=7283142363663342366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-art-house-aurora-gaha-campello-sul-clitunno.it.html

### 27. Il Baio Ristorante, Relais & Natural SPA
- **id:** `0baf7815-63b5-41f9-a698-d5e9d7e74f8a`
- **source:** onboarding
- **slug:** `il-baio-ristorante-relais-natural-spa-campello-sul-clitunno`
- **città:** Campello sul Clitunno
- **indirizzo:** Frazione Camporoppolo, SNC, 06049 Camporoppolo PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-baio-ristorante-relais-natural-spa-campello-sul-clitunno
- **sito:** https://www.ilbaio.com/
- **Google Maps:** https://maps.google.com/?cid=15482824406218571990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-baio-ristorante-relais-natural-spa-campello-sul-clitunno.it.html

### 28. Il Borgo delle Pampare
- **id:** `0202a219-6e5f-49b1-9ee3-754ec93d7806`
- **source:** onboarding
- **slug:** `il-borgo-delle-pampare-campello-sul-clitunno`
- **città:** Campello sul Clitunno
- **indirizzo:** Via Gabriele D'Annunzio, 13/a, 06042 Campello sul Clitunno PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-delle-pampare-campello-sul-clitunno
- **sito:** https://booking.slope.it/dbba3db1-a491-4c31-8462-261b6d2423fb
- **Google Maps:** https://maps.google.com/?cid=17915465492371462532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-delle-pampare-campello-sul-clitunno.it.html

### 29. La Tana Del Riccio
- **id:** `548a9f8c-87bf-40d2-9b41-e6a0737a307c`
- **source:** onboarding
- **slug:** `la-tana-del-riccio-campello-sul-clitunno`
- **città:** Campello sul Clitunno
- **indirizzo:** Via Semina, 10, 06049 Bazzano Inferiore PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tana-del-riccio-campello-sul-clitunno
- **sito:** https://beb.it/tanadelricciospoleto
- **Google Maps:** https://maps.google.com/?cid=13703307753685795550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tana-del-riccio-campello-sul-clitunno.it.html

### 30. Locanda Settecamini
- **id:** `8840fb90-102b-44a7-a74c-a33eb33e1a5b`
- **source:** onboarding
- **slug:** `locanda-settecamini-campello-sul-clitunno`
- **città:** Campello sul Clitunno
- **indirizzo:** Viale Settecamini, 18, 06042 Campello Sul Clitunno PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-settecamini-campello-sul-clitunno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14870982154235480851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-settecamini-campello-sul-clitunno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

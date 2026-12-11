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

## Batch 458 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Guest House Pirelli
- **id:** `0568b8ed-fd80-406f-bd0f-5a0709946216`
- **source:** onboarding
- **slug:** `guest-house-pirelli-milano`
- **città:** Milano
- **indirizzo:** Via Giovanni Battista Pirelli, 26, 20100 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-pirelli-milano
- **sito:** http://www.guesthousepirellimilano.it/
- **Google Maps:** https://maps.google.com/?cid=13072528343589898140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-pirelli-milano.it.html

### 2. Heart Hotel Milano
- **id:** `c6982629-199f-4953-a082-a42e94542bee`
- **source:** onboarding
- **slug:** `heart-hotel-milano-milano`
- **città:** Milano
- **indirizzo:** Piazzale Principessa Clotilde, 10, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/heart-hotel-milano-milano
- **sito:** https://hearthotelmilano.it/
- **Google Maps:** https://maps.google.com/?cid=16833225115567119059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/heart-hotel-milano-milano.it.html

### 3. Hemi Luxury Suites
- **id:** `84857c09-c8a4-4e2a-9bb2-520b87fbb212`
- **source:** onboarding
- **slug:** `hemi-luxury-suites-milano`
- **città:** Milano
- **indirizzo:** Corso di Porta Romana, 51, 20122 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hemi-luxury-suites-milano
- **sito:** https://www.hemisuites.it/
- **Google Maps:** https://maps.google.com/?cid=13554288065355456605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hemi-luxury-suites-milano.it.html

### 4. Holiday Inn Milano Assago
- **id:** `4cc734e9-97fc-4d2b-8b44-16a3459cc7d6`
- **source:** onboarding
- **slug:** `holiday-inn-milano-assago-milano`
- **città:** Milano
- **indirizzo:** Km, A50, 19, 20057 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-inn-milano-assago-milano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15449058869946939205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-inn-milano-assago-milano.it.html

### 5. HÕMA Spiga
- **id:** `833f8664-4909-4763-9bb8-b088cb66e21c`
- **source:** onboarding
- **slug:** `homa-spiga-milano`
- **città:** Milano
- **indirizzo:** Via della Spiga, 2, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/homa-spiga-milano
- **sito:** https://www.homaspiga.it/
- **Google Maps:** https://maps.google.com/?cid=8458956015611914130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/homa-spiga-milano.it.html

### 6. HOME BB MILANO
- **id:** `eded23a6-9191-4301-a091-883b30767de5`
- **source:** onboarding
- **slug:** `home-bb-milano-milano`
- **città:** Milano
- **indirizzo:** Via Lorenteggio, 141, 20146 Milano MI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/home-bb-milano-milano
- **sito:** http://www.homebbmilano.com/
- **Google Maps:** https://maps.google.com/?cid=5970467671769078222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/home-bb-milano-milano.it.html

### 7. Hotel Accursio
- **id:** `397c5991-1f49-45ca-a072-05ff13e69f44`
- **source:** onboarding
- **slug:** `hotel-accursio-milano`
- **città:** Milano
- **indirizzo:** Viale Certosa, 88, 20156 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-accursio-milano
- **sito:** http://www.accursiohotel.it/
- **Google Maps:** https://maps.google.com/?cid=11652224852507953397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-accursio-milano.it.html

### 8. Hotel Alessander
- **id:** `8f941476-fdfc-431f-a1af-4fc427fb2d93`
- **source:** onboarding
- **slug:** `hotel-alessander-borgo-san-giovanni`
- **città:** Milano
- **indirizzo:** Via Cortina d'Ampezzo, 17, 20139 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alessander-borgo-san-giovanni
- **sito:** https://alessander.worhot.com/
- **Google Maps:** https://maps.google.com/?cid=14248655916802646423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alessander-borgo-san-giovanni.it.html

### 9. Hotel Alga
- **id:** `4d34bd95-99d6-4e73-8d96-29bef28a99c6`
- **source:** onboarding
- **slug:** `hotel-alga-milano`
- **città:** Milano
- **indirizzo:** Via del Mare, 93, 20142 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alga-milano
- **sito:** http://www.hotelalgamilano.it/
- **Google Maps:** https://maps.google.com/?cid=16413839522584935740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alga-milano.it.html

### 10. Hotel Amico Milano Certosa
- **id:** `a1499e32-f8fe-4e95-beb2-d548fb872631`
- **source:** onboarding
- **slug:** `hotel-amico-milano-certosa-milano`
- **città:** Milano
- **indirizzo:** Via Varesina, 214, 20156 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-amico-milano-certosa-milano
- **sito:** http://www.hotelamicomilano.eu/
- **Google Maps:** https://maps.google.com/?cid=5101099688579356028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-amico-milano-certosa-milano.it.html

### 11. Hotel Andreola Central
- **id:** `2a6a8b8c-a2a0-4c6d-8119-c3288055e7ae`
- **source:** onboarding
- **slug:** `hotel-andreola-central-milano`
- **città:** Milano
- **indirizzo:** Via Domenico Scarlatti, 24, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-andreola-central-milano
- **sito:** https://www.andreolahotel.it/?partner=7517&utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness&&utm_content=Andreola
- **Google Maps:** https://maps.google.com/?cid=6679208400673980756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-andreola-central-milano.it.html

### 12. Hotel Arno
- **id:** `018bfe22-1610-4d7c-8f99-87c6f0f4e557`
- **source:** onboarding
- **slug:** `hotel-arno-armo-3`
- **città:** Milano
- **indirizzo:** Via Lazzaretto, 17/4.to piano, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-arno-armo-3
- **sito:** https://www.hotelarno.com/
- **Google Maps:** https://maps.google.com/?cid=11895963153490513422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-arno-armo-3.it.html

### 13. Hotel Avani Palazzo Moscova Milan
- **id:** `67a32d51-f8a5-4b07-b1b7-60da050abea4`
- **source:** onboarding
- **slug:** `hotel-avani-palazzo-moscova-milan-milano`
- **città:** Milano
- **indirizzo:** Viale Monte Grappa, 12b, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-avani-palazzo-moscova-milan-milano
- **sito:** https://www.avanihotels.com/en/palazzo-moscova-milan?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=16712806458536158559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-avani-palazzo-moscova-milan-milano.it.html

### 14. Hotel Bel Sit
- **id:** `d056e69f-3289-40d3-9335-47bec3a6de6e`
- **source:** onboarding
- **slug:** `hotel-bel-sit-milano`
- **città:** Milano
- **indirizzo:** Via Gallarate, 2, 20151 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bel-sit-milano
- **sito:** http://www.hotelbelsit.net/
- **Google Maps:** https://maps.google.com/?cid=9466754999214097537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bel-sit-milano.it.html

### 15. Hotel Bianca Maria Palace
- **id:** `1d1e307f-624e-42af-8878-a371c0b405ff`
- **source:** onboarding
- **slug:** `hotel-bianca-maria-palace-milano`
- **città:** Milano
- **indirizzo:** Viale Bianca Maria, 4, 20129 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bianca-maria-palace-milano
- **sito:** https://www.biancamariapalace.com/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=17378397333733775359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bianca-maria-palace-milano.it.html

### 16. Hotel Bonola
- **id:** `e674521b-9c53-437e-b6bb-2e36e08cb4eb`
- **source:** onboarding
- **slug:** `hotel-bonola-milano`
- **città:** Milano
- **indirizzo:** Via Torrazza, 15, 20151 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bonola-milano
- **sito:** https://www.hotelbonola.com/
- **Google Maps:** https://maps.google.com/?cid=4412051079596229209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bonola-milano.it.html

### 17. Hotel Brianza
- **id:** `e13941d7-ea5c-424c-a93a-79b0a2f5bca7`
- **source:** onboarding
- **slug:** `hotel-brianza-milano`
- **città:** Milano
- **indirizzo:** Via Panfilo Castaldi, 16, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brianza-milano
- **sito:** http://hotelbrianza.it/
- **Google Maps:** https://maps.google.com/?cid=3369068803815693508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brianza-milano.it.html

### 18. Hotel Brivio (Nuova Apertura 2025)
- **id:** `e479515e-e025-4388-93d2-704f5040ecf3`
- **source:** onboarding
- **slug:** `hotel-brivio-nuova-apertura-2025-brivio`
- **città:** Milano
- **indirizzo:** Via Cesare Brivio, 33, 20158 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brivio-nuova-apertura-2025-brivio
- **sito:** http://www.hotelbrivio.com/
- **Google Maps:** https://maps.google.com/?cid=15069533975611218365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brivio-nuova-apertura-2025-brivio.it.html

### 19. Hotel Brunelleschi
- **id:** `a5387277-2eb0-4a23-86bd-f53bdaf3c2b6`
- **source:** onboarding
- **slug:** `hotel-brunelleschi-milano`
- **città:** Milano
- **indirizzo:** Via Flavio Baracchini, 12, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brunelleschi-milano
- **sito:** https://hotelbrunelleschimilano.it/
- **Google Maps:** https://maps.google.com/?cid=13098817838596035343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brunelleschi-milano.it.html

### 20. Hotel Calimala Milano
- **id:** `dc1de776-9e6a-4179-a079-2668c11fcf81`
- **source:** onboarding
- **slug:** `hotel-calimala-milano-milano`
- **città:** Milano
- **indirizzo:** Via Melzo, 7, 20129 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-calimala-milano-milano
- **sito:** https://www.calimalamilano.com/
- **Google Maps:** https://maps.google.com/?cid=10005563631174901473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-calimala-milano-milano.it.html

### 21. Hotel Cavour Milano
- **id:** `4cdadb53-be10-47da-936a-8b23996e9348`
- **source:** onboarding
- **slug:** `hotel-cavour-milano-milano`
- **città:** Milano
- **indirizzo:** Via Fatebenefratelli, 21, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cavour-milano-milano
- **sito:** http://www.hotelcavour.it/
- **Google Maps:** https://maps.google.com/?cid=8626934915135050624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cavour-milano-milano.it.html

### 22. Hotel Da Vinci Milano
- **id:** `83999534-8038-473b-8fc4-3f16508450a3`
- **source:** onboarding
- **slug:** `hotel-da-vinci-milano-milano`
- **città:** Milano
- **indirizzo:** Via Senigallia, 6, 20161 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-da-vinci-milano-milano
- **sito:** https://www.hoteldavincimilano.it/
- **Google Maps:** https://maps.google.com/?cid=15587848963769824926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-da-vinci-milano-milano.it.html

### 23. Hotel Dei Cavalieri Milano Duomo
- **id:** `5f3144fe-fe8e-4c63-a4ad-7c356ea550e8`
- **source:** onboarding
- **slug:** `hotel-dei-cavalieri-milano-duomo-milano`
- **città:** Milano
- **indirizzo:** Piazza Giuseppe Missori, 1, 20123 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-cavalieri-milano-duomo-milano
- **sito:** http://www.hoteldeicavalieri.com/
- **Google Maps:** https://maps.google.com/?cid=15981953065670007087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-cavalieri-milano-duomo-milano.it.html

### 24. Hotel del Sole di Vassalli & C.
- **id:** `2a1b59db-1fbd-43bd-916e-a1acebbc6cc9`
- **source:** onboarding
- **slug:** `hotel-del-sole-di-vassalli-c-milano`
- **città:** Milano
- **indirizzo:** Via Gaspare Spontini, 6, 20131 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-sole-di-vassalli-c-milano
- **sito:** http://www.delsolehotel.com/
- **Google Maps:** https://maps.google.com/?cid=18047533948698768468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-sole-di-vassalli-c-milano.it.html

### 25. Hotel di Porta Romana
- **id:** `cc44175a-83ee-4227-9d14-e9c46d9eaa54`
- **source:** onboarding
- **slug:** `hotel-di-porta-romana-milano`
- **città:** Milano
- **indirizzo:** Via Lazzaro Papi, 18, 20135 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-di-porta-romana-milano
- **sito:** https://www.hotelportaromanamilan.com/
- **Google Maps:** https://maps.google.com/?cid=10490785822840256997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-di-porta-romana-milano.it.html

### 26. Hotel Fenice
- **id:** `a1512614-3075-4a8b-9f94-2e4375f5fd5f`
- **source:** onboarding
- **slug:** `hotel-fenice-milano`
- **città:** Milano
- **indirizzo:** Corso Buenos Aires, 2, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fenice-milano
- **sito:** https://www.hotelfenice.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=12189750906317662055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fenice-milano.it.html

### 27. Hotel Galileo
- **id:** `08a2b7c8-8ea9-4e91-af28-c3db8fcb6a5f`
- **source:** onboarding
- **slug:** `hotel-galileo-milano`
- **città:** Milano
- **indirizzo:** Corso Europa, 9, 20122 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-galileo-milano
- **sito:** https://www.hotelgalileomilano.it/
- **Google Maps:** https://maps.google.com/?cid=11725574843683052718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-galileo-milano.it.html

### 28. Hotel Gambara
- **id:** `af0eb9f8-0a59-41ff-8643-0160809353b1`
- **source:** onboarding
- **slug:** `hotel-gambara-milano`
- **città:** Milano
- **indirizzo:** Via Fra Galgario, 4, 20146 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gambara-milano
- **sito:** https://gambara.worhot.com/
- **Google Maps:** https://maps.google.com/?cid=1242094647771773003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gambara-milano.it.html

### 29. Hotel Garda
- **id:** `f8de64d5-19a9-46dd-9cb6-91a51c966209`
- **source:** onboarding
- **slug:** `hotel-garda-milano`
- **città:** Milano
- **indirizzo:** Via Napo Torriani, 21, 20124 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garda-milano
- **sito:** http://www.hotelgardamilan.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=1217139157145358015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garda-milano.it.html

### 30. Hotel Garibaldi Palace
- **id:** `8c305c86-e8b3-40c0-81fa-a6f50c01d542`
- **source:** onboarding
- **slug:** `hotel-garibaldi-palace-milano`
- **città:** Milano
- **indirizzo:** Corso Garibaldi, 68, 20121 Milano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garibaldi-palace-milano
- **sito:** http://hotelgaribaldipalace.com/
- **Google Maps:** https://maps.google.com/?cid=16103162389350413659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garibaldi-palace-milano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

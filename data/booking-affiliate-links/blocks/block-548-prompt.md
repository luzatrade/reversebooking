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

## Batch 548 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Bed & Book
- **id:** `0a94f913-d1c2-49d7-8f8c-4530e1d130ac`
- **source:** onboarding
- **slug:** `hotel-bed-book-rimini`
- **città:** Rimini
- **indirizzo:** Viale Pomezia, 16, 47924 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bed-book-rimini
- **sito:** http://hotelbedandbook.it/
- **Google Maps:** https://maps.google.com/?cid=10660208808726899436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bed-book-rimini.it.html

### 2. Hotel Bonaria sul mare
- **id:** `93546c5c-9822-4a13-b71b-341032c33563`
- **source:** onboarding
- **slug:** `hotel-bonaria-sul-mare-rimini`
- **città:** Rimini
- **indirizzo:** Viale Porto Palos, 122, 47922 Viserbella RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bonaria-sul-mare-rimini
- **sito:** https://www.expedia.it/Rimini-Hotel-HOTEL-BONARIA.h114212836.Informazioni-Hotel?chkin=2025-11-18&chkout=2025-11-19&x_pwa=1&rfrr=HSR&pwa_ts=1763450006350&referrerUrl=aHR0cHM6Ly93d3cuZXhwZWRpYS5pdC9Ib3RlbC1TZWFyY2g=&useRewards=false&rm1=a2&regionId=6025621&destination=Viserbella,%20Rimini,%20Emilia%20Romagna,%20Italia&destType=MARKET&neighborhoodId=6025621&selected=114212836&latLong=44.093591,12.528371&hotelName=Hotel%20Bonaria%20sul%20mare&sort=RECOMMENDED&top_dp=171&top_cur=EUR&gclid=Cj0KCQiArOvIBhDLARIsAPwJXOZ00sQC5haLiRgWU_NIfCH4-A7Yi16UkmWVWmRLEclN2TTJoY47XGAaAtfwEALw_wcB&semcid=IT.B.GOOGLE.BD-c-IT.HOTEL&semdtl=a118930034956.b1179839196586.g1kwd-306112037908.e1c.m1Cj0KCQiArOvIBhDLARIsAPwJXOZ00sQC5haLiRgWU_NIfCH4-A7Yi16UkmWVWmRLEclN2TTJoY47XGAaAtfwEALw_wcB.r1.c1.j19204995.k19216140.d1755525286844.h1e.i1.l1.n1.o1.p1.q1.s1expedia%20viserbella.t1.x1.f1.u1.v1.w1&userIntent=&selectedRoomType=326337963&selectedRatePlan=400854645&searchId=4b1638e5-dc08-4fac-b66e-d5bf91c4a1d6
- **Google Maps:** https://maps.google.com/?cid=17319432102746270509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bonaria-sul-mare-rimini.it.html

### 3. Hotel Card International
- **id:** `b1a5cbe8-69f4-48b7-bd20-9f0082150310`
- **source:** onboarding
- **slug:** `hotel-card-international-rimini`
- **città:** Rimini
- **indirizzo:** Via Dante Alighieri, 50, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-card-international-rimini
- **sito:** http://www.hotelcard.it/
- **Google Maps:** https://maps.google.com/?cid=14095591955707803857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-card-international-rimini.it.html

### 4. Hotel Greta B&B
- **id:** `8e84a5c4-bcc8-4c79-b948-a35898f7213a`
- **source:** onboarding
- **slug:** `hotel-greta-b-b-rimini`
- **città:** Rimini
- **indirizzo:** Viale Paolo Toscanelli, 32, 47921 Rivabella RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-greta-b-b-rimini
- **sito:** https://www.hotelgreta.it/
- **Google Maps:** https://maps.google.com/?cid=10432345907223157485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-greta-b-b-rimini.it.html

### 5. Hotel Marylise
- **id:** `1044d00f-0a0a-4306-8489-fd630559d46d`
- **source:** onboarding
- **slug:** `hotel-marylise-rimini`
- **città:** Rimini
- **indirizzo:** Viale Paolo Toscanelli, 2, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marylise-rimini
- **sito:** http://www.hotelmarylise.it/
- **Google Maps:** https://maps.google.com/?cid=2909805946053162117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marylise-rimini.it.html

### 6. Hotel Migani
- **id:** `7a2420c2-a45d-4aba-b1b7-9d8187907743`
- **source:** onboarding
- **slug:** `hotel-migani-rimini`
- **città:** Rimini
- **indirizzo:** Viale Vincenzo Monti, 7, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-migani-rimini
- **sito:** http://www.hotelmigani.it/
- **Google Maps:** https://maps.google.com/?cid=5755520629611279327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-migani-rimini.it.html

### 7. Hotel Napoleon
- **id:** `30dc25f7-1132-4121-b543-0e468198b335`
- **source:** onboarding
- **slug:** `hotel-napoleon-rimini`
- **città:** Rimini
- **indirizzo:** Piazzale Cesare Battisti, 22, 47921 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-napoleon-rimini
- **sito:** https://www.napoleonrimini.it/
- **Google Maps:** https://maps.google.com/?cid=4243010654131565253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-napoleon-rimini.it.html

### 8. Hotel New Club
- **id:** `ba4b3fe0-e4dc-4768-a7e0-3304c2820986`
- **source:** onboarding
- **slug:** `hotel-new-club-rimini`
- **città:** Rimini
- **indirizzo:** Viale Giacomo Leopardi, 2/F, 47921 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-new-club-rimini
- **sito:** http://www.newclubhotel.com/
- **Google Maps:** https://maps.google.com/?cid=12163594987476830044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-new-club-rimini.it.html

### 9. Hotel Polo
- **id:** `2e32fcfa-eafb-41a3-be79-b9c2e81b97eb`
- **source:** onboarding
- **slug:** `hotel-polo-rimini`
- **città:** Rimini
- **indirizzo:** Viale Amerigo Vespucci, 23, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-polo-rimini
- **sito:** https://www.hotelpolo.it/
- **Google Maps:** https://maps.google.com/?cid=16260518911995402952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-polo-rimini.it.html

### 10. Hotel Sorriso
- **id:** `93f818f1-85b7-4290-a5f6-4757bb45ed34`
- **source:** onboarding
- **slug:** `hotel-sorriso-rimini`
- **città:** Rimini
- **indirizzo:** Viale Trento, 7, 47923 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sorriso-rimini
- **sito:** http://www.hotelsorrisorimini.it/
- **Google Maps:** https://maps.google.com/?cid=13310506399904615055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sorriso-rimini.it.html

### 11. Hotel Sporting Rimini
- **id:** `a8980486-17a9-45bc-b43f-38684c6b39b1`
- **source:** onboarding
- **slug:** `hotel-sporting-rimini-rimini`
- **città:** Rimini
- **indirizzo:** Viale Amerigo Vespucci, 20, 47921 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sporting-rimini-rimini
- **sito:** https://www.hotelsportingrimini.com/
- **Google Maps:** https://maps.google.com/?cid=11588743280031399275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sporting-rimini-rimini.it.html

### 12. Hotel St. Pierre - 3 Stelle Rimini
- **id:** `3e8d0167-c4cb-4eb4-87af-df5f81e18b1f`
- **source:** onboarding
- **slug:** `hotel-st-pierre-3-stelle-rimini-rimini`
- **città:** Rimini
- **indirizzo:** Viale Renato Parisano, 16, 47921 Rimini RN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-st-pierre-3-stelle-rimini-rimini
- **sito:** https://www.hotel-stpierre.com/
- **Google Maps:** https://maps.google.com/?cid=8735225715623456858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-st-pierre-3-stelle-rimini-rimini.it.html

### 13. Hotel Tiberius
- **id:** `1193b7aa-31b1-4a65-8988-31694069f188`
- **source:** onboarding
- **slug:** `hotel-tiberius-rimini`
- **città:** Rimini
- **indirizzo:** Viale Cormons, 6, 47921 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tiberius-rimini
- **sito:** https://www.hoteltiberius.it/
- **Google Maps:** https://maps.google.com/?cid=7302448989133219283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tiberius-rimini.it.html

### 14. Parioli Hotel Rimini
- **id:** `81073932-d434-4fdd-b93c-920cd2af5985`
- **source:** onboarding
- **slug:** `parioli-hotel-rimini-rimini`
- **città:** Rimini
- **indirizzo:** Viale Vittorio Veneto, 14, 47921 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parioli-hotel-rimini-rimini
- **sito:** https://www.hotelpariolirimini.it/
- **Google Maps:** https://maps.google.com/?cid=4007089095692437442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parioli-hotel-rimini-rimini.it.html

### 15. Rimini Suite Hotel
- **id:** `4e79787d-f760-4178-8d2f-572bd3e863d1`
- **source:** onboarding
- **slug:** `rimini-suite-hotel-rimini`
- **città:** Rimini
- **indirizzo:** Viale XXV Marzo 1831, 19, 47922 Rivabella RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rimini-suite-hotel-rimini
- **sito:** http://www.hotelrimini4stelle.it/
- **Google Maps:** https://maps.google.com/?cid=15991914040304315288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rimini-suite-hotel-rimini.it.html

### 16. Rosabianca Hotel
- **id:** `6e02a958-20e8-49ab-bab7-011ae3f7a197`
- **source:** onboarding
- **slug:** `rosabianca-hotel-rimini`
- **città:** Rimini
- **indirizzo:** Viale Tripoli, 195, 47921 Rimini RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosabianca-hotel-rimini
- **sito:** https://www.hotelrosabiancarimini.com/
- **Google Maps:** https://maps.google.com/?cid=5995858627617851097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosabianca-hotel-rimini.it.html

### 17. LA LUNA NEL POZZO
- **id:** `fce94710-44d3-4fb0-8017-ef31db8ca859`
- **source:** onboarding
- **slug:** `la-luna-nel-pozzo-riofreddo`
- **città:** Riofreddo
- **indirizzo:** Via delle Pantane, snc, 00020 Riofreddo RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-luna-nel-pozzo-riofreddo
- **sito:** http://www.agriturismolalunanelpozzo.com/
- **Google Maps:** https://maps.google.com/?cid=6599499354230869465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-luna-nel-pozzo-riofreddo.it.html

### 18. 40º Parallelo Affittacamere/GuestHouse
- **id:** `a4b88177-565b-4dc8-b712-990e43014192`
- **source:** onboarding
- **slug:** `40-parallelo-affittacamere-guesthouse-riola-sardo`
- **città:** Riola Sardo
- **indirizzo:** Via Tiziano Vecellio, 11, 09070 Riola Sardo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/40-parallelo-affittacamere-guesthouse-riola-sardo
- **sito:** https://quarantesimoparalleloguesthouse.holiduhost.com/
- **Google Maps:** https://maps.google.com/?cid=4872414411056910660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/40-parallelo-affittacamere-guesthouse-riola-sardo.it.html

### 19. Agriturismo Bellu
- **id:** `ce5b51fd-6f98-4b36-9b51-284b7718e283`
- **source:** onboarding
- **slug:** `agriturismo-bellu-abbasanta`
- **città:** Riola Sardo
- **indirizzo:** Località Nuraghe Priogu, 09070 Riola Sardo (OR)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bellu-abbasanta
- **sito:** http://www.agriturismobellu.it/
- **Google Maps:** https://maps.google.com/?cid=15325359813089377673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bellu-abbasanta.it.html

### 20. Agriturismo Il Melograno
- **id:** `a0c5476f-9719-4f62-a516-9b5c2b034c94`
- **source:** onboarding
- **slug:** `agriturismo-il-melograno-riola-sardo`
- **città:** Riola Sardo
- **indirizzo:** Via G. Leopardi, 13, 09070 Riola Sardo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-melograno-riola-sardo
- **sito:** https://www.hotelscheck-in.com/agriturismoilmelogranosardegna/it/
- **Google Maps:** https://maps.google.com/?cid=11129583430899113030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-melograno-riola-sardo.it.html

### 21. Agriturismo S'Anea
- **id:** `54e86778-15fb-42f5-8c8e-db7ed783e676`
- **source:** onboarding
- **slug:** `agriturismo-s-anea-abbasanta`
- **città:** Riola Sardo
- **indirizzo:** Ex SP 10, Km 9+300, 09070 Loc. Parrideli, Riola Sardo (OR)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-s-anea-abbasanta
- **sito:** http://www.sanea.it/
- **Google Maps:** https://maps.google.com/?cid=13988136384073801567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-s-anea-abbasanta.it.html

### 22. B&B Rita & Renzo
- **id:** `de7ff295-db71-4b3a-a658-7f9f6dcfeccd`
- **source:** onboarding
- **slug:** `b-b-rita-renzo-riola-sardo`
- **città:** Riola Sardo
- **indirizzo:** Via Roma, 11A, 09070 Riola Sardo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rita-renzo-riola-sardo
- **sito:** http://www.bebritaerenzo.it/
- **Google Maps:** https://maps.google.com/?cid=65197420877958521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rita-renzo-riola-sardo.it.html

### 23. Gavino
- **id:** `0d8bb94b-29d3-4d58-8d2e-56b4667076a0`
- **source:** onboarding
- **slug:** `gavino-riola-sardo`
- **città:** Riola Sardo
- **indirizzo:** Via Roma, 104, 09070 Riola Sardo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gavino-riola-sardo
- **sito:** http://gavinoriolasardo.com.es/
- **Google Maps:** https://maps.google.com/?cid=1099481428084908753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gavino-riola-sardo.it.html

### 24. Hotel Lucrezia
- **id:** `1c9a2007-3119-43dd-8071-26b2eda6e206`
- **source:** onboarding
- **slug:** `hotel-lucrezia-riola-sardo`
- **città:** Riola Sardo
- **indirizzo:** Via Roma, 14, 09070 Riola Sardo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lucrezia-riola-sardo
- **sito:** http://www.hotellucrezia.com/
- **Google Maps:** https://maps.google.com/?cid=11811913102759394257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lucrezia-riola-sardo.it.html

### 25. Antico Borgo Hotel-Ristorante
- **id:** `b7527378-f16c-4d6f-a0b8-d5a5263103fe`
- **source:** onboarding
- **slug:** `antico-borgo-hotel-ristorante-riolo-terme`
- **città:** Riolo Terme
- **indirizzo:** Via Belvedere, 6, 48025 Riolo Terme RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-borgo-hotel-ristorante-riolo-terme
- **sito:** http://www.anticoborgoriolo.it/
- **Google Maps:** https://maps.google.com/?cid=5098159191324915587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-borgo-hotel-ristorante-riolo-terme.it.html

### 26. Hotel Ciclamino
- **id:** `d9abd5b9-ba28-40ac-9309-3f1df0b925b6`
- **source:** onboarding
- **slug:** `hotel-ciclamino-casalfiumanese`
- **città:** Riolo Terme
- **indirizzo:** Via Limisano, 3, 48025 Riolo Terme RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ciclamino-casalfiumanese
- **sito:** http://www.hotelciclamino.it/
- **Google Maps:** https://maps.google.com/?cid=1100470473388650179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ciclamino-casalfiumanese.it.html

### 27. Hotel Cristallo
- **id:** `5a8d3feb-0175-4c4f-9d16-584691d99bcc`
- **source:** onboarding
- **slug:** `hotel-cristallo-riolo-terme`
- **città:** Riolo Terme
- **indirizzo:** Via Firenze, 7, 48025 Riolo Terme RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristallo-riolo-terme
- **sito:** http://www.cristallohotel.eu/
- **Google Maps:** https://maps.google.com/?cid=10576365096277887305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristallo-riolo-terme.it.html

### 28. Hotel Ristorante Senio
- **id:** `821789b2-da49-417f-af05-28a0dfe853f2`
- **source:** onboarding
- **slug:** `hotel-ristorante-senio-casalfiumanese`
- **città:** Riolo Terme
- **indirizzo:** 20 Via Firenze, 48025 Riolo Terme RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-senio-casalfiumanese
- **sito:** https://www.hotelsenio.it/
- **Google Maps:** https://maps.google.com/?cid=15907098399108952507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-senio-casalfiumanese.it.html

### 29. Hotel Serena
- **id:** `57481260-820d-47a4-b656-81db2166cc56`
- **source:** onboarding
- **slug:** `hotel-serena-riolo-terme`
- **città:** Riolo Terme
- **indirizzo:** Via Firenze, 16, 48025 Riolo Terme RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-serena-riolo-terme
- **sito:** http://www.serenahotel.it/
- **Google Maps:** https://maps.google.com/?cid=17956965208275599944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-serena-riolo-terme.it.html

### 30. Zappi Cycling Hotel
- **id:** `ef79e280-e654-4081-9429-d0abc77b008f`
- **source:** onboarding
- **slug:** `zappi-cycling-hotel-casalfiumanese`
- **città:** Riolo Terme
- **indirizzo:** Via Firenze, 11, 48025 Riolo Terme RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zappi-cycling-hotel-casalfiumanese
- **sito:** http://www.zappicyclinghotel.com/
- **Google Maps:** https://maps.google.com/?cid=5853949842089614461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zappi-cycling-hotel-casalfiumanese.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

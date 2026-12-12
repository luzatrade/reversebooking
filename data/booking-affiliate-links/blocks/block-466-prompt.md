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

## Batch 466 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Ristorante Pizzeria La Palomba
- **id:** `4ce6913d-f956-459f-beda-97702b024dda`
- **source:** onboarding
- **slug:** `albergo-ristorante-pizzeria-la-palomba-barbara`
- **città:** Mondavio
- **indirizzo:** Borgo Gramsci, 13, 61040 Mondavio PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-pizzeria-la-palomba-barbara
- **sito:** http://www.lapalomba.it/
- **Google Maps:** https://maps.google.com/?cid=3201982743736168784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-pizzeria-la-palomba-barbara.it.html

### 2. Hotel Sinuessa Terme
- **id:** `aabea0e3-fd61-4c1f-9e14-e20202e8f07b`
- **source:** onboarding
- **slug:** `hotel-sinuessa-terme-mondragone`
- **città:** Mondragone
- **indirizzo:** presso Hotel Sinuessa, Via Domiziana, Km 14.600, 81037 Mondragone CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sinuessa-terme-mondragone
- **sito:** https://www.hotelsinuessaterme.com/
- **Google Maps:** https://maps.google.com/?cid=13588556322238837534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sinuessa-terme-mondragone.it.html

### 3. International Resort
- **id:** `a7a2d1d1-e3b5-4f72-9e0e-8d6556700ab7`
- **source:** onboarding
- **slug:** `international-resort-mondragone`
- **città:** Mondragone
- **indirizzo:** SS7qtr, 591, 81034 Mondragone CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/international-resort-mondragone
- **sito:** https://www.internationalresort.it/
- **Google Maps:** https://maps.google.com/?cid=1109878227541517566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/international-resort-mondragone.it.html

### 4. Societa' Agricola Tenuta Sciacca Safav Srl
- **id:** `0e04e786-48f9-4828-956b-fcdc4b8b3509`
- **source:** onboarding
- **slug:** `societa-agricola-tenuta-sciacca-safav-srl-mondragone`
- **città:** Mondragone
- **indirizzo:** Via Provinciale, 1, 81030 Mondragone CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/societa-agricola-tenuta-sciacca-safav-srl-mondragone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9787845303931501260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/societa-agricola-tenuta-sciacca-safav-srl-mondragone.it.html

### 5. B&B Cà di Bollo
- **id:** `92214fa1-185e-43cb-8572-a40c8dc5628e`
- **source:** onboarding
- **slug:** `b-b-ca-di-bollo-carro`
- **città:** Moneglia
- **indirizzo:** Località Casale, 44, 16030 Moneglia GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-di-bollo-carro
- **sito:** https://bb-c-di-bollo.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=12732674581830799886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-di-bollo-carro.it.html

### 6. b&b Perla sul Mare Moneglia
- **id:** `f1e1709e-2e68-4f30-871d-ef0dd9c7e154`
- **source:** onboarding
- **slug:** `b-b-perla-sul-mare-moneglia-carro`
- **città:** Moneglia
- **indirizzo:** Località Morteo, 103, 16030 Moneglia GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-perla-sul-mare-moneglia-carro
- **sito:** https://www.perlasulmaremoneglia.it/
- **Google Maps:** https://maps.google.com/?cid=16217921663457599965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-perla-sul-mare-moneglia-carro.it.html

### 7. Hotel Bar Corallo Moneglia
- **id:** `eb5c0b26-c1a5-4957-b16f-535abd5fc05c`
- **source:** onboarding
- **slug:** `hotel-bar-corallo-moneglia-carro`
- **città:** Moneglia
- **indirizzo:** Via Cristoforo Colombo, 20, 16030 Moneglia GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bar-corallo-moneglia-carro
- **sito:** http://www.corallomoneglia.it/
- **Google Maps:** https://maps.google.com/?cid=3534740585190611436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bar-corallo-moneglia-carro.it.html

### 8. B&B Abbadia
- **id:** `ac1af246-32a6-494c-8506-c7bd0a98123f`
- **source:** onboarding
- **slug:** `b-b-abbadia-monesiglio`
- **città:** Monesiglio
- **indirizzo:** Via G. Galliano, 7, 12077 Monesiglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-abbadia-monesiglio
- **sito:** https://abbadia.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=5613365068868256601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-abbadia-monesiglio.it.html

### 9. Boschetto AltaLanga
- **id:** `5de907e6-cb85-47e3-9777-5901f9ecf911`
- **source:** onboarding
- **slug:** `boschetto-altalanga-monesiglio`
- **città:** Monesiglio
- **indirizzo:** loc. Boschetto, n.12, 12077 Monesiglio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boschetto-altalanga-monesiglio
- **sito:** http://www.boschettoaltalanga.com/
- **Google Maps:** https://maps.google.com/?cid=3487815973958512467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boschetto-altalanga-monesiglio.it.html

### 10. Agriturismo Bianconiglio - B&B Langhe del Barolo
- **id:** `d478b39b-a34b-4bff-a7dd-d9486c0c3bbf`
- **source:** onboarding
- **slug:** `agriturismo-bianconiglio-b-b-langhe-del-barolo-monforte-d-alba`
- **città:** Monforte d'Alba
- **indirizzo:** loc. Perno 30, 12065 Monforte d'Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bianconiglio-b-b-langhe-del-barolo-monforte-d-alba
- **sito:** http://www.agriturismobianconiglio.com/
- **Google Maps:** https://maps.google.com/?cid=1826629402394197105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bianconiglio-b-b-langhe-del-barolo-monforte-d-alba.it.html

### 11. La Basiglia
- **id:** `79886266-fd0a-4462-ba53-65283a67e0fa`
- **source:** onboarding
- **slug:** `la-basiglia-monforte-d-alba`
- **città:** Monforte d'Alba
- **indirizzo:** Via Basiglia, 10, 12065 Monforte d'Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-basiglia-monforte-d-alba
- **sito:** http://www.labasiglia.com/
- **Google Maps:** https://maps.google.com/?cid=3861679355400513860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-basiglia-monforte-d-alba.it.html

### 12. Langhe Belvedere Apartment - One-Bedroom Apartment
- **id:** `f94671f3-5beb-4d50-bb7e-1061f909c0d3`
- **source:** onboarding
- **slug:** `langhe-belvedere-apartment-one-bedroom-apartment-monforte-d-alba`
- **città:** Monforte d'Alba
- **indirizzo:** 12065 Monforte d'Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/langhe-belvedere-apartment-one-bedroom-apartment-monforte-d-alba
- **sito:** https://www.bluepillow.it/search/5d27f107e24da43a581a8d19?dest=bkng&cat=House&lat=44.58626&lng=7.96477&language=it
- **Google Maps:** https://maps.google.com/?cid=13154538830414875138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/langhe-belvedere-apartment-one-bedroom-apartment-monforte-d-alba.it.html

### 13. Hotel Ristorante degli Amici
- **id:** `b668662c-be37-4dec-b720-a1700e7c68b9`
- **source:** onboarding
- **slug:** `hotel-ristorante-degli-amici-mongiana`
- **città:** Mongiana
- **indirizzo:** Via Armando Diaz, 32, 89823 Mongiana VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-degli-amici-mongiana
- **sito:** https://www.hotelristorantedegliamici.com/
- **Google Maps:** https://maps.google.com/?cid=2828909936838622726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-degli-amici-mongiana.it.html

### 14. Agriturismo "Ca' di Matt"
- **id:** `faf9eb20-c29d-4abe-9446-e79018f82d02`
- **source:** onboarding
- **slug:** `agriturismo-ca-di-matt-mongiardino-ligure`
- **città:** Mongiardino Ligure
- **indirizzo:** Cascina Valle, 1, 15060 Mongiardino Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-di-matt-mongiardino-ligure
- **sito:** https://agriturismocadimatt.it/
- **Google Maps:** https://maps.google.com/?cid=815390581442152275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-di-matt-mongiardino-ligure.it.html

### 15. Hotel Nastro Azzurro
- **id:** `3c91248f-ad0b-440b-8aeb-0da1eebc90eb`
- **source:** onboarding
- **slug:** `hotel-nastro-azzurro-monguzzo`
- **città:** Monguzzo
- **indirizzo:** Via Chiesa, 8, 22040 Monguzzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nastro-azzurro-monguzzo
- **sito:** http://www.hotelnastroazzurro.it/
- **Google Maps:** https://maps.google.com/?cid=5559873080374908557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nastro-azzurro-monguzzo.it.html

### 16. La Cavallina Azienda Agrituristica
- **id:** `ad2828e1-d76e-4aba-8f1c-4350dcbfdb75`
- **source:** onboarding
- **slug:** `la-cavallina-azienda-agrituristica-monguzzo`
- **città:** Monguzzo
- **indirizzo:** Via Cava Marna snc Incrocio con via Battisti a Merone, 22040 Monguzzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cavallina-azienda-agrituristica-monguzzo
- **sito:** http://www.agriturismolacavallina.com/
- **Google Maps:** https://maps.google.com/?cid=4596649182763196377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cavallina-azienda-agrituristica-monguzzo.it.html

### 17. Agriturismo Nonna Bettina
- **id:** `c79318e6-b724-4630-b1df-4dafefa66230`
- **source:** onboarding
- **slug:** `agriturismo-nonna-bettina-moniga-del-garda`
- **città:** Moniga del Garda
- **indirizzo:** Via Monte Tapino, 2, 25080 Moniga del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-nonna-bettina-moniga-del-garda
- **sito:** http://www.agriturnonnabettina.com/
- **Google Maps:** https://maps.google.com/?cid=10860403101558701606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-nonna-bettina-moniga-del-garda.it.html

### 18. Corte al Lago Bed & Breakfast
- **id:** `fa484c27-472d-4e5c-8a0b-8e2f9482a59b`
- **source:** onboarding
- **slug:** `corte-al-lago-bed-breakfast-moniga-del-garda`
- **città:** Moniga del Garda
- **indirizzo:** Via del Porto, 4, 25080 Moniga del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-al-lago-bed-breakfast-moniga-del-garda
- **sito:** https://www.corteallago.it/
- **Google Maps:** https://maps.google.com/?cid=8540625852791874403&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-al-lago-bed-breakfast-moniga-del-garda.it.html

### 19. LA HOME
- **id:** `3855a2ac-93b5-4d67-84d4-8296ee3bb451`
- **source:** onboarding
- **slug:** `la-home-moniga-del-garda`
- **città:** Moniga del Garda
- **indirizzo:** Via Dante Alighieri, 43, 25080 Moniga del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-home-moniga-del-garda
- **sito:** http://lahome.it/
- **Google Maps:** https://maps.google.com/?cid=1723256403511662084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-home-moniga-del-garda.it.html

### 20. Lake Garda Resort
- **id:** `d49dcd96-4d42-49fe-a4ea-ca81df5012ed`
- **source:** onboarding
- **slug:** `lake-garda-resort-moniga-del-garda`
- **città:** Moniga del Garda
- **indirizzo:** Via dei Canestrelli, 7, 25080 Moniga del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lake-garda-resort-moniga-del-garda
- **sito:** https://resortlakegarda.com/
- **Google Maps:** https://maps.google.com/?cid=7757181163214941566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lake-garda-resort-moniga-del-garda.it.html

### 21. Moniga Resort
- **id:** `36c1ac1f-074a-47ff-9ad4-bc255fa568df`
- **source:** onboarding
- **slug:** `moniga-resort-moniga-del-garda`
- **città:** Moniga del Garda
- **indirizzo:** Via dei Canestrelli, 9, 25080 Moniga del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/moniga-resort-moniga-del-garda
- **sito:** https://www.monigaresort.com/
- **Google Maps:** https://maps.google.com/?cid=17511245525953622037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/moniga-resort-moniga-del-garda.it.html

### 22. Residence Barbara
- **id:** `626d900e-4449-465c-849b-3f1d38028136`
- **source:** onboarding
- **slug:** `residence-barbara-moniga-del-garda`
- **città:** Moniga del Garda
- **indirizzo:** Via dei Riali, 14, 25080 Moniga del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-barbara-moniga-del-garda
- **sito:** http://www.residence-barbara.it/
- **Google Maps:** https://maps.google.com/?cid=12150009248708657219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-barbara-moniga-del-garda.it.html

### 23. Country HouseTenuta Terensano
- **id:** `3dd6d05a-882a-4376-ab72-206486fcbaf3`
- **source:** onboarding
- **slug:** `country-housetenuta-terensano-monleale`
- **città:** Monleale
- **indirizzo:** Corso Roma, SP100, km 4, 5, 15059 Monleale AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-housetenuta-terensano-monleale
- **sito:** https://fernandostraveltips.com/tenuta-terensano-italy
- **Google Maps:** https://maps.google.com/?cid=13560882188479616604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-housetenuta-terensano-monleale.it.html

### 24. Albergo Hotel Iscla
- **id:** `27e4550e-df01-43c6-beef-4aad08212dbd`
- **source:** onboarding
- **slug:** `albergo-hotel-iscla-aprica`
- **città:** Monno
- **indirizzo:** Via Tonale, 10, 25040 Monno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-iscla-aprica
- **sito:** https://www.hoteliscla.it/
- **Google Maps:** https://maps.google.com/?cid=2633168841644485792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-iscla-aprica.it.html

### 25. B&B Antico Ulivo
- **id:** `734097b3-0d39-4eda-acb9-fe213144ab09`
- **source:** onboarding
- **slug:** `b-b-antico-ulivo-cant`
- **città:** Monopoli
- **indirizzo:** Contrada Peroscia, 16, 70043 Monopoli BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antico-ulivo-cant
- **sito:** http://www.anticoulivo.it/
- **Google Maps:** https://maps.google.com/?cid=16642602973760089308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antico-ulivo-cant.it.html

### 26. B&B Bellavista
- **id:** `642b1384-ca11-4855-9ece-f4d1857c8a5b`
- **source:** onboarding
- **slug:** `b-b-bellavista-basic`
- **città:** Monopoli
- **indirizzo:** Via S. Vito, 11, 70043 Monopoli BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bellavista-basic
- **sito:** http://www.bellavistamonopoli.it/
- **Google Maps:** https://maps.google.com/?cid=5094627014417054235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bellavista-basic.it.html

### 27. B&B Borgo San Martino
- **id:** `9813f314-50aa-41cf-9a5b-671687c47ea0`
- **source:** onboarding
- **slug:** `b-b-borgo-san-martino-borgo-san-martino`
- **città:** Monopoli
- **indirizzo:** Vico S. Martino, 7, 70043 Monopoli BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-san-martino-borgo-san-martino
- **sito:** http://www.borgosanmartinomonopoli.it/
- **Google Maps:** https://maps.google.com/?cid=3266938757260052045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-san-martino-borgo-san-martino.it.html

### 28. B&B Salita Delle Pere
- **id:** `bc59d24e-2609-4804-b6d7-580f9b24dd52`
- **source:** onboarding
- **slug:** `b-b-salita-delle-pere-cant`
- **città:** Monopoli
- **indirizzo:** Contrada Terranova, 78, 70043 Monopoli BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-salita-delle-pere-cant
- **sito:** http://www.bebsalitadellepere.it/
- **Google Maps:** https://maps.google.com/?cid=2970426730686233242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-salita-delle-pere-cant.it.html

### 29. Mirella Charming B&B
- **id:** `3ff2aa7e-18c6-4440-9477-3154e0f76b06`
- **source:** onboarding
- **slug:** `mirella-charming-b-b-al`
- **città:** Monopoli
- **indirizzo:** c.da terranova,79 s.p. 113, km 13, 00, 70043 Monopoli BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mirella-charming-b-b-al
- **sito:** http://alberobellomirellabeb.it/
- **Google Maps:** https://maps.google.com/?cid=17652387425728451722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mirella-charming-b-b-al.it.html

### 30. Affittacamere Vivere la Ciambra
- **id:** `1266caf2-568b-4391-af32-112e8cc4c3cc`
- **source:** onboarding
- **slug:** `affittacamere-vivere-la-ciambra-monreale`
- **città:** Monreale
- **indirizzo:** Via G. Millunzi, 4, 90046 Monreale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-vivere-la-ciambra-monreale
- **sito:** http://mosaicoarte.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=9727364798372258849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-vivere-la-ciambra-monreale.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

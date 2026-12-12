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

## Batch 018 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Locanda San Giacomo
- **id:** `c7adc663-f4e3-4ef0-a6a8-7fdac1dbcffd`
- **source:** onboarding
- **slug:** `locanda-san-giacomo-agliano-terme`
- **città:** Agliano Terme
- **indirizzo:** Via Amedeo Arullani, 4, 14041 Agliano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-san-giacomo-agliano-terme
- **sito:** http://locandasangiacomo.com/index.php?lang=ita&pag=home
- **Google Maps:** https://maps.google.com/?cid=4810321610485731909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-san-giacomo-agliano-terme.it.html

### 2. Naturalmente Srl
- **id:** `f51eacc2-6884-4dec-a97e-a02f13510453`
- **source:** onboarding
- **slug:** `naturalmente-srl-agliano-terme`
- **città:** Agliano Terme
- **indirizzo:** Regione Lovetta, 17, 14041 Agliano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/naturalmente-srl-agliano-terme
- **sito:** http://www.hotel-naturalmente.it/
- **Google Maps:** https://maps.google.com/?cid=2847052169175729996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/naturalmente-srl-agliano-terme.it.html

### 3. Piemonte Country House
- **id:** `5645b381-2335-4656-86ad-f26319b9232b`
- **source:** onboarding
- **slug:** `piemonte-country-house-agliano-terme`
- **città:** Agliano Terme
- **indirizzo:** Regione Vianoce 34, 14041 Agliano Terme AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piemonte-country-house-agliano-terme
- **sito:** https://www.piemontecountryhouse.com/
- **Google Maps:** https://maps.google.com/?cid=6583094573965190536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piemonte-country-house-agliano-terme.it.html

### 4. Villa Fontana Relais Suites & Spa
- **id:** `7a4226b1-5a3d-49af-bcf9-45138e11cbfc`
- **source:** onboarding
- **slug:** `villa-fontana-relais-suites-spa-agliano-terme`
- **città:** Agliano Terme
- **indirizzo:** Via Giuseppe Mazzini, 69, 14041 Agliano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-fontana-relais-suites-spa-agliano-terme
- **sito:** http://www.villafontanaaglianoterme.it/
- **Google Maps:** https://maps.google.com/?cid=4537803056525572262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-fontana-relais-suites-spa-agliano-terme.it.html

### 5. Hotel Agorà
- **id:** `e3ebc6a4-6b67-45b4-8255-d7236a1f2d3d`
- **source:** onboarding
- **slug:** `hotel-agora-agli`
- **città:** Agliè
- **indirizzo:** Via Staffetta, 207, 80014 Lago Patria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-agora-agli
- **sito:** http://www.hotelagora.net/
- **Google Maps:** https://maps.google.com/?cid=7322017522031937830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-agora-agli.it.html

### 6. Hotel Italia
- **id:** `8b7fa2b0-e174-40f5-b72b-32de05a56ec2`
- **source:** onboarding
- **slug:** `hotel-italia-agli`
- **città:** Agliè
- **indirizzo:** Viale A. Vespucci, 3, 54100 Marina di Massa MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-agli
- **sito:** http://www.hotelitaliamarinadimassa.com/
- **Google Maps:** https://maps.google.com/?cid=10645722451557716000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-agli.it.html

### 7. HOTEL LAURA
- **id:** `4d914b59-aba8-41a0-a8d1-11c692c08a21`
- **source:** onboarding
- **slug:** `hotel-laura-agli`
- **città:** Agliè
- **indirizzo:** Via Costanziaca, 3, 30013 Ca' Ballarin VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-laura-agli
- **sito:** https://www.hotel-laura.com/?utm_source=google&utm_medium=mybusiness&utm_campaign=sito_ufficiale
- **Google Maps:** https://maps.google.com/?cid=13369319133366500149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-laura-agli.it.html

### 8. Agriturismo Lu Nodu - Trinita d'Aglutu e Vignola
- **id:** `c98d4d5b-1197-4e06-8c96-313b6c5eb29d`
- **source:** onboarding
- **slug:** `agriturismo-lu-nodu-trinita-d-aglutu-e-vignola-aglientu`
- **città:** Aglientu
- **indirizzo:** SP90, 07038 Trinità d'Agultu e Vignola OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-lu-nodu-trinita-d-aglutu-e-vignola-aglientu
- **sito:** https://agriturismolunodu.top/
- **Google Maps:** https://maps.google.com/?cid=10725165775464155976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-lu-nodu-trinita-d-aglutu-e-vignola-aglientu.it.html

### 9. Agriturismo Lu Stabbiacciu
- **id:** `358dfa5a-ec83-486a-ae4a-ab43da95d8d2`
- **source:** onboarding
- **slug:** `agriturismo-lu-stabbiacciu-aglientu`
- **città:** Aglientu
- **indirizzo:** Loc. Stabbiacciu, 391, 07020 Aglientu OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-lu-stabbiacciu-aglientu
- **sito:** http://www.lustabbiacciu.it/
- **Google Maps:** https://maps.google.com/?cid=8382317669748042809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-lu-stabbiacciu-aglientu.it.html

### 10. azienda agricola: LI PIREDDI
- **id:** `ff8334f5-f100-41b0-bf03-6d915acf42cb`
- **source:** onboarding
- **slug:** `azienda-agricola-li-pireddi-aglientu`
- **città:** Aglientu
- **indirizzo:** località SAN BIAGIO, 07020 Aglientu OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-li-pireddi-aglientu
- **sito:** http://www.lipireddi.it/
- **Google Maps:** https://maps.google.com/?cid=3383722312688093936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-li-pireddi-aglientu.it.html

### 11. B & B Rena Majore
- **id:** `68427110-5c83-4ce3-ab65-ffc1c04fa1df`
- **source:** onboarding
- **slug:** `b-b-rena-majore-aglientu`
- **città:** Aglientu
- **indirizzo:** Via Nettuno, 55, 07020 Rena Majore OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rena-majore-aglientu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9360035658239339401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rena-majore-aglientu.it.html

### 12. B&B li salcuneddi
- **id:** `36817a1a-d983-4e1c-b808-5baf54d4ca20`
- **source:** onboarding
- **slug:** `b-b-li-salcuneddi-aglientu`
- **città:** Aglientu
- **indirizzo:** B&B li salcuneddi, Li salcuneddi, 07020 Aglientu SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-li-salcuneddi-aglientu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17894544110122979785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-li-salcuneddi-aglientu.it.html

### 13. Bed and Bike Antico Mulino
- **id:** `fe4a41e7-c961-4eed-8073-c13da2950f34`
- **source:** onboarding
- **slug:** `bed-and-bike-antico-mulino-aglientu`
- **città:** Aglientu
- **indirizzo:** Via Molino, 07020 Aglientu OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-bike-antico-mulino-aglientu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18331072958145110351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-bike-antico-mulino-aglientu.it.html

### 14. Borgo dei Pescatori Resort
- **id:** `ed74d562-4008-4a37-893b-f10bcb4bd1cf`
- **source:** onboarding
- **slug:** `borgo-dei-pescatori-resort-aglientu`
- **città:** Aglientu
- **indirizzo:** Località Lu Lamoni, 07020 Vignola Mare OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-dei-pescatori-resort-aglientu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4432743267084935952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-dei-pescatori-resort-aglientu.it.html

### 15. Club Esse Gallura Beach
- **id:** `01449a8e-ca4b-42c6-8b51-262a71a25235`
- **source:** onboarding
- **slug:** `club-esse-gallura-beach-aglientu`
- **città:** Aglientu
- **indirizzo:** Str. Monti Russu, 07020 Aglientu OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/club-esse-gallura-beach-aglientu
- **sito:** https://www.clubesse.it/strutture/resort-gallura-beach-village/?partner=9682&utm_source=google&utm_medium=organic&utm_campaign=MyBusiness
- **Google Maps:** https://maps.google.com/?cid=2276971866002073860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/club-esse-gallura-beach-aglientu.it.html

### 16. Club Hotel Ragno d'Oro
- **id:** `65d18a7a-456a-4d46-bc16-f13bb90abad3`
- **source:** onboarding
- **slug:** `club-hotel-ragno-d-oro-aglientu`
- **città:** Aglientu
- **indirizzo:** SP90, 07020 Aglientu OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/club-hotel-ragno-d-oro-aglientu
- **sito:** http://www.ragnodorovignola.it/
- **Google Maps:** https://maps.google.com/?cid=16132890017423760664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/club-hotel-ragno-d-oro-aglientu.it.html

### 17. Hotel Boutique Jatika
- **id:** `c0785d8f-a19f-40a1-ba2a-ecf8a63c8e62`
- **source:** onboarding
- **slug:** `hotel-boutique-jatika-aglientu`
- **città:** Aglientu
- **indirizzo:** Via del Fiume, snc, 07020 Vignola Mare OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-boutique-jatika-aglientu
- **sito:** https://www.jatikahotel.com/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=1973477086428876114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-boutique-jatika-aglientu.it.html

### 18. Hotel Petri Marini
- **id:** `10655c3f-c94a-4c36-9d17-9f217017d135`
- **source:** onboarding
- **slug:** `hotel-petri-marini-aglientu`
- **città:** Aglientu
- **indirizzo:** Circonvallazione Vignola Mare, sn, 07020 Aglientu OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-petri-marini-aglientu
- **sito:** http://www.petrimarinihotel.com/
- **Google Maps:** https://maps.google.com/?cid=3900880654478687996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-petri-marini-aglientu.it.html

### 19. Hotel Ristorante Pizzeria La Sorgente
- **id:** `3a74d1ba-c459-44be-b192-ad2682eab929`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-la-sorgente-aglientu`
- **città:** Aglientu
- **indirizzo:** Via Romana, 2, 07020 Aglientu Tempio
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-la-sorgente-aglientu
- **sito:** http://www.hotelsorgente.com/
- **Google Maps:** https://maps.google.com/?cid=15120592079978545895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-la-sorgente-aglientu.it.html

### 20. Hotel Santa Maria
- **id:** `76839dcb-20de-4a18-9160-5de0d93cab92`
- **source:** onboarding
- **slug:** `hotel-santa-maria-aglientu`
- **città:** Aglientu
- **indirizzo:** Loc. Larinzeddu, 33H5+2F, 07020 Vignola Mare OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-maria-aglientu
- **sito:** http://www.hotelsantamariavignola.com/
- **Google Maps:** https://maps.google.com/?cid=6665520293429901022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-maria-aglientu.it.html

### 21. Il Mirto Appartamenti, Ac e Wifi, Gallura
- **id:** `48406c77-5394-4fb0-926c-cdf04598c3c0`
- **source:** onboarding
- **slug:** `il-mirto-appartamenti-ac-e-wifi-gallura-aglientu`
- **città:** Aglientu
- **indirizzo:** 07020 Lu Lamoni OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-mirto-appartamenti-ac-e-wifi-gallura-aglientu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7501309040823548760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-mirto-appartamenti-ac-e-wifi-gallura-aglientu.it.html

### 22. La Casa del Poeta
- **id:** `ecb21047-6ab0-4fa2-bd88-2f9906b727e4`
- **source:** onboarding
- **slug:** `la-casa-del-poeta-aglientu`
- **città:** Aglientu
- **indirizzo:** Lu Corru Biancu, 07020 Aglientu OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-poeta-aglientu
- **sito:** http://casadelpoeta.eu/
- **Google Maps:** https://maps.google.com/?cid=290900262056714687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-poeta-aglientu.it.html

### 23. On The Beach La Rena Beddha
- **id:** `3b5887d6-7905-42dd-b56c-b4a0be14e9ef`
- **source:** onboarding
- **slug:** `on-the-beach-la-rena-beddha-aglientu`
- **città:** Aglientu
- **indirizzo:** Via del Fiume, 34, 07020 Vignola Mare OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/on-the-beach-la-rena-beddha-aglientu
- **sito:** http://www.vignolamare.it/
- **Google Maps:** https://maps.google.com/?cid=14389407637517165826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/on-the-beach-la-rena-beddha-aglientu.it.html

### 24. Residence Baia dei Mirti
- **id:** `41dd1492-0e1c-411e-b32c-29052682ad3a`
- **source:** onboarding
- **slug:** `residence-baia-dei-mirti-aglientu`
- **città:** Aglientu
- **indirizzo:** 43FG+HM, 07020 Aglientu OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-baia-dei-mirti-aglientu
- **sito:** https://www.seatravelsardegna.it/vignola-mare/residence-baia-dei-mirti/
- **Google Maps:** https://maps.google.com/?cid=4643810465872833785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-baia-dei-mirti-aglientu.it.html

### 25. Residence Lu Lamoni Costa Nord
- **id:** `f3ca81a7-7fce-4da9-a898-463e3a4f5f6c`
- **source:** onboarding
- **slug:** `residence-lu-lamoni-costa-nord-aglientu`
- **città:** Aglientu
- **indirizzo:** Villaggio Mirice, 07020 Lu Lamoni OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-lu-lamoni-costa-nord-aglientu
- **sito:** http://www.residencelulamoni.it/
- **Google Maps:** https://maps.google.com/?cid=17702636420197528717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-lu-lamoni-costa-nord-aglientu.it.html

### 26. Résidence Pierre & Vacances Vignola Mare
- **id:** `e00709a8-e0d0-404f-b03d-32f285bb9240`
- **source:** onboarding
- **slug:** `residence-pierre-vacances-vignola-mare-aglientu`
- **città:** Aglientu
- **indirizzo:** SP90, 07020 Aglientu OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-pierre-vacances-vignola-mare-aglientu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1661571362668108133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-pierre-vacances-vignola-mare-aglientu.it.html

### 27. Sardinia Beach Apartments
- **id:** `78b420e9-477e-4d09-9deb-ebc1c3efa883`
- **source:** onboarding
- **slug:** `sardinia-beach-apartments-aglientu`
- **città:** Aglientu
- **indirizzo:** Villaggio Mirice, 07020 Lu Lamoni OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sardinia-beach-apartments-aglientu
- **sito:** https://www.sardiniabeachapartments.it/it/
- **Google Maps:** https://maps.google.com/?cid=4668280491022745382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sardinia-beach-apartments-aglientu.it.html

### 28. Villamarina
- **id:** `641370b6-ad7e-4844-b411-a366fe670aff`
- **source:** onboarding
- **slug:** `villamarina-aglientu`
- **città:** Aglientu
- **indirizzo:** Str. Naracu Nieddu, 07020 Aglientu OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villamarina-aglientu
- **sito:** http://www.relaisvillamarina.it/
- **Google Maps:** https://maps.google.com/?cid=8232406928158345938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villamarina-aglientu.it.html

### 29. Agriturismo Zennare
- **id:** `33b01186-0d8a-441f-aab2-b0be6f38aef1`
- **source:** onboarding
- **slug:** `agriturismo-zennare-agna`
- **città:** Agna
- **indirizzo:** Via Zennare, 33 30015, di Ca' Bianca VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-zennare-agna
- **sito:** http://www.zennare.it/
- **Google Maps:** https://maps.google.com/?cid=7392651334336519554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-zennare-agna.it.html

### 30. Casa Sansovino
- **id:** `8fc329a4-a38f-459e-813c-61ca144a9167`
- **source:** onboarding
- **slug:** `casa-sansovino-agna`
- **città:** Agna
- **indirizzo:** Via Jacopo Sansovino, 1, 35020 Pontecasale PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-sansovino-agna
- **sito:** http://www.casasansovino.it/
- **Google Maps:** https://maps.google.com/?cid=12825665555695546042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-sansovino-agna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

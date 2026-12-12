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

## Batch 467 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agrirelais Principe SPA
- **id:** `a027e637-5f99-476c-b730-2e8a102514b0`
- **source:** onboarding
- **slug:** `agrirelais-principe-spa-monreale`
- **città:** Monreale
- **indirizzo:** 252Q+68, 90046 Monreale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrirelais-principe-spa-monreale
- **sito:** http://www.agrirelaisprincipespa.it/
- **Google Maps:** https://maps.google.com/?cid=14383869256237694222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrirelais-principe-spa-monreale.it.html

### 2. Al Balhara Resort
- **id:** `6eccf64e-b736-4066-9e81-5f5893c88beb`
- **source:** onboarding
- **slug:** `al-balhara-resort-monreale`
- **città:** Monreale
- **indirizzo:** Via Aquino, 126, 90046 Monreale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-balhara-resort-monreale
- **sito:** http://albalhararesort.com/
- **Google Maps:** https://maps.google.com/?cid=12380953894815253133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-balhara-resort-monreale.it.html

### 3. B&B A Casa di Simona
- **id:** `9aee47dc-c288-44a4-b1c2-b8120a48b7d4`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-simona-monreale`
- **città:** Monreale
- **indirizzo:** Via Fecatello Pantuso, 6, 90046 Monreale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-simona-monreale
- **sito:** https://www.bebacasadisimona.it/
- **Google Maps:** https://maps.google.com/?cid=14773755131215506935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-simona-monreale.it.html

### 4. B&B al Giardino
- **id:** `072400cd-7ccc-4928-bba5-1956decc36e1`
- **source:** onboarding
- **slug:** `b-b-al-giardino-monreale`
- **città:** Monreale
- **indirizzo:** Via Frassinelli e Mulini, 75, 90046 Monreale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-giardino-monreale
- **sito:** http://www.bebalgiardino.it/
- **Google Maps:** https://maps.google.com/?cid=3908889606339802747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-giardino-monreale.it.html

### 5. B&B Casa Lilla
- **id:** `4c86ce23-d4a0-4d9f-803f-fa54fe693d0a`
- **source:** onboarding
- **slug:** `b-b-casa-lilla-monreale`
- **città:** Monreale
- **indirizzo:** Via A. Veneziano, 112, 90046 Monreale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-lilla-monreale
- **sito:** https://instagram.com/beb_casalilla?igshid=YmMyMTA2M2Y=
- **Google Maps:** https://maps.google.com/?cid=10340981662901985813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-lilla-monreale.it.html

### 6. B&B Casa Normanna
- **id:** `3b5a3aba-062e-4ffd-977f-cfd6d4cd2ab0`
- **source:** onboarding
- **slug:** `b-b-casa-normanna-monreale`
- **città:** Monreale
- **indirizzo:** Via Venero, 186, 90046 Monreale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-normanna-monreale
- **sito:** https://bb-casa-normanna.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=18120978822646606997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-normanna-monreale.it.html

### 7. B&b Casa Rossa di Matri srl
- **id:** `685cda80-42c4-44b5-8d22-8c8ecc032e3e`
- **source:** onboarding
- **slug:** `b-b-casa-rossa-di-matri-srl-monreale`
- **città:** Monreale
- **indirizzo:** Via Pietro Novelli, 297, 90046 Monreale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-rossa-di-matri-srl-monreale
- **sito:** http://www.bbcasarossa.com/
- **Google Maps:** https://maps.google.com/?cid=7274594560622715550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-rossa-di-matri-srl-monreale.it.html

### 8. B&B Monreale Locanda Re Ruggero
- **id:** `903e25be-45e7-408e-a880-b98b051cb4f1`
- **source:** onboarding
- **slug:** `b-b-monreale-locanda-re-ruggero-monreale`
- **città:** Monreale
- **indirizzo:** Via Arcivescovado, 9, 90046 Monreale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-monreale-locanda-re-ruggero-monreale
- **sito:** http://www.locandareruggero.it/
- **Google Maps:** https://maps.google.com/?cid=4811075439655940010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-monreale-locanda-re-ruggero-monreale.it.html

### 9. Masseria Pernice
- **id:** `238d103b-6441-477a-9120-2e5967878577`
- **source:** onboarding
- **slug:** `masseria-pernice-monreale`
- **città:** Monreale
- **indirizzo:** SP 71 km 1, 90047 Monreale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-pernice-monreale
- **sito:** http://www.masseriapernice.com/
- **Google Maps:** https://maps.google.com/?cid=2786000628086883900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-pernice-monreale.it.html

### 10. Palazzo Ducale Suites - Bed and Breakfast
- **id:** `d4a61a8b-8b8b-480b-b286-c0c9eea252d9`
- **source:** onboarding
- **slug:** `palazzo-ducale-suites-bed-and-breakfast-monreale`
- **città:** Monreale
- **indirizzo:** Via Duca degli Abruzzi, 8, 90046 Monreale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-ducale-suites-bed-and-breakfast-monreale
- **sito:** http://www.palazzoducalesuites.it/
- **Google Maps:** https://maps.google.com/?cid=8595089470940196243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-ducale-suites-bed-and-breakfast-monreale.it.html

### 11. Villa Tiziana
- **id:** `6df9beab-c7a7-4e07-a0e7-85013063560b`
- **source:** onboarding
- **slug:** `villa-tiziana-monreale`
- **città:** Monreale
- **indirizzo:** Via Ponte Parco, 17, 90046 Monreale PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-tiziana-monreale
- **sito:** https://www.villa-tiziana.it/
- **Google Maps:** https://maps.google.com/?cid=1006518356965656332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-tiziana-monreale.it.html

### 12. Villa dei Priori
- **id:** `ee20f2ad-771c-48c1-a0a6-74dfc68a7eb0`
- **source:** onboarding
- **slug:** `villa-dei-priori-ancarano`
- **città:** Monsampolo del Tronto
- **indirizzo:** Via Salaria, Km 220, 63077 Monsampolo del Tronto AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-dei-priori-ancarano
- **sito:** https://eccoci.online/villadeipriori
- **Google Maps:** https://maps.google.com/?cid=6242001724161913888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-dei-priori-ancarano.it.html

### 13. Hotel Albergo 2000 Ristorante Pizzeria Monsano- Jesi-Ancona
- **id:** `bbf55ecb-f636-4db5-afb3-5d30105f1a3f`
- **source:** onboarding
- **slug:** `hotel-albergo-2000-ristorante-pizzeria-monsano-j-monsano`
- **città:** Monsano
- **indirizzo:** Via Veneto, 1, 60030 Monsano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-2000-ristorante-pizzeria-monsano-j-monsano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7580431928002132441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-2000-ristorante-pizzeria-monsano-j-monsano.it.html

### 14. Pineta Hotel
- **id:** `49358952-e0e5-40ce-bbed-d9c04906e1c7`
- **source:** onboarding
- **slug:** `pineta-hotel-monsano`
- **città:** Monsano
- **indirizzo:** Via Cassolo, 6, 60030 Monsano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pineta-hotel-monsano
- **sito:** https://www.pinetahotel.net/
- **Google Maps:** https://maps.google.com/?cid=1821535883754436397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pineta-hotel-monsano.it.html

### 15. Affittacamere Cà Marcello
- **id:** `763d4ef9-0986-4ab2-b328-54aba2b0ccd9`
- **source:** onboarding
- **slug:** `affittacamere-ca-marcello-monselice`
- **città:** Monselice
- **indirizzo:** Via 28 Aprile 1945, 54, 35043 Monselice PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-ca-marcello-monselice
- **sito:** http://www.affittacamerecamarcello.it/
- **Google Maps:** https://maps.google.com/?cid=5646222438146310614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-ca-marcello-monselice.it.html

### 16. Affittacamere Due Mori
- **id:** `dcc58f07-c3bf-43e9-8485-73fa564f1035`
- **source:** onboarding
- **slug:** `affittacamere-due-mori-monselice`
- **città:** Monselice
- **indirizzo:** Via Giuseppe Verdi, 19, 35043 Monselice PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-due-mori-monselice
- **sito:** http://affittacamere-due-mori.com.es//
- **Google Maps:** https://maps.google.com/?cid=10545318862441684406&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-due-mori-monselice.it.html

### 17. Agriturismo Borgo Buzzaccarini Rocca di Castello
- **id:** `3701419e-9dda-410d-a68d-d1b9437d7b0e`
- **source:** onboarding
- **slug:** `agriturismo-borgo-buzzaccarini-rocca-di-castello-monselice`
- **città:** Monselice
- **indirizzo:** Via Marendole, 15, 35043 Monselice PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-buzzaccarini-rocca-di-castello-monselice
- **sito:** http://www.borgobuzzaccarini.it/
- **Google Maps:** https://maps.google.com/?cid=11906853433175537236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-buzzaccarini-rocca-di-castello-monselice.it.html

### 18. Agriturismo le Muraglie
- **id:** `5234f4f6-a4d5-406e-90a3-5d040a4735c2`
- **source:** onboarding
- **slug:** `agriturismo-le-muraglie-monselice`
- **città:** Monselice
- **indirizzo:** Via Muraglie, 21, 35043 Monselice PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-muraglie-monselice
- **sito:** https://www.agriturismolemuraglie.it/
- **Google Maps:** https://maps.google.com/?cid=9301983815288470855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-muraglie-monselice.it.html

### 19. Agriturismo San Bartolomeo Di Lucia Boetto
- **id:** `6334c9b3-5755-4793-a5b5-f0df8a3b913e`
- **source:** onboarding
- **slug:** `agriturismo-san-bartolomeo-di-lucia-boetto-monselice`
- **città:** Monselice
- **indirizzo:** Via Chiesetta, 33, 35043 Monselice PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-bartolomeo-di-lucia-boetto-monselice
- **sito:** http://agriturismosanbartolomeo.it/
- **Google Maps:** https://maps.google.com/?cid=7052938265349139172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-bartolomeo-di-lucia-boetto-monselice.it.html

### 20. Blue Dream Hotel
- **id:** `d6f987d4-ac8a-4f6a-af71-f33b0718970f`
- **source:** onboarding
- **slug:** `blue-dream-hotel-monselice`
- **città:** Monselice
- **indirizzo:** Via Orti, 7c, 35043 Monselice PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blue-dream-hotel-monselice
- **sito:** http://www.bluedreamhotel.it/
- **Google Maps:** https://maps.google.com/?cid=12127474015204037533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blue-dream-hotel-monselice.it.html

### 21. borgo sabbionara
- **id:** `aeb62de1-fd77-461e-974b-f5a283190c94`
- **source:** onboarding
- **slug:** `borgo-sabbionara-monselice`
- **città:** Monselice
- **indirizzo:** Via Cà Oddo, 32m, 35043 Monselice PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-sabbionara-monselice
- **sito:** http://www.borgosabbionara.com/
- **Google Maps:** https://maps.google.com/?cid=4412634764668248942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-sabbionara-monselice.it.html

### 22. Cà Rocca Relais
- **id:** `84b04b4f-d399-4095-9259-4b31107f9a7f`
- **source:** onboarding
- **slug:** `ca-rocca-relais-monselice`
- **città:** Monselice
- **indirizzo:** Via Basse, 2, 35043 Monselice PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-rocca-relais-monselice
- **sito:** http://www.carocca.it/
- **Google Maps:** https://maps.google.com/?cid=4027875088435848202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-rocca-relais-monselice.it.html

### 23. CA’ CINI
- **id:** `0cf327e2-6150-4b13-915b-5e943b547ee8`
- **source:** onboarding
- **slug:** `ca-cini-monselice`
- **città:** Monselice
- **indirizzo:** Via XXVIII Aprile1954, n.83, 35043 Monselice PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-cini-monselice
- **sito:** http://www.cacinipadova.it/
- **Google Maps:** https://maps.google.com/?cid=6508551973049319089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-cini-monselice.it.html

### 24. Grotta Giusti Thermal Spa Resort
- **id:** `4525cafe-2914-4530-8bf7-00b06195533b`
- **source:** onboarding
- **slug:** `grotta-giusti-thermal-spa-resort-monsummano-terme`
- **città:** Monsummano Terme
- **indirizzo:** Via della Grotta Giusti, 1411, 51015 Monsummano Terme (PT), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grotta-giusti-thermal-spa-resort-monsummano-terme
- **sito:** https://www.grottagiustispa.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Grotta%20Giusti%20Thermal%20Spa%20Resort%2043.865321%2010.835412
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grotta-giusti-thermal-spa-resort-monsummano-terme.it.html

### 25. B&B Casa Fossello
- **id:** `8ef34e7b-9399-4cf3-b565-dd5e820aa955`
- **source:** onboarding
- **slug:** `b-b-casa-fossello-bistagno`
- **città:** Montabone
- **indirizzo:** Regione Fossello, 7, 14040 Montabone AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-fossello-bistagno
- **sito:** http://casafossello.it/
- **Google Maps:** https://maps.google.com/?cid=17601270507616835975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-fossello-bistagno.it.html

### 26. Modern farm house
- **id:** `d8e02e55-ac30-4b53-887f-6ea12a19a967`
- **source:** onboarding
- **slug:** `modern-farm-house-alice-bel-colle`
- **città:** Montabone
- **indirizzo:** Via San Rocco, 14040 Montabone AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/modern-farm-house-alice-bel-colle
- **sito:** https://airbnb.com/h/montabonemodermfarmhouse
- **Google Maps:** https://maps.google.com/?cid=3076316172574295032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/modern-farm-house-alice-bel-colle.it.html

### 27. Agriturismo Cascina Vignole
- **id:** `5e30e2f2-5e5d-478b-abb8-03834d9eadfb`
- **source:** onboarding
- **slug:** `agriturismo-cascina-vignole-balangero`
- **città:** Montafia
- **indirizzo:** Via Vignole, 2, 14014 Montafia AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-vignole-balangero
- **sito:** https://cascinavignole.com/
- **Google Maps:** https://maps.google.com/?cid=13068278667823271231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-vignole-balangero.it.html

### 28. CASCINA RURAL
- **id:** `d6e5c105-51c9-448a-a137-b9b6f97648ad`
- **source:** onboarding
- **slug:** `cascina-rural-montafia`
- **città:** Montafia
- **indirizzo:** Strada Val del Serro, 2 A, 14014 Montafia AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-rural-montafia
- **sito:** http://www.cascinarural.it/
- **Google Maps:** https://maps.google.com/?cid=6075382040709051150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-rural-montafia.it.html

### 29. Stanze in Campagna: Da Alberto
- **id:** `4421f1fd-89f4-4fd4-8e3b-6455ad9eca9d`
- **source:** onboarding
- **slug:** `stanze-in-campagna-da-alberto-montafia`
- **città:** Montafia
- **indirizzo:** Via Gallareto, 14, 14014 Montafia AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stanze-in-campagna-da-alberto-montafia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14036195088479130263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stanze-in-campagna-da-alberto-montafia.it.html

### 30. Bed & Breakfast Montagano
- **id:** `8cf037f8-7a89-43ab-b032-d9baa90f24bd`
- **source:** onboarding
- **slug:** `bed-breakfast-montagano-montagano`
- **città:** Montagano
- **indirizzo:** Via Appennini, 81, 86023 Montagano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-montagano-montagano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6836225436132645939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-montagano-montagano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

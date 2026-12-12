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

## Batch 536 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Le Fioriere
- **id:** `5841b13f-a3c2-46be-9ada-a86f8ed9f233`
- **source:** onboarding
- **slug:** `hotel-le-fioriere-praiano`
- **città:** Praiano
- **indirizzo:** Via Gennaro Capriglione, 138, 84010 Praiano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-fioriere-praiano
- **sito:** http://www.lefioriere.it/
- **Google Maps:** https://maps.google.com/?cid=17151036982034355128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-fioriere-praiano.it.html

### 2. Agriturismo Cascina Tavolette
- **id:** `76e9ef24-4999-48c2-bb8c-d51f5fa76cf6`
- **source:** onboarding
- **slug:** `agriturismo-cascina-tavolette-pralboino`
- **città:** Pralboino
- **indirizzo:** SP102 Loc. Tavolette a Sera, Via per Ostiano, 25020 Pralboino BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-tavolette-pralboino
- **sito:** https://www.cascinatavolette.com/
- **Google Maps:** https://maps.google.com/?cid=16552788200120780613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-tavolette-pralboino.it.html

### 3. Hotel Salei
- **id:** `370c1856-1772-4f28-a878-7cc13dfaef69`
- **source:** onboarding
- **slug:** `hotel-salei-prali`
- **città:** Prali
- **indirizzo:** Frazione Ghigo, 10, 10060 Prali TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-salei-prali
- **sito:** http://www.hotelsalei.it/
- **Google Maps:** https://maps.google.com/?cid=14877256206523184112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-salei-prali.it.html

### 4. Rifugio Pra la Peira
- **id:** `2850ede9-e405-4d46-872c-93dac7d04d57`
- **source:** onboarding
- **slug:** `rifugio-pra-la-peira-pramollo`
- **città:** Pramollo
- **indirizzo:** località Pra la Peira, 10065 Pramollo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-pra-la-peira-pramollo
- **sito:** https://www.pralapeira.com/
- **Google Maps:** https://maps.google.com/?cid=3397393043814449274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-pra-la-peira-pramollo.it.html

### 5. Masseria Mastrangelo
- **id:** `e304ee33-1a71-4a81-a259-084f24917951`
- **source:** onboarding
- **slug:** `masseria-mastrangelo-prata-sannita`
- **città:** Prata Sannita
- **indirizzo:** via portelle, 17, 81010 Prata Sannita CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-mastrangelo-prata-sannita
- **sito:** https://www.facebook.com/masseriamastrangelo/
- **Google Maps:** https://maps.google.com/?cid=4184173671999660418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-mastrangelo-prata-sannita.it.html

### 6. B&B La Libellula
- **id:** `586f1368-11e0-4a3e-ac2b-0f459021c9bd`
- **source:** onboarding
- **slug:** `b-b-la-libellula-pratella`
- **città:** Pratella
- **indirizzo:** SP207, 1, 81010 Pratella CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-libellula-pratella
- **sito:** http://bnb-la-libellula.com.es/
- **Google Maps:** https://maps.google.com/?cid=1822174714248684767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-libellula-pratella.it.html

### 7. Albergo Il Giglio
- **id:** `491b9a61-e733-469e-9e50-92a660094714`
- **source:** onboarding
- **slug:** `albergo-il-giglio-agliana`
- **città:** Prato
- **indirizzo:** Piazza San Marco, 14, 59100 Prato PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-il-giglio-agliana
- **sito:** http://www.albergoilgiglio.it/
- **Google Maps:** https://maps.google.com/?cid=14664149544786867591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-il-giglio-agliana.it.html

### 8. Art Hotel Museo
- **id:** `5d8fec3a-d66c-4ebd-be93-8b4a9cea0747`
- **source:** onboarding
- **slug:** `art-hotel-museo-campi-bisenzio`
- **città:** Prato
- **indirizzo:** V.le della Repubblica, 289, 59100 Prato PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/art-hotel-museo-campi-bisenzio
- **sito:** https://www.arthotel-museo.it/
- **Google Maps:** https://maps.google.com/?cid=2273431641084835519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/art-hotel-museo-campi-bisenzio.it.html

### 9. B&B HOTEL Prato City Center
- **id:** `0e852138-cce6-4987-97ee-281c265f2d64`
- **source:** onboarding
- **slug:** `b-b-hotel-prato-city-center-calenzano`
- **città:** Prato
- **indirizzo:** Via Bettino, 4, 59100 Prato PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-prato-city-center-calenzano
- **sito:** https://www.hotel-bb.com/it/hotel/prato-city-center?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=14779121208436831601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-prato-city-center-calenzano.it.html

### 10. Hotel Albergo Giugni
- **id:** `4574774e-ca40-4305-be92-87d2059bc67c`
- **source:** onboarding
- **slug:** `hotel-albergo-giugni-agliana`
- **città:** Prato
- **indirizzo:** Via dei Migliorati, 3, 59100 Prato PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-giugni-agliana
- **sito:** https://www.hotelitalian.com/albergo-giugni/
- **Google Maps:** https://maps.google.com/?cid=1837955371968723244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-giugni-agliana.it.html

### 11. Hotel Datini
- **id:** `90668a09-eb18-4d6c-965c-adbf5674db1c`
- **source:** onboarding
- **slug:** `hotel-datini-campi-bisenzio`
- **città:** Prato
- **indirizzo:** Viale Guglielmo Marconi, 80, 59100 Prato PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-datini-campi-bisenzio
- **sito:** http://www.hoteldatini.com/
- **Google Maps:** https://maps.google.com/?cid=15494144501581888440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-datini-campi-bisenzio.it.html

### 12. Hotel Toscana
- **id:** `860a0619-313e-4a23-9e2e-79a1cc4eea3c`
- **source:** onboarding
- **slug:** `hotel-toscana-agliana`
- **città:** Prato
- **indirizzo:** Piazza Giovanni Ciardi, 3, 59100 Prato PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-toscana-agliana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4857140393743778588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-toscana-agliana.it.html

### 13. La Rugea - Le Spighe Resort
- **id:** `fef5a73d-b1dc-4d6a-83cd-66355e05827f`
- **source:** onboarding
- **slug:** `la-rugea-le-spighe-resort-campi-bisenzio`
- **città:** Prato
- **indirizzo:** Via della Rugea, 9 Via della Rugea, 11, Via della Rugea, 13, 59100 Prato PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rugea-le-spighe-resort-campi-bisenzio
- **sito:** https://www.larugealespighe.com/
- **Google Maps:** https://maps.google.com/?cid=14307484706342473058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rugea-le-spighe-resort-campi-bisenzio.it.html

### 14. Albergo Moretto
- **id:** `c2562d53-dd9a-4a26-809a-8c89905edb98`
- **source:** onboarding
- **slug:** `albergo-moretto-pratola-peligna`
- **città:** Pratola Peligna
- **indirizzo:** Via Nazario Sauro, 100, 67035 Pratola Peligna AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-moretto-pratola-peligna
- **sito:** https://albergo-moretto.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=3201840227721259699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-moretto-pratola-peligna.it.html

### 15. La Villa
- **id:** `7558555a-61e0-4382-a9dd-9c49bd61c952`
- **source:** onboarding
- **slug:** `la-villa-pratola-peligna`
- **città:** Pratola Peligna
- **indirizzo:** Via Giuseppe di Loreto, 6, 67035 Pratola Peligna AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villa-pratola-peligna
- **sito:** http://www.lavillaelacasetta.it/
- **Google Maps:** https://maps.google.com/?cid=14192473272732093266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villa-pratola-peligna.it.html

### 16. QC Terme Monte Bianco
- **id:** `2cf11cd9-5c11-4ea6-abbd-58a42806068a`
- **source:** onboarding
- **slug:** `qc-terme-monte-bianco-pre-saint-didier`
- **città:** Pré-Saint-Didier
- **indirizzo:** Route Mont Blanc, 28, 11010 Palleusieux, Pré-Saint-Didier (AO), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/qc-terme-monte-bianco-pre-saint-didier
- **sito:** https://www.qcterme.com/en/qc-monte-bianco-spa-resort
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=QC%20Terme%20Monte%20Bianco%2045.795112%206.963401
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/qc-terme-monte-bianco-pre-saint-didier.it.html

### 17. Agritur Scoiattolo
- **id:** `6e9132a7-118c-4a64-9643-adc44ca7ecff`
- **source:** onboarding
- **slug:** `agritur-scoiattolo-predaia`
- **città:** Predaia
- **indirizzo:** Via Inama, 10, 38012 Predaia TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-scoiattolo-predaia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9318644334007083846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-scoiattolo-predaia.it.html

### 18. Stop
- **id:** `798fa5b1-8992-4a3f-8791-7a79dff0ffe9`
- **source:** onboarding
- **slug:** `stop-adro`
- **città:** Predore
- **indirizzo:** Via Sarnico, 94, 24060 Predore BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stop-adro
- **sito:** http://mchotelakeiseo.it/
- **Google Maps:** https://maps.google.com/?cid=10631825813883231719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stop-adro.it.html

### 19. Ristorante Hotel Villa Magnolia Predosa
- **id:** `a9dd403a-d02a-438d-8c3b-6ac8024a1dcd`
- **source:** onboarding
- **slug:** `ristorante-hotel-villa-magnolia-predosa-predosa`
- **città:** Predosa
- **indirizzo:** Via Ovada, 111, 15077 Predosa AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-villa-magnolia-predosa-predosa
- **sito:** https://m.facebook.com/Hotel-Ristorante-Villa-Magnolia-162688277180529/
- **Google Maps:** https://maps.google.com/?cid=2234281069608046922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-villa-magnolia-predosa-predosa.it.html

### 20. B&B Ca' Rina
- **id:** `abf6e425-14e7-4555-8f4e-1750545f0fb4`
- **source:** onboarding
- **slug:** `b-b-ca-rina-preganziol`
- **città:** Preganziol
- **indirizzo:** Via Tagliamento, 2F, 31022 Preganziol TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-rina-preganziol
- **sito:** http://www.bebcarina.it/
- **Google Maps:** https://maps.google.com/?cid=11657697260430710363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-rina-preganziol.it.html

### 21. Civico 493 bed&breakfast
- **id:** `4b55027c-a44e-4b2d-97ac-fa9cacb9d1ba`
- **source:** onboarding
- **slug:** `civico-493-bed-breakfast-preganziol`
- **città:** Preganziol
- **indirizzo:** Via Baratta Vecchia, 49, 31022 Preganziol TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico-493-bed-breakfast-preganziol
- **sito:** https://civico-493-bedbreakfast.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=7986198300650572767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico-493-bed-breakfast-preganziol.it.html

### 22. Hotel Magnolia
- **id:** `353b888e-fb08-40fb-ad55-17c4c8cfe80e`
- **source:** onboarding
- **slug:** `hotel-magnolia-preganziol`
- **città:** Preganziol
- **indirizzo:** Str. Terraglio, 136/2, 31022 Preganziol TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-magnolia-preganziol
- **sito:** http://www.magnoliahotel.it/
- **Google Maps:** https://maps.google.com/?cid=14903141637058720299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-magnolia-preganziol.it.html

### 23. Villa Pace Park Hotel Bolognese
- **id:** `49599ec1-7630-4ca4-8060-74927d80aab0`
- **source:** onboarding
- **slug:** `villa-pace-park-hotel-bolognese-preganziol`
- **città:** Preganziol
- **indirizzo:** Str. Terraglio, 175, 31022 Preganziol TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-pace-park-hotel-bolognese-preganziol
- **sito:** https://www.hotelbolognese.com/
- **Google Maps:** https://maps.google.com/?cid=13294892056165313383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-pace-park-hotel-bolognese-preganziol.it.html

### 24. B&B La Tartaruga Srl
- **id:** `c254e47e-274f-40e5-a476-1694683cea00`
- **source:** onboarding
- **slug:** `b-b-la-tartaruga-srl-pregnana-milanese`
- **città:** Pregnana Milanese
- **indirizzo:** Largo Roma, 17, 20006 Pregnana Milanese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-tartaruga-srl-pregnana-milanese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1938130711454096572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-tartaruga-srl-pregnana-milanese.it.html

### 25. Monica Hotel Fiera
- **id:** `ddff8286-ebe9-44da-8076-85c45801d157`
- **source:** onboarding
- **slug:** `monica-hotel-fiera-pregnana-milanese`
- **città:** Pregnana Milanese
- **indirizzo:** Via Olivetti, 1/3, 20006 Pregnana Milanese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monica-hotel-fiera-pregnana-milanese
- **sito:** http://www.monicahotelfiera.com/
- **Google Maps:** https://maps.google.com/?cid=3582751654239985535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monica-hotel-fiera-pregnana-milanese.it.html

### 26. soggiorni al casolare
- **id:** `feb96459-45c6-42b3-93bb-0fefa6c5c14a`
- **source:** onboarding
- **slug:** `soggiorni-al-casolare-pregnana-milanese`
- **città:** Pregnana Milanese
- **indirizzo:** Via Cornaredo, 21, 20006 Pregnana Milanese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/soggiorni-al-casolare-pregnana-milanese
- **sito:** https://rhospitality.it/
- **Google Maps:** https://maps.google.com/?cid=8983153775554821583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/soggiorni-al-casolare-pregnana-milanese.it.html

### 27. Hotel Moderno
- **id:** `8021285f-7dc2-42ca-8dce-dccefe0f8656`
- **source:** onboarding
- **slug:** `hotel-moderno-premeno`
- **città:** Premeno
- **indirizzo:** Via Cesira Tresoldi Lorini, 1, 28818 Premeno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-moderno-premeno
- **sito:** http://www.hotelmoderno.biz/
- **Google Maps:** https://maps.google.com/?cid=8211900133206125602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-moderno-premeno.it.html

### 28. Hotel Villa Rosy
- **id:** `4572805f-ee4e-4419-9773-bae532cfba0c`
- **source:** onboarding
- **slug:** `hotel-villa-rosy-premeno`
- **città:** Premeno
- **indirizzo:** VIA LAURO, 1, 28818 Premeno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-rosy-premeno
- **sito:** https://www.hotelvillarosy.com/
- **Google Maps:** https://maps.google.com/?cid=13420885326137953669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-rosy-premeno.it.html

### 29. Albergo Hotel Monte Giove
- **id:** `a058c493-39d7-4ed3-b9cf-a122b564d03e`
- **source:** onboarding
- **slug:** `albergo-hotel-monte-giove-premia`
- **città:** Premia
- **indirizzo:** Frazione Cadarese, 31, 28866 Premia VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-monte-giove-premia
- **sito:** https://www.hotelmontegiove.com/
- **Google Maps:** https://maps.google.com/?cid=14038338289154176879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-monte-giove-premia.it.html

### 30. Albergo Ristorante Minoli
- **id:** `86f5f7d7-0440-4e75-b6f2-9d4ef70be90f`
- **source:** onboarding
- **slug:** `albergo-ristorante-minoli-premia`
- **città:** Premia
- **indirizzo:** Via Provinciale, 41, 28866 Premia VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-minoli-premia
- **sito:** http://www.alberghiminoli.it/
- **Google Maps:** https://maps.google.com/?cid=2543894370624503137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-minoli-premia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

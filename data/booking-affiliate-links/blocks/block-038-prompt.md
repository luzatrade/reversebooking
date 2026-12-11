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

## Batch 038 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed and Breakfast Ca d' Pinin
- **id:** `9d2fbb2d-8197-47e8-b61f-781aea7b4667`
- **source:** onboarding
- **slug:** `bed-and-breakfast-ca-d-pinin-albugnano`
- **città:** Albugnano
- **indirizzo:** Località Sant Emiliano, 15, 14022 Albugnano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-ca-d-pinin-albugnano
- **sito:** http://www.bbcadpinin.it/
- **Google Maps:** https://maps.google.com/?cid=14064984474374033159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-ca-d-pinin-albugnano.it.html

### 2. Ca'Mariuccia Agriturismo biologico
- **id:** `e5bb79ad-a822-4204-bdfb-c94baeb8eeff`
- **source:** onboarding
- **slug:** `ca-mariuccia-agriturismo-biologico-albugnano`
- **città:** Albugnano
- **indirizzo:** Località Sant Emiliano, 14022 Albugnano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-mariuccia-agriturismo-biologico-albugnano
- **sito:** http://www.camariuccia.it/
- **Google Maps:** https://maps.google.com/?cid=8180087657791884078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-mariuccia-agriturismo-biologico-albugnano.it.html

### 3. La Casa di Neh B&B
- **id:** `dbf1f93a-508a-4902-8c4c-934496cbadb8`
- **source:** onboarding
- **slug:** `la-casa-di-neh-b-b-albugnano`
- **città:** Albugnano
- **indirizzo:** Tetti Allasio, 26, 10090 Tetti Alassio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-neh-b-b-albugnano
- **sito:** https://www.facebook.com/LacasadiNeh/
- **Google Maps:** https://maps.google.com/?cid=1713017528634515766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-neh-b-b-albugnano.it.html

### 4. B&B Eclipse
- **id:** `50aa451b-320c-49eb-8e2e-3f43fc524b4d`
- **source:** onboarding
- **slug:** `b-b-eclipse-albuzzano`
- **città:** Albuzzano
- **indirizzo:** Via Raffaello Sanzio, 15, 27010 Albuzzano PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-eclipse-albuzzano
- **sito:** https://eclipse-bb.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=13494271004182832975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-eclipse-albuzzano.it.html

### 5. B&B Il Pettirosso
- **id:** `25f3d7d6-9aba-482a-9abc-cc17a832f82d`
- **source:** onboarding
- **slug:** `b-b-il-pettirosso-albuzzano`
- **città:** Albuzzano
- **indirizzo:** Corso Partigiani, 34, 27012 Certosa di Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-pettirosso-albuzzano
- **sito:** http://ilpettirossobb.com/
- **Google Maps:** https://maps.google.com/?cid=17574840571083444002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-pettirosso-albuzzano.it.html

### 6. B&B Paola e Francesco miglior prezzo/qualità CIN IT018137C1UV3UL8KZ
- **id:** `15861b7b-e01f-4621-b1fb-44e8677bc27d`
- **source:** onboarding
- **slug:** `b-b-paola-e-francesco-miglior-prezzo-qualita-cin-albuzzano`
- **città:** Albuzzano
- **indirizzo:** Via Gramsci, 50, 27028 Loc. Bivio Cava, PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-paola-e-francesco-miglior-prezzo-qualita-cin-albuzzano
- **sito:** https://www.paolaefrancescobedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=8382195578989163770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-paola-e-francesco-miglior-prezzo-qualita-cin-albuzzano.it.html

### 7. Hotel Albergo Ristorante Le Gronde
- **id:** `e13d9959-425f-4ec9-ad6a-ce7f7fb22047`
- **source:** onboarding
- **slug:** `hotel-albergo-ristorante-le-gronde-albuzzano`
- **città:** Albuzzano
- **indirizzo:** Via Togliatti, 102, 27051 Mezzana Corti PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-ristorante-le-gronde-albuzzano
- **sito:** https://lnx.hotellegronde.it/
- **Google Maps:** https://maps.google.com/?cid=2735927281083199778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-ristorante-le-gronde-albuzzano.it.html

### 8. Hotel Certosa
- **id:** `8859fec4-1b81-40bf-8bee-cc8d3edb741e`
- **source:** onboarding
- **slug:** `hotel-certosa-albuzzano`
- **città:** Albuzzano
- **indirizzo:** Via Palmiro Togliatti, 8, 27012 Certosa di Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-certosa-albuzzano
- **sito:** http://www.hotelcertosadipavia.it/
- **Google Maps:** https://maps.google.com/?cid=13568885056273741362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-certosa-albuzzano.it.html

### 9. Hotel Italia
- **id:** `3b981587-e9d8-451f-b454-649f97105d4a`
- **source:** onboarding
- **slug:** `hotel-italia-albuzzano`
- **città:** Albuzzano
- **indirizzo:** Corso Partigiani, 48, 27012 Certosa di Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-albuzzano
- **sito:** http://www.italiacertosa.pavia.it/
- **Google Maps:** https://maps.google.com/?cid=5846223455616081669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-albuzzano.it.html

### 10. LVG Hotel Collection - Riz
- **id:** `cc767b41-4ef8-429a-8b04-e7e3b0db2565`
- **source:** onboarding
- **slug:** `lvg-hotel-collection-riz-albuzzano`
- **città:** Albuzzano
- **indirizzo:** Via dei Longobardi, 3, 27010 San Genesio ed Uniti PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lvg-hotel-collection-riz-albuzzano
- **sito:** https://www.lvghotelcollection.com/portfolio/hotel-riz-pavia/
- **Google Maps:** https://maps.google.com/?cid=16851321675088241137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lvg-hotel-collection-riz-albuzzano.it.html

### 11. Affittacamere Garibaldi
- **id:** `a5b95ccf-3d94-4501-bb85-95e4692f8a32`
- **source:** onboarding
- **slug:** `affittacamere-garibaldi-alcamo`
- **città:** Alcamo
- **indirizzo:** Corso VI Aprile, 165, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-garibaldi-alcamo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6472377441042349860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-garibaldi-alcamo.it.html

### 12. Agriturismo Tarantola
- **id:** `ae3a0192-01a9-4809-878f-ed72ac213eaa`
- **source:** onboarding
- **slug:** `agriturismo-tarantola-camporeale`
- **città:** Alcamo
- **indirizzo:** Str. Contrada Tarantola, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tarantola-camporeale
- **sito:** http://www.gorgodeldrago.it/
- **Google Maps:** https://maps.google.com/?cid=18181343740554667863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tarantola-camporeale.it.html

### 13. Albergo La Principessa
- **id:** `8d9d6abf-bf89-4d75-b475-834a8e247f09`
- **source:** onboarding
- **slug:** `albergo-la-principessa-alcamo`
- **città:** Alcamo
- **indirizzo:** Via Canapè, 5, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-principessa-alcamo
- **sito:** http://www.albergolaprincipessa.it/
- **Google Maps:** https://maps.google.com/?cid=6975675401222512979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-principessa-alcamo.it.html

### 14. Alkamuri Posh Hotel & Spa
- **id:** `00e6e710-735e-4660-a6cc-86f485e9517e`
- **source:** onboarding
- **slug:** `alkamuri-posh-hotel-spa-alcamo`
- **città:** Alcamo
- **indirizzo:** Via Madonna del Riposo, 145, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alkamuri-posh-hotel-spa-alcamo
- **sito:** https://www.alkamuri.it/
- **Google Maps:** https://maps.google.com/?cid=40199876277444354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alkamuri-posh-hotel-spa-alcamo.it.html

### 15. B&B Aliva
- **id:** `1d854ed1-976d-4052-b2a5-2a7c4f0077b5`
- **source:** onboarding
- **slug:** `b-b-aliva-alcamo`
- **città:** Alcamo
- **indirizzo:** Via Giovanni Amendola, 49, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aliva-alcamo
- **sito:** https://www.bnbaliva.it/
- **Google Maps:** https://maps.google.com/?cid=3135106112783169925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aliva-alcamo.it.html

### 16. Baglio Fastuchera
- **id:** `d9ef5fcc-9788-4874-a99b-e3496b38146c`
- **source:** onboarding
- **slug:** `baglio-fastuchera-alcamo`
- **città:** Alcamo
- **indirizzo:** 91011 Alcamo TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baglio-fastuchera-alcamo
- **sito:** http://www.bagliofastuchera.it/
- **Google Maps:** https://maps.google.com/?cid=1004688923781378246&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baglio-fastuchera-alcamo.it.html

### 17. Ciuri' affittacamere
- **id:** `2baac401-1d40-4e93-a500-bceb6d40e8e4`
- **source:** onboarding
- **slug:** `ciuri-affittacamere-alcamo`
- **città:** Alcamo
- **indirizzo:** Piazza Falcone e Borsellino, 35, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ciuri-affittacamere-alcamo
- **sito:** http://www.ciurialcamo.it/
- **Google Maps:** https://maps.google.com/?cid=15530393266423778942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ciuri-affittacamere-alcamo.it.html

### 18. Enny Camere
- **id:** `c67a6cc8-c669-47e2-88bb-b143cc714bbb`
- **source:** onboarding
- **slug:** `enny-camere-alcamo`
- **città:** Alcamo
- **indirizzo:** Via 182 in Contrada Palmeri, 16/b, Contrada S. Gaetano, 16, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/enny-camere-alcamo
- **sito:** http://www.ennycamere.com/
- **Google Maps:** https://maps.google.com/?cid=12482202479700121427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/enny-camere-alcamo.it.html

### 19. Hotel Centrale Spa & Relax
- **id:** `3024d22f-6239-49b1-b52b-b9f1c7021375`
- **source:** onboarding
- **slug:** `hotel-centrale-spa-relax-alcamo`
- **città:** Alcamo
- **indirizzo:** Via Giovanni Amendola, 24, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centrale-spa-relax-alcamo
- **sito:** http://www.hotelcentrale.sicilia.it/
- **Google Maps:** https://maps.google.com/?cid=11093492470996927876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centrale-spa-relax-alcamo.it.html

### 20. Hotel La Battigia
- **id:** `3c572c81-4d64-4278-b5c0-f3f370b2bb27`
- **source:** onboarding
- **slug:** `hotel-la-battigia-alcamo`
- **città:** Alcamo
- **indirizzo:** Lungomare La Battigia, 91011 Alcamo Marina TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-battigia-alcamo
- **sito:** http://www.labattigia.it/
- **Google Maps:** https://maps.google.com/?cid=10792558246477138180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-battigia-alcamo.it.html

### 21. Ideal Residence & SPA
- **id:** `35fe5760-9711-40fe-b10e-e84a4daa9f7b`
- **source:** onboarding
- **slug:** `ideal-residence-spa-alcamo`
- **città:** Alcamo
- **indirizzo:** Via Ludovico Ariosto, 22, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ideal-residence-spa-alcamo
- **sito:** https://www.residenceideal.it/
- **Google Maps:** https://maps.google.com/?cid=791522560577988440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ideal-residence-spa-alcamo.it.html

### 22. La Blanca Resort & SPA
- **id:** `dd023f70-8a54-4f35-b75d-9a776097fb7b`
- **source:** onboarding
- **slug:** `la-blanca-resort-spa-alcamo`
- **città:** Alcamo
- **indirizzo:** Contrada Molinello, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-blanca-resort-spa-alcamo
- **sito:** https://lablancaresort.com/
- **Google Maps:** https://maps.google.com/?cid=17312457041455670346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-blanca-resort-spa-alcamo.it.html

### 23. Resort La Battigia
- **id:** `d9ee46fd-f55b-4988-a762-b2246aa0e498`
- **source:** onboarding
- **slug:** `resort-la-battigia-alcamo`
- **città:** Alcamo
- **indirizzo:** Via Scampati, 27, 91011 Alcamo Marina TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-la-battigia-alcamo
- **sito:** https://www.labattigiaresort.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=9702586442069391625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-la-battigia-alcamo.it.html

### 24. Sui tetti b&b
- **id:** `e105a19c-2a52-446e-96b3-2a54f1e40299`
- **source:** onboarding
- **slug:** `sui-tetti-b-b-alcamo`
- **città:** Alcamo
- **indirizzo:** Via Fratelli Sant'Anna, 58, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sui-tetti-b-b-alcamo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7244782590704969280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sui-tetti-b-b-alcamo.it.html

### 25. Tenute Baglio Passofondo
- **id:** `782922ed-e607-4455-9f6c-94c2054ea535`
- **source:** onboarding
- **slug:** `tenute-baglio-passofondo-alcamo`
- **città:** Alcamo
- **indirizzo:** Strada Provinciale 119, km7, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenute-baglio-passofondo-alcamo
- **sito:** https://www.bagliopassofondo.it/
- **Google Maps:** https://maps.google.com/?cid=11868429906612549262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenute-baglio-passofondo-alcamo.it.html

### 26. U Zuccareddu
- **id:** `400c3315-bc19-4ecc-801b-0cf1d4239567`
- **source:** onboarding
- **slug:** `u-zuccareddu-alcamo`
- **città:** Alcamo
- **indirizzo:** Via Giacomo Matteotti, 14, Via Madonna dell'Alto, 42, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/u-zuccareddu-alcamo
- **sito:** http://www.uzuccareddu.it/
- **Google Maps:** https://maps.google.com/?cid=10575004379727773075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/u-zuccareddu-alcamo.it.html

### 27. Villa Vittoria Hotel
- **id:** `cf7f4e45-bbfd-4db1-93f2-dba1abfddea6`
- **source:** onboarding
- **slug:** `villa-vittoria-hotel-alcamo`
- **città:** Alcamo
- **indirizzo:** Via Porta Palermo, 106, 91011 Alcamo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-vittoria-hotel-alcamo
- **sito:** https://www.villavittoriahotel.it/
- **Google Maps:** https://maps.google.com/?cid=14300212201457154915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-vittoria-hotel-alcamo.it.html

### 28. Affittacamere Nicolò
- **id:** `6a8e56b0-1a89-4435-8483-197e1781b81e`
- **source:** onboarding
- **slug:** `affittacamere-nicolo-alcara-li-fusi`
- **città:** Alcara li Fusi
- **indirizzo:** Via Giorgio Amendola, 17, 98070 Alcara li Fusi ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-nicolo-alcara-li-fusi
- **sito:** https://beb.it/affittacamerenicolo/it/
- **Google Maps:** https://maps.google.com/?cid=15749822619785310581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-nicolo-alcara-li-fusi.it.html

### 29. Agriturismo il Vignale
- **id:** `af464b6a-9223-48a6-8ec0-7231f80ebf33`
- **source:** onboarding
- **slug:** `agriturismo-il-vignale-alcara-li-fusi`
- **città:** Alcara li Fusi
- **indirizzo:** 98070 Pado ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-vignale-alcara-li-fusi
- **sito:** http://www.ilvignale.com/
- **Google Maps:** https://maps.google.com/?cid=3324072559940502022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-vignale-alcara-li-fusi.it.html

### 30. Agriturismo Serre
- **id:** `f2e07253-34e8-44f7-97ea-3200e455704e`
- **source:** onboarding
- **slug:** `agriturismo-serre-alcara-li-fusi`
- **città:** Alcara li Fusi
- **indirizzo:** Contrada Serre, 14, 98076 Sant'Agata di Militello ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-serre-alcara-li-fusi
- **sito:** https://www.booking.com/Share-uBM4Xb
- **Google Maps:** https://maps.google.com/?cid=9915541498790430760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-serre-alcara-li-fusi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 100 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Duse
- **id:** `42af890d-0d3e-4a7f-87a0-9d19d737ef88`
- **source:** onboarding
- **slug:** `hotel-duse-asolo`
- **città:** Asolo
- **indirizzo:** Via Robert Browning, 190, 31011 Asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-duse-asolo
- **sito:** http://www.asolohotelduse.com/
- **Google Maps:** https://maps.google.com/?cid=4332410518221430339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-duse-asolo.it.html

### 2. Il Molino - Centorizzonti
- **id:** `4180e674-9640-41d2-8d70-495ef5518c4a`
- **source:** onboarding
- **slug:** `il-molino-centorizzonti-asolo`
- **città:** Asolo
- **indirizzo:** Via S. Caterina, 276, 31011 Asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-molino-centorizzonti-asolo
- **sito:** http://www.centorizzonti.com/
- **Google Maps:** https://maps.google.com/?cid=11359549960062123574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-molino-centorizzonti-asolo.it.html

### 3. Progress Country & Wine House
- **id:** `25638cbc-8865-42be-b29b-cf6a06b58b3a`
- **source:** onboarding
- **slug:** `progress-country-wine-house-asolo`
- **città:** Asolo
- **indirizzo:** Via Palladio, 27/C, 31011 Asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/progress-country-wine-house-asolo
- **sito:** https://www.progresscountrywinehouse.com/
- **Google Maps:** https://maps.google.com/?cid=8003480423529116540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/progress-country-wine-house-asolo.it.html

### 4. Residenza Dante Asolo B&B
- **id:** `71c6e3f6-1f3b-4538-8880-c770f883bbec`
- **source:** onboarding
- **slug:** `residenza-dante-asolo-b-b-asolo`
- **città:** Asolo
- **indirizzo:** Via Dante, 25, 31011 Asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-dante-asolo-b-b-asolo
- **sito:** https://visit-asolo.com/
- **Google Maps:** https://maps.google.com/?cid=11127543373081260644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-dante-asolo-b-b-asolo.it.html

### 5. Villa Flangini
- **id:** `7801f58a-0763-4ff1-a2ea-38660cdb7f38`
- **source:** onboarding
- **slug:** `villa-flangini-asolo`
- **città:** Asolo
- **indirizzo:** Via Foresto di Pagnano, 4, 31011 Asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-flangini-asolo
- **sito:** http://www.villaflangini.it/
- **Google Maps:** https://maps.google.com/?cid=9648317854241370321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-flangini-asolo.it.html

### 6. Villa Trieste M
- **id:** `16e6f49e-c848-410c-b0a1-9725b2c4275e`
- **source:** onboarding
- **slug:** `villa-trieste-m-asolo`
- **città:** Asolo
- **indirizzo:** Via Forestuzzo, 33, 31011 Asolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-trieste-m-asolo
- **sito:** https://www.villatriestem.com/
- **Google Maps:** https://maps.google.com/?cid=2066532130935523554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-trieste-m-asolo.it.html

### 7. B&B Independente
- **id:** `d5bb0185-a670-4956-87ff-2d66b54aa6e2`
- **source:** onboarding
- **slug:** `b-b-independente-assago`
- **città:** Assago
- **indirizzo:** Via Giacomo Matteotti, 23, 20057 Assago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-independente-assago
- **sito:** https://www.booking.com/hotel/it/b-amp-b-independente.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=12665031758934915098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-independente-assago.it.html

### 8. Belstay Milano Assago
- **id:** `ac66adce-3a02-48c9-bb55-dac629b2a024`
- **source:** onboarding
- **slug:** `belstay-milano-assago-assago`
- **città:** Assago
- **indirizzo:** A50, 20057 Assago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belstay-milano-assago-assago
- **sito:** https://www.belstayhotels.it/milanoassago
- **Google Maps:** https://maps.google.com/?cid=435155183429516875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belstay-milano-assago-assago.it.html

### 9. H2C Hotel Milanofiori
- **id:** `2f5d86c6-671e-4669-ade8-2586ab69c53f`
- **source:** onboarding
- **slug:** `h2c-hotel-milanofiori-assago`
- **città:** Assago
- **indirizzo:** Via Roggia Bartolomea, 5, 20057 Assago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/h2c-hotel-milanofiori-assago
- **sito:** https://www.h2cmilanofiori.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=347705494285071696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/h2c-hotel-milanofiori-assago.it.html

### 10. Hotel NH Milano Congress Centre
- **id:** `083c7b41-94ac-4713-8ac2-d36723c73deb`
- **source:** onboarding
- **slug:** `hotel-nh-milano-congress-centre-assago`
- **città:** Assago
- **indirizzo:** Strada 2, 7, 20057 Assago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-milano-congress-centre-assago
- **sito:** https://www.nh-hotels.com/en/hotel/nh-milano-congress-centre?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=158409589004748681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-milano-congress-centre-assago.it.html

### 11. Ristorante da Kico
- **id:** `44fa8fd8-d949-4a63-ba5e-ed97ca69893c`
- **source:** onboarding
- **slug:** `ristorante-da-kico-assago`
- **città:** Assago
- **indirizzo:** Via Cascina Bazzana, 4, 20057 Assago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-da-kico-assago
- **sito:** http://www.dakico.it/
- **Google Maps:** https://maps.google.com/?cid=5564682184032237669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-da-kico-assago.it.html

### 12. Royal Garden Hotel
- **id:** `44563c41-c0fc-47b4-bec5-78d486759120`
- **source:** onboarding
- **slug:** `royal-garden-hotel-assago`
- **città:** Assago
- **indirizzo:** CIN IT015011A1JYM3DXQ8, Via Giuseppe di Vittorio, 4, 20057 Assago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/royal-garden-hotel-assago
- **sito:** https://www.rghotel.it/
- **Google Maps:** https://maps.google.com/?cid=790365456815907468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/royal-garden-hotel-assago.it.html

### 13. Agriturismo Riu Sa Murta
- **id:** `b0eadd13-f066-49ef-a65d-7dd64b56ab3c`
- **source:** onboarding
- **slug:** `agriturismo-riu-sa-murta-assemini`
- **città:** Assemini
- **indirizzo:** Località Riu Sa Murta, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-riu-sa-murta-assemini
- **sito:** https://www.facebook.com/share/1Ad6Cp5nhs/?mibextid=wwXIfr
- **Google Maps:** https://maps.google.com/?cid=13158405780083988683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-riu-sa-murta-assemini.it.html

### 14. Antares Assemini
- **id:** `5886c04c-58c2-4eff-a81a-ebacb743a3c2`
- **source:** onboarding
- **slug:** `antares-assemini-assemini`
- **città:** Assemini
- **indirizzo:** Via Pio IX, 44, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antares-assemini-assemini
- **sito:** http://antares-assemini.com.es/
- **Google Maps:** https://maps.google.com/?cid=16863791362188262142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antares-assemini-assemini.it.html

### 15. Appartamento Il Tulipano
- **id:** `d53ac8ed-56fd-4a09-a299-9b8d71fa36d7`
- **source:** onboarding
- **slug:** `appartamento-il-tulipano-assemini`
- **città:** Assemini
- **indirizzo:** Via Principe di Piemonte, 93, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamento-il-tulipano-assemini
- **sito:** https://www.airbnb.it/rooms/44640012?s=4&unique_share_id=b1a53cd9-6bd4-48da-8330-3269a8439b2c&source_impression_id=p3_1598362002_lgfJtRo9s2gnmIW8
- **Google Maps:** https://maps.google.com/?cid=5348706083093326381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamento-il-tulipano-assemini.it.html

### 16. Arbol bed&breakfast
- **id:** `567320c8-690e-4f78-9a2c-2ddb8305c16e`
- **source:** onboarding
- **slug:** `arbol-bed-breakfast-assemini`
- **città:** Assemini
- **indirizzo:** Via Belli, 6, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arbol-bed-breakfast-assemini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13859053980707938444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arbol-bed-breakfast-assemini.it.html

### 17. B& B la terrazza
- **id:** `86ab6683-4d6b-4eae-becc-e0b60238fa2d`
- **source:** onboarding
- **slug:** `b-b-la-terrazza-assemini`
- **città:** Assemini
- **indirizzo:** Via Sardegna, 101A, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terrazza-assemini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11223265036418668971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terrazza-assemini.it.html

### 18. B&B Il Girasole
- **id:** `d9d80d88-aa58-46a2-9fb7-b30e92415e64`
- **source:** onboarding
- **slug:** `b-b-il-girasole-assemini`
- **città:** Assemini
- **indirizzo:** Corso Africa, 35, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-girasole-assemini
- **sito:** http://bnbilgirasole.com.es/
- **Google Maps:** https://maps.google.com/?cid=1833966297434834137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-girasole-assemini.it.html

### 19. B&B L' obiettivo
- **id:** `fbed2c68-f11e-4211-b57c-6c3559a03ff0`
- **source:** onboarding
- **slug:** `b-b-l-obiettivo-assemini`
- **città:** Assemini
- **indirizzo:** Via Cagliari, 172, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-obiettivo-assemini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16625548585556638889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-obiettivo-assemini.it.html

### 20. B&B La Magnolia
- **id:** `e52f1612-f66a-4564-895b-6460c9f4b931`
- **source:** onboarding
- **slug:** `b-b-la-magnolia-assemini`
- **città:** Assemini
- **indirizzo:** Via Carmine, 128, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-magnolia-assemini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1309625825154718227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-magnolia-assemini.it.html

### 21. B&B Maria Montis
- **id:** `f8fbd337-2853-44b5-bb8c-01c2640a6b41`
- **source:** onboarding
- **slug:** `b-b-maria-montis-assemini`
- **città:** Assemini
- **indirizzo:** Via Kennedy, 18, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-maria-montis-assemini
- **sito:** http://bnbmariamontis.com.es/
- **Google Maps:** https://maps.google.com/?cid=10143512796551230630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-maria-montis-assemini.it.html

### 22. B&B Martina - Assemini - vicino Aeroporto Cagliari
- **id:** `5c2b7eea-c04d-417b-81dd-761b2f26a823`
- **source:** onboarding
- **slug:** `b-b-martina-assemini-vicino-aeroporto-cagliari-assemini`
- **città:** Assemini
- **indirizzo:** Via Oslo, 25, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-martina-assemini-vicino-aeroporto-cagliari-assemini
- **sito:** https://www.bebmartina.it/it
- **Google Maps:** https://maps.google.com/?cid=17550539946857007420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-martina-assemini-vicino-aeroporto-cagliari-assemini.it.html

### 23. B&B Relaxing Spaces
- **id:** `9b9ea35d-5fa6-4579-8d3a-69967b2f2a8b`
- **source:** onboarding
- **slug:** `b-b-relaxing-spaces-assemini`
- **città:** Assemini
- **indirizzo:** Via S. Cristoforo, 78, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-relaxing-spaces-assemini
- **sito:** https://linko.page/sbir0ffcc0wm
- **Google Maps:** https://maps.google.com/?cid=17624722493115518621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-relaxing-spaces-assemini.it.html

### 24. Hotel Grillo
- **id:** `64740c37-ae15-40ce-9248-7134772b9cf2`
- **source:** onboarding
- **slug:** `hotel-grillo-assemini`
- **città:** Assemini
- **indirizzo:** Via Carmine, 132, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-grillo-assemini
- **sito:** http://www.hotelgrillo.net/
- **Google Maps:** https://maps.google.com/?cid=16578514703768347825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-grillo-assemini.it.html

### 25. Il Roseto Affitti Brevi
- **id:** `0df76f08-7ffb-43e4-9b14-f160d6139eb5`
- **source:** onboarding
- **slug:** `il-roseto-affitti-brevi-assemini`
- **città:** Assemini
- **indirizzo:** Via Campidano, 20, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-roseto-affitti-brevi-assemini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14462485464426451254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-roseto-affitti-brevi-assemini.it.html

### 26. L'orchidea D'oro
- **id:** `633a7a78-5704-4009-a089-6655de0a6c6f`
- **source:** onboarding
- **slug:** `l-orchidea-d-oro-assemini`
- **città:** Assemini
- **indirizzo:** Via Sulcis, 40, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-orchidea-d-oro-assemini
- **sito:** https://thehotelsinspect.com/l-39-orchidea-d-39-oro-italy
- **Google Maps:** https://maps.google.com/?cid=8810566761402484483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-orchidea-d-oro-assemini.it.html

### 27. The Orange House
- **id:** `7aed4e22-fd92-4ca6-be3a-350a1a3e78d5`
- **source:** onboarding
- **slug:** `the-orange-house-assemini`
- **città:** Assemini
- **indirizzo:** Via Toscana, 3, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-orange-house-assemini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5887897288155088721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-orange-house-assemini.it.html

### 28. Villa Mostallino Affittacamere
- **id:** `9f726868-cb93-499a-a6d7-64fa54dedeb3`
- **source:** onboarding
- **slug:** `villa-mostallino-affittacamere-assemini`
- **città:** Assemini
- **indirizzo:** Via Principe di Piemonte, 6, 09032 Assemini CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-mostallino-affittacamere-assemini
- **sito:** http://www.villamostallino.com/
- **Google Maps:** https://maps.google.com/?cid=1590737867109114919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-mostallino-affittacamere-assemini.it.html

### 29. Agriturismo La Piaggia - Assisi
- **id:** `e816948e-024e-48da-82a5-74e0a4c6c150`
- **source:** onboarding
- **slug:** `agriturismo-la-piaggia-assisi-assisi`
- **città:** Assisi
- **indirizzo:** Viale Giovanna di Savoia, 3, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-piaggia-assisi-assisi
- **sito:** https://www.lapiaggia.it/
- **Google Maps:** https://maps.google.com/?cid=13774410474313420005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-piaggia-assisi-assisi.it.html

### 30. Antico Borgo Assisi Bed and Breakfast
- **id:** `40d8be73-3e58-4668-a97c-b481c3d1242b`
- **source:** onboarding
- **slug:** `antico-borgo-assisi-bed-and-breakfast-assisi`
- **città:** Assisi
- **indirizzo:** V. Petrata, 21, 06181 Assisi PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-borgo-assisi-bed-and-breakfast-assisi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18379303423350370867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-borgo-assisi-bed-and-breakfast-assisi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

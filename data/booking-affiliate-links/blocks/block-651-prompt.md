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

## Batch 651 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villa Chiara Villamar
- **id:** `34fcb1a3-f464-4466-b662-5bd6d1e143b8`
- **source:** onboarding
- **slug:** `villa-chiara-villamar-assolo`
- **città:** Villamar
- **indirizzo:** Via Regina Elena, 6, 09020 Villamar VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-chiara-villamar-assolo
- **sito:** https://john-recommends.eu/villa-chiara-villamar-italy
- **Google Maps:** https://maps.google.com/?cid=17497817775246735195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-chiara-villamar-assolo.it.html

### 2. I Platani
- **id:** `7c658d40-c335-4931-b9ce-3664b1f77445`
- **source:** onboarding
- **slug:** `i-platani-balocco`
- **città:** Villanova Biellese
- **indirizzo:** Localita' Donna, 3, 13877 Villanova Biellese BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-platani-balocco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11007754972794773913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-platani-balocco.it.html

### 3. B&B Ligo
- **id:** `12972b69-4e2c-47fb-a1e2-bf82158983a5`
- **source:** onboarding
- **slug:** `b-b-ligo-alto`
- **città:** Villanova d'Albenga
- **indirizzo:** Frazione Ligo, 24, 17038 Villanova d'Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ligo-alto
- **sito:** http://bebligo.com/
- **Google Maps:** https://maps.google.com/?cid=3388453264303581349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ligo-alto.it.html

### 4. Hotel Ristorante Hermitage
- **id:** `b4fadde5-0f19-4d24-b547-6a378b2c6a95`
- **source:** onboarding
- **slug:** `hotel-ristorante-hermitage-villanova-d-albenga`
- **città:** Villanova d'Albenga
- **indirizzo:** Via Roma, 152, 17038 Villanova d'Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-hermitage-villanova-d-albenga
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1877611712008833447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-hermitage-villanova-d-albenga.it.html

### 5. Salvia e Rosmarino - Affittacamere in Liguria
- **id:** `3bb7fe78-85a0-4fa5-8625-3211f747144f`
- **source:** onboarding
- **slug:** `salvia-e-rosmarino-affittacamere-in-liguria-villanova-d-albenga`
- **città:** Villanova d'Albenga
- **indirizzo:** Via Crose, 51, 17038 Villanova d'Albenga SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salvia-e-rosmarino-affittacamere-in-liguria-villanova-d-albenga
- **sito:** http://www.salviaerosmarino.com/
- **Google Maps:** https://maps.google.com/?cid=10329156546068569351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salvia-e-rosmarino-affittacamere-in-liguria-villanova-d-albenga.it.html

### 6. La valle incantata B&B e Home Restaurant
- **id:** `376c44fc-16c4-4bb2-94a0-4c401cf7dad6`
- **source:** onboarding
- **slug:** `la-valle-incantata-b-b-e-home-restaurant-villanova-d-asti`
- **città:** Villanova d'Asti
- **indirizzo:** Via Circonvallazione Savi, 45, 14019 Villanova d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-valle-incantata-b-b-e-home-restaurant-villanova-d-asti
- **sito:** http://www.beblavalleincantata.it/
- **Google Maps:** https://maps.google.com/?cid=968438440621402901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-valle-incantata-b-b-e-home-restaurant-villanova-d-asti.it.html

### 7. Villa Aurora
- **id:** `75b34ca6-f2fd-4cf9-8eaf-18f6e8733a87`
- **source:** onboarding
- **slug:** `villa-aurora-accadia`
- **città:** Villanova del Battista
- **indirizzo:** Contrada Piscone, 17, 83030 Villanova del Battista AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-aurora-accadia
- **sito:** https://villa-aurora1.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=15944471164999818477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-aurora-accadia.it.html

### 8. All' Asilo
- **id:** `46fc5056-d5d2-4881-89d2-bf52ea99c2d6`
- **source:** onboarding
- **slug:** `all-asilo-caresana`
- **città:** Villanova Monferrato
- **indirizzo:** Via ING.Pietro Bosso Patriota, 49, 15030 Villanova Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/all-asilo-caresana
- **sito:** http://www.allasilo.it/
- **Google Maps:** https://maps.google.com/?cid=1891365022964866594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/all-asilo-caresana.it.html

### 9. B&B Arcotel
- **id:** `a8c92747-7449-4306-ab0b-3902d58cb145`
- **source:** onboarding
- **slug:** `b-b-arcotel-villanova-monferrato`
- **città:** Villanova Monferrato
- **indirizzo:** SP 31, 23, 15030 Villanova Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-arcotel-villanova-monferrato
- **sito:** https://www.arcotelitalia.com/
- **Google Maps:** https://maps.google.com/?cid=5141374275758242915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-arcotel-villanova-monferrato.it.html

### 10. Hotel Locanda Minerva
- **id:** `c3450c7f-0c05-4662-9608-3cc840a4dc83`
- **source:** onboarding
- **slug:** `hotel-locanda-minerva-villanova-monteleone`
- **città:** Villanova Monteleone
- **indirizzo:** SP88, 07019 Villanova Monteleone SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-locanda-minerva-villanova-monteleone
- **sito:** http://www.monteminervaexperience.com/
- **Google Maps:** https://maps.google.com/?cid=10102050720650358725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-locanda-minerva-villanova-monteleone.it.html

### 11. Hotel La Voglia
- **id:** `078e36b9-50f7-407d-910d-aaa494ff6fd7`
- **source:** onboarding
- **slug:** `hotel-la-voglia-busseto`
- **città:** Villanova sull'Arda
- **indirizzo:** Via Repubblica, 50, 29010 Villanova sull'Arda PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-voglia-busseto
- **sito:** https://lalbergolavoglia.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=4043506307202368569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-voglia-busseto.it.html

### 12. Funtana Noa
- **id:** `4b02a09b-897c-4a4a-911c-b13f83ed9587`
- **source:** onboarding
- **slug:** `funtana-noa-assolo`
- **città:** Villanovaforru
- **indirizzo:** Via Vittorio Emanuele III, 66, 09020 Villanovaforru VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/funtana-noa-assolo
- **sito:** http://www.hotelfuntananoa.it/
- **Google Maps:** https://maps.google.com/?cid=7550863046498915882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/funtana-noa-assolo.it.html

### 13. Scuderia 100 Pertiche
- **id:** `f5230d55-8ac2-463c-87d8-e92f914be79f`
- **source:** onboarding
- **slug:** `scuderia-100-pertiche-villanterio`
- **città:** Villanterio
- **indirizzo:** Strada Provinciale ex Strada Statale 412 della Val Tidone, 27019 Villanterio PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/scuderia-100-pertiche-villanterio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8037240633638263215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/scuderia-100-pertiche-villanterio.it.html

### 14. Hotel Celestina
- **id:** `fcb5243a-9b9c-4b2a-90a7-5196ae4c541a`
- **source:** onboarding
- **slug:** `hotel-celestina-villapiana`
- **città:** Villapiana
- **indirizzo:** Via San Michele, 45, 87076 Villapiana CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-celestina-villapiana
- **sito:** http://www.hotelcelestina.it/
- **Google Maps:** https://maps.google.com/?cid=15800620306887159069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-celestina-villapiana.it.html

### 15. Hotel Corallo
- **id:** `b371e91f-5148-4e75-bbaa-887602e9cac2`
- **source:** onboarding
- **slug:** `hotel-corallo-villapiana`
- **città:** Villapiana
- **indirizzo:** Via Nazionale SS. 92, 104, 87076 Villapiana CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corallo-villapiana
- **sito:** http://www.hotelcorallosrl.it/
- **Google Maps:** https://maps.google.com/?cid=17207277568599124048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corallo-villapiana.it.html

### 16. B&B “Ai Fontana”
- **id:** `6d1d125f-04f2-4a5f-8f51-e4b7aeca07fe`
- **source:** onboarding
- **slug:** `b-b-ai-fontana-villar-pellice`
- **città:** Villar Pellice
- **indirizzo:** Borgata Garnier, 23, 10060 Villar Pellice TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ai-fontana-villar-pellice
- **sito:** http://www.aifontana.com/
- **Google Maps:** https://maps.google.com/?cid=15186974036645281716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ai-fontana-villar-pellice.it.html

### 17. B&B "C'era una volta il Bessè"
- **id:** `09bbcc26-69ab-4693-be45-e6a1eafdf1aa`
- **source:** onboarding
- **slug:** `b-b-c-era-una-volta-il-besse-villar-pellice`
- **città:** Villar Pellice
- **indirizzo:** Borgata Bessè, 5, 10060 Villar Pellice TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-c-era-una-volta-il-besse-villar-pellice
- **sito:** http://www.ceraunavoltailbesse.it/
- **Google Maps:** https://maps.google.com/?cid=3239157058540819231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-c-era-una-volta-il-besse-villar-pellice.it.html

### 18. Hotel Palavas
- **id:** `871b7210-a470-41d0-8025-20ebfb6c440b`
- **source:** onboarding
- **slug:** `hotel-palavas-villar-pellice`
- **città:** Villar Pellice
- **indirizzo:** Borgata Garnier, 1, 10060 Villar Pellice TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palavas-villar-pellice
- **sito:** https://albergo-ristorante-palavas.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=13783423158496550047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palavas-villar-pellice.it.html

### 19. Casa Bart, Bike & Outdoor Hospitality
- **id:** `a27aef1d-1dca-4ff1-9f68-8c371cebb528`
- **source:** onboarding
- **slug:** `casa-bart-bike-outdoor-hospitality-villar-san-costanzo`
- **città:** Villar San Costanzo
- **indirizzo:** Via Giovanni Cancan, 23, 12020 Villar San Costanzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-bart-bike-outdoor-hospitality-villar-san-costanzo
- **sito:** https://casabart.com/
- **Google Maps:** https://maps.google.com/?cid=17887349230611237502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-bart-bike-outdoor-hospitality-villar-san-costanzo.it.html

### 20. Locanda dei Gelsi
- **id:** `96355be8-2ade-4a6d-8239-3700777fcafa`
- **source:** onboarding
- **slug:** `locanda-dei-gelsi-villar-san-costanzo`
- **città:** Villar San Costanzo
- **indirizzo:** Via della Resistenza, 22, 12020 Villar San Costanzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-dei-gelsi-villar-san-costanzo
- **sito:** http://www.locandadeigelsi.it/
- **Google Maps:** https://maps.google.com/?cid=1408352841677317469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-dei-gelsi-villar-san-costanzo.it.html

### 21. Locanda Dl'Angel
- **id:** `6119f97e-2201-4066-965f-d02df89b7791`
- **source:** onboarding
- **slug:** `locanda-dl-angel-villar-san-costanzo`
- **città:** Villar San Costanzo
- **indirizzo:** Via Pramallé, 26, 12020 Villar San Costanzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-dl-angel-villar-san-costanzo
- **sito:** http://www.locandadlangel.com/
- **Google Maps:** https://maps.google.com/?cid=11139399628572148473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-dl-angel-villar-san-costanzo.it.html

### 22. Villart
- **id:** `90a31336-aade-4f04-9470-39b88f160704`
- **source:** onboarding
- **slug:** `villart-villaromagnano`
- **città:** Villaromagnano
- **indirizzo:** Via IV Novembre, 11, 15050 Villaromagnano AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villart-villaromagnano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14509198284829892040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villart-villaromagnano.it.html

### 23. B&B Teresina
- **id:** `458230cd-0bf4-47e4-b1bf-da4e6f7c4ff3`
- **source:** onboarding
- **slug:** `b-b-teresina-villasalto`
- **città:** Villasalto
- **indirizzo:** Via Milano, 3, 09040 Villasalto CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-teresina-villasalto
- **sito:** https://www.hotelitaliaweb.com/bb-teresina/
- **Google Maps:** https://maps.google.com/?cid=11786302792045291181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-teresina-villasalto.it.html

### 24. Aras Hotel Boutique
- **id:** `326fdda8-a905-483e-9038-c8b6bc4cfe29`
- **source:** onboarding
- **slug:** `aras-hotel-boutique-villasimius`
- **città:** Villasimius
- **indirizzo:** Via Umberto I, 12, 09049 Villasimius CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aras-hotel-boutique-villasimius
- **sito:** http://www.arashotel.it/
- **Google Maps:** https://maps.google.com/?cid=6500587738693805494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aras-hotel-boutique-villasimius.it.html

### 25. Hotel Villa
- **id:** `7d4c3030-a99e-4f78-a627-79b65620ce32`
- **source:** onboarding
- **slug:** `hotel-villa-villaverla`
- **città:** Villaverla
- **indirizzo:** V.Roma, 1, 36030 Villaverla VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-villaverla
- **sito:** http://www.hotelvilla.net/
- **Google Maps:** https://maps.google.com/?cid=11335581370634280789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-villaverla.it.html

### 26. Agritur Il Granello
- **id:** `f2d47fd2-56d9-4084-a90f-227fb81adf42`
- **source:** onboarding
- **slug:** `agritur-il-granello-ville-d-anaunia`
- **città:** Ville d'Anaunia
- **indirizzo:** Via Stradone Vecchio, 13, 38019 Ville d'Anaunia TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-il-granello-ville-d-anaunia
- **sito:** https://www.agriturilgranello.it/
- **Google Maps:** https://maps.google.com/?cid=13603811987048072676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-il-granello-ville-d-anaunia.it.html

### 27. Agritur Renetta
- **id:** `9fd5f943-c763-425e-aad4-db03b7cedb93`
- **source:** onboarding
- **slug:** `agritur-renetta-ville-d-anaunia`
- **città:** Ville d'Anaunia
- **indirizzo:** Via di Campo, 12, 38019 Ville d'Anaunia TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-renetta-ville-d-anaunia
- **sito:** http://www.agritur-renetta.it/
- **Google Maps:** https://maps.google.com/?cid=12174127507887156718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-renetta-ville-d-anaunia.it.html

### 28. Albergo Tuenno
- **id:** `da51c77d-7a71-4de5-812c-babd49fe49b8`
- **source:** onboarding
- **slug:** `albergo-tuenno-ville-d-anaunia`
- **città:** Ville d'Anaunia
- **indirizzo:** Piazza Alpini, 25, 38019 Ville d'Anaunia TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-tuenno-ville-d-anaunia
- **sito:** https://www.albergotuenno.com/
- **Google Maps:** https://maps.google.com/?cid=9320081996868711580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-tuenno-ville-d-anaunia.it.html

### 29. Le Rocce Val di Non
- **id:** `663ed1c3-d640-428b-846b-6cf05887a3a7`
- **source:** onboarding
- **slug:** `le-rocce-val-di-non-ville-d-anaunia`
- **città:** Ville d'Anaunia
- **indirizzo:** Vicolo de le Giarberie, accesso da, Via Lanza, 8, 38019 Ville d'Anaunia TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-rocce-val-di-non-ville-d-anaunia
- **sito:** http://www.leroccevaldinon.it/
- **Google Maps:** https://maps.google.com/?cid=2422962573876275255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-rocce-val-di-non-ville-d-anaunia.it.html

### 30. Edelweiss
- **id:** `e8392d83-b0e6-4167-9c4e-f5219ee6c6b9`
- **source:** onboarding
- **slug:** `edelweiss-villeneuve`
- **città:** Villeneuve
- **indirizzo:** Frazione Trepont, 87, 11018 Villeneuve AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/edelweiss-villeneuve
- **sito:** http://www.vda-edelweiss.it/
- **Google Maps:** https://maps.google.com/?cid=1543532301636311981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/edelweiss-villeneuve.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

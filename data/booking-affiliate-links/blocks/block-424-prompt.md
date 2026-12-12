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

## Batch 424 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Casale Cerere
- **id:** `b06c0b42-2023-48bf-a644-e418bfbf2f6f`
- **source:** onboarding
- **slug:** `agriturismo-casale-cerere-accadia`
- **città:** Lacedonia
- **indirizzo:** Contrada Serritelli, 61, 83046 Lacedonia AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casale-cerere-accadia
- **sito:** https://www.casalecerere.it/
- **Google Maps:** https://maps.google.com/?cid=11691458630458794505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casale-cerere-accadia.it.html

### 2. De Ajala - B&B de Charme - Antica Dimora Laconese
- **id:** `3103d5fd-4586-4288-8587-66fda6c5c76d`
- **source:** onboarding
- **slug:** `de-ajala-b-b-de-charme-antica-dimora-laconese-laconi`
- **città:** Laconi
- **indirizzo:** Via Cavour, 3, 09090 Laconi OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/de-ajala-b-b-de-charme-antica-dimora-laconese-laconi
- **sito:** https://stayo.eu/casa-de-ajala-bb-de-charme-in-antica-dimora-totalmente-ristrutturata-e-dotata-di-tutti-i-confort-bagni-privati-spazio-living-patio-esterno-ambienti-climatizzati-degustazioni-prodotti-locali-laconi/
- **Google Maps:** https://maps.google.com/?cid=10150707489392919370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/de-ajala-b-b-de-charme-antica-dimora-laconese-laconi.it.html

### 3. Oasi Francescana Laconi
- **id:** `d9d50504-e3d3-42f9-bb3f-9717e3582e5e`
- **source:** onboarding
- **slug:** `oasi-francescana-laconi-barumini`
- **città:** Laconi
- **indirizzo:** Via Cuccuru de Monte, 09090 Laconi OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-francescana-laconi-barumini
- **sito:** https://oasifrancescanalaconi.com/
- **Google Maps:** https://maps.google.com/?cid=7061545901068817196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-francescana-laconi-barumini.it.html

### 4. Agriturismo Carrucana
- **id:** `85f43bac-7313-4928-9154-9e887512a65b`
- **source:** onboarding
- **slug:** `agriturismo-carrucana-laerru`
- **città:** Laerru
- **indirizzo:** Strada Statale 127 Settentrionale Sarda, 07030 Laerru SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-carrucana-laerru
- **sito:** https://agriturismo-carrucana.amenitiz.io/it/booking/room
- **Google Maps:** https://maps.google.com/?cid=3270169367357946890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-carrucana-laerru.it.html

### 5. Su Arghentu Country Hotel
- **id:** `733fc464-e6d7-4698-86d6-157096d52126`
- **source:** onboarding
- **slug:** `su-arghentu-country-hotel-laerru`
- **città:** Laerru
- **indirizzo:** Località Bena e Traes, 07030 Laerru SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/su-arghentu-country-hotel-laerru
- **sito:** https://www.suarghentucountryhotel.it/
- **Google Maps:** https://maps.google.com/?cid=9505914744416144661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/su-arghentu-country-hotel-laerru.it.html

### 6. Hotel Bersagliere
- **id:** `c63f748b-7c95-407f-acee-e51fd7e4f92a`
- **source:** onboarding
- **slug:** `hotel-bersagliere-laglio`
- **città:** Laglio
- **indirizzo:** Via Regina Nuova, 38, 22010 Laglio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bersagliere-laglio
- **sito:** http://www.hotelbersagliere.com/
- **Google Maps:** https://maps.google.com/?cid=13609002191723169129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bersagliere-laglio.it.html

### 7. Hotel Ristorante San Marino
- **id:** `ee281417-252a-4672-98f5-5ae62a552562`
- **source:** onboarding
- **slug:** `hotel-ristorante-san-marino-laglio`
- **città:** Laglio
- **indirizzo:** Via Regina Nuova, 64, 22010 Laglio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-san-marino-laglio
- **sito:** http://www.sanmarinohotel.eu/
- **Google Maps:** https://maps.google.com/?cid=3616872412063843806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-san-marino-laglio.it.html

### 8. Villa Albonico
- **id:** `b604b63b-1a78-416b-aaa3-513fcad99a0d`
- **source:** onboarding
- **slug:** `villa-albonico-laglio`
- **città:** Laglio
- **indirizzo:** Via Sopra Ponte, 5, 22010 Laglio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-albonico-laglio
- **sito:** https://www.villa-albonico.com/
- **Google Maps:** https://maps.google.com/?cid=455940075488529962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-albonico-laglio.it.html

### 9. La Casa Dei Gelsomini
- **id:** `3bd334a2-c8c7-49dc-a748-5e8acce9e1a7`
- **source:** onboarding
- **slug:** `la-casa-dei-gelsomini-arsiero`
- **città:** Lago
- **indirizzo:** Via Lago di Sotto, 9, 36010 Lago VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-gelsomini-arsiero
- **sito:** https://ricardostravelexperience.eu/la-casa-dei-gelsomini-velo-d-39-astico-italy
- **Google Maps:** https://maps.google.com/?cid=8241844016693152842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-gelsomini-arsiero.it.html

### 10. La Zerla
- **id:** `71c88e99-371a-4a3d-b434-f7e9ab2d292e`
- **source:** onboarding
- **slug:** `la-zerla-bardolino`
- **città:** Lago
- **indirizzo:** Località Ca' Bottura, 3, 37011 Lago di Garda, VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-zerla-bardolino
- **sito:** https://lazerla.it/
- **Google Maps:** https://maps.google.com/?cid=12913010603587375930&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-zerla-bardolino.it.html

### 11. Hotel Caimo
- **id:** `04672d65-a379-4bb3-9ee3-45313a5fe4a6`
- **source:** onboarding
- **slug:** `hotel-caimo-casalbuono`
- **città:** Lagonegro
- **indirizzo:** Via dei Gladioli, 3, 85042 Lagonegro PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-caimo-casalbuono
- **sito:** http://www.hotelcaimo.com/
- **Google Maps:** https://maps.google.com/?cid=15613008911557744348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-caimo-casalbuono.it.html

### 12. Albergo Adriana
- **id:** `241bc84c-136b-4d4d-8b78-ce5af60e31dc`
- **source:** onboarding
- **slug:** `albergo-adriana-laigueglia`
- **città:** Laigueglia
- **indirizzo:** Via Novara, 20, 17020 Laigueglia SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-adriana-laigueglia
- **sito:** http://www.albergoadriana.it/
- **Google Maps:** https://maps.google.com/?cid=2567237534315319075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-adriana-laigueglia.it.html

### 13. B&B Villa Corsini
- **id:** `096259d9-b1a4-41c4-91c3-9121c1ff8eec`
- **source:** onboarding
- **slug:** `b-b-villa-corsini-laigueglia`
- **città:** Laigueglia
- **indirizzo:** Via Vincenzo Maglione, 2, 17020 Laigueglia SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-corsini-laigueglia
- **sito:** http://villacorsini.yolasite.com/
- **Google Maps:** https://maps.google.com/?cid=16420455875047110906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-corsini-laigueglia.it.html

### 14. Hotel Mediterraneo
- **id:** `9bb47364-b6aa-42c9-922b-7577b9565239`
- **source:** onboarding
- **slug:** `hotel-mediterraneo-laigueglia`
- **città:** Laigueglia
- **indirizzo:** Via Andrea Doria, 18, 17020 Laigueglia SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mediterraneo-laigueglia
- **sito:** http://www.hotelmedit.it/
- **Google Maps:** https://maps.google.com/?cid=16682383617194252014&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mediterraneo-laigueglia.it.html

### 15. Golf Hotel Resort
- **id:** `e90c4d4e-75e7-4cf2-b604-bb59fdcf7ae3`
- **source:** onboarding
- **slug:** `golf-hotel-resort-lainate`
- **città:** Lainate
- **indirizzo:** Via Alessandro Manzoni, 45, 20045 Lainate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/golf-hotel-resort-lainate
- **sito:** http://www.golfhotelresort.it/
- **Google Maps:** https://maps.google.com/?cid=1096767769401940232&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/golf-hotel-resort-lainate.it.html

### 16. Hotel Litta Palace
- **id:** `dfa85882-400a-43c4-8e97-6804b25f4f41`
- **source:** onboarding
- **slug:** `hotel-litta-palace-lainate`
- **città:** Lainate
- **indirizzo:** Via Lepetit, 1, 20045 Lainate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-litta-palace-lainate
- **sito:** http://www.hotellittapalace.com/
- **Google Maps:** https://maps.google.com/?cid=8943594423346568041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-litta-palace-lainate.it.html

### 17. ibis Milano Fiera
- **id:** `0a1217ef-9e9e-4ea5-8f4a-d0167ab0a77f`
- **source:** onboarding
- **slug:** `ibis-milano-fiera-caronno-pertusella`
- **città:** Lainate
- **indirizzo:** Via Pirelli, 4, 20045 Lainate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ibis-milano-fiera-caronno-pertusella
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=9379&merchantid=seo-maps-IT-9379&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=7175126093372293883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ibis-milano-fiera-caronno-pertusella.it.html

### 18. Villa Clorè Hotel & Spa
- **id:** `2729caf0-ece9-4f04-9efe-fc300ce79dd1`
- **source:** onboarding
- **slug:** `villa-clore-hotel-spa-carpineti`
- **città:** Lama Mocogno
- **indirizzo:** Via per Palagano, 9, 41023 Lama Mocogno MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-clore-hotel-spa-carpineti
- **sito:** https://www.villaclore.it/
- **Google Maps:** https://maps.google.com/?cid=2289077272110082553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-clore-hotel-spa-carpineti.it.html

### 19. Affittacamere Sogni d'Oro
- **id:** `3b2a1ec9-c543-40b7-9f46-c73689647d0c`
- **source:** onboarding
- **slug:** `affittacamere-sogni-d-oro-lamezia-terme`
- **città:** Lamezia Terme
- **indirizzo:** Via Cristoforo Colombo, 67, 88046 Lamezia Terme CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-sogni-d-oro-lamezia-terme
- **sito:** http://www.ilsognidoro.it/
- **Google Maps:** https://maps.google.com/?cid=8268706768550348517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-sogni-d-oro-lamezia-terme.it.html

### 20. Albergo Centrale
- **id:** `ae4d5d09-0611-407a-971b-ce84715caf77`
- **source:** onboarding
- **slug:** `albergo-centrale-lamezia-terme`
- **città:** Lamezia Terme
- **indirizzo:** Piazza San Giovanni, 88046 Lamezia Terme CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-centrale-lamezia-terme
- **sito:** https://www.albergocentrale.eu/
- **Google Maps:** https://maps.google.com/?cid=2085633582934729460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-centrale-lamezia-terme.it.html

### 21. B&B La Casa Dama Guest-House
- **id:** `e3d6c455-b7fc-4924-b94a-12e430fb47d2`
- **source:** onboarding
- **slug:** `b-b-la-casa-dama-guest-house-lamezia-terme`
- **città:** Lamezia Terme
- **indirizzo:** Vico S. Giacomo, 88046 Lamezia Terme CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-dama-guest-house-lamezia-terme
- **sito:** https://gratis-4928899.webadorsite.com/
- **Google Maps:** https://maps.google.com/?cid=4703211733323780533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-dama-guest-house-lamezia-terme.it.html

### 22. B&B Lamezia Terme Centro - CIN IT079160C1S4XXGAYS
- **id:** `a4bc58ba-8271-47d3-8f0d-ca7baf1c214c`
- **source:** onboarding
- **slug:** `b-b-lamezia-terme-centro-cin-it079160c1s4xxgays-lamezia-terme`
- **città:** Lamezia Terme
- **indirizzo:** Via Isonzo, 23, 88046 Lamezia Terme CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lamezia-terme-centro-cin-it079160c1s4xxgays-lamezia-terme
- **sito:** https://www.booking.com/Share-NfRPcb
- **Google Maps:** https://maps.google.com/?cid=5197315378605200666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lamezia-terme-centro-cin-it079160c1s4xxgays-lamezia-terme.it.html

### 23. B&B SAN GIOVANNI - CIN IT079160C1Y3BCOQ6Y
- **id:** `e2fcdd4d-2605-43c6-906d-a4c9f6fcc2bb`
- **source:** onboarding
- **slug:** `b-b-san-giovanni-cin-it079160c1y3bcoq6y-lamezia-terme`
- **città:** Lamezia Terme
- **indirizzo:** Vico I°, Piazza San Giovanni, 8, 88046 Lamezia Terme CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-giovanni-cin-it079160c1y3bcoq6y-lamezia-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=319771381410917214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-giovanni-cin-it079160c1y3bcoq6y-lamezia-terme.it.html

### 24. La casa di Anna
- **id:** `521baa7c-b8bb-4aa3-8a7c-8bc56445f514`
- **source:** onboarding
- **slug:** `la-casa-di-anna-lamezia-terme`
- **città:** Lamezia Terme
- **indirizzo:** Via Damiano Chiesa, 20, 88046 Lamezia Terme CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-anna-lamezia-terme
- **sito:** https://bestplacesinmap.eu/la-casa-di-anna-lamezia-terme-italy?correlationID=6e58a953-7ed0-4540-b613-8aba92869a32
- **Google Maps:** https://maps.google.com/?cid=13463524306610362789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-anna-lamezia-terme.it.html

### 25. La Gerosa Guest House
- **id:** `bdaf6b61-793a-4ae4-b14f-819daf465923`
- **source:** onboarding
- **slug:** `la-gerosa-guest-house-lamezia-terme`
- **città:** Lamezia Terme
- **indirizzo:** Via del Progresso, 472, 88046 Lamezia Terme CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-gerosa-guest-house-lamezia-terme
- **sito:** http://gerosa-guesthouse.com.es/
- **Google Maps:** https://maps.google.com/?cid=2606042543520529237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-gerosa-guest-house-lamezia-terme.it.html

### 26. Residenze Cassoli - B&B - Luxury Hotel - Spa Relax
- **id:** `e87d6e5d-da35-4efa-8bed-565f4fb7cf68`
- **source:** onboarding
- **slug:** `residenze-cassoli-b-b-luxury-hotel-spa-relax-lamezia-terme`
- **città:** Lamezia Terme
- **indirizzo:** Via Loriedo, n. 9, 88046 Lamezia Terme CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenze-cassoli-b-b-luxury-hotel-spa-relax-lamezia-terme
- **sito:** http://www.residenzecassoli.it/
- **Google Maps:** https://maps.google.com/?cid=17410665341642030924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenze-cassoli-b-b-luxury-hotel-spa-relax-lamezia-terme.it.html

### 27. T Hotel Lamezia | Centro Benessere - Centro Congressi
- **id:** `0390d4f0-af0a-4d03-bf1c-0fb4be7feac7`
- **source:** onboarding
- **slug:** `t-hotel-lamezia-centro-benessere-centro-congress-lamezia-terme`
- **città:** Lamezia Terme
- **indirizzo:** SS 280 dei Due Mari, 88040 Lamezia Terme CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/t-hotel-lamezia-centro-benessere-centro-congress-lamezia-terme
- **sito:** http://www.thotelamezia.it/
- **Google Maps:** https://maps.google.com/?cid=8671033217277833932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/t-hotel-lamezia-centro-benessere-centro-congress-lamezia-terme.it.html

### 28. Villa Maria
- **id:** `9829caf7-b2e2-4cae-90db-b333311c90fd`
- **source:** onboarding
- **slug:** `villa-maria-lamezia-terme`
- **città:** Lamezia Terme
- **indirizzo:** Via Gioacchino Murat, 108, 88046 Lamezia Terme CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maria-lamezia-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=151569820293329281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maria-lamezia-terme.it.html

### 29. B&B Val Maschi
- **id:** `07bd4a2c-0d8f-49d1-bfe2-e2b1bb3d015e`
- **source:** onboarding
- **slug:** `b-b-val-maschi-canal-san-bovo`
- **città:** Lamon
- **indirizzo:** 32033 Lamon BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-val-maschi-canal-san-bovo
- **sito:** http://www.valmaschi.it/
- **Google Maps:** https://maps.google.com/?cid=3140845989963302045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-val-maschi-canal-san-bovo.it.html

### 30. Stella d'Oro Lamon
- **id:** `616340de-a734-41c9-8065-8b938c8961fa`
- **source:** onboarding
- **slug:** `stella-d-oro-lamon-canal-san-bovo`
- **città:** Lamon
- **indirizzo:** Via Roma, 7, 32033 Lamon BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-d-oro-lamon-canal-san-bovo
- **sito:** http://www.stelladorolamon.com/
- **Google Maps:** https://maps.google.com/?cid=3173337689773461521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-d-oro-lamon-canal-san-bovo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

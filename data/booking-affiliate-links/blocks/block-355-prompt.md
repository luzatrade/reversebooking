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

## Batch 355 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel La Noce
- **id:** `e379e3f1-b2d4-46b9-ba2a-677ce3cfd7f5`
- **source:** onboarding
- **slug:** `hotel-la-noce-chivasso`
- **città:** Chivasso
- **indirizzo:** Piazza Garibaldi, 10, 10034 Chivasso TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-noce-chivasso
- **sito:** http://www.hotel-lanoce.it/
- **Google Maps:** https://maps.google.com/?cid=14877351622544662146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-noce-chivasso.it.html

### 2. Residence Viali Chivasso
- **id:** `6341bb68-a2e1-4806-accd-030ec6bc8513`
- **source:** onboarding
- **slug:** `residence-viali-chivasso-chivasso`
- **città:** Chivasso
- **indirizzo:** Viale V. Veneto, 8, 10034 Chivasso TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-viali-chivasso-chivasso
- **sito:** https://affittacamere-viali-centro-chivasso.italiatourism.top/
- **Google Maps:** https://maps.google.com/?cid=8994316046645517745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-viali-chivasso-chivasso.it.html

### 3. La Villetta Suite
- **id:** `b0dac8f5-65a3-426d-962f-0c69e3e7e8da`
- **source:** onboarding
- **slug:** `la-villetta-suite-ciampino`
- **città:** Ciampino
- **indirizzo:** Via Bari, 52, 00043 Ciampino RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villetta-suite-ciampino
- **sito:** http://www.lavillettasuite.it/
- **Google Maps:** https://maps.google.com/?cid=1342886751812992653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villetta-suite-ciampino.it.html

### 4. B&B D'ALTRITEMPI - elegance in Cianciana
- **id:** `47f3b3df-365d-48e4-bd91-713030b6b93c`
- **source:** onboarding
- **slug:** `b-b-d-altritempi-elegance-in-cianciana-cianciana`
- **città:** Cianciana
- **indirizzo:** Via Gioacchino Rossini, 28, 92012 Cianciana AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-d-altritempi-elegance-in-cianciana-cianciana
- **sito:** https://www.daltritempi.it/
- **Google Maps:** https://maps.google.com/?cid=12748674257980790771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-d-altritempi-elegance-in-cianciana-cianciana.it.html

### 5. Central Park Hotel Terme
- **id:** `8d4e3151-584c-40a5-82fc-f1faf68fb15e`
- **source:** onboarding
- **slug:** `central-park-hotel-terme-cicciano`
- **città:** Cicciano
- **indirizzo:** Via A. de Luca, 6, 80033 Cicciano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/central-park-hotel-terme-cicciano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2131779399790749466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/central-park-hotel-terme-cicciano.it.html

### 6. Il Cortile - Bed & Breakfast Agriturismo
- **id:** `78c301d8-bc8c-4cc5-bca0-b90e527a28f2`
- **source:** onboarding
- **slug:** `il-cortile-bed-breakfast-agriturismo-cicciano`
- **città:** Cicciano
- **indirizzo:** Via Roma, 43, 80033 Cicciano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortile-bed-breakfast-agriturismo-cicciano
- **sito:** https://relait.cyou/il-cortile-9qiv56
- **Google Maps:** https://maps.google.com/?cid=13182435964105191522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortile-bed-breakfast-agriturismo-cicciano.it.html

### 7. Agriturismo Al Giovenzano
- **id:** `2034dd47-a253-4183-9c16-dc6ceb2536f5`
- **source:** onboarding
- **slug:** `agriturismo-al-giovenzano-ciciliano`
- **città:** Ciciliano
- **indirizzo:** Strada Provinciale Sambuci Cerreto, 00020 Ciciliano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-giovenzano-ciciliano
- **sito:** https://www.agriturismoalgiovenzano.it/
- **Google Maps:** https://maps.google.com/?cid=11043034160853256127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-giovenzano-ciciliano.it.html

### 8. Pilgrim's Hotel
- **id:** `817cc92e-4345-4d85-bcb3-6f7e50413e22`
- **source:** onboarding
- **slug:** `pilgrim-s-hotel-asola`
- **città:** Cicognolo
- **indirizzo:** SP33, 9, 26030 Cicognolo CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pilgrim-s-hotel-asola
- **sito:** https://www.pilgrimshotel.it/
- **Google Maps:** https://maps.google.com/?cid=14587667788293488282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pilgrim-s-hotel-asola.it.html

### 9. Albergo Nord America
- **id:** `fe7f23f4-20c8-4f4b-bfb5-6da3183a14d2`
- **source:** onboarding
- **slug:** `albergo-nord-america-cigliano`
- **città:** Cigliano
- **indirizzo:** Corso Gabriele D'Annunzio, 149, 13043 Cigliano VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-nord-america-cigliano
- **sito:** http://www.hotelristorantenordamerica.com/
- **Google Maps:** https://maps.google.com/?cid=4589587689856513623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-nord-america-cigliano.it.html

### 10. B&B Monteguzzo
- **id:** `eb539c67-1290-4ee7-983b-580caffe8593`
- **source:** onboarding
- **slug:** `b-b-monteguzzo-cigognola`
- **città:** Cigognola
- **indirizzo:** Strada per Monteguzzo, 6, 27040 Cigognola PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-monteguzzo-cigognola
- **sito:** http://www.bbmonteguzzo.it/
- **Google Maps:** https://maps.google.com/?cid=15709781526172558744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-monteguzzo-cigognola.it.html

### 11. B&B Castello Ristorante Pizzeria
- **id:** `2199a8c1-b5b3-4fa0-854c-dd7d7756e3a6`
- **source:** onboarding
- **slug:** `b-b-castello-ristorante-pizzeria-cimbergo`
- **città:** Cimbergo
- **indirizzo:** Via IV Novembre, 19, 25050 Cimbergo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-castello-ristorante-pizzeria-cimbergo
- **sito:** https://www.bb-castello.it/
- **Google Maps:** https://maps.google.com/?cid=5137667004078389887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-castello-ristorante-pizzeria-cimbergo.it.html

### 12. Casa Ennio by Villa Paola Ciminna
- **id:** `16c30864-2c6e-4c00-8096-6e077bdc9ab9`
- **source:** onboarding
- **slug:** `casa-ennio-by-villa-paola-ciminna-ciminna`
- **città:** Ciminna
- **indirizzo:** Corso Umberto I, 75, 90023 Ciminna PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ennio-by-villa-paola-ciminna-ciminna
- **sito:** https://www.airbnb.it/rooms/45554824?viralityEntryPoint=1&s=76
- **Google Maps:** https://maps.google.com/?cid=11293919923228397775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ennio-by-villa-paola-ciminna-ciminna.it.html

### 13. Fast Room
- **id:** `dd4e559a-d272-4c59-ad7c-ae9d1ccd526b`
- **source:** onboarding
- **slug:** `fast-room-ciminna`
- **città:** Ciminna
- **indirizzo:** Corso Umberto I, 182, 90023 Ciminna PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fast-room-ciminna
- **sito:** https://ourstayexperience.eu/fast-room-italy
- **Google Maps:** https://maps.google.com/?cid=10415874571000786746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fast-room-ciminna.it.html

### 14. Villa Nancy
- **id:** `dc95fce5-b5cf-4498-a4bf-401e086611ba`
- **source:** onboarding
- **slug:** `villa-nancy-cimitile`
- **città:** Cimitile
- **indirizzo:** Via Roma, 129, 80030 Cimitile NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-nancy-cimitile
- **sito:** https://my-stay-experience.eu/villa-nancy-b-b-di-charme-italy
- **Google Maps:** https://maps.google.com/?cid=18029113934764070154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-nancy-cimitile.it.html

### 15. Villa Vetrano
- **id:** `120d974a-80fc-48f8-87b0-b7a34f1eb62c`
- **source:** onboarding
- **slug:** `villa-vetrano-avella`
- **città:** Cimitile
- **indirizzo:** Via S. Donato, 8, 80030 Cimitile NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-vetrano-avella
- **sito:** http://villavetrano.holiduhost.com/
- **Google Maps:** https://maps.google.com/?cid=12372163894934510366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-vetrano-avella.it.html

### 16. Albergo ristorante Alla Rosa
- **id:** `2673df0a-7dea-4119-bbd0-1a4a63079d26`
- **source:** onboarding
- **slug:** `albergo-ristorante-alla-rosa-cimolais`
- **città:** Cimolais
- **indirizzo:** Via Cavour, 1, 33080 Cimolais PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-alla-rosa-cimolais
- **sito:** https://albergo-ristorante-alla-rosa.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=9004307062291408139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-alla-rosa-cimolais.it.html

### 17. B&B Al Fanfarin
- **id:** `a0a84f33-73b6-4c3e-8396-a4f3a74d3dec`
- **source:** onboarding
- **slug:** `b-b-al-fanfarin-alfiano-natta`
- **città:** Cinaglio
- **indirizzo:** Via Aldo Brosio, 7, 14020 Cinaglio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-fanfarin-alfiano-natta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1374631177297424247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-fanfarin-alfiano-natta.it.html

### 18. Locanda Della Casella
- **id:** `495987e7-8b37-41b7-b7ad-7d7a841f3660`
- **source:** onboarding
- **slug:** `locanda-della-casella-cineto-romano`
- **città:** Cineto Romano
- **indirizzo:** Via della Casella, 10, 00020 Cineto Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-della-casella-cineto-romano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3594075158856337088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-della-casella-cineto-romano.it.html

### 19. Agriturismo i Mori
- **id:** `1d8b1bfa-5502-4f0a-9522-b91b4bda24f5`
- **source:** onboarding
- **slug:** `agriturismo-i-mori-cingoli`
- **città:** Cingoli
- **indirizzo:** Via Pettovallone, 1, 62011 Cingoli MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-mori-cingoli
- **sito:** http://www.imori.net/
- **Google Maps:** https://maps.google.com/?cid=1482729164681548542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-mori-cingoli.it.html

### 20. Country House Binnella
- **id:** `f285d0e4-7249-4fe8-9913-6ebd40b7f359`
- **source:** onboarding
- **slug:** `country-house-binnella-cingoli`
- **città:** Cingoli
- **indirizzo:** Via Saltregna, 3, 62011 Cingoli MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-binnella-cingoli
- **sito:** http://www.countryhousebinnella.com/
- **Google Maps:** https://maps.google.com/?cid=16774830416451915856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-binnella-cingoli.it.html

### 21. Horti del Baio
- **id:** `cc7b7c47-9f2f-4167-8f0f-b895944f06ab`
- **source:** onboarding
- **slug:** `horti-del-baio-cingoli`
- **città:** Cingoli
- **indirizzo:** Castreccioni 13/a a 2 km dal chiosco Da Rosanna e li Monelli, 62011 Cingoli MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/horti-del-baio-cingoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7238269199417536033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/horti-del-baio-cingoli.it.html

### 22. Glamping Le Dune
- **id:** `8de9d6fb-e24b-4eeb-91c5-fbd9fc3d7265`
- **source:** onboarding
- **slug:** `glamping-le-dune-cinigiano`
- **città:** Cinigiano
- **indirizzo:** Località Ficari, SNC, 58044 Cinigiano GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/glamping-le-dune-cinigiano
- **sito:** https://www.glampingledune.it/
- **Google Maps:** https://maps.google.com/?cid=4981643260967914690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/glamping-le-dune-cinigiano.it.html

### 23. Hotel York
- **id:** `4e1a3e48-485e-41ce-be38-e66c4eee8b97`
- **source:** onboarding
- **slug:** `hotel-york-bovisio-masciago`
- **città:** Cinisello Balsamo
- **indirizzo:** Viale Marche, 19, 20092 Cinisello Balsamo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-york-bovisio-masciago
- **sito:** http://www.hotelyorkcinisello.it/
- **Google Maps:** https://maps.google.com/?cid=14379945342378730894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-york-bovisio-masciago.it.html

### 24. B&B Torre Pozzillo Beach
- **id:** `42549e00-06b1-4981-a007-05b0a22e8fca`
- **source:** onboarding
- **slug:** `b-b-torre-pozzillo-beach-cinisi`
- **città:** Cinisi
- **indirizzo:** Via Piraineto, 127, 90045 Cinisi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-torre-pozzillo-beach-cinisi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3591737139723858137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-torre-pozzillo-beach-cinisi.it.html

### 25. Cinisi 89 B&B
- **id:** `97e91ad3-de52-40fe-a57f-038e648deb33`
- **source:** onboarding
- **slug:** `cinisi-89-b-b-cinisi`
- **città:** Cinisi
- **indirizzo:** Via Luigi Einaudi, 89, 90045 Cinisi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cinisi-89-b-b-cinisi
- **sito:** http://cinisi89bandb.wix.com/cinisi-89
- **Google Maps:** https://maps.google.com/?cid=17676042730234645731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cinisi-89-b-b-cinisi.it.html

### 26. Domus Livi
- **id:** `973fd2ea-feef-4a2d-af56-b2f7666aeb8d`
- **source:** onboarding
- **slug:** `domus-livi-cinisi`
- **città:** Cinisi
- **indirizzo:** Via Venuti, 41, 90045 Cinisi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-livi-cinisi
- **sito:** https://domuslivi.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=7655844670368500769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-livi-cinisi.it.html

### 27. Kristal
- **id:** `86300df1-842f-4334-b48a-87509a6951fd`
- **source:** onboarding
- **slug:** `kristal-cinisi`
- **città:** Cinisi
- **indirizzo:** Corso Umberto I, 204A, 90045 Cinisi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kristal-cinisi
- **sito:** https://kristal.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=11875611672059697194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kristal-cinisi.it.html

### 28. Kunesias B&B Cinisi
- **id:** `029276a3-2179-45b8-9f9d-d6e33c09723f`
- **source:** onboarding
- **slug:** `kunesias-b-b-cinisi-cinisi`
- **città:** Cinisi
- **indirizzo:** Via Salvatore Badalamenti, 246, 90045 Cinisi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kunesias-b-b-cinisi-cinisi
- **sito:** http://www.kunesias.com/
- **Google Maps:** https://maps.google.com/?cid=5592533516943261661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kunesias-b-b-cinisi-cinisi.it.html

### 29. Le tre ninfe Cinisi
- **id:** `aa82c235-0264-46cd-8c64-98431958d0fd`
- **source:** onboarding
- **slug:** `le-tre-ninfe-cinisi-cinisi`
- **città:** Cinisi
- **indirizzo:** Via Gorizia, 3, 90045 Cinisi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-tre-ninfe-cinisi-cinisi
- **sito:** http://cinisi.com.es/
- **Google Maps:** https://maps.google.com/?cid=9451357630363228775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-tre-ninfe-cinisi-cinisi.it.html

### 30. Lucy's Cottage Cinisi
- **id:** `b1f0fba2-9caa-4e87-9dc7-98c4de39dd01`
- **source:** onboarding
- **slug:** `lucy-s-cottage-cinisi-cinisi`
- **città:** Cinisi
- **indirizzo:** Via Guglielmo Marconi, 21 M, 90045 Cinisi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lucy-s-cottage-cinisi-cinisi
- **sito:** https://www.booking.com/hotel/it/lucy-39-s-cottage.it.html?aid=356934&label=metagha-link-LUIT-hotel-1371746_dev-desktop_los-1_bw-12_dow-Wednesday_defdate-1_room-0_gstadt-2_rateid-public_aud-0_gacid-14530481938_mcid-50_ppa-1_clrid-0_ad-1_gstkid-0_checkin-20230222__lp-1008587_r-12340174371881484580&sid=3b5a65192c6c08d01c727fa5eac53724&all_sr_blocks=182290001_329727036_5_0_0;checkin=2023-02-22;checkout=2023-02-27;dest_id=-115569;dest_type=city;dist=0;group_adults=5;group_children=0;hapos=2;highlighted_blocks=182290001_329727036_5_0_0;hpos=2;matching_block_id=182290001_329727036_5_0_0;no_rooms=1;req_adults=5;req_children=0;room1=A%2CA%2CA%2CA%2CA;sb_price_type=total;sr_order=popularity;sr_pri_blocks=182290001_329727036_5_0_0__70000;srepoch=1676053679;srpvid=49fa81d7083e00de;type=total;ucfs=1&#hotelTmpl
- **Google Maps:** https://maps.google.com/?cid=11696651520234527360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lucy-s-cottage-cinisi-cinisi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 049 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Milano
- **id:** `b250f595-6195-4dea-b701-f0a8bf18464e`
- **source:** onboarding
- **slug:** `hotel-milano-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Via Martino Novi, 26, 22024 Lanzo D'intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-alta-valle-intelvi
- **sito:** http://www.hotelmilanolanzo.com/
- **Google Maps:** https://maps.google.com/?cid=16636652520216596083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-alta-valle-intelvi.it.html

### 2. Hotel Ristorante Valle Intelvi
- **id:** `28bb1156-2244-4cf2-85a0-5c96b8a7dcfa`
- **source:** onboarding
- **slug:** `hotel-ristorante-valle-intelvi-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Via Roma, 43, 22028 San Fedele Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-valle-intelvi-alta-valle-intelvi
- **sito:** http://www.hotelvalleintelvi.com/
- **Google Maps:** https://maps.google.com/?cid=7551246280736594686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-valle-intelvi-alta-valle-intelvi.it.html

### 3. Hotel Ristorante Vittoria
- **id:** `81bb6f59-ba59-4724-817f-173ea677df50`
- **source:** onboarding
- **slug:** `hotel-ristorante-vittoria-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Via Provinciale, 116, 22023 San Fedele Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-vittoria-alta-valle-intelvi
- **sito:** https://albergoristorantevittoria.it/
- **Google Maps:** https://maps.google.com/?cid=14848107625814019041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-vittoria-alta-valle-intelvi.it.html

### 4. La Locanda del Notaio
- **id:** `de8e16ff-6dd1-4a6d-83c9-dd534fbad2fa`
- **source:** onboarding
- **slug:** `la-locanda-del-notaio-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Località Piano delle Noci, 42 loc. Pellio, 22024 Alta Valle Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-notaio-alta-valle-intelvi
- **sito:** http://www.lalocandadelnotaio.com/
- **Google Maps:** https://maps.google.com/?cid=14476274910563890255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-notaio-alta-valle-intelvi.it.html

### 5. Locanda Corte di Pellio - B&B
- **id:** `208e801b-6247-4ccf-996a-f9adab148c8d`
- **source:** onboarding
- **slug:** `locanda-corte-di-pellio-b-b-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Piazza 20 Settembre, 22024 Pellio Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-corte-di-pellio-b-b-alta-valle-intelvi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7293452308741315829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-corte-di-pellio-b-b-alta-valle-intelvi.it.html

### 6. Villa Alma Lake Como Bed and Breakfast - your Alpine Retreat
- **id:** `8464f4fb-59be-426a-a38f-faa13ddd34f5`
- **source:** onboarding
- **slug:** `villa-alma-lake-como-bed-and-breakfast-your-alpi-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Via Blessagno, 37/39, 22023 San Fedele Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-alma-lake-como-bed-and-breakfast-your-alpi-alta-valle-intelvi
- **sito:** http://www.villaalmalakecomo.com/
- **Google Maps:** https://maps.google.com/?cid=14935203854289031934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-alma-lake-como-bed-and-breakfast-your-alpi-alta-valle-intelvi.it.html

### 7. Villa San Fedele - Hotel
- **id:** `858e670d-1792-4fb1-a231-a5ecf7d7cf2c`
- **source:** onboarding
- **slug:** `villa-san-fedele-hotel-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Via S. Rocco, 2, 22023 San Fedele Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-san-fedele-hotel-alta-valle-intelvi
- **sito:** http://www.villasanfedele.com/
- **Google Maps:** https://maps.google.com/?cid=2090837767446898952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-san-fedele-hotel-alta-valle-intelvi.it.html

### 8. Villa San Giorgio (Alta Valle Intelvi, Como)
- **id:** `15c4c736-79b4-428d-9a23-454ac38399ca`
- **source:** onboarding
- **slug:** `villa-san-giorgio-alta-valle-intelvi-como-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** 22024 Alta Valle Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-san-giorgio-alta-valle-intelvi-como-alta-valle-intelvi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13344024041249688020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-san-giorgio-alta-valle-intelvi-como-alta-valle-intelvi.it.html

### 9. "San Francesco" Bed & Breakfast
- **id:** `4b7177b7-2f3d-490f-8ce8-e9d3bcd9856a`
- **source:** onboarding
- **slug:** `san-francesco-bed-breakfast-altamura`
- **città:** Altamura
- **indirizzo:** Via Sant'Andrea, 6, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-francesco-bed-breakfast-altamura
- **sito:** http://www.sanfrancescoaltamura.it/
- **Google Maps:** https://maps.google.com/?cid=12636122597389133580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-francesco-bed-breakfast-altamura.it.html

### 10. B & B Panorama Lucano - Foresteria Multicamere
- **id:** `96c5dfcf-5df2-4ff6-a261-694b1591038f`
- **source:** onboarding
- **slug:** `b-b-panorama-lucano-foresteria-multicamere-altamura`
- **città:** Altamura
- **indirizzo:** Via Treviso, 9, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-panorama-lucano-foresteria-multicamere-altamura
- **sito:** https://panoramalucano.myweb.smoobu.com/
- **Google Maps:** https://maps.google.com/?cid=5323535516280948382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-panorama-lucano-foresteria-multicamere-altamura.it.html

### 11. B&B Capovento della Murgia
- **id:** `a470f379-4d73-47c2-86f2-a07e3c9e50e2`
- **source:** onboarding
- **slug:** `b-b-capovento-della-murgia-altamura`
- **città:** Altamura
- **indirizzo:** Via Harrar, 28, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-capovento-della-murgia-altamura
- **sito:** http://www.capoventodellamurgia.it/
- **Google Maps:** https://maps.google.com/?cid=18258954909916417851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-capovento-della-murgia-altamura.it.html

### 12. B&B Casa Felda
- **id:** `77ff56ca-3c17-45f5-971b-d7b1644204b5`
- **source:** onboarding
- **slug:** `b-b-casa-felda-altamura`
- **città:** Altamura
- **indirizzo:** Via Ruggiero Paolo, 9, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-felda-altamura
- **sito:** http://www.casafelda.it/
- **Google Maps:** https://maps.google.com/?cid=6488919558165761572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-felda-altamura.it.html

### 13. B&B Casa Pinto
- **id:** `d8caeba8-3bd7-4e13-be5a-7ab75c98d64e`
- **source:** onboarding
- **slug:** `b-b-casa-pinto-altamura`
- **città:** Altamura
- **indirizzo:** Via Caprera, n°5, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-pinto-altamura
- **sito:** http://www.residenzapinto.it/
- **Google Maps:** https://maps.google.com/?cid=16260968491499767282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-pinto-altamura.it.html

### 14. Beb Luna Federiciana
- **id:** `db9d3058-08a0-49a2-8ea2-df8158870005`
- **source:** onboarding
- **slug:** `beb-luna-federiciana-altamura`
- **città:** Altamura
- **indirizzo:** Claustro Labriola, 18, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-luna-federiciana-altamura
- **sito:** http://www.beblunafedericiana.it/
- **Google Maps:** https://maps.google.com/?cid=13791790554750325045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-luna-federiciana-altamura.it.html

### 15. Bed and Breakfast 1951
- **id:** `00210d5c-5239-4061-b361-09889392c139`
- **source:** onboarding
- **slug:** `bed-and-breakfast-1951-altamura`
- **città:** Altamura
- **indirizzo:** Via 1ª Traversa Viale Traiano, 5, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-1951-altamura
- **sito:** http://www.beb1951altamura.it/
- **Google Maps:** https://maps.google.com/?cid=901946204361353575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-1951-altamura.it.html

### 16. deB&SPA
- **id:** `947c28f8-af61-4e5a-8770-e89cac6d3092`
- **source:** onboarding
- **slug:** `deb-spa-altamura`
- **città:** Altamura
- **indirizzo:** Via Cristoforo Colombo, 13/15 17a, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/deb-spa-altamura
- **sito:** https://debespa.it/
- **Google Maps:** https://maps.google.com/?cid=16037562074010771283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/deb-spa-altamura.it.html

### 17. Dimora Belfiore
- **id:** `2e78c550-0047-4a54-a7aa-d371c29bdfe0`
- **source:** onboarding
- **slug:** `dimora-belfiore-belfiore`
- **città:** Altamura
- **indirizzo:** Via Martiri di Belfiore, 10, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-belfiore-belfiore
- **sito:** https://www.booking.com/Share-qi0SLv
- **Google Maps:** https://maps.google.com/?cid=9118090252071272409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-belfiore-belfiore.it.html

### 18. Hotel Fuori Le Mura
- **id:** `375f8fa7-398e-404f-944e-447abdb6dfde`
- **source:** onboarding
- **slug:** `hotel-fuori-le-mura-altamura`
- **città:** Altamura
- **indirizzo:** Via Maestri del Lavoro, 5, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fuori-le-mura-altamura
- **sito:** http://www.hotelfuorilemura.it/
- **Google Maps:** https://maps.google.com/?cid=6992887494373298667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fuori-le-mura-altamura.it.html

### 19. Hotel San Nicola
- **id:** `47ddef26-8bb0-481c-abf1-552ecc283f60`
- **source:** onboarding
- **slug:** `hotel-san-nicola-altamura`
- **città:** Altamura
- **indirizzo:** Via G. B, Via G. Manfredi, 29, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-nicola-altamura
- **sito:** http://hotelsannicola.com/
- **Google Maps:** https://maps.google.com/?cid=10315657434063556527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-nicola-altamura.it.html

### 20. Il Borgo Antico - Bed & Breakfast Altamura
- **id:** `0c0dddc4-fd25-472a-ba78-e297c5f87b3b`
- **source:** onboarding
- **slug:** `il-borgo-antico-bed-breakfast-altamura-altamura`
- **città:** Altamura
- **indirizzo:** Claustro Patella, 1, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-antico-bed-breakfast-altamura-altamura
- **sito:** https://www.ilborgoantico.puglia.it/%20cod.CIN:IT072004C100034278
- **Google Maps:** https://maps.google.com/?cid=4683970462485202503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-antico-bed-breakfast-altamura-altamura.it.html

### 21. Il Nido Dei Falchi B&B
- **id:** `4b2b1054-d0f9-41f2-954d-d093a60d9ec0`
- **source:** onboarding
- **slug:** `il-nido-dei-falchi-b-b-altamura`
- **città:** Altamura
- **indirizzo:** Corso Federico II di Svevia, 105, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-nido-dei-falchi-b-b-altamura
- **sito:** https://www.ilnidodeifalchi.it/it/
- **Google Maps:** https://maps.google.com/?cid=1703945194385090454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-nido-dei-falchi-b-b-altamura.it.html

### 22. Il Paradiso a Claustro Inferno B&B
- **id:** `11db7bd3-f242-424c-b0d9-47f01d9061b0`
- **source:** onboarding
- **slug:** `il-paradiso-a-claustro-inferno-b-b-altamura`
- **città:** Altamura
- **indirizzo:** Claustro Inferno, 3, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-paradiso-a-claustro-inferno-b-b-altamura
- **sito:** http://www.topaltamurabeb.it/
- **Google Maps:** https://maps.google.com/?cid=12521841707599503172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-paradiso-a-claustro-inferno-b-b-altamura.it.html

### 23. Il Soprano B&B Altamura
- **id:** `1fbaec69-f096-47ad-b917-5d1a2ae6a006`
- **source:** onboarding
- **slug:** `il-soprano-b-b-altamura-altamura`
- **città:** Altamura
- **indirizzo:** Via Santa Caterina, 43, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-soprano-b-b-altamura-altamura
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7062376542272671283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-soprano-b-b-altamura-altamura.it.html

### 24. L'incanto Delle Mura | Boutique B&B Altamura
- **id:** `1f57748b-a4ca-4700-9b53-1aefbf08e467`
- **source:** onboarding
- **slug:** `l-incanto-delle-mura-boutique-b-b-altamura-altamura`
- **città:** Altamura
- **indirizzo:** Via Marsala, 2/4, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-incanto-delle-mura-boutique-b-b-altamura-altamura
- **sito:** https://lincantodellemura.com/
- **Google Maps:** https://maps.google.com/?cid=16208371716051529076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-incanto-delle-mura-boutique-b-b-altamura-altamura.it.html

### 25. La locanda di Alice
- **id:** `e5c0f1c1-c99c-4ccc-bfd1-36c20a412679`
- **source:** onboarding
- **slug:** `la-locanda-di-alice-altamura`
- **città:** Altamura
- **indirizzo:** Via Domenico Santoro, 6, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-di-alice-altamura
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3066871999154580360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-di-alice-altamura.it.html

### 26. La Neviera | Apulia Rooms
- **id:** `b8d0ee1f-2563-4fd3-943f-890c5bd59d0e`
- **source:** onboarding
- **slug:** `la-neviera-apulia-rooms-al`
- **città:** Altamura
- **indirizzo:** Claustro Michele Oreste, 5/6, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-neviera-apulia-rooms-al
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13088197417824746108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-neviera-apulia-rooms-al.it.html

### 27. Malandrì B&B
- **id:** `d0432afe-651d-44df-9ea7-54a3deee400c`
- **source:** onboarding
- **slug:** `malandri-b-b-altamura`
- **città:** Altamura
- **indirizzo:** Via Solofrano, 2, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/malandri-b-b-altamura
- **sito:** http://www.malandri.eu/
- **Google Maps:** https://maps.google.com/?cid=6704162078278685932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/malandri-b-b-altamura.it.html

### 28. Masseria Conti Filo - B&B ALTAMURA
- **id:** `71715333-c7dc-4e9b-8678-ac00e3e7ce0c`
- **source:** onboarding
- **slug:** `masseria-conti-filo-b-b-altamura-altamura`
- **città:** Altamura
- **indirizzo:** SP79 KM 6 Strada Provinciale Altamura-Cassano, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-conti-filo-b-b-altamura-altamura
- **sito:** http://www.masseriacontifilo.it/home
- **Google Maps:** https://maps.google.com/?cid=7928339469942668926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-conti-filo-b-b-altamura-altamura.it.html

### 29. Mattei Luxury B&B
- **id:** `add095d9-24a1-4210-a24f-2dae6152865d`
- **source:** onboarding
- **slug:** `mattei-luxury-b-b-altamura`
- **città:** Altamura
- **indirizzo:** Via Michele Continisio, 1/3, 5, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mattei-luxury-b-b-altamura
- **sito:** https://www.matteibeb.it/
- **Google Maps:** https://maps.google.com/?cid=15129988769438366861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mattei-luxury-b-b-altamura.it.html

### 30. Room26
- **id:** `47baae1d-27ab-4995-807d-12c1d2f79c3a`
- **source:** onboarding
- **slug:** `room26-altamura`
- **città:** Altamura
- **indirizzo:** Via Piemonte, 26, 70022 Altamura BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room26-altamura
- **sito:** https://pugliahotel24.it/room-26/
- **Google Maps:** https://maps.google.com/?cid=14898308296097298456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room26-altamura.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

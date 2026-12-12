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

## Batch 073 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Locanda al lago
- **id:** `6c8f76d3-53a1-47a0-9068-b2f8ac103082`
- **source:** onboarding
- **slug:** `la-locanda-al-lago-anzola-d-ossola`
- **città:** Anzola d'Ossola
- **indirizzo:** Via 42 Martiri, 24, 28924 Fondotoce VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-al-lago-anzola-d-ossola
- **sito:** http://www.allago.it/
- **Google Maps:** https://maps.google.com/?cid=8193959897033152749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-al-lago-anzola-d-ossola.it.html

### 2. A casa di Nanni
- **id:** `95d825bd-9cf1-4dfe-9dfc-327ecbb42948`
- **source:** onboarding
- **slug:** `a-casa-di-nanni-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via Eugenio Montale, 4, 40011 Anzola dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-nanni-anzola-dell-emilia
- **sito:** https://acasadinanni.com/
- **Google Maps:** https://maps.google.com/?cid=16131248208346653598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-nanni-anzola-dell-emilia.it.html

### 3. Accogliente appartamento Anzola dell' emilia
- **id:** `57b03479-1c81-4984-9cf0-7cc63d44cb74`
- **source:** onboarding
- **slug:** `accogliente-appartamento-anzola-dell-emilia-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via Emilia, 125, 40011 Anzola dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/accogliente-appartamento-anzola-dell-emilia-anzola-dell-emilia
- **sito:** https://stayo.eu/accogliente-appartamento-anzola-dell-emilia/
- **Google Maps:** https://maps.google.com/?cid=1608990070273611680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/accogliente-appartamento-anzola-dell-emilia-anzola-dell-emilia.it.html

### 4. Affittacamere di Andrea Bertolino Anzola dell'Emilia - Double Room with Shared Bathroom
- **id:** `0a3c0e17-5fce-44c2-9b8b-5775ac18233b`
- **source:** onboarding
- **slug:** `affittacamere-di-andrea-bertolino-anzola-dell-em-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** 40011 Anzola dell'Emilia BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-di-andrea-bertolino-anzola-dell-em-anzola-dell-emilia
- **sito:** https://www.bluepillow.it/search/627d2469df4f49af9b33f0f0/825527602?dest=bkng&cat=House&lat=44.54665&lng=11.19589&language=it
- **Google Maps:** https://maps.google.com/?cid=15180713295661430536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-di-andrea-bertolino-anzola-dell-em-anzola-dell-emilia.it.html

### 5. Affittacamere di Andrea Bertolino Anzola dell'Emilia - Twin Room with Balcony
- **id:** `43339257-aa30-4aeb-a3b0-56ac59bb07fd`
- **source:** onboarding
- **slug:** `affittacamere-di-andrea-bertolino-anzola-dell-em-anzola-dell-emilia-4`
- **città:** Anzola dell'Emilia
- **indirizzo:** 40011 Anzola dell'Emilia BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-di-andrea-bertolino-anzola-dell-em-anzola-dell-emilia-4
- **sito:** https://www.bluepillow.it/search/627d2469df4f49af9b33f0f0?dest=bkng&cat=House&lat=44.54665&lng=11.19589&language=it
- **Google Maps:** https://maps.google.com/?cid=7620931833364773648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-di-andrea-bertolino-anzola-dell-em-anzola-dell-emilia-4.it.html

### 6. Affittacamere di Andrea Bertolino Anzola dell'Emilia - Twin Room with Balcony
- **id:** `34305bc1-d589-47e7-93aa-8dbb36b837db`
- **source:** onboarding
- **slug:** `affittacamere-di-andrea-bertolino-anzola-dell-em-anzola-dell-emilia-3`
- **città:** Anzola dell'Emilia
- **indirizzo:** 40011 Anzola dell'Emilia BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-di-andrea-bertolino-anzola-dell-em-anzola-dell-emilia-3
- **sito:** https://www.bluepillow.it/search/627d2469df4f49af9b33f0f0/825527601?dest=bkng&cat=House&lat=44.54665&lng=11.19589&language=it
- **Google Maps:** https://maps.google.com/?cid=6739394543361228154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-di-andrea-bertolino-anzola-dell-em-anzola-dell-emilia-3.it.html

### 7. Affittacamere di Andrea Bertolino Anzola dell'Emilia - Twin Room With Balcony
- **id:** `d32a81fd-0234-4a56-abe3-10356477cae2`
- **source:** onboarding
- **slug:** `affittacamere-di-andrea-bertolino-anzola-dell-em-anzola-dell-emilia-2`
- **città:** Anzola dell'Emilia
- **indirizzo:** 40011 Anzola dell'Emilia BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-di-andrea-bertolino-anzola-dell-em-anzola-dell-emilia-2
- **sito:** https://www.freecancellations.com/search/F2ZyS1IGG3RRDVVVDVlSEgtYChxnE1xB?lat=44.54665&lng=11.19589&language=it
- **Google Maps:** https://maps.google.com/?cid=1683973293036896163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-di-andrea-bertolino-anzola-dell-em-anzola-dell-emilia-2.it.html

### 8. Alan Hotel
- **id:** `c207d59f-71b0-4c4d-8edb-724202b00d2e`
- **source:** onboarding
- **slug:** `alan-hotel-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via Emilia, 46/B, 40011 Anzola dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alan-hotel-anzola-dell-emilia
- **sito:** https://www.alanhotel.com/
- **Google Maps:** https://maps.google.com/?cid=18431637554610710157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alan-hotel-anzola-dell-emilia.it.html

### 9. B&B Antico fienile
- **id:** `22d0c16d-b8cd-41e1-ac83-d3369879eeff`
- **source:** onboarding
- **slug:** `b-b-antico-fienile-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via Emilia, 64/A, 40011 Anzola dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antico-fienile-anzola-dell-emilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16287894295351286489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antico-fienile-anzola-dell-emilia.it.html

### 10. B&B Pitstop
- **id:** `0c826ad8-9ec5-40d0-a88a-47941ca93007`
- **source:** onboarding
- **slug:** `b-b-pitstop-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via Emilia, 22, 40011 Anzola dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pitstop-anzola-dell-emilia
- **sito:** https://www.booking.com/hotel/it/bbpitstop.it.html?label=gen173nr-1DCAEoggI46AdIM1gEaHGIAQGYARS4ARjIAQ3YAQPoAQGIAgGoAgS4AqWf6foFwAIB0gIkMzQxZjc1ZWEtZjFlZS00YjBkLThmNTAtMGY5OGNiMDNkNjUz2AIE4AIB;sid=4c5998134497df3db16cb875bac6d2aa;dest_id=-110497;dest_type=city;dist=0;group_adults=2;group_children=0;hapos=1;hpos=1;no_rooms=1;room1=A,A;sb_price_type=total;sr_order=popularity;srepoch=1599754165;srpvid=359f719aa43b01a2;type=total;ucfs=1&#hotelTmpl
- **Google Maps:** https://maps.google.com/?cid=2617673691574612991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pitstop-anzola-dell-emilia.it.html

### 11. Bed & Breakfast Anzola
- **id:** `d2575c9d-6f62-43ec-a67b-31e4c6ad6b53`
- **source:** onboarding
- **slug:** `bed-breakfast-anzola-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** casa singola, Via XXV Aprile, 7, 40011 Anzola dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-anzola-anzola-dell-emilia
- **sito:** https://bed-breakfast-anzola.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=6671041231034135113&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-anzola-anzola-dell-emilia.it.html

### 12. carla's house
- **id:** `e5b6d6d4-b2e2-48fd-94e0-14b3234fa986`
- **source:** onboarding
- **slug:** `carla-s-house-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via del Risorgimento, 37, 40011 Anzola dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carla-s-house-anzola-dell-emilia
- **sito:** https://centralstay.eu/carlas-house-anzola-dell-emilia/
- **Google Maps:** https://maps.google.com/?cid=15213625901106196423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carla-s-house-anzola-dell-emilia.it.html

### 13. Emilia381 Suite
- **id:** `552e34e2-94fd-4e52-8720-d5afa475b098`
- **source:** onboarding
- **slug:** `emilia381-suite-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via Emilia, 381, 40011 Anzola dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/emilia381-suite-anzola-dell-emilia
- **sito:** https://emilia381suite.affittacamere-bologna.it/
- **Google Maps:** https://maps.google.com/?cid=2926011731647797280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/emilia381-suite-anzola-dell-emilia.it.html

### 14. Hotel Motel Maxim Bologna
- **id:** `1474f3d5-ea3d-4390-b83a-9503a25f2165`
- **source:** onboarding
- **slug:** `hotel-motel-maxim-bologna-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via Stradellazzo, 1, 40011 Anzola dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-maxim-bologna-anzola-dell-emilia
- **sito:** https://maximmotelbologna.it/
- **Google Maps:** https://maps.google.com/?cid=11525286270373940102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-maxim-bologna-anzola-dell-emilia.it.html

### 15. Hotel Samoggia
- **id:** `959c05b1-0105-40c1-88a8-685c8abab266`
- **source:** onboarding
- **slug:** `hotel-samoggia-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via Samoggia, 92, 40056 Crespellano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-samoggia-anzola-dell-emilia
- **sito:** https://hotel-samoggia.percorsiitaliani.top/
- **Google Maps:** https://maps.google.com/?cid=18347973594954096317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-samoggia-anzola-dell-emilia.it.html

### 16. Hotel Verdemilia
- **id:** `f4b54691-9109-4ec7-a3a3-ffe411d01c13`
- **source:** onboarding
- **slug:** `hotel-verdemilia-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via Emilia, 65, 40011 Anzola dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-verdemilia-anzola-dell-emilia
- **sito:** https://hotelverdemilia.it/
- **Google Maps:** https://maps.google.com/?cid=1894435245371124760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-verdemilia-anzola-dell-emilia.it.html

### 17. La collinetta B&B
- **id:** `3a30cf23-4eab-4d62-90aa-0fd373f4060f`
- **source:** onboarding
- **slug:** `la-collinetta-b-b-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via Provinciale, 57, 40056 Crespellano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-collinetta-b-b-anzola-dell-emilia
- **sito:** https://www.lacollinettabb.it/
- **Google Maps:** https://maps.google.com/?cid=14695977720117425022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-collinetta-b-b-anzola-dell-emilia.it.html

### 18. la Viola
- **id:** `85fcd236-6208-4b7e-9a23-89c998153a07`
- **source:** onboarding
- **slug:** `la-viola-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via Giacomo Matteotti, 31, 40011 Anzola dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-viola-anzola-dell-emilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1862208922270437790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-viola-anzola-dell-emilia.it.html

### 19. San Vincenzo Rooms
- **id:** `36e2c1df-5785-4c64-84c5-d7bce086ef5a`
- **source:** onboarding
- **slug:** `san-vincenzo-rooms-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via Stradellazzo, 8, 40011 Anzola dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-vincenzo-rooms-anzola-dell-emilia
- **sito:** https://www.sanvincenzorooms.com/it
- **Google Maps:** https://maps.google.com/?cid=1818978911479078573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-vincenzo-rooms-anzola-dell-emilia.it.html

### 20. Santa Caterina 1604 Suites
- **id:** `27b680b5-f30b-410d-b7d4-5dd04a204e50`
- **source:** onboarding
- **slug:** `santa-caterina-1604-suites-anzola-dell-emilia`
- **città:** Anzola dell'Emilia
- **indirizzo:** Via Emilia, 78A, 40011 Anzola dell'Emilia BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santa-caterina-1604-suites-anzola-dell-emilia
- **sito:** https://santacaterinasuites.it/
- **Google Maps:** https://maps.google.com/?cid=16694885350252836472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santa-caterina-1604-suites-anzola-dell-emilia.it.html

### 21. Accogliente bilocale in zona centrale
- **id:** `adbb6dbc-8dc5-46cc-ad21-6aca84c67bf9`
- **source:** onboarding
- **slug:** `accogliente-bilocale-in-zona-centrale-aosta`
- **città:** Aosta
- **indirizzo:** Via Chavanne, 17, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/accogliente-bilocale-in-zona-centrale-aosta
- **sito:** https://bilocale.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=8714053181503331550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/accogliente-bilocale-in-zona-centrale-aosta.it.html

### 22. Agriturismo la Viggni de Crest
- **id:** `3cdbd144-f474-41c1-8d88-095eb2f92631`
- **source:** onboarding
- **slug:** `agriturismo-la-viggni-de-crest-ala-di-stura`
- **città:** Aosta
- **indirizzo:** Via de Beauregard, 29, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-viggni-de-crest-ala-di-stura
- **sito:** http://www.agricrest.com/
- **Google Maps:** https://maps.google.com/?cid=7020422358690570392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-viggni-de-crest-ala-di-stura.it.html

### 23. Al Caminetto
- **id:** `9f28e208-1d9a-4cfb-95cb-d8483a95190b`
- **source:** onboarding
- **slug:** `al-caminetto-aosta`
- **città:** Aosta
- **indirizzo:** Via Canonico Giuseppe Brèan Nr, 33, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-caminetto-aosta
- **sito:** http://www.hotelalcaminetto.info/
- **Google Maps:** https://maps.google.com/?cid=8779950271733102219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-caminetto-aosta.it.html

### 24. Albergo Mancuso del Voison
- **id:** `c93464fe-3128-4c48-9558-cd36ab42e685`
- **source:** onboarding
- **slug:** `albergo-mancuso-del-voison-aosta`
- **città:** Aosta
- **indirizzo:** Chemin de Voison, 32, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-mancuso-del-voison-aosta
- **sito:** http://www.albergomancuso.com/
- **Google Maps:** https://maps.google.com/?cid=15123766440090735166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-mancuso-del-voison-aosta.it.html

### 25. B&B Ambrosia
- **id:** `af74ff39-4824-439a-9386-1f7eca9cdd88`
- **source:** onboarding
- **slug:** `b-b-ambrosia-aosta`
- **città:** Aosta
- **indirizzo:** Frazione Arpuilles, 94H, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ambrosia-aosta
- **sito:** http://www.bedbreakfastaosta.com/
- **Google Maps:** https://maps.google.com/?cid=8985280131921295310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ambrosia-aosta.it.html

### 26. B&B Le Rêve Charmant
- **id:** `3a24f212-de7e-4da3-adc5-9179d5c5b8a2`
- **source:** onboarding
- **slug:** `b-b-le-reve-charmant-aosta`
- **città:** Aosta
- **indirizzo:** Via Marché-Vaudan, 6, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-reve-charmant-aosta
- **sito:** http://www.lerevecharmant.com/
- **Google Maps:** https://maps.google.com/?cid=16807210347312675500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-reve-charmant-aosta.it.html

### 27. Domus Antica Aosta
- **id:** `9156affc-1b88-4969-ba76-410dbf7909af`
- **source:** onboarding
- **slug:** `domus-antica-aosta-aosta`
- **città:** Aosta
- **indirizzo:** Via Édouard Aubert, 56, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-antica-aosta-aosta
- **sito:** https://www.domusanticaaosta.com/
- **Google Maps:** https://maps.google.com/?cid=7668087499728318818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-antica-aosta-aosta.it.html

### 28. HB Aosta Hotel
- **id:** `71b213d9-ee54-44ba-8fe2-37474634037a`
- **source:** onboarding
- **slug:** `hb-aosta-hotel-aosta`
- **città:** Aosta
- **indirizzo:** Via Malherbes, 18/A, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hb-aosta-hotel-aosta
- **sito:** http://www.hbaostahotel.com/
- **Google Maps:** https://maps.google.com/?cid=18259378279682301546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hb-aosta-hotel-aosta.it.html

### 29. Hostellerie Du Cheval Blanc
- **id:** `78f0325a-0a6c-4433-ba21-057df7f2235f`
- **source:** onboarding
- **slug:** `hostellerie-du-cheval-blanc-aosta`
- **città:** Aosta
- **indirizzo:** Rue, Via Clavalité, 20, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hostellerie-du-cheval-blanc-aosta
- **sito:** http://www.chevalblanc.it/
- **Google Maps:** https://maps.google.com/?cid=1361172369204914325&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hostellerie-du-cheval-blanc-aosta.it.html

### 30. Hotel Roma
- **id:** `a4ae8b17-dc3b-42de-b441-1b08df3f3238`
- **source:** onboarding
- **slug:** `hotel-roma-aosta`
- **città:** Aosta
- **indirizzo:** Via Torino, 7, 11100 Aosta AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roma-aosta
- **sito:** https://hotelroma-aosta.it/
- **Google Maps:** https://maps.google.com/?cid=9787468174811226051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roma-aosta.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

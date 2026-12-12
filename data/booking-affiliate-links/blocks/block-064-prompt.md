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

## Batch 064 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Dolomiti Hotel Olimpia
- **id:** `26aaa8b0-68c0-46c3-b0da-4ec80f8f966b`
- **source:** onboarding
- **slug:** `dolomiti-hotel-olimpia-andalo`
- **città:** Andalo
- **indirizzo:** Via Paganella, 19, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolomiti-hotel-olimpia-andalo
- **sito:** https://dolomitihotelolimpia.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=14577873000686017555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolomiti-hotel-olimpia-andalo.it.html

### 2. Garden Wellness Hotel - Andalo Trentino
- **id:** `e25b3a5e-4308-41a1-808b-dc54be27e127`
- **source:** onboarding
- **slug:** `garden-wellness-hotel-andalo-trentino-andalo`
- **città:** Andalo
- **indirizzo:** Viale Trento, 19, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-wellness-hotel-andalo-trentino-andalo
- **sito:** http://www.gardenandalo.com/
- **Google Maps:** https://maps.google.com/?cid=13475631882417648308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-wellness-hotel-andalo-trentino-andalo.it.html

### 3. Grand Hotel Piz Galin
- **id:** `089c8d63-56ca-492c-af2c-d0c4d12b91f5`
- **source:** onboarding
- **slug:** `grand-hotel-piz-galin-andalo`
- **città:** Andalo
- **indirizzo:** Via Dossi, 1, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-piz-galin-andalo
- **sito:** https://www.pizgalin.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=18383076298697214133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-piz-galin-andalo.it.html

### 4. Hotel Al Plan
- **id:** `a9d26094-558e-4599-9cd2-a3bc9b10a4bd`
- **source:** onboarding
- **slug:** `hotel-al-plan-andalo`
- **città:** Andalo
- **indirizzo:** Viale Trento, 5, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-plan-andalo
- **sito:** http://www.hotelalplan.com/
- **Google Maps:** https://maps.google.com/?cid=15716350440480077894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-plan-andalo.it.html

### 5. Hotel Andalo
- **id:** `57eea874-4d82-4d27-aa88-1ce9cd7f7022`
- **source:** onboarding
- **slug:** `hotel-andalo-andalo`
- **città:** Andalo
- **indirizzo:** Piazzale Paganella, 7, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-andalo-andalo
- **sito:** https://www.hotel-andalo.info/?utm_source=google-my-business
- **Google Maps:** https://maps.google.com/?cid=15235116393493939250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-andalo-andalo.it.html

### 6. Hotel Dal Bon
- **id:** `382adfc7-6505-41fc-9783-45447ae238f2`
- **source:** onboarding
- **slug:** `hotel-dal-bon-andalo`
- **città:** Andalo
- **indirizzo:** Via Dossi, 4, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dal-bon-andalo
- **sito:** https://www.hoteldalbon.com/
- **Google Maps:** https://maps.google.com/?cid=18158854189618456283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dal-bon-andalo.it.html

### 7. Hotel Dolce Avita
- **id:** `b33ff6ff-6f73-4c56-8392-f80ec1c99f63`
- **source:** onboarding
- **slug:** `hotel-dolce-avita-andalo`
- **città:** Andalo
- **indirizzo:** Via del Moro, 1, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dolce-avita-andalo
- **sito:** https://www.hoteldolceavita.it/?utm_source=google&utm_medium=mybusiness&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=6792542434994071778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dolce-avita-andalo.it.html

### 8. Hotel Eden Andalo - Mountain Lifestyle
- **id:** `ad74602a-87fe-4c2d-9d38-3b3ffed594f7`
- **source:** onboarding
- **slug:** `hotel-eden-andalo-mountain-lifestyle-andalo`
- **città:** Andalo
- **indirizzo:** Via Paganella, 25, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-andalo-mountain-lifestyle-andalo
- **sito:** https://www.hoteledenandalo.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=5397116374834847586&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-andalo-mountain-lifestyle-andalo.it.html

### 9. Hotel Garni La Roccia
- **id:** `7e5fd6ff-bf40-47cb-9cc3-b64d3a003e3d`
- **source:** onboarding
- **slug:** `hotel-garni-la-roccia-andalo`
- **città:** Andalo
- **indirizzo:** Via Ponte Lambin, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-la-roccia-andalo
- **sito:** http://www.larocciaandalo.it/
- **Google Maps:** https://maps.google.com/?cid=13649935909836699380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-la-roccia-andalo.it.html

### 10. Hotel Ghezzi
- **id:** `6a5074ed-bfcb-480d-a459-b3217227de17`
- **source:** onboarding
- **slug:** `hotel-ghezzi-andalo`
- **città:** Andalo
- **indirizzo:** Viale Trento, 12, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ghezzi-andalo
- **sito:** http://www.ghezzihotel.com/
- **Google Maps:** https://maps.google.com/?cid=1441024773826892112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ghezzi-andalo.it.html

### 11. Hotel K2
- **id:** `db1ec803-a620-4029-9a8a-abc0d0910acc`
- **source:** onboarding
- **slug:** `hotel-k2-andalo`
- **città:** Andalo
- **indirizzo:** Via Rindole, 2, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-k2-andalo
- **sito:** http://www.k2andalo.it/
- **Google Maps:** https://maps.google.com/?cid=13343766695498808953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-k2-andalo.it.html

### 12. Hotel Negritella
- **id:** `d341ef13-ec80-49d1-bbbc-776435908ffc`
- **source:** onboarding
- **slug:** `hotel-negritella-andalo`
- **città:** Andalo
- **indirizzo:** Via Paganella, 32, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-negritella-andalo
- **sito:** https://www.negritella.it/
- **Google Maps:** https://maps.google.com/?cid=13905895198702309697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-negritella-andalo.it.html

### 13. Hotel Nordik
- **id:** `4276f50a-b923-4b03-ab4e-7a95f12c94af`
- **source:** onboarding
- **slug:** `hotel-nordik-andalo`
- **città:** Andalo
- **indirizzo:** Via Paganella, 11, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nordik-andalo
- **sito:** http://www.hotelnordik.com/
- **Google Maps:** https://maps.google.com/?cid=12435571347719891495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nordik-andalo.it.html

### 14. Hotel Piancastello - Andalo
- **id:** `dfeaac34-5afe-462c-8bfb-480b09833e7a`
- **source:** onboarding
- **slug:** `hotel-piancastello-andalo-andalo`
- **città:** Andalo
- **indirizzo:** Via Strigole, 6, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-piancastello-andalo-andalo
- **sito:** http://www.hotelpiancastello.com/
- **Google Maps:** https://maps.google.com/?cid=8486759705151288698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-piancastello-andalo-andalo.it.html

### 15. Sassdei Suite Hotel - Andalo
- **id:** `373063c3-e878-4b7d-bda1-ae80918e0caf`
- **source:** onboarding
- **slug:** `sassdei-suite-hotel-andalo-andalo`
- **città:** Andalo
- **indirizzo:** Via Rindole, 4, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sassdei-suite-hotel-andalo-andalo
- **sito:** http://www.hotelsassdeiandalo.it/
- **Google Maps:** https://maps.google.com/?cid=12885114795391207636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sassdei-suite-hotel-andalo-andalo.it.html

### 16. B&B Al Carotin
- **id:** `374b70f8-b344-4813-977a-02a7520fa035`
- **source:** onboarding
- **slug:** `b-b-al-carotin-andalo-valtellino`
- **città:** Andalo Valtellino
- **indirizzo:** Via Superiore, 58, 23009 Andalo Valtellino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-carotin-andalo-valtellino
- **sito:** http://bnb-alcarotin.com.es/
- **Google Maps:** https://maps.google.com/?cid=15712397098445885056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-carotin-andalo-valtellino.it.html

### 17. Cà Elsa B&B
- **id:** `2b2cc215-44d4-45b8-a564-8d0f7fb64ff0`
- **source:** onboarding
- **slug:** `ca-elsa-b-b-andalo-valtellino`
- **città:** Andalo Valtellino
- **indirizzo:** Via Spluga, 115, 23015 Nuova Olonio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-elsa-b-b-andalo-valtellino
- **sito:** https://caelsabb.it/
- **Google Maps:** https://maps.google.com/?cid=12585071527419704164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-elsa-b-b-andalo-valtellino.it.html

### 18. Hotel Berlinghera
- **id:** `89620f0a-d9bc-4807-a94b-4b2d3bdf104d`
- **source:** onboarding
- **slug:** `hotel-berlinghera-andalo-valtellino`
- **città:** Andalo Valtellino
- **indirizzo:** Via Dascio, 25, 22010 Dascio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-berlinghera-andalo-valtellino
- **sito:** http://www.hotelberlinghera.com/
- **Google Maps:** https://maps.google.com/?cid=1328327617931565347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-berlinghera-andalo-valtellino.it.html

### 19. B&B MadamaDorè
- **id:** `b4ffb781-4a0b-4715-b951-3b45c7eda834`
- **source:** onboarding
- **slug:** `b-b-madamadore-andezeno`
- **città:** Andezeno
- **indirizzo:** C.so Vittorio Emanuele II, 78, 10020 Andezeno TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-madamadore-andezeno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14289170557177889054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-madamadore-andezeno.it.html

### 20. Cico e Mamasita
- **id:** `709799ef-1294-4cd7-b097-4bdca08e1f49`
- **source:** onboarding
- **slug:** `cico-e-mamasita-andezeno`
- **città:** Andezeno
- **indirizzo:** Via Cavour, 41, 10020 Andezeno TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cico-e-mamasita-andezeno
- **sito:** https://www.cicoemamasita.com/
- **Google Maps:** https://maps.google.com/?cid=11600381521792522958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cico-e-mamasita-andezeno.it.html

### 21. Agriturismo Domus Serena
- **id:** `f92398fb-c28e-4d83-8595-1fb56386022c`
- **source:** onboarding
- **slug:** `agriturismo-domus-serena-andora`
- **città:** Andora
- **indirizzo:** 17051, Via Piangrande, 32, 17020 Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-domus-serena-andora
- **sito:** https://www.bbdomuserena.it/
- **Google Maps:** https://maps.google.com/?cid=765492098019786177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-domus-serena-andora.it.html

### 22. Agriturismo Gli Aromi
- **id:** `6aab063b-5bbb-4174-b248-e2c7b8d0d70c`
- **source:** onboarding
- **slug:** `agriturismo-gli-aromi-andora`
- **città:** Andora
- **indirizzo:** Via Piangrande, 31, 17020 Pian Grande SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-gli-aromi-andora
- **sito:** https://alisastraveltips.com/agriturismo-gli-aromi-italy
- **Google Maps:** https://maps.google.com/?cid=5122697516866024401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-gli-aromi-andora.it.html

### 23. Agriturismo Il Glicine
- **id:** `8c4dcc86-1459-4622-9973-3e5f29adca98`
- **source:** onboarding
- **slug:** `agriturismo-il-glicine-andora`
- **città:** Andora
- **indirizzo:** Via A. Divizia, 29, 17020 Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-glicine-andora
- **sito:** https://agriturismo-il-glicine.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=15512559472435110095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-glicine-andora.it.html

### 24. Albergo La Pineta
- **id:** `f2496577-8a02-4783-8811-f9724b371ced`
- **source:** onboarding
- **slug:** `albergo-la-pineta-andora`
- **città:** Andora
- **indirizzo:** Str. della Pineta, 10, 17020 Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-pineta-andora
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8978253632955463943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-pineta-andora.it.html

### 25. B&B Andoramare
- **id:** `cc2d7e2e-9822-4c1c-a84e-dd1e3979fd09`
- **source:** onboarding
- **slug:** `b-b-andoramare-andora`
- **città:** Andora
- **indirizzo:** Via Rattalino, 13, 17020 Marina di Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-andoramare-andora
- **sito:** http://www.andoramare.it/
- **Google Maps:** https://maps.google.com/?cid=1960656653700990792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-andoramare-andora.it.html

### 26. B&B SanPietro Andora
- **id:** `2c7e7113-aa0d-456c-863f-75c9b1f04160`
- **source:** onboarding
- **slug:** `b-b-sanpietro-andora-andora`
- **città:** Andora
- **indirizzo:** Località Metta, 1/A, 17020 Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sanpietro-andora-andora
- **sito:** https://bbsanpietroandora.com/
- **Google Maps:** https://maps.google.com/?cid=14627600000936161709&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sanpietro-andora-andora.it.html

### 27. Dachi casa vacanze
- **id:** `ffcd215e-c6cd-4c20-b7db-5a9c2adf9131`
- **source:** onboarding
- **slug:** `dachi-casa-vacanze-andora`
- **città:** Andora
- **indirizzo:** Località Negri, 17020 Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dachi-casa-vacanze-andora
- **sito:** http://www.dachifarm.com/
- **Google Maps:** https://maps.google.com/?cid=2616347858807825450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dachi-casa-vacanze-andora.it.html

### 28. Gli Ulivi Rooms and Breakfast
- **id:** `42957b10-fccc-43d4-9738-254f5c6acb1e`
- **source:** onboarding
- **slug:** `gli-ulivi-rooms-and-breakfast-andora`
- **città:** Andora
- **indirizzo:** Località Piazza, 11, 17020 Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gli-ulivi-rooms-and-breakfast-andora
- **sito:** http://www.gliuliviandora.it/
- **Google Maps:** https://maps.google.com/?cid=7826332435607184962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gli-ulivi-rooms-and-breakfast-andora.it.html

### 29. Hotel - Ristorante Jole Andora
- **id:** `a5871043-a4fa-4d50-8fcf-ddf6ecf6af5c`
- **source:** onboarding
- **slug:** `hotel-ristorante-jole-andora-andora`
- **città:** Andora
- **indirizzo:** Via Marco Polo, 16, 17051 Marina di Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-jole-andora-andora
- **sito:** http://www.hoteliole.com/
- **Google Maps:** https://maps.google.com/?cid=8103864790268951463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-jole-andora-andora.it.html

### 30. Hotel Galleano 3 Stelle
- **id:** `090f4aa8-00bd-4075-9b2a-0bba6c3cc243`
- **source:** onboarding
- **slug:** `hotel-galleano-3-stelle-andora`
- **città:** Andora
- **indirizzo:** Via Angelo Fontana, 12, 17051 Marina di Andora SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-galleano-3-stelle-andora
- **sito:** http://www.hotelgalleano.com/
- **Google Maps:** https://maps.google.com/?cid=4784598348357524491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-galleano-3-stelle-andora.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 079 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Le Mimose
- **id:** `5da7cccc-341a-4c02-8db9-43deaf920995`
- **source:** onboarding
- **slug:** `agriturismo-le-mimose-arborea`
- **città:** Arborea
- **indirizzo:** Str. 24 Ovest, 09092 Arborea OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-mimose-arborea
- **sito:** https://www.hotelscheck-in.com/agriturismolemimoseitaly/it/
- **Google Maps:** https://maps.google.com/?cid=2467115093066681696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-mimose-arborea.it.html

### 2. B&B FraeFe
- **id:** `352a5b93-f5c4-4d8f-9542-2808e0701558`
- **source:** onboarding
- **slug:** `b-b-fraefe-arborea`
- **città:** Arborea
- **indirizzo:** Str. 18Bis Est, 6, 09092 Arborea OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fraefe-arborea
- **sito:** https://it-it.facebook.com/bbfraefe
- **Google Maps:** https://maps.google.com/?cid=9687721788633688478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fraefe-arborea.it.html

### 3. Capo Frasca resort
- **id:** `b80008e5-86fb-4d1f-9c19-5a2e0e69cfd9`
- **source:** onboarding
- **slug:** `capo-frasca-resort-arborea`
- **città:** Arborea
- **indirizzo:** Via Mare Mediterraneo, 23, 09031 Sant'Antonio di Santadi VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capo-frasca-resort-arborea
- **sito:** https://sites.google.com/view/capo-frasca-resort/
- **Google Maps:** https://maps.google.com/?cid=9773110714270810888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capo-frasca-resort-arborea.it.html

### 4. Dal tramonto all'alba
- **id:** `7aa4e9d8-e48f-431a-bb4c-7fbfc5f725ad`
- **source:** onboarding
- **slug:** `dal-tramonto-all-alba-arborea`
- **città:** Arborea
- **indirizzo:** Str. 18 Ovest, 11, 09092 Arborea OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dal-tramonto-all-alba-arborea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8573818503294169379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dal-tramonto-all-alba-arborea.it.html

### 5. Horse Country Resort Congress & SPA
- **id:** `a0fb4a5e-9166-4f2b-b0c0-54492de08061`
- **source:** onboarding
- **slug:** `horse-country-resort-congress-spa-arborea`
- **città:** Arborea
- **indirizzo:** Str. 24 Ovest, 09092 Arborea OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/horse-country-resort-congress-spa-arborea
- **sito:** https://www.horsecountry.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=1144032797709649821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/horse-country-resort-congress-spa-arborea.it.html

### 6. Hotel Le Torri
- **id:** `27eb443b-523b-4270-8b22-b1cd345a9fdf`
- **source:** onboarding
- **slug:** `hotel-le-torri-arborea`
- **città:** Arborea
- **indirizzo:** Via Sardegna, 23, 09092 Arborea OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-torri-arborea
- **sito:** http://www.letorrihotelsardegna.it/
- **Google Maps:** https://maps.google.com/?cid=2895054955664546728&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-torri-arborea.it.html

### 7. Hotel Lido Beach
- **id:** `b05db6cf-f887-4255-ad9e-71fd5d8fe6aa`
- **source:** onboarding
- **slug:** `hotel-lido-beach-arborea`
- **città:** Arborea
- **indirizzo:** Via Vittorio Bottego, 77, 09170 Torre Grande OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lido-beach-arborea
- **sito:** http://www.hotellido.org/
- **Google Maps:** https://maps.google.com/?cid=3809520788652904203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lido-beach-arborea.it.html

### 8. Hotel Ribot with pool in Arborea
- **id:** `f1389fce-066a-4e9e-822b-893bcf9886c8`
- **source:** onboarding
- **slug:** `hotel-ribot-with-pool-in-arborea-arborea`
- **città:** Arborea
- **indirizzo:** Str. a Mare, 24, 09092 Arborea OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ribot-with-pool-in-arborea-arborea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8860652606580877400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ribot-with-pool-in-arborea-arborea.it.html

### 9. Le Sei Palme
- **id:** `9172f385-0991-41d8-83b9-f90c2e6d75f6`
- **source:** onboarding
- **slug:** `le-sei-palme-arborea`
- **città:** Arborea
- **indirizzo:** Strada a Mare, 6, 09092 Arborea OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-sei-palme-arborea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9833790547215617410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-sei-palme-arborea.it.html

### 10. Locanda del Gallo Bianco
- **id:** `36905ad6-4763-4abb-9b27-926368aea41b`
- **source:** onboarding
- **slug:** `locanda-del-gallo-bianco-arborea`
- **città:** Arborea
- **indirizzo:** Piazza Maria Ausiliatrice, 8/10, 09092 Arborea OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-gallo-bianco-arborea
- **sito:** https://www.locandadelgallobianco.it/
- **Google Maps:** https://maps.google.com/?cid=16273383238574695119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-gallo-bianco-arborea.it.html

### 11. Memo's Affittacamere - Room & Breakfast-
- **id:** `f3f4d214-0a5b-4b8e-98c9-68ea4b28270c`
- **source:** onboarding
- **slug:** `memo-s-affittacamere-room-breakfast-arborea`
- **città:** Arborea
- **indirizzo:** Strada 26 est, 09092 Arborea OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/memo-s-affittacamere-room-breakfast-arborea
- **sito:** http://www.memosaffittacamere.it/
- **Google Maps:** https://maps.google.com/?cid=7483281926628790602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/memo-s-affittacamere-room-breakfast-arborea.it.html

### 12. Albergo ristorante Vittoria
- **id:** `0ff95949-928c-43ae-994b-f37e809e614a`
- **source:** onboarding
- **slug:** `albergo-ristorante-vittoria-arborio`
- **città:** Arborio
- **indirizzo:** Piazza Verdi, 1, 13048 Santhià VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-vittoria-arborio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3956724509814568676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-vittoria-arborio.it.html

### 13. Casa Il Grappolo
- **id:** `ab95c62a-4fd4-4adc-a3cb-e1c9d06ae1c7`
- **source:** onboarding
- **slug:** `casa-il-grappolo-arborio`
- **città:** Arborio
- **indirizzo:** Piazza Umberto 1°, 2, 28015 Agnellengo NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-il-grappolo-arborio
- **sito:** https://www.casailgrappolo.com/
- **Google Maps:** https://maps.google.com/?cid=3041822108879737959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-il-grappolo-arborio.it.html

### 14. Agriturismo Costa Verde
- **id:** `3652b1b8-ffda-435f-b489-089546057f52`
- **source:** onboarding
- **slug:** `agriturismo-costa-verde-arbus`
- **città:** Arbus
- **indirizzo:** Località Pitzuamu, 09031 Arbus VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-costa-verde-arbus
- **sito:** http://www.agriturismocostaverde.com/
- **Google Maps:** https://maps.google.com/?cid=10082980808916296197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-costa-verde-arbus.it.html

### 15. Agriturismo l'Aquila Arbus
- **id:** `ab5e97ad-4a3d-4e02-bc38-22cbd8160467`
- **source:** onboarding
- **slug:** `agriturismo-l-aquila-arbus-arbus`
- **città:** Arbus
- **indirizzo:** Loc. Punta Is Gennas, 09031 Arbus VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-aquila-arbus-arbus
- **sito:** https://www.agriturismolaquila.com/
- **Google Maps:** https://maps.google.com/?cid=8201214217794354764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-aquila-arbus-arbus.it.html

### 16. Agriturismo Rocce Bianche
- **id:** `b19bdb0a-70ff-46de-94d4-b3d080766dc6`
- **source:** onboarding
- **slug:** `agriturismo-rocce-bianche-arbus`
- **città:** Arbus
- **indirizzo:** Loc. Bidderdi, 09031 Arbus VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-rocce-bianche-arbus
- **sito:** http://www.roccebianche.it/
- **Google Maps:** https://maps.google.com/?cid=2456184485981502848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-rocce-bianche-arbus.it.html

### 17. Domo Villa Argoi
- **id:** `1d47cfae-9339-4afe-924b-dd76d64f9189`
- **source:** onboarding
- **slug:** `domo-villa-argoi-arbus`
- **città:** Arbus
- **indirizzo:** Loc. Punta Argoi, 09031 Ingurtosu VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domo-villa-argoi-arbus
- **sito:** https://villaargoidomo.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=14148009891598657906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domo-villa-argoi-arbus.it.html

### 18. Hotel Corsaro Nero
- **id:** `3c9cec3c-f0fe-4b80-9e85-c792c4a4b3e8`
- **source:** onboarding
- **slug:** `hotel-corsaro-nero-arbus`
- **città:** Arbus
- **indirizzo:** Localita Costa Verde, 09031 Arbus VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corsaro-nero-arbus
- **sito:** http://www.hotelcorsaronero.com/
- **Google Maps:** https://maps.google.com/?cid=12991711264596529318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corsaro-nero-arbus.it.html

### 19. Hotel Le Dune Piscinas
- **id:** `2af8072f-e2f8-45e3-a1b6-9aadb876f954`
- **source:** onboarding
- **slug:** `hotel-le-dune-piscinas-arbus`
- **città:** Arbus
- **indirizzo:** via Bau, 1, località Piscinas, di, 09031 Ingurtosu VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-dune-piscinas-arbus
- **sito:** http://www.ledunepiscinas.com/
- **Google Maps:** https://maps.google.com/?cid=8508566489845402664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-dune-piscinas-arbus.it.html

### 20. Hotel Meridiana
- **id:** `f8c71266-49bd-45a0-8bd8-0f77b6e9c399`
- **source:** onboarding
- **slug:** `hotel-meridiana-arbus`
- **città:** Arbus
- **indirizzo:** Via Repubblica, 172, 09031 Arbus VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-meridiana-arbus
- **sito:** http://www.hotelmeridianarbus.it/
- **Google Maps:** https://maps.google.com/?cid=3746665743653110741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-meridiana-arbus.it.html

### 21. Il Quinto Moro
- **id:** `ccd53b31-5753-4b31-91e5-3513021ba0fa`
- **source:** onboarding
- **slug:** `il-quinto-moro-arbus`
- **città:** Arbus
- **indirizzo:** Vico I Costituzione, 4, 09031 Arbus CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-quinto-moro-arbus
- **sito:** http://www.ilquintomoro.it/
- **Google Maps:** https://maps.google.com/?cid=13579871804899698141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-quinto-moro-arbus.it.html

### 22. S’Ena Hotel Ristorante Pizzeria Grill
- **id:** `b93d1c4f-8f5b-4040-9061-24d5e53c4c4d`
- **source:** onboarding
- **slug:** `s-ena-hotel-ristorante-pizzeria-grill-arbus`
- **città:** Arbus
- **indirizzo:** Località Sa Perda Marcada s.n. - SS 126, Km 77, 400, 09031 Arbus VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/s-ena-hotel-ristorante-pizzeria-grill-arbus
- **sito:** http://www.senahotel.it/
- **Google Maps:** https://maps.google.com/?cid=3109965404843595185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/s-ena-hotel-ristorante-pizzeria-grill-arbus.it.html

### 23. Agriturismo Due Carpini
- **id:** `3e3ed93e-d903-4092-a2ae-88fa7572d315`
- **source:** onboarding
- **slug:** `agriturismo-due-carpini-arcade`
- **città:** Arcade
- **indirizzo:** Via Menegazzi, 21 31049, 31049 Santo Stefano TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-due-carpini-arcade
- **sito:** https://duecarpini.it/
- **Google Maps:** https://maps.google.com/?cid=18190364539321204755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-due-carpini-arcade.it.html

### 24. Arca Guest House
- **id:** `70a283a1-f473-4d14-b978-c256bd81cd29`
- **source:** onboarding
- **slug:** `arca-guest-house-arcade`
- **città:** Arcade
- **indirizzo:** Via Vittorio Veneto, 2, 31022 Frescada TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arca-guest-house-arcade
- **sito:** http://www.arcaguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=13054474445798618788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arca-guest-house-arcade.it.html

### 25. Arcade Luxury Loft
- **id:** `e2a626c9-32d4-4aa5-b8a0-f95cfcf4a127`
- **source:** onboarding
- **slug:** `arcade-luxury-loft-arcade`
- **città:** Arcade
- **indirizzo:** Via Mazzini, 106, 88060 Montepaone Lido CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arcade-luxury-loft-arcade
- **sito:** https://www.arcadeluxuryloft.it/
- **Google Maps:** https://maps.google.com/?cid=13839154559189866894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arcade-luxury-loft-arcade.it.html

### 26. Azienda Agricola Ca' Piadera
- **id:** `f81093fc-5b6e-4eb0-bbe9-429f65123be0`
- **source:** onboarding
- **slug:** `azienda-agricola-ca-piadera-arcade`
- **città:** Arcade
- **indirizzo:** Via Piadera, 6, 31020 Nogarolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-ca-piadera-arcade
- **sito:** http://www.capiadera.com/
- **Google Maps:** https://maps.google.com/?cid=1504473169716826091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-ca-piadera-arcade.it.html

### 27. B & B degli Artisti
- **id:** `432ed28e-c5b7-45c1-a68f-97010eea7ac6`
- **source:** onboarding
- **slug:** `b-b-degli-artisti-arcade`
- **città:** Arcade
- **indirizzo:** Via Trieste, 33, 31030 Arcade TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-degli-artisti-arcade
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11048972310634881611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-degli-artisti-arcade.it.html

### 28. B&B Alla Suite
- **id:** `d579137d-c052-464e-9112-93b5a04be873`
- **source:** onboarding
- **slug:** `b-b-alla-suite-arcade`
- **città:** Arcade
- **indirizzo:** Via Mario Gerlin, 11, 31053 Pieve di Soligo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alla-suite-arcade
- **sito:** http://www.bballasuite.it/
- **Google Maps:** https://maps.google.com/?cid=4534975744281035115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alla-suite-arcade.it.html

### 29. B&B Doberdo
- **id:** `f9fb8e23-d491-4085-868f-de04b4348fe7`
- **source:** onboarding
- **slug:** `b-b-doberdo-arcade`
- **città:** Arcade
- **indirizzo:** Via Doberdo, 8, 31020 Fontane TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-doberdo-arcade
- **sito:** https://www.bbdoberdo.it/
- **Google Maps:** https://maps.google.com/?cid=12653086252945675982&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-doberdo-arcade.it.html

### 30. Casa vacanze La Madonnetta
- **id:** `4ce7026b-2704-4a23-8114-9d1ed04aa013`
- **source:** onboarding
- **slug:** `casa-vacanze-la-madonnetta-arcade`
- **città:** Arcade
- **indirizzo:** Via del Donatore, 14, 31030 Arcade TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-la-madonnetta-arcade
- **sito:** https://centralstay.eu/casa-vacanze-la-madonnetta-arcade/
- **Google Maps:** https://maps.google.com/?cid=3245308736787272884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-la-madonnetta-arcade.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

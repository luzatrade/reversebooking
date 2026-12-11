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

## Batch 618 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Casa di Nenna
- **id:** `46c6a6c7-23d8-4ed8-9cc9-1a4d85abcb0b`
- **source:** onboarding
- **slug:** `la-casa-di-nenna-trentinara`
- **città:** Trentinara
- **indirizzo:** Via Pietro Guglielmotti, 84070 Trentinara SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-nenna-trentinara
- **sito:** https://hannastravelexperience.eu/la-casa-di-nenna-italy
- **Google Maps:** https://maps.google.com/?cid=14534270851820943951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-nenna-trentinara.it.html

### 2. La Chiocciola
- **id:** `b333e13b-6b6e-4b40-830c-dcfe0d6a6390`
- **source:** onboarding
- **slug:** `la-chiocciola-trentinara`
- **città:** Trentinara
- **indirizzo:** Via Sansalone, 16, 84060 Trentinara SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-chiocciola-trentinara
- **sito:** https://www.booking.com/hotel/it/la-chiocciola-trentinara.it.html
- **Google Maps:** https://maps.google.com/?cid=8853108960428732889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-chiocciola-trentinara.it.html

### 3. Agritur Casteller
- **id:** `f4149ffd-4340-4e5d-a6dc-56b8394fc483`
- **source:** onboarding
- **slug:** `agritur-casteller-trento`
- **città:** Trento
- **indirizzo:** Via al Casteller, 20, 38123 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-casteller-trento
- **sito:** http://www.agriturcasteller.com/
- **Google Maps:** https://maps.google.com/?cid=15162061787750529565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-casteller-trento.it.html

### 4. Agritur Ponte Alto
- **id:** `0857507a-83c9-4c39-9b3d-b787285bc8bf`
- **source:** onboarding
- **slug:** `agritur-ponte-alto-trento`
- **città:** Trento
- **indirizzo:** Via alla Cascata, 27, 38123 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-ponte-alto-trento
- **sito:** http://www.agriturpontealto.it/
- **Google Maps:** https://maps.google.com/?cid=13000701742975351640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-ponte-alto-trento.it.html

### 5. Agritur Val d'Adige
- **id:** `0d07a4bb-8b64-4361-908e-769bd5717858`
- **source:** onboarding
- **slug:** `agritur-val-d-adige-trento`
- **città:** Trento
- **indirizzo:** Localita' Roncafort, 78/a, 38121 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-val-d-adige-trento
- **sito:** http://www.agriturvaldadige.it/
- **Google Maps:** https://maps.google.com/?cid=17256576695561641824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-val-d-adige-trento.it.html

### 6. Agriturismo e Camping Locanda de l'Arguta
- **id:** `daff2882-bd6b-466a-a966-33bfb6f1a05c`
- **source:** onboarding
- **slug:** `agriturismo-e-camping-locanda-de-l-arguta-trento`
- **città:** Trento
- **indirizzo:** Via Delle Ischie, 37, 38123 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-e-camping-locanda-de-l-arguta-trento
- **sito:** https://www.locanda-arguta.it/
- **Google Maps:** https://maps.google.com/?cid=6777840934938964321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-e-camping-locanda-de-l-arguta-trento.it.html

### 7. B&B al Capitello
- **id:** `c5f97354-b446-4c51-8e0b-11b48f33dbed`
- **source:** onboarding
- **slug:** `b-b-al-capitello-trento`
- **città:** Trento
- **indirizzo:** Via del Capitello, 9, 38123 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-capitello-trento
- **sito:** http://www.bebalcapitello.it/
- **Google Maps:** https://maps.google.com/?cid=18252760686115512086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-capitello-trento.it.html

### 8. B&B Eden
- **id:** `ccdbf192-9aeb-4dd6-b150-9f91c6f3413a`
- **source:** onboarding
- **slug:** `b-b-eden-trento`
- **città:** Trento
- **indirizzo:** Via Roma, 27, 38122 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-eden-trento
- **sito:** http://bbeden.it/
- **Google Maps:** https://maps.google.com/?cid=18089493303677048165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-eden-trento.it.html

### 9. B&B HOTEL Trento
- **id:** `9ca37543-9aa6-460f-b8bd-07c1c1f1c0d8`
- **source:** onboarding
- **slug:** `b-b-hotel-trento-trento`
- **città:** Trento
- **indirizzo:** Via Innsbruck, 11, 38100 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-trento-trento
- **sito:** https://www.hotel-bb.com/it/hotel/trento?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=14351811957575737073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-trento-trento.it.html

### 10. B&B la Malvasia
- **id:** `cb598fea-d977-4766-a79b-a03205806509`
- **source:** onboarding
- **slug:** `b-b-la-malvasia-trento`
- **città:** Trento
- **indirizzo:** Via della Malvasia, 77, 38122 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-malvasia-trento
- **sito:** http://www.bblamalvasia.it/
- **Google Maps:** https://maps.google.com/?cid=13060730510954806488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-malvasia-trento.it.html

### 11. B&B Le Muse Trento
- **id:** `30c8c20c-e02d-4c7f-82e0-6152042e9009`
- **source:** onboarding
- **slug:** `b-b-le-muse-trento-trento`
- **città:** Trento
- **indirizzo:** Vicolo Cristoforo Madruzzo, 6, 38122 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-muse-trento-trento
- **sito:** https://bb-le-muse-trento.italytravelpro.top/
- **Google Maps:** https://maps.google.com/?cid=15179225417370882683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-muse-trento-trento.it.html

### 12. B&B Margot Trento
- **id:** `66b9da02-66ab-4dce-88ab-de992acb70cd`
- **source:** onboarding
- **slug:** `b-b-margot-trento-trento`
- **città:** Trento
- **indirizzo:** Via Andrea Maffei, 1, 38122 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-margot-trento-trento
- **sito:** http://www.bbmargot.com/
- **Google Maps:** https://maps.google.com/?cid=14522245634118835602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-margot-trento-trento.it.html

### 13. B&B Palazzo Malfatti
- **id:** `bd1ed725-68e3-49d3-bbd9-f90dea87b4be`
- **source:** onboarding
- **slug:** `b-b-palazzo-malfatti-trento`
- **città:** Trento
- **indirizzo:** Via Rodolfo Belenzani, 47, 38122 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-malfatti-trento
- **sito:** http://www.bbpalazzomalfatti.it/
- **Google Maps:** https://maps.google.com/?cid=11905199921854950281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-malfatti-trento.it.html

### 14. B&B PIEDICASTELLO
- **id:** `e17619f6-8a39-4817-bccb-3e7664ab468e`
- **source:** onboarding
- **slug:** `b-b-piedicastello-trento`
- **città:** Trento
- **indirizzo:** Via Dòs Trento, 70, 38121 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piedicastello-trento
- **sito:** https://piedicastellobeb.it/
- **Google Maps:** https://maps.google.com/?cid=4189605708945071742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piedicastello-trento.it.html

### 15. B&B Trento nel Verde
- **id:** `7666bd4f-f1b4-48e7-bd2e-bfd82f034626`
- **source:** onboarding
- **slug:** `b-b-trento-nel-verde-trento`
- **città:** Trento
- **indirizzo:** Via Mesiano, 77/A, 38122 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-trento-nel-verde-trento
- **sito:** http://www.trentonelverde.com/
- **Google Maps:** https://maps.google.com/?cid=3500139188679194646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-trento-nel-verde-trento.it.html

### 16. Bed & Breakfast Nettuno
- **id:** `cd170cc4-f05e-4516-840b-2d418623a4b8`
- **source:** onboarding
- **slug:** `bed-breakfast-nettuno-trento`
- **città:** Trento
- **indirizzo:** Via Gian Domenico Romagnosi, 26, 38122 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-nettuno-trento
- **sito:** http://www.bbnettuno.it/
- **Google Maps:** https://maps.google.com/?cid=2382276210285086628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-nettuno-trento.it.html

### 17. Bed and Breakfast Relax
- **id:** `da91763b-db44-46b5-9d12-f5ff5adfdae7`
- **source:** onboarding
- **slug:** `bed-and-breakfast-relax-trento`
- **città:** Trento
- **indirizzo:** Via Giacomo Matteotti, 85, 38122 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-relax-trento
- **sito:** http://www.bb-relax.eu/
- **Google Maps:** https://maps.google.com/?cid=10810630123238012304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-relax-trento.it.html

### 18. Bed E Breakfast Ai Tre Portoni
- **id:** `0e1110de-f589-48b1-86b8-ba7a081297ff`
- **source:** onboarding
- **slug:** `bed-e-breakfast-ai-tre-portoni-trento`
- **città:** Trento
- **indirizzo:** Vicolo Cristoforo Madruzzo, 8, 38122 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-e-breakfast-ai-tre-portoni-trento
- **sito:** http://www.aitreportoni.com/
- **Google Maps:** https://maps.google.com/?cid=6663814141237498535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-e-breakfast-ai-tre-portoni-trento.it.html

### 19. Best Western Hotel Adige
- **id:** `41ce32a1-2bdc-40a0-a291-8fc7603c3ba4`
- **source:** onboarding
- **slug:** `best-western-hotel-adige-trento`
- **città:** Trento
- **indirizzo:** Via Pomeranos, 10, 38123 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-adige-trento
- **sito:** http://www.adigehotel.it/
- **Google Maps:** https://maps.google.com/?cid=11995491786301792695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-adige-trento.it.html

### 20. BnB Trento
- **id:** `d9493948-4b41-4684-941a-57c493360810`
- **source:** onboarding
- **slug:** `bnb-trento-trento`
- **città:** Trento
- **indirizzo:** Via Galassa, 45, 38123 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnb-trento-trento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6293574992542467250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnb-trento-trento.it.html

### 21. Casa Mia
- **id:** `4de9742d-64dc-49ee-904f-1d19dbb37543`
- **source:** onboarding
- **slug:** `casa-mia-trento`
- **città:** Trento
- **indirizzo:** Via Torre Vanga, 14, 38122 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-mia-trento
- **sito:** http://www.bbmia.it/
- **Google Maps:** https://maps.google.com/?cid=18410931426364540197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-mia-trento.it.html

### 22. Casa Vertigo
- **id:** `3e0b5c7f-d437-42dc-88fe-93863975b0c4`
- **source:** onboarding
- **slug:** `casa-vertigo-trento`
- **città:** Trento
- **indirizzo:** Via Asiago, 3, 38123 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vertigo-trento
- **sito:** http://www.casavertigotrento.com/
- **Google Maps:** https://maps.google.com/?cid=9154295365920585026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vertigo-trento.it.html

### 23. Hotel al Dos Trento - Breakfast & private SPA
- **id:** `5574042f-df0d-4687-b4b8-4cd234246677`
- **source:** onboarding
- **slug:** `hotel-al-dos-trento-breakfast-private-spa-trento`
- **città:** Trento
- **indirizzo:** Via Brescia, 133, 38122 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-dos-trento-breakfast-private-spa-trento
- **sito:** https://hotelaldostrento.it/
- **Google Maps:** https://maps.google.com/?cid=4060491585137422784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-dos-trento-breakfast-private-spa-trento.it.html

### 24. Hotel Alpine Mugon
- **id:** `7591ed7d-ae51-4880-bef4-265e22b661b4`
- **source:** onboarding
- **slug:** `hotel-alpine-mugon-trento`
- **città:** Trento
- **indirizzo:** Strada di Vason, 118, 38123 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alpine-mugon-trento
- **sito:** http://www.mugon.it/
- **Google Maps:** https://maps.google.com/?cid=17485861132256289999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alpine-mugon-trento.it.html

### 25. Hotel Dolomiti Chalet
- **id:** `1ce431fd-435f-4a16-9534-28bb71f84985`
- **source:** onboarding
- **slug:** `hotel-dolomiti-chalet-trento`
- **città:** Trento
- **indirizzo:** Strada per Vason, 88 °, 38123 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dolomiti-chalet-trento
- **sito:** http://www.dolomitichalet.it/
- **Google Maps:** https://maps.google.com/?cid=8540529724310449502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dolomiti-chalet-trento.it.html

### 26. Hotel Karinhall Trento
- **id:** `454cd8c3-1b44-4664-95c7-9cf9a7f32375`
- **source:** onboarding
- **slug:** `hotel-karinhall-trento-trento`
- **città:** Trento
- **indirizzo:** Località I Grezzi, 17, 38123 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-karinhall-trento-trento
- **sito:** http://www.hotelkarinhalltrento.it/
- **Google Maps:** https://maps.google.com/?cid=9140306038284361279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-karinhall-trento-trento.it.html

### 27. Hotel Norge
- **id:** `8475e53a-e78f-4dff-8646-ed3df8fc40ab`
- **source:** onboarding
- **slug:** `hotel-norge-trento`
- **città:** Trento
- **indirizzo:** Str. del Norge, 3, 38123 Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-norge-trento
- **sito:** http://www.hotelnorge.it/
- **Google Maps:** https://maps.google.com/?cid=6101572234219088476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-norge-trento.it.html

### 28. House of Bruno Rooms & Apartments
- **id:** `59ef4b97-9a2e-456b-adf4-9bb317fd7b58`
- **source:** onboarding
- **slug:** `house-of-bruno-rooms-apartments-trento`
- **città:** Trento
- **indirizzo:** Via Torre Vanga, 14, 38122 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/house-of-bruno-rooms-apartments-trento
- **sito:** http://www.houseofbruno.com/
- **Google Maps:** https://maps.google.com/?cid=16529819414495216091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/house-of-bruno-rooms-apartments-trento.it.html

### 29. House of Trento
- **id:** `d0d4d472-e9ac-484e-ae69-318023785909`
- **source:** onboarding
- **slug:** `house-of-trento-trento`
- **città:** Trento
- **indirizzo:** Via Torre Vanga, 14, 38122 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/house-of-trento-trento
- **sito:** http://www.bbtrento.com/
- **Google Maps:** https://maps.google.com/?cid=3660273062679707122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/house-of-trento-trento.it.html

### 30. I Dodici Mesi Rooms & Apartments
- **id:** `62536b52-cee9-45c0-883c-c87ea1ca6891`
- **source:** onboarding
- **slug:** `i-dodici-mesi-rooms-apartments-trento`
- **città:** Trento
- **indirizzo:** Via della Saluga, 3/B, 38121 Trento TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-dodici-mesi-rooms-apartments-trento
- **sito:** http://www.12mesitrento.it/
- **Google Maps:** https://maps.google.com/?cid=11962217327348922528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-dodici-mesi-rooms-apartments-trento.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

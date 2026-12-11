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

## Batch 259 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Cà San Sebastiano
- **id:** `058bf7ba-5b45-4051-a0e6-a91956877830`
- **source:** onboarding
- **slug:** `agriturismo-ca-san-sebastiano-camino`
- **città:** Camino
- **indirizzo:** Via Ombra, 10/12, 15020 Camino AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-san-sebastiano-camino
- **sito:** https://www.casansebastiano.it/
- **Google Maps:** https://maps.google.com/?cid=12755314173310481466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-san-sebastiano-camino.it.html

### 2. CA' MARTINA
- **id:** `27bd33da-dbcb-4f0f-932b-62d4a03f181d`
- **source:** onboarding
- **slug:** `ca-martina-camino`
- **città:** Camino
- **indirizzo:** Via della Parrocchia, 21, 15020 Camino AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-martina-camino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2698853286430719317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-martina-camino.it.html

### 3. Canonica dei Templari
- **id:** `002d2607-af6e-4d57-9d84-a7631992c28b`
- **source:** onboarding
- **slug:** `canonica-dei-templari-camino`
- **città:** Camino
- **indirizzo:** Via Montesion, 63, 15020 Camino AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/canonica-dei-templari-camino
- **sito:** http://www.canonicadeitemplari.com/
- **Google Maps:** https://maps.google.com/?cid=1018426893627225796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/canonica-dei-templari-camino.it.html

### 4. TORNOSUBITO MOLETO
- **id:** `145d6f8e-9227-409f-a24a-ecb9c92f14b9`
- **source:** onboarding
- **slug:** `tornosubito-moleto-camino`
- **città:** Camino
- **indirizzo:** Frazione Moleto Basso, 8, 15038 Moleto AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tornosubito-moleto-camino
- **sito:** http://tornosubitomoleto.it/
- **Google Maps:** https://maps.google.com/?cid=9153521885826336321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tornosubito-moleto-camino.it.html

### 5. Agriturismo Villa Mainardi
- **id:** `de922400-197d-45e0-89b8-097eefb86685`
- **source:** onboarding
- **slug:** `agriturismo-villa-mainardi-camino-al-tagliamento`
- **città:** Camino al Tagliamento
- **indirizzo:** Località Gorizzo, 31, 33030 Gorizzo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-mainardi-camino-al-tagliamento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2045614550828680721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-mainardi-camino-al-tagliamento.it.html

### 6. B&B Villa Francesca
- **id:** `a2bf55bd-9a96-46f4-a107-3da738b6a6c0`
- **source:** onboarding
- **slug:** `b-b-villa-francesca-camino-al-tagliamento`
- **città:** Camino al Tagliamento
- **indirizzo:** Via Tagliamento, 34, 33030 Camino Al Tagliamento UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-francesca-camino-al-tagliamento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7255533285768462174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-francesca-camino-al-tagliamento.it.html

### 7. Borgo dei Conti della Torre
- **id:** `9a0f7288-6221-4ed7-932b-f25338e7c195`
- **source:** onboarding
- **slug:** `borgo-dei-conti-della-torre-camino-al-tagliamento`
- **città:** Camino al Tagliamento
- **indirizzo:** Via Ponte Madrisio, 13, 33075 Morsano al Tagliamento PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-dei-conti-della-torre-camino-al-tagliamento
- **sito:** https://www.borgodeicontidellatorre.it/
- **Google Maps:** https://maps.google.com/?cid=2494631577264235003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-dei-conti-della-torre-camino-al-tagliamento.it.html

### 8. Bozzolo Dorato
- **id:** `adbaad8f-d155-4e6b-9dfb-8aecb8781491`
- **source:** onboarding
- **slug:** `bozzolo-dorato-camino-al-tagliamento`
- **città:** Camino al Tagliamento
- **indirizzo:** Via Aquileia, 12, 33030 Camino Al Tagliamento UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bozzolo-dorato-camino-al-tagliamento
- **sito:** https://viewit.cyou/bozzolo-dorato-3cyroh
- **Google Maps:** https://maps.google.com/?cid=10266148434715272883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bozzolo-dorato-camino-al-tagliamento.it.html

### 9. La di Morson
- **id:** `a28f21e5-4b9c-4689-b477-a81458430638`
- **source:** onboarding
- **slug:** `la-di-morson-camino-al-tagliamento`
- **città:** Camino al Tagliamento
- **indirizzo:** Via Molino, 27, 33030 Camino al Tagliamento UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-di-morson-camino-al-tagliamento
- **sito:** https://www.ladimorson.com/
- **Google Maps:** https://maps.google.com/?cid=4625617505165263509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-di-morson-camino-al-tagliamento.it.html

### 10. Locanda Forchir
- **id:** `4d523076-eb35-4975-93f7-758b92221e76`
- **source:** onboarding
- **slug:** `locanda-forchir-camino-al-tagliamento`
- **città:** Camino al Tagliamento
- **indirizzo:** Località Gorizzo, 26, 33030 Camino al Tagliamento UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-forchir-camino-al-tagliamento
- **sito:** https://www.locandaforchir.it/
- **Google Maps:** https://maps.google.com/?cid=15718060886488785378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-forchir-camino-al-tagliamento.it.html

### 11. Matis appartamenti Camisano ( CR ) 26010
- **id:** `8fa28edd-ae20-44a3-83b7-2dc34d8c321e`
- **source:** onboarding
- **slug:** `matis-appartamenti-camisano-cr-26010-abbadia-cerreto`
- **città:** Camisano
- **indirizzo:** Via Piave, 4, 26010 Camisano (CR)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/matis-appartamenti-camisano-cr-26010-abbadia-cerreto
- **sito:** https://www.matisappartamenti.it/
- **Google Maps:** https://maps.google.com/?cid=12641902250092210830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/matis-appartamenti-camisano-cr-26010-abbadia-cerreto.it.html

### 12. Agriturismo La Moneghina
- **id:** `6f5e971b-ba97-4585-baf8-58f252f17db2`
- **source:** onboarding
- **slug:** `agriturismo-la-moneghina-camisano-vicentino`
- **città:** Camisano Vicentino
- **indirizzo:** 36040, Via Monache, 7, 36040 Grumolo delle Abbadesse VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-moneghina-camisano-vicentino
- **sito:** http://www.lamoneghina.it/
- **Google Maps:** https://maps.google.com/?cid=3879380775714522421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-moneghina-camisano-vicentino.it.html

### 13. Casa Amigos 2
- **id:** `b3c173ed-ab6d-4e45-a591-0ffc6802568c`
- **source:** onboarding
- **slug:** `casa-amigos-2-camisano-vicentino`
- **città:** Camisano Vicentino
- **indirizzo:** Via Torrossa, 20, 36043 Camisano Vicentino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-amigos-2-camisano-vicentino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5451716418938039891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-amigos-2-camisano-vicentino.it.html

### 14. Hotel Posta 77
- **id:** `a6e54073-53df-40e3-a9ba-31cf63c8ef5a`
- **source:** onboarding
- **slug:** `hotel-posta-77-camisano-vicentino`
- **città:** Camisano Vicentino
- **indirizzo:** Via Andrea Palladio, 6, 35010 San Giorgio in Bosco PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-posta-77-camisano-vicentino
- **sito:** https://www.hotelposta77.it/
- **Google Maps:** https://maps.google.com/?cid=14864695503088086130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-posta-77-camisano-vicentino.it.html

### 15. HOTEL VENICE
- **id:** `3bb1c432-167f-4c19-aa9e-adafe6621957`
- **source:** onboarding
- **slug:** `hotel-venice-camisano-vicentino`
- **città:** Camisano Vicentino
- **indirizzo:** Via F. Beggiato, 56, 36040 Grisignano di Zocco VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-venice-camisano-vicentino
- **sito:** http://www.hvenice.it/
- **Google Maps:** https://maps.google.com/?cid=10412072235593432216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-venice-camisano-vicentino.it.html

### 16. La Casa Vecchia B&B
- **id:** `a615a651-5438-4179-a191-4ac7f74ae862`
- **source:** onboarding
- **slug:** `la-casa-vecchia-b-b-camisano-vicentino`
- **città:** Camisano Vicentino
- **indirizzo:** Via Palazzon, 7/A, 36043 Camisano Vicentino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-vecchia-b-b-camisano-vicentino
- **sito:** https://lacasavecchia7.wixsite.com/bedandbreakfast
- **Google Maps:** https://maps.google.com/?cid=12378460507317907212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-vecchia-b-b-camisano-vicentino.it.html

### 17. Laghetto Ca' Brusà
- **id:** `c9e001a0-9479-4eb1-bf4e-2725a76d2718`
- **source:** onboarding
- **slug:** `laghetto-ca-brusa-campodoro`
- **città:** Camisano Vicentino
- **indirizzo:** Via Vanzo Vecchio, 47A, 36043 Camisano Vicentino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/laghetto-ca-brusa-campodoro
- **sito:** https://laghettocabrusa.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=4392496612525422520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/laghetto-ca-brusa-campodoro.it.html

### 18. Agriturismo Casalicchio
- **id:** `ef7866e7-b21b-40b7-9031-7a077d665826`
- **source:** onboarding
- **slug:** `agriturismo-casalicchio-acquaviva-platani`
- **città:** Cammarata
- **indirizzo:** Contrada Casalicchio, 92022 Cammarata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casalicchio-acquaviva-platani
- **sito:** https://www.agriturismocasalicchio.it/
- **Google Maps:** https://maps.google.com/?cid=8410468362708603837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casalicchio-acquaviva-platani.it.html

### 19. Archi di San Giacomo
- **id:** `2a706d4a-c63c-45ac-b063-9c78e4e91332`
- **source:** onboarding
- **slug:** `archi-di-san-giacomo-acquaviva-platani`
- **città:** Cammarata
- **indirizzo:** Via San Giacomo, 3, 92022 Cammarata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/archi-di-san-giacomo-acquaviva-platani
- **sito:** https://www.facebook.com/Gli-Archi-di-San-Giacomo-105797285495255
- **Google Maps:** https://maps.google.com/?cid=8459224581028111130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/archi-di-san-giacomo-acquaviva-platani.it.html

### 20. Casale Margherita
- **id:** `c98d1cf8-b2f6-4eff-b3f0-4c5d20c169bf`
- **source:** onboarding
- **slug:** `casale-margherita-acquaviva-platani`
- **città:** Cammarata
- **indirizzo:** Contrada Malandrino, 92022 Cammarata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-margherita-acquaviva-platani
- **sito:** https://www.casalemargherita.eu/
- **Google Maps:** https://maps.google.com/?cid=3825260761211603659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-margherita-acquaviva-platani.it.html

### 21. Equiturismo San Lorenzo - Villa KAMARA
- **id:** `4af63d90-b019-4941-8c57-54098872fc04`
- **source:** onboarding
- **slug:** `equiturismo-san-lorenzo-villa-kamara-alia`
- **città:** Cammarata
- **indirizzo:** Via San Lorenzo, 19, 92022 Cammarata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/equiturismo-san-lorenzo-villa-kamara-alia
- **sito:** https://villakamara.it/
- **Google Maps:** https://maps.google.com/?cid=8108557908753483801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/equiturismo-san-lorenzo-villa-kamara-alia.it.html

### 22. Halykos S.R.L.
- **id:** `15e5a4a2-9c40-41ac-afd6-080044e08e5b`
- **source:** onboarding
- **slug:** `halykos-s-r-l-acquaviva-platani`
- **città:** Cammarata
- **indirizzo:** Via Bonfiglio, 20, 92022 Cammarata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/halykos-s-r-l-acquaviva-platani
- **sito:** http://www.hotelhalykos.com/
- **Google Maps:** https://maps.google.com/?cid=5783721600230430471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/halykos-s-r-l-acquaviva-platani.it.html

### 23. Al Piccolo Scoglio - Room & Breakfast
- **id:** `6cb3f266-6f26-4299-bbfc-d5ed9ef13b0d`
- **source:** onboarding
- **slug:** `al-piccolo-scoglio-room-breakfast-camogli`
- **città:** Camogli
- **indirizzo:** Via Piero Schiaffino, 118, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-piccolo-scoglio-room-breakfast-camogli
- **sito:** http://www.alpiccoloscoglio.it/
- **Google Maps:** https://maps.google.com/?cid=15958423681310282655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-piccolo-scoglio-room-breakfast-camogli.it.html

### 24. Albergo Augusta Camogli hotel
- **id:** `8caa6de5-bf1d-4225-9831-d12f58de309c`
- **source:** onboarding
- **slug:** `albergo-augusta-camogli-hotel-camogli`
- **città:** Camogli
- **indirizzo:** Via Piero Schiaffino, 100, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-augusta-camogli-hotel-camogli
- **sito:** https://www.albergoaugustacamogli.it/
- **Google Maps:** https://maps.google.com/?cid=15082210753455232341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-augusta-camogli-hotel-camogli.it.html

### 25. Albergo Soggiorno Selene
- **id:** `4e5d0a64-f149-4c60-a799-318f843a612b`
- **source:** onboarding
- **slug:** `albergo-soggiorno-selene-camogli`
- **città:** Camogli
- **indirizzo:** Via Nicolò Cuneo, 16, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-soggiorno-selene-camogli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14588629171451807511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-soggiorno-selene-camogli.it.html

### 26. B&B Casa Ninni
- **id:** `5a71ae9c-2a94-40e5-ad57-a6d8e071a2c4`
- **source:** onboarding
- **slug:** `b-b-casa-ninni-camogli`
- **città:** Camogli
- **indirizzo:** Via Enrico Figari, 67, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-ninni-camogli
- **sito:** https://bnbcasaninni.com/
- **Google Maps:** https://maps.google.com/?cid=3903389945732208641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-ninni-camogli.it.html

### 27. B&b Il pesce doro
- **id:** `ad5b418d-ab51-4697-a182-9e4af4f9daac`
- **source:** onboarding
- **slug:** `b-b-il-pesce-doro-camogli`
- **città:** Camogli
- **indirizzo:** Via della Repubblica, 144/10, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-pesce-doro-camogli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7723661149064005088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-pesce-doro-camogli.it.html

### 28. B&B L'andirivieni
- **id:** `7335297b-f187-4b10-a080-3a2be454b220`
- **source:** onboarding
- **slug:** `b-b-l-andirivieni-camogli`
- **città:** Camogli
- **indirizzo:** Corso G. Mazzini, 109, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-andirivieni-camogli
- **sito:** http://www.booking.com/hotel/it/l-39-andirivieni.it.html
- **Google Maps:** https://maps.google.com/?cid=2679926264575487531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-andirivieni-camogli.it.html

### 29. Bed and Breakfast Villa Orchidea
- **id:** `4399c713-16a6-4481-a4dc-da6b4513ea54`
- **source:** onboarding
- **slug:** `bed-and-breakfast-villa-orchidea-camogli`
- **città:** Camogli
- **indirizzo:** Via Enrico Figari, 153, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-villa-orchidea-camogli
- **sito:** https://www.hotelscheck-in.com/bnbvillaorchidea/it/
- **Google Maps:** https://maps.google.com/?cid=10960616977208074442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-villa-orchidea-camogli.it.html

### 30. Carrick Hotel Camogli
- **id:** `21640c6e-301e-4a5f-964f-076de5150543`
- **source:** onboarding
- **slug:** `carrick-hotel-camogli-camogli`
- **città:** Camogli
- **indirizzo:** Via Nicolò Cuneo, 24, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carrick-hotel-camogli-camogli
- **sito:** https://www.carrickhotelcamogli.com/
- **Google Maps:** https://maps.google.com/?cid=18180789410498213115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carrick-hotel-camogli-camogli.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

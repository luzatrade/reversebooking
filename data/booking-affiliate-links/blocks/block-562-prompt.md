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

## Batch 562 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Santi e Saraceni
- **id:** `fa89dc4d-f91d-4f08-84f4-373c31239232`
- **source:** onboarding
- **slug:** `santi-e-saraceni-salerno`
- **città:** Salerno
- **indirizzo:** Largo Plebiscito, 2, 84121 Salerno SA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santi-e-saraceni-salerno
- **sito:** https://santiesaraceni.it/
- **Google Maps:** https://maps.google.com/?cid=1145161324203788618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santi-e-saraceni-salerno.it.html

### 2. Villa Lupara Agriturismo biologico
- **id:** `cb09d94b-3320-4332-913b-47747ad75748`
- **source:** onboarding
- **slug:** `villa-lupara-agriturismo-biologico-salerno`
- **città:** Salerno
- **indirizzo:** Via Fossa Lupara, 84125 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lupara-agriturismo-biologico-salerno
- **sito:** http://www.villalupara.it/
- **Google Maps:** https://maps.google.com/?cid=16529456301077641668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lupara-agriturismo-biologico-salerno.it.html

### 3. Villa Poseidon - Boutique Hotel - Wedding & Events - Catering & Banqueting
- **id:** `38382330-77b4-4e5f-8fc9-af3071ddacb0`
- **source:** onboarding
- **slug:** `villa-poseidon-boutique-hotel-wedding-events-cat-salerno`
- **città:** Salerno
- **indirizzo:** Via Alfonso Gatto, 3, 84121 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-poseidon-boutique-hotel-wedding-events-cat-salerno
- **sito:** https://www.villaposeidon.it/
- **Google Maps:** https://maps.google.com/?cid=11446005915155585684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-poseidon-boutique-hotel-wedding-events-cat-salerno.it.html

### 4. Vinto House Downtown
- **id:** `1d945c37-b348-4589-bdde-0160295f7b7f`
- **source:** onboarding
- **slug:** `vinto-house-downtown-salerno`
- **città:** Salerno
- **indirizzo:** Via Adolfo Cilento, 13, Secondo piano - Interno, 10, 84122 Salerno SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vinto-house-downtown-salerno
- **sito:** https://www.vintohouse.com/
- **Google Maps:** https://maps.google.com/?cid=8837605448621888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vinto-house-downtown-salerno.it.html

### 5. Leone De Castris Wine Hotel
- **id:** `197bb5e2-13b3-415f-9926-dac13975da66`
- **source:** onboarding
- **slug:** `leone-de-castris-wine-hotel-salice-salentino`
- **città:** Salice Salentino
- **indirizzo:** Via F. Marangi, 19, 73015 Salice Salentino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leone-de-castris-wine-hotel-salice-salentino
- **sito:** https://leonedecastriswinehotel.it/
- **Google Maps:** https://maps.google.com/?cid=15269386567277418175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leone-de-castris-wine-hotel-salice-salentino.it.html

### 6. Villa Chiara B&B
- **id:** `29a286bd-5209-42b9-a96a-295e8af34c5a`
- **source:** onboarding
- **slug:** `villa-chiara-b-b-salice-salentino`
- **città:** Salice Salentino
- **indirizzo:** Via de Castris, 171, 73015 Salice Salentino LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-chiara-b-b-salice-salentino
- **sito:** https://villachiarabb.traveleto.com/
- **Google Maps:** https://maps.google.com/?cid=17608039405784359243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-chiara-b-b-salice-salentino.it.html

### 7. Tenuta Del Casale Del Jazz
- **id:** `ef100115-7846-45bc-b64e-1f08decf8aa5`
- **source:** onboarding
- **slug:** `tenuta-del-casale-del-jazz-salisano`
- **città:** Salisano
- **indirizzo:** Via Vallocchie, 3, 02040 Salisano RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-del-casale-del-jazz-salisano
- **sito:** http://new.bebopjazzclub.net/#menu-item-4745
- **Google Maps:** https://maps.google.com/?cid=3903998901348069655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-del-casale-del-jazz-salisano.it.html

### 8. Albergo San Carlo
- **id:** `7e486c61-8ce4-41d4-a727-65c2f0329464`
- **source:** onboarding
- **slug:** `albergo-san-carlo-salsomaggiore-terme`
- **città:** Salsomaggiore Terme
- **indirizzo:** V.le Giacomo Matteotti, 33, 43039 Salsomaggiore Terme PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-san-carlo-salsomaggiore-terme
- **sito:** http://www.hotelsancarlosalsomaggiore.it/
- **Google Maps:** https://maps.google.com/?cid=4941835720531225477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-san-carlo-salsomaggiore-terme.it.html

### 9. Grand Hotel Regina Salsomaggiore Terme
- **id:** `96eb77c1-1eee-4dbd-9587-ccaa6838a1fb`
- **source:** onboarding
- **slug:** `grand-hotel-regina-salsomaggiore-terme-salsomaggiore-terme`
- **città:** Salsomaggiore Terme
- **indirizzo:** Largo Roma, 3, 43039 Salsomaggiore Terme PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-regina-salsomaggiore-terme-salsomaggiore-terme
- **sito:** http://www.grandhotelregina.it/
- **Google Maps:** https://maps.google.com/?cid=6511708305196351520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-regina-salsomaggiore-terme-salsomaggiore-terme.it.html

### 10. Hotel Amica
- **id:** `1db43f04-0860-47a3-b9f7-a04282da7757`
- **source:** onboarding
- **slug:** `hotel-amica-salsomaggiore-terme`
- **città:** Salsomaggiore Terme
- **indirizzo:** Viale Rimembranze, 6 bis, 43039 Salsomaggiore Terme PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-amica-salsomaggiore-terme
- **sito:** http://hotelamicaparma.com/
- **Google Maps:** https://maps.google.com/?cid=10302431699789407569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-amica-salsomaggiore-terme.it.html

### 11. Room & Breakfast Diana E Ninni
- **id:** `04dba60f-bfa8-495d-a799-14862a76047b`
- **source:** onboarding
- **slug:** `room-breakfast-diana-e-ninni-salsomaggiore-terme`
- **città:** Salsomaggiore Terme
- **indirizzo:** Via Trento, 4, 43039 Salsomaggiore Terme PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-breakfast-diana-e-ninni-salsomaggiore-terme
- **sito:** http://salsomaggiore-terme.com.es/
- **Google Maps:** https://maps.google.com/?cid=15700837248221704027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-breakfast-diana-e-ninni-salsomaggiore-terme.it.html

### 12. Agriturismo Agli Ulivi
- **id:** `5b94e65f-6042-4266-b09a-9037001fc27d`
- **source:** onboarding
- **slug:** `agriturismo-agli-ulivi-saluzzo`
- **città:** Saluzzo
- **indirizzo:** Via S. Bernardino, 46, 12037 Saluzzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-agli-ulivi-saluzzo
- **sito:** http://www.agriturismoagliulivi.it/
- **Google Maps:** https://maps.google.com/?cid=9712713749786632097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-agli-ulivi-saluzzo.it.html

### 13. Albergo Persico
- **id:** `21df721c-8596-4f66-9a97-c3d9190de13f`
- **source:** onboarding
- **slug:** `albergo-persico-saluzzo`
- **città:** Saluzzo
- **indirizzo:** Vicolo Mercati, 10, 12037 Saluzzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-persico-saluzzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16978180330609965807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-persico-saluzzo.it.html

### 14. B&B Cai cai Saluzzo
- **id:** `6466c1f9-e471-4cd0-99ba-245cee9412c1`
- **source:** onboarding
- **slug:** `b-b-cai-cai-saluzzo-saluzzo`
- **città:** Saluzzo
- **indirizzo:** Via Clemente Panero, 8, 12037 Saluzzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cai-cai-saluzzo-saluzzo
- **sito:** http://www.caicai-bedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=15628189627436996555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cai-cai-saluzzo-saluzzo.it.html

### 15. B&B Domus Aurea
- **id:** `f83a75bb-00c6-450a-9f3b-2cbaf3ce6c3e`
- **source:** onboarding
- **slug:** `b-b-domus-aurea-saluzzo`
- **città:** Saluzzo
- **indirizzo:** Via Gualtieri, 37, 12037 Saluzzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-aurea-saluzzo
- **sito:** http://www.domusaureasaluzzo.com/
- **Google Maps:** https://maps.google.com/?cid=2809777933105304491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-aurea-saluzzo.it.html

### 16. B&B La Stanza dei Sogni Saluzzo
- **id:** `12ecb92d-34da-48ee-9661-9346ef89df54`
- **source:** onboarding
- **slug:** `b-b-la-stanza-dei-sogni-saluzzo-saluzzo`
- **città:** Saluzzo
- **indirizzo:** Via Revello, 19 H, 12037 Saluzzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-stanza-dei-sogni-saluzzo-saluzzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5177051563604219590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-stanza-dei-sogni-saluzzo-saluzzo.it.html

### 17. Hotel Antico Podere Propano
- **id:** `7c016d8d-af77-410b-8676-c9b0d7e4393f`
- **source:** onboarding
- **slug:** `hotel-antico-podere-propano-saluzzo`
- **città:** Saluzzo
- **indirizzo:** Via di Torino, 75, 12037 Saluzzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antico-podere-propano-saluzzo
- **sito:** http://www.anticopoderepropano.com/
- **Google Maps:** https://maps.google.com/?cid=13880617149330365513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antico-podere-propano-saluzzo.it.html

### 18. Le camere di corte
- **id:** `c4197c21-5dd6-4d3f-8224-931bcd425531`
- **source:** onboarding
- **slug:** `le-camere-di-corte-salza-irpina`
- **città:** Salza Irpina
- **indirizzo:** Piazza Michele Capozzi, Via Roma, 2, 83050 Salza Irpina AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-di-corte-salza-irpina
- **sito:** https://homeit.cyou/camere-di-corte-qt8ogi
- **Google Maps:** https://maps.google.com/?cid=13483346218278871749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-di-corte-salza-irpina.it.html

### 19. B&B La Corte Della Nonna
- **id:** `5eec24a8-46c6-40cd-991b-aa17fc9c5044`
- **source:** onboarding
- **slug:** `b-b-la-corte-della-nonna-buscate`
- **città:** Samarate
- **indirizzo:** Via Camillo Benso Conte di Cavour, 8, 21017 Samarate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-della-nonna-buscate
- **sito:** http://www.lacortedellanonna.it/
- **Google Maps:** https://maps.google.com/?cid=11062453847594691077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-della-nonna-buscate.it.html

### 20. Cascina Anita
- **id:** `92e56591-053e-4628-93db-71630a0cd2b7`
- **source:** onboarding
- **slug:** `cascina-anita-samarate`
- **città:** Samarate
- **indirizzo:** Viale Adriatico, 10, 21017 Samarate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-anita-samarate
- **sito:** https://cascinaanita.top/
- **Google Maps:** https://maps.google.com/?cid=410784569565698031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-anita-samarate.it.html

### 21. Hotel Cristo d'Oro
- **id:** `dc964a03-b72d-41c4-92e4-f7409a62c3b3`
- **source:** onboarding
- **slug:** `hotel-cristo-d-oro-samone`
- **città:** Samone
- **indirizzo:** Via Monte Cima, 33, 38059 Samone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristo-d-oro-samone
- **sito:** http://www.hotelcristodoro.it/
- **Google Maps:** https://maps.google.com/?cid=18066720377902359354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristo-d-oro-samone.it.html

### 22. Albergo Monte Nebin
- **id:** `3d6a01c3-818f-4948-abf0-36ad8d333b16`
- **source:** onboarding
- **slug:** `albergo-monte-nebin-sampeyre`
- **città:** Sampeyre
- **indirizzo:** Via Cavour, 26, 12020 Sampeyre CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-monte-nebin-sampeyre
- **sito:** http://www.hotelmontenebin.it/
- **Google Maps:** https://maps.google.com/?cid=11466984760375823115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-monte-nebin-sampeyre.it.html

### 23. Antica Casa Occitana
- **id:** `62895a24-761c-4b41-869d-150224700f8f`
- **source:** onboarding
- **slug:** `antica-casa-occitana-sampeyre`
- **città:** Sampeyre
- **indirizzo:** Borgata Palazzo, 24, 12020 Sampeyre CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-casa-occitana-sampeyre
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11642076555171966918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-casa-occitana-sampeyre.it.html

### 24. Camping Cianabie
- **id:** `f7cabb34-a307-4a59-91d2-123f783b1c39`
- **source:** onboarding
- **slug:** `camping-cianabie-sampeyre`
- **città:** Sampeyre
- **indirizzo:** Borgata Paschero, 50, 12020 Sampeyre CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-cianabie-sampeyre
- **sito:** http://www.cianabie.com/
- **Google Maps:** https://maps.google.com/?cid=16814623047810413064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-cianabie-sampeyre.it.html

### 25. Hotel Residence Torinetto
- **id:** `b4910c73-a824-438a-b8a7-904c07edad0f`
- **source:** onboarding
- **slug:** `hotel-residence-torinetto-sampeyre`
- **città:** Sampeyre
- **indirizzo:** Borgata Calchesio, 9, 12020 Sampeyre CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-torinetto-sampeyre
- **sito:** http://www.torinetto.com/
- **Google Maps:** https://maps.google.com/?cid=16436504512669718168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-torinetto-sampeyre.it.html

### 26. Locanda Garzino
- **id:** `bcf089a6-03fc-4dc8-b5d1-e52b32ac4c89`
- **source:** onboarding
- **slug:** `locanda-garzino-sampeyre`
- **città:** Sampeyre
- **indirizzo:** Via Vittorio Emanuele II°, 37/a-b, 12020 Sampeyre CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-garzino-sampeyre
- **sito:** https://albergo-ristorante-locanda-garzino.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=14869680523883203761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-garzino-sampeyre.it.html

### 27. Agriturismo Andala
- **id:** `b460f37e-033f-4bfc-8acf-751648527eb4`
- **source:** onboarding
- **slug:** `agriturismo-andala-samugheo`
- **città:** Samugheo
- **indirizzo:** Via Petrella, 43, 09086 Samugheo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-andala-samugheo
- **sito:** https://agriturismoesperenzialeandala.com/
- **Google Maps:** https://maps.google.com/?cid=15777155183561178491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-andala-samugheo.it.html

### 28. B&B da Antonella
- **id:** `5d3f7792-7005-4f96-b0a3-966272e7209a`
- **source:** onboarding
- **slug:** `b-b-da-antonella-samugheo`
- **città:** Samugheo
- **indirizzo:** Via della Pace, 5, 09086 Samugheo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-antonella-samugheo
- **sito:** https://go2stay.eu/bnb-da-antonella-samugheo/
- **Google Maps:** https://maps.google.com/?cid=535096301811304502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-antonella-samugheo.it.html

### 29. B&B da Marianna
- **id:** `eee136a6-2556-4981-ac12-12b9adbc3ae7`
- **source:** onboarding
- **slug:** `b-b-da-marianna-samugheo`
- **città:** Samugheo
- **indirizzo:** Via Vittorio Alfieri, 7, 09086 Samugheo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-marianna-samugheo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=284046745734963462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-marianna-samugheo.it.html

### 30. B&B Madau
- **id:** `2cbe7a3e-4a31-41df-9a3f-3570e462cfa4`
- **source:** onboarding
- **slug:** `b-b-madau-samugheo`
- **città:** Samugheo
- **indirizzo:** Via Vitt. Emanuele, 36A, 09086 Samugheo OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-madau-samugheo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9086665843223662192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-madau-samugheo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

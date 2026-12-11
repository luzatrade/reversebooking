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

## Batch 469 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Le Mangiatoie Del Cavaliere
- **id:** `248247c4-3890-4a9f-beab-309780fb6d7d`
- **source:** onboarding
- **slug:** `b-b-le-mangiatoie-del-cavaliere-montallegro`
- **città:** Montallegro
- **indirizzo:** Via Piemonte, 15, 92010 Montallegro AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-mangiatoie-del-cavaliere-montallegro
- **sito:** http://www.lemangiatoiedelcavaliere.it/
- **Google Maps:** https://maps.google.com/?cid=17816773975971434104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-mangiatoie-del-cavaliere-montallegro.it.html

### 2. Pizzuco holiday rooms
- **id:** `591a60e8-b8c2-4930-90ab-6818937c0669`
- **source:** onboarding
- **slug:** `pizzuco-holiday-rooms-montallegro`
- **città:** Montallegro
- **indirizzo:** Via Volturno, 92010 Montallegro AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pizzuco-holiday-rooms-montallegro
- **sito:** http://montallegro.com.es/
- **Google Maps:** https://maps.google.com/?cid=8853448165007099177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pizzuco-holiday-rooms-montallegro.it.html

### 3. Torre Letus
- **id:** `2e390c22-4b85-4652-9fd2-efdcb8d74b54`
- **source:** onboarding
- **slug:** `torre-letus-montallegro`
- **città:** Montallegro
- **indirizzo:** Via Volturno, 2, 92010 Montallegro AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torre-letus-montallegro
- **sito:** https://torreletus.com/
- **Google Maps:** https://maps.google.com/?cid=8497852539800117781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torre-letus-montallegro.it.html

### 4. B&B Il Pozzo
- **id:** `11bbee5f-d400-4df7-9b8c-39c8fd48e869`
- **source:** onboarding
- **slug:** `b-b-il-pozzo-montalto-pavese`
- **città:** Montalto Pavese
- **indirizzo:** Via V. Emanuele, 60, 27040 Montalto Pavese PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-pozzo-montalto-pavese
- **sito:** https://www.ilpozzodimontalto.com/
- **Google Maps:** https://maps.google.com/?cid=4803772811041663308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-pozzo-montalto-pavese.it.html

### 5. La Locanda dei Cocomeri
- **id:** `774f22c2-71d3-42da-a6a6-9c87fd65507a`
- **source:** onboarding
- **slug:** `la-locanda-dei-cocomeri-montalto-uffugo`
- **città:** Montalto Uffugo
- **indirizzo:** Via Coretta, 53, 87040 Montalto Uffugo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-dei-cocomeri-montalto-uffugo
- **sito:** http://www.locandadeicocomeri.it/
- **Google Maps:** https://maps.google.com/?cid=17101419558710174036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-dei-cocomeri-montalto-uffugo.it.html

### 6. UNA HOTELS Tenuta Contessa Farm & SPA Cosenza
- **id:** `277db819-c48a-4908-af78-03f2b07f829a`
- **source:** onboarding
- **slug:** `una-hotels-tenuta-contessa-farm-spa-cosenza-montalto-uffugo`
- **città:** Montalto Uffugo
- **indirizzo:** Loc. Contessa Soprana, 87010 Montalto Uffugo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/una-hotels-tenuta-contessa-farm-spa-cosenza-montalto-uffugo
- **sito:** https://www.tenutacontessa.com/
- **Google Maps:** https://maps.google.com/?cid=7125768753946407426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/una-hotels-tenuta-contessa-farm-spa-cosenza-montalto-uffugo.it.html

### 7. Villa "Santa Caterina"
- **id:** `a04e0bde-1e97-44fa-a63e-7e847de22eae`
- **source:** onboarding
- **slug:** `villa-santa-caterina-montalto-uffugo`
- **città:** Montalto Uffugo
- **indirizzo:** Via Cariglialto, 76, 87046 Montalto Uffugo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-santa-caterina-montalto-uffugo
- **sito:** http://www.villasantacaterina.net/
- **Google Maps:** https://maps.google.com/?cid=10654492234331531101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-santa-caterina-montalto-uffugo.it.html

### 8. Hotel Cruise
- **id:** `2579e712-6413-47ed-a51c-7028ee91c381`
- **source:** onboarding
- **slug:** `hotel-cruise-montano-lucino`
- **città:** Montano Lucino
- **indirizzo:** Via Carducci, 3, 22070 Montano Lucino CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cruise-montano-lucino
- **sito:** http://www.hotelcruise.it/
- **Google Maps:** https://maps.google.com/?cid=4762660385525160543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cruise-montano-lucino.it.html

### 9. Affittacamere Varone
- **id:** `fe130fb7-23cc-4f65-8a7d-9903f128dec3`
- **source:** onboarding
- **slug:** `affittacamere-varone-capriati-a-volturno`
- **città:** Montaquila
- **indirizzo:** Via Carpinete, 13, 86070 Montaquila IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-varone-capriati-a-volturno
- **sito:** https://varone.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=619008486231355361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-varone-capriati-a-volturno.it.html

### 10. Hotel Cala Longa
- **id:** `3571438a-e03b-4a93-ab88-6516de2a2388`
- **source:** onboarding
- **slug:** `hotel-cala-longa-montauro`
- **città:** Montauro
- **indirizzo:** Via dei Marinai, 2, 88060 Montauro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cala-longa-montauro
- **sito:** http://www.hotelcalalonga.it/
- **Google Maps:** https://maps.google.com/?cid=13608812207531511392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cala-longa-montauro.it.html

### 11. Hotel Motel Più
- **id:** `879449de-3f14-42a9-a9fb-04f26437fc9c`
- **source:** onboarding
- **slug:** `hotel-motel-piu-abbadia-cerreto`
- **città:** Monte Cremasco
- **indirizzo:** Via Canale Vacchelli, 10/12, 26010 Monte Cremasco (CR)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-piu-abbadia-cerreto
- **sito:** http://www.hotelmotelpiu.com/
- **Google Maps:** https://maps.google.com/?cid=12743983103404217493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-piu-abbadia-cerreto.it.html

### 12. Casale di Maro
- **id:** `493f474f-3f08-4dac-ab8f-ed083b81053d`
- **source:** onboarding
- **slug:** `casale-di-maro-carassai`
- **città:** Monte Giberto
- **indirizzo:** Contrada S. Martino, 10, 63846 Monte Giberto FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-di-maro-carassai
- **sito:** http://www.casaledimaro.com/
- **Google Maps:** https://maps.google.com/?cid=14837809789445131803&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-di-maro-carassai.it.html

### 13. Locanda del Sole Agriturismo Ristorante Osteria Cucina Tradizionale Carne Marchigiana Alloggi Piscina Eventi
- **id:** `73432229-b7fa-4d66-9fe2-505bd3a44e5a`
- **source:** onboarding
- **slug:** `locanda-del-sole-agriturismo-ristorante-osteria-carassai`
- **città:** Monte Giberto
- **indirizzo:** Contrada Bore di Fiano, 5, 63846 Monte Giberto FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-sole-agriturismo-ristorante-osteria-carassai
- **sito:** http://www.locandadelsole.it/
- **Google Maps:** https://maps.google.com/?cid=17851609740694722129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-sole-agriturismo-ristorante-osteria-carassai.it.html

### 14. Locanda al Coppo
- **id:** `65c44475-4e2f-4b20-b91e-866adef7ad9e`
- **source:** onboarding
- **slug:** `locanda-al-coppo-monte-grimano-terme`
- **città:** Monte Grimano Terme
- **indirizzo:** Via per S. Marino, 1, 61010 Monte Grimano Terme PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-al-coppo-monte-grimano-terme
- **sito:** http://www.alcoppo.it/
- **Google Maps:** https://maps.google.com/?cid=8442055242578022288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-al-coppo-monte-grimano-terme.it.html

### 15. Aia Antica
- **id:** `df79651e-078e-42d8-a6c2-8afcaa3c0e8f`
- **source:** onboarding
- **slug:** `aia-antica-amaseno`
- **città:** Monte San Biagio
- **indirizzo:** Via Scalelle, 10, 04020 Monte San Biagio LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aia-antica-amaseno
- **sito:** http://www.aiaantica.com/
- **Google Maps:** https://maps.google.com/?cid=14895934974159117908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aia-antica-amaseno.it.html

### 16. Ristorante, Pizzeria, Affittacamere Rezzo
- **id:** `a910af74-e78a-4468-b44c-d7ef7298afe9`
- **source:** onboarding
- **slug:** `ristorante-pizzeria-affittacamere-rezzo-brienza`
- **città:** Monte San Giacomo
- **indirizzo:** Piazza Sandro Pertini, 1, 84030 Monte San Giacomo SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-pizzeria-affittacamere-rezzo-brienza
- **sito:** https://affittacamererezzo.hotelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=17509459872748849980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-pizzeria-affittacamere-rezzo-brienza.it.html

### 17. Casa Natura Coppa Del Giglio
- **id:** `49757bb0-ab9b-469a-82e7-fbebbebf196c`
- **source:** onboarding
- **slug:** `casa-natura-coppa-del-giglio-monte-sant-angelo`
- **città:** Monte Sant'Angelo
- **indirizzo:** Località Bosco Quarto, 71037 Monte Sant'Angelo FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-natura-coppa-del-giglio-monte-sant-angelo
- **sito:** https://www.casanaturagargano.com/
- **Google Maps:** https://maps.google.com/?cid=2397396489258337313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-natura-coppa-del-giglio-monte-sant-angelo.it.html

### 18. Camping San Procolo
- **id:** `349d2c54-9ec1-4019-a0d3-c44b3257e106`
- **source:** onboarding
- **slug:** `camping-san-procolo-carassai`
- **città:** Monte Vidon Combatte
- **indirizzo:** Contrada Selve, 3, 63847 Monte Vidon Combatte FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-san-procolo-carassai
- **sito:** http://sanprocolo.com/
- **Google Maps:** https://maps.google.com/?cid=2840662863381489190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-san-procolo-carassai.it.html

### 19. Agriturismo Cascina Pozzarello
- **id:** `4e5744fd-6035-4e8c-9d9f-8f8041a181e9`
- **source:** onboarding
- **slug:** `agriturismo-cascina-pozzarello-montebello-della-battaglia`
- **città:** Montebello della Battaglia
- **indirizzo:** Via Castelfelice, 2, 27054 Montebello della Battaglia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-pozzarello-montebello-della-battaglia
- **sito:** http://www.cascinapozzarello.it/
- **Google Maps:** https://maps.google.com/?cid=11129287017070004435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-pozzarello-montebello-della-battaglia.it.html

### 20. Agriturismo La Roveda
- **id:** `4b6e290e-f36e-4722-a145-a299b650db9c`
- **source:** onboarding
- **slug:** `agriturismo-la-roveda-montebello-della-battaglia`
- **città:** Montebello della Battaglia
- **indirizzo:** Cascina La Roveda, 27050 Montebello della Battaglia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-roveda-montebello-della-battaglia
- **sito:** http://www.agriturismolaroveda.com/
- **Google Maps:** https://maps.google.com/?cid=1620247103568137874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-roveda-montebello-della-battaglia.it.html

### 21. el Canfin
- **id:** `f424dccd-3ca7-485b-a36f-ddf8248dadd0`
- **source:** onboarding
- **slug:** `el-canfin-montebello-vicentino`
- **città:** Montebello Vicentino
- **indirizzo:** Contrada Frigon, 34, 36054 Montebello Vicentino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/el-canfin-montebello-vicentino
- **sito:** https://www.elcanfin.com/
- **Google Maps:** https://maps.google.com/?cid=15523093003376852601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/el-canfin-montebello-vicentino.it.html

### 22. Hotel Fracanzana
- **id:** `60bc032a-4396-4e34-9c05-69cf87992597`
- **source:** onboarding
- **slug:** `hotel-fracanzana-montebello-vicentino`
- **città:** Montebello Vicentino
- **indirizzo:** Via Fracanzana, 3, 36054 Montebello Vicentino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fracanzana-montebello-vicentino
- **sito:** http://www.fracanzana.com/it/
- **Google Maps:** https://maps.google.com/?cid=9397525918371673818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fracanzana-montebello-vicentino.it.html

### 23. Albergo Grappolo d'Oro
- **id:** `bc14d2db-01b1-4478-b942-0dff15d51a5f`
- **source:** onboarding
- **slug:** `albergo-grappolo-d-oro-montebelluna`
- **città:** Montebelluna
- **indirizzo:** Via Feltrina Sud, 183/A, 31044 Montebelluna TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-grappolo-d-oro-montebelluna
- **sito:** http://www.hotelgrappolodoro.com/
- **Google Maps:** https://maps.google.com/?cid=5793134339634532242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-grappolo-d-oro-montebelluna.it.html

### 24. Hotel San Marco
- **id:** `ab59daa9-09ee-4c4e-a3dd-b35921bafd85`
- **source:** onboarding
- **slug:** `hotel-san-marco-montebelluna`
- **città:** Montebelluna
- **indirizzo:** Via Buziol, 19, 31044 Montebelluna TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-marco-montebelluna
- **sito:** http://www.hotelsanmarco.tv.it/
- **Google Maps:** https://maps.google.com/?cid=15105971224869043869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-marco-montebelluna.it.html

### 25. Logis Albergo Alla Pineta
- **id:** `b33c39e9-d747-48b2-b654-2075c49b625a`
- **source:** onboarding
- **slug:** `logis-albergo-alla-pineta-montebelluna`
- **città:** Montebelluna
- **indirizzo:** Via Brigata Campania, 42/A, 31044 Montebelluna TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/logis-albergo-alla-pineta-montebelluna
- **sito:** http://www.albergoallapineta.com/
- **Google Maps:** https://maps.google.com/?cid=2149343865002334170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/logis-albergo-alla-pineta-montebelluna.it.html

### 26. NAZIONALE Camere
- **id:** `5a9e6098-4796-4fda-875b-36c0c152cfc2`
- **source:** onboarding
- **slug:** `nazionale-camere-montebelluna`
- **città:** Montebelluna
- **indirizzo:** Via Silvio Pellico, 1/interno 1, 31044 Montebelluna TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nazionale-camere-montebelluna
- **sito:** https://www.nazionalecamere.it/
- **Google Maps:** https://maps.google.com/?cid=11704651008250497934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nazionale-camere-montebelluna.it.html

### 27. Villa Busta Hotel
- **id:** `8782dd76-1ff2-4580-9354-a95995865246`
- **source:** onboarding
- **slug:** `villa-busta-hotel-montebelluna`
- **città:** Montebelluna
- **indirizzo:** Via Busta, 39, 31044 Montebelluna TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-busta-hotel-montebelluna
- **sito:** http://www.villabustahotel.it/
- **Google Maps:** https://maps.google.com/?cid=777226142684589165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-busta-hotel-montebelluna.it.html

### 28. Il Merangolo Agriturismo
- **id:** `6bf43d37-e6d3-4c26-a3a3-6fdf2c99790c`
- **source:** onboarding
- **slug:** `il-merangolo-agriturismo-calvi-dell-umbria`
- **città:** Montebuono
- **indirizzo:** Strada Provinciale 54, 02040 Montebuono RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-merangolo-agriturismo-calvi-dell-umbria
- **sito:** http://www.agriturismoilmerangolo.it/
- **Google Maps:** https://maps.google.com/?cid=15165086727797853137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-merangolo-agriturismo-calvi-dell-umbria.it.html

### 29. B&B Agriturismo Grandola
- **id:** `45142dcf-cd37-4981-8e42-051a4801d813`
- **source:** onboarding
- **slug:** `b-b-agriturismo-grandola-buonalbergo`
- **città:** Montecalvo Irpino
- **indirizzo:** C.DA. Cerreta 6, 83037 Montecalvo Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-agriturismo-grandola-buonalbergo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14343589991145784614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-agriturismo-grandola-buonalbergo.it.html

### 30. De Chloé S.S.Agr. - Villa Chloé
- **id:** `b4e8208f-36cf-45c6-8499-3aa1ce4c3609`
- **source:** onboarding
- **slug:** `de-chloe-s-s-agr-villa-chloe-borgonovo-val-tidone`
- **città:** Montecalvo Versiggia
- **indirizzo:** Località Castelrotto, 11, 27047 Montecalvo Versiggia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/de-chloe-s-s-agr-villa-chloe-borgonovo-val-tidone
- **sito:** http://www.villa-chloe.it/
- **Google Maps:** https://maps.google.com/?cid=5758678326053128257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/de-chloe-s-s-agr-villa-chloe-borgonovo-val-tidone.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

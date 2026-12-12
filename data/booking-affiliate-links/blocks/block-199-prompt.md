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

## Batch 199 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Secret Gardens B&B
- **id:** `55e067f9-177a-4eb6-a871-f3ca268ae19f`
- **source:** onboarding
- **slug:** `secret-gardens-b-b-borgomaro`
- **città:** Borgomaro
- **indirizzo:** 18021 Borgomaro IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/secret-gardens-b-b-borgomaro
- **sito:** http://www.secretgardens.it/
- **Google Maps:** https://maps.google.com/?cid=2561183513214827257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/secret-gardens-b-b-borgomaro.it.html

### 2. B&B e Az. Agricola Cascina Pozzo Forte
- **id:** `044c4a70-1118-47ec-9f08-e6902226e572`
- **source:** onboarding
- **slug:** `b-b-e-az-agricola-cascina-pozzo-forte-borgomasino`
- **città:** Borgomasino
- **indirizzo:** Via Francesco Ferruccio, 10, 10031 Borgomasino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-e-az-agricola-cascina-pozzo-forte-borgomasino
- **sito:** http://www.cascinapozzoforte.it/
- **Google Maps:** https://maps.google.com/?cid=8295063336041222775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-e-az-agricola-cascina-pozzo-forte-borgomasino.it.html

### 3. Agriturismo Alberobello
- **id:** `1513ebbc-774d-4061-8b58-bab6aada2c8e`
- **source:** onboarding
- **slug:** `agriturismo-alberobello-altavalle`
- **città:** Borgomezzavalle
- **indirizzo:** Localita' alpe Lavarotto, 1, 28846 Borgomezzavalle VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alberobello-altavalle
- **sito:** https://agriturismoalberobello.com/
- **Google Maps:** https://maps.google.com/?cid=8802961191692741154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alberobello-altavalle.it.html

### 4. Dimora Storica Casa Vanni
- **id:** `8b861f96-1e76-4310-adca-8e7889e09da9`
- **source:** onboarding
- **slug:** `dimora-storica-casa-vanni-borgomezzavalle`
- **città:** Borgomezzavalle
- **indirizzo:** Via Valeggia, 6, 28841 Borgomezzavalle VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-storica-casa-vanni-borgomezzavalle
- **sito:** https://fioreit.cyou/dimora-storica-casa-7g3vbz
- **Google Maps:** https://maps.google.com/?cid=12685385293200861165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-storica-casa-vanni-borgomezzavalle.it.html

### 5. Eco House e B&B A Sulì
- **id:** `98548d7e-d666-424f-a6f1-9a70f79fc68e`
- **source:** onboarding
- **slug:** `eco-house-e-b-b-a-suli-borgomezzavalle`
- **città:** Borgomezzavalle
- **indirizzo:** Via Camblione, 3, 28841 Camblione VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eco-house-e-b-b-a-suli-borgomezzavalle
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=240844330081394164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eco-house-e-b-b-a-suli-borgomezzavalle.it.html

### 6. Casa Alpina "Evelina Ostorero"
- **id:** `7660e0ba-42bd-46a7-ac13-4a0c8b30429c`
- **source:** onboarding
- **slug:** `casa-alpina-evelina-ostorero-borgone-susa`
- **città:** Borgone Susa
- **indirizzo:** Borgata Ferria, 12, 10050 Forno di Coazze TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-alpina-evelina-ostorero-borgone-susa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14110335089528127044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-alpina-evelina-ostorero-borgone-susa.it.html

### 7. Centro San Michele
- **id:** `1a16a6f4-db6b-4f8c-bd08-7dba81070e64`
- **source:** onboarding
- **slug:** `centro-san-michele-borgone-susa`
- **città:** Borgone Susa
- **indirizzo:** Borgata Adret, 10050 San Giorio di Susa TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/centro-san-michele-borgone-susa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10217454757626331697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/centro-san-michele-borgone-susa.it.html

### 8. La Casa di Bianca CIN IT001255C1PXZ7KJXA
- **id:** `747831fd-b561-46d4-a319-aee51e3448ff`
- **source:** onboarding
- **slug:** `la-casa-di-bianca-cin-it001255c1pxz7kjxa-borgone-susa`
- **città:** Borgone Susa
- **indirizzo:** Via Bertassi, 35, 10057 Sant'Ambrogio di Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-bianca-cin-it001255c1pxz7kjxa-borgone-susa
- **sito:** https://www.booking.com/hotel/it/la-casa-di-bianca-sant-39-ambrogio-di-torino.it.html
- **Google Maps:** https://maps.google.com/?cid=3212817386258522483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-bianca-cin-it001255c1pxz7kjxa-borgone-susa.it.html

### 9. Agriturismo Il Corniolo
- **id:** `a9f4b9d0-1a00-4dc2-93ba-e3633ea4ddb1`
- **source:** onboarding
- **slug:** `agriturismo-il-corniolo-borgonovo-val-tidone`
- **città:** Borgonovo Val Tidone
- **indirizzo:** Frazione Castelnovo val tidone. Dal ufficio postale di Castelnovo girare a destra e proseguire per 800mt, "STRADA DEL CORNIOLO, 29011 Borgonovo Val Tidone PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-corniolo-borgonovo-val-tidone
- **sito:** http://www.ilcornioloagriturismo.com/
- **Google Maps:** https://maps.google.com/?cid=1927553752434863459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-corniolo-borgonovo-val-tidone.it.html

### 10. Agriturismo Il Cortile
- **id:** `72f7f18f-92be-4fd7-992c-57b1ed7052e9`
- **source:** onboarding
- **slug:** `agriturismo-il-cortile-borgonovo-val-tidone`
- **città:** Borgonovo Val Tidone
- **indirizzo:** Via Montanara, 29011 Borgonovo Val Tidone PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-cortile-borgonovo-val-tidone
- **sito:** http://www.ilcortilevaltidone.it/
- **Google Maps:** https://maps.google.com/?cid=14669216884907708557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-cortile-borgonovo-val-tidone.it.html

### 11. AZ.AGR.WILDMANN
- **id:** `ffa7a44c-d258-473d-adf8-42975410f9f8`
- **source:** onboarding
- **slug:** `az-agr-wildmann-borgonovo-val-tidone`
- **città:** Borgonovo Val Tidone
- **indirizzo:** 64, Loc Ruino, 27061 Ruino PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/az-agr-wildmann-borgonovo-val-tidone
- **sito:** http://wildmann.it/
- **Google Maps:** https://maps.google.com/?cid=16906476781806990386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/az-agr-wildmann-borgonovo-val-tidone.it.html

### 12. Hotel Locanda Borgo Impero
- **id:** `5a72d8f7-224b-4dca-9cc2-2b9fc0f2a93b`
- **source:** onboarding
- **slug:** `hotel-locanda-borgo-impero-borgonovo-val-tidone`
- **città:** Borgonovo Val Tidone
- **indirizzo:** Piazza De Cristoforis, 30, 29011 Borgonovo Val Tidone PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-locanda-borgo-impero-borgonovo-val-tidone
- **sito:** https://borgoimpero.it/
- **Google Maps:** https://maps.google.com/?cid=9141479810126618637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-locanda-borgo-impero-borgonovo-val-tidone.it.html

### 13. Locanda dei Melograni - Lungacque
- **id:** `9501936c-a9e4-4cb3-8d5b-904ba09309c4`
- **source:** onboarding
- **slug:** `locanda-dei-melograni-lungacque-borgonovo-val-tidone`
- **città:** Borgonovo Val Tidone
- **indirizzo:** Località Maruffi, 55, 29020 Caratta PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-dei-melograni-lungacque-borgonovo-val-tidone
- **sito:** https://www.locandadeimelograni.it/
- **Google Maps:** https://maps.google.com/?cid=11360473117765059288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-dei-melograni-lungacque-borgonovo-val-tidone.it.html

### 14. Valtidone Hotel
- **id:** `3a0df727-c730-4d2f-a889-458a9847b0eb`
- **source:** onboarding
- **slug:** `valtidone-hotel-borgonovo-val-tidone`
- **città:** Borgonovo Val Tidone
- **indirizzo:** Str. Mottaziana, 10, 29011 Borgonovo Val Tidone PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/valtidone-hotel-borgonovo-val-tidone
- **sito:** http://www.hotelvaltidone.it/
- **Google Maps:** https://maps.google.com/?cid=7607987314045226830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/valtidone-hotel-borgonovo-val-tidone.it.html

### 15. Villa Paradiso
- **id:** `ff92c873-6e6a-4371-a71b-944fcbdbf11b`
- **source:** onboarding
- **slug:** `villa-paradiso-borgonovo-val-tidone`
- **città:** Borgonovo Val Tidone
- **indirizzo:** Localita' Chignoli, 143, 29011 Borgonovo Val Tidone PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-paradiso-borgonovo-val-tidone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1173962425742326548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-paradiso-borgonovo-val-tidone.it.html

### 16. Cascina La Maddalena Bed & Wine
- **id:** `5e247662-6989-427e-8b1d-6bf7bb3d85f5`
- **source:** onboarding
- **slug:** `cascina-la-maddalena-bed-wine-borgoratto-alessandrino`
- **città:** Borgoratto Alessandrino
- **indirizzo:** Località Piani Del Padrone, 257, 15078 San Giacomo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-la-maddalena-bed-wine-borgoratto-alessandrino
- **sito:** http://www.cascina-maddalena.com/
- **Google Maps:** https://maps.google.com/?cid=16602636846934808763&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-la-maddalena-bed-wine-borgoratto-alessandrino.it.html

### 17. Villa Marengo Guest House
- **id:** `d902b926-ca3e-4081-94b1-7bd2ff8b686c`
- **source:** onboarding
- **slug:** `villa-marengo-guest-house-borgoratto-alessandrino`
- **città:** Borgoratto Alessandrino
- **indirizzo:** Via Genova, 189, 15122 Spinetta Marengo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-marengo-guest-house-borgoratto-alessandrino
- **sito:** http://www.villamarengo.it/
- **Google Maps:** https://maps.google.com/?cid=16751970615566298203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-marengo-guest-house-borgoratto-alessandrino.it.html

### 18. Agriturismo Cascina Serzego
- **id:** `3ca058de-f7dd-4d56-8c13-c1f24587b465`
- **source:** onboarding
- **slug:** `agriturismo-cascina-serzego-borgoratto-mormorolo`
- **città:** Borgoratto Mormorolo
- **indirizzo:** loc. cascina Serzego, 27050 Val di Nizza PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-serzego-borgoratto-mormorolo
- **sito:** http://www.agriturismocascinaserzego.it/
- **Google Maps:** https://maps.google.com/?cid=18077877355399708914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-serzego-borgoratto-mormorolo.it.html

### 19. Agriturismo della Costa
- **id:** `5753ff54-a27a-4e33-b6bc-70fe33505383`
- **source:** onboarding
- **slug:** `agriturismo-della-costa-borgoratto-mormorolo`
- **città:** Borgoratto Mormorolo
- **indirizzo:** Frazione Costa Cavalieri, 10, 27040 Costa Cavalieri PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-della-costa-borgoratto-mormorolo
- **sito:** http://agriturismodellacosta.it/
- **Google Maps:** https://maps.google.com/?cid=14847810136536582539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-della-costa-borgoratto-mormorolo.it.html

### 20. Bed & Breakfast Oasi di Pace
- **id:** `208a5a68-2f72-466c-ad84-a45b0d664814`
- **source:** onboarding
- **slug:** `bed-breakfast-oasi-di-pace-borgoratto-mormorolo`
- **città:** Borgoratto Mormorolo
- **indirizzo:** Frazione Pianazzo, 5, 27040 Borgoratto Mormorolo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-oasi-di-pace-borgoratto-mormorolo
- **sito:** http://airbnb.com/h/oasidipacepianazzo
- **Google Maps:** https://maps.google.com/?cid=2948835991650162653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-oasi-di-pace-borgoratto-mormorolo.it.html

### 21. B&B Villa Berti
- **id:** `b08a8d67-820c-4d8e-813e-1ed700c5b409`
- **source:** onboarding
- **slug:** `b-b-villa-berti-borgoricco`
- **città:** Borgoricco
- **indirizzo:** Via Berti, 38, 35010 Sant'Ambrogio PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-berti-borgoricco
- **sito:** http://www.villabertiguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=2174629147371980810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-berti-borgoricco.it.html

### 22. Casa Bernardo Bed & Breakfast
- **id:** `fb4372ac-0fc3-48a5-96fa-608e44f234ec`
- **source:** onboarding
- **slug:** `casa-bernardo-bed-breakfast-borgoricco`
- **città:** Borgoricco
- **indirizzo:** Via Roma, 126, 35010 Villanova di Camposampiero PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-bernardo-bed-breakfast-borgoricco
- **sito:** http://www.robertobernardo.it/
- **Google Maps:** https://maps.google.com/?cid=16007829767558134499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-bernardo-bed-breakfast-borgoricco.it.html

### 23. Hotel Antille
- **id:** `66f485e5-823c-4ea9-a90b-52ae3b2c6b0c`
- **source:** onboarding
- **slug:** `hotel-antille-borgoricco`
- **città:** Borgoricco
- **indirizzo:** Via Monte Rosa, 2, 30030 Cazzago VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antille-borgoricco
- **sito:** https://www.hotelantille.com/
- **Google Maps:** https://maps.google.com/?cid=7557459561497246708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antille-borgoricco.it.html

### 24. Hotel Tabina - Santa Maria di Sala
- **id:** `dfe507fc-519f-4970-bda1-5c9cbcfc331c`
- **source:** onboarding
- **slug:** `hotel-tabina-santa-maria-di-sala-borgoricco`
- **città:** Borgoricco
- **indirizzo:** Via Noalese, 143, 30036 Tabina VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tabina-santa-maria-di-sala-borgoricco
- **sito:** https://www.locandatabina.it/
- **Google Maps:** https://maps.google.com/?cid=14695542490496502790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tabina-santa-maria-di-sala-borgoricco.it.html

### 25. HOTEL VILLA MARY
- **id:** `831621a8-5263-4919-a7b0-8d7610b6336c`
- **source:** onboarding
- **slug:** `hotel-villa-mary-borgoricco`
- **città:** Borgoricco
- **indirizzo:** Via Luxore, 1E, 30036 Santa Maria di Sala VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-mary-borgoricco
- **sito:** https://www.facebook.com/profile.php?id=61573424433569&locale=it_IT
- **Google Maps:** https://maps.google.com/?cid=13058713848973616478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-mary-borgoricco.it.html

### 26. La Rotonda Relais
- **id:** `54403c48-e7da-439c-9390-d8fda03de31c`
- **source:** onboarding
- **slug:** `la-rotonda-relais-borgoricco`
- **città:** Borgoricco
- **indirizzo:** Via Roma, 37, 31050 Badoere TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rotonda-relais-borgoricco
- **sito:** https://www.larotondarelais.com/
- **Google Maps:** https://maps.google.com/?cid=2754179846900273574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rotonda-relais-borgoricco.it.html

### 27. Locanda & Ristorante Al Gallo Nero
- **id:** `d386a6ec-9fee-4006-9410-154fb1897bc9`
- **source:** onboarding
- **slug:** `locanda-ristorante-al-gallo-nero-borgoricco`
- **città:** Borgoricco
- **indirizzo:** Via Desman, 162, 35010 Borgoricco PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-ristorante-al-gallo-nero-borgoricco
- **sito:** http://www.algallonero.it/
- **Google Maps:** https://maps.google.com/?cid=3359727368977264540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-ristorante-al-gallo-nero-borgoricco.it.html

### 28. LOCANDA PATOEA ALLOGGI
- **id:** `98c1cea8-f77d-4996-8d25-7a069722f892`
- **source:** onboarding
- **slug:** `locanda-patoea-alloggi-borgoricco`
- **città:** Borgoricco
- **indirizzo:** Via Desman, 300/A, 35010 Borgoricco PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-patoea-alloggi-borgoricco
- **sito:** https://locandapatoealastella.it/
- **Google Maps:** https://maps.google.com/?cid=18327853935517362087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-patoea-alloggi-borgoricco.it.html

### 29. Villa Paradiso Borgoricco
- **id:** `1e90b251-bbd6-409c-ae40-73b02a413e22`
- **source:** onboarding
- **slug:** `villa-paradiso-borgoricco-borgoricco`
- **città:** Borgoricco
- **indirizzo:** V. Menini, 31, 35010 San Michele delle Badesse PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-paradiso-borgoricco-borgoricco
- **sito:** https://resvit.cyou/paradiso-borgoricco-z044po
- **Google Maps:** https://maps.google.com/?cid=6597549776433940857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-paradiso-borgoricco-borgoricco.it.html

### 30. Affittacamere Da Angela
- **id:** `f827c4d1-3ca6-4bd5-a34a-5912bed43fc8`
- **source:** onboarding
- **slug:** `affittacamere-da-angela-borgorose`
- **città:** Borgorose
- **indirizzo:** Via Piedimonte, 3, 02021 Borgorose RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-da-angela-borgorose
- **sito:** https://www.booking.com/hotel/it/affittacamere-da-angela-provincia-di-rieti.it.html?aid=2434670
- **Google Maps:** https://maps.google.com/?cid=11311473367644753896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-da-angela-borgorose.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 503 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Suites Isola Memmia
- **id:** `441ea921-6e8d-4601-bcf7-604e4bfe633c`
- **source:** onboarding
- **slug:** `suites-isola-memmia-padova`
- **città:** Padova
- **indirizzo:** Prato della Valle, 106, 35123 Padova PD, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suites-isola-memmia-padova
- **sito:** http://www.isolamemmia.com/
- **Google Maps:** https://maps.google.com/?cid=5393241379954189694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suites-isola-memmia-padova.it.html

### 2. Sure Hotel by Best Western Milano Hotel Padova
- **id:** `5e730099-0a3c-4f60-a877-bdceb9f40b3d`
- **source:** onboarding
- **slug:** `sure-hotel-by-best-western-milano-hotel-padova-padova`
- **città:** Padova
- **indirizzo:** Via Pilade Bronzetti, 62, 35138 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sure-hotel-by-best-western-milano-hotel-padova-padova
- **sito:** http://www.milanohotelpadova.it/
- **Google Maps:** https://maps.google.com/?cid=15730573368011595262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sure-hotel-by-best-western-milano-hotel-padova-padova.it.html

### 3. This Is Home B&B
- **id:** `fe2110f8-617a-4fa1-98ce-38173df397a5`
- **source:** onboarding
- **slug:** `this-is-home-b-b-padova`
- **città:** Padova
- **indirizzo:** Via Cesare Crescente, 44, 35125 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/this-is-home-b-b-padova
- **sito:** http://www.thisishome.it/
- **Google Maps:** https://maps.google.com/?cid=1045858172849686931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/this-is-home-b-b-padova.it.html

### 4. Welc-ōM Royal Garden Luxury Rooms
- **id:** `f2dfeb91-5f99-42ab-8063-ccb093a35883`
- **source:** onboarding
- **slug:** `welc-om-royal-garden-luxury-rooms-padova`
- **città:** Padova
- **indirizzo:** Via dei Ronchi, 18, 35127 Padova PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/welc-om-royal-garden-luxury-rooms-padova
- **sito:** https://welc-om.it/royal-garden/
- **Google Maps:** https://maps.google.com/?cid=9730075575049842891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/welc-om-royal-garden-luxury-rooms-padova.it.html

### 5. Agriturismo Dipinto dal Sole
- **id:** `4ee78cc6-133d-4035-83a9-f9720ed8b560`
- **source:** onboarding
- **slug:** `agriturismo-dipinto-dal-sole-padula`
- **città:** Padula
- **indirizzo:** Via Vicinale Peppina, n.2, 84034 Padula SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dipinto-dal-sole-padula
- **sito:** https://www.dipintodalsole.it/
- **Google Maps:** https://maps.google.com/?cid=16141084014578289561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dipinto-dal-sole-padula.it.html

### 6. Agriturismo Il Castagneto - Padula
- **id:** `ba6631da-3dc5-4b22-8e67-25543ccb131d`
- **source:** onboarding
- **slug:** `agriturismo-il-castagneto-padula-padula`
- **città:** Padula
- **indirizzo:** Via Pantagnone, 84034 Padula SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-castagneto-padula-padula
- **sito:** http://www.agricastagneto.it/
- **Google Maps:** https://maps.google.com/?cid=8229526978472009438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-castagneto-padula-padula.it.html

### 7. Cà del Conte
- **id:** `80f4817b-d450-4332-bcd4-54daff616378`
- **source:** onboarding
- **slug:** `ca-del-conte-padula`
- **città:** Padula
- **indirizzo:** Via Noce del Conte, 84034 Padula SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-del-conte-padula
- **sito:** http://www.cadelconte.it/
- **Google Maps:** https://maps.google.com/?cid=7207074910025470556&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-del-conte-padula.it.html

### 8. Da zia Giò
- **id:** `0ecceb2a-3b79-4b1c-8197-d067a8d78b8c`
- **source:** onboarding
- **slug:** `da-zia-gio-padula`
- **città:** Padula
- **indirizzo:** Via Fusara, 84034 Padula SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-zia-gio-padula
- **sito:** https://da-zia-gi.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=17526628396185138709&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-zia-gio-padula.it.html

### 9. Dal Tramonto all'Alba
- **id:** `0771806d-05b5-4a51-adc7-d90f1370a07b`
- **source:** onboarding
- **slug:** `dal-tramonto-all-alba-padula`
- **città:** Padula
- **indirizzo:** Via Nazionale, 565, 84034 Padula SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dal-tramonto-all-alba-padula
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4203559469182779880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dal-tramonto-all-alba-padula.it.html

### 10. Fattoria Alvaneta
- **id:** `07d215d2-82ee-45ab-a0fa-dc57fe7fbcd8`
- **source:** onboarding
- **slug:** `fattoria-alvaneta-arzano`
- **città:** Padula
- **indirizzo:** Via Pantagnone, Contrada Alvaneta snc, 84034 Padula SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-alvaneta-arzano
- **sito:** http://www.fattoriaalvaneta.it/
- **Google Maps:** https://maps.google.com/?cid=17844465280123228117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-alvaneta-arzano.it.html

### 11. Grand Hotel Certosa
- **id:** `76776cba-d226-4a88-bd62-96ef0c4f1e40`
- **source:** onboarding
- **slug:** `grand-hotel-certosa-padula`
- **città:** Padula
- **indirizzo:** Viale Certosa, 41, 84034 Padula SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-certosa-padula
- **sito:** http://www.certosa.it/
- **Google Maps:** https://maps.google.com/?cid=6497859103553177037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-certosa-padula.it.html

### 12. Il Tiglio Bed & Breakfast rural house
- **id:** `9092bf11-5bf5-4ffe-9602-e9072c08a1a6`
- **source:** onboarding
- **slug:** `il-tiglio-bed-breakfast-rural-house-padula`
- **città:** Padula
- **indirizzo:** Contrada S. Maria la Mattina, 27, 84034 Padula SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tiglio-bed-breakfast-rural-house-padula
- **sito:** https://il-tiglio-bed-breakfast-rural-house.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=16093148478929550003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tiglio-bed-breakfast-rural-house-padula.it.html

### 13. Agriturismo B&B L'Ciabot
- **id:** `e6a3bb72-8e0a-4774-8f2d-6781184be852`
- **source:** onboarding
- **slug:** `agriturismo-b-b-l-ciabot-paesana`
- **città:** Paesana
- **indirizzo:** Borgata Colletta, 40, 12034 Paesana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-b-b-l-ciabot-paesana
- **sito:** http://www.lciabot.it/
- **Google Maps:** https://maps.google.com/?cid=10207361830345939959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-b-b-l-ciabot-paesana.it.html

### 14. Albergo Ristorante Sud America
- **id:** `369a7795-23ef-44b2-acde-3dca461aa145`
- **source:** onboarding
- **slug:** `albergo-ristorante-sud-america-bibiana`
- **città:** Paesana
- **indirizzo:** Piazza Statuto, 14, 12034 Paesana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-sud-america-bibiana
- **sito:** http://www.albergosudamerica.com/
- **Google Maps:** https://maps.google.com/?cid=1094502883982571340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-sud-america-bibiana.it.html

### 15. B&B Blue Dragonfly
- **id:** `8490c761-0037-43f8-829f-f59de8f20745`
- **source:** onboarding
- **slug:** `b-b-blue-dragonfly-paesana`
- **città:** Paesana
- **indirizzo:** Frazione Ghisola, 44, 12034 Paesana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-blue-dragonfly-paesana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16308863143951332361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-blue-dragonfly-paesana.it.html

### 16. Hotel Bar Da Natale
- **id:** `5f9a08c5-f851-4dfa-8cbc-1aab030b6eb3`
- **source:** onboarding
- **slug:** `hotel-bar-da-natale-bobbio-pellice`
- **città:** Paesana
- **indirizzo:** Via Roma, 13, 12034 Paesana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bar-da-natale-bobbio-pellice
- **sito:** http://www.hotelbardanatale.com/
- **Google Maps:** https://maps.google.com/?cid=8360567010807791010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bar-da-natale-bobbio-pellice.it.html

### 17. Hotel la Colletta
- **id:** `94716dbb-0a78-4b73-9048-9d7e066f8bed`
- **source:** onboarding
- **slug:** `hotel-la-colletta-bibiana`
- **città:** Paesana
- **indirizzo:** Borgata Colletta, 29, 12034 Paesana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-colletta-bibiana
- **sito:** http://www.lacolletta.com/
- **Google Maps:** https://maps.google.com/?cid=13085162841338237326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-colletta-bibiana.it.html

### 18. Casa Anselmo Guest House (cinIT065088C2WJGMK8T6)
- **id:** `556a828d-1fba-4755-ae14-86dfeea9f641`
- **source:** onboarding
- **slug:** `casa-anselmo-guest-house-cinit065088c2wjgmk8t6-pagani`
- **città:** Pagani
- **indirizzo:** Via Ferrante, 13, 84016 Pagani SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-anselmo-guest-house-cinit065088c2wjgmk8t6-pagani
- **sito:** https://www.facebook.com/profile.php?id=61557001628450
- **Google Maps:** https://maps.google.com/?cid=6091532121869433483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-anselmo-guest-house-cinit065088c2wjgmk8t6-pagani.it.html

### 19. Domus Monasteire - B&B Guesthouse
- **id:** `bff203ac-abd1-4a64-9731-419424bdf27f`
- **source:** onboarding
- **slug:** `domus-monasteire-b-b-guesthouse-pagani`
- **città:** Pagani
- **indirizzo:** V.Arcivescovo Carmine Cesarano, 14, 84016 Pagani SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-monasteire-b-b-guesthouse-pagani
- **sito:** https://www.domusbnb.com/
- **Google Maps:** https://maps.google.com/?cid=10799059770901547948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-monasteire-b-b-guesthouse-pagani.it.html

### 20. Il Mastro del Lago
- **id:** `dab56992-b742-411b-a835-096ccffb22d4`
- **source:** onboarding
- **slug:** `il-mastro-del-lago-paganico-sabino`
- **città:** Paganico Sabino
- **indirizzo:** Via Turanense, 2, 02020 Paganico Sabino RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-mastro-del-lago-paganico-sabino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2673592528768974073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-mastro-del-lago-paganico-sabino.it.html

### 21. La casa sul Fiordo
- **id:** `ec4dce16-e79c-4671-94a7-cba8a3340632`
- **source:** onboarding
- **slug:** `la-casa-sul-fiordo-paganico-sabino`
- **città:** Paganico Sabino
- **indirizzo:** Via Costa Aspo 20-22, Via Costa, 02020 Paganico Sabino RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-sul-fiordo-paganico-sabino
- **sito:** http://www.lacasasulfiordo.it/
- **Google Maps:** https://maps.google.com/?cid=5277612157363870566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-sul-fiordo-paganico-sabino.it.html

### 22. B&B Villa Grazia
- **id:** `26595614-b55c-4f13-a0bd-3234135bd2f3`
- **source:** onboarding
- **slug:** `b-b-villa-grazia-pagliara`
- **città:** Pagliara
- **indirizzo:** via Girgenti 3, Rocchenere 98020 Pagliara, 98020 Rocchenere ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-grazia-pagliara
- **sito:** https://bb-villa-grazia.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=11372332344447269388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-grazia-pagliara.it.html

### 23. Agriturismo Casa Mia
- **id:** `9efd8d22-cab3-4f35-bfd5-47a5e2e23308`
- **source:** onboarding
- **slug:** `agriturismo-casa-mia-paglieta`
- **città:** Paglieta
- **indirizzo:** Contrada Prangiarella, 9, 66020 Paglieta CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-mia-paglieta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4308738577841148888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-mia-paglieta.it.html

### 24. B&B La casa di Mamie e Papi
- **id:** `6a7bc053-7478-4c11-85f1-467c48f86334`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-mamie-e-papi-paglieta`
- **città:** Paglieta
- **indirizzo:** Via Dentro le Mura, 7, 66020 Paglieta CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-mamie-e-papi-paglieta
- **sito:** https://www.instagram.com/lacasadi_mamie_e_papi?igsh=ZDhocTNwODk5YzAy
- **Google Maps:** https://maps.google.com/?cid=8445963733138951027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-mamie-e-papi-paglieta.it.html

### 25. Casa Albergo Oasi Piana Romana
- **id:** `12cd194e-4bfd-42cf-8729-e7b0f018e99d`
- **source:** onboarding
- **slug:** `casa-albergo-oasi-piana-romana-pago-veiano`
- **città:** Pago Veiano
- **indirizzo:** Contrada Piana Romana, 324, 82020 Pago Veiano BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-albergo-oasi-piana-romana-pago-veiano
- **sito:** https://www.oasipianaromana.it/
- **Google Maps:** https://maps.google.com/?cid=7447367263905556603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-albergo-oasi-piana-romana-pago-veiano.it.html

### 26. Locanda Scotti
- **id:** `c1bd1f2f-4d68-468d-8ff5-99ea6871b40b`
- **source:** onboarding
- **slug:** `locanda-scotti-paladina`
- **città:** Paladina
- **indirizzo:** Via Bergamo, 12, 24030 Paladina BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-scotti-paladina
- **sito:** https://www.locandascotti.it/
- **Google Maps:** https://maps.google.com/?cid=15800827487787022156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-scotti-paladina.it.html

### 27. Hotel Ristorante Pizzeria Parco
- **id:** `062e9ee1-5ca6-47c9-b285-712a146e7f4b`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-parco-carpineti`
- **città:** Palagano
- **indirizzo:** Via Aravecchia, 27, 41046 Palagano MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-parco-carpineti
- **sito:** http://www.hotelristoranteparco.it/
- **Google Maps:** https://maps.google.com/?cid=12426397635521787947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-parco-carpineti.it.html

### 28. B&B Carpignano
- **id:** `83a20da4-b283-44a8-a3f8-4863e5867955`
- **source:** onboarding
- **slug:** `b-b-carpignano-carpignano-sesia`
- **città:** Palagianello
- **indirizzo:** Via Cristoforo Colombo, 18, 74018 Palagianello TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-carpignano-carpignano-sesia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4027037477698763339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-carpignano-carpignano-sesia.it.html

### 29. Albergo Montechiari Albergo Montechiari Sas Di Sutter Verena Rosa & C.
- **id:** `6b95b58b-038a-4c36-ae72-b8e4cefc1404`
- **source:** onboarding
- **slug:** `albergo-montechiari-albergo-montechiari-sas-di-s-palaia`
- **città:** Palaia
- **indirizzo:** Via Fonte Vecchia, 21, 56036 Palaia PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-montechiari-albergo-montechiari-sas-di-s-palaia
- **sito:** http://www.albergo-montechiari.com/
- **Google Maps:** https://maps.google.com/?cid=64483510050893238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-montechiari-albergo-montechiari-sas-di-s-palaia.it.html

### 30. Farm Resort Tuscany Time
- **id:** `69c71893-bf4a-407b-af5a-aa703840f77c`
- **source:** onboarding
- **slug:** `farm-resort-tuscany-time-palaia`
- **città:** Palaia
- **indirizzo:** Via della Rimessa, 63, 56036 Palaia PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/farm-resort-tuscany-time-palaia
- **sito:** http://www.tuscanytime.it/
- **Google Maps:** https://maps.google.com/?cid=6648315270488822761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/farm-resort-tuscany-time-palaia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 105 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Civita
- **id:** `165f2467-a165-476a-99a3-b98fa5a0cfc1`
- **source:** onboarding
- **slug:** `hotel-civita-atripalda`
- **città:** Atripalda
- **indirizzo:** V. Manfredi, 124, 83042 Atripalda AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-civita-atripalda
- **sito:** http://www.hotelcivita.it/
- **Google Maps:** https://maps.google.com/?cid=14983404904365172394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-civita-atripalda.it.html

### 2. Hotel Ristorante Malaga
- **id:** `8e833b76-f196-4773-91c2-4c227e7e5095`
- **source:** onboarding
- **slug:** `hotel-ristorante-malaga-atripalda`
- **città:** Atripalda
- **indirizzo:** Via Appia, 95, 83042 Atripalda AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-malaga-atripalda
- **sito:** https://www.hotel-malaga.it/
- **Google Maps:** https://maps.google.com/?cid=15115119977842585130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-malaga-atripalda.it.html

### 3. Casavacanze Sant'Eugenia
- **id:** `929b9960-bf4c-4a3a-8f63-4636201d8748`
- **source:** onboarding
- **slug:** `casavacanze-sant-eugenia-attigliano`
- **città:** Attigliano
- **indirizzo:** 05012 Attigliano TR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casavacanze-sant-eugenia-attigliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2897984747129981875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casavacanze-sant-eugenia-attigliano.it.html

### 4. Hotel Aquila ORTE
- **id:** `e6ffbde8-5829-4b69-b664-9f0f24a0b9af`
- **source:** onboarding
- **slug:** `hotel-aquila-orte-attigliano`
- **città:** Attigliano
- **indirizzo:** Via Lazio, 4, 01028 Caldare VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aquila-orte-attigliano
- **sito:** http://www.aquilahotel.it/
- **Google Maps:** https://maps.google.com/?cid=16645464716784131647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aquila-orte-attigliano.it.html

### 5. Hotel il Roscio
- **id:** `83ebc1ee-ef34-4dfe-a852-8fb52c378a1e`
- **source:** onboarding
- **slug:** `hotel-il-roscio-attigliano`
- **città:** Attigliano
- **indirizzo:** Località Pantaniccio, 12, 05012 Attigliano TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-roscio-attigliano
- **sito:** http://www.hotelilroscio.it/
- **Google Maps:** https://maps.google.com/?cid=7900122240060186691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-roscio-attigliano.it.html

### 6. Hotel Lazio Ristorante
- **id:** `dc3a20b5-1de6-4142-8103-1bd0cd6c65aa`
- **source:** onboarding
- **slug:** `hotel-lazio-ristorante-attigliano`
- **città:** Attigliano
- **indirizzo:** Via Lazio, 1, 01028 Caldare VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lazio-ristorante-attigliano
- **sito:** http://www.hotelristorantelazio.it/
- **Google Maps:** https://maps.google.com/?cid=5002186006653425515&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lazio-ristorante-attigliano.it.html

### 7. Hotel Ristorante da Rosanna
- **id:** `33c88508-35c1-4a18-8c9e-2f4dd8ad3ef1`
- **source:** onboarding
- **slug:** `hotel-ristorante-da-rosanna-attigliano`
- **città:** Attigliano
- **indirizzo:** Via C. A. dalla Chiesa, 3, 05012 Attigliano TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-da-rosanna-attigliano
- **sito:** http://www.hotelrosanna.com/
- **Google Maps:** https://maps.google.com/?cid=782915798429204831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-da-rosanna-attigliano.it.html

### 8. Hotel Umbria
- **id:** `eac70082-1a84-4107-8ce8-40785cca04bc`
- **source:** onboarding
- **slug:** `hotel-umbria-attigliano`
- **città:** Attigliano
- **indirizzo:** Località Pantaniccio, 14, 05012 Attigliano TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-umbria-attigliano
- **sito:** http://www.hotelumbria.it/
- **Google Maps:** https://maps.google.com/?cid=15974906815733108657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-umbria-attigliano.it.html

### 9. Olivo Country Club
- **id:** `99549678-6cf1-4939-9265-b21e6adbd335`
- **source:** onboarding
- **slug:** `olivo-country-club-attigliano`
- **città:** Attigliano
- **indirizzo:** Via di Pantanetta, snc, 01030 Bassano in Teverina VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/olivo-country-club-attigliano
- **sito:** http://www.olivocountryclub.it/
- **Google Maps:** https://maps.google.com/?cid=8670895443348514120&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/olivo-country-club-attigliano.it.html

### 10. Un Posto Carino
- **id:** `e12d16f9-3371-4c8d-bd51-432fcfa1b086`
- **source:** onboarding
- **slug:** `un-posto-carino-attigliano`
- **città:** Attigliano
- **indirizzo:** V. Monte Cavallo, snc, 01020 Mugnano In Teverina VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/un-posto-carino-attigliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2089656133926072555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/un-posto-carino-attigliano.it.html

### 11. Agriturismo Ai Faris
- **id:** `fbba9a15-2fdc-4549-962d-5f1ffce0e5eb`
- **source:** onboarding
- **slug:** `agriturismo-ai-faris-attimis`
- **città:** Attimis
- **indirizzo:** Borgo Faris, 32/6, 33040 Attimis UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ai-faris-attimis
- **sito:** http://www.agriturismoaifaris.com/
- **Google Maps:** https://maps.google.com/?cid=5272520739872523848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ai-faris-attimis.it.html

### 12. Agriturismo B&B da Laura - Paravano
- **id:** `e35df0b3-7a63-4aaa-a0fc-61f1b9bfb8ab`
- **source:** onboarding
- **slug:** `agriturismo-b-b-da-laura-paravano-attimis`
- **città:** Attimis
- **indirizzo:** Via del Torre, 8, 33040 Primulacco UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-b-b-da-laura-paravano-attimis
- **sito:** https://agriturismo-da-laura-paravano.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=12254171230302414017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-b-b-da-laura-paravano-attimis.it.html

### 13. Agriturismo Clochiatti
- **id:** `a94717b4-9b60-416b-bca7-560fb9ec62a2`
- **source:** onboarding
- **slug:** `agriturismo-clochiatti-attimis`
- **città:** Attimis
- **indirizzo:** Via I. Nievo, 13, 33040 Ravosa-magredis UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-clochiatti-attimis
- **sito:** http://www.agriturismoclochiatti.it/
- **Google Maps:** https://maps.google.com/?cid=1403430527978016417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-clochiatti-attimis.it.html

### 14. Tenuta Valdomini S. Agricola R.L.
- **id:** `6f484d3c-857c-479f-80d9-df7dd3543190`
- **source:** onboarding
- **slug:** `tenuta-valdomini-s-agricola-r-l-attimis`
- **città:** Attimis
- **indirizzo:** Borgo Piccoli, 33040 Piccoli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-valdomini-s-agricola-r-l-attimis
- **sito:** http://www.valdomini.com/
- **Google Maps:** https://maps.google.com/?cid=17683653156373360250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-valdomini-s-agricola-r-l-attimis.it.html

### 15. B&B APARTMENT FIORISOL
- **id:** `8196648d-fb00-460e-a3fe-6418e68b60ce`
- **source:** onboarding
- **slug:** `b-b-apartment-fiorisol-augusta`
- **città:** Augusta
- **indirizzo:** Via Megara, 44, 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-apartment-fiorisol-augusta
- **sito:** https://www.booking.com/hotel/it/b-amp-b-fiorisol.it.html?label=gen173nr-1FCAsocUIQYi1hbXAtYi1maW9yaXNvbEgzWARocYgBAZgBFLgBGMgBD9gBAegBAfgBA4gCAagCBLgC29mIqgbAAgHSAiRmOTk4YTIxYy01ZGQ0LTQ5MTktYWZkNS0yZWQ1M2E5NTAxMWHYAgXgAgE&sid=ddf97bc71585b6687f71d4a1080385fd&dist=0&keep_landing=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=7865405371090228054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-apartment-fiorisol-augusta.it.html

### 16. B&B Augusta
- **id:** `98fcbf85-38ec-455a-82db-1d5461904911`
- **source:** onboarding
- **slug:** `b-b-augusta-augusta`
- **città:** Augusta
- **indirizzo:** Via Papa Giovanni XXIII, 26, 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-augusta-augusta
- **sito:** https://www.bb-augusta.it/
- **Google Maps:** https://maps.google.com/?cid=3281799826246834064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-augusta-augusta.it.html

### 17. B&B Garden Holiday
- **id:** `ee225ea0-be97-4abc-8cca-0cd13c593119`
- **source:** onboarding
- **slug:** `b-b-garden-holiday-augusta`
- **città:** Augusta
- **indirizzo:** Viale Edoardo Garrone, 14, 96010 Città Giardino SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-garden-holiday-augusta
- **sito:** http://www.gardenholiday-bb.it/
- **Google Maps:** https://maps.google.com/?cid=17335399014412654095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-garden-holiday-augusta.it.html

### 18. B&B Giosa
- **id:** `8a7d3484-5311-4841-9463-8be2951b6dc1`
- **source:** onboarding
- **slug:** `b-b-giosa-augusta`
- **città:** Augusta
- **indirizzo:** via dante alighieri, n19, 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giosa-augusta
- **sito:** https://www.bella-sicilia.it/bb-giosa/
- **Google Maps:** https://maps.google.com/?cid=17843065161272524626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giosa-augusta.it.html

### 19. B&B Mare di Augusta - La finestra sul porto
- **id:** `dabb743e-5338-46ba-ae3f-1a2c75035114`
- **source:** onboarding
- **slug:** `b-b-mare-di-augusta-la-finestra-sul-porto-augusta`
- **città:** Augusta
- **indirizzo:** Via Adua, 2, 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mare-di-augusta-la-finestra-sul-porto-augusta
- **sito:** http://bnb-marediaugusta.com.es/
- **Google Maps:** https://maps.google.com/?cid=13783858014749526762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mare-di-augusta-la-finestra-sul-porto-augusta.it.html

### 20. B&B Vecchia Darsena
- **id:** `4e7d4c37-ebbe-40b4-bdb6-e62521243b55`
- **source:** onboarding
- **slug:** `b-b-vecchia-darsena-augusta`
- **città:** Augusta
- **indirizzo:** Via Darsena, 4, 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vecchia-darsena-augusta
- **sito:** http://www.bnbvecchiadarsena.it/
- **Google Maps:** https://maps.google.com/?cid=17614719127086423736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vecchia-darsena-augusta.it.html

### 21. B&Brucoli
- **id:** `726523b1-fd88-41d3-abb7-e2c246be3bca`
- **source:** onboarding
- **slug:** `b-brucoli-augusta`
- **città:** Augusta
- **indirizzo:** 96011 Bongiovanni II SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-brucoli-augusta
- **sito:** http://www.bebrucoli.com/
- **Google Maps:** https://maps.google.com/?cid=17395740377775492348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-brucoli-augusta.it.html

### 22. Capo Campolato Hotel & Banqueting
- **id:** `eccea812-eb8f-40d6-be44-b33adcfc033b`
- **source:** onboarding
- **slug:** `capo-campolato-hotel-banqueting-augusta`
- **città:** Augusta
- **indirizzo:** Contrada Campolato, 96011 Brucoli SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capo-campolato-hotel-banqueting-augusta
- **sito:** http://www.capocampolato.com/
- **Google Maps:** https://maps.google.com/?cid=14022160026133699088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capo-campolato-hotel-banqueting-augusta.it.html

### 23. Casepicarmo Guest House & Epicure Spa
- **id:** `26504fc2-f684-475f-a840-c2d3f12eb8ac`
- **source:** onboarding
- **slug:** `casepicarmo-guest-house-epicure-spa-augusta`
- **città:** Augusta
- **indirizzo:** Via Epicarmo, 133, 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casepicarmo-guest-house-epicure-spa-augusta
- **sito:** http://www.casepicarmo.it/
- **Google Maps:** https://maps.google.com/?cid=152656901105643965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casepicarmo-guest-house-epicure-spa-augusta.it.html

### 24. GUEST HOUSE GOLFO XIFONIO
- **id:** `546399a5-a58c-4673-809c-6d29e077edb1`
- **source:** onboarding
- **slug:** `guest-house-golfo-xifonio-augusta`
- **città:** Augusta
- **indirizzo:** Via Xifonia, 83, 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-golfo-xifonio-augusta
- **sito:** http://golfoxifonio.it/
- **Google Maps:** https://maps.google.com/?cid=8980794256495554482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-golfo-xifonio-augusta.it.html

### 25. Guest House San Domenico
- **id:** `ef7edc0b-f911-43b6-8a6c-8c01b153dbc8`
- **source:** onboarding
- **slug:** `guest-house-san-domenico-augusta`
- **città:** Augusta
- **indirizzo:** Vicolo S. Domenico, 6, 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-san-domenico-augusta
- **sito:** https://www.hotelscheck-in.com/guest-house-san-domenico-italy/it/
- **Google Maps:** https://maps.google.com/?cid=3396558587082696464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-san-domenico-augusta.it.html

### 26. Hotel La Cavalera
- **id:** `ad15f172-36e1-43db-9b3e-02e93c8ef114`
- **source:** onboarding
- **slug:** `hotel-la-cavalera-augusta`
- **città:** Augusta
- **indirizzo:** Via delle Palme, 26, 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-cavalera-augusta
- **sito:** https://lacalavera.top/
- **Google Maps:** https://maps.google.com/?cid=4119208271647391684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-cavalera-augusta.it.html

### 27. Hotel Villa Marina
- **id:** `f5a1510c-2715-4d57-a3b9-0a606cb08252`
- **source:** onboarding
- **slug:** `hotel-villa-marina-augusta`
- **città:** Augusta
- **indirizzo:** Via Spinelli, 60, 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-marina-augusta
- **sito:** https://www.facebook.com/Hotel-Villa-Marina-332632803429416/timeline
- **Google Maps:** https://maps.google.com/?cid=6450010613527169551&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-marina-augusta.it.html

### 28. Il Triangolo Hotel
- **id:** `ef4dd238-1aa4-4f13-b656-86d3b51fcd26`
- **source:** onboarding
- **slug:** `il-triangolo-hotel-augusta`
- **città:** Augusta
- **indirizzo:** Via Lungomare, 7, 96011 Agnone Bagni SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-triangolo-hotel-augusta
- **sito:** http://www.iltriangoloristorante.it/
- **Google Maps:** https://maps.google.com/?cid=17525673898921244937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-triangolo-hotel-augusta.it.html

### 29. Krinò Cafè Hotel
- **id:** `7e78975e-a346-4ea7-a021-02aed8dc3465`
- **source:** onboarding
- **slug:** `krino-cafe-hotel-augusta`
- **città:** Augusta
- **indirizzo:** Viale America, 7, 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/krino-cafe-hotel-augusta
- **sito:** https://www.krinohotelcafe.it/
- **Google Maps:** https://maps.google.com/?cid=6047591093268013983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/krino-cafe-hotel-augusta.it.html

### 30. Mangia's Brucoli, Sicily, Autograph Collection
- **id:** `de11098b-c002-4d1b-b44b-1cf904aeab6a`
- **source:** onboarding
- **slug:** `mangia-s-brucoli-sicily-autograph-collection-augusta`
- **città:** Augusta
- **indirizzo:** Contrada Gisira, 96010 Brucoli SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mangia-s-brucoli-sicily-autograph-collection-augusta
- **sito:** https://www.marriott.com/en-us/hotels/ctabk-mangias-brucoli-sicily-autograph-collection/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=3616302904381915361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mangia-s-brucoli-sicily-autograph-collection-augusta.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

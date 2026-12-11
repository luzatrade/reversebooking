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

## Batch 227 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Poggio Ugo
- **id:** `39f101a0-5b6b-4ac2-98a8-4f4ab67ec194`
- **source:** onboarding
- **slug:** `poggio-ugo-bucine`
- **città:** Bucine
- **indirizzo:** Via per Cennina, 12, 52021 Bucine AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/poggio-ugo-bucine
- **sito:** http://www.poggiougo.it/
- **Google Maps:** https://maps.google.com/?cid=13723206741279222137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/poggio-ugo-bucine.it.html

### 2. Relais La Martina
- **id:** `639c1058-5317-49d3-86c8-371903fe140e`
- **source:** onboarding
- **slug:** `relais-la-martina-bucine`
- **città:** Bucine
- **indirizzo:** Loc. Ripaltella, 52021 Pietraviva AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-la-martina-bucine
- **sito:** http://www.relaislamartina.it/
- **Google Maps:** https://maps.google.com/?cid=3769340915626646442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-la-martina-bucine.it.html

### 3. Salceta, a Tuscany Country House
- **id:** `a3f9d591-cafa-42a3-ad08-3903fde6bbc4`
- **source:** onboarding
- **slug:** `salceta-a-tuscany-country-house-bucine`
- **città:** Bucine
- **indirizzo:** Via Pian di Chena, 2, 52028 Campogialli AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salceta-a-tuscany-country-house-bucine
- **sito:** http://www.salcetatuscanyhouse.com/
- **Google Maps:** https://maps.google.com/?cid=1443083871295027500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salceta-a-tuscany-country-house-bucine.it.html

### 4. Vepri B4
- **id:** `5ff992b5-25ea-4247-a07c-54bf40512389`
- **source:** onboarding
- **slug:** `vepri-b4-bucine`
- **città:** Bucine
- **indirizzo:** Strada Comunale D'ambra B4 Bucine, 52021 Bucine AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vepri-b4-bucine
- **sito:** http://vepri-b4.alloggiotoscana.it/
- **Google Maps:** https://maps.google.com/?cid=13285332906446396568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vepri-b4-bucine.it.html

### 5. Villa Catola
- **id:** `1d52f490-b013-4f77-a04f-d8faa5ac317f`
- **source:** onboarding
- **slug:** `villa-catola-bucine`
- **città:** Bucine
- **indirizzo:** Via Del Teatro, 18, 52021 Bucine AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-catola-bucine
- **sito:** http://www.villacatola.it/
- **Google Maps:** https://maps.google.com/?cid=4274509554876697021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-catola-bucine.it.html

### 6. Villa di Capannole
- **id:** `86263b53-76ea-4e3e-b6a9-233928d1c9ca`
- **source:** onboarding
- **slug:** `villa-di-capannole-bucine`
- **città:** Bucine
- **indirizzo:** 23, Località, 52021 Bucine AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-di-capannole-bucine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10555234922925305683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-di-capannole-bucine.it.html

### 7. Villa Petrea
- **id:** `bd25e1b1-b9fd-47d2-a21f-7f6c909a1c54`
- **source:** onboarding
- **slug:** `villa-petrea-bucine`
- **città:** Bucine
- **indirizzo:** Via S. Donato, 3, 52021 Bucine AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-petrea-bucine
- **sito:** http://villapetrea.it/
- **Google Maps:** https://maps.google.com/?cid=8037311069848642790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-petrea-bucine.it.html

### 8. Agriturismo F.lli Muzzu
- **id:** `707a6731-2c6c-4e6a-b574-47de28bfc75d`
- **source:** onboarding
- **slug:** `agriturismo-f-lli-muzzu-buddus`
- **città:** Buddusò
- **indirizzo:** Via A. Moro, 6, 07020 Sa Serra SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-f-lli-muzzu-buddus
- **sito:** https://www.agriturismomuzzuolbia.com/
- **Google Maps:** https://maps.google.com/?cid=7904696328878042257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-f-lli-muzzu-buddus.it.html

### 9. AGRITURISMO MURGIA
- **id:** `925cad92-774a-4f87-9a17-0443109f8796`
- **source:** onboarding
- **slug:** `agriturismo-murgia-buddus`
- **città:** Buddusò
- **indirizzo:** 07020 Su Tirialzu OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-murgia-buddus
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=310210625332804595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-murgia-buddus.it.html

### 10. Agriturismo al Ranch
- **id:** `802c11e1-0d4b-4f62-9188-5abab4c46e53`
- **source:** onboarding
- **slug:** `agriturismo-al-ranch-budoia`
- **città:** Budoia
- **indirizzo:** Via Pedemontana Occidentale, 40, 33070 Budoia PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-ranch-budoia
- **sito:** http://www.agriturismoalranch.it/
- **Google Maps:** https://maps.google.com/?cid=12197572610274784501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-ranch-budoia.it.html

### 11. Bed & Breakfast Ligont
- **id:** `b6aee5e9-72e7-465e-894c-4614e4fac6c0`
- **source:** onboarding
- **slug:** `bed-breakfast-ligont-budoia`
- **città:** Budoia
- **indirizzo:** Via Rivetta, 22B, 33070 Budoia PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-ligont-budoia
- **sito:** http://www.facebook.com/BBligont
- **Google Maps:** https://maps.google.com/?cid=16043800687987488319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-ligont-budoia.it.html

### 12. Bed & Breakfast Venezia delle Nevi
- **id:** `e282a8bf-9c49-42bb-ba03-a58b4174400f`
- **source:** onboarding
- **slug:** `bed-breakfast-venezia-delle-nevi-budoia`
- **città:** Budoia
- **indirizzo:** via Solvela, 4, 33070 Budoia PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-venezia-delle-nevi-budoia
- **sito:** https://www.booking.com/hotel/it/venezia-delle-nevi.it.html
- **Google Maps:** https://maps.google.com/?cid=8107055627488535356&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-venezia-delle-nevi-budoia.it.html

### 13. Ca' del Bosco
- **id:** `ff67fb1c-cf3b-449b-9f02-2515482d5f98`
- **source:** onboarding
- **slug:** `ca-del-bosco-budoia`
- **città:** Budoia
- **indirizzo:** Via Bianco, 34, 33070 Budoia PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-del-bosco-budoia
- **sito:** https://cadelbosco.top/
- **Google Maps:** https://maps.google.com/?cid=14309476128006224504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-del-bosco-budoia.it.html

### 14. Ciasa De Gahja
- **id:** `6a29d488-08a6-491b-9347-2c09c9d884b1`
- **source:** onboarding
- **slug:** `ciasa-de-gahja-budoia`
- **città:** Budoia
- **indirizzo:** Via Anzolet, 13, 33070 Budoia PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ciasa-de-gahja-budoia
- **sito:** https://ciasadegahja.it/
- **Google Maps:** https://maps.google.com/?cid=4770895251971488282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ciasa-de-gahja-budoia.it.html

### 15. Relais Sauc & SPA - Agriturismo
- **id:** `61e5a51e-ca7b-4533-a3d9-330b5b72d3c8`
- **source:** onboarding
- **slug:** `relais-sauc-spa-agriturismo-budoia`
- **città:** Budoia
- **indirizzo:** Località Sauc, 2, 33070 Budoia PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-sauc-spa-agriturismo-budoia
- **sito:** https://www.relaissauc.com/
- **Google Maps:** https://maps.google.com/?cid=4955346068619656800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-sauc-spa-agriturismo-budoia.it.html

### 16. Albergo Terra Di Gallura
- **id:** `776eb485-4fdc-452a-9325-e7971b66ce6b`
- **source:** onboarding
- **slug:** `albergo-terra-di-gallura-budoni`
- **città:** Budoni
- **indirizzo:** Via Emilio Lussu, 1, 07051 Budoni OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-terra-di-gallura-budoni
- **sito:** https://www.hotelterradigallura.it/
- **Google Maps:** https://maps.google.com/?cid=8229525538638108711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-terra-di-gallura-budoni.it.html

### 17. Bravo Budoni - Area Li Cupulatti
- **id:** `50fc40c8-28c1-4301-a93e-89f9ce171eb5`
- **source:** onboarding
- **slug:** `bravo-budoni-area-li-cupulatti-budoni`
- **città:** Budoni
- **indirizzo:** Via A. Vespucci, 5, 07051 Agrustos OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bravo-budoni-area-li-cupulatti-budoni
- **sito:** http://www.budoniresort.it/
- **Google Maps:** https://maps.google.com/?cid=695523010234235173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bravo-budoni-area-li-cupulatti-budoni.it.html

### 18. BUDONI BEACH HOTEL
- **id:** `7cbba58e-51ce-4219-935c-aa1a35481bd5`
- **source:** onboarding
- **slug:** `budoni-beach-hotel-budoni`
- **città:** Budoni
- **indirizzo:** Via Porto Ainu, 07051 Budoni SU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/budoni-beach-hotel-budoni
- **sito:** https://www.budonibeachhotel.com/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=10398551319631270992&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/budoni-beach-hotel-budoni.it.html

### 19. Budoni Resort
- **id:** `c5272226-e9a1-475a-b5ff-467d529ffe56`
- **source:** onboarding
- **slug:** `budoni-resort-budoni`
- **città:** Budoni
- **indirizzo:** Via A. Vespucci, 5, 07051 Agrustos OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/budoni-resort-budoni
- **sito:** https://www.budoniresort.it/
- **Google Maps:** https://maps.google.com/?cid=872715279800084518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/budoni-resort-budoni.it.html

### 20. Club Hotel Eurovillage
- **id:** `f2f83008-e952-40d6-884f-fd2b81a2d8c3`
- **source:** onboarding
- **slug:** `club-hotel-eurovillage-budoni`
- **città:** Budoni
- **indirizzo:** Via A. Vespucci, 07051 Agrustos OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/club-hotel-eurovillage-budoni
- **sito:** http://www.studiovacanze.it/holiday/eurovillage/
- **Google Maps:** https://maps.google.com/?cid=15092208908187087357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/club-hotel-eurovillage-budoni.it.html

### 21. Hotel Cala Mirto
- **id:** `1ad03c98-200a-4ff0-afce-f3d926267b4e`
- **source:** onboarding
- **slug:** `hotel-cala-mirto-budoni`
- **città:** Budoni
- **indirizzo:** Località Porto Ainu, 07051 Budoni OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cala-mirto-budoni
- **sito:** http://www.hotelcalamirto.it/
- **Google Maps:** https://maps.google.com/?cid=10762975394166400799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cala-mirto-budoni.it.html

### 22. Hotel Castello Budoni
- **id:** `803d7a51-6ad5-4b60-8108-bc61ce327675`
- **source:** onboarding
- **slug:** `hotel-castello-budoni-budoni`
- **città:** Budoni
- **indirizzo:** PMQR+VC, 07051 Budoni OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-castello-budoni-budoni
- **sito:** http://www.castellobudoni.com/
- **Google Maps:** https://maps.google.com/?cid=15682012957012978961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-castello-budoni-budoni.it.html

### 23. Hotel Matta Village
- **id:** `fc1b1c1b-590b-41f1-944d-3e2350f41b89`
- **source:** onboarding
- **slug:** `hotel-matta-village-budoni`
- **città:** Budoni
- **indirizzo:** Matta e Peru 2, 07020 Matta E Peru OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-matta-village-budoni
- **sito:** http://www.hotelmattavillage.com/
- **Google Maps:** https://maps.google.com/?cid=6136730891852855634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-matta-village-budoni.it.html

### 24. Hotel Pedra Niedda
- **id:** `e2ed67ae-77ee-4656-b4f7-074200fcb12a`
- **source:** onboarding
- **slug:** `hotel-pedra-niedda-budoni`
- **città:** Budoni
- **indirizzo:** Via Porto Ainu, 1, 07051 Tanaunella OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pedra-niedda-budoni
- **sito:** http://www.hotelpedraniedda.com/
- **Google Maps:** https://maps.google.com/?cid=10119930666948885839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pedra-niedda-budoni.it.html

### 25. Hotel Pedra Ruja
- **id:** `09d00887-d565-4daf-88f4-bb6c76f01dd3`
- **source:** onboarding
- **slug:** `hotel-pedra-ruja-budoni`
- **città:** Budoni
- **indirizzo:** Via Roma, 07051 Budoni OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pedra-ruja-budoni
- **sito:** https://www.pedraruja.com/
- **Google Maps:** https://maps.google.com/?cid=3940678998814868039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pedra-ruja-budoni.it.html

### 26. Janna 'e Sole Resort
- **id:** `3f48c84d-b07d-4f8f-8012-738d8a2bd207`
- **source:** onboarding
- **slug:** `janna-e-sole-resort-budoni`
- **città:** Budoni
- **indirizzo:** Via B. Fieschi, 4, 07051 Budoni OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/janna-e-sole-resort-budoni
- **sito:** https://www.jannaesoleresort.it/
- **Google Maps:** https://maps.google.com/?cid=2156950300946449021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/janna-e-sole-resort-budoni.it.html

### 27. Residence L'Uddastru
- **id:** `59760a8a-27dc-40de-81ae-1af4cc489082`
- **source:** onboarding
- **slug:** `residence-l-uddastru-budoni`
- **città:** Budoni
- **indirizzo:** Via Porto San Paolo, 07051 Malamurì, Budoni OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-l-uddastru-budoni
- **sito:** https://www.residenceluddastru.it/
- **Google Maps:** https://maps.google.com/?cid=17872841363224523708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-l-uddastru-budoni.it.html

### 28. Resort Abbaia Ba
- **id:** `083136c6-8507-4745-b3c7-992edd481aad`
- **source:** onboarding
- **slug:** `resort-abbaia-ba-budoni`
- **città:** Budoni
- **indirizzo:** Via Emilio Lussu, Snc, 07051 Budoni OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-abbaia-ba-budoni
- **sito:** https://www.abbaiaba.it/
- **Google Maps:** https://maps.google.com/?cid=16499646035975524905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-abbaia-ba-budoni.it.html

### 29. Sa Prata Hotel & Resort
- **id:** `63928b46-33e5-4f20-832f-848f30eac8a8`
- **source:** onboarding
- **slug:** `sa-prata-hotel-resort-budoni`
- **città:** Budoni
- **indirizzo:** Via Eleonora d'Arborea, 07051 Tanaunella OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-prata-hotel-resort-budoni
- **sito:** http://www.hotelsaprata.it/
- **Google Maps:** https://maps.google.com/?cid=7784305854577323831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-prata-hotel-resort-budoni.it.html

### 30. Secret Village Budoni
- **id:** `64e9af89-f687-41ca-a7db-9e540018ad87`
- **source:** onboarding
- **slug:** `secret-village-budoni-budoni`
- **città:** Budoni
- **indirizzo:** 07051 Budoni OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/secret-village-budoni-budoni
- **sito:** https://www.amareitalia.com/hotel-resort/sardegna//secret-village-budoni?gclid=Cj0KCQjwvr6EBhDOARIsAPpqUPHtSFE7g0hPl7lARiC0LESyEGMjec8ugkbRv-TXB9nrpAvsFyktf8kaAlBSEALw_wcB
- **Google Maps:** https://maps.google.com/?cid=10478200626190647842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/secret-village-budoni-budoni.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

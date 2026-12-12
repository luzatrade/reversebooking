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

## Batch 331 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. I Milord 2
- **id:** `4dc0e478-10e9-4dd8-8585-05bfe5114f14`
- **source:** onboarding
- **slug:** `i-milord-2-castel-san-giorgio`
- **città:** Castel San Giorgio
- **indirizzo:** Via S. Maria di Costantinopoli, 51, 84083 Castel San Giorgio SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-milord-2-castel-san-giorgio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17057733612070422559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-milord-2-castel-san-giorgio.it.html

### 2. Agriturismo Il Casale del Sapere e del Sapore
- **id:** `158dc863-5c6d-4819-bdf5-14d2b42ea0ac`
- **source:** onboarding
- **slug:** `agriturismo-il-casale-del-sapere-e-del-sapore-arena-po`
- **città:** Castel San Giovanni
- **indirizzo:** Via Bruno Armani, 6, 29015 Castel San Giovanni PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-casale-del-sapere-e-del-sapore-arena-po
- **sito:** http://www.saperesapore.it/
- **Google Maps:** https://maps.google.com/?cid=16763457747840046585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-casale-del-sapere-e-del-sapore-arena-po.it.html

### 3. Albergo Leon d'oro
- **id:** `6b007fcc-e9f1-4f48-ad58-4045830ba4b0`
- **source:** onboarding
- **slug:** `albergo-leon-d-oro-albuzzano`
- **città:** Castel San Giovanni
- **indirizzo:** Via Nino Bixio, 35, 29015 Castel San Giovanni PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-leon-d-oro-albuzzano
- **sito:** http://www.albergo-leondoro.it/
- **Google Maps:** https://maps.google.com/?cid=16243820773953311455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-leon-d-oro-albuzzano.it.html

### 4. Hotel Motel 2 Castel San Giovanni
- **id:** `5363403e-beae-45be-bbdd-d42ed975baef`
- **source:** onboarding
- **slug:** `hotel-motel-2-castel-san-giovanni-arena-po`
- **città:** Castel San Giovanni
- **indirizzo:** Strada Dogana Po, 15/A, 29015 Castel San Giovanni PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-2-castel-san-giovanni-arena-po
- **sito:** https://www.motel2.it/
- **Google Maps:** https://maps.google.com/?cid=17874163752928458553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-2-castel-san-giovanni-arena-po.it.html

### 5. Hotel Rizzi
- **id:** `f16dd001-fe45-48ab-8b51-71dea8eb4fbc`
- **source:** onboarding
- **slug:** `hotel-rizzi-arena-po`
- **città:** Castel San Giovanni
- **indirizzo:** Via Borgonovo, 46, 29015 Castel San Giovanni PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rizzi-arena-po
- **sito:** http://www.hotel-rizzi.it/
- **Google Maps:** https://maps.google.com/?cid=16897419293296012035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rizzi-arena-po.it.html

### 6. Agriturismo Le Cannucceta
- **id:** `cd8b22bb-f6d0-43d7-8af0-c3978420c7c5`
- **source:** onboarding
- **slug:** `agriturismo-le-cannucceta-castel-san-pietro-romano`
- **città:** Castel San Pietro Romano
- **indirizzo:** str. Prov, 58a/km 6.600, 00030 Castel San Pietro Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-cannucceta-castel-san-pietro-romano
- **sito:** http://www.lecannucceta.it/
- **Google Maps:** https://maps.google.com/?cid=4827021528305451611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-cannucceta-castel-san-pietro-romano.it.html

### 7. Albergo Diffuso Tra Vicoli e Tramonti
- **id:** `2ca1be7e-872e-4646-af6d-a5a27c80c571`
- **source:** onboarding
- **slug:** `albergo-diffuso-tra-vicoli-e-tramonti-castel-san-pietro-romano`
- **città:** Castel San Pietro Romano
- **indirizzo:** Via Vittorio de Sica, 2, 00030 Castel San Pietro Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-tra-vicoli-e-tramonti-castel-san-pietro-romano
- **sito:** https://hospitality-guest.teamsystem.cloud/booking-engine/tra-vicoli-e-tramonti-albergo-diffuso
- **Google Maps:** https://maps.google.com/?cid=3777951389120393990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-tra-vicoli-e-tramonti-castel-san-pietro-romano.it.html

### 8. Hotel i Quattro Sentieri
- **id:** `77008bb7-c9e7-4509-b775-f1737d4dda11`
- **source:** onboarding
- **slug:** `hotel-i-quattro-sentieri-castel-san-pietro-romano`
- **città:** Castel San Pietro Romano
- **indirizzo:** Via della Zingarella, 22, 00030 Castel San Pietro Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-i-quattro-sentieri-castel-san-pietro-romano
- **sito:** https://www.booking.com/hotel/it/b-amp-b-i-4-sentieri.en-gb.html?aid=318615&label=New_English_EN_IT_26745747385-mY8Q8To9xAXnCVG_%2AibqjgS217290659413%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atiaud-294889296933%3Adsa-134679269545%3Alp20596%3Ali%3Adec%3Adm&sid=f65036c0cb2692b5dbdcfbd50167a6c9&dest_id=-114655;dest_type=city;dist=0;group_adults=2;group_children=0;hapos=1;hpos=1;no_rooms=1;req_adults=2;req_children=0;room1=A%2CA;sb_price_type=total;sr_order=popularity;srepoch=1689692831;srpvid=7b1a6a4fd19301db;type=total;ucfs=1&#hotelTmpl
- **Google Maps:** https://maps.google.com/?cid=16749551155806984813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-i-quattro-sentieri-castel-san-pietro-romano.it.html

### 9. Il Casale Delle Ginestre
- **id:** `093fea94-f026-4145-8f3d-a029a180ba57`
- **source:** onboarding
- **slug:** `il-casale-delle-ginestre-castel-san-pietro-romano`
- **città:** Castel San Pietro Romano
- **indirizzo:** 00030 Castel San Pietro Romano RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-delle-ginestre-castel-san-pietro-romano
- **sito:** http://www.ilcasaledelleginestre.com/
- **Google Maps:** https://maps.google.com/?cid=4798227948397221643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-delle-ginestre-castel-san-pietro-romano.it.html

### 10. Hotel Castello - Congressi Artemide
- **id:** `3411acaa-3296-4325-889f-1973993282ee`
- **source:** onboarding
- **slug:** `hotel-castello-congressi-artemide-castel-san-pietro-terme`
- **città:** Castel San Pietro Terme
- **indirizzo:** Viale Terme, 1010/B, 40024 Castel San Pietro Terme BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-castello-congressi-artemide-castel-san-pietro-terme
- **sito:** http://www.hotelcastello.com/
- **Google Maps:** https://maps.google.com/?cid=10016262077646213637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-castello-congressi-artemide-castel-san-pietro-terme.it.html

### 11. Hotel La Torretta
- **id:** `d02d31b3-3112-4b63-bbae-d17ef857a8bb`
- **source:** onboarding
- **slug:** `hotel-la-torretta-castel-san-pietro-terme`
- **città:** Castel San Pietro Terme
- **indirizzo:** Viale Terme, 1559, 40024 Castel San Pietro Terme BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-torretta-castel-san-pietro-terme
- **sito:** https://www.latorrettahotel.it/
- **Google Maps:** https://maps.google.com/?cid=15390737498586501322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-torretta-castel-san-pietro-terme.it.html

### 12. Hotel Terme di Castel San Pietro
- **id:** `cbf690c7-22a6-462f-8abb-79a7460edb4c`
- **source:** onboarding
- **slug:** `hotel-terme-di-castel-san-pietro-castel-san-pietro-terme`
- **città:** Castel San Pietro Terme
- **indirizzo:** Viale Terme, 1113, 40024 Castel San Pietro Terme BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-di-castel-san-pietro-castel-san-pietro-terme
- **sito:** http://www.hoteltermedicastelsanpietro.com/
- **Google Maps:** https://maps.google.com/?cid=6414846219080910665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-di-castel-san-pietro-castel-san-pietro-terme.it.html

### 13. Park Hotel
- **id:** `3ba47586-f706-4dae-a575-edf2737997a0`
- **source:** onboarding
- **slug:** `park-hotel-castel-san-pietro-terme`
- **città:** Castel San Pietro Terme
- **indirizzo:** Viale Terme, 1010, 40024 Castel San Pietro Terme BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-castel-san-pietro-terme
- **sito:** https://www.parkhotelcastelsanpietroterme.eu/
- **Google Maps:** https://maps.google.com/?cid=18252908988585469567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-castel-san-pietro-terme.it.html

### 14. Borgo Donna Teresa
- **id:** `d4807653-1ca0-401e-a694-5795ee4521b7`
- **source:** onboarding
- **slug:** `borgo-donna-teresa-castel-san-vincenzo`
- **città:** Castel San Vincenzo
- **indirizzo:** Localita, Via S. Nicola, 86071 Castel San Vincenzo IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-donna-teresa-castel-san-vincenzo
- **sito:** https://www.borgodonnateresa.it/
- **Google Maps:** https://maps.google.com/?cid=13091742207784034221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-donna-teresa-castel-san-vincenzo.it.html

### 15. Hotel Ristorante "I Tre Orsacchiotti"
- **id:** `944a1e96-1f97-4563-b3b4-e31c3bd41265`
- **source:** onboarding
- **slug:** `hotel-ristorante-i-tre-orsacchiotti-castel-sant-angelo`
- **città:** Castel Sant'Angelo
- **indirizzo:** Via Nazionale, 15, 02010 Castel Sant'Angelo RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-i-tre-orsacchiotti-castel-sant-angelo
- **sito:** https://hotel-ristorante-i-tre-orsacchiotti.italyexperience.top/
- **Google Maps:** https://maps.google.com/?cid=6480904535248197452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-i-tre-orsacchiotti-castel-sant-angelo.it.html

### 16. Affittacamere "Il Grillo Parlante"
- **id:** `2911932f-fa8b-4774-87f0-1587910f11bb`
- **source:** onboarding
- **slug:** `affittacamere-il-grillo-parlante-castel-viscardo`
- **città:** Castel Viscardo
- **indirizzo:** Via Roma, 17, 05014 Castel Viscardo TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-il-grillo-parlante-castel-viscardo
- **sito:** http://il-grillo-parlante.com.es//
- **Google Maps:** https://maps.google.com/?cid=7702921804292744511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-il-grillo-parlante-castel-viscardo.it.html

### 17. La Pergoletta a Castello, dal 1925
- **id:** `8269d1db-3d81-4eb4-b942-9eed8907469e`
- **source:** onboarding
- **slug:** `la-pergoletta-a-castello-dal-1925-castel-viscardo`
- **città:** Castel Viscardo
- **indirizzo:** Via Cairoli, 05014 Castel Viscardo TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pergoletta-a-castello-dal-1925-castel-viscardo
- **sito:** http://www.pergoletta.it/
- **Google Maps:** https://maps.google.com/?cid=694274155184711569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pergoletta-a-castello-dal-1925-castel-viscardo.it.html

### 18. Arizona Motel
- **id:** `ea53f064-c069-4360-a036-247851fe7388`
- **source:** onboarding
- **slug:** `arizona-motel-castel-volturno`
- **città:** Castel Volturno
- **indirizzo:** Via Macedonio, 81030 Castel Volturno CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arizona-motel-castel-volturno
- **sito:** https://www.arizonamotel.it/
- **Google Maps:** https://maps.google.com/?cid=8194014952541415325&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arizona-motel-castel-volturno.it.html

### 19. Hotel Joy
- **id:** `56107c5f-246d-4777-bb6f-677315dd0699`
- **source:** onboarding
- **slug:** `hotel-joy-castel-volturno`
- **città:** Castel Volturno
- **indirizzo:** Via Napoli, 10, 81030 Castel Volturno CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-joy-castel-volturno
- **sito:** http://www.hoteljoy.it/
- **Google Maps:** https://maps.google.com/?cid=6409698177063682238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-joy-castel-volturno.it.html

### 20. Hotel Le Dune
- **id:** `45721503-3983-4978-8372-edbdd7065310`
- **source:** onboarding
- **slug:** `hotel-le-dune-castel-volturno`
- **città:** Castel Volturno
- **indirizzo:** Via Domiziana, 973, 81030 Castel Volturno CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-dune-castel-volturno
- **sito:** https://www.ledunehotel.com/
- **Google Maps:** https://maps.google.com/?cid=13670858157779531391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-dune-castel-volturno.it.html

### 21. Hotel Paradiso
- **id:** `de49f2f5-aad1-49b1-8185-7f5de26d43f8`
- **source:** onboarding
- **slug:** `hotel-paradiso-castel-volturno`
- **città:** Castel Volturno
- **indirizzo:** Via Domiziana, 612, 81030 Castel Volturno CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paradiso-castel-volturno
- **sito:** https://app-prenotazione.netlify.app/
- **Google Maps:** https://maps.google.com/?cid=7171795272749202607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paradiso-castel-volturno.it.html

### 22. Hotel United
- **id:** `a17afd7d-0644-4f1e-bd63-bea69b613bc3`
- **source:** onboarding
- **slug:** `hotel-united-castel-volturno`
- **città:** Castel Volturno
- **indirizzo:** Via Ruggero Leoncavallo, 2, 81030 Castel Volturno CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-united-castel-volturno
- **sito:** https://hotel-united.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=7827987015070125416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-united-castel-volturno.it.html

### 23. Laghi Nabi
- **id:** `1b2ed275-982d-4262-ac85-7689c6249977`
- **source:** onboarding
- **slug:** `laghi-nabi-castel-volturno`
- **città:** Castel Volturno
- **indirizzo:** Via Occidentale, 81030 Castel Volturno CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/laghi-nabi-castel-volturno
- **sito:** http://laghinabi.it/
- **Google Maps:** https://maps.google.com/?cid=11103791221599332104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/laghi-nabi-castel-volturno.it.html

### 24. Plana Resort
- **id:** `d80acc69-b1ab-43b1-861d-b27640c53627`
- **source:** onboarding
- **slug:** `plana-resort-castel-volturno`
- **città:** Castel Volturno
- **indirizzo:** Via Occidentale, 81030 Castel Volturno CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/plana-resort-castel-volturno
- **sito:** http://www.planaresort.it/
- **Google Maps:** https://maps.google.com/?cid=9375512813648528667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/plana-resort-castel-volturno.it.html

### 25. Thairè Resort
- **id:** `a7d8a53e-52d0-46e9-b164-0f55361d1f1d`
- **source:** onboarding
- **slug:** `thaire-resort-castel-volturno`
- **città:** Castel Volturno
- **indirizzo:** Via Domiziana, 615, 81030 Castel Volturno CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/thaire-resort-castel-volturno
- **sito:** https://thaire-resort.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=12461416478358060063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/thaire-resort-castel-volturno.it.html

### 26. Arvé Bed & Breakfast
- **id:** `95841e16-43ee-4d5f-a024-9592d3d442e1`
- **source:** onboarding
- **slug:** `arve-bed-breakfast-aquila-d-arroscia`
- **città:** Castelbianco
- **indirizzo:** Via Isonzo, 6, 17030 Castelbianco SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arve-bed-breakfast-aquila-d-arroscia
- **sito:** http://www.arvecastelbianco.it/
- **Google Maps:** https://maps.google.com/?cid=9336041225405046363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arve-bed-breakfast-aquila-d-arroscia.it.html

### 27. B&B 8A CASTELBIANCO
- **id:** `16d8e0cc-e2e6-4409-84f7-54a8e7c899a1`
- **source:** onboarding
- **slug:** `b-b-8a-castelbianco-aquila-d-arroscia`
- **città:** Castelbianco
- **indirizzo:** Via Giuseppe Mazzini, 10/1, 17030 Castelbianco SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-8a-castelbianco-aquila-d-arroscia
- **sito:** http://www.8acastelbianco.com/
- **Google Maps:** https://maps.google.com/?cid=14086103398347129197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-8a-castelbianco-aquila-d-arroscia.it.html

### 28. La casa dei Nonni Castelbianco
- **id:** `be8122f1-44bb-47a6-beb6-14214cc95768`
- **source:** onboarding
- **slug:** `la-casa-dei-nonni-castelbianco-aquila-d-arroscia`
- **città:** Castelbianco
- **indirizzo:** Via Vesallo, 18, 17030 Castelbianco SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-nonni-castelbianco-aquila-d-arroscia
- **sito:** http://www.casadeinonni.it/
- **Google Maps:** https://maps.google.com/?cid=13265974478924929432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-nonni-castelbianco-aquila-d-arroscia.it.html

### 29. a Badia
- **id:** `196bf10d-20cf-457b-86ed-59dbb7687f57`
- **source:** onboarding
- **slug:** `a-badia-castelbuono`
- **città:** Castelbuono
- **indirizzo:** Via Roma, 97, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-badia-castelbuono
- **sito:** https://www.abadiahouse.it/
- **Google Maps:** https://maps.google.com/?cid=439634980593362941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-badia-castelbuono.it.html

### 30. Agriturismo Bergi
- **id:** `9e6dc524-871b-4ba6-b1cf-8322a045a5f5`
- **source:** onboarding
- **slug:** `agriturismo-bergi-castelbuono`
- **città:** Castelbuono
- **indirizzo:** SS 286, Km 17.60, 90013 Castelbuono PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bergi-castelbuono
- **sito:** http://www.agriturismobergi.com/
- **Google Maps:** https://maps.google.com/?cid=868640243672491515&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bergi-castelbuono.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

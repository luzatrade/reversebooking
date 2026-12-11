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

## Batch 027 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. MIRA Alagna Mountain Resort & SPA
- **id:** `b5ee4577-f166-4fce-a4ea-906e9d5c2afd`
- **source:** onboarding
- **slug:** `mira-alagna-mountain-resort-spa-alagna`
- **città:** Alagna
- **indirizzo:** Via Martiri della Libertà, 1, 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mira-alagna-mountain-resort-spa-alagna
- **sito:** https://www.alagnaresort.com/
- **Google Maps:** https://maps.google.com/?cid=9508089590861802046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mira-alagna-mountain-resort-spa-alagna.it.html

### 2. Pensione Genzianella
- **id:** `7500616a-4fd1-4dc0-a9e3-a6a2619f65b5`
- **source:** onboarding
- **slug:** `pensione-genzianella-alagna`
- **città:** Alagna
- **indirizzo:** 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-genzianella-alagna
- **sito:** http://www.pensionegenzianella.com/
- **Google Maps:** https://maps.google.com/?cid=15761942398030273515&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-genzianella-alagna.it.html

### 3. Pietre Gemelle Resort
- **id:** `1c9bdc56-fe0e-4db5-9495-ccadb2bab8a0`
- **source:** onboarding
- **slug:** `pietre-gemelle-resort-alagna`
- **città:** Alagna
- **indirizzo:** Località, Via Pietre Gemelle, 13021 Riva Valdobbia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pietre-gemelle-resort-alagna
- **sito:** http://www.pietregemelle.it/
- **Google Maps:** https://maps.google.com/?cid=13969390693809506549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pietre-gemelle-resort-alagna.it.html

### 4. Residence Indren Hus
- **id:** `9245ba64-3e1c-4fd9-b325-f69a49f04805`
- **source:** onboarding
- **slug:** `residence-indren-hus-alagna`
- **città:** Alagna
- **indirizzo:** Via dei Walser, 18, 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-indren-hus-alagna
- **sito:** https://www.indrenhus.it/
- **Google Maps:** https://maps.google.com/?cid=8599579884811701225&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-indren-hus-alagna.it.html

### 5. Residence Kalipe
- **id:** `3439e652-c899-45aa-9cb9-58af63506de2`
- **source:** onboarding
- **slug:** `residence-kalipe-alagna`
- **città:** Alagna
- **indirizzo:** Via dei Walser, 14, 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-kalipe-alagna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15746551581433354229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-kalipe-alagna.it.html

### 6. Residence Mary di Ferraris Stefania
- **id:** `3fc831ab-ac9a-4cd1-97d6-40ce07729104`
- **source:** onboarding
- **slug:** `residence-mary-di-ferraris-stefania-alagna`
- **città:** Alagna
- **indirizzo:** Frazione alla Chiesa, 1, 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-mary-di-ferraris-stefania-alagna
- **sito:** http://www.residencemary.it/privacy.html
- **Google Maps:** https://maps.google.com/?cid=11875121813719932616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-mary-di-ferraris-stefania-alagna.it.html

### 7. Tre Alberi Liberi
- **id:** `862b05fe-2930-490c-8668-e09f63028e44`
- **source:** onboarding
- **slug:** `tre-alberi-liberi-alagna`
- **città:** Alagna
- **indirizzo:** Via Nicolao Sottile, 7, 13021 Riva Valdobbia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tre-alberi-liberi-alagna
- **sito:** http://www.trealberiliberi.it/
- **Google Maps:** https://maps.google.com/?cid=6171037125097816302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tre-alberi-liberi-alagna.it.html

### 8. Zimmer Casa Prati di Marisa Castagnola
- **id:** `ccc7341e-0356-41dc-afb7-e94d1e2b83cf`
- **source:** onboarding
- **slug:** `zimmer-casa-prati-di-marisa-castagnola-alagna`
- **città:** Alagna
- **indirizzo:** 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zimmer-casa-prati-di-marisa-castagnola-alagna
- **sito:** http://www.zimmercasaprati.com/
- **Google Maps:** https://maps.google.com/?cid=18538747835692956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zimmer-casa-prati-di-marisa-castagnola-alagna.it.html

### 9. Appartamenti Baita Reale
- **id:** `6164f0a5-eb0e-43f9-b8c0-20746674361a`
- **source:** onboarding
- **slug:** `appartamenti-baita-reale-alagna-valsesia`
- **città:** Alagna Valsesia
- **indirizzo:** Frazione reale inferiore, 6, 13021 Alagna Valsesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-baita-reale-alagna-valsesia
- **sito:** http://www.baitemonterosa.com/
- **Google Maps:** https://maps.google.com/?cid=4612082503801596275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-baita-reale-alagna-valsesia.it.html

### 10. B&B La posa sul lago
- **id:** `1fd36310-8cb7-453f-a568-a548a4572ef6`
- **source:** onboarding
- **slug:** `b-b-la-posa-sul-lago-alagna-valsesia`
- **città:** Alagna Valsesia
- **indirizzo:** Regione Santa Croce, 4, SP11, 13029 Rimasco VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-posa-sul-lago-alagna-valsesia
- **sito:** http://la-posa-sul-lago.com.es/
- **Google Maps:** https://maps.google.com/?cid=15028888886940351836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-posa-sul-lago-alagna-valsesia.it.html

### 11. Chalet du Lys
- **id:** `f374f580-e337-4a3b-a814-ffeb78ea9099`
- **source:** onboarding
- **slug:** `chalet-du-lys-alagna-valsesia`
- **città:** Alagna Valsesia
- **indirizzo:** Località Staffal, 14, 11020 Tache AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-du-lys-alagna-valsesia
- **sito:** https://chaletdulys.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=14623029136119248076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-du-lys-alagna-valsesia.it.html

### 12. Ellex
- **id:** `492f9480-24bb-4d2a-a223-b2b04530f1e6`
- **source:** onboarding
- **slug:** `ellex-alagna-valsesia`
- **città:** Alagna Valsesia
- **indirizzo:** Localita' Tschaval, 6, 11020 Gressoney-La-Trinité AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ellex-alagna-valsesia
- **sito:** http://www.ellexhotel.it/
- **Google Maps:** https://maps.google.com/?cid=602333992943059925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ellex-alagna-valsesia.it.html

### 13. Hotel Dufour
- **id:** `8048c43b-3bc2-4a9e-989f-ebcd7c828f48`
- **source:** onboarding
- **slug:** `hotel-dufour-alagna-valsesia`
- **città:** Alagna Valsesia
- **indirizzo:** Località Edelboden Superiore, 34, 11020 Tache AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dufour-alagna-valsesia
- **sito:** http://www.hoteldufour.it/
- **Google Maps:** https://maps.google.com/?cid=14733313679524286458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dufour-alagna-valsesia.it.html

### 14. Hotel Lo Scoiattolo
- **id:** `0ad1c319-1031-492c-bb3c-6bd80e01a86a`
- **source:** onboarding
- **slug:** `hotel-lo-scoiattolo-alagna-valsesia`
- **città:** Alagna Valsesia
- **indirizzo:** Località Tache, 6, 11020 Gressoney-La-Trinité AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lo-scoiattolo-alagna-valsesia
- **sito:** http://www.htlscoiattolo.com/
- **Google Maps:** https://maps.google.com/?cid=3166851539410029131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lo-scoiattolo-alagna-valsesia.it.html

### 15. Hotel Lysjoch
- **id:** `30753380-6d52-4112-b81e-13eff28f6c3d`
- **source:** onboarding
- **slug:** `hotel-lysjoch-alagna-valsesia`
- **città:** Alagna Valsesia
- **indirizzo:** Loc. Fohre 4, Localita' Fohre, 4, 11020 Tache AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lysjoch-alagna-valsesia
- **sito:** http://www.lysjoch.it/
- **Google Maps:** https://maps.google.com/?cid=12437744725801567121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lysjoch-alagna-valsesia.it.html

### 16. Hotel Residence Valverde
- **id:** `812cc72f-faa2-48ea-a9b2-a0493bdaecd0`
- **source:** onboarding
- **slug:** `hotel-residence-valverde-alagna-valsesia`
- **città:** Alagna Valsesia
- **indirizzo:** Località Edelboden Superiore, 30, 11020 Gressoney-La-Trinité AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-valverde-alagna-valsesia
- **sito:** https://www.hotelresidencevalverde.it/
- **Google Maps:** https://maps.google.com/?cid=4099235550252944984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-valverde-alagna-valsesia.it.html

### 17. Residence Walsertal
- **id:** `cc2632af-f7f8-4a99-bff0-ceaf7536a16e`
- **source:** onboarding
- **slug:** `residence-walsertal-alagna-valsesia`
- **città:** Alagna Valsesia
- **indirizzo:** 1 , Gressoney-La-Trinité Aosta Valley, Italia, 11020 Tschaval AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-walsertal-alagna-valsesia
- **sito:** http://www.residence-walsertal.com/
- **Google Maps:** https://maps.google.com/?cid=7749789925665488731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-walsertal-alagna-valsesia.it.html

### 18. Abruzzo Borgo
- **id:** `5610312a-4328-45b2-86e1-e57db2c10ec6`
- **source:** onboarding
- **slug:** `abruzzo-borgo-alanno`
- **città:** Alanno
- **indirizzo:** Via Piccianesi, 75, 65020 Alanno PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abruzzo-borgo-alanno
- **sito:** http://abruzzoborgo.com/
- **Google Maps:** https://maps.google.com/?cid=5977351444537270435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abruzzo-borgo-alanno.it.html

### 19. Agriturismo La Masseria
- **id:** `3bac337a-03a2-4935-aadf-eaf3508dfb30`
- **source:** onboarding
- **slug:** `agriturismo-la-masseria-alanno`
- **città:** Alanno
- **indirizzo:** Via Prati, 56, 65020 Alanno PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-masseria-alanno
- **sito:** http://www.agriturismolamasseria.com/
- **Google Maps:** https://maps.google.com/?cid=17421718402029845079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-masseria-alanno.it.html

### 20. Aron Only Suites B&B Pescara
- **id:** `8f2a6772-6692-4388-87c2-4f8f7e91134c`
- **source:** onboarding
- **slug:** `aron-only-suites-b-b-pescara-alanno`
- **città:** Alanno
- **indirizzo:** Viale Regina Elena, 20, 65122 Piano Primo PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aron-only-suites-b-b-pescara-alanno
- **sito:** http://www.arononlysuitespescara.it/
- **Google Maps:** https://maps.google.com/?cid=14038610683786141344&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aron-only-suites-b-b-pescara-alanno.it.html

### 21. B&B Cuore Verde
- **id:** `c0f35dfd-1d95-4a9b-bb9c-29cd939b9d30`
- **source:** onboarding
- **slug:** `b-b-cuore-verde-alanno`
- **città:** Alanno
- **indirizzo:** Via Prati, 51, 65020, CIN:IT068002C1LT09UQLQ Alanno PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cuore-verde-alanno
- **sito:** https://bbcuoreverde.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=16710186831962890543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cuore-verde-alanno.it.html

### 22. Casa Aurora B&B
- **id:** `804ddf72-cfad-4541-b8fa-11811905fa18`
- **source:** onboarding
- **slug:** `casa-aurora-b-b-alanno`
- **città:** Alanno
- **indirizzo:** Viale B. Croce, 180, 66100 Scalo, CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-aurora-b-b-alanno
- **sito:** https://www.casaaurora.it/
- **Google Maps:** https://maps.google.com/?cid=10513281877076962872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-aurora-b-b-alanno.it.html

### 23. Halanus Agriexperience
- **id:** `d7ce19c9-ec21-4b9f-b0f5-0fe1c3dee5a7`
- **source:** onboarding
- **slug:** `halanus-agriexperience-alanno`
- **città:** Alanno
- **indirizzo:** Via Gabriele d'Annunzio, 54A, 65020 Alanno PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/halanus-agriexperience-alanno
- **sito:** https://agriexperience.halanus.com/
- **Google Maps:** https://maps.google.com/?cid=930053887486750504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/halanus-agriexperience-alanno.it.html

### 24. Halanus Hotel & Resort
- **id:** `267bd860-12eb-492b-89ef-ac3457a934e6`
- **source:** onboarding
- **slug:** `halanus-hotel-resort-alanno`
- **città:** Alanno
- **indirizzo:** Via Paolo Borsellino, 16, 65020 Alanno Scalo PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/halanus-hotel-resort-alanno
- **sito:** http://www.halanus.com/
- **Google Maps:** https://maps.google.com/?cid=472860297922025544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/halanus-hotel-resort-alanno.it.html

### 25. Hotel Villa Alessandra
- **id:** `de02a176-5810-4ee1-a191-3b9e6dc33036`
- **source:** onboarding
- **slug:** `hotel-villa-alessandra-alanno`
- **città:** Alanno
- **indirizzo:** Via Gabriele d'Annunzio, 15, 65020 Alanno PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-alessandra-alanno
- **sito:** https://hotel-villa-alessandra.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=6770607771345578208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-alessandra-alanno.it.html

### 26. Oasi Macerina
- **id:** `df1776d8-16d1-441c-9ff3-1f7146ca583e`
- **source:** onboarding
- **slug:** `oasi-macerina-alanno`
- **città:** Alanno
- **indirizzo:** Via Macerino, 16, 65020 Alanno PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-macerina-alanno
- **sito:** https://liveit.cyou/oasi-macerina-79cqif
- **Google Maps:** https://maps.google.com/?cid=11333116964035480637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-macerina-alanno.it.html

### 27. Villa Tra Mare e Monti
- **id:** `0f801c2f-195c-4322-9aa7-0366b4cb21f2`
- **source:** onboarding
- **slug:** `villa-tra-mare-e-monti-alanno`
- **città:** Alanno
- **indirizzo:** Via Sant'Agata, 39, 65020 Alanno PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-tra-mare-e-monti-alanno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5355930494029676047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-tra-mare-e-monti-alanno.it.html

### 28. Albergo Primula
- **id:** `0b681d9f-9bc4-4977-be16-beccd8eab03e`
- **source:** onboarding
- **slug:** `albergo-primula-alassio`
- **città:** Alassio
- **indirizzo:** Vico Sant'Erasmo, 4, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-primula-alassio
- **sito:** https://www.hotelprimulaalassio.it/
- **Google Maps:** https://maps.google.com/?cid=5661675931612625513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-primula-alassio.it.html

### 29. Allegroitalia Alassio Rosa
- **id:** `c1b35bec-52c2-4894-a3a0-ee6b7f598d38`
- **source:** onboarding
- **slug:** `allegroitalia-alassio-rosa-alassio`
- **città:** Alassio
- **indirizzo:** Via Privata Maddalena Conti, 10, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/allegroitalia-alassio-rosa-alassio
- **sito:** https://www.allegroitalia.it/allegroitalia-alassio-rosa/
- **Google Maps:** https://maps.google.com/?cid=9454884848823986126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/allegroitalia-alassio-rosa-alassio.it.html

### 30. B&B Hotel Bel Sit
- **id:** `d9024f90-bb20-428b-9d12-80c93e9f76cd`
- **source:** onboarding
- **slug:** `b-b-hotel-bel-sit-alassio`
- **città:** Alassio
- **indirizzo:** Via Don Boselli, 28, 17021 Alassio SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-bel-sit-alassio
- **sito:** https://www.belsitalassio.it/
- **Google Maps:** https://maps.google.com/?cid=13228132557627002767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-bel-sit-alassio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

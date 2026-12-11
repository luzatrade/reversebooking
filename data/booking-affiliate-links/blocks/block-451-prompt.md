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

## Batch 451 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Affittacamere Il Cortile
- **id:** `c2a3af2e-26c0-4fd1-afef-6b45d36d1e03`
- **source:** onboarding
- **slug:** `affittacamere-il-cortile-mazzarino`
- **città:** Mazzarino
- **indirizzo:** Corso Vittorio Emanuele II, 142, 93013 Mazzarino CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-il-cortile-mazzarino
- **sito:** https://www.bebilcortile.it/
- **Google Maps:** https://maps.google.com/?cid=12236936040925070131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-il-cortile-mazzarino.it.html

### 2. Agriturismo ALPA Mazzarino
- **id:** `093801ab-cf22-4e00-97b8-bef2052db9c9`
- **source:** onboarding
- **slug:** `agriturismo-alpa-mazzarino-mazzarino`
- **città:** Mazzarino
- **indirizzo:** C.da Contrasto, 93013 Mazzarino CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alpa-mazzarino-mazzarino
- **sito:** http://www.agriturismoalpa.it/
- **Google Maps:** https://maps.google.com/?cid=11040817271477021331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alpa-mazzarino-mazzarino.it.html

### 3. B&B " Borgo Pileri"
- **id:** `c9d65fe1-aff4-470a-a4f7-bddc88f1632f`
- **source:** onboarding
- **slug:** `b-b-borgo-pileri-barrafranca`
- **città:** Mazzarino
- **indirizzo:** SP27, 93013 Mazzarino CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-pileri-barrafranca
- **sito:** https://bb-borgo-pileri.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=12302592842640671376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-pileri-barrafranca.it.html

### 4. B&B Il Giardino dei Portici Medicina | Piano Terra | Centro Storico | Central Ground Floor Stay | Public Parking | A/C | WiFi
- **id:** `f945f3f3-9ecb-4077-b7d5-dcdfb3d58cb7`
- **source:** onboarding
- **slug:** `b-b-il-giardino-dei-portici-medicina-piano-terra-medicina`
- **città:** Medicina
- **indirizzo:** Piazza A. Costa, 6, 40059 Medicina BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-dei-portici-medicina-piano-terra-medicina
- **sito:** https://sites.google.com/view/il-giardino-dei-portici/il-giardino-dei-portici?authuser=0
- **Google Maps:** https://maps.google.com/?cid=10039830625377866537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-dei-portici-medicina-piano-terra-medicina.it.html

### 5. Casa Flosa B&B
- **id:** `90912404-4aea-4a95-acfb-8211fbf221e9`
- **source:** onboarding
- **slug:** `casa-flosa-b-b-medicina`
- **città:** Medicina
- **indirizzo:** Via Flosa, 553, 40059 Medicina BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-flosa-b-b-medicina
- **sito:** https://casaflosa.it/
- **Google Maps:** https://maps.google.com/?cid=17174364307186949541&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-flosa-b-b-medicina.it.html

### 6. New Inn Apartments Srl
- **id:** `5e64bea9-01a5-4495-bc24-67ce8cf140c8`
- **source:** onboarding
- **slug:** `new-inn-apartments-srl-borgo-san-giovanni`
- **città:** Mediglia
- **indirizzo:** Via Parini ang.via Manzoni , 10, 20060, 20076 Mediglia MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/new-inn-apartments-srl-borgo-san-giovanni
- **sito:** http://www.newinnresidence.com/
- **Google Maps:** https://maps.google.com/?cid=7307573639122673861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/new-inn-apartments-srl-borgo-san-giovanni.it.html

### 7. Best Western Hotel Solaf
- **id:** `fecd09b2-cd8c-4b61-8cd6-09610bba7c3d`
- **source:** onboarding
- **slug:** `best-western-hotel-solaf-medolago`
- **città:** Medolago
- **indirizzo:** Via Enrico Mattei, 1/3, 24030 Medolago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-solaf-medolago
- **sito:** http://www.hotelsolaf.it/
- **Google Maps:** https://maps.google.com/?cid=541065505963562557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-solaf-medolago.it.html

### 8. Hotel Sirio
- **id:** `6d943c12-1471-4b42-be82-62df23ca4288`
- **source:** onboarding
- **slug:** `hotel-sirio-aicurzio`
- **città:** Medolago
- **indirizzo:** Via Cesare Battisti, 30, 24030 Medolago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sirio-aicurzio
- **sito:** http://www.hotelsiriobergamo.it/
- **Google Maps:** https://maps.google.com/?cid=9991580353876439040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sirio-aicurzio.it.html

### 9. Albergo Ristorante La Pieve
- **id:** `b9770f43-a58c-498f-820d-b404c04e0501`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-pieve-acquafredda`
- **città:** Medole
- **indirizzo:** Via Giacomo Matteotti, 14, 46046 Medole MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-pieve-acquafredda
- **sito:** http://www.lapievehotel.com/
- **Google Maps:** https://maps.google.com/?cid=15929478256739577086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-pieve-acquafredda.it.html

### 10. Bellavista
- **id:** `65ba7362-90b8-4fa5-93bd-bae9449a51fe`
- **source:** onboarding
- **slug:** `bellavista-acquafredda`
- **città:** Medole
- **indirizzo:** Via Soldana, 8, 46043 Medole MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellavista-acquafredda
- **sito:** https://m.facebook.com/Bed-And-Breakfast-Bellavista-375971812461003/
- **Google Maps:** https://maps.google.com/?cid=9120051845086113462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellavista-acquafredda.it.html

### 11. Hotel La Cantina Srl
- **id:** `14c85d46-fd57-4e36-a916-099b448000bd`
- **source:** onboarding
- **slug:** `hotel-la-cantina-srl-medolla`
- **città:** Medolla
- **indirizzo:** Via Statale, 179, 41036 Medolla MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-cantina-srl-medolla
- **sito:** http://hotelcantina.it/
- **Google Maps:** https://maps.google.com/?cid=16114957224855878977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-cantina-srl-medolla.it.html

### 12. Hotel Tre Torri
- **id:** `afae6908-428c-4d81-bb7d-527dfc5c6805`
- **source:** onboarding
- **slug:** `hotel-tre-torri-medolla`
- **città:** Medolla
- **indirizzo:** Via Statale, 12/223/225, 41036 Medolla MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tre-torri-medolla
- **sito:** https://www.hoteltretorri.com/
- **Google Maps:** https://maps.google.com/?cid=4315218415079331839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tre-torri-medolla.it.html

### 13. Villa Camurana
- **id:** `c8e43afa-c808-4ed1-9f56-f358e51cdb3f`
- **source:** onboarding
- **slug:** `villa-camurana-borgocarbonara`
- **città:** Medolla
- **indirizzo:** Via Camurana, 69, 41037 Medolla MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-camurana-borgocarbonara
- **sito:** https://villacamurana.it/
- **Google Maps:** https://maps.google.com/?cid=5140665140043845639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-camurana-borgocarbonara.it.html

### 14. Locanda Ca' Vejo srl
- **id:** `a58ad1e9-1ad2-4a2a-93e1-8244de82f90d`
- **source:** onboarding
- **slug:** `locanda-ca-vejo-srl-megliadino-san-vitale`
- **città:** Megliadino San Vitale
- **indirizzo:** V. Nello Gioachin, 34-36, 35040 Megliadino San Vitale PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-ca-vejo-srl-megliadino-san-vitale
- **sito:** https://www.locandacavejo.it/it/
- **Google Maps:** https://maps.google.com/?cid=13259527605076602720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-ca-vejo-srl-megliadino-san-vitale.it.html

### 15. Ristorante Albergo Al Capitello
- **id:** `259d6825-fdfe-4aa3-85b6-a6fa9535b292`
- **source:** onboarding
- **slug:** `ristorante-albergo-al-capitello-megliadino-san-vitale`
- **città:** Megliadino San Vitale
- **indirizzo:** Via Capitello, 12, 35040 Megliadino San Vitale PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-al-capitello-megliadino-san-vitale
- **sito:** http://www.alcapitello.it/
- **Google Maps:** https://maps.google.com/?cid=3450207158467078914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-al-capitello-megliadino-san-vitale.it.html

### 16. Hotel Villa Paradiso
- **id:** `d099b522-0b5a-4d41-a2ba-4ae0776fd198`
- **source:** onboarding
- **slug:** `hotel-villa-paradiso-meina`
- **città:** Meina
- **indirizzo:** Via Sempione, 125, 28046 Meina NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-paradiso-meina
- **sito:** http://www.hotelvillaparadiso.com/
- **Google Maps:** https://maps.google.com/?cid=6711893292436980538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-paradiso-meina.it.html

### 17. B&B Le Tortore
- **id:** `889c336e-c853-4a3b-a930-04eecf6b65a4`
- **source:** onboarding
- **slug:** `b-b-le-tortore-melara`
- **città:** Melara
- **indirizzo:** Via Gilseppe Sani, 27, 45037 Melara RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-tortore-melara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13911492270665516137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-tortore-melara.it.html

### 18. Green House in Campagna
- **id:** `3adc2127-437e-43b5-8dfd-a2695d9c2987`
- **source:** onboarding
- **slug:** `green-house-in-campagna-melara`
- **città:** Melara
- **indirizzo:** Via Dell'Artigianato, 7, 45037 Melara RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-house-in-campagna-melara
- **sito:** https://alisastraveltips.com/green-house-in-campagna-italy
- **Google Maps:** https://maps.google.com/?cid=2569248568934645907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-house-in-campagna-melara.it.html

### 19. Agriturismo b&b Valcrosa
- **id:** `693b3721-4eed-49b1-838a-7fc39ea8ae45`
- **source:** onboarding
- **slug:** `agriturismo-b-b-valcrosa-melazzo`
- **città:** Melazzo
- **indirizzo:** Localita, Regione Caliogna, 50, 15010 Melazzo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-b-b-valcrosa-melazzo
- **sito:** https://valcrosa.com/
- **Google Maps:** https://maps.google.com/?cid=323534014524454063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-b-b-valcrosa-melazzo.it.html

### 20. B&B Cascina Luvot
- **id:** `fd52907b-9e41-46c5-bd80-2b9f7ac3a615`
- **source:** onboarding
- **slug:** `b-b-cascina-luvot-melazzo`
- **città:** Melazzo
- **indirizzo:** Località Bano, 14, 15010 Melazzo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-luvot-melazzo
- **sito:** https://cascinaluvot.wixsite.com/cascinaluvot
- **Google Maps:** https://maps.google.com/?cid=3894447795399609350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-luvot-melazzo.it.html

### 21. Villa Scati
- **id:** `93128a57-5c12-4a83-a096-aebc1138558e`
- **source:** onboarding
- **slug:** `villa-scati-melazzo`
- **città:** Melazzo
- **indirizzo:** Località Quartino, 1, 15010 Melazzo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-scati-melazzo
- **sito:** https://www.villascati.it/
- **Google Maps:** https://maps.google.com/?cid=2636343445717672555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-scati-melazzo.it.html

### 22. All'Ovile
- **id:** `1f2ac5f7-1ab5-4f96-b5cf-c05aba97b341`
- **source:** onboarding
- **slug:** `all-ovile-meldola`
- **città:** Meldola
- **indirizzo:** Str. Vernacchia Montevescovo, 29, 47014 Meldola FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/all-ovile-meldola
- **sito:** https://cittait.cyou/all-ovile-as38k0
- **Google Maps:** https://maps.google.com/?cid=3311890172152082739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/all-ovile-meldola.it.html

### 23. B&B B&G Melegnano
- **id:** `cf65b56a-3574-431d-b10a-372decf802da`
- **source:** onboarding
- **slug:** `b-b-b-g-melegnano-casalmaiocco`
- **città:** Melegnano
- **indirizzo:** Via Piave, 19, 20077 Melegnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-b-g-melegnano-casalmaiocco
- **sito:** http://www.bb-gg.net/
- **Google Maps:** https://maps.google.com/?cid=11464592561653947076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-b-g-melegnano-casalmaiocco.it.html

### 24. Palazzo Marignano Hotel
- **id:** `5a4d5581-3d18-4ce3-997b-cc0d55217ea5`
- **source:** onboarding
- **slug:** `palazzo-marignano-hotel-bascap`
- **città:** Melegnano
- **indirizzo:** Via Martiri della Libertà, 8, 20077 Melegnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-marignano-hotel-bascap
- **sito:** https://www.palazzomarignano.com/
- **Google Maps:** https://maps.google.com/?cid=2349076851823833114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-marignano-hotel-bascap.it.html

### 25. Suite Carpiano
- **id:** `e52480fc-3a15-4c9b-b699-378ad098cc74`
- **source:** onboarding
- **slug:** `suite-carpiano-melegnano`
- **città:** Melegnano
- **indirizzo:** Via per Carpiano, 2/C, 20077 Melegnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-carpiano-melegnano
- **sito:** https://thetravelstay.eu/suite-carpiano-italy
- **Google Maps:** https://maps.google.com/?cid=8060285804250944092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-carpiano-melegnano.it.html

### 26. Agricola Chiani
- **id:** `2d5e3df4-098e-4d05-a0c6-0ed7b11b7100`
- **source:** onboarding
- **slug:** `agricola-chiani-melendugno`
- **città:** Melendugno
- **indirizzo:** SP29, 73026 Melendugno LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agricola-chiani-melendugno
- **sito:** http://www.agricolachiani.com/
- **Google Maps:** https://maps.google.com/?cid=6152386929759806961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agricola-chiani-melendugno.it.html

### 27. Agriturismo Tenuta Don Giovanni
- **id:** `85b89ff2-2336-4e15-b538-2dee87853a03`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-don-giovanni-melendugno`
- **città:** Melendugno
- **indirizzo:** Strada Provinciale Melendugno San Foca km 0, 73026 Melendugno LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-don-giovanni-melendugno
- **sito:** http://www.tenutadongiovanni.net/
- **Google Maps:** https://maps.google.com/?cid=11941267795828469212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-don-giovanni-melendugno.it.html

### 28. Alba Bed & Breakfast Melendugno
- **id:** `d7eb70d1-b342-45ef-b8af-1225c211e2a6`
- **source:** onboarding
- **slug:** `alba-bed-breakfast-melendugno-melendugno`
- **città:** Melendugno
- **indirizzo:** SP Melendugno-Lecce, km 1.5, 73026 Melendugno LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alba-bed-breakfast-melendugno-melendugno
- **sito:** http://www.albabeb.it/
- **Google Maps:** https://maps.google.com/?cid=2916955783590108349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alba-bed-breakfast-melendugno-melendugno.it.html

### 29. B&B Pietramare
- **id:** `3ed55f60-0468-4857-9aec-9a9c0c31d61a`
- **source:** onboarding
- **slug:** `b-b-pietramare-melendugno`
- **città:** Melendugno
- **indirizzo:** Via Roma, 26, 73026 Melendugno LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pietramare-melendugno
- **sito:** https://www.pietramarebeb.it/
- **Google Maps:** https://maps.google.com/?cid=18371850397929342383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pietramare-melendugno.it.html

### 30. La Macchia B&B
- **id:** `3576cf1b-39b3-495e-ae21-9fbfe29494e1`
- **source:** onboarding
- **slug:** `la-macchia-b-b-melendugno`
- **città:** Melendugno
- **indirizzo:** Via Oronzo Potì, 47, 73026 Melendugno LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-macchia-b-b-melendugno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17633900459374002926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-macchia-b-b-melendugno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

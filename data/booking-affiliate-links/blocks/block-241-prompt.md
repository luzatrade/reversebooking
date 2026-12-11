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

## Batch 241 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Tannerhof Bed & Breakfast
- **id:** `44107b76-d275-49a2-8fa3-fca982bbcbb8`
- **source:** onboarding
- **slug:** `tannerhof-bed-breakfast-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Via Passo Giovo, 1, 39010 Caines BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tannerhof-bed-breakfast-caines-kuens
- **sito:** https://www.tannerhof.it/
- **Google Maps:** https://maps.google.com/?cid=4585449578036445752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tannerhof-bed-breakfast-caines-kuens.it.html

### 2. Tiroler Kreuz Restaurant Hotel Dorf Tirol
- **id:** `260689be-8212-4a34-a600-25fe7eecf8c6`
- **source:** onboarding
- **slug:** `tiroler-kreuz-restaurant-hotel-dorf-tirol-caines-kuens`
- **città:** Caines/Kuens
- **indirizzo:** Haslachstrasse, 117, 39019 Tirolo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tiroler-kreuz-restaurant-hotel-dorf-tirol-caines-kuens
- **sito:** https://www.tirolerkreuz.com/
- **Google Maps:** https://maps.google.com/?cid=4367703588924431087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tiroler-kreuz-restaurant-hotel-dorf-tirol-caines-kuens.it.html

### 3. Agriturismo B&B Caffè e Vino
- **id:** `e21cf87d-daeb-492e-af69-919213940306`
- **source:** onboarding
- **slug:** `agriturismo-b-b-caffe-e-vino-caiolo`
- **città:** Caiolo
- **indirizzo:** Via Roi, 102, 23010 Caiolo SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-b-b-caffe-e-vino-caiolo
- **sito:** http://www.agricaffevino.com/
- **Google Maps:** https://maps.google.com/?cid=17980722682465477632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-b-b-caffe-e-vino-caiolo.it.html

### 4. Azienda Agrituristica Ribunta'
- **id:** `5664971b-2030-48fa-9688-bbd5651116ee`
- **source:** onboarding
- **slug:** `azienda-agrituristica-ribunta-caiolo`
- **città:** Caiolo
- **indirizzo:** Località S. Bernardo, 52, 23010 Caiolo SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-ribunta-caiolo
- **sito:** http://www.agriturismoribunta.it/
- **Google Maps:** https://maps.google.com/?cid=11245328556549762648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-ribunta-caiolo.it.html

### 5. Il Laghetto Hotel
- **id:** `2400c75f-eb58-4de0-bd02-619846c9cbf8`
- **source:** onboarding
- **slug:** `il-laghetto-hotel-caiolo`
- **città:** Caiolo
- **indirizzo:** Via Stelxi, 1, 23010 Caiolo SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-laghetto-hotel-caiolo
- **sito:** http://www.laghettocaiolo.com/
- **Google Maps:** https://maps.google.com/?cid=2117167455572314560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-laghetto-hotel-caiolo.it.html

### 6. Hotel Happy Hour
- **id:** `17cf9fa0-4ad5-44bb-ad3a-62f5735eda14`
- **source:** onboarding
- **slug:** `hotel-happy-hour-cairano`
- **città:** Cairano
- **indirizzo:** Via SS. Ofantina km6 + 300, 83040 Morra De Sanctis AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-happy-hour-cairano
- **sito:** https://hotelhappyhour.it/
- **Google Maps:** https://maps.google.com/?cid=5981635724681016764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-happy-hour-cairano.it.html

### 7. Il Piccolo Principe
- **id:** `5f1e036b-eac8-4244-8d51-372d64057d02`
- **source:** onboarding
- **slug:** `il-piccolo-principe-cairano`
- **città:** Cairano
- **indirizzo:** Via Cupa, 107, 83040 Cairano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-piccolo-principe-cairano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=491013690700170661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-piccolo-principe-cairano.it.html

### 8. Le Ali Del Vento
- **id:** `9d665b9d-8ce5-40b7-b9d6-af215f016114`
- **source:** onboarding
- **slug:** `le-ali-del-vento-cairano`
- **città:** Cairano
- **indirizzo:** Via Santa Sofia, 9, 83040 Cairano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-ali-del-vento-cairano
- **sito:** https://hugorecommends.eu/le-ali-del-vento-italy
- **Google Maps:** https://maps.google.com/?cid=10312298345560543335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-ali-del-vento-cairano.it.html

### 9. Le radici delle nuvole
- **id:** `e7a2a92f-cef3-4a1e-89e7-d1c6acdce6dc`
- **source:** onboarding
- **slug:** `le-radici-delle-nuvole-cairano`
- **città:** Cairano
- **indirizzo:** Via Irpinia, 83040 Cairano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-radici-delle-nuvole-cairano
- **sito:** https://italyit.cyou/radici-delle-nuvole-zyfbav
- **Google Maps:** https://maps.google.com/?cid=5461321081240481108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-radici-delle-nuvole-cairano.it.html

### 10. B&B La Canonica
- **id:** `f0a2ff61-08af-4a59-9d0a-58242a617d96`
- **source:** onboarding
- **slug:** `b-b-la-canonica-cairate`
- **città:** Cairate
- **indirizzo:** Via Jesi, 3, 21050 Cairate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-canonica-cairate
- **sito:** https://www.beb-lacanonica.com/
- **Google Maps:** https://maps.google.com/?cid=15138657534530434976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-canonica-cairate.it.html

### 11. B&B Al giardino degli artisti
- **id:** `5ea848da-0888-41a7-a701-3de0188f4cbe`
- **source:** onboarding
- **slug:** `b-b-al-giardino-degli-artisti-cairo-montenotte`
- **città:** Cairo Montenotte
- **indirizzo:** Via Lavagna, 3, 17014 Cairo Montenotte SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-giardino-degli-artisti-cairo-montenotte
- **sito:** https://www.algiardinodegliartisti.it/
- **Google Maps:** https://maps.google.com/?cid=16148605974662437685&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-giardino-degli-artisti-cairo-montenotte.it.html

### 12. B&B Sant'Anna Cairo Montenotte (SV)
- **id:** `c99b4bb5-96be-404d-8bf2-b6a4bd54bef4`
- **source:** onboarding
- **slug:** `b-b-sant-anna-cairo-montenotte-sv-altare`
- **città:** Cairo Montenotte
- **indirizzo:** Str. Sant'Anna, 13, 17014 Cairo Montenotte SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sant-anna-cairo-montenotte-sv-altare
- **sito:** https://www.airbnb.it/rooms/706114537766685369?adults=1&children=0&enable_m3_private_room=true&infants=0&pets=0&check_in=2024-03-06&check_out=2024-03-11&source_impression_id=p3_1709578158_%2B0WyZeqZLrOceDpG&previous_page_section_name=1000&federated_search_id=a77c9d9a-ff20-4292-88ac-8cd4e3065159
- **Google Maps:** https://maps.google.com/?cid=7999735748618988799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sant-anna-cairo-montenotte-sv-altare.it.html

### 13. Ca'Brichella
- **id:** `d1a8f535-355f-41d5-9bc7-fc738a7cce7e`
- **source:** onboarding
- **slug:** `ca-brichella-cairo-montenotte`
- **città:** Cairo Montenotte
- **indirizzo:** Via Recoaro, 17014 Cairo Montenotte SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-brichella-cairo-montenotte
- **sito:** http://www.cabrichella.it/
- **Google Maps:** https://maps.google.com/?cid=9905433315177081736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-brichella-cairo-montenotte.it.html

### 14. Casa Laiazzo Bed & Breakfast
- **id:** `bd160d6f-9fc0-45f9-915c-9df61418572d`
- **source:** onboarding
- **slug:** `casa-laiazzo-bed-breakfast-cairo-montenotte`
- **città:** Cairo Montenotte
- **indirizzo:** Unnamed road, 17014 Rocchetta Cairo SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-laiazzo-bed-breakfast-cairo-montenotte
- **sito:** http://www.laiazzo.com/
- **Google Maps:** https://maps.google.com/?cid=15998101245827077247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-laiazzo-bed-breakfast-cairo-montenotte.it.html

### 15. Cascina del Vai
- **id:** `19630058-5fd6-4e07-8a21-0e77bc142ad2`
- **source:** onboarding
- **slug:** `cascina-del-vai-cairo-montenotte`
- **città:** Cairo Montenotte
- **indirizzo:** Strada Ville, 140, 17014 Cairo Montenotte SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-del-vai-cairo-montenotte
- **sito:** http://www.agriturismocascinadelvai.it/
- **Google Maps:** https://maps.google.com/?cid=1370689311086629921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-del-vai-cairo-montenotte.it.html

### 16. Hotel City
- **id:** `da659c1d-b014-4e8b-9302-73dc318c83d3`
- **source:** onboarding
- **slug:** `hotel-city-cairo-montenotte`
- **città:** Cairo Montenotte
- **indirizzo:** Corso Brigate Partigiane, 5/M, 17014 Cairo Montenotte SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-city-cairo-montenotte
- **sito:** http://www.hotelcitycairo.it/
- **Google Maps:** https://maps.google.com/?cid=11104959207008820615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-city-cairo-montenotte.it.html

### 17. Hotel Ristorante La Torre Cairo Montenotte
- **id:** `9848395a-fb04-4997-9ad6-2bb0a8e9ebb2`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-torre-cairo-montenotte-cairo-montenotte`
- **città:** Cairo Montenotte
- **indirizzo:** Corso Italia, 29, 17014 Cairo Montenotte SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-torre-cairo-montenotte-cairo-montenotte
- **sito:** https://www.hotellatorre.eu/
- **Google Maps:** https://maps.google.com/?cid=10178926887128554543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-torre-cairo-montenotte-cairo-montenotte.it.html

### 18. Le Macine Relais
- **id:** `e6a00384-c28b-43dc-bba5-563ae67cf451`
- **source:** onboarding
- **slug:** `le-macine-relais-cairo-montenotte`
- **città:** Cairo Montenotte
- **indirizzo:** Strada Ferrere, 11, 17014 Cairo Montenotte SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-macine-relais-cairo-montenotte
- **sito:** http://lemacinerelais.it/
- **Google Maps:** https://maps.google.com/?cid=1261265503996969993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-macine-relais-cairo-montenotte.it.html

### 19. Locanda Contrada dei Fattori
- **id:** `dd2ba388-8a02-4708-9f76-df204e631f8a`
- **source:** onboarding
- **slug:** `locanda-contrada-dei-fattori-altare`
- **città:** Cairo Montenotte
- **indirizzo:** Strada Bellini, 2, 17014 Cairo Montenotte SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-contrada-dei-fattori-altare
- **sito:** http://www.contradadeifattori.it/
- **Google Maps:** https://maps.google.com/?cid=8479184994285794011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-contrada-dei-fattori-altare.it.html

### 20. Moto Pareto B&B
- **id:** `31985758-9c97-429d-976e-fa29c10c02b7`
- **source:** onboarding
- **slug:** `moto-pareto-b-b-cairo-montenotte`
- **città:** Cairo Montenotte
- **indirizzo:** Localita Zoppetti 8 Monteacuto 15010 Com, 15010 Pareto AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/moto-pareto-b-b-cairo-montenotte
- **sito:** http://www.motopareto.com/
- **Google Maps:** https://maps.google.com/?cid=2580531852421265872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/moto-pareto-b-b-cairo-montenotte.it.html

### 21. Pensione Alpi
- **id:** `637eac7d-1075-468a-a677-7444316b99f4`
- **source:** onboarding
- **slug:** `pensione-alpi-cairo-montenotte`
- **città:** Cairo Montenotte
- **indirizzo:** Via Ville, 19, 17014 Cairo Montenotte SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-alpi-cairo-montenotte
- **sito:** https://pensione-alpi.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=5099485278668092946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-alpi-cairo-montenotte.it.html

### 22. Villa Eugenia
- **id:** `263cd8d1-dc22-4893-be66-a8cc12a1015f`
- **source:** onboarding
- **slug:** `villa-eugenia-cairo-montenotte`
- **città:** Cairo Montenotte
- **indirizzo:** Str. Santa Maria, 21, 17014 Cairo Montenotte SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-eugenia-cairo-montenotte
- **sito:** https://eugeniabedandbreakfast.com/
- **Google Maps:** https://maps.google.com/?cid=1868377176950991203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-eugenia-cairo-montenotte.it.html

### 23. Albergo Il Roseto Park Hotel Caivano
- **id:** `6112c4c4-3806-4fa4-9d81-b4ac8ffa861d`
- **source:** onboarding
- **slug:** `albergo-il-roseto-park-hotel-caivano-caivano`
- **città:** Caivano
- **indirizzo:** Via Sant'Arcangelo, 21, 80023 Caivano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-il-roseto-park-hotel-caivano-caivano
- **sito:** https://www.ilrosetoparkhotel.com/
- **Google Maps:** https://maps.google.com/?cid=15315685693481396137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-il-roseto-park-hotel-caivano-caivano.it.html

### 24. albergo silverado
- **id:** `b461b5b6-103a-418b-89d1-7d9444c9bba8`
- **source:** onboarding
- **slug:** `albergo-silverado-caivano`
- **città:** Caivano
- **indirizzo:** Via Bugnano, 59, 81030 Orta di Atella CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-silverado-caivano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9274011106293782757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-silverado-caivano.it.html

### 25. Da Rosa Resort Srl
- **id:** `81640588-00ae-46e6-be20-08fa8c5305a9`
- **source:** onboarding
- **slug:** `da-rosa-resort-srl-calabritto`
- **città:** Calabritto
- **indirizzo:** Via Santuario Materdomini, 10, 83040 Materdomini AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-rosa-resort-srl-calabritto
- **sito:** https://fioreit.cyou/da-rosa-resort-e1x4dn
- **Google Maps:** https://maps.google.com/?cid=1590788109476617550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-rosa-resort-srl-calabritto.it.html

### 26. Ristorante Albergo 7Bello
- **id:** `798c5fdc-1d80-4662-ad48-f33dedf06930`
- **source:** onboarding
- **slug:** `ristorante-albergo-7bello-calabritto`
- **città:** Calabritto
- **indirizzo:** C.so S. Alfonso, 46, 83040 Materdomini AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-7bello-calabritto
- **sito:** http://www.7bello.it/
- **Google Maps:** https://maps.google.com/?cid=18210979931681431729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-7bello-calabritto.it.html

### 27. Alla Stazion Locanda nelle Dolomiti Camere,Ristorante,Bar
- **id:** `c9cbeec9-bb7f-4ff6-9512-575770355a5c`
- **source:** onboarding
- **slug:** `alla-stazion-locanda-nelle-dolomiti-camere-risto-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Via Manzago, 7, 32044 Pieve di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-stazion-locanda-nelle-dolomiti-camere-risto-calalzo-di-cadore
- **sito:** http://www.allastazion.com/
- **Google Maps:** https://maps.google.com/?cid=16603091979354788135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-stazion-locanda-nelle-dolomiti-camere-risto-calalzo-di-cadore.it.html

### 28. B&B Dolomiti
- **id:** `c45c5fcb-313c-4160-846c-2d62802de86a`
- **source:** onboarding
- **slug:** `b-b-dolomiti-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Viale Marconi, 21, 32042 Calalzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dolomiti-calalzo-di-cadore
- **sito:** https://www.dolomitibb.it/
- **Google Maps:** https://maps.google.com/?cid=7010650166316632773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dolomiti-calalzo-di-cadore.it.html

### 29. B&B SognoInCadore
- **id:** `96862b1c-e233-475e-a572-38a2089233fe`
- **source:** onboarding
- **slug:** `b-b-sognoincadore-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Via S. Rocco, 35, 32040 Domegge di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sognoincadore-calalzo-di-cadore
- **sito:** https://www.sognoincadore.it/
- **Google Maps:** https://maps.google.com/?cid=10645799222372747343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sognoincadore-calalzo-di-cadore.it.html

### 30. C'era una volta un re
- **id:** `148f22ff-27a2-47b9-9306-cc0e8d661f5e`
- **source:** onboarding
- **slug:** `c-era-una-volta-un-re-calalzo-di-cadore`
- **città:** Calalzo di Cadore
- **indirizzo:** Via Nazionale, 25, 32042 Calalzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/c-era-una-volta-un-re-calalzo-di-cadore
- **sito:** https://www.ceraunavoltaunre.net/
- **Google Maps:** https://maps.google.com/?cid=1806051621828585890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/c-era-una-volta-un-re-calalzo-di-cadore.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

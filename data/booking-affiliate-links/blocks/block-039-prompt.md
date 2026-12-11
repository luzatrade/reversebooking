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

## Batch 039 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Villa Luca
- **id:** `fae6f02a-835a-4eb9-bb3c-1eb883ddabba`
- **source:** onboarding
- **slug:** `agriturismo-villa-luca-alcara-li-fusi`
- **città:** Alcara li Fusi
- **indirizzo:** Contrada Muti, 1, 98076 Sant'Agata di Militello ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-luca-alcara-li-fusi
- **sito:** http://www.agriturismovillaluca.com/
- **Google Maps:** https://maps.google.com/?cid=260208132556589647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-luca-alcara-li-fusi.it.html

### 2. Giardino di Sicilia
- **id:** `0387b66a-3099-4cf7-a3f1-85f9b800b3ca`
- **source:** onboarding
- **slug:** `giardino-di-sicilia-alcara-li-fusi`
- **città:** Alcara li Fusi
- **indirizzo:** Contrada Contura, 98076 Sant'Agata di Militello ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardino-di-sicilia-alcara-li-fusi
- **sito:** http://www.giardinodisicilia.com/
- **Google Maps:** https://maps.google.com/?cid=18100721729821404208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardino-di-sicilia-alcara-li-fusi.it.html

### 3. L'Antica Quercia B&B
- **id:** `a740cdc0-8f1c-4049-b53e-abcad9faf758`
- **source:** onboarding
- **slug:** `l-antica-quercia-b-b-alcara-li-fusi`
- **città:** Alcara li Fusi
- **indirizzo:** Contrada Colamarco snc, 98070 Castelll'Umberto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antica-quercia-b-b-alcara-li-fusi
- **sito:** https://vilait.cyou/antica-quercia-oy3b1m
- **Google Maps:** https://maps.google.com/?cid=2347650962889854818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antica-quercia-b-b-alcara-li-fusi.it.html

### 4. Nebrodi Agrivillage Bianca Sole Mia
- **id:** `122cc5b3-2545-484a-b003-fd7216901aa3`
- **source:** onboarding
- **slug:** `nebrodi-agrivillage-bianca-sole-mia-alcara-li-fusi`
- **città:** Alcara li Fusi
- **indirizzo:** Contrada Grazia, 98070 Alcara li Fusi ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nebrodi-agrivillage-bianca-sole-mia-alcara-li-fusi
- **sito:** https://www.nebrodiagrivillage.it/
- **Google Maps:** https://maps.google.com/?cid=6989503421449855930&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nebrodi-agrivillage-bianca-sole-mia-alcara-li-fusi.it.html

### 5. Bed and Breakfast Il Grappolo
- **id:** `993ba1ca-c7f8-44de-aa7a-a4eb9775ac43`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-grappolo-aldeno`
- **città:** Aldeno
- **indirizzo:** Piazza Giovanni Segantini, 7, 38060 Aldeno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-grappolo-aldeno
- **sito:** http://www.ilgrappolodialdeno.it/
- **Google Maps:** https://maps.google.com/?cid=6923481126541916826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-grappolo-aldeno.it.html

### 6. Hotel Montana
- **id:** `be25df6a-01a5-4851-baa5-dc5e8623728b`
- **source:** onboarding
- **slug:** `hotel-montana-aldeno`
- **città:** Aldeno
- **indirizzo:** Strada di Vason, 70, 38123 Vason TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-montana-aldeno
- **sito:** http://www.hotelmontana.it/
- **Google Maps:** https://maps.google.com/?cid=12241969677730905334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-montana-aldeno.it.html

### 7. Hotel Monte Bondone
- **id:** `f9a98008-f309-44a4-a5b8-8e8981962372`
- **source:** onboarding
- **slug:** `hotel-monte-bondone-aldeno`
- **città:** Aldeno
- **indirizzo:** Via dei Falchi, 19, 38123 Vaneze TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monte-bondone-aldeno
- **sito:** http://www.hotelmontebondone.it/
- **Google Maps:** https://maps.google.com/?cid=631762161483497187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monte-bondone-aldeno.it.html

### 8. Agriturismo Thomaserhof
- **id:** `275a1711-95d4-4b5a-a651-b28f902c3313`
- **source:** onboarding
- **slug:** `agriturismo-thomaserhof-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** 39040 Stadt BZ, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-thomaserhof-aldino-aldein
- **sito:** http://www.thomaserhof.it/
- **Google Maps:** https://maps.google.com/?cid=5289476406823152171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-thomaserhof-aldino-aldein.it.html

### 9. Albergo Gasthof zur Mühle | Ristorante Pizzeria
- **id:** `f5f4af3b-f93a-4f9b-9be3-a8fc74fac603`
- **source:** onboarding
- **slug:** `albergo-gasthof-zur-muhle-ristorante-pizzeria-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Via degli Olmi, 4, 39040 Ora BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-gasthof-zur-muhle-ristorante-pizzeria-aldino-aldein
- **sito:** https://www.zur-muhle.it/
- **Google Maps:** https://maps.google.com/?cid=11026081348354362041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-gasthof-zur-muhle-ristorante-pizzeria-aldino-aldein.it.html

### 10. Albergo Genzianella
- **id:** `64424145-07ef-44f3-af4b-d8ad24678525`
- **source:** onboarding
- **slug:** `albergo-genzianella-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Via Dolomiti, 3, 39040 San Lugano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-genzianella-aldino-aldein
- **sito:** http://www.genzianella-sanlugano.it/
- **Google Maps:** https://maps.google.com/?cid=12407717265376361242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-genzianella-aldino-aldein.it.html

### 11. Albergo Krone
- **id:** `c90dee04-c548-47a7-b9d3-57f06ec9b691`
- **source:** onboarding
- **slug:** `albergo-krone-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Dorf - Paese, 4, 39040 Aldino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-krone-aldino-aldein
- **sito:** https://www.gasthof-krone.com/?utm_source=my-business&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=12625919563314937913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-krone-aldino-aldein.it.html

### 12. Albergo Rosa
- **id:** `5b86c4c9-b72e-49cf-ad3f-f99ff0135209`
- **source:** onboarding
- **slug:** `albergo-rosa-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Piazza Diobono, 1, 39040 San Lugano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-rosa-aldino-aldein
- **sito:** http://www.hotel-rose.it/
- **Google Maps:** https://maps.google.com/?cid=5207951564246366614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-rosa-aldino-aldein.it.html

### 13. Albergo Schönblick
- **id:** `56326659-410d-4031-adab-a3aee9450ae1`
- **source:** onboarding
- **slug:** `albergo-schonblick-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Via Wildeich, 14, 39040 Aldino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-schonblick-aldino-aldein
- **sito:** https://www.schoenblick-aldein.com/
- **Google Maps:** https://maps.google.com/?cid=1431915607497145120&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-schonblick-aldino-aldein.it.html

### 14. ALBERGO STELLA - STERN
- **id:** `d013bbed-2244-4230-b1f3-1c5391cb28a3`
- **source:** onboarding
- **slug:** `albergo-stella-stern-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Via Centro, 18, 39050 Nova Ponente BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-stella-stern-aldino-aldein
- **sito:** http://www.hotel-stern.it/
- **Google Maps:** https://maps.google.com/?cid=6811526094518544417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-stella-stern-aldino-aldein.it.html

### 15. berghoferin
- **id:** `32e81cc2-0927-4282-adfc-04218b75e40c`
- **source:** onboarding
- **slug:** `berghoferin-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Redagno di Sopra, 54, 39040 Redagno, Aldino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/berghoferin-aldino-aldein
- **sito:** http://www.berghoferin.it/
- **Google Maps:** https://maps.google.com/?cid=4895974010459455036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/berghoferin-aldino-aldein.it.html

### 16. Gasthof Ebner Pfiffikus
- **id:** `ccfb17be-5d2f-4674-bd0c-0bb95116a3e8`
- **source:** onboarding
- **slug:** `gasthof-ebner-pfiffikus-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** 26 Dorf, 39040 Aldino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-ebner-pfiffikus-aldino-aldein
- **sito:** https://www.gasthaus-pfiffikus.com/
- **Google Maps:** https://maps.google.com/?cid=14653533264183795287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-ebner-pfiffikus-aldino-aldein.it.html

### 17. Gasthof/Albergo Rössl
- **id:** `9e3acd17-2d1b-499b-8085-67297c5b8838`
- **source:** onboarding
- **slug:** `gasthof-albergo-rossl-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Via Centro, 2, 39050 Nova Ponente BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-albergo-rossl-aldino-aldein
- **sito:** http://www.gasthof-roessl.com/
- **Google Maps:** https://maps.google.com/?cid=15994605982822974259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-albergo-rossl-aldino-aldein.it.html

### 18. Hotel Albero Verde
- **id:** `699e02ad-154c-4628-9c86-e9fca6fb37d5`
- **source:** onboarding
- **slug:** `hotel-albero-verde-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Via Pietralba, 82, 39055 Laives BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albero-verde-aldino-aldein
- **sito:** http://www.hotel-gruenerbaum.com/
- **Google Maps:** https://maps.google.com/?cid=17039572290181354159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albero-verde-aldino-aldein.it.html

### 19. Hotel Leonard
- **id:** `980db16f-dca1-406a-a8e6-e1149ae09f15`
- **source:** onboarding
- **slug:** `hotel-leonard-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Località Pietralba, 4, 39050 Nova Ponente BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-leonard-aldino-aldein
- **sito:** https://www.weissenstein-pietralba.com/
- **Google Maps:** https://maps.google.com/?cid=13463142089767251236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-leonard-aldino-aldein.it.html

### 20. Hotel Restaurant Brückenwirt Al Ponte
- **id:** `ec4cceca-38eb-4e3a-b351-e9cb2cae74e5`
- **source:** onboarding
- **slug:** `hotel-restaurant-bruckenwirt-al-ponte-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Dolomitenstraße, Kalditsch Doladizza, 16 A, 39040 Montagna BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-restaurant-bruckenwirt-al-ponte-aldino-aldein
- **sito:** http://www.hotelbrueckenwirt.com/
- **Google Maps:** https://maps.google.com/?cid=2947243761205124049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-restaurant-bruckenwirt-al-ponte-aldino-aldein.it.html

### 21. Hotel zur Post - Vincenzo Degasperi
- **id:** `d2da6b53-85a4-4d37-b12d-7776c332100c`
- **source:** onboarding
- **slug:** `hotel-zur-post-vincenzo-degasperi-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Largo Municipio, 29, 39044 Egna BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-zur-post-vincenzo-degasperi-aldino-aldein
- **sito:** https://hotel-zurpost.vincenzo-degasperi.it/?s
- **Google Maps:** https://maps.google.com/?cid=15579468343242565929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-zur-post-vincenzo-degasperi-aldino-aldein.it.html

### 22. Koflhof
- **id:** `71462f37-151e-48ba-9c5c-42b509954e46`
- **source:** onboarding
- **slug:** `koflhof-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Eich Kofl, 4, 39040 Aldino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/koflhof-aldino-aldein
- **sito:** http://www.koflhof.com/
- **Google Maps:** https://maps.google.com/?cid=14416902670895247637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/koflhof-aldino-aldein.it.html

### 23. Panoramahotel Obkircher
- **id:** `f805fa67-859b-4452-a099-84147e9d1c7f`
- **source:** onboarding
- **slug:** `panoramahotel-obkircher-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Platzviertel, 6, 39050 Deutschnofen, Autonome Provinz Bozen - Südtirol
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/panoramahotel-obkircher-aldino-aldein
- **sito:** https://www.hotelobkircher.it/
- **Google Maps:** https://maps.google.com/?cid=1841415744311541930&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/panoramahotel-obkircher-aldino-aldein.it.html

### 24. Pension Stern
- **id:** `ea1734ca-8574-4d37-94c8-7317398c3b49`
- **source:** onboarding
- **slug:** `pension-stern-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Dorf 30, 39040 Aldino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-stern-aldino-aldein
- **sito:** http://www.pension-stern.it/
- **Google Maps:** https://maps.google.com/?cid=11041044596851715962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-stern-aldino-aldein.it.html

### 25. Rasterhof
- **id:** `92c9dc8e-9a7b-4039-9390-cccf6db57d79`
- **source:** onboarding
- **slug:** `rasterhof-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Localita' Mitterstrich, 2, 39040 Aldino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rasterhof-aldino-aldein
- **sito:** http://www.rasterhof.it/
- **Google Maps:** https://maps.google.com/?cid=14446272437776077035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rasterhof-aldino-aldein.it.html

### 26. Residence Hof Am Keller
- **id:** `a0af5f04-4f05-4b28-a6e5-e7e18e1c7b56`
- **source:** onboarding
- **slug:** `residence-hof-am-keller-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Via Pinzano, 15, 39040 Montagna sulla Strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-hof-am-keller-aldino-aldein
- **sito:** http://www.hofamkeller.it/
- **Google Maps:** https://maps.google.com/?cid=4469339981217204870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-hof-am-keller-aldino-aldein.it.html

### 27. Ristorante Hotel Andreas Hofer
- **id:** `6ea7dc8a-ec5a-4e4e-815a-2b3251cb5e29`
- **source:** onboarding
- **slug:** `ristorante-hotel-andreas-hofer-aldino-aldein`
- **città:** Aldino/Aldein
- **indirizzo:** Via Vecchie Fondamenta, 21/23, 39044 Egna BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-andreas-hofer-aldino-aldein
- **sito:** http://www.hotelandreashofer.com/
- **Google Maps:** https://maps.google.com/?cid=6378340706477977074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-andreas-hofer-aldino-aldein.it.html

### 28. ABAS - Ristorante, pizzeria, affittacamere
- **id:** `0e306765-0246-4c84-b781-81da51a0572e`
- **source:** onboarding
- **slug:** `abas-ristorante-pizzeria-affittacamere-ales`
- **città:** Ales
- **indirizzo:** Corso Cattedrale, 62, 09091 Ales OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abas-ristorante-pizzeria-affittacamere-ales
- **sito:** http://abas.sardegna.it/
- **Google Maps:** https://maps.google.com/?cid=5915885502306796269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abas-ristorante-pizzeria-affittacamere-ales.it.html

### 29. B&B Daddanca
- **id:** `da43e886-8b2d-495b-94aa-fad9a479f6b1`
- **source:** onboarding
- **slug:** `b-b-daddanca-ales`
- **città:** Ales
- **indirizzo:** Via Funtana Bella, 14, 09091 Ales OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-daddanca-ales
- **sito:** http://bebdaddanca.it/
- **Google Maps:** https://maps.google.com/?cid=4143056285581614677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-daddanca-ales.it.html

### 30. B&B di Luisa Ledda
- **id:** `fe709954-b259-4117-ae9a-ee3745ef7df5`
- **source:** onboarding
- **slug:** `b-b-di-luisa-ledda-ales`
- **città:** Ales
- **indirizzo:** Vico Terzo, Corso Cattedrale, 3, 09091 Ales OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-di-luisa-ledda-ales
- **sito:** https://globostay.com/bnb-di-luisa-ledda-ales
- **Google Maps:** https://maps.google.com/?cid=3579469317026922617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-di-luisa-ledda-ales.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

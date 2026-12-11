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

## Batch 353 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&b Antica Dimora
- **id:** `1a966072-898d-4161-ae60-2933b5cfdc80`
- **source:** onboarding
- **slug:** `b-b-antica-dimora-chiaromonte`
- **città:** Chiaromonte
- **indirizzo:** Piazza Garibaldi, 37, 85032 Chiaromonte PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antica-dimora-chiaromonte
- **sito:** http://b-b-antica-dimora.org.es/
- **Google Maps:** https://maps.google.com/?cid=16118941092921827476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antica-dimora-chiaromonte.it.html

### 2. B&B Casa Miraglia
- **id:** `b2f0e502-682c-42d4-9f8f-c77b466cebcb`
- **source:** onboarding
- **slug:** `b-b-casa-miraglia-chiaromonte`
- **città:** Chiaromonte
- **indirizzo:** Via di Giura Giovanni, 20, 85032 Chiaromonte PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-miraglia-chiaromonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13100060892677813499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-miraglia-chiaromonte.it.html

### 3. B&B Siris Affittacamere
- **id:** `7e159179-b7ea-4a80-ac34-f9430c893252`
- **source:** onboarding
- **slug:** `b-b-siris-affittacamere-chiaromonte`
- **città:** Chiaromonte
- **indirizzo:** Contrada Pietrapica, 85032 Chiaromonte PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-siris-affittacamere-chiaromonte
- **sito:** https://bbsirisaffittacamere.it/
- **Google Maps:** https://maps.google.com/?cid=14047130143469384860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-siris-affittacamere-chiaromonte.it.html

### 4. B&B La Terrazza
- **id:** `42e0ea5d-fbd8-4579-a430-fb212bdef0c9`
- **source:** onboarding
- **slug:** `b-b-la-terrazza-chiavari`
- **città:** Chiavari
- **indirizzo:** Via Martiri della Liberazione, 139, 16043 Chiavari GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terrazza-chiavari
- **sito:** http://www.bb-laterrazza.it/
- **Google Maps:** https://maps.google.com/?cid=5807353826545315092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terrazza-chiavari.it.html

### 5. Grand Hotel Torre Fara
- **id:** `47831b58-a388-48a6-98c2-57b0e2e7e312`
- **source:** onboarding
- **slug:** `grand-hotel-torre-fara-chiavari`
- **città:** Chiavari
- **indirizzo:** Via Preli, 15, 16043 Chiavari GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-torre-fara-chiavari
- **sito:** http://www.grandhoteltorrefara.com/
- **Google Maps:** https://maps.google.com/?cid=4709880971583308164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-torre-fara-chiavari.it.html

### 6. Hotel & Garden
- **id:** `382a09d0-1604-46f4-8594-425407d4b6f5`
- **source:** onboarding
- **slug:** `hotel-garden-chiavari`
- **città:** Chiavari
- **indirizzo:** Piazza Leonardi, 10, 16043 Chiavari GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garden-chiavari
- **sito:** https://bnbit.cyou/garden-villa-704kxv
- **Google Maps:** https://maps.google.com/?cid=2222156292088195135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garden-chiavari.it.html

### 7. Hotel dell'Orto
- **id:** `7b901e96-0e83-4d69-a304-ea5d483e749a`
- **source:** onboarding
- **slug:** `hotel-dell-orto-chiavari`
- **città:** Chiavari
- **indirizzo:** Piazza Nostra Signora dell'Orto, 3, 16043 Chiavari GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dell-orto-chiavari
- **sito:** https://www.hoteldellortochiavari.com/it
- **Google Maps:** https://maps.google.com/?cid=2771100336685431980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dell-orto-chiavari.it.html

### 8. Hotel Doria in chiusura per CAMBIO GESTIONE
- **id:** `e9f4813c-e499-4c06-86a1-4f0687ae17dc`
- **source:** onboarding
- **slug:** `hotel-doria-in-chiusura-per-cambio-gestione-chiavari`
- **città:** Chiavari
- **indirizzo:** Piazza Leonardi, 10, 16043 Chiavari GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-doria-in-chiusura-per-cambio-gestione-chiavari
- **sito:** https://www.hoteldoriachiavari.it/
- **Google Maps:** https://maps.google.com/?cid=8000289518450720211&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-doria-in-chiusura-per-cambio-gestione-chiavari.it.html

### 9. Hotel Ferrari
- **id:** `e8d8de34-190e-4567-86d6-9f812bf83360`
- **source:** onboarding
- **slug:** `hotel-ferrari-chiavari`
- **città:** Chiavari
- **indirizzo:** Corso De Michiel, 57, 16043 Chiavari GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ferrari-chiavari
- **sito:** http://www.albergoferrari.com/
- **Google Maps:** https://maps.google.com/?cid=17442312046300444141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ferrari-chiavari.it.html

### 10. AFFITTACAMERE VALCHIAVENNA
- **id:** `060e6478-8cb5-4928-9d75-07ca859d9af9`
- **source:** onboarding
- **slug:** `affittacamere-valchiavenna-chiavenna`
- **città:** Chiavenna
- **indirizzo:** Mese, Via Roma, 15, 23020 Chiavenna SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-valchiavenna-chiavenna
- **sito:** https://www.bbvalchiavenna.it/
- **Google Maps:** https://maps.google.com/?cid=14341069480605571295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-valchiavenna-chiavenna.it.html

### 11. B&B Cascina Brunod
- **id:** `2c81da87-480a-49ea-b50f-5859fccd8887`
- **source:** onboarding
- **slug:** `b-b-cascina-brunod-chiaverano`
- **città:** Chiaverano
- **indirizzo:** Località Pertietto, 5, 10010 Chiaverano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-brunod-chiaverano
- **sito:** http://cascina.brunod.com/
- **Google Maps:** https://maps.google.com/?cid=8736224381620519505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-brunod-chiaverano.it.html

### 12. Relais Castello San Giuseppe a Chiaverano
- **id:** `e25d9bc2-1d7d-456c-95f8-63bf49263f9a`
- **source:** onboarding
- **slug:** `relais-castello-san-giuseppe-a-chiaverano-chiaverano`
- **città:** Chiaverano
- **indirizzo:** 10010 Chiaverano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-castello-san-giuseppe-a-chiaverano-chiaverano
- **sito:** http://www.castellosangiuseppe.com/
- **Google Maps:** https://maps.google.com/?cid=12884492334668471841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-castello-san-giuseppe-a-chiaverano-chiaverano.it.html

### 13. LondonHouse Chicago, Curio Collection by Hilton
- **id:** `f00cbe76-aeff-4977-b7a6-c3403e13c56c`
- **source:** onboarding
- **slug:** `londonhouse-chicago-curio-collection-by-hilton-chicago-2`
- **città:** Chicago
- **indirizzo:** 85 E Wacker Dr, Chicago, IL 60601
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/londonhouse-chicago-curio-collection-by-hilton-chicago-2
- **sito:** https://www.hilton.com/en/hotels/chilhqq-londonhouse-chicago/?SEO_id=GMB-AMER-QQ-CHILHQQ
- **Google Maps:** https://maps.google.com/?cid=9615213863005178521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/londonhouse-chicago-curio-collection-by-hilton-chicago-2.it.html

### 14. The Langham, Chicago
- **id:** `e65fdd54-3789-409f-90f7-4db35bda5156`
- **source:** onboarding
- **slug:** `the-langham-chicago-chicago-2`
- **città:** Chicago
- **indirizzo:** 330 N Wabash Ave, Chicago, IL 60611
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-langham-chicago-chicago-2
- **sito:** https://www.langhamhotels.com/en/the-langham/chicago/?utm_campaign=tlchi&utm_medium=organic+&utm_source=yext&utm_content=na&utm_id=google_hotel_ads_profile_en_20220628&y_source=1_MTAwNjI1OTUtNzE1LWxvY2F0aW9uLndlYnNpdGU%3D
- **Google Maps:** https://maps.google.com/?cid=3772270670892444435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-langham-chicago-chicago-2.it.html

### 15. Agriturismo del Florario
- **id:** `c81f89b6-1580-4e13-9f98-8652ffd84935`
- **source:** onboarding
- **slug:** `agriturismo-del-florario-chieri`
- **città:** Chieri
- **indirizzo:** Str. della Giardina, 10023 Chieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-del-florario-chieri
- **sito:** http://www.florario.it/
- **Google Maps:** https://maps.google.com/?cid=4161216208201887873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-del-florario-chieri.it.html

### 16. Agriturismo La Vijà
- **id:** `85ed799d-12a4-4dd1-a65b-9dea03cbfbea`
- **source:** onboarding
- **slug:** `agriturismo-la-vija-chieri`
- **città:** Chieri
- **indirizzo:** Str. Tetti Lusso, 8, 10023 Chieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-vija-chieri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5202692708909171823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-vija-chieri.it.html

### 17. Hotel La Maddalena
- **id:** `4f037df5-641a-44f0-82c9-9f9f2c93fd1b`
- **source:** onboarding
- **slug:** `hotel-la-maddalena-chieri`
- **città:** Chieri
- **indirizzo:** Via Beppe Fenoglio, 4, 10023 Chieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-maddalena-chieri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11419696060773688310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-maddalena-chieri.it.html

### 18. Marconi Apartment
- **id:** `5b60c25e-920d-44a7-b8b6-8611947d1eb9`
- **source:** onboarding
- **slug:** `marconi-apartment-chieri`
- **città:** Chieri
- **indirizzo:** Via Guglielmo Marconi, 9, 10023 Chieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marconi-apartment-chieri
- **sito:** https://www.booking.com/Share-SDXmqs
- **Google Maps:** https://maps.google.com/?cid=574834208237732438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marconi-apartment-chieri.it.html

### 19. PUNTO DI VISTA - Bed and Breakfast
- **id:** `cdeb55da-c408-4733-8857-8ee526e7a158`
- **source:** onboarding
- **slug:** `punto-di-vista-bed-and-breakfast-chieri`
- **città:** Chieri
- **indirizzo:** Str. Turriglie, 33, 10023 Chieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/punto-di-vista-bed-and-breakfast-chieri
- **sito:** http://www.puntodivista-bb.com/
- **Google Maps:** https://maps.google.com/?cid=10861309686499436817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/punto-di-vista-bed-and-breakfast-chieri.it.html

### 20. Rosatea B&B
- **id:** `523d59fd-1705-4e0f-af71-cb9c92a2dba9`
- **source:** onboarding
- **slug:** `rosatea-b-b-chieri`
- **città:** Chieri
- **indirizzo:** Str. della Rosa, 53, 10023 Chieri TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosatea-b-b-chieri
- **sito:** http://www.rosatea-bedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=8093136447475638831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosatea-b-b-chieri.it.html

### 21. Da Beppe Hotel Ristorante Bar
- **id:** `6d76222e-c069-4760-a9d5-fdb8f9a7e96c`
- **source:** onboarding
- **slug:** `da-beppe-hotel-ristorante-bar-altopascio`
- **città:** Chiesina Uzzanese
- **indirizzo:** Via Vittorio Veneto, 27, 51013 Chiesina Uzzanese PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-beppe-hotel-ristorante-bar-altopascio
- **sito:** http://www.hoteldabeppe.it/
- **Google Maps:** https://maps.google.com/?cid=4198943999503747370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-beppe-hotel-ristorante-bar-altopascio.it.html

### 22. Motel Parco delle Rose
- **id:** `e8d632bd-aff7-49d2-be79-c02696f53245`
- **source:** onboarding
- **slug:** `motel-parco-delle-rose-altopascio`
- **città:** Chiesina Uzzanese
- **indirizzo:** Via Privata delle Rose, 4, 51013 Chiesina Uzzanese PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-parco-delle-rose-altopascio
- **sito:** https://www.motelparcodellerose.net/
- **Google Maps:** https://maps.google.com/?cid=1568245561225650388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-parco-delle-rose-altopascio.it.html

### 23. Agriturismo Il Quadrifoglio
- **id:** `e4689433-5d37-4a37-af0a-a0b94bd5a61d`
- **source:** onboarding
- **slug:** `agriturismo-il-quadrifoglio-chieti`
- **città:** Chieti
- **indirizzo:** Str. Licini, 22, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-quadrifoglio-chieti
- **sito:** http://www.agriturismoilquadrifoglio.com/
- **Google Maps:** https://maps.google.com/?cid=16997078904941765914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-quadrifoglio-chieti.it.html

### 24. Albergo degli Amici
- **id:** `80bde8a8-313e-43b3-a5a2-aca101b8454a`
- **source:** onboarding
- **slug:** `albergo-degli-amici-chieti`
- **città:** Chieti
- **indirizzo:** Via Colle dell'Ara, 3, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-degli-amici-chieti
- **sito:** http://www.albergodegliamici.it/
- **Google Maps:** https://maps.google.com/?cid=7492309219264642271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-degli-amici-chieti.it.html

### 25. ANTICO BORGO
- **id:** `43377f1c-78ab-445d-a8e3-6993747126dc`
- **source:** onboarding
- **slug:** `antico-borgo-chieti`
- **città:** Chieti
- **indirizzo:** Vico Monaco La Valletta, 1, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-borgo-chieti
- **sito:** http://www.anticoborgochieti.it/
- **Google Maps:** https://maps.google.com/?cid=12073612064604822797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-borgo-chieti.it.html

### 26. B&B Abruzzo Mare e Monti Chieti
- **id:** `8ca6a32b-2349-4848-9327-baf2fd36389c`
- **source:** onboarding
- **slug:** `b-b-abruzzo-mare-e-monti-chieti-chieti`
- **città:** Chieti
- **indirizzo:** Str. di Colle Marconi, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-abruzzo-mare-e-monti-chieti-chieti
- **sito:** https://mare-monti.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=2923167223167419507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-abruzzo-mare-e-monti-chieti-chieti.it.html

### 27. B&B Casa Madè
- **id:** `c7ccc5e4-4768-42e6-b7d0-9997d3ef6e74`
- **source:** onboarding
- **slug:** `b-b-casa-made-chieti`
- **città:** Chieti
- **indirizzo:** Viale B. Croce, 444, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-made-chieti
- **sito:** https://bebmade.wixsite.com/bebmade
- **Google Maps:** https://maps.google.com/?cid=11700851449630887613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-made-chieti.it.html

### 28. B&B Civico35
- **id:** `e57fb88b-5511-458a-bae7-a796b9f64515`
- **source:** onboarding
- **slug:** `b-b-civico35-chieti`
- **città:** Chieti
- **indirizzo:** Via Giuseppe Maria Mazzetti, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-civico35-chieti
- **sito:** https://bandbcivico35.top/
- **Google Maps:** https://maps.google.com/?cid=5166270583722815096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-civico35-chieti.it.html

### 29. B&B da Giusy
- **id:** `87f76789-2695-41f6-84e8-823ee90d53b6`
- **source:** onboarding
- **slug:** `b-b-da-giusy-chieti`
- **città:** Chieti
- **indirizzo:** Via Penne, 75, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-giusy-chieti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12230142114626629428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-giusy-chieti.it.html

### 30. B&B Il Sogno
- **id:** `bbf97365-69b3-434d-baa1-aa9f6de3865f`
- **source:** onboarding
- **slug:** `b-b-il-sogno-alanno`
- **città:** Chieti
- **indirizzo:** Via Sopportico, Via Educandato, 8, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-sogno-alanno
- **sito:** https://beb.it/ilsognochieti
- **Google Maps:** https://maps.google.com/?cid=18422359605112825623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-sogno-alanno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

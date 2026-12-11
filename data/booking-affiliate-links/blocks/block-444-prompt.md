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

## Batch 444 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Griso Collection
- **id:** `19d09195-4aee-484b-a5c8-3fc714826591`
- **source:** onboarding
- **slug:** `hotel-griso-collection-malgrate`
- **città:** Malgrate
- **indirizzo:** Viale Italia, 24, 23864 Malgrate LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-griso-collection-malgrate
- **sito:** http://www.griso.info/
- **Google Maps:** https://maps.google.com/?cid=17230093786748960435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-griso-collection-malgrate.it.html

### 2. Hotel Palace Savuto
- **id:** `f9b0e609-1db9-47e5-9362-03f8aee73562`
- **source:** onboarding
- **slug:** `hotel-palace-savuto-malito`
- **città:** Malito
- **indirizzo:** Contrada Cumbera, 87030 Malito CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-savuto-malito
- **sito:** http://www.hotelpalacesavuto.it/
- **Google Maps:** https://maps.google.com/?cid=12994701457997082898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-savuto-malito.it.html

### 3. B&B Mansarda Pascoli
- **id:** `12c920bf-70d5-4a66-9646-cbd662c14aa4`
- **source:** onboarding
- **slug:** `b-b-mansarda-pascoli-malnate`
- **città:** Malnate
- **indirizzo:** Via Pascoli, 3, 21046 Malnate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mansarda-pascoli-malnate
- **sito:** https://www.bebmansardapascoli.it/
- **Google Maps:** https://maps.google.com/?cid=11491077278138849412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mansarda-pascoli-malnate.it.html

### 4. Ca' Rosa B&B
- **id:** `f2a7afe3-bfb1-43b8-a274-11a54afb486f`
- **source:** onboarding
- **slug:** `ca-rosa-b-b-albiolo`
- **città:** Malnate
- **indirizzo:** Via Ischia, 9, 21046 Malnate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-rosa-b-b-albiolo
- **sito:** http://www.carosabnb.it/
- **Google Maps:** https://maps.google.com/?cid=4990629634671804508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-rosa-b-b-albiolo.it.html

### 5. La casa dei pini
- **id:** `5e562b1f-ca93-40cd-bb19-870dec9399a9`
- **source:** onboarding
- **slug:** `la-casa-dei-pini-malnate`
- **città:** Malnate
- **indirizzo:** Via Cavalier A.Brusa, 37 37, 21046 Malnate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-pini-malnate
- **sito:** https://www.booking.com/hotel/it/la-casa-dei-pini-malnate.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=6133171775174073914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-pini-malnate.it.html

### 6. Hotel Albergo al Sole
- **id:** `dbc907a9-0636-4d72-a622-0f6a3e87453a`
- **source:** onboarding
- **slug:** `hotel-albergo-al-sole-malo`
- **città:** Malo
- **indirizzo:** Via S. Giovanni, 47, 36034 Malo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-al-sole-malo
- **sito:** http://www.albergoalsolemalo.it/
- **Google Maps:** https://maps.google.com/?cid=7287621217119138489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-al-sole-malo.it.html

### 7. Hotel Ristorante Villa I Pini
- **id:** `98fd1bec-11ed-47fe-b0e9-5067bcd0e25a`
- **source:** onboarding
- **slug:** `hotel-ristorante-villa-i-pini-malo`
- **città:** Malo
- **indirizzo:** Via Schio, 77, 36034 Malo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-villa-i-pini-malo
- **sito:** http://villaipini.com/
- **Google Maps:** https://maps.google.com/?cid=6930873897591258072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-villa-i-pini-malo.it.html

### 8. Le Andrianelle Ristorante - Hotel
- **id:** `055a737b-b60d-499d-8b6a-ec4151f22eb7`
- **source:** onboarding
- **slug:** `le-andrianelle-ristorante-hotel-malo`
- **città:** Malo
- **indirizzo:** Via Loggia, 10, 36034 Malo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-andrianelle-ristorante-hotel-malo
- **sito:** http://www.leandrianelle.it/
- **Google Maps:** https://maps.google.com/?cid=2077090144419886344&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-andrianelle-ristorante-hotel-malo.it.html

### 9. Albergo Ristorante Pizzeria Eternità
- **id:** `5d59c896-9715-4573-a4ac-21961791b07c`
- **source:** onboarding
- **slug:** `albergo-ristorante-pizzeria-eternita-malonno`
- **città:** Malonno
- **indirizzo:** Via Nazionale, 45, 25040 Malonno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-pizzeria-eternita-malonno
- **sito:** https://www.hoteleternita.com/
- **Google Maps:** https://maps.google.com/?cid=12029314352979255710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-pizzeria-eternita-malonno.it.html

### 10. B&B Il Pettirosso
- **id:** `5e804821-f71a-472b-8a20-5249bae7549e`
- **source:** onboarding
- **slug:** `b-b-il-pettirosso-malonno`
- **città:** Malonno
- **indirizzo:** Via Guglielmo Marconi, 25, 25040 Malonno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-pettirosso-malonno
- **sito:** https://francescastraveltips.com/b-amp-b-il-pettirosso-italy
- **Google Maps:** https://maps.google.com/?cid=13233447962730963908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-pettirosso-malonno.it.html

### 11. La Via Camuna
- **id:** `2dddf84f-c983-4407-ac60-280946e0f199`
- **source:** onboarding
- **slug:** `la-via-camuna-malonno`
- **città:** Malonno
- **indirizzo:** Via Molbeno, 70, 25040 Malonno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-via-camuna-malonno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15794239421064528448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-via-camuna-malonno.it.html

### 12. B&B Alveare di Rita
- **id:** `c0761bc1-bc7b-42cd-9a18-6e8dbdb3c3f6`
- **source:** onboarding
- **slug:** `b-b-alveare-di-rita-ancarano`
- **città:** Maltignano
- **indirizzo:** Via Mediana Inferiore, 19, 63085 Maltignano AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alveare-di-rita-ancarano
- **sito:** http://www.alvearedirita.it/
- **Google Maps:** https://maps.google.com/?cid=15151110957177224307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alveare-di-rita-ancarano.it.html

### 13. L’ Arco dei Sogni
- **id:** `a8b9e0fc-1d22-4663-bd03-0aae081baed4`
- **source:** onboarding
- **slug:** `l-arco-dei-sogni-castiglione-di-sicilia`
- **città:** Malvagna
- **indirizzo:** Via Posta Vecchia, 1, 98030 Malvagna ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-arco-dei-sogni-castiglione-di-sicilia
- **sito:** http://www.arcodeisogni.com/
- **Google Maps:** https://maps.google.com/?cid=11755255454692210349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-arco-dei-sogni-castiglione-di-sicilia.it.html

### 14. Terme di Saturnia Natural SPA & Golf Resort
- **id:** `b452022a-5aef-4d04-afcf-bdfcd22cb0d0`
- **source:** onboarding
- **slug:** `terme-di-saturnia-natural-spa-golf-resort-manciano`
- **città:** Manciano
- **indirizzo:** Località Follonata, Saturnia, 58014 Manciano (GR), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terme-di-saturnia-natural-spa-golf-resort-manciano
- **sito:** https://www.termedisaturnia.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Terme%20di%20Saturnia%20Natural%20SPA%20%26%20Golf%20Resort%2042.657512%2011.515934
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terme-di-saturnia-natural-spa-golf-resort-manciano.it.html

### 15. B&B Mitzixeddas
- **id:** `6b791622-5574-4531-9666-29c7dd3f5c98`
- **source:** onboarding
- **slug:** `b-b-mitzixeddas-assolo`
- **città:** Mandas
- **indirizzo:** Via Lamarmora, 1, 09040 Mandas CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mitzixeddas-assolo
- **sito:** http://bnb-mitzixeddas.com.es/
- **Google Maps:** https://maps.google.com/?cid=7536536741557543650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mitzixeddas-assolo.it.html

### 16. Albergo Garden
- **id:** `c1340989-7e65-4c14-8bc1-c4560fbccad3`
- **source:** onboarding
- **slug:** `albergo-garden-mandatoriccio`
- **città:** Mandatoriccio
- **indirizzo:** Via Nazionale, 135, 87060 Mandatoriccio CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-garden-mandatoriccio
- **sito:** http://hotelgardencalabria.com/
- **Google Maps:** https://maps.google.com/?cid=2506454911395748559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-garden-mandatoriccio.it.html

### 17. Hotel Costa dello Ionio
- **id:** `862c8228-aecd-4d33-bfbc-3f917c25756e`
- **source:** onboarding
- **slug:** `hotel-costa-dello-ionio-mandatoriccio`
- **città:** Mandatoriccio
- **indirizzo:** Via Venezia, 87060 Mandatoriccio CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-costa-dello-ionio-mandatoriccio
- **sito:** http://www.hotelcostadelloionio.it/
- **Google Maps:** https://maps.google.com/?cid=2866220305770639487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-costa-dello-ionio-mandatoriccio.it.html

### 18. Agriturismo Crotto Di Somana
- **id:** `f63e2583-eee3-40a4-b8d7-5f61fdb976c2`
- **source:** onboarding
- **slug:** `agriturismo-crotto-di-somana-asso`
- **città:** Mandello del Lario
- **indirizzo:** Piazza Monsignor Clemente Gaddi, 23826 Mandello del Lario LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-crotto-di-somana-asso
- **sito:** https://crottodisomana.it/
- **Google Maps:** https://maps.google.com/?cid=17521213918307004987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-crotto-di-somana-asso.it.html

### 19. B&B/FORESTERIA "CASA DELLA MUSICA LAKE VIEW" (codice CIN IT097046B4DSJ6PQGQ)
- **id:** `188fc792-906b-45c5-ae86-0a2c38a066be`
- **source:** onboarding
- **slug:** `b-b-foresteria-casa-della-musica-lake-view-codic-abbadia-lariana`
- **città:** Mandello del Lario
- **indirizzo:** Via al Cimitero, 4, 23826 Mandello del Lario (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-foresteria-casa-della-musica-lake-view-codic-abbadia-lariana
- **sito:** https://www.bbcasadellamusica.com/
- **Google Maps:** https://maps.google.com/?cid=17595390985834208894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-foresteria-casa-della-musica-lake-view-codic-abbadia-lariana.it.html

### 20. Hotel Alverde
- **id:** `0219e7cc-62bc-41be-a1af-0f9e5f425def`
- **source:** onboarding
- **slug:** `hotel-alverde-barni`
- **città:** Mandello del Lario
- **indirizzo:** Contrada dei Ronchi, 7, 23826 Mandello del Lario LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alverde-barni
- **sito:** https://hotelalverde.com/
- **Google Maps:** https://maps.google.com/?cid=3980573188314826367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alverde-barni.it.html

### 21. Hotel Grigna
- **id:** `71ae2cf7-6d6f-47ad-a253-4a23545fe58c`
- **source:** onboarding
- **slug:** `hotel-grigna-barni`
- **città:** Mandello del Lario
- **indirizzo:** Via Statale, 29, 23826 Mandello del Lario LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-grigna-barni
- **sito:** https://booking.bedzzle.com/desktop/?apikey=739392eb886403c9ca2cba6cf4bcb521&lang=it#search/cid=2026-09-05&cod=2026-09-06&gpa=A%2CA&cpn=&_=1761911592966
- **Google Maps:** https://maps.google.com/?cid=14890885271520870126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-grigna-barni.it.html

### 22. Hotel Ristorante Al Verde
- **id:** `edcf05e3-e73c-48cf-928e-b50d69b18fe3`
- **source:** onboarding
- **slug:** `hotel-ristorante-al-verde-barni`
- **città:** Mandello del Lario
- **indirizzo:** Via Rossana, 5, 23826 Mandello del Lario LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-al-verde-barni
- **sito:** http://www.hotelalverde.com/
- **Google Maps:** https://maps.google.com/?cid=12336063899061429387&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-al-verde-barni.it.html

### 23. Mamma Ciccia rooms & apartments
- **id:** `02ab7a70-c37b-40e4-8780-e454e440fd59`
- **source:** onboarding
- **slug:** `mamma-ciccia-rooms-apartments-barni`
- **città:** Mandello del Lario
- **indirizzo:** Piazza Roma, 13, 23826 Mandello del Lario LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mamma-ciccia-rooms-apartments-barni
- **sito:** http://www.mammaciccia.it/
- **Google Maps:** https://maps.google.com/?cid=8070256729488864711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mamma-ciccia-rooms-apartments-barni.it.html

### 24. B&B AlMaré
- **id:** `7b57e987-4028-43c8-b70d-14ee2cda47c4`
- **source:** onboarding
- **slug:** `b-b-almare-alm`
- **città:** Manduria
- **indirizzo:** Via dei Bougainvillea 6^ Traversa Contrada, Via Misti Quota 13, 74024 Manduria TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-almare-alm
- **sito:** http://www.bbalmare.it/
- **Google Maps:** https://maps.google.com/?cid=6694779720050677987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-almare-alm.it.html

### 25. Guerrini BnB
- **id:** `9d9c81bb-d910-466c-a089-f2fdad844603`
- **source:** onboarding
- **slug:** `guerrini-bnb-manerbio`
- **città:** Manerbio
- **indirizzo:** Via Dante Alighieri, 5, 25025 Manerbio BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guerrini-bnb-manerbio
- **sito:** http://www.guerrinibnb.com/
- **Google Maps:** https://maps.google.com/?cid=8708396779817260599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guerrini-bnb-manerbio.it.html

### 26. HC HOTEL MANERBIO LOFT
- **id:** `c8e0bbb0-f858-4653-bed6-a15cdd462ad8`
- **source:** onboarding
- **slug:** `hc-hotel-manerbio-loft-manerbio`
- **città:** Manerbio
- **indirizzo:** Via S. Martino del Carso, 45, 25025 Manerbio BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hc-hotel-manerbio-loft-manerbio
- **sito:** https://www.hchotels.it/
- **Google Maps:** https://maps.google.com/?cid=5881043968622921850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hc-hotel-manerbio-loft-manerbio.it.html

### 27. La Rosa Dei Venti
- **id:** `36d6b977-6d7f-4f4b-bfeb-3f0356001635`
- **source:** onboarding
- **slug:** `la-rosa-dei-venti-manerbio`
- **città:** Manerbio
- **indirizzo:** Str. per Offlaga, 1A, 25025 Manerbio BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-dei-venti-manerbio
- **sito:** http://www.larosadeiventibb.it/
- **Google Maps:** https://maps.google.com/?cid=4163116033385521407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-dei-venti-manerbio.it.html

### 28. RESIDENZA BORGO MANERBIO
- **id:** `344e27eb-addb-4d69-8ea5-44e015f97366`
- **source:** onboarding
- **slug:** `residenza-borgo-manerbio-manerbio`
- **città:** Manerbio
- **indirizzo:** Viale Stazione, 7, 25025 Manerbio BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-borgo-manerbio-manerbio
- **sito:** https://residenzaborgo.com/
- **Google Maps:** https://maps.google.com/?cid=9535617650052402682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-borgo-manerbio-manerbio.it.html

### 29. Trattoria BorgoVecchio e Locanda BorgoVecchio
- **id:** `02d6507c-65bf-4309-a84b-bd971fd966a0`
- **source:** onboarding
- **slug:** `trattoria-borgovecchio-e-locanda-borgovecchio-manerbio`
- **città:** Manerbio
- **indirizzo:** Viale Stazione, 7, 25025 Manerbio BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-borgovecchio-e-locanda-borgovecchio-manerbio
- **sito:** http://www.trattoriaborgovecchio.it/
- **Google Maps:** https://maps.google.com/?cid=18015392419437767043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-borgovecchio-e-locanda-borgovecchio-manerbio.it.html

### 30. Agriturismo Brusalino
- **id:** `4bc8b9e5-3c87-4dd0-80c7-9f8dbf589c40`
- **source:** onboarding
- **slug:** `agriturismo-brusalino-balangero`
- **città:** Mango
- **indirizzo:** località brusalino, 43/a, 12056 Mango CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-brusalino-balangero
- **sito:** https://www.brusalino.it/
- **Google Maps:** https://maps.google.com/?cid=17029596330706654441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-brusalino-balangero.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

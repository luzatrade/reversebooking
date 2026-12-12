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

## Batch 552 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Il Buon Cammino
- **id:** `2da167b6-b4bd-4c34-80c0-e1e38206010d`
- **source:** onboarding
- **slug:** `b-b-il-buon-cammino-roccamandolfi`
- **città:** Roccamandolfi
- **indirizzo:** Via Annunziata, vico III, 1, 86092 Roccamandolfi IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-buon-cammino-roccamandolfi
- **sito:** https://hotel-detail.eu/b-amp-b-il-buon-cammino-italy
- **Google Maps:** https://maps.google.com/?cid=10807719399117921880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-buon-cammino-roccamandolfi.it.html

### 2. B&B La Finestra Sul Vulcano
- **id:** `3787f6c6-3549-42db-818f-c12f18f5c0e2`
- **source:** onboarding
- **slug:** `b-b-la-finestra-sul-vulcano-roccamonfina`
- **città:** Roccamonfina
- **indirizzo:** Piazza Nicola Amore, 82, 81035 Roccamonfina CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-finestra-sul-vulcano-roccamonfina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15048041827258883474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-finestra-sul-vulcano-roccamonfina.it.html

### 3. Hotel dei Boschi di Antonia
- **id:** `d2fe503f-662f-49e8-9451-2297ff42e280`
- **source:** onboarding
- **slug:** `hotel-dei-boschi-di-antonia-roccamonfina`
- **città:** Roccamonfina
- **indirizzo:** Viale delle Terme, 15, 81035 Roccamonfina CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-boschi-di-antonia-roccamonfina
- **sito:** http://hoteldeiboschi.net/
- **Google Maps:** https://maps.google.com/?cid=13347663197395488689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-boschi-di-antonia-roccamonfina.it.html

### 4. Hotel Ristorante Bellavista
- **id:** `8e0c5f01-5354-4e9d-ad03-4070cf63b844`
- **source:** onboarding
- **slug:** `hotel-ristorante-bellavista-roccamonfina`
- **città:** Roccamonfina
- **indirizzo:** Via Roma, 89, 81035 Roccamonfina CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-bellavista-roccamonfina
- **sito:** https://hotel-ristorante-bellavista.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=9140512160507427467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-bellavista-roccamonfina.it.html

### 5. Roccamonfina Palace Hotel
- **id:** `cb3c4099-0d89-4dfd-8fc4-0b5e1e82b515`
- **source:** onboarding
- **slug:** `roccamonfina-palace-hotel-roccamonfina`
- **città:** Roccamonfina
- **indirizzo:** Piazza Nicola Amore, 102, 81035 Roccamonfina CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/roccamonfina-palace-hotel-roccamonfina
- **sito:** http://www.roccamonfinapalacehotel.com/
- **Google Maps:** https://maps.google.com/?cid=5714337352519538132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/roccamonfina-palace-hotel-roccamonfina.it.html

### 6. Dimore Montane • glamping • b&b • ristorante
- **id:** `1ee4d744-2061-482a-b447-0158e28b1142`
- **source:** onboarding
- **slug:** `dimore-montane-glamping-b-b-ristorante-roccamorice`
- **città:** Roccamorice
- **indirizzo:** Contrada Macchiametola, 4/A, 65020 Roccamorice PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimore-montane-glamping-b-b-ristorante-roccamorice
- **sito:** https://www.dimoremontane.com/
- **Google Maps:** https://maps.google.com/?cid=15613617775219601429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimore-montane-glamping-b-b-ristorante-roccamorice.it.html

### 7. Locanda della Corte
- **id:** `54c8eabb-8749-4384-827d-8a3dbaf29f08`
- **source:** onboarding
- **slug:** `locanda-della-corte-roccamorice`
- **città:** Roccamorice
- **indirizzo:** Via Vico Vigne della Corte n.8, 65020 Roccamorice PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-della-corte-roccamorice
- **sito:** http://www.antichedimore.net/
- **Google Maps:** https://maps.google.com/?cid=2760209437533111345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-della-corte-roccamorice.it.html

### 8. Ristorante Belvedere Di Giardini Pasquale & C.
- **id:** `e70af48d-13ff-4246-8820-dd8097c93a1b`
- **source:** onboarding
- **slug:** `ristorante-belvedere-di-giardini-pasquale-c-roccamorice`
- **città:** Roccamorice
- **indirizzo:** Via Belvedere, 16, 65020 Roccamorice PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-belvedere-di-giardini-pasquale-c-roccamorice
- **sito:** https://beb.it/belvedereroccamorice
- **Google Maps:** https://maps.google.com/?cid=12204783542807944536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-belvedere-di-giardini-pasquale-c-roccamorice.it.html

### 9. San Lorenzo Country Retreat
- **id:** `5a401d0c-d928-45c0-9a68-4937d1efa306`
- **source:** onboarding
- **slug:** `san-lorenzo-country-retreat-roccantica`
- **città:** Roccantica
- **indirizzo:** Via S. Lorenzo, 19, 02040 Roccantica RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-lorenzo-country-retreat-roccantica
- **sito:** https://agriturismo-san-lorenzo.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=1835675541499996393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-lorenzo-country-retreat-roccantica.it.html

### 10. LA ROCCA ALBERGO RISTORANTE SALA RICEVIMENTI PIZZERIA
- **id:** `b2ae2ce7-34c8-4ee7-993e-c4150f87e759`
- **source:** onboarding
- **slug:** `la-rocca-albergo-ristorante-sala-ricevimenti-piz-roccapalumba`
- **città:** Roccapalumba
- **indirizzo:** Via Case Vecchie, 12, 90020 Roccapalumba PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rocca-albergo-ristorante-sala-ricevimenti-piz-roccapalumba
- **sito:** https://www.ristlarocca.com/
- **Google Maps:** https://maps.google.com/?cid=17823801720383272267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rocca-albergo-ristorante-sala-ricevimenti-piz-roccapalumba.it.html

### 11. Masseria Acque di Palermo
- **id:** `35d437da-d5db-48e4-8284-f7c6faf218e7`
- **source:** onboarding
- **slug:** `masseria-acque-di-palermo-roccapalumba`
- **città:** Roccapalumba
- **indirizzo:** SS121, km 195/700, 90030 Roccapalumba PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-acque-di-palermo-roccapalumba
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15297893649595284040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-acque-di-palermo-roccapalumba.it.html

### 12. Affittacamere Camere Santa Lucia
- **id:** `ab00a311-7b29-4b0e-add8-608b92f58ac5`
- **source:** onboarding
- **slug:** `affittacamere-camere-santa-lucia-avella`
- **città:** Roccarainola
- **indirizzo:** Via Santa Lucia, 80030 Roccarainola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-camere-santa-lucia-avella
- **sito:** https://www.facebook.com/camere.santalucia.7
- **Google Maps:** https://maps.google.com/?cid=4871670513979513788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-camere-santa-lucia-avella.it.html

### 13. Agriturismo La Cascina
- **id:** `d321ff7e-b9e3-4b57-9162-2e61b09f17ff`
- **source:** onboarding
- **slug:** `agriturismo-la-cascina-roccarainola`
- **città:** Roccarainola
- **indirizzo:** Via Monte della Taglia (Contrada di San Nicola), 80030 Roccarainola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-cascina-roccarainola
- **sito:** https://staysit.cyou/cascina-stay-80w3w7
- **Google Maps:** https://maps.google.com/?cid=16973077906408610296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-cascina-roccarainola.it.html

### 14. Il Giardino del Sole
- **id:** `bba575ca-cf0f-42f8-aac5-3020382bf808`
- **source:** onboarding
- **slug:** `il-giardino-del-sole-airola`
- **città:** Roccarainola
- **indirizzo:** Traversa I Marco Taliento, 80030 Roccarainola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-del-sole-airola
- **sito:** https://ronlovestotravel.com/il-giardino-del-sole-roccarainola-italy
- **Google Maps:** https://maps.google.com/?cid=13010327125413917942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-del-sole-airola.it.html

### 15. Albergo del Sole
- **id:** `5f717e9f-322c-4b73-9ac5-7b87e6af953f`
- **source:** onboarding
- **slug:** `albergo-del-sole-roccaraso`
- **città:** Roccaraso
- **indirizzo:** S.P. 84 Nuova, SP84 Nuova Sangrina, km 2+100, 67037 Roccaraso AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-del-sole-roccaraso
- **sito:** https://www.albergodelsole.it/
- **Google Maps:** https://maps.google.com/?cid=9650831354675746886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-del-sole-roccaraso.it.html

### 16. Hotel Excelsior
- **id:** `df6a81ea-077b-4b74-8c23-6866cccf92a4`
- **source:** onboarding
- **slug:** `hotel-excelsior-roccaraso`
- **città:** Roccaraso
- **indirizzo:** Via Roma, 27, 67037 Roccaraso AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-excelsior-roccaraso
- **sito:** http://hexcelsior.com/
- **Google Maps:** https://maps.google.com/?cid=17407970941582296741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-excelsior-roccaraso.it.html

### 17. Hotel Garnì Astoria
- **id:** `8409ab15-012c-4616-9144-791836f48532`
- **source:** onboarding
- **slug:** `hotel-garni-astoria-roccaraso`
- **città:** Roccaraso
- **indirizzo:** Via Roncone, 8/A, 67037 Roccaraso AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-astoria-roccaraso
- **sito:** http://www.hotelastoriaroccaraso.it/
- **Google Maps:** https://maps.google.com/?cid=10522535966100904508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-astoria-roccaraso.it.html

### 18. Hotel Holidays
- **id:** `be3b8a8d-7c0b-4763-b831-de83c4d2a2ae`
- **source:** onboarding
- **slug:** `hotel-holidays-roccaraso`
- **città:** Roccaraso
- **indirizzo:** SS17, Km 136, 67037 Roccaraso AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-holidays-roccaraso
- **sito:** https://www.hotelholidays.it/
- **Google Maps:** https://maps.google.com/?cid=15891916626990183526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-holidays-roccaraso.it.html

### 19. Hotel Il Bucaneve
- **id:** `2d8590ba-aceb-49b9-abe3-2a4474e032f7`
- **source:** onboarding
- **slug:** `hotel-il-bucaneve-roccaraso`
- **città:** Roccaraso
- **indirizzo:** ex SP84 Nuova Sangrina, Via Roncone, 53, 67037 Roccaraso AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-bucaneve-roccaraso
- **sito:** http://www.hotelbucaneveroccaraso.it/
- **Google Maps:** https://maps.google.com/?cid=4226892576442128373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-bucaneve-roccaraso.it.html

### 20. Hotel Pizzalto
- **id:** `c7d4c625-4bf6-403e-aeee-7de382fabc40`
- **source:** onboarding
- **slug:** `hotel-pizzalto-roccaraso`
- **città:** Roccaraso
- **indirizzo:** Pizzalto, 67037 Roccaraso AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pizzalto-roccaraso
- **sito:** https://www.pizzalto.com/it/camere-hotel-roccaraso.html
- **Google Maps:** https://maps.google.com/?cid=3382803557405401484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pizzalto-roccaraso.it.html

### 21. Hotel Suisse
- **id:** `7f1fc8e9-1913-4586-9e4a-8d246fd78390`
- **source:** onboarding
- **slug:** `hotel-suisse-roccaraso`
- **città:** Roccaraso
- **indirizzo:** Via Roma, 22, 67037 Roccaraso AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-suisse-roccaraso
- **sito:** http://www.hotelsuisse.com/
- **Google Maps:** https://maps.google.com/?cid=2453478875481909031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-suisse-roccaraso.it.html

### 22. Rasinus Hotel
- **id:** `5c29da61-f59d-4a2e-bc2d-892c8ee8112f`
- **source:** onboarding
- **slug:** `rasinus-hotel-roccaraso`
- **città:** Roccaraso
- **indirizzo:** SP 119, Contrada Il Poggio, 1, 67037 Roccaraso AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rasinus-hotel-roccaraso
- **sito:** https://rasinushotel.com/
- **Google Maps:** https://maps.google.com/?cid=17427176486757059255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rasinus-hotel-roccaraso.it.html

### 23. B&B" del Castello"
- **id:** `5c03a77d-5260-4c9e-8380-51b0f5ddf77c`
- **source:** onboarding
- **slug:** `b-b-del-castello-roccascalegna`
- **città:** Roccascalegna
- **indirizzo:** Via Duca degli Abruzzi, 18, 66040 Roccascalegna CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-castello-roccascalegna
- **sito:** https://bb-del-castello.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=18330596263833550810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-castello-roccascalegna.it.html

### 24. Beb Da Tina
- **id:** `726599ea-2778-4e4e-87c3-9223584622b1`
- **source:** onboarding
- **slug:** `beb-da-tina-roccasecca`
- **città:** Roccasecca
- **indirizzo:** Via Montello, 95, 03038 Roccasecca FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-da-tina-roccasecca
- **sito:** https://beb-da-tina.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=2956314778044842848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-da-tina-roccasecca.it.html

### 25. La casa di Mascia
- **id:** `1eb657e9-6381-430b-9762-0c1fdcc77914`
- **source:** onboarding
- **slug:** `la-casa-di-mascia-roccasecca`
- **città:** Roccasecca
- **indirizzo:** Via Ortella, 03038 Roccasecca FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-mascia-roccasecca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16086640207773567900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-mascia-roccasecca.it.html

### 26. Ricci Rooms
- **id:** `68dbd347-f645-4d7f-a7c5-a95afaa53bc7`
- **source:** onboarding
- **slug:** `ricci-rooms-roccasecca`
- **città:** Roccasecca
- **indirizzo:** Via Ortella 23 in prossimità della, Via Francigena, 03038 Roccasecca FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ricci-rooms-roccasecca
- **sito:** https://www.tuttocassino.it/hotel/ricci-rooms/
- **Google Maps:** https://maps.google.com/?cid=4746840620888687814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ricci-rooms-roccasecca.it.html

### 27. B&B La Torre dell'Orologio
- **id:** `ca99ca75-5ccb-4e0d-90b2-0093e2665a8a`
- **source:** onboarding
- **slug:** `b-b-la-torre-dell-orologio-roccasicura`
- **città:** Roccasicura
- **indirizzo:** Via Castello, 12, 86080 Roccasicura IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-torre-dell-orologio-roccasicura
- **sito:** https://roomstay.eu/bnb-la-torre-dell-orologio-roccasicura
- **Google Maps:** https://maps.google.com/?cid=12926362972919667909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-torre-dell-orologio-roccasicura.it.html

### 28. Borgo La Forgia
- **id:** `79a9daaa-4f49-4757-b68e-20920d457417`
- **source:** onboarding
- **slug:** `borgo-la-forgia-roccasicura`
- **città:** Roccasicura
- **indirizzo:** Piazzetta Mario Funaro, 2, 86080 Roccasicura IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-la-forgia-roccasicura
- **sito:** http://www.borgolaforgia.it/
- **Google Maps:** https://maps.google.com/?cid=18097773480723033065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-la-forgia-roccasicura.it.html

### 29. Bed&Book "L'elefantino"
- **id:** `2ab60123-9bee-42bc-86ba-782a680387ca`
- **source:** onboarding
- **slug:** `bed-book-l-elefantino-roccasparvera`
- **città:** Roccasparvera
- **indirizzo:** SP121, 8, 12010 Roccasparvera CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-book-l-elefantino-roccasparvera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=998514901555674806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-book-l-elefantino-roccasparvera.it.html

### 30. Paradise Agricamp
- **id:** `7c081926-93f9-4cd7-b556-88d9ed976d12`
- **source:** onboarding
- **slug:** `paradise-agricamp-roccastrada`
- **città:** Roccastrada
- **indirizzo:** Localita' Poggio Sasso S.N.C, 58036 Roccastrada GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paradise-agricamp-roccastrada
- **sito:** https://www.paradiseagricamp.com/
- **Google Maps:** https://maps.google.com/?cid=6165967823353832896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paradise-agricamp-roccastrada.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

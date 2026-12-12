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

## Batch 350 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. For You Hotel
- **id:** `64d531be-4e72-49d9-b287-ceab5fbe6db3`
- **source:** onboarding
- **slug:** `for-you-hotel-cernusco-sul-naviglio`
- **città:** Cernusco sul Naviglio
- **indirizzo:** Via Giuseppe Mazzini, 3f, 20063 Cernusco sul Naviglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/for-you-hotel-cernusco-sul-naviglio
- **sito:** http://www.foryouhotel.com/
- **Google Maps:** https://maps.google.com/?cid=9914844310086402106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/for-you-hotel-cernusco-sul-naviglio.it.html

### 2. GuestHost - Il Nido di Clo
- **id:** `9c879c6e-251b-40aa-b199-b82340ac169a`
- **source:** onboarding
- **slug:** `guesthost-il-nido-di-clo-cernusco-sul-naviglio`
- **città:** Cernusco sul Naviglio
- **indirizzo:** Via Naviglio, 6, 20063 Cernusco sul Naviglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guesthost-il-nido-di-clo-cernusco-sul-naviglio
- **sito:** https://www.guesthost.house/guesthost-ii-nido-di-clo-joyful-studio?kross_cache=1
- **Google Maps:** https://maps.google.com/?cid=15962045322773320296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guesthost-il-nido-di-clo-cernusco-sul-naviglio.it.html

### 3. Residence Le Querce
- **id:** `11c3cb26-58e4-42bd-aab2-1d1cec601408`
- **source:** onboarding
- **slug:** `residence-le-querce-cernusco-sul-naviglio`
- **città:** Cernusco sul Naviglio
- **indirizzo:** Via Giuseppe Verdi, 2, 20063 Cernusco sul Naviglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-le-querce-cernusco-sul-naviglio
- **sito:** http://www.residencelequerce.it/
- **Google Maps:** https://maps.google.com/?cid=14166316926609772945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-le-querce-cernusco-sul-naviglio.it.html

### 4. Agrihotel La Vecchia Quercia
- **id:** `292362b2-be1f-4c2f-a5f8-2eadec5ba17e`
- **source:** onboarding
- **slug:** `agrihotel-la-vecchia-quercia-cerreto-sannita`
- **città:** Cerreto Sannita
- **indirizzo:** Via Cerquelle, 28, 82032 Cerreto Sannita BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrihotel-la-vecchia-quercia-cerreto-sannita
- **sito:** https://www.vecchiaquercia.com/
- **Google Maps:** https://maps.google.com/?cid=10054137852585974624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrihotel-la-vecchia-quercia-cerreto-sannita.it.html

### 5. Casa di Langa
- **id:** `7efa1662-33b6-47ac-8ac1-469cd97be741`
- **source:** onboarding
- **slug:** `casa-di-langa-cerretto-langhe`
- **città:** Cerretto Langhe
- **indirizzo:** Località Talloria 1, 12050 Cerretto Langhe CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-langa-cerretto-langhe
- **sito:** http://www.casadilanga.com/
- **Google Maps:** https://maps.google.com/?cid=11027970209761173230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-langa-cerretto-langhe.it.html

### 6. Dimora Storico Romantica Il Sole E La Luna
- **id:** `a2c7044c-1a84-4190-b5e6-3c626cbb4656`
- **source:** onboarding
- **slug:** `dimora-storico-romantica-il-sole-e-la-luna-cerretto-langhe`
- **città:** Cerretto Langhe
- **indirizzo:** Piazza Giovanni Sobrero, 9, 12050 Cerretto Langhe CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-storico-romantica-il-sole-e-la-luna-cerretto-langhe
- **sito:** http://www.ilsole-laluna.com/
- **Google Maps:** https://maps.google.com/?cid=14285226121437118737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-storico-romantica-il-sole-e-la-luna-cerretto-langhe.it.html

### 7. Sogni di Langa
- **id:** `0449efa9-726f-4ba2-a413-89f77d54762c`
- **source:** onboarding
- **slug:** `sogni-di-langa-cerretto-langhe`
- **città:** Cerretto Langhe
- **indirizzo:** Loc. Pedaggera, 5, 12050 Cerretto Langhe CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sogni-di-langa-cerretto-langhe
- **sito:** https://www.booking.com/hotel/it/sogni-di-langa.it.html
- **Google Maps:** https://maps.google.com/?cid=8141595450024005124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sogni-di-langa-cerretto-langhe.it.html

### 8. Trattoria Del Bivio
- **id:** `473f7687-d888-4787-a8c2-7d9317ce601f`
- **source:** onboarding
- **slug:** `trattoria-del-bivio-cerretto-langhe`
- **città:** Cerretto Langhe
- **indirizzo:** Loc Cavallotti, 9, 12050 Cerretto Langhe CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-del-bivio-cerretto-langhe
- **sito:** http://www.trattoriadelbivio.it/
- **Google Maps:** https://maps.google.com/?cid=14827780762328128459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-del-bivio-cerretto-langhe.it.html

### 9. La Casa di Pietro
- **id:** `caa14fb7-3917-4aad-a4bc-954427e70923`
- **source:** onboarding
- **slug:** `la-casa-di-pietro-balocco`
- **città:** Cerrione
- **indirizzo:** Via Guglielmo Marconi, 10, 13882 Cerrione BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-pietro-balocco
- **sito:** https://www.booking.com/hotel/it/la-casa-di-pietro-cerrione.it.html
- **Google Maps:** https://maps.google.com/?cid=5718215145271250896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-pietro-balocco.it.html

### 10. UNA Hotels Malpensa
- **id:** `ae82300c-21a9-415c-93e9-e3684a26d4a2`
- **source:** onboarding
- **slug:** `una-hotels-malpensa-cerro-maggiore`
- **città:** Cerro Maggiore
- **indirizzo:** Via F. Turati, 84, 20023 Cerro Maggiore MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/una-hotels-malpensa-cerro-maggiore
- **sito:** https://www.unaitalianhospitality.com/it/soggiorni/una-hotels-malpensa
- **Google Maps:** https://maps.google.com/?cid=6225067514480037848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/una-hotels-malpensa-cerro-maggiore.it.html

### 11. Il Sentiero B&B
- **id:** `c178809c-5b96-4173-ad4c-3ef87b93dde4`
- **source:** onboarding
- **slug:** `il-sentiero-b-b-cerro-veronese`
- **città:** Cerro Veronese
- **indirizzo:** contrada Giusi, 7, 37020 Cerro Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sentiero-b-b-cerro-veronese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16356906722004629514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sentiero-b-b-cerro-veronese.it.html

### 12. Foresteria Valsesia
- **id:** `617e42b2-3ae0-4a06-81fd-b14d8e3d0b1b`
- **source:** onboarding
- **slug:** `foresteria-valsesia-alto-sermenza`
- **città:** Cerva
- **indirizzo:** Via Val Sermenza, 4, 13020 Cerva VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-valsesia-alto-sermenza
- **sito:** http://foresteriavalsesia.com/
- **Google Maps:** https://maps.google.com/?cid=9270347823046914092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-valsesia-alto-sermenza.it.html

### 13. Agriturismo Biologico La Buona Terra
- **id:** `9586b818-40f4-4c75-b7c0-d95cf09b8a8c`
- **source:** onboarding
- **slug:** `agriturismo-biologico-la-buona-terra-cervarese-santa-croce`
- **città:** Cervarese Santa Croce
- **indirizzo:** Via Repoise, 73, 35030 Cervarese Santa Croce PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-biologico-la-buona-terra-cervarese-santa-croce
- **sito:** http://www.buonaterrabio.it/
- **Google Maps:** https://maps.google.com/?cid=15149279376222006482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-biologico-la-buona-terra-cervarese-santa-croce.it.html

### 14. B&B Rubino
- **id:** `492c4337-b092-42a5-ace7-0c7eafb21f31`
- **source:** onboarding
- **slug:** `b-b-rubino-cervasca`
- **città:** Cervasca
- **indirizzo:** Via Panin, 18d, 12100 Cervasca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rubino-cervasca
- **sito:** https://www.bedandbreakfastcuneorubino.it/
- **Google Maps:** https://maps.google.com/?cid=8366089925773424324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rubino-cervasca.it.html

### 15. Seguendo L'Oca
- **id:** `11ddcfdd-e8a8-4b87-b379-5ccf8d0ab592`
- **source:** onboarding
- **slug:** `seguendo-l-oca-cervasca`
- **città:** Cervasca
- **indirizzo:** Via Passatore, 87, 12010 Cervasca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/seguendo-l-oca-cervasca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15180680091493071419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/seguendo-l-oca-cervasca.it.html

### 16. Bed and breaskfast Blè
- **id:** `6eccbb95-b834-4538-b6b1-c139c879e603`
- **source:** onboarding
- **slug:** `bed-and-breaskfast-ble-cerveno`
- **città:** Cerveno
- **indirizzo:** V. Dassaro, 5, 25040 Cerveno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breaskfast-ble-cerveno
- **sito:** https://lakesit.cyou/breaskfast-bli-7rxgv9
- **Google Maps:** https://maps.google.com/?cid=12644536171625089549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breaskfast-ble-cerveno.it.html

### 17. Catif Ladrù
- **id:** `6a7679d6-3b7f-4c3f-ae68-e4f57ace0698`
- **source:** onboarding
- **slug:** `catif-ladru-cerveno`
- **città:** Cerveno
- **indirizzo:** Via Bassa, 3, 25040 Cerveno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/catif-ladru-cerveno
- **sito:** https://dennisstravelexperience.eu/catif-ladru-italy
- **Google Maps:** https://maps.google.com/?cid=8216019852970610930&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/catif-ladru-cerveno.it.html

### 18. Agriturismo Casale Sasso
- **id:** `140ceafa-4c70-4c7a-8743-a78cf85c7552`
- **source:** onboarding
- **slug:** `agriturismo-casale-sasso-cerveteri`
- **città:** Cerveteri
- **indirizzo:** Via Monte li Pozzi, 17, 00052 Cerveteri RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casale-sasso-cerveteri
- **sito:** https://www.casalesasso.it/
- **Google Maps:** https://maps.google.com/?cid=18267130276641654656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casale-sasso-cerveteri.it.html

### 19. CASA CERVI
- **id:** `92ec167f-e796-4230-8f07-8c5457afc00d`
- **source:** onboarding
- **slug:** `casa-cervi-cervignano-d-adda`
- **città:** Cervignano d'Adda
- **indirizzo:** Via I Maggio, 6/A, 26832 Cervignano d'Adda LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-cervi-cervignano-d-adda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6440112598580536715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-cervi-cervignano-d-adda.it.html

### 20. Casa Lovisoni
- **id:** `b58821d5-6d59-4bc9-87bf-51018dcfdee1`
- **source:** onboarding
- **slug:** `casa-lovisoni-cervignano-del-friuli`
- **città:** Cervignano del Friuli
- **indirizzo:** Piazza Libertà, 15, 33052 Cervignano del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-lovisoni-cervignano-del-friuli
- **sito:** https://www.instagram.com/villaveneziana_casalovisoni/
- **Google Maps:** https://maps.google.com/?cid=1226186942006364916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-lovisoni-cervignano-del-friuli.it.html

### 21. Hotel Friuli Cervignano
- **id:** `4e101409-8008-4fb2-a73c-4e224f529394`
- **source:** onboarding
- **slug:** `hotel-friuli-cervignano-cervignano-del-friuli`
- **città:** Cervignano del Friuli
- **indirizzo:** Piazza Unità d'Italia, 20, 33052 Cervignano del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-friuli-cervignano-cervignano-del-friuli
- **sito:** https://www.hotelfriulicervignano.it/
- **Google Maps:** https://maps.google.com/?cid=9879593474312678650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-friuli-cervignano-cervignano-del-friuli.it.html

### 22. Hotel Internazionale
- **id:** `f4937dff-bfb6-487d-9054-2ce7a2ee6474`
- **source:** onboarding
- **slug:** `hotel-internazionale-cervignano-del-friuli`
- **città:** Cervignano del Friuli
- **indirizzo:** Via Monsignor Angelo, Via Ramazzotti, 2, 33052 Cervignano del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-internazionale-cervignano-del-friuli
- **sito:** http://www.hotelinternazionale.it/
- **Google Maps:** https://maps.google.com/?cid=9672163926527385566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-internazionale-cervignano-del-friuli.it.html

### 23. Hotel Ristorante Al Cervo
- **id:** `aaf52ec1-66a7-414b-95ae-b2f46983d3c7`
- **source:** onboarding
- **slug:** `hotel-ristorante-al-cervo-cervignano-del-friuli`
- **città:** Cervignano del Friuli
- **indirizzo:** Viale Venezia, 23, 33052 Cervignano del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-al-cervo-cervignano-del-friuli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18295239289753576094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-al-cervo-cervignano-del-friuli.it.html

### 24. Radetzky Rooms
- **id:** `034cd08b-c861-4ead-9874-7ae0474bbbc6`
- **source:** onboarding
- **slug:** `radetzky-rooms-cervignano-del-friuli`
- **città:** Cervignano del Friuli
- **indirizzo:** Piazza Libertà, 5/Secondo piano, 33052 Cervignano del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/radetzky-rooms-cervignano-del-friuli
- **sito:** https://www.radetzkyrooms.it/it/
- **Google Maps:** https://maps.google.com/?cid=14553442668757719463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/radetzky-rooms-cervignano-del-friuli.it.html

### 25. Hotel Ristorante Guardanapoli
- **id:** `1d6c3dbe-523f-479e-a000-c0f8547569b3`
- **source:** onboarding
- **slug:** `hotel-ristorante-guardanapoli-airola`
- **città:** Cervino
- **indirizzo:** via prov.Messercola-Durazzano 2, 81023 Cervino CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-guardanapoli-airola
- **sito:** https://www.guardanapoli.it/
- **Google Maps:** https://maps.google.com/?cid=7569653012884643826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-guardanapoli-airola.it.html

### 26. Hostal D'Annunzio house
- **id:** `2177c9bd-c423-49ac-953d-c7634bcc8156`
- **source:** onboarding
- **slug:** `hostal-d-annunzio-house-cesano-boscone`
- **città:** Cesano Boscone
- **indirizzo:** Via G. D'Annunzio, 6, 20090 Cesano Boscone MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hostal-d-annunzio-house-cesano-boscone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2811650663287358664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hostal-d-annunzio-house-cesano-boscone.it.html

### 27. Hotel GF S.r.l.
- **id:** `dc01eeca-44eb-44c5-ba50-761897fdfe2c`
- **source:** onboarding
- **slug:** `hotel-gf-s-r-l-cesano-boscone`
- **città:** Cesano Boscone
- **indirizzo:** Via Donizetti, 3, 20094 Cesano Boscone MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gf-s-r-l-cesano-boscone
- **sito:** https://gf.worhot.com/
- **Google Maps:** https://maps.google.com/?cid=17436202776550864951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gf-s-r-l-cesano-boscone.it.html

### 28. AS Hotel Dei Giovi
- **id:** `461adabd-ace9-4024-ba90-dcb221f57eb8`
- **source:** onboarding
- **slug:** `as-hotel-dei-giovi-cesano-maderno`
- **città:** Cesano Maderno
- **indirizzo:** Via A. Manzoni, 99/bis, 20811 Cesano Maderno MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/as-hotel-dei-giovi-cesano-maderno
- **sito:** http://www.ashoteldeigiovi.it/
- **Google Maps:** https://maps.google.com/?cid=1205275345437407693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/as-hotel-dei-giovi-cesano-maderno.it.html

### 29. Casa la Ringhera
- **id:** `6967619d-1356-4812-a58d-800df70af18a`
- **source:** onboarding
- **slug:** `casa-la-ringhera-cesano-maderno`
- **città:** Cesano Maderno
- **indirizzo:** Via Bernardino Luini, 2/B, 20811 Cesano Maderno MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-la-ringhera-cesano-maderno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6677037447455988571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-la-ringhera-cesano-maderno.it.html

### 30. Hotel Parco Borromeo Cesano Maderno
- **id:** `0e87bb31-5b8b-43e1-bd61-9f6f887144f3`
- **source:** onboarding
- **slug:** `hotel-parco-borromeo-cesano-maderno-cesano-maderno`
- **città:** Cesano Maderno
- **indirizzo:** Piazza Ercole Procaccini, 20811 Cesano Maderno MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parco-borromeo-cesano-maderno-cesano-maderno
- **sito:** https://www.hotelparcoborromeo.it/
- **Google Maps:** https://maps.google.com/?cid=6316285994345629659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parco-borromeo-cesano-maderno-cesano-maderno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 104 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Des Reves Poggio di Casalucense
- **id:** `3050aa23-2c30-4e68-a98c-b134e8159f80`
- **source:** onboarding
- **slug:** `hotel-des-reves-poggio-di-casalucense-atina`
- **città:** Atina
- **indirizzo:** Via Sferracavalli, 3886, 03049 Olivella FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-des-reves-poggio-di-casalucense-atina
- **sito:** https://www.poggiocasalucense.it/camere-hotel/
- **Google Maps:** https://maps.google.com/?cid=13530016611147352490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-des-reves-poggio-di-casalucense-atina.it.html

### 2. Hotel Villa Fortuna
- **id:** `a230b0b9-928f-4df7-856b-33f90640e958`
- **source:** onboarding
- **slug:** `hotel-villa-fortuna-atina`
- **città:** Atina
- **indirizzo:** Via dei Sanniti, 365, 03042 Atina Inferiore FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-fortuna-atina
- **sito:** http://www.hotelvillafortuna.com/
- **Google Maps:** https://maps.google.com/?cid=18075807619071120784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-fortuna-atina.it.html

### 3. Palazzo del Senatore
- **id:** `bc4fbd03-a9a8-415f-a73c-cb4f54612d8f`
- **source:** onboarding
- **slug:** `palazzo-del-senatore-atina`
- **città:** Atina
- **indirizzo:** Piazza Giuseppe Garibaldi, 16, 03042 Atina FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-del-senatore-atina
- **sito:** https://www.palazzodelsenatore.com/
- **Google Maps:** https://maps.google.com/?cid=17369541270306587331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-del-senatore-atina.it.html

### 4. Villa Visocchi B&B
- **id:** `37092f41-2e76-4c9e-b911-5c448090809b`
- **source:** onboarding
- **slug:** `villa-visocchi-b-b-atina`
- **città:** Atina
- **indirizzo:** Via Villa Orrea, 547, 03042 Atina Inferiore FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-visocchi-b-b-atina
- **sito:** https://www.villavisocchi.com/
- **Google Maps:** https://maps.google.com/?cid=13528168656397465188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-visocchi-b-b-atina.it.html

### 5. B&B Atrani Rooms
- **id:** `c4c09634-d39c-45c2-8f6a-f95eb62acdc8`
- **source:** onboarding
- **slug:** `b-b-atrani-rooms-atrani`
- **città:** Atrani
- **indirizzo:** V. dei Dogi, 15a, 84010 Atrani SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-atrani-rooms-atrani
- **sito:** https://www.atranirooms.it/
- **Google Maps:** https://maps.google.com/?cid=8146250420324000308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-atrani-rooms-atrani.it.html

### 6. CristallPont: Amalfi.Day
- **id:** `3906a503-7d47-4f01-89d1-cd7224172c3f`
- **source:** onboarding
- **slug:** `cristallpont-amalfi-day-atrani`
- **città:** Atrani
- **indirizzo:** V. Dragone, 2, 84010 Atrani SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cristallpont-amalfi-day-atrani
- **sito:** https://amalfi.day/
- **Google Maps:** https://maps.google.com/?cid=8662725648784192066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cristallpont-amalfi-day-atrani.it.html

### 7. Eva Rooms
- **id:** `447981a6-f4d1-442d-be82-b8a015da63e3`
- **source:** onboarding
- **slug:** `eva-rooms-atrani`
- **città:** Atrani
- **indirizzo:** Via Gabriele di Benedetto, 3/Interno 3, 84010 Atrani SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eva-rooms-atrani
- **sito:** http://www.evarooms.it/
- **Google Maps:** https://maps.google.com/?cid=7893419649610556721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eva-rooms-atrani.it.html

### 8. Hotel "L'Argine fiorito"
- **id:** `cd253e66-140b-4a78-8fc3-8620c56977a0`
- **source:** onboarding
- **slug:** `hotel-l-argine-fiorito-atrani`
- **città:** Atrani
- **indirizzo:** V. dei Dogi, 45, 84010 Atrani SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-l-argine-fiorito-atrani
- **sito:** http://www.larginefiorito.it/
- **Google Maps:** https://maps.google.com/?cid=16479623997708569118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-l-argine-fiorito-atrani.it.html

### 9. Hotel La Costiera
- **id:** `7ee9cbeb-f24a-4d4d-b5df-d6532b3a2c0a`
- **source:** onboarding
- **slug:** `hotel-la-costiera-atrani`
- **città:** Atrani
- **indirizzo:** III Traversa Via Roma, 14, 80051 Pianillo NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-costiera-atrani
- **sito:** http://www.hotellacostiera.blogspot.com/
- **Google Maps:** https://maps.google.com/?cid=13157556640940296745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-costiera-atrani.it.html

### 10. Hotel Palazzo Ferraioli
- **id:** `01986efb-684f-4527-91f7-719795bcd285`
- **source:** onboarding
- **slug:** `hotel-palazzo-ferraioli-atrani`
- **città:** Atrani
- **indirizzo:** Via Supportico Marinella, 10, 84010 Atrani SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-ferraioli-atrani
- **sito:** http://www.palazzoferraioli.it/
- **Google Maps:** https://maps.google.com/?cid=17175044861743140590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-ferraioli-atrani.it.html

### 11. La Scogliera S.A.S Di M.G Gambardella & C.
- **id:** `9a4830b0-f17f-4dc9-bc96-734bb5dbedce`
- **source:** onboarding
- **slug:** `la-scogliera-s-a-s-di-m-g-gambardella-c-atrani`
- **città:** Atrani
- **indirizzo:** Via Gabriele di Benedetto, 3, 84010 Atrani SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-scogliera-s-a-s-di-m-g-gambardella-c-atrani
- **sito:** https://www.lascoglierarooms.it/
- **Google Maps:** https://maps.google.com/?cid=6029231300174783873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-scogliera-s-a-s-di-m-g-gambardella-c-atrani.it.html

### 12. Me.Fra Di Criscuolo Sonia
- **id:** `a0d92230-c490-4efc-a234-12732b369cfa`
- **source:** onboarding
- **slug:** `me-fra-di-criscuolo-sonia-atrani`
- **città:** Atrani
- **indirizzo:** V. Michele Buonocore, 12, 84010 Atrani SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/me-fra-di-criscuolo-sonia-atrani
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9492088208317070049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/me-fra-di-criscuolo-sonia-atrani.it.html

### 13. A Casa di Costanza
- **id:** `cd6f4ea1-5f59-42af-9f98-ca024eb7c25e`
- **source:** onboarding
- **slug:** `a-casa-di-costanza-atri`
- **città:** Atri
- **indirizzo:** Via Picena, 45, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-costanza-atri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10884505885305432677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-costanza-atri.it.html

### 14. A Casa di Gió
- **id:** `dd2a7192-f11e-4ca9-8ea1-4d9e82e09462`
- **source:** onboarding
- **slug:** `a-casa-di-gio-atri`
- **città:** Atri
- **indirizzo:** Via Aldo Moro, 126, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-gio-atri
- **sito:** https://stayedhotel.com/a-casa-di-gio-39-atri-italy
- **Google Maps:** https://maps.google.com/?cid=8492652111893538378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-gio-atri.it.html

### 15. Al Civico 2
- **id:** `140ca35d-7dde-4522-a87e-84efa43e3bf6`
- **source:** onboarding
- **slug:** `al-civico-2-atri`
- **città:** Atri
- **indirizzo:** Via Picena, Portico San Nicola, 2, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-civico-2-atri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17619107340044553399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-civico-2-atri.it.html

### 16. Arco di San Francesco
- **id:** `acf38acf-0b48-4a44-ba6d-edd525555834`
- **source:** onboarding
- **slug:** `arco-di-san-francesco-atri`
- **città:** Atri
- **indirizzo:** Via S. Francesco, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arco-di-san-francesco-atri
- **sito:** http://bb.arcodisanfrancesco.it/
- **Google Maps:** https://maps.google.com/?cid=1464694317620363533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arco-di-san-francesco-atri.it.html

### 17. B&B & SPA Novantadieci Club
- **id:** `5844e646-7a3d-4dc8-8ecd-8e3e28276ba3`
- **source:** onboarding
- **slug:** `b-b-spa-novantadieci-club-atri`
- **città:** Atri
- **indirizzo:** Contrada Colle Sciarra, snc, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-spa-novantadieci-club-atri
- **sito:** https://www.novantadieciclub.it/
- **Google Maps:** https://maps.google.com/?cid=11350628101881014065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-spa-novantadieci-club-atri.it.html

### 18. B&B Al Centro Storico 21
- **id:** `03e9106a-8bf8-4992-8804-1d79dfb4a3ae`
- **source:** onboarding
- **slug:** `b-b-al-centro-storico-21-atri`
- **città:** Atri
- **indirizzo:** Via Cardinale Cicada, 21, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-centro-storico-21-atri
- **sito:** http://bnbalcentrostorico21.com.es/
- **Google Maps:** https://maps.google.com/?cid=6632803844924882502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-centro-storico-21-atri.it.html

### 19. B&B ALEXANDER
- **id:** `594de29d-2dee-4e67-b116-57d0392324f1`
- **source:** onboarding
- **slug:** `b-b-alexander-atri`
- **città:** Atri
- **indirizzo:** CIN IT067004C16FGBD5LV, Via Domenico Tinozzi, 14, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alexander-atri
- **sito:** https://beb.it/alexander/it/%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20CIN%20Nazionale:%20IT067004C16FGBD5LV
- **Google Maps:** https://maps.google.com/?cid=2373716144478918289&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alexander-atri.it.html

### 20. B&B L'albero di Antonia
- **id:** `952d0ff5-caaa-48ab-95dd-beb35f3df71f`
- **source:** onboarding
- **slug:** `b-b-l-albero-di-antonia-carpineto-della-nora`
- **città:** Atri
- **indirizzo:** Via Aristotele Pacini, 5, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-albero-di-antonia-carpineto-della-nora
- **sito:** http://www.lalberodiantonia.it/
- **Google Maps:** https://maps.google.com/?cid=7280527182392995155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-albero-di-antonia-carpineto-della-nora.it.html

### 21. B&B La Canfora Cin. IT067004C1Z3UJBW9V
- **id:** `88bf93cc-0894-4b82-95e4-f4cf13778ec1`
- **source:** onboarding
- **slug:** `b-b-la-canfora-cin-it067004c1z3ujbw9v-atri`
- **città:** Atri
- **indirizzo:** SP27a, 64032 Stracca TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-canfora-cin-it067004c1z3ujbw9v-atri
- **sito:** http://lacanforabedb.com/
- **Google Maps:** https://maps.google.com/?cid=2793577768579795410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-canfora-cin-it067004c1z3ujbw9v-atri.it.html

### 22. B&B La Casetta di Atri
- **id:** `6ef31ee1-6522-4dd2-9090-d47297725b49`
- **source:** onboarding
- **slug:** `b-b-la-casetta-di-atri-atri`
- **città:** Atri
- **indirizzo:** Vico Prepositi, 12, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casetta-di-atri-atri
- **sito:** http://atri.com.es/
- **Google Maps:** https://maps.google.com/?cid=8734883765174248220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casetta-di-atri-atri.it.html

### 23. Bellavista bed and breakfast
- **id:** `2d236433-0dd0-4e94-9539-fdafa0944041`
- **source:** onboarding
- **slug:** `bellavista-bed-and-breakfast-atri`
- **città:** Atri
- **indirizzo:** Via Sant' Agostino, 22, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellavista-bed-and-breakfast-atri
- **sito:** https://milanit.cyou/bellavista-lodge-itfuec
- **Google Maps:** https://maps.google.com/?cid=13064916702186813815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellavista-bed-and-breakfast-atri.it.html

### 24. BioAgriturismo La Quercia
- **id:** `e9e55e63-d5a9-43b1-b05f-274bbe9ebe89`
- **source:** onboarding
- **slug:** `bioagriturismo-la-quercia-atri`
- **città:** Atri
- **indirizzo:** Contrada Centorame, 4, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bioagriturismo-la-quercia-atri
- **sito:** http://www.agriturismolaquerciabio.com/
- **Google Maps:** https://maps.google.com/?cid=5400461338516166863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bioagriturismo-la-quercia-atri.it.html

### 25. Casa in centro storico Atri - Locazione Turistica
- **id:** `d9d5ba30-5e09-4b2e-85cf-072b96b7932a`
- **source:** onboarding
- **slug:** `casa-in-centro-storico-atri-locazione-turistica-atri`
- **città:** Atri
- **indirizzo:** Vico Rane, 18, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-in-centro-storico-atri-locazione-turistica-atri
- **sito:** https://casa-in-centro-storico.com/
- **Google Maps:** https://maps.google.com/?cid=15811893907354052621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-in-centro-storico-atri-locazione-turistica-atri.it.html

### 26. Cornelia B&B
- **id:** `a15a38a4-c284-416c-af63-51accc907e1f`
- **source:** onboarding
- **slug:** `cornelia-b-b-atri`
- **città:** Atri
- **indirizzo:** Corso Elio Adriano, 29, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cornelia-b-b-atri
- **sito:** http://www.corneliabnb.it/
- **Google Maps:** https://maps.google.com/?cid=13950803004459694091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cornelia-b-b-atri.it.html

### 27. Hotel Du Parc
- **id:** `103c8c70-2543-4fdf-9b24-bf12a63f5eb2`
- **source:** onboarding
- **slug:** `hotel-du-parc-atri`
- **città:** Atri
- **indirizzo:** Viale Umberto I, 6, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-du-parc-atri
- **sito:** https://www.hotelduparcatri.it/
- **Google Maps:** https://maps.google.com/?cid=2175606237123803528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-du-parc-atri.it.html

### 28. La finestra sul cortile
- **id:** `38c27bf4-0556-4337-b80e-01012b1d1e88`
- **source:** onboarding
- **slug:** `la-finestra-sul-cortile-atri`
- **città:** Atri
- **indirizzo:** Portico tre case, 14, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-finestra-sul-cortile-atri
- **sito:** https://newstay.eu/la-finestra-sul-cortile-atri/
- **Google Maps:** https://maps.google.com/?cid=13651621395103027499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-finestra-sul-cortile-atri.it.html

### 29. La Terrazza Motta
- **id:** `85474250-19e0-4631-8f91-74148a8c6983`
- **source:** onboarding
- **slug:** `la-terrazza-motta-atri`
- **città:** Atri
- **indirizzo:** Contrada Torroni, 7, 64032 Atri TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-motta-atri
- **sito:** http://www.terrazzamotta.com/
- **Google Maps:** https://maps.google.com/?cid=11434252979534913709&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-motta-atri.it.html

### 30. Frank Hotel
- **id:** `85d02cd8-bc09-4ca7-97d8-e9dc1a8c8d6f`
- **source:** onboarding
- **slug:** `frank-hotel-atripalda`
- **città:** Atripalda
- **indirizzo:** Piazza Papa Giovanni XXIII, 23, 83042 Atripalda AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/frank-hotel-atripalda
- **sito:** https://frank-hotel.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=5840694244986414768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/frank-hotel-atripalda.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

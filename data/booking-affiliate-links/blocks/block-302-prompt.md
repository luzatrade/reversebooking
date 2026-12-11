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

## Batch 302 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Casa Di Mitri
- **id:** `17ef7883-a25c-438d-80f1-03c55136d0f0`
- **source:** onboarding
- **slug:** `casa-di-mitri-carini`
- **città:** Carini
- **indirizzo:** Via Nazionale, 335, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-mitri-carini
- **sito:** https://www.instagram.com/casadimitri_/?igsh=YzVrY3RhNmtmYW9y
- **Google Maps:** https://maps.google.com/?cid=17451108592739406425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-mitri-carini.it.html

### 2. Dojo Idro rooms
- **id:** `66d163d4-6709-405d-be3f-02708a3c9bdc`
- **source:** onboarding
- **slug:** `dojo-idro-rooms-carini`
- **città:** Carini
- **indirizzo:** SS 113 Settentrionale Sicula, 241, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dojo-idro-rooms-carini
- **sito:** https://www.dojoespa.com/
- **Google Maps:** https://maps.google.com/?cid=12535991849899398920&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dojo-idro-rooms-carini.it.html

### 3. Fiori di quercia
- **id:** `486db5c3-a3c0-4f17-b0b4-f42aeb6b692f`
- **source:** onboarding
- **slug:** `fiori-di-quercia-carini`
- **città:** Carini
- **indirizzo:** Via Lazio, 25, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fiori-di-quercia-carini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3512781492886686660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fiori-di-quercia-carini.it.html

### 4. HUB Rooms
- **id:** `e79fcc47-df96-4786-8e3d-186a256cd744`
- **source:** onboarding
- **slug:** `hub-rooms-carini`
- **città:** Carini
- **indirizzo:** Corso Italia, 198, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hub-rooms-carini
- **sito:** https://www.hubcoworkingandrooms.com/
- **Google Maps:** https://maps.google.com/?cid=3770947892406548922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hub-rooms-carini.it.html

### 5. Il melograno
- **id:** `792bd2fb-9a7b-43a7-82c1-ecffe8039c1e`
- **source:** onboarding
- **slug:** `il-melograno-carini`
- **città:** Carini
- **indirizzo:** Via Padre Pietro Migliore, 11, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-melograno-carini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17084933028101061743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-melograno-carini.it.html

### 6. Le Métro
- **id:** `f713d3f1-b4d4-4e68-8479-1eff7ae1649b`
- **source:** onboarding
- **slug:** `le-metro-carini`
- **città:** Carini
- **indirizzo:** Piazza Stazione, 32, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-metro-carini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18327193469505409528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-metro-carini.it.html

### 7. Piano Monaco
- **id:** `3f224f10-85eb-4d69-bb6f-a97e0c231523`
- **source:** onboarding
- **slug:** `piano-monaco-carini`
- **città:** Carini
- **indirizzo:** Via Madonna delle Grazie, 41/43, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piano-monaco-carini
- **sito:** http://www.pianomonaco.it/
- **Google Maps:** https://maps.google.com/?cid=13062001461768820566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piano-monaco-carini.it.html

### 8. Sicily rooms
- **id:** `24523662-2faa-48e4-9c0a-4798cd2fabb7`
- **source:** onboarding
- **slug:** `sicily-rooms-carini`
- **città:** Carini
- **indirizzo:** Unnamed Road, 90044, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sicily-rooms-carini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3265176753159173224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sicily-rooms-carini.it.html

### 9. Sikelia Bed & Breakfast
- **id:** `7c139712-6c3d-482f-84c4-ac3ed4c5748e`
- **source:** onboarding
- **slug:** `sikelia-bed-breakfast-carini`
- **città:** Carini
- **indirizzo:** parco degli ulivi 1, Via Teseo, 9, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sikelia-bed-breakfast-carini
- **sito:** https://www.booking.com/Share-wnkfU4
- **Google Maps:** https://maps.google.com/?cid=932207873616167648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sikelia-bed-breakfast-carini.it.html

### 10. Vecchia Carrucola
- **id:** `e58776d8-36e4-454f-b5ba-88990146a069`
- **source:** onboarding
- **slug:** `vecchia-carrucola-carini`
- **città:** Carini
- **indirizzo:** P.za San Francesco, 2, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vecchia-carrucola-carini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14294605306905861894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vecchia-carrucola-carini.it.html

### 11. Villa Sul Mare Palermo
- **id:** `0409ff94-c775-4caa-9a24-3c168a321816`
- **source:** onboarding
- **slug:** `villa-sul-mare-palermo-carini`
- **città:** Carini
- **indirizzo:** via Portulaca, 36, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sul-mare-palermo-carini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15982562855832922061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sul-mare-palermo-carini.it.html

### 12. Agriturismo La Molara San Martino
- **id:** `28a027a5-0c6c-4f97-854f-53d75e9b0b8b`
- **source:** onboarding
- **slug:** `agriturismo-la-molara-san-martino-carinola`
- **città:** Carinola
- **indirizzo:** Via Sessa Mignano, 81030 San Martino CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-molara-san-martino-carinola
- **sito:** http://www.agriturismolamolara.it/
- **Google Maps:** https://maps.google.com/?cid=7926576112824663447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-molara-san-martino-carinola.it.html

### 13. Agriturismo Masseria Campierti
- **id:** `cec297a5-0689-4e12-b1a0-4a42f9371c0c`
- **source:** onboarding
- **slug:** `agriturismo-masseria-campierti-carinola`
- **città:** Carinola
- **indirizzo:** Strada Falciano, 81030 Casanova CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-masseria-campierti-carinola
- **sito:** https://www.masseriacampierti.it/
- **Google Maps:** https://maps.google.com/?cid=3071217280379491724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-masseria-campierti-carinola.it.html

### 14. Cascine e Dintorni
- **id:** `64c5791c-2a16-47e2-b3a5-89a86cddeb4b`
- **source:** onboarding
- **slug:** `cascine-e-dintorni-carinola`
- **città:** Carinola
- **indirizzo:** Viale dei Ciliegi, 81057 Casale CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascine-e-dintorni-carinola
- **sito:** http://www.cascineedintorni.it/
- **Google Maps:** https://maps.google.com/?cid=3664279901035264263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascine-e-dintorni-carinola.it.html

### 15. piccolo albergo del musicista
- **id:** `3bb7c43d-fae7-4e29-97cf-4b8d78e23922`
- **source:** onboarding
- **slug:** `piccolo-albergo-del-musicista-carinola`
- **città:** Carinola
- **indirizzo:** Via Claudio Foro, 21, 81030 Ventaroli CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccolo-albergo-del-musicista-carinola
- **sito:** https://piccolo-albergo-del-musicista.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=1598756549657830224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccolo-albergo-del-musicista-carinola.it.html

### 16. Villa Carmela
- **id:** `631935e9-3f85-4116-a0e5-a098f314f455`
- **source:** onboarding
- **slug:** `villa-carmela-carinola`
- **città:** Carinola
- **indirizzo:** Loc, Via Travata, 81037 Fasani CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-carmela-carinola
- **sito:** http://villacarmela.it/
- **Google Maps:** https://maps.google.com/?cid=14042652240725386320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-carmela-carinola.it.html

### 17. Agriturismo Il Nespolo
- **id:** `bfa1e78e-2d02-4dd7-acf1-9021ce33976c`
- **source:** onboarding
- **slug:** `agriturismo-il-nespolo-carisio`
- **città:** Carisio
- **indirizzo:** Strada per Vettignè, 13048 Santhià VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-nespolo-carisio
- **sito:** https://agriturismo-il-nespolo.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=2281592148025881613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-nespolo-carisio.it.html

### 18. Albergo L'Angolo
- **id:** `4cf78878-20d7-44c3-8fa1-bd3af77ae143`
- **source:** onboarding
- **slug:** `albergo-l-angolo-carisio`
- **città:** Carisio
- **indirizzo:** via torino, 3, 13040 Carisio VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-l-angolo-carisio
- **sito:** http://www.hotelangolo.com/HOTELANGOLO/hotel.html
- **Google Maps:** https://maps.google.com/?cid=3486389886983593564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-l-angolo-carisio.it.html

### 19. B&B il Passatempo di Enrica
- **id:** `f2ff9917-8950-46be-bfdf-fb2a727a4c13`
- **source:** onboarding
- **slug:** `b-b-il-passatempo-di-enrica-carisio`
- **città:** Carisio
- **indirizzo:** frazione Vettignè, 13048 Santhià VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-passatempo-di-enrica-carisio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13494658438210742852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-passatempo-di-enrica-carisio.it.html

### 20. Da Ovidio - Fraz.Fornace Crocicchio
- **id:** `3ff3bbe2-af2f-4d25-b199-1ce3480a31c2`
- **source:** onboarding
- **slug:** `da-ovidio-fraz-fornace-crocicchio-carisio`
- **città:** Carisio
- **indirizzo:** SP230, 6, 13030 Carisio VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-ovidio-fraz-fornace-crocicchio-carisio
- **sito:** http://www.daovidio.it/
- **Google Maps:** https://maps.google.com/?cid=1523456464555366591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-ovidio-fraz-fornace-crocicchio-carisio.it.html

### 21. Hotel Ristorante Paladini
- **id:** `9bc7b3b1-9721-48b0-a72a-43365d273882`
- **source:** onboarding
- **slug:** `hotel-ristorante-paladini-carisio`
- **città:** Carisio
- **indirizzo:** Str. Complanare, 16, 13040 Carisio VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-paladini-carisio
- **sito:** https://www.hotelpaladini.com/
- **Google Maps:** https://maps.google.com/?cid=1197981793481092088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-paladini-carisio.it.html

### 22. La Bettola
- **id:** `8dc3e525-62a8-4e14-9149-590d9a552bf7`
- **source:** onboarding
- **slug:** `la-bettola-carisio`
- **città:** Carisio
- **indirizzo:** SS Vercelli-Biella, 4, 13040 Carisio VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bettola-carisio
- **sito:** http://www.labettolahotel.com/LABETTOLAHOTEL/
- **Google Maps:** https://maps.google.com/?cid=11709187024490173817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bettola-carisio.it.html

### 23. Albergo Garni' Martina
- **id:** `47a6e28e-7ba8-4231-866a-1a1d0c91fe04`
- **source:** onboarding
- **slug:** `albergo-garni-martina-carisolo`
- **città:** Carisolo
- **indirizzo:** Via Roncac, 3, 38080 Carisolo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-garni-martina-carisolo
- **sito:** http://www.garnimartina.it/
- **Google Maps:** https://maps.google.com/?cid=10181934543585413788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-garni-martina-carisolo.it.html

### 24. Garni Al Nardis b&b hotel
- **id:** `8d15a554-55b6-42b8-a4b2-7d8efe1017f7`
- **source:** onboarding
- **slug:** `garni-al-nardis-b-b-hotel-carisolo`
- **città:** Carisolo
- **indirizzo:** Via Roncac, 8, 38080 Carisolo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-al-nardis-b-b-hotel-carisolo
- **sito:** http://www.garnialnardis.it/
- **Google Maps:** https://maps.google.com/?cid=8581405884951619799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-al-nardis-b-b-hotel-carisolo.it.html

### 25. Hotel Denny
- **id:** `b61142b1-8989-4d14-b2f4-954b926e6085`
- **source:** onboarding
- **slug:** `hotel-denny-carisolo`
- **città:** Carisolo
- **indirizzo:** Via Giuseppe Garibaldi, 4, 38080 Carisolo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-denny-carisolo
- **sito:** http://www.hoteldennypinzolo.it/
- **Google Maps:** https://maps.google.com/?cid=8242899318962838599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-denny-carisolo.it.html

### 26. Hotel Orso Grigio
- **id:** `19f57eb6-fac1-42b9-a4cf-6dd4d45be1c2`
- **source:** onboarding
- **slug:** `hotel-orso-grigio-carisolo`
- **città:** Carisolo
- **indirizzo:** Via Roncac, 6, 38080 Carisolo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-orso-grigio-carisolo
- **sito:** https://www.hotel-orsogrigio.it/it/
- **Google Maps:** https://maps.google.com/?cid=14612068026850577588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-orso-grigio-carisolo.it.html

### 27. Residence Rta La Rosa Delle Dolomiti
- **id:** `161addf8-ac6d-4deb-ba7f-5324be473353`
- **source:** onboarding
- **slug:** `residence-rta-la-rosa-delle-dolomiti-carisolo`
- **città:** Carisolo
- **indirizzo:** Via Alcide de Gasperi, 5, 38080 Carisolo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-rta-la-rosa-delle-dolomiti-carisolo
- **sito:** http://www.rosadolomiti.it/
- **Google Maps:** https://maps.google.com/?cid=3329054492974346839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-rta-la-rosa-delle-dolomiti-carisolo.it.html

### 28. Ristorante Locanda dal Giulio al Fratè
- **id:** `002c0fec-1609-4461-bf32-4df13d07e704`
- **source:** onboarding
- **slug:** `ristorante-locanda-dal-giulio-al-frate-carisolo`
- **città:** Carisolo
- **indirizzo:** SS239, 5, 38086 Sant'Antonio di Mavignola TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-locanda-dal-giulio-al-frate-carisolo
- **sito:** http://www.locandadalgiulio.it/
- **Google Maps:** https://maps.google.com/?cid=8713444987738875589&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-locanda-dal-giulio-al-frate-carisolo.it.html

### 29. Agriturismo Aia Della Foresta
- **id:** `4f7c8844-da73-4cc5-9927-e600def009a0`
- **source:** onboarding
- **slug:** `agriturismo-aia-della-foresta-carlantino`
- **città:** Carlantino
- **indirizzo:** Contrada Foresta, 86040 Macchia Valfortore (CB)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-aia-della-foresta-carlantino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10015215667900351476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-aia-della-foresta-carlantino.it.html

### 30. Agriturismo De Girolamo (Equiturismo)
- **id:** `8843989e-465a-4a17-a528-9575d360e4f5`
- **source:** onboarding
- **slug:** `agriturismo-de-girolamo-equiturismo-carlantino`
- **città:** Carlantino
- **indirizzo:** c/da macchie, 86044 Colletorto (CB)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-de-girolamo-equiturismo-carlantino
- **sito:** https://www.agriturismodegirolamo.it/
- **Google Maps:** https://maps.google.com/?cid=13148380331085826801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-de-girolamo-equiturismo-carlantino.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

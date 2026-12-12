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

## Batch 277 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Moulin de la galette
- **id:** `6c8b723a-fb74-4acc-83d9-1d3d49d03d9f`
- **source:** onboarding
- **slug:** `moulin-de-la-galette-canegrate`
- **città:** Canegrate
- **indirizzo:** Via Mulino Galletto, 20039 Canegrate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/moulin-de-la-galette-canegrate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=816830011591990352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/moulin-de-la-galette-canegrate.it.html

### 2. Agriturismo Cascina Bo
- **id:** `0f920c34-4a98-4da3-917a-11f201c0767e`
- **source:** onboarding
- **slug:** `agriturismo-cascina-bo-canelli`
- **città:** Canelli
- **indirizzo:** Reg. Castellazzi, 26, 14053 Canelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-bo-canelli
- **sito:** https://www.cascinabo.it/
- **Google Maps:** https://maps.google.com/?cid=17605004857958518650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-bo-canelli.it.html

### 3. Agriturismo La Luna E I Falo
- **id:** `cc2d8a3d-abb8-41d8-abe0-f7b0f8d1322b`
- **source:** onboarding
- **slug:** `agriturismo-la-luna-e-i-falo-canelli`
- **città:** Canelli
- **indirizzo:** Regione Aie, 37, 14053 Canelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-luna-e-i-falo-canelli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2201525384359445297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-luna-e-i-falo-canelli.it.html

### 4. Agriturist Rupestr
- **id:** `9f20d7f9-0474-4793-b2b6-07ea8c08610a`
- **source:** onboarding
- **slug:** `agriturist-rupestr-canelli`
- **città:** Canelli
- **indirizzo:** Regione Pian Canelli, 12, 14053 Canelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturist-rupestr-canelli
- **sito:** https://rupestr.com/
- **Google Maps:** https://maps.google.com/?cid=13630049800109089880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturist-rupestr-canelli.it.html

### 5. B&B Ca 'nsel Bric
- **id:** `273b13f4-e5d9-43bb-bc6b-d61f64cf6aa2`
- **source:** onboarding
- **slug:** `b-b-ca-nsel-bric-canelli`
- **città:** Canelli
- **indirizzo:** Str. Castellero, 34, 14053 Canelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-nsel-bric-canelli
- **sito:** https://completedstay.com/ca-nsel-bric-canelli/
- **Google Maps:** https://maps.google.com/?cid=11895562825313677170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-nsel-bric-canelli.it.html

### 6. B&B Cascina Frati
- **id:** `95be6689-a908-4b05-bfbe-f3050766823c`
- **source:** onboarding
- **slug:** `b-b-cascina-frati-canelli`
- **città:** Canelli
- **indirizzo:** Via Commendatore Lazzaro Bocchino, 23, 14053 Canelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-frati-canelli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7305094832345040894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-frati-canelli.it.html

### 7. Bed and Breakfast View & Wine Asti
- **id:** `b9893157-5254-4c3c-b64f-cc6fbd0aeb60`
- **source:** onboarding
- **slug:** `bed-and-breakfast-view-wine-asti-canelli`
- **città:** Canelli
- **indirizzo:** Costa Belvedere, 14053 Canelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-view-wine-asti-canelli
- **sito:** https://view-wine.com/
- **Google Maps:** https://maps.google.com/?cid=18143644564338127662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-view-wine-asti-canelli.it.html

### 8. Camere Centro Storico
- **id:** `52b5eb8f-ee26-4bc1-8a55-9b1809f1db10`
- **source:** onboarding
- **slug:** `camere-centro-storico-canelli`
- **città:** Canelli
- **indirizzo:** Via XX Settembre, 14, piazza Amedeo d'Aosta, 26, 14053 Canelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-centro-storico-canelli
- **sito:** https://camerecentrostorico.it/
- **Google Maps:** https://maps.google.com/?cid=8306936548721486152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-centro-storico-canelli.it.html

### 9. Hotel I TRE POGGI
- **id:** `1e089f63-b63b-40a8-af7b-09dcd1a8c12a`
- **source:** onboarding
- **slug:** `hotel-i-tre-poggi-canelli`
- **città:** Canelli
- **indirizzo:** Regione Merlini, 22, 14053 Canelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-i-tre-poggi-canelli
- **sito:** http://itrepoggi.it/
- **Google Maps:** https://maps.google.com/?cid=6306347204006565422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-i-tre-poggi-canelli.it.html

### 10. Hotel Ristorante Grappolo d'Oro
- **id:** `b6483d45-5772-4cd4-9355-c90108c2ff49`
- **source:** onboarding
- **slug:** `hotel-ristorante-grappolo-d-oro-canelli`
- **città:** Canelli
- **indirizzo:** Viale Risorgimento, 59/61, 14053 Canelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-grappolo-d-oro-canelli
- **sito:** http://www.grappolodorocanelli.it/
- **Google Maps:** https://maps.google.com/?cid=914492199296707292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-grappolo-d-oro-canelli.it.html

### 11. L'aja della Mirusina - Piedmont Resort Monferrato Langhe
- **id:** `96f2f632-e7f8-4dec-adce-b7aed428e775`
- **source:** onboarding
- **slug:** `l-aja-della-mirusina-piedmont-resort-monferrato-canelli`
- **città:** Canelli
- **indirizzo:** Regione S. Giovanni, 110, 14053 Canelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-aja-della-mirusina-piedmont-resort-monferrato-canelli
- **sito:** https://www.mirusina.it/
- **Google Maps:** https://maps.google.com/?cid=10853067372558131093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-aja-della-mirusina-piedmont-resort-monferrato-canelli.it.html

### 12. La Martinella Bio
- **id:** `2833eb90-901b-4843-ad5f-7c7852ed414d`
- **source:** onboarding
- **slug:** `la-martinella-bio-canelli`
- **città:** Canelli
- **indirizzo:** Via Regione Castagnole, 80, 14053 Canelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-martinella-bio-canelli
- **sito:** http://www.martinellabio.it/
- **Google Maps:** https://maps.google.com/?cid=3327992094347632122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-martinella-bio-canelli.it.html

### 13. Relais Villa Del Borgo
- **id:** `d7336b30-b3db-4f24-a859-442cba95b37e`
- **source:** onboarding
- **slug:** `relais-villa-del-borgo-canelli`
- **città:** Canelli
- **indirizzo:** Via Castello, 1, 14053 Canelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-villa-del-borgo-canelli
- **sito:** https://relaisvilladelborgo.com/
- **Google Maps:** https://maps.google.com/?cid=842129088938534580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-villa-del-borgo-canelli.it.html

### 14. Villa Chiara Hotel
- **id:** `8d097d46-d5fc-4331-b9c6-c5237aa08db4`
- **source:** onboarding
- **slug:** `villa-chiara-hotel-canelli`
- **città:** Canelli
- **indirizzo:** Via Roma, 6, 14053 Canelli AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-chiara-hotel-canelli
- **sito:** https://www.villachiarahotel.it/
- **Google Maps:** https://maps.google.com/?cid=16800309992283659270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-chiara-hotel-canelli.it.html

### 15. Agriturismo Casal Grande
- **id:** `be93f6a3-778a-4cd0-97a7-6255d058b654`
- **source:** onboarding
- **slug:** `agriturismo-casal-grande-canepina`
- **città:** Canepina
- **indirizzo:** Strada Canepina - Soriano, 2, 01030 Canepina VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casal-grande-canepina
- **sito:** http://www.agriturismocasalgrande.com/
- **Google Maps:** https://maps.google.com/?cid=12065113849855873216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casal-grande-canepina.it.html

### 16. B&B All’Ombra della Torre
- **id:** `99548c96-be1a-4cd3-9ec8-0679de271c0a`
- **source:** onboarding
- **slug:** `b-b-all-ombra-della-torre-canepina`
- **città:** Canepina
- **indirizzo:** Via Alberto Cencelli, 21, 01034 Fabrica di Roma VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-all-ombra-della-torre-canepina
- **sito:** http://allombradellatorre.info/
- **Google Maps:** https://maps.google.com/?cid=1022246841296481205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-all-ombra-della-torre-canepina.it.html

### 17. Balletti Park Hotel
- **id:** `77713210-5df3-4bef-841d-9e33eb8e3b17`
- **source:** onboarding
- **slug:** `balletti-park-hotel-canepina`
- **città:** Canepina
- **indirizzo:** Via Umbria, 2/a, 01100 San Martino Al Cimino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/balletti-park-hotel-canepina
- **sito:** https://www.balletti.com/
- **Google Maps:** https://maps.google.com/?cid=5925896479585957705&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/balletti-park-hotel-canepina.it.html

### 18. Albergo Al Castello
- **id:** `0346fe1d-b50d-4328-86a2-6b13d8f6c3d2`
- **source:** onboarding
- **slug:** `albergo-al-castello-caneva`
- **città:** Caneva
- **indirizzo:** Via Zat Sereno, 1, 33070 Caneva PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-castello-caneva
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7790466678060134325&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-castello-caneva.it.html

### 19. Casa Barzan - Double Room
- **id:** `774eed0b-67c5-4d80-870c-d90da93165e1`
- **source:** onboarding
- **slug:** `casa-barzan-double-room-barzan`
- **città:** Caneva
- **indirizzo:** 33070 Caneva PN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-barzan-double-room-barzan
- **sito:** https://www.bluepillow.it/search/5b37025c7c00cb0738f25dfc?dest=bkng&cat=House&lat=45.95061&lng=12.44777&language=it
- **Google Maps:** https://maps.google.com/?cid=6853614816865313806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-barzan-double-room-barzan.it.html

### 20. Hotel Dall'Ongaro
- **id:** `77ab6ba3-7627-430e-8bf1-bf8d439d3bbc`
- **source:** onboarding
- **slug:** `hotel-dall-ongaro-caneva`
- **città:** Caneva
- **indirizzo:** Piazza G. Mazzini, 41, 33080 Prata di Pordenone PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dall-ongaro-caneva
- **sito:** https://www.albergodallongaro.it/it/home
- **Google Maps:** https://maps.google.com/?cid=18202840793818056171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dall-ongaro-caneva.it.html

### 21. Tenuta Malvolti - Al Vecchio Convento
- **id:** `465e55ac-7112-4eb6-848d-55d4fc2bade7`
- **source:** onboarding
- **slug:** `tenuta-malvolti-al-vecchio-convento-caneva`
- **città:** Caneva
- **indirizzo:** Via Poloni, 7, 31020 Castello Roganzuolo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-malvolti-al-vecchio-convento-caneva
- **sito:** http://tenutamalvolti.it/
- **Google Maps:** https://maps.google.com/?cid=2505829118118512029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-malvolti-al-vecchio-convento-caneva.it.html

### 22. Villa Ca' Damiani Rooms & Apartments
- **id:** `d3ab026c-fc5c-4e29-84a4-b018875b7b48`
- **source:** onboarding
- **slug:** `villa-ca-damiani-rooms-apartments-caneva`
- **città:** Caneva
- **indirizzo:** Via Vittorio Veneto, 5, 33070 Caneva PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-ca-damiani-rooms-apartments-caneva
- **sito:** https://www.cadamiani.com/
- **Google Maps:** https://maps.google.com/?cid=10943074882011558362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-ca-damiani-rooms-apartments-caneva.it.html

### 23. Villa Toderini
- **id:** `47c999f8-4c43-4b99-a27d-28ac5608f787`
- **source:** onboarding
- **slug:** `villa-toderini-caneva`
- **città:** Caneva
- **indirizzo:** Via Roma, 4/A, 31013 Codogné TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-toderini-caneva
- **sito:** http://www.villatoderini.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=9426578891757547449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-toderini-caneva.it.html

### 24. Al Qatta B&B
- **id:** `8c642c50-c83a-4d8d-baf7-ff29d57523fc`
- **source:** onboarding
- **slug:** `al-qatta-b-b-canicatt`
- **città:** Canicattì
- **indirizzo:** Via A. Manzoni, 134, 92024 Canicattì AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-qatta-b-b-canicatt
- **sito:** http://www.alqattabb.it/
- **Google Maps:** https://maps.google.com/?cid=6334566712731926513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-qatta-b-b-canicatt.it.html

### 25. Area Sud Affittacamere
- **id:** `e9c06c7d-3c61-48dc-b71f-c6c508193070`
- **source:** onboarding
- **slug:** `area-sud-affittacamere-canicatt`
- **città:** Canicattì
- **indirizzo:** Via Maiorana, 20, 92024 Canicattì AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/area-sud-affittacamere-canicatt
- **sito:** https://areasudcanicatti.com/
- **Google Maps:** https://maps.google.com/?cid=10818615231816952826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/area-sud-affittacamere-canicatt.it.html

### 26. Attico dei Templi
- **id:** `6554e029-0015-4723-aa84-c0aafd005c9a`
- **source:** onboarding
- **slug:** `attico-dei-templi-canicatt`
- **città:** Canicattì
- **indirizzo:** SS122, Contrada Aquilata, 92024 Canicattì AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/attico-dei-templi-canicatt
- **sito:** http://canicatti.com.es/
- **Google Maps:** https://maps.google.com/?cid=4335514704409502404&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/attico-dei-templi-canicatt.it.html

### 27. B&B Le Tre Perle
- **id:** `2ddd7927-e846-47a8-9a1d-17de2bda9edb`
- **source:** onboarding
- **slug:** `b-b-le-tre-perle-canicatt`
- **città:** Canicattì
- **indirizzo:** V. Senatore Sammartino, 68, 92024 Canicattì AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-tre-perle-canicatt
- **sito:** https://letreperle.it/
- **Google Maps:** https://maps.google.com/?cid=18216421794706171843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-tre-perle-canicatt.it.html

### 28. B&B QUATTRO TESORI
- **id:** `9482b47e-e1fb-4b6b-961b-e9699a85a26b`
- **source:** onboarding
- **slug:** `b-b-quattro-tesori-canicatt`
- **città:** Canicattì
- **indirizzo:** Via Umbria, 4, 92024 Canicattì AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-quattro-tesori-canicatt
- **sito:** https://connecterstay.eu/bnb-quattro-tesori-canicatti
- **Google Maps:** https://maps.google.com/?cid=10670559225767954219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-quattro-tesori-canicatt.it.html

### 29. B&B Vittorio Emanuele
- **id:** `61755f7b-f51d-4a56-8c43-5e04705cffdb`
- **source:** onboarding
- **slug:** `b-b-vittorio-emanuele-canicatt`
- **città:** Canicattì
- **indirizzo:** Via Vittorio Emanuele, 155, 92024 Canicattì AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vittorio-emanuele-canicatt
- **sito:** https://www.bebvittorioemanuele155.it/
- **Google Maps:** https://maps.google.com/?cid=14064055272949132882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vittorio-emanuele-canicatt.it.html

### 30. Beatus B&B
- **id:** `8cc1b400-260a-4805-9e8a-e5cf9ccccfc2`
- **source:** onboarding
- **slug:** `beatus-b-b-canicatt`
- **città:** Canicattì
- **indirizzo:** Via Lepanto, 282, 92024 Canicattì AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beatus-b-b-canicatt
- **sito:** https://beatusbb.it/
- **Google Maps:** https://maps.google.com/?cid=9197984278283350054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beatus-b-b-canicatt.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

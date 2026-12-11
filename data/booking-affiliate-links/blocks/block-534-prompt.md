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

## Batch 534 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Park Hotel Centro Congressi
- **id:** `536cc40e-6415-4749-859f-fc0d91d28dce`
- **source:** onboarding
- **slug:** `park-hotel-centro-congressi-potenza`
- **città:** Potenza
- **indirizzo:** E847, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-centro-congressi-potenza
- **sito:** http://www.parkhotelpotenza.com/
- **Google Maps:** https://maps.google.com/?cid=5728228757381779989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-centro-congressi-potenza.it.html

### 2. Residence le Palme
- **id:** `f9af382e-91bc-480b-8bb2-7d65309d280b`
- **source:** onboarding
- **slug:** `residence-le-palme-potenza`
- **città:** Potenza
- **indirizzo:** Via dei Mille, 45/f 85100, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-le-palme-potenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1523664421370573166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-le-palme-potenza.it.html

### 3. Tourist Hotel
- **id:** `0dadb461-2272-45fe-998b-84e4a467b812`
- **source:** onboarding
- **slug:** `tourist-hotel-potenza`
- **città:** Potenza
- **indirizzo:** Via Vescovado, 4, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tourist-hotel-potenza
- **sito:** http://www.touristhotelpotenza.com/
- **Google Maps:** https://maps.google.com/?cid=18317427150630669842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tourist-hotel-potenza.it.html

### 4. TRE CANCELLI ROOMS
- **id:** `4cff54a8-d2d9-474e-98c1-a6c9d2a378aa`
- **source:** onboarding
- **slug:** `tre-cancelli-rooms-potenza`
- **città:** Potenza
- **indirizzo:** Via Potito Petrone, 85100 Potenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tre-cancelli-rooms-potenza
- **sito:** http://www.trecancellirooms.com/
- **Google Maps:** https://maps.google.com/?cid=18334452777087512159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tre-cancelli-rooms-potenza.it.html

### 5. Hotel Miramonti
- **id:** `198b2728-23cf-4564-8711-d6973066d053`
- **source:** onboarding
- **slug:** `hotel-miramonti-pove-del-grappa`
- **città:** Pove del Grappa
- **indirizzo:** Via Guglielmo Marconi, 1, 36020 Pove del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-pove-del-grappa
- **sito:** http://www.miramontibassano.com/
- **Google Maps:** https://maps.google.com/?cid=14344040579058054565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-pove-del-grappa.it.html

### 6. Green Hotel Di Roberta Di Pastena
- **id:** `ebcc34e5-3efc-4fad-8c82-8ba2e649498a`
- **source:** onboarding
- **slug:** `green-hotel-di-roberta-di-pastena-casalmaggiore`
- **città:** Poviglio
- **indirizzo:** Via Parma, 144, 42028 Poviglio RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-hotel-di-roberta-di-pastena-casalmaggiore
- **sito:** http://www.greenhotel.re.it/
- **Google Maps:** https://maps.google.com/?cid=16737394819844616450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-hotel-di-roberta-di-pastena-casalmaggiore.it.html

### 7. Alloggio Agriturismo Cort di Branc
- **id:** `4403987e-d5fe-40f3-8194-34443b98b923`
- **source:** onboarding
- **slug:** `alloggio-agriturismo-cort-di-branc-povoletto`
- **città:** Povoletto
- **indirizzo:** Piazza S. Martino, 6, 33040 Povoletto UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-agriturismo-cort-di-branc-povoletto
- **sito:** https://alloggio-agriturismo-cort-di-branc.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=13003238517136441164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-agriturismo-cort-di-branc-povoletto.it.html

### 8. QC Terme Dolomiti
- **id:** `ab008e8c-91d9-4501-b806-7f8758a0d33d`
- **source:** onboarding
- **slug:** `qc-terme-dolomiti-pozza-di-fassa`
- **città:** Pozza di Fassa
- **indirizzo:** Strada de Bagnes, 21, 38036 Pozza di Fassa (TN), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/qc-terme-dolomiti-pozza-di-fassa
- **sito:** https://www.qcterme.com/en/qc-dolomiti-spa-resort
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=QC%20Terme%20Dolomiti%2046.43572%2011.690831
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/qc-terme-dolomiti-pozza-di-fassa.it.html

### 9. B&B Ambrosia
- **id:** `3040c4eb-5c96-487c-9356-f1aab27aee98`
- **source:** onboarding
- **slug:** `b-b-ambrosia-capriati-a-volturno`
- **città:** Pozzilli
- **indirizzo:** Via Cairoli, 18, 86077 Pozzilli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ambrosia-capriati-a-volturno
- **sito:** https://affittacamere-ambrosia.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=13409665273812831171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ambrosia-capriati-a-volturno.it.html

### 10. B&B hotel La Villa
- **id:** `8f924c56-6078-4952-a873-5ac76f578100`
- **source:** onboarding
- **slug:** `b-b-hotel-la-villa-acquafondata`
- **città:** Pozzilli
- **indirizzo:** Traversa1, Via Atinense, 9/11, 86077 Pozzilli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-la-villa-acquafondata
- **sito:** http://www.lavillapozzilli.it/
- **Google Maps:** https://maps.google.com/?cid=3480391835442470672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-la-villa-acquafondata.it.html

### 11. b&b Il Sorriso
- **id:** `28096be6-af3a-4220-a7de-4a260c984b9a`
- **source:** onboarding
- **slug:** `b-b-il-sorriso-acquafondata`
- **città:** Pozzilli
- **indirizzo:** D.Alighieri, 6 Piano terra, 86077 Pozzilli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-sorriso-acquafondata
- **sito:** https://hotel-stays.eu/b-amp-b-il-sorriso-pozzilli-italy
- **Google Maps:** https://maps.google.com/?cid=4216363487741572852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-sorriso-acquafondata.it.html

### 12. Bed and Breakfast IL CAVALIERE
- **id:** `2cae2cfa-29d5-4ec6-9a04-15eea6ee4b3b`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-cavaliere-capriati-a-volturno`
- **città:** Pozzilli
- **indirizzo:** Via Foglia, 1, 86077 Pozzilli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-cavaliere-capriati-a-volturno
- **sito:** https://cavaliere.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=3374467843882823979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-cavaliere-capriati-a-volturno.it.html

### 13. Emmanuel Hotel Ristorante Bar
- **id:** `cb73c2e4-0231-4032-9994-e327a0f4df04`
- **source:** onboarding
- **slug:** `emmanuel-hotel-ristorante-bar-capriati-a-volturno`
- **città:** Pozzilli
- **indirizzo:** Via Atinense, 23, 86077 Pozzilli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/emmanuel-hotel-ristorante-bar-capriati-a-volturno
- **sito:** http://www.albergoemmanuel.it/
- **Google Maps:** https://maps.google.com/?cid=2688726505495519552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/emmanuel-hotel-ristorante-bar-capriati-a-volturno.it.html

### 14. Gerberarooms
- **id:** `4928165e-c789-496b-b0d8-f8112fcffb5f`
- **source:** onboarding
- **slug:** `gerberarooms-acquafondata`
- **città:** Pozzilli
- **indirizzo:** Via Atinense, 27/A, 86077 Pozzilli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gerberarooms-acquafondata
- **sito:** https://www.gerberarooms.it/
- **Google Maps:** https://maps.google.com/?cid=12556934291608571725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gerberarooms-acquafondata.it.html

### 15. Giosam Bed & Breakfast
- **id:** `2ff0be72-b8ba-4c50-980e-2eed10f7d5eb`
- **source:** onboarding
- **slug:** `giosam-bed-breakfast-acquafondata`
- **città:** Pozzilli
- **indirizzo:** Via Atinense, 14, 86077 Pozzilli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giosam-bed-breakfast-acquafondata
- **sito:** https://giosam-bed-breakfast.miglioriviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=2347669592947165287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giosam-bed-breakfast-acquafondata.it.html

### 16. Hotel Dora - Parco della Ristorazione
- **id:** `c4ee529d-dbea-4042-9ff3-ca57dcc4025f`
- **source:** onboarding
- **slug:** `hotel-dora-parco-della-ristorazione-capriati-a-volturno`
- **città:** Pozzilli
- **indirizzo:** SS 85 Venafrana, 86077 Pozzilli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dora-parco-della-ristorazione-capriati-a-volturno
- **sito:** http://www.hoteldora.it/
- **Google Maps:** https://maps.google.com/?cid=12042350543930309811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dora-parco-della-ristorazione-capriati-a-volturno.it.html

### 17. Hotel Riggioni
- **id:** `f25f10f8-5a26-4c2d-81c7-7b03ed41eda7`
- **source:** onboarding
- **slug:** `hotel-riggioni-capriati-a-volturno`
- **città:** Pozzilli
- **indirizzo:** Via Atinense, 17/19, 86077 Pozzilli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riggioni-capriati-a-volturno
- **sito:** http://hotelriggioni.com/
- **Google Maps:** https://maps.google.com/?cid=10813149246782531931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riggioni-capriati-a-volturno.it.html

### 18. Ristorante Agriturismo Le Caiazzane
- **id:** `87d98bcc-d25b-40dc-8db5-b016ae232e0d`
- **source:** onboarding
- **slug:** `ristorante-agriturismo-le-caiazzane-capriati-a-volturno`
- **città:** Pozzilli
- **indirizzo:** Via Atinense, 33, 86077 Pozzilli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-agriturismo-le-caiazzane-capriati-a-volturno
- **sito:** https://www.aziendarocchio.it/
- **Google Maps:** https://maps.google.com/?cid=8589653009290185595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-agriturismo-le-caiazzane-capriati-a-volturno.it.html

### 19. GD Hotels
- **id:** `20327831-ec41-4120-8512-4a844dfcac0d`
- **source:** onboarding
- **slug:** `gd-hotels-pozzolo-formigaro`
- **città:** Pozzolo Formigaro
- **indirizzo:** Via Belvedere, 45, 15068 Pozzolo Formigaro AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gd-hotels-pozzolo-formigaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14368339365149933467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gd-hotels-pozzolo-formigaro.it.html

### 20. B&B Ferdinando' s House
- **id:** `e1fd5261-bede-4360-bc9d-fa927d69c12a`
- **source:** onboarding
- **slug:** `b-b-ferdinando-s-house-pozzomaggiore`
- **città:** Pozzomaggiore
- **indirizzo:** Via Concordia, 19/e, 07018 Pozzomaggiore SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ferdinando-s-house-pozzomaggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13753398007246033950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ferdinando-s-house-pozzomaggiore.it.html

### 21. Bed & Breakfast S'Ena
- **id:** `dab43b49-0886-43b9-bd59-d24be9b381a7`
- **source:** onboarding
- **slug:** `bed-breakfast-s-ena-pozzomaggiore`
- **città:** Pozzomaggiore
- **indirizzo:** Via S. Pietro, 9, 07018 Pozzomaggiore SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-s-ena-pozzomaggiore
- **sito:** https://directy.eu/bnb-snea-pozzomaggiore
- **Google Maps:** https://maps.google.com/?cid=13090918405381808572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-s-ena-pozzomaggiore.it.html

### 22. Ca' delle Rose
- **id:** `4eadc340-55f2-44f1-a70c-7025f60eb66a`
- **source:** onboarding
- **slug:** `ca-delle-rose-pozzonovo`
- **città:** Pozzonovo
- **indirizzo:** Via Canaletta Inferiore, 1, 35040 Pozzonovo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-delle-rose-pozzonovo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4788968821750419719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-delle-rose-pozzonovo.it.html

### 23. Agriturismo San Martino
- **id:** `9e1f9dd5-90d1-4ad5-9550-539140316789`
- **source:** onboarding
- **slug:** `agriturismo-san-martino-pozzuoli`
- **città:** Pozzuoli
- **indirizzo:** Via Pietrarsa, 17, 80078 Pozzuoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-martino-pozzuoli
- **sito:** http://www.agriturismosmartino.com/
- **Google Maps:** https://maps.google.com/?cid=6762333249629994231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-martino-pozzuoli.it.html

### 24. Avernum Relais
- **id:** `dbdfa4bf-c0c9-4ee7-9138-9ea6763b1283`
- **source:** onboarding
- **slug:** `avernum-relais-pozzuoli`
- **città:** Pozzuoli
- **indirizzo:** Via Lago D'Averno, 7, 80078 Pozzuoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/avernum-relais-pozzuoli
- **sito:** https://www.avernumrelais.it/
- **Google Maps:** https://maps.google.com/?cid=7974023410863556093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/avernum-relais-pozzuoli.it.html

### 25. Grand Hotel Serapide
- **id:** `4e6d9a16-33a2-4ff3-a11d-a7bcdd005b3a`
- **source:** onboarding
- **slug:** `grand-hotel-serapide-pozzuoli`
- **città:** Pozzuoli
- **indirizzo:** Via S. Gennaro Agnano, 34, 80078 Pozzuoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-serapide-pozzuoli
- **sito:** https://www.grandhotelserapide.it/
- **Google Maps:** https://maps.google.com/?cid=17997277959111142003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-serapide-pozzuoli.it.html

### 26. Hotel Agave
- **id:** `d387229d-025c-439e-869b-00ac235ae4d0`
- **source:** onboarding
- **slug:** `hotel-agave-pozzuoli`
- **città:** Pozzuoli
- **indirizzo:** SS. 7/IV Domitiana, Km 53, 80078 Pozzuoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-agave-pozzuoli
- **sito:** http://www.agavehotel.it/
- **Google Maps:** https://maps.google.com/?cid=1832332278535046776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-agave-pozzuoli.it.html

### 27. Hotel Gli Dei
- **id:** `a0f86340-8cf0-4396-9bd0-400e62abc3be`
- **source:** onboarding
- **slug:** `hotel-gli-dei-agli`
- **città:** Pozzuoli
- **indirizzo:** Via Coste D'Agnano, 21, 80078 Pozzuoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gli-dei-agli
- **sito:** http://www.hotelglidei.com/
- **Google Maps:** https://maps.google.com/?cid=6334696334552815998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gli-dei-agli.it.html

### 28. Il Giardino dell'Orco
- **id:** `e0c264dc-470c-4549-ab13-3391dc15c50c`
- **source:** onboarding
- **slug:** `il-giardino-dell-orco-pozzuoli`
- **città:** Pozzuoli
- **indirizzo:** Via Lago Averno, Lato Sinistro, 6, 80078 Pozzuoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-dell-orco-pozzuoli
- **sito:** http://www.ilgiardinodellorco.it/
- **Google Maps:** https://maps.google.com/?cid=4343305255274939787&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-dell-orco-pozzuoli.it.html

### 29. Kira suite and rooms
- **id:** `2fc299e1-3f46-4a94-80cf-e726ed97655e`
- **source:** onboarding
- **slug:** `kira-suite-and-rooms-pozzuoli`
- **città:** Pozzuoli
- **indirizzo:** Via Palinuro, 25, 80078 Pozzuoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kira-suite-and-rooms-pozzuoli
- **sito:** https://www.kirasuiteandrooms.com/
- **Google Maps:** https://maps.google.com/?cid=11288402587630344865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kira-suite-and-rooms-pozzuoli.it.html

### 30. Suite B&B Mustafà pozzuoli
- **id:** `605262f8-409e-4a9b-b271-eefd00a69e28`
- **source:** onboarding
- **slug:** `suite-b-b-mustafa-pozzuoli-pozzuoli`
- **città:** Pozzuoli
- **indirizzo:** Vico Magazzini, 80078 Pozzuoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-b-b-mustafa-pozzuoli-pozzuoli
- **sito:** https://mustafaalporto.eatbu.com/?lang=it
- **Google Maps:** https://maps.google.com/?cid=12684176691322141640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-b-b-mustafa-pozzuoli-pozzuoli.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

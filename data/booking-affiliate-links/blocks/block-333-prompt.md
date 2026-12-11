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

## Batch 333 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Nonna Elvira
- **id:** `e067d821-62cc-4055-bfe5-871058be09ed`
- **source:** onboarding
- **slug:** `b-b-nonna-elvira-ausonia`
- **città:** Castelforte
- **indirizzo:** Via Carlo Pisacane, 04021 Castelforte LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nonna-elvira-ausonia
- **sito:** http://www.nonnaelvira.eu/
- **Google Maps:** https://maps.google.com/?cid=4576995753168440315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nonna-elvira-ausonia.it.html

### 2. Villa Tartaruga
- **id:** `712ca344-413d-411c-99fe-fa5284fc278b`
- **source:** onboarding
- **slug:** `villa-tartaruga-castelfranco-emilia`
- **città:** Castelfranco Emilia
- **indirizzo:** Via Garzolè, 41/43, 41013 Castelfranco Emilia MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-tartaruga-castelfranco-emilia
- **sito:** http://www.villatartaruga.it/
- **Google Maps:** https://maps.google.com/?cid=7438697222790935469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-tartaruga-castelfranco-emilia.it.html

### 3. Agriturismo Cà Amedeo
- **id:** `85c48a7d-6311-44a5-958c-5b3782fd7140`
- **source:** onboarding
- **slug:** `agriturismo-ca-amedeo-camposampiero`
- **città:** Castelfranco Veneto
- **indirizzo:** Via Sabbionare, 28, 31033 Castelfranco Veneto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-amedeo-camposampiero
- **sito:** http://www.caamedeo.com/
- **Google Maps:** https://maps.google.com/?cid=435615001677449241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-amedeo-camposampiero.it.html

### 4. Albergo Al Moretto di Luciana Rigato & C. S.a.s.
- **id:** `83725177-d90f-4ee5-aae2-0d51a15c4949`
- **source:** onboarding
- **slug:** `albergo-al-moretto-di-luciana-rigato-c-s-a-s-castelfranco-veneto`
- **città:** Castelfranco Veneto
- **indirizzo:** Via S. Pio X, 10, 31033 Castelfranco Veneto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-moretto-di-luciana-rigato-c-s-a-s-castelfranco-veneto
- **sito:** http://www.albergoalmoretto.it/
- **Google Maps:** https://maps.google.com/?cid=11980102027299247054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-moretto-di-luciana-rigato-c-s-a-s-castelfranco-veneto.it.html

### 5. HOME HOTEL
- **id:** `08b54a8c-ba44-4fcf-8289-d1a3ea25afe9`
- **source:** onboarding
- **slug:** `home-hotel-castelfranco-veneto`
- **città:** Castelfranco Veneto
- **indirizzo:** Borgo Treviso, 196, 31033 Castelfranco Veneto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/home-hotel-castelfranco-veneto
- **sito:** https://www.homehotelcastelfranco.com/
- **Google Maps:** https://maps.google.com/?cid=14562141645809233690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/home-hotel-castelfranco-veneto.it.html

### 6. Agriturismo Le Poscole Al Canton
- **id:** `6ed8f473-f107-456f-bdb6-269bdceca738`
- **source:** onboarding
- **slug:** `agriturismo-le-poscole-al-canton-castelgomberto`
- **città:** Castelgomberto
- **indirizzo:** Strada Comunale Canton, 17, 36070 Castelgomberto VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-poscole-al-canton-castelgomberto
- **sito:** https://agriturismoleposcole.it/
- **Google Maps:** https://maps.google.com/?cid=10325288815471515711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-poscole-al-canton-castelgomberto.it.html

### 7. Il rifugio delle stelle
- **id:** `8d333fce-0900-47d9-a7ef-f0f1ad3bcc24`
- **source:** onboarding
- **slug:** `il-rifugio-delle-stelle-castelgrande`
- **città:** Castelgrande
- **indirizzo:** Contrada pistello, grande 12, 85050 Castelgrande PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-rifugio-delle-stelle-castelgrande
- **sito:** http://www.ilrifugiodellestelle.it/
- **Google Maps:** https://maps.google.com/?cid=6400861945066074097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-rifugio-delle-stelle-castelgrande.it.html

### 8. CASA DEI CILIEGI - CIN IT005025B4M23OALTY
- **id:** `f921c79c-77fb-45d6-b6b2-83790f53d2c2`
- **source:** onboarding
- **slug:** `casa-dei-ciliegi-cin-it005025b4m23oalty-castell-alfero`
- **città:** Castell'Alfero
- **indirizzo:** Regione Perno, 132, 14033 Castell'Alfero AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dei-ciliegi-cin-it005025b4m23oalty-castell-alfero
- **sito:** http://www.casadeiciliegi.asti.it/
- **Google Maps:** https://maps.google.com/?cid=9006410193713017092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dei-ciliegi-cin-it005025b4m23oalty-castell-alfero.it.html

### 9. Cora Hotels Leon d'Oro Castell'Arquato
- **id:** `2e006584-aef8-413f-83c1-cec9968b2c1f`
- **source:** onboarding
- **slug:** `cora-hotels-leon-d-oro-castell-arquato-castell-arquato`
- **città:** Castell'Arquato
- **indirizzo:** Piazza Europa, 6, 29014 Castell'Arquato PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cora-hotels-leon-d-oro-castell-arquato-castell-arquato
- **sito:** https://www.corahotelsleondoro.com/
- **Google Maps:** https://maps.google.com/?cid=18166994891468130059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cora-hotels-leon-d-oro-castell-arquato-castell-arquato.it.html

### 10. Agriturismo "Don Cesarino" - Az. Agr. Ing. Dario Di Vincenzo
- **id:** `2a8e5c59-27d0-40bc-9734-a64e0765deaf`
- **source:** onboarding
- **slug:** `agriturismo-don-cesarino-az-agr-ing-dario-di-vin-castell-umberto`
- **città:** Castell'Umberto
- **indirizzo:** C.da Palazzo S.Giorgio, n.1, 98070 Castell'Umberto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-don-cesarino-az-agr-ing-dario-di-vin-castell-umberto
- **sito:** http://www.doncesarino.com/
- **Google Maps:** https://maps.google.com/?cid=2299814431803124281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-don-cesarino-az-agr-ing-dario-di-vin-castell-umberto.it.html

### 11. Lo Scoiattolo
- **id:** `255f4c76-ec15-4fde-aa6d-3bbf98d59aa0`
- **source:** onboarding
- **slug:** `lo-scoiattolo-castellafiume`
- **città:** Castellafiume
- **indirizzo:** Via Napoli, 138, 67050 Castellafiume AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-scoiattolo-castellafiume
- **sito:** http://202.30.168.102/
- **Google Maps:** https://maps.google.com/?cid=4547775653217852469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-scoiattolo-castellafiume.it.html

### 12. Affittacamere Case D'Anna - Castellammare del Golfo
- **id:** `6c8750d4-af03-483b-b9a7-8b9a7c55105f`
- **source:** onboarding
- **slug:** `affittacamere-case-d-anna-castellammare-del-golf-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Corso Giuseppe Garibaldi, 122, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-case-d-anna-castellammare-del-golf-castellammare-del-golfo
- **sito:** http://www.casedanna.it/
- **Google Maps:** https://maps.google.com/?cid=6566708312042510716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-case-d-anna-castellammare-del-golf-castellammare-del-golfo.it.html

### 13. B&B A Mare
- **id:** `9371fa78-bded-4871-b4b8-d303af45baec`
- **source:** onboarding
- **slug:** `b-b-a-mare-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** V. Guglielmo Marconi, 195, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-mare-castellammare-del-golfo
- **sito:** https://www.vacanzedelgolfo.it/
- **Google Maps:** https://maps.google.com/?cid=17398622070329040049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-mare-castellammare-del-golfo.it.html

### 14. B&B Casa Azul
- **id:** `dfdb110f-721c-4fcf-abc9-58776c0d227c`
- **source:** onboarding
- **slug:** `b-b-casa-azul-camporeale`
- **città:** Castellammare del Golfo
- **indirizzo:** Contrada Molinello, 31, 91011 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-azul-camporeale
- **sito:** http://www.bbcasazul.com/
- **Google Maps:** https://maps.google.com/?cid=6003820256793453071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-azul-camporeale.it.html

### 15. B&B Pelagos
- **id:** `14ff29d3-9901-4d0b-940b-520b2626ff89`
- **source:** onboarding
- **slug:** `b-b-pelagos-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Contrada Intavolata, 100, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pelagos-castellammare-del-golfo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11202081740895397784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pelagos-castellammare-del-golfo.it.html

### 16. Badia Rooms & Breakfast
- **id:** `d3df3c1a-f394-4423-b847-62461cf75da4`
- **source:** onboarding
- **slug:** `badia-rooms-breakfast-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Via Bizet, 7/9, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/badia-rooms-breakfast-castellammare-del-golfo
- **sito:** https://www.badiarooms.it/
- **Google Maps:** https://maps.google.com/?cid=5179891220408422090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/badia-rooms-breakfast-castellammare-del-golfo.it.html

### 17. Baglio Pocoroba
- **id:** `a7d79c11-21fc-4d43-9ddf-e57dd92ad1f7`
- **source:** onboarding
- **slug:** `baglio-pocoroba-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Contrada Pocoroba, 1, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baglio-pocoroba-castellammare-del-golfo
- **sito:** http://www.pocoroba.it/
- **Google Maps:** https://maps.google.com/?cid=11496938802904653208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baglio-pocoroba-castellammare-del-golfo.it.html

### 18. Bed and Breakfast Castellammare del Golfo Crimiso
- **id:** `b9e93030-f559-4566-89e0-beba024a222b`
- **source:** onboarding
- **slug:** `bed-and-breakfast-castellammare-del-golfo-crimis-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Via Rosario Livatino, 30, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-castellammare-del-golfo-crimis-castellammare-del-golfo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7983051822590185935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-castellammare-del-golfo-crimis-castellammare-del-golfo.it.html

### 19. Casale Ginisara - B&B - Agriturismo - Castellammare del golfo
- **id:** `19484657-ec72-4db2-b890-fe48fa945ac0`
- **source:** onboarding
- **slug:** `casale-ginisara-b-b-agriturismo-castellammare-de-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Contrada Ginisara, 6, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-ginisara-b-b-agriturismo-castellammare-de-castellammare-del-golfo
- **sito:** http://www.casaleginisara.it/
- **Google Maps:** https://maps.google.com/?cid=4469828955133568835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-ginisara-b-b-agriturismo-castellammare-de-castellammare-del-golfo.it.html

### 20. Cerri Hotel
- **id:** `a0c8df4b-ef7b-42c0-8ec2-1e91c86fb781`
- **source:** onboarding
- **slug:** `cerri-hotel-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Via Mascagni, 4, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cerri-hotel-castellammare-del-golfo
- **sito:** http://www.cerrihotel.it/
- **Google Maps:** https://maps.google.com/?cid=7437240362620863054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cerri-hotel-castellammare-del-golfo.it.html

### 21. Cocciu D'Amuri
- **id:** `ab221006-ddf1-4995-ac90-d51db8af60da`
- **source:** onboarding
- **slug:** `cocciu-d-amuri-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Contrada, Via Gemma D'Oro, 34, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cocciu-d-amuri-castellammare-del-golfo
- **sito:** https://cocciu-d-amuri.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=469802847784325027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cocciu-d-amuri-castellammare-del-golfo.it.html

### 22. Hotel Al Madarig
- **id:** `3260757e-84fd-481a-86df-fe6e374fb70e`
- **source:** onboarding
- **slug:** `hotel-al-madarig-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Largo Petrolo, 7, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-madarig-castellammare-del-golfo
- **sito:** http://www.almadarig.com/
- **Google Maps:** https://maps.google.com/?cid=13410766357112447219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-madarig-castellammare-del-golfo.it.html

### 23. Hotel Belvedere Resort
- **id:** `dff9a228-70ca-4ddf-af66-b4cd0d3edc3e`
- **source:** onboarding
- **slug:** `hotel-belvedere-resort-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** SS187, Km 37, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-resort-castellammare-del-golfo
- **sito:** https://www.hotelbelvedereresort.it/
- **Google Maps:** https://maps.google.com/?cid=6268869168685833230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-resort-castellammare-del-golfo.it.html

### 24. Hotel Cala Marina
- **id:** `41810d36-8ef6-4778-b63f-2dedb0d626ec`
- **source:** onboarding
- **slug:** `hotel-cala-marina-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Via Don Leonardo Zangara, n 1, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cala-marina-castellammare-del-golfo
- **sito:** http://www.hotelcalamarina.it/
- **Google Maps:** https://maps.google.com/?cid=9347396677376670923&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cala-marina-castellammare-del-golfo.it.html

### 25. Hotel Cetarium
- **id:** `512f6eeb-ff1a-4ae0-97ed-b69182f78192`
- **source:** onboarding
- **slug:** `hotel-cetarium-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Via Don Leonardo Zangara, 45, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cetarium-castellammare-del-golfo
- **sito:** https://www.hotelcetarium.it/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=5919787515385317998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cetarium-castellammare-del-golfo.it.html

### 26. Hotel Punta Nord - Est
- **id:** `b223ccfb-153e-4340-a568-6f13f1445864`
- **source:** onboarding
- **slug:** `hotel-punta-nord-est-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Viale Leonardo da Vinci, 67, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-punta-nord-est-castellammare-del-golfo
- **sito:** http://www.puntanordest.com/
- **Google Maps:** https://maps.google.com/?cid=13446027828570583441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-punta-nord-est-castellammare-del-golfo.it.html

### 27. Hotel Sopra Le Mura
- **id:** `bf900ff1-7be1-4e5a-9996-a453327c2151`
- **source:** onboarding
- **slug:** `hotel-sopra-le-mura-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Via Giacomo Puccini, 62, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sopra-le-mura-castellammare-del-golfo
- **sito:** http://www.sopralemura.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=7519686650561339992&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sopra-le-mura-castellammare-del-golfo.it.html

### 28. La Corte del Sole Segesta
- **id:** `1cf718c4-399b-4eae-9c6f-1cd4ff862621`
- **source:** onboarding
- **slug:** `la-corte-del-sole-segesta-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** SP57, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-del-sole-segesta-castellammare-del-golfo
- **sito:** http://www.lacortedelsolesegesta.it/
- **Google Maps:** https://maps.google.com/?cid=167295359888021741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-del-sole-segesta-castellammare-del-golfo.it.html

### 29. La Piazzetta Hotel
- **id:** `783bd0e2-6084-4d08-a59b-c8a85d6d6a40`
- **source:** onboarding
- **slug:** `la-piazzetta-hotel-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Piazza Europa, 8, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-piazzetta-hotel-castellammare-del-golfo
- **sito:** http://www.lapiazzettahotel.com/
- **Google Maps:** https://maps.google.com/?cid=15855499943275051562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-piazzetta-hotel-castellammare-del-golfo.it.html

### 30. Locanda Scirocco
- **id:** `a696466d-7b6f-42b6-ac52-325128b7a1b4`
- **source:** onboarding
- **slug:** `locanda-scirocco-castellammare-del-golfo`
- **città:** Castellammare del Golfo
- **indirizzo:** Corso Giuseppe Garibaldi, 117, 91014 Castellammare del Golfo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-scirocco-castellammare-del-golfo
- **sito:** http://www.locandascirocco.it/
- **Google Maps:** https://maps.google.com/?cid=2889654221352963724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-scirocco-castellammare-del-golfo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

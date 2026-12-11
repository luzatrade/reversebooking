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

## Batch 429 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Palazzo Marini B&B di Charme
- **id:** `f39e49a0-97b9-4512-a9a8-f91316db0833`
- **source:** onboarding
- **slug:** `palazzo-marini-b-b-di-charme-lecce`
- **città:** Lecce
- **indirizzo:** Piazzetta S. Giovanni dei Fiorentini, 9/primo piano, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-marini-b-b-di-charme-lecce
- **sito:** http://www.palazzomarini.com/
- **Google Maps:** https://maps.google.com/?cid=17468137102150611864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-marini-b-b-di-charme-lecce.it.html

### 2. Palazzo Rollo B&B
- **id:** `786dd4ef-a74a-41e8-b2d3-dd06a4fbbddb`
- **source:** onboarding
- **slug:** `palazzo-rollo-b-b-lecce`
- **città:** Lecce
- **indirizzo:** Via Vittorio Emanuele II, 14, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-rollo-b-b-lecce
- **sito:** http://www.palazzorollo.it/
- **Google Maps:** https://maps.google.com/?cid=1757318373951474074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-rollo-b-b-lecce.it.html

### 3. Palazzo Sant'Anna Lecce
- **id:** `3d253ed3-610f-48bf-a1f5-9285af7bba8a`
- **source:** onboarding
- **slug:** `palazzo-sant-anna-lecce-lecce`
- **città:** Lecce
- **indirizzo:** Via Santa Maria del Paradiso, 8, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-sant-anna-lecce-lecce
- **sito:** http://www.psalecce.com/
- **Google Maps:** https://maps.google.com/?cid=12849629425041110128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-sant-anna-lecce-lecce.it.html

### 4. Room in BB - B b Relais delle Rose Lecce - Philantha - Triple Comfort - Triple Room
- **id:** `e199ba13-92bf-4924-be28-32d97676690b`
- **source:** onboarding
- **slug:** `room-in-bb-b-b-relais-delle-rose-lecce-philantha-frazzan`
- **città:** Lecce
- **indirizzo:** 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-in-bb-b-b-relais-delle-rose-lecce-philantha-frazzan
- **sito:** https://www.bluepillow.it/search/61ef0ece113b0ba9fb956fe5?dest=bkng&cat=House&lat=40.34163&lng=18.15521&language=it
- **Google Maps:** https://maps.google.com/?cid=16563705601858093753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-in-bb-b-b-relais-delle-rose-lecce-philantha-frazzan.it.html

### 5. Villa Reginella
- **id:** `00c7bcfe-7c20-417d-acb7-44fabd2275d1`
- **source:** onboarding
- **slug:** `villa-reginella-lecce`
- **città:** Lecce
- **indirizzo:** via Michele Laporta, 23, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-reginella-lecce
- **sito:** https://www.rivedelsalento.it/risultati-ricerca?bpquicksearch=1&filter_keyword=reginella
- **Google Maps:** https://maps.google.com/?cid=575039419146515194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-reginella-lecce.it.html

### 6. White Suite B&B Lecce
- **id:** `cf6b126b-ad8b-499a-8a24-3016d97d4668`
- **source:** onboarding
- **slug:** `white-suite-b-b-lecce-frazzan`
- **città:** Lecce
- **indirizzo:** Via Antonello Coniger, 5, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/white-suite-b-b-lecce-frazzan
- **sito:** http://www.whitesuitebnb.com/
- **Google Maps:** https://maps.google.com/?cid=15066945651605955304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/white-suite-b-b-lecce-frazzan.it.html

### 7. Agriturismo IL TERRAZZO
- **id:** `44294511-ba17-452d-ad30-f84f088a3a62`
- **source:** onboarding
- **slug:** `agriturismo-il-terrazzo-lecco`
- **città:** Lecco
- **indirizzo:** Biglio Superiore 8 Valgreghentino, 23857 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-terrazzo-lecco
- **sito:** http://www.agriturismoilterrazzo.it/
- **Google Maps:** https://maps.google.com/?cid=2693813530695888832&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-terrazzo-lecco.it.html

### 8. Appartamenti LECCO per brevi periodi
- **id:** `20b4b76e-a92c-4f9a-bec4-bd696ba53de0`
- **source:** onboarding
- **slug:** `appartamenti-lecco-per-brevi-periodi-lecco`
- **città:** Lecco
- **indirizzo:** Via Gorizia, 54, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-lecco-per-brevi-periodi-lecco
- **sito:** https://casaideale.rent/
- **Google Maps:** https://maps.google.com/?cid=9022564976064974106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-lecco-per-brevi-periodi-lecco.it.html

### 9. B&B Acqua Dolce. CIN IT097042C1FHQLWUK
- **id:** `73c061f1-42ea-45a3-b1cb-03b8cc4415a4`
- **source:** onboarding
- **slug:** `b-b-acqua-dolce-cin-it097042c1fhqlwuk-abbadia-lariana`
- **città:** Lecco
- **indirizzo:** Via Belfiore, 50, 23900 Lecco (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-acqua-dolce-cin-it097042c1fhqlwuk-abbadia-lariana
- **sito:** https://bbacquadolce.it/
- **Google Maps:** https://maps.google.com/?cid=4665744433089793422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-acqua-dolce-cin-it097042c1fhqlwuk-abbadia-lariana.it.html

### 10. B&b del bosco e del lago Elimar
- **id:** `c8d26f1d-3d53-4c92-be3e-1238b4d91714`
- **source:** onboarding
- **slug:** `b-b-del-bosco-e-del-lago-elimar-lecco`
- **città:** Lecco
- **indirizzo:** Corso Promessi Sposi, 20, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-bosco-e-del-lago-elimar-lecco
- **sito:** https://radekstravelexperience.eu/b-amp-b-del-bosco-e-del-lago-elimar-italy
- **Google Maps:** https://maps.google.com/?cid=9980541844241573318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-bosco-e-del-lago-elimar-lecco.it.html

### 11. B&B Il Lago Dipinto - Lecco
- **id:** `e08a77b0-fc55-4c6e-a30a-2d3ab949fb06`
- **source:** onboarding
- **slug:** `b-b-il-lago-dipinto-lecco-abbadia-lariana`
- **città:** Lecco
- **indirizzo:** Via Massimo D'Azeglio, 22, 23900 Lecco (LC)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-lago-dipinto-lecco-abbadia-lariana
- **sito:** http://www.illagodipinto.it/
- **Google Maps:** https://maps.google.com/?cid=13136390292178947984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-lago-dipinto-lecco-abbadia-lariana.it.html

### 12. B&B la Castagna
- **id:** `e88f4f58-5132-4de2-8f0b-9eb0e5f73006`
- **source:** onboarding
- **slug:** `b-b-la-castagna-lecco`
- **città:** Lecco
- **indirizzo:** Via dei Partigiani, 36, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-castagna-lecco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=391249903365677017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-castagna-lecco.it.html

### 13. B&B PESCARENICO - Lecco
- **id:** `394c94f5-8919-4ea8-97b7-05bd97965be6`
- **source:** onboarding
- **slug:** `b-b-pescarenico-lecco-lecco`
- **città:** Lecco
- **indirizzo:** Via Gian Battista Vico, 11, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pescarenico-lecco-lecco
- **sito:** http://www.lecco-bbpescarenico.it/
- **Google Maps:** https://maps.google.com/?cid=18328727929832242758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pescarenico-lecco-lecco.it.html

### 14. BB Partenza Funivia Piani D'Erna
- **id:** `ea16b8fb-b14f-4499-b43b-a6d73a127945`
- **source:** onboarding
- **slug:** `bb-partenza-funivia-piani-d-erna-lecco`
- **città:** Lecco
- **indirizzo:** Via Prealpi, 34, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-partenza-funivia-piani-d-erna-lecco
- **sito:** https://www.bbpartenzafuniviapiani.com/
- **Google Maps:** https://maps.google.com/?cid=5646518582309877710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-partenza-funivia-piani-d-erna-lecco.it.html

### 15. Borgo Dei Pescatori
- **id:** `0f7b7a4a-61d1-4c5b-9445-8bf2c50b7edf`
- **source:** onboarding
- **slug:** `borgo-dei-pescatori-lecco`
- **città:** Lecco
- **indirizzo:** Via Plava, 11, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-dei-pescatori-lecco
- **sito:** https://www.borgodeipescatorilecco.com/
- **Google Maps:** https://maps.google.com/?cid=4691978349681480261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-dei-pescatori-lecco.it.html

### 16. Casa al Lago
- **id:** `0e792ae7-8775-4a31-8be9-6153827b8864`
- **source:** onboarding
- **slug:** `casa-al-lago-lecco`
- **città:** Lecco
- **indirizzo:** Via Battisti, 6, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-al-lago-lecco
- **sito:** http://www.casaorestino.com/
- **Google Maps:** https://maps.google.com/?cid=16786582872821978493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-al-lago-lecco.it.html

### 17. don abbondio Hotel Ristorante
- **id:** `256e0ad5-19ea-42bf-ae0b-02fb1eb82ec1`
- **source:** onboarding
- **slug:** `don-abbondio-hotel-ristorante-lecco`
- **città:** Lecco
- **indirizzo:** Piazza Era, 10, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/don-abbondio-hotel-ristorante-lecco
- **sito:** http://www.donabbondio.com/
- **Google Maps:** https://maps.google.com/?cid=1660277028503367273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/don-abbondio-hotel-ristorante-lecco.it.html

### 18. Hotel Alberi Lecco
- **id:** `5ca31ca7-3ab9-4b38-85c8-17a29240a96c`
- **source:** onboarding
- **slug:** `hotel-alberi-lecco-lecco`
- **città:** Lecco
- **indirizzo:** Lungolario Isonzo, 4, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alberi-lecco-lecco
- **sito:** http://www.hotelalberi.it/
- **Google Maps:** https://maps.google.com/?cid=3807240731102522282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alberi-lecco-lecco.it.html

### 19. Hotel Moderno
- **id:** `75c15120-d264-409c-9f86-f38496099672`
- **source:** onboarding
- **slug:** `hotel-moderno-lecco`
- **città:** Lecco
- **indirizzo:** Piazza Armando Diaz, 5, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-moderno-lecco
- **sito:** https://www.hotelmodernolecco.com/
- **Google Maps:** https://maps.google.com/?cid=15021433459308768414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-moderno-lecco.it.html

### 20. Hotel Nuovo
- **id:** `17e9dc77-3373-44db-8bd9-724348dbad49`
- **source:** onboarding
- **slug:** `hotel-nuovo-lecco`
- **città:** Lecco
- **indirizzo:** Via Statale, 1122, 23852 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nuovo-lecco
- **sito:** http://www.hotelnuovo.com/
- **Google Maps:** https://maps.google.com/?cid=12842801352155649642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nuovo-lecco.it.html

### 21. Hotel Ristorante Pizzeria Caviate
- **id:** `3af42e4b-a182-4722-939c-0ac84c80396e`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-caviate-lecco`
- **città:** Lecco
- **indirizzo:** Lungolario Piave, 17, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-caviate-lecco
- **sito:** http://www.caviate.it/
- **Google Maps:** https://maps.google.com/?cid=10466044713696473449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-caviate-lecco.it.html

### 22. Lecco Hostel & Rooms
- **id:** `7664951f-4e2e-49b0-8d51-b32e86f54d6e`
- **source:** onboarding
- **slug:** `lecco-hostel-rooms-lecco`
- **città:** Lecco
- **indirizzo:** Corso Giacomo Matteotti, 89a, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lecco-hostel-rooms-lecco
- **sito:** https://leccohostel.com/
- **Google Maps:** https://maps.google.com/?cid=14488211495666049467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lecco-hostel-rooms-lecco.it.html

### 23. Rocca dell’Innominato
- **id:** `7f470e98-d9e6-4821-bb3c-e636aec29287`
- **source:** onboarding
- **slug:** `rocca-dell-innominato-lecco`
- **città:** Lecco
- **indirizzo:** Via del Sarto, 30, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rocca-dell-innominato-lecco
- **sito:** https://beb.it/roccadellinnominato/it/
- **Google Maps:** https://maps.google.com/?cid=2280228407243981939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rocca-dell-innominato-lecco.it.html

### 24. Villa Puccini - Bed and breakfast
- **id:** `3ef26c2f-4b43-471f-842b-4fab781dcdbe`
- **source:** onboarding
- **slug:** `villa-puccini-bed-and-breakfast-lecco`
- **città:** Lecco
- **indirizzo:** Via Giacomo Puccini, 8, 23900 Lecco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-puccini-bed-and-breakfast-lecco
- **sito:** http://www.villapuccini.eu/
- **Google Maps:** https://maps.google.com/?cid=10204633726439753081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-puccini-bed-and-breakfast-lecco.it.html

### 25. Agritur Al Marter
- **id:** `47be467b-af1a-4786-8b87-fff0c644712f`
- **source:** onboarding
- **slug:** `agritur-al-marter-ledro`
- **città:** Ledro
- **indirizzo:** Strada per bisti, 2, 38067 Ledro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-al-marter-ledro
- **sito:** http://www.agrituralmarter.it/
- **Google Maps:** https://maps.google.com/?cid=301326682014970004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-al-marter-ledro.it.html

### 26. Hotel Ristorante Mezzolago
- **id:** `ea06a709-40ec-4924-b925-a13e593ec4fb`
- **source:** onboarding
- **slug:** `hotel-ristorante-mezzolago-ledro`
- **città:** Ledro
- **indirizzo:** Via Lungolago, 4, 38060 Ledro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-mezzolago-ledro
- **sito:** http://www.hotelmezzolago.it/
- **Google Maps:** https://maps.google.com/?cid=13720132128950877516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-mezzolago-ledro.it.html

### 27. Ristorante Hotel Alla Perla
- **id:** `045be665-3630-4cfb-a5ca-f990181b8182`
- **source:** onboarding
- **slug:** `ristorante-hotel-alla-perla-ledro`
- **città:** Ledro
- **indirizzo:** Via Giuseppe Garibaldi, 73, 38067 Ledro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-alla-perla-ledro
- **sito:** http://www.allaperla.it/
- **Google Maps:** https://maps.google.com/?cid=11151291232916859753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-alla-perla-ledro.it.html

### 28. Albergo Riva hotel
- **id:** `872dbce5-b9b1-4cae-afc5-f642f98ba8f1`
- **source:** onboarding
- **slug:** `albergo-riva-hotel-belgirate`
- **città:** Leggiuno
- **indirizzo:** Via Lungolago, 14, 21038 Leggiuno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-riva-hotel-belgirate
- **sito:** http://www.albergoriva.it/
- **Google Maps:** https://maps.google.com/?cid=1985280603135712434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-riva-hotel-belgirate.it.html

### 29. B&B da Gaia e Giulio
- **id:** `cae7731f-e5f3-43f6-a10e-6d8d39d086d9`
- **source:** onboarding
- **slug:** `b-b-da-gaia-e-giulio-leggiuno`
- **città:** Leggiuno
- **indirizzo:** Via Venezia, 2, 21038 Leggiuno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-gaia-e-giulio-leggiuno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16364547447451498908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-gaia-e-giulio-leggiuno.it.html

### 30. B&B La Civetta CIN IT012088C2BOCXL9IB
- **id:** `34d66b7f-87f9-4f21-b836-ea73aed3f3f1`
- **source:** onboarding
- **slug:** `b-b-la-civetta-cin-it012088c2bocxl9ib-leggiuno`
- **città:** Leggiuno
- **indirizzo:** Via Bosco, 4, 21038 Leggiuno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-civetta-cin-it012088c2bocxl9ib-leggiuno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3950531484002769884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-civetta-cin-it012088c2bocxl9ib-leggiuno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

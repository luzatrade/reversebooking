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

## Batch 281 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villa Costantina
- **id:** `47cc2467-b937-41ee-a9fd-9abe1912c005`
- **source:** onboarding
- **slug:** `villa-costantina-cannobio`
- **città:** Cannobio
- **indirizzo:** Via Luigi Meschio, 19 A, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-costantina-cannobio
- **sito:** http://www.villacostantina.com/
- **Google Maps:** https://maps.google.com/?cid=13689831066593522127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-costantina-cannobio.it.html

### 2. Villa Cuserina
- **id:** `8375c84f-ac73-4089-bfb1-7e74f6436aa1`
- **source:** onboarding
- **slug:** `villa-cuserina-cannobio`
- **città:** Cannobio
- **indirizzo:** Via Valle Cannobina, 45, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cuserina-cannobio
- **sito:** https://villacuserina.it/
- **Google Maps:** https://maps.google.com/?cid=4315712835175345675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cuserina-cannobio.it.html

### 3. Villa Diomira B&B and Bike
- **id:** `d6482fd1-1889-4afd-9666-f65bfd43056a`
- **source:** onboarding
- **slug:** `villa-diomira-b-b-and-bike-cannobio`
- **città:** Cannobio
- **indirizzo:** Vicolo Castello, 4, 28822 Sant'Agata VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-diomira-b-b-and-bike-cannobio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14647086047391095431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-diomira-b-b-and-bike-cannobio.it.html

### 4. VILLA MARIA Hotel Residence
- **id:** `aa5e3a41-6a4f-4f4e-abcb-3a3e840f558e`
- **source:** onboarding
- **slug:** `villa-maria-hotel-residence-cannobio`
- **città:** Cannobio
- **indirizzo:** Via Ceroni, 1, 28822 Cannobio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maria-hotel-residence-cannobio
- **sito:** https://www.villamariacannobio.it/
- **Google Maps:** https://maps.google.com/?cid=194836029722862418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maria-hotel-residence-cannobio.it.html

### 5. FRUIT Village Otranto - TORCITO RESORT Sport Village
- **id:** `b9699c9f-b548-4f0b-b550-6947cad7b879`
- **source:** onboarding
- **slug:** `fruit-village-otranto-torcito-resort-sport-villa-cannole`
- **città:** Cannole
- **indirizzo:** Largo Vittorio Veneto, 73020 Cannole LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fruit-village-otranto-torcito-resort-sport-villa-cannole
- **sito:** http://www.torcitoresort.it/
- **Google Maps:** https://maps.google.com/?cid=17905342369558790110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fruit-village-otranto-torcito-resort-sport-villa-cannole.it.html

### 6. Il Borghetto Salentino
- **id:** `f9839ba3-a68f-4d99-a375-5f9c856d4d2b`
- **source:** onboarding
- **slug:** `il-borghetto-salentino-cannole`
- **città:** Cannole
- **indirizzo:** Via S. Giovanni, 12, 73020 Cannole LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borghetto-salentino-cannole
- **sito:** https://tripsit.cyou/il-borghetto-salentino-ia1mmh
- **Google Maps:** https://maps.google.com/?cid=15089224638806501947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borghetto-salentino-cannole.it.html

### 7. La Stella Di Keplero
- **id:** `573b155c-4ff6-4a51-9c7f-3fe0e08e1b2e`
- **source:** onboarding
- **slug:** `la-stella-di-keplero-cannole`
- **città:** Cannole
- **indirizzo:** Via S. Giovanni, 15, 73020 Cannole LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stella-di-keplero-cannole
- **sito:** https://roomconnecter.eu/la-stella-di-keplero-cannole
- **Google Maps:** https://maps.google.com/?cid=18138692443090988341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stella-di-keplero-cannole.it.html

### 8. Marelive - CDSHotels
- **id:** `379f4c78-cad3-40e7-8518-acef1038a56a`
- **source:** onboarding
- **slug:** `marelive-cdshotels-cannole`
- **città:** Cannole
- **indirizzo:** Viale dei Palmizi, 73026 Torre dell'Orso LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marelive-cdshotels-cannole
- **sito:** https://cdshotels.it/marelive/
- **Google Maps:** https://maps.google.com/?cid=14015033560042707801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marelive-cdshotels-cannole.it.html

### 9. Palazzo Villani Lubelli
- **id:** `018446ed-c6b4-4880-b8a2-53d1b9439f62`
- **source:** onboarding
- **slug:** `palazzo-villani-lubelli-cannole`
- **città:** Cannole
- **indirizzo:** Via S. Giovanni, 58, 73020 Cannole LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-villani-lubelli-cannole
- **sito:** https://www.palazzovillanilubelli.com/
- **Google Maps:** https://maps.google.com/?cid=15782912284481668920&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-villani-lubelli-cannole.it.html

### 10. Affitta Camere DomuS al Corso
- **id:** `39d48259-cce2-46d6-afe3-5747b6a1a5ff`
- **source:** onboarding
- **slug:** `affitta-camere-domus-al-corso-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Via Ettore Carafa, 11, 76012 Canosa di Puglia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affitta-camere-domus-al-corso-canosa-di-puglia
- **sito:** https://www.domusalcorso.it/
- **Google Maps:** https://maps.google.com/?cid=9955956752793925621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affitta-camere-domus-al-corso-canosa-di-puglia.it.html

### 11. Affittacamere La Perla del Mare
- **id:** `df721393-c690-4055-90ed-85a1f04c9edc`
- **source:** onboarding
- **slug:** `affittacamere-la-perla-del-mare-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Lungomare Cristoforo Colombo, 70, 76016 Margherita di Savoia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-perla-del-mare-canosa-di-puglia
- **sito:** http://www.roomslaperladelmare.it/
- **Google Maps:** https://maps.google.com/?cid=13873191281491945820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-perla-del-mare-canosa-di-puglia.it.html

### 12. Antica Torre dell'Orologio
- **id:** `ce6cc286-8f9a-48f7-a5bf-d06bccdf3a1d`
- **source:** onboarding
- **slug:** `antica-torre-dell-orologio-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Via Trieste e Trento, 52, 76012 Canosa di Puglia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-torre-dell-orologio-canosa-di-puglia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16860927936554463338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-torre-dell-orologio-canosa-di-puglia.it.html

### 13. B&B Bellavista
- **id:** `e834369c-42dd-45b1-a1cc-269a199dcead`
- **source:** onboarding
- **slug:** `b-b-bellavista-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Via Festicella, 13, 76016 Margherita di Savoia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bellavista-canosa-di-puglia
- **sito:** http://www.riontino.it/
- **Google Maps:** https://maps.google.com/?cid=12601356431350704908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bellavista-canosa-di-puglia.it.html

### 14. B&B Dimore Demetra
- **id:** `55368a4a-fc94-48d5-b1dd-8bf7c1ea6ba4`
- **source:** onboarding
- **slug:** `b-b-dimore-demetra-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Via John Fitzgerald Kennedy, 24, 76012 Canosa di Puglia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimore-demetra-canosa-di-puglia
- **sito:** https://dimoredemetra.com/
- **Google Maps:** https://maps.google.com/?cid=9854677654971015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimore-demetra-canosa-di-puglia.it.html

### 15. B&B Posta Piana
- **id:** `09594b08-5c09-4d8e-96d9-92eed924b30c`
- **source:** onboarding
- **slug:** `b-b-posta-piana-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** C.da Crocifisso SS 93, km 39.500, 76012 Canosa di Puglia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-posta-piana-canosa-di-puglia
- **sito:** http://b-b-posta-piana.com.es/
- **Google Maps:** https://maps.google.com/?cid=6227931997219062023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-posta-piana-canosa-di-puglia.it.html

### 16. DomuS al Corso B&B
- **id:** `e3a4fd2a-6f87-46de-be07-4da69ae5af7d`
- **source:** onboarding
- **slug:** `domus-al-corso-b-b-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Via Guglielmo Oberdan, 134, 76012 Canosa di Puglia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-al-corso-b-b-canosa-di-puglia
- **sito:** http://www.domusalcorso.it/
- **Google Maps:** https://maps.google.com/?cid=13862827802271895368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-al-corso-b-b-canosa-di-puglia.it.html

### 17. Gazebo Rooms
- **id:** `073532f5-cc40-4d67-a597-a561e42a0656`
- **source:** onboarding
- **slug:** `gazebo-rooms-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Via Risorgimento, 11, 76016 Margherita di Savoia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gazebo-rooms-canosa-di-puglia
- **sito:** https://www.gazeborooms.it/
- **Google Maps:** https://maps.google.com/?cid=884756912856955916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gazebo-rooms-canosa-di-puglia.it.html

### 18. Hotel Canusium
- **id:** `19300e1a-4aee-4374-813b-e34a2d32dec2`
- **source:** onboarding
- **slug:** `hotel-canusium-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Piazza Oristano, 32, 70053 Canosa di Puglia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-canusium-canosa-di-puglia
- **sito:** https://www.hotelsitalic.com/hotel-canusium/
- **Google Maps:** https://maps.google.com/?cid=17876394850598949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-canusium-canosa-di-puglia.it.html

### 19. Hotel d'Altavilla
- **id:** `594d353c-9d00-478b-a5af-d3c6b7e48031`
- **source:** onboarding
- **slug:** `hotel-d-altavilla-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Via Balilla, 49, 70053 Canosa di Puglia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-d-altavilla-canosa-di-puglia
- **sito:** http://www.hoteldaltavilla.it/
- **Google Maps:** https://maps.google.com/?cid=898661466259128337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-d-altavilla-canosa-di-puglia.it.html

### 20. Hotel del Sole
- **id:** `12c6ed2b-3a72-4691-a548-260ce57671ae`
- **source:** onboarding
- **slug:** `hotel-del-sole-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Via Manfredonia, 259, 76016 Margherita di Savoia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-sole-canosa-di-puglia
- **sito:** https://hoteldelsoleresort.it/it/
- **Google Maps:** https://maps.google.com/?cid=784987695823119006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-sole-canosa-di-puglia.it.html

### 21. L'antico Palazzo
- **id:** `7d8feea0-2d81-4fd2-b6d7-9b18d4f8fcb3`
- **source:** onboarding
- **slug:** `l-antico-palazzo-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Via Ettore Carafa, 43/45, 76012 Canosa di Puglia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antico-palazzo-canosa-di-puglia
- **sito:** http://canosa-di-puglia.com.es/
- **Google Maps:** https://maps.google.com/?cid=16470898791490189034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antico-palazzo-canosa-di-puglia.it.html

### 22. La Dea Busa
- **id:** `40025fac-5e99-43dd-9447-d3284ca2145b`
- **source:** onboarding
- **slug:** `la-dea-busa-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Via Santa Lucia, 41, 76012 Canosa di Puglia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dea-busa-canosa-di-puglia
- **sito:** https://www.ladeabusa.it/
- **Google Maps:** https://maps.google.com/?cid=18180743617488104011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dea-busa-canosa-di-puglia.it.html

### 23. La Perla delle Saline
- **id:** `3d06823d-479e-4340-be9f-19fd9b4d72d3`
- **source:** onboarding
- **slug:** `la-perla-delle-saline-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Via Armellina, 16, 76016 Margherita di Savoia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-perla-delle-saline-canosa-di-puglia
- **sito:** https://www.hotelsitalic.com/la-perla-delle-saline/
- **Google Maps:** https://maps.google.com/?cid=17190504313177585306&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-perla-delle-saline-canosa-di-puglia.it.html

### 24. Lunà - Le Dimore -
- **id:** `38b96ee6-81c9-4125-b96a-02f19f66b66a`
- **source:** onboarding
- **slug:** `luna-le-dimore-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Vico Nicola Nicolini, 14, 76012 Canosa di Puglia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luna-le-dimore-canosa-di-puglia
- **sito:** http://www.lunaledimore.com/
- **Google Maps:** https://maps.google.com/?cid=15183422579689919600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luna-le-dimore-canosa-di-puglia.it.html

### 25. Palazzo Rossi suite
- **id:** `0676b53b-acee-4a2e-b9ff-9bc95b3d5249`
- **source:** onboarding
- **slug:** `palazzo-rossi-suite-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Piazza Vincenzo Sinesi, 4, 76012 Canosa di Puglia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-rossi-suite-canosa-di-puglia
- **sito:** https://instaroom.eu/palazzo-rossi-suite-canosa-di-puglia
- **Google Maps:** https://maps.google.com/?cid=11386567680095477776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-rossi-suite-canosa-di-puglia.it.html

### 26. SOTTOSOPRA
- **id:** `b99dbc58-aaba-4b47-8025-3f504a8d5ad6`
- **source:** onboarding
- **slug:** `sottosopra-canosa-di-puglia`
- **città:** Canosa di Puglia
- **indirizzo:** Via Fratelli Bandiera, 4, 76016 Margherita di Savoia BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sottosopra-canosa-di-puglia
- **sito:** http://bbsottosopra.it/
- **Google Maps:** https://maps.google.com/?cid=17204593443789760716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sottosopra-canosa-di-puglia.it.html

### 27. B&B Angels
- **id:** `8ee795cc-b3b7-4f34-9eaf-8a6ea1818b41`
- **source:** onboarding
- **slug:** `b-b-angels-canosa-sannita`
- **città:** Canosa Sannita
- **indirizzo:** Via Verso Tollo, 72, 66010 Canosa Sannita CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-angels-canosa-sannita
- **sito:** http://www.bebangels.it/
- **Google Maps:** https://maps.google.com/?cid=7488618951516946604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-angels-canosa-sannita.it.html

### 28. B&B La Casa Del Palombaro
- **id:** `dc47a6da-4acd-4989-b004-27100e15e030`
- **source:** onboarding
- **slug:** `b-b-la-casa-del-palombaro-canosa-sannita`
- **città:** Canosa Sannita
- **indirizzo:** 66026 Villa Deo-villa Panaro CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-del-palombaro-canosa-sannita
- **sito:** http://www.lacasadelpalombaro.it/
- **Google Maps:** https://maps.google.com/?cid=18111291405191839185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-del-palombaro-canosa-sannita.it.html

### 29. B&B Primavera
- **id:** `8a519738-0a9e-4491-9401-e5c224091996`
- **source:** onboarding
- **slug:** `b-b-primavera-canosa-sannita`
- **città:** Canosa Sannita
- **indirizzo:** Via S. Leonardo, 11, 66010 Canosa Sannita CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-primavera-canosa-sannita
- **sito:** http://www.bebprimavera.com/
- **Google Maps:** https://maps.google.com/?cid=16305417426383282655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-primavera-canosa-sannita.it.html

### 30. Magnificat Hotel&Resort
- **id:** `ba6a4af6-9b5a-4442-9aa5-93f681fb2aed`
- **source:** onboarding
- **slug:** `magnificat-hotel-resort-canosa-sannita`
- **città:** Canosa Sannita
- **indirizzo:** Via Verso Tollo, 232/b, 66010 Canosa Sannita CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/magnificat-hotel-resort-canosa-sannita
- **sito:** http://www.magnificathotel.it/
- **Google Maps:** https://maps.google.com/?cid=15726157249421264048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/magnificat-hotel-resort-canosa-sannita.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 526 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Setteventi
- **id:** `e3252b3b-7952-4e0d-9ca4-4c7711349356`
- **source:** onboarding
- **slug:** `agriturismo-setteventi-pofi`
- **città:** Pofi
- **indirizzo:** Via Santa Lucia, 25, 03026 Pofi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-setteventi-pofi
- **sito:** https://m.facebook.com/setteventi/?locale2=it_IT
- **Google Maps:** https://maps.google.com/?cid=6280212345915181517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-setteventi-pofi.it.html

### 2. La Tenuta di Trimalcione
- **id:** `63d4dcf8-35cf-4771-bc83-790b01cf7c0e`
- **source:** onboarding
- **slug:** `la-tenuta-di-trimalcione-pofi`
- **città:** Pofi
- **indirizzo:** Via Fontana, 7, 03026 Pofi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tenuta-di-trimalcione-pofi
- **sito:** http://www.latenutaditrimalcione.it/
- **Google Maps:** https://maps.google.com/?cid=7826515344564662097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tenuta-di-trimalcione-pofi.it.html

### 3. Lual Hotel
- **id:** `b4ca3ac8-f815-4697-86d8-21c7afcdbf72`
- **source:** onboarding
- **slug:** `lual-hotel-pofi`
- **città:** Pofi
- **indirizzo:** Via Casilina Sud, 03026 Pofi FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lual-hotel-pofi
- **sito:** https://www.lualhotel.it/
- **Google Maps:** https://maps.google.com/?cid=2835066912049851397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lual-hotel-pofi.it.html

### 4. Hotel Alcide
- **id:** `b371ed82-a794-4ba0-9a76-f5cca6023fcf`
- **source:** onboarding
- **slug:** `hotel-alcide-barberino-tavarnelle`
- **città:** Poggibonsi
- **indirizzo:** Viale Guglielmo Marconi, 67, 53036 Poggibonsi SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alcide-barberino-tavarnelle
- **sito:** http://www.hotelalcide.com/
- **Google Maps:** https://maps.google.com/?cid=1157397910641715150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alcide-barberino-tavarnelle.it.html

### 5. Hotel Villa San Giorgio
- **id:** `72dc306e-f126-4dd4-9a16-b30dbe1b6506`
- **source:** onboarding
- **slug:** `hotel-villa-san-giorgio-barberino-tavarnelle`
- **città:** Poggibonsi
- **indirizzo:** Localita' Cinciano, 5, 53036 Poggibonsi SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-san-giorgio-barberino-tavarnelle
- **sito:** http://www.hotelvillasangiorgio.it/
- **Google Maps:** https://maps.google.com/?cid=13500041821364963163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-san-giorgio-barberino-tavarnelle.it.html

### 6. Hotel Hermitage
- **id:** `4a12009f-8d3f-4a6c-ba7a-ab171ec0d8d5`
- **source:** onboarding
- **slug:** `hotel-hermitage-poggio-a-caiano`
- **città:** Poggio a Caiano
- **indirizzo:** Via Ginepraia, 112, 59016 Poggio a Caiano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-hermitage-poggio-a-caiano
- **sito:** http://www.hotelhermitageprato.it/
- **Google Maps:** https://maps.google.com/?cid=16646583647564856551&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-hermitage-poggio-a-caiano.it.html

### 7. Bed and Breakfast La Cascina della Vachina
- **id:** `4a1b1808-11ed-4117-bb4c-c1ea5083a9a3`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-cascina-della-vachina-poggio-bustone`
- **città:** Poggio Bustone
- **indirizzo:** via fonte giovannone, 4, 02018 Poggio Bustone RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-cascina-della-vachina-poggio-bustone
- **sito:** https://www.lacascinadellavachina.it/
- **Google Maps:** https://maps.google.com/?cid=10780664340407092470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-cascina-della-vachina-poggio-bustone.it.html

### 8. Casa Vacanze San Giacomo
- **id:** `5cc0bb7a-7f12-4479-a054-30d2e7e9d1c6`
- **source:** onboarding
- **slug:** `casa-vacanze-san-giacomo-poggio-bustone`
- **città:** Poggio Bustone
- **indirizzo:** Via S. Giacomo, 4, 02018 Poggio Bustone RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-san-giacomo-poggio-bustone
- **sito:** https://casasangiacomopoggiobustone.jimdosite.com/
- **Google Maps:** https://maps.google.com/?cid=3135263340042706686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-san-giacomo-poggio-bustone.it.html

### 9. San Francesco Suite
- **id:** `c51d6ba0-dcda-4151-a09b-3f144ed10d13`
- **source:** onboarding
- **slug:** `san-francesco-suite-poggio-bustone`
- **città:** Poggio Bustone
- **indirizzo:** Via Vittorio Emanuele, 11, 02018 Poggio Bustone RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-francesco-suite-poggio-bustone
- **sito:** http://www.sanfrancescosuite.it/
- **Google Maps:** https://maps.google.com/?cid=2794642475474998450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-francesco-suite-poggio-bustone.it.html

### 10. Resort Sabino
- **id:** `99ddd70d-6813-420d-9c33-8ed1baab7d73`
- **source:** onboarding
- **slug:** `resort-sabino-poggio-catino`
- **città:** Poggio Catino
- **indirizzo:** Via Palombara, 23, 02040 Poggio Catino RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-sabino-poggio-catino
- **sito:** http://www.resortsabino.com/
- **Google Maps:** https://maps.google.com/?cid=13763071364451759955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-sabino-poggio-catino.it.html

### 11. Agriturismo Terra Sabina
- **id:** `4cbf8b98-4582-432c-878f-325b9daaf832`
- **source:** onboarding
- **slug:** `agriturismo-terra-sabina-poggio-mirteto`
- **città:** Poggio Mirteto
- **indirizzo:** V. Santa Lucia, 5, 02047 Poggio Mirteto RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terra-sabina-poggio-mirteto
- **sito:** http://www.terrasabina.it/
- **Google Maps:** https://maps.google.com/?cid=15179216583417837389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terra-sabina-poggio-mirteto.it.html

### 12. Albergo da Peppino
- **id:** `9994b7ff-0ba7-4ee1-abf4-3ecb927e51da`
- **source:** onboarding
- **slug:** `albergo-da-peppino-poggio-mirteto`
- **città:** Poggio Mirteto
- **indirizzo:** Via Goffredo Mameli, 53, 02047 Poggio Mirteto RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-da-peppino-poggio-mirteto
- **sito:** https://www.albergodapeppinopmirteto.com/
- **Google Maps:** https://maps.google.com/?cid=2491157074656958181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-da-peppino-poggio-mirteto.it.html

### 13. B&B da Odila
- **id:** `84bfda3f-c9b2-494d-9c63-92d24a2e6267`
- **source:** onboarding
- **slug:** `b-b-da-odila-poggio-nativo`
- **città:** Poggio Nativo
- **indirizzo:** Via Carpinetti, 1, 02030 Poggio Nativo RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-odila-poggio-nativo
- **sito:** https://www.booking.com/hotel/it/b-amp-b-da-odila.it.html?aid=2434670
- **Google Maps:** https://maps.google.com/?cid=3796514970449378289&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-odila-poggio-nativo.it.html

### 14. B&B In Sabina
- **id:** `54b7e660-40fb-4f10-8610-be0cbb5c2e59`
- **source:** onboarding
- **slug:** `b-b-in-sabina-poggio-nativo`
- **città:** Poggio Nativo
- **indirizzo:** Viale Roma, 13, 02030 Poggio Nativo RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-in-sabina-poggio-nativo
- **sito:** http://www.bebinsabina.com/
- **Google Maps:** https://maps.google.com/?cid=4337688100842381095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-in-sabina-poggio-nativo.it.html

### 15. Al Faraone Pizzeria Country House B&B
- **id:** `3c2499e5-065b-4240-9d51-ce489d30b820`
- **source:** onboarding
- **slug:** `al-faraone-pizzeria-country-house-b-b-poggio-picenze`
- **città:** Poggio Picenze
- **indirizzo:** SS17, 2, 67026 Poggio Picenze AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-faraone-pizzeria-country-house-b-b-poggio-picenze
- **sito:** http://www.alfaraonepizzeria.com/
- **Google Maps:** https://maps.google.com/?cid=15243775435506967511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-faraone-pizzeria-country-house-b-b-poggio-picenze.it.html

### 16. Albergo Ristorante Paneolio
- **id:** `4226a173-23e0-4798-a310-176896f06db4`
- **source:** onboarding
- **slug:** `albergo-ristorante-paneolio-poggio-picenze`
- **città:** Poggio Picenze
- **indirizzo:** Via Umberto I, 89/91, 67026 Poggio Picenze AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-paneolio-poggio-picenze
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9449913452691576260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-paneolio-poggio-picenze.it.html

### 17. Complesso Turistico Aurora - camere & appartamenti
- **id:** `3020e5a6-0497-40d0-986e-a4d90a995c0e`
- **source:** onboarding
- **slug:** `complesso-turistico-aurora-camere-appartamenti-poggio-picenze`
- **città:** Poggio Picenze
- **indirizzo:** Via Piedi le Vigne, 22, 67026 Poggio Picenze AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/complesso-turistico-aurora-camere-appartamenti-poggio-picenze
- **sito:** http://www.camereaurora.it/
- **Google Maps:** https://maps.google.com/?cid=9146445175721666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/complesso-turistico-aurora-camere-appartamenti-poggio-picenze.it.html

### 18. Casa Madonna Boschi
- **id:** `6e84ee7e-4f07-44b4-b5dc-8e01981d2a29`
- **source:** onboarding
- **slug:** `casa-madonna-boschi-poggio-renatico`
- **città:** Poggio Renatico
- **indirizzo:** Via Madonna Boschi, 14, 44028 Poggio Renatico FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-madonna-boschi-poggio-renatico
- **sito:** https://staidhotel.eu/casa-madonna-boschi-italy
- **Google Maps:** https://maps.google.com/?cid=10226065561568076665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-madonna-boschi-poggio-renatico.it.html

### 19. Hotel Ristorante Savoia
- **id:** `6e128b5f-22b7-4dc3-a09b-4c899fc666a3`
- **source:** onboarding
- **slug:** `hotel-ristorante-savoia-poggio-rusco`
- **città:** Poggio Rusco
- **indirizzo:** Via G. Matteotti, 250, 46025 Poggio Rusco MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-savoia-poggio-rusco
- **sito:** https://www.hotelristorantesavoia.com/
- **Google Maps:** https://maps.google.com/?cid=12156750388835356847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-savoia-poggio-rusco.it.html

### 20. Agriturismo Ristorante Santa Giusta
- **id:** `240745f6-ca8f-4bb2-af15-61c068a6942b`
- **source:** onboarding
- **slug:** `agriturismo-ristorante-santa-giusta-poggio-san-lorenzo`
- **città:** Poggio San Lorenzo
- **indirizzo:** località santa giusta, 02030 Poggio San Lorenzo RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ristorante-santa-giusta-poggio-san-lorenzo
- **sito:** https://www.facebook.com/profile.php?id=100008264835581
- **Google Maps:** https://maps.google.com/?cid=7801616027420239850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ristorante-santa-giusta-poggio-san-lorenzo.it.html

### 21. Bed and Breakfast CARUNEI
- **id:** `173e25c2-a65f-46ba-915d-40b1c455ddc7`
- **source:** onboarding
- **slug:** `bed-and-breakfast-carunei-poggiridenti`
- **città:** Poggiridenti
- **indirizzo:** Via Sottomonte, 13, 23020 Poggiridenti SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-carunei-poggiridenti
- **sito:** http://bedandbreakfastcarunei.com/
- **Google Maps:** https://maps.google.com/?cid=15928312476963663924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-carunei-poggiridenti.it.html

### 22. 1928 Guest House
- **id:** `4f53e5cf-8fb6-4dad-875c-e0627ff9ed28`
- **source:** onboarding
- **slug:** `1928-guest-house-pogno`
- **città:** Pogno
- **indirizzo:** Via Cremosina, 15, 28076 Pogno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/1928-guest-house-pogno
- **sito:** http://web.1928guesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=5246931141482702557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/1928-guest-house-pogno.it.html

### 23. THE HORSE - GUEST HOUSE
- **id:** `bf60e003-d031-461c-b854-bc18a37f519c`
- **source:** onboarding
- **slug:** `the-horse-guest-house-ailoche`
- **città:** Pogno
- **indirizzo:** VIA ENRICO FERMI, 2, 28076 Pogno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-horse-guest-house-ailoche
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8614244960740398747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-horse-guest-house-ailoche.it.html

### 24. Agriturismo La Longa
- **id:** `1c017252-5b44-4b3d-9ecd-77eab76c8d92`
- **source:** onboarding
- **slug:** `agriturismo-la-longa-poirino`
- **città:** Poirino
- **indirizzo:** Via Lunga, 78, 10046 Poirino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-longa-poirino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1623762764014240026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-longa-poirino.it.html

### 25. B&B Borgo Arcadia
- **id:** `ccdb60de-f922-440c-a126-25ba640258ba`
- **source:** onboarding
- **slug:** `b-b-borgo-arcadia-borgo-veneto`
- **città:** Pojana Maggiore
- **indirizzo:** Via Sabbioni, 21A, 36026 Pojana Maggiore VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-arcadia-borgo-veneto
- **sito:** http://www.bed-and-breakfast.it/it/veneto/bb-borgo-arcadia-pojana-maggiore/36757?refresh
- **Google Maps:** https://maps.google.com/?cid=14861577408326083153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-arcadia-borgo-veneto.it.html

### 26. Casa Agricola Amicizia
- **id:** `083d0e7e-bd24-43f6-b315-aa8d569dce4a`
- **source:** onboarding
- **slug:** `casa-agricola-amicizia-pojana-maggiore`
- **città:** Pojana Maggiore
- **indirizzo:** Via Conche, 6, 36026 Pojana Maggiore VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-agricola-amicizia-pojana-maggiore
- **sito:** https://sites.google.com/view/casaagricolaamicizia/home
- **Google Maps:** https://maps.google.com/?cid=1510592797685400358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-agricola-amicizia-pojana-maggiore.it.html

### 27. Albergo Diffuso Polcenigo
- **id:** `8f4982bd-bc17-425c-bebd-0edc38768325`
- **source:** onboarding
- **slug:** `albergo-diffuso-polcenigo-polcenigo`
- **città:** Polcenigo
- **indirizzo:** Piazza Plebiscito, 20, 33070 Polcenigo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-polcenigo-polcenigo
- **sito:** http://www.albergodiffusopolcenigo.it/
- **Google Maps:** https://maps.google.com/?cid=16798877997016490061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-polcenigo-polcenigo.it.html

### 28. B&B La Casa di Elsa
- **id:** `ee199652-30e6-4f52-b2fc-fec669d21619`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-elsa-polcenigo`
- **città:** Polcenigo
- **indirizzo:** Via Sacile, 33, 33070 Polcenigo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-elsa-polcenigo
- **sito:** https://lacasadielsa.it/
- **Google Maps:** https://maps.google.com/?cid=1877375710416868382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-elsa-polcenigo.it.html

### 29. B&B Palazzo Scolari
- **id:** `ba623c7f-bf08-4ff1-bd22-8503d5035c4b`
- **source:** onboarding
- **slug:** `b-b-palazzo-scolari-polcenigo`
- **città:** Polcenigo
- **indirizzo:** Via Gorgazzo, 2, 33070 Polcenigo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-scolari-polcenigo
- **sito:** http://www.palazzoscolari.it/
- **Google Maps:** https://maps.google.com/?cid=8404039042095107522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-scolari-polcenigo.it.html

### 30. Casa Vacanza Polcenigo- Bed and Breakfast - B&B Casa Titti Polcenigo
- **id:** `47fed61f-8faa-4e01-9123-b3ab8e99fd93`
- **source:** onboarding
- **slug:** `casa-vacanza-polcenigo-bed-and-breakfast-b-b-cas-polcenigo`
- **città:** Polcenigo
- **indirizzo:** Via Pordenone, 130, 33070 Polcenigo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanza-polcenigo-bed-and-breakfast-b-b-cas-polcenigo
- **sito:** https://casatittipolcenigo.com/
- **Google Maps:** https://maps.google.com/?cid=6416287157807198875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanza-polcenigo-bed-and-breakfast-b-b-cas-polcenigo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 634 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Avani Rio Novo Venice
- **id:** `fa8fe629-f9b0-409a-9ff7-82ef909d9920`
- **source:** onboarding
- **slug:** `hotel-avani-rio-novo-venice-venezia`
- **città:** Venezia
- **indirizzo:** Calle Larga Ragusei, 3489/E-C, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-avani-rio-novo-venice-venezia
- **sito:** https://www.avanihotels.com/en/rio-novo-venice?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=10689272276423179511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-avani-rio-novo-venice-venezia.it.html

### 2. Hotel Bartolomeo
- **id:** `734deb32-1011-4b5d-8adf-b6965ec62ce9`
- **source:** onboarding
- **slug:** `hotel-bartolomeo-venezia`
- **città:** Venezia
- **indirizzo:** Per S. Marco, 5494, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bartolomeo-venezia
- **sito:** http://www.hotelbartolomeo.com/
- **Google Maps:** https://maps.google.com/?cid=7972264596848193107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bartolomeo-venezia.it.html

### 3. Hotel Bridge
- **id:** `4a977d98-45c5-40b4-a072-3fa2698538db`
- **source:** onboarding
- **slug:** `hotel-bridge-venezia`
- **città:** Venezia
- **indirizzo:** Calle Rimpeto la Sacrestia, 4498, 30122 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bridge-venezia
- **sito:** http://www.hotelbridge.com/
- **Google Maps:** https://maps.google.com/?cid=1645886967074784540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bridge-venezia.it.html

### 4. Hotel Ca' Alvise
- **id:** `b0b2c461-6869-45a5-b4e0-39746e1117ca`
- **source:** onboarding
- **slug:** `hotel-ca-alvise-venezia`
- **città:** Venezia
- **indirizzo:** Calle de la Verona, 3673, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ca-alvise-venezia
- **sito:** http://www.caalvise.com/
- **Google Maps:** https://maps.google.com/?cid=6339995184813360412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ca-alvise-venezia.it.html

### 5. Hotel Ca' Nobile Corner
- **id:** `d36bce04-1720-479b-884b-c7be156f5f87`
- **source:** onboarding
- **slug:** `hotel-ca-nobile-corner-venezia`
- **città:** Venezia
- **indirizzo:** Campo Santa Margherita, 2931, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ca-nobile-corner-venezia
- **sito:** http://www.hotelcanobilecorner.it/
- **Google Maps:** https://maps.google.com/?cid=11204355504352314348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ca-nobile-corner-venezia.it.html

### 6. Hotel Ca' Zusto Venezia
- **id:** `a1b09f20-630b-4ced-9641-39f620a10cd5`
- **source:** onboarding
- **slug:** `hotel-ca-zusto-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Santa Croce, 1358, 30135 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ca-zusto-venezia-venezia
- **sito:** https://uvethotels.com/cazustohotel/?utm_source=google&utm_medium=GMB&utm_campaign=link+profilo+
- **Google Maps:** https://maps.google.com/?cid=12028584713113064066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ca-zusto-venezia-venezia.it.html

### 7. Hotel Canal Grande
- **id:** `0f01b845-d68c-44d9-9d62-54e6b5cdb3f3`
- **source:** onboarding
- **slug:** `hotel-canal-grande-venezia`
- **città:** Venezia
- **indirizzo:** Campiello S. Simeone Grande, 932, 30135 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-canal-grande-venezia
- **sito:** https://www.hotelcanalgrande.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=11013661498259951860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-canal-grande-venezia.it.html

### 8. Hotel Canaletto
- **id:** `eae63819-4105-4b9d-9fd4-51300cb20dda`
- **source:** onboarding
- **slug:** `hotel-canaletto-venezia`
- **città:** Venezia
- **indirizzo:** Calle de la Malvasia, 5487, 30122 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-canaletto-venezia
- **sito:** https://www.hotelcanaletto.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=10836127629784895295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-canaletto-venezia.it.html

### 9. Hotel Carlton Capri
- **id:** `0eaf2e2c-ebfd-4ea8-9828-c8c5949d107a`
- **source:** onboarding
- **slug:** `hotel-carlton-capri-venezia`
- **città:** Venezia
- **indirizzo:** Santa Croce, 595, 30135 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-carlton-capri-venezia
- **sito:** http://www.hotelcapri.net/
- **Google Maps:** https://maps.google.com/?cid=10361628814263724817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-carlton-capri-venezia.it.html

### 10. Hotel Casa Boccassini
- **id:** `89bfcbb4-b354-4965-9dbe-d919837cc2b7`
- **source:** onboarding
- **slug:** `hotel-casa-boccassini-venezia`
- **città:** Venezia
- **indirizzo:** Cannaregio, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casa-boccassini-venezia
- **sito:** http://www.hotelboccassini.com/
- **Google Maps:** https://maps.google.com/?cid=12383042949128847968&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casa-boccassini-venezia.it.html

### 11. Hotel Casa Verardo - Residenza D'Epoca
- **id:** `db360349-8b27-4677-b32a-96d980ed6014`
- **source:** onboarding
- **slug:** `hotel-casa-verardo-residenza-d-epoca-venezia`
- **città:** Venezia
- **indirizzo:** Calle, Calle Castagna, 4766, 30122 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casa-verardo-residenza-d-epoca-venezia
- **sito:** http://www.casaverardo.it/
- **Google Maps:** https://maps.google.com/?cid=5827385363397614931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casa-verardo-residenza-d-epoca-venezia.it.html

### 12. Hotel Centrale
- **id:** `b2549d5c-e762-4d29-bd30-df9633e578b8`
- **source:** onboarding
- **slug:** `hotel-centrale-venezia`
- **città:** Venezia
- **indirizzo:** P.le Donatori di Sangue, 14, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centrale-venezia
- **sito:** http://www.hotelcentralevenice.com/
- **Google Maps:** https://maps.google.com/?cid=6706888603603666924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centrale-venezia.it.html

### 13. Hotel Colombina
- **id:** `579cc10b-da67-481e-9389-1abb251c979c`
- **source:** onboarding
- **slug:** `hotel-colombina-venezia`
- **città:** Venezia
- **indirizzo:** Calle del Remedio, 4416, 30122 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-colombina-venezia
- **sito:** https://www.hotelcolombina.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=3229907172392865724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-colombina-venezia.it.html

### 14. Hotel Commercio & Pellegrino
- **id:** `0b3600cb-2e1f-4402-be6e-c3abf8a321fe`
- **source:** onboarding
- **slug:** `hotel-commercio-pellegrino-venezia`
- **città:** Venezia
- **indirizzo:** Calle de le Rasse, 4551, 30122 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-commercio-pellegrino-venezia
- **sito:** http://www.commercioepellegrino.com/
- **Google Maps:** https://maps.google.com/?cid=8208543330091657067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-commercio-pellegrino-venezia.it.html

### 15. Hotel Concordia
- **id:** `837d55b9-0746-4e1c-baf5-280d6e8f6fa9`
- **source:** onboarding
- **slug:** `hotel-concordia-venezia`
- **città:** Venezia
- **indirizzo:** Calle Larga S. Marco, 367, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-concordia-venezia
- **sito:** http://www.hotelconcordia.com/
- **Google Maps:** https://maps.google.com/?cid=10898475908615884933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-concordia-venezia.it.html

### 16. Hotel Cris
- **id:** `32a5534d-d68c-4bb1-9a87-bf39ddf3e85b`
- **source:** onboarding
- **slug:** `hotel-cris-venezia`
- **città:** Venezia
- **indirizzo:** Via Monte Nero, 3, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cris-venezia
- **sito:** http://www.hotelcris.it/
- **Google Maps:** https://maps.google.com/?cid=10525731421790401184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cris-venezia.it.html

### 17. Hotel Delfino Mestre
- **id:** `7256bab2-d129-4a12-9d17-ec0ba2c2e667`
- **source:** onboarding
- **slug:** `hotel-delfino-mestre-venezia`
- **città:** Venezia
- **indirizzo:** Corso del Popolo, 211, 30172 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delfino-mestre-venezia
- **sito:** https://hoteldelfinomestre.it/
- **Google Maps:** https://maps.google.com/?cid=11059032315326512188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delfino-mestre-venezia.it.html

### 18. Hotel Diana
- **id:** `c996a2c1-731f-45cd-bb67-8a9438e5c27f`
- **source:** onboarding
- **slug:** `hotel-diana-venezia`
- **città:** Venezia
- **indirizzo:** P.za San Marco, 449, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diana-venezia
- **sito:** http://www.hoteldianavenice.it/
- **Google Maps:** https://maps.google.com/?cid=945168030958642307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diana-venezia.it.html

### 19. Hotel Firenze
- **id:** `780f13d5-bc85-438c-bf72-aeeef966a565`
- **source:** onboarding
- **slug:** `hotel-firenze-venezia`
- **città:** Venezia
- **indirizzo:** Corte Foscara 1490, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-firenze-venezia
- **sito:** http://www.hotel-firenze.com/
- **Google Maps:** https://maps.google.com/?cid=7604458781036819312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-firenze-venezia.it.html

### 20. Hotel Flora
- **id:** `4b0153d7-9733-40fb-98e8-0b6b50e4eb84`
- **source:** onboarding
- **slug:** `hotel-flora-venezia`
- **città:** Venezia
- **indirizzo:** Calle Larga XXII Marzo, 2283/A, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-flora-venezia
- **sito:** http://www.hotelflora.it/
- **Google Maps:** https://maps.google.com/?cid=17269705124135933536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-flora-venezia.it.html

### 21. Hotel Galleria
- **id:** `5d2f8717-b335-496e-8261-9bee9a15f876`
- **source:** onboarding
- **slug:** `hotel-galleria-venezia`
- **città:** Venezia
- **indirizzo:** Dorsoduro, 878/A, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-galleria-venezia
- **sito:** http://www.hotelgalleria.it/
- **Google Maps:** https://maps.google.com/?cid=16304243367797164719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-galleria-venezia.it.html

### 22. Hotel Giorgione
- **id:** `7079663d-b52a-4c43-a91e-bcf7c4abfeb6`
- **source:** onboarding
- **slug:** `hotel-giorgione-venezia`
- **città:** Venezia
- **indirizzo:** Calle Larga dei Proverbi, 4587, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giorgione-venezia
- **sito:** https://www.hotelgiorgione.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=681342780943298851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giorgione-venezia.it.html

### 23. Hotel Giovannina
- **id:** `ca9a0faa-7a57-43fb-ada5-7e1d4e0bb12f`
- **source:** onboarding
- **slug:** `hotel-giovannina-venezia`
- **città:** Venezia
- **indirizzo:** Via Dante, 113, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giovannina-venezia
- **sito:** http://www.hotelgiovannina.com/
- **Google Maps:** https://maps.google.com/?cid=4506224780130404420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giovannina-venezia.it.html

### 24. Hotel Giudecca Venezia
- **id:** `5767027e-cf36-4f8e-8505-2dd5bdf4deb3`
- **source:** onboarding
- **slug:** `hotel-giudecca-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Calle Ferrando, 409, 30133 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giudecca-venezia-venezia
- **sito:** https://uvethotels.com/giudeccahotel/?utm_source=google&utm_medium=GMB&utm_campaign=link+profilo+
- **Google Maps:** https://maps.google.com/?cid=7031328740914885688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giudecca-venezia-venezia.it.html

### 25. Hotel Gorizia "A La Valigia"
- **id:** `72101839-c1c7-4404-8b32-8a62377a8228`
- **source:** onboarding
- **slug:** `hotel-gorizia-a-la-valigia-venezia`
- **città:** Venezia
- **indirizzo:** Calle dei Fabbri, 4696/A, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gorizia-a-la-valigia-venezia
- **sito:** https://www.hotelgoriziavenezia.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=328410660658385024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gorizia-a-la-valigia-venezia.it.html

### 26. Hotel Heureka
- **id:** `31968f93-851b-4130-87ba-d87cf8a4132b`
- **source:** onboarding
- **slug:** `hotel-heureka-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Gasparo Contarini, 3534, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-heureka-venezia
- **sito:** https://www.hotel-heureka.com/
- **Google Maps:** https://maps.google.com/?cid=13698830757922985980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-heureka-venezia.it.html

### 27. Hotel Il Mercante di Venezia
- **id:** `7570383b-f0b0-47a8-ab2e-6f1d955773e8`
- **source:** onboarding
- **slug:** `hotel-il-mercante-di-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Calle de la Misericordia, 381, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-mercante-di-venezia-venezia
- **sito:** http://www.ilmercantedivenezia.com/
- **Google Maps:** https://maps.google.com/?cid=9344728508190145809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-mercante-di-venezia-venezia.it.html

### 28. Hotel Kette
- **id:** `a0f4a007-8b7b-4aa4-bbb8-a28cc41ed825`
- **source:** onboarding
- **slug:** `hotel-kette-venezia`
- **città:** Venezia
- **indirizzo:** P.za San Marco, 2053, 30100 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kette-venezia
- **sito:** http://www.hotelkette.com/
- **Google Maps:** https://maps.google.com/?cid=3457680656835167110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kette-venezia.it.html

### 29. Hotel La Calcina
- **id:** `e5bf9ad5-5b1e-4329-bc7f-9514da41781b`
- **source:** onboarding
- **slug:** `hotel-la-calcina-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Zattere Ai Gesuati, 780, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-calcina-venezia
- **sito:** https://www.lacalcina.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=1280953745279362290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-calcina-venezia.it.html

### 30. Hotel La Calcina
- **id:** `cbfd0e89-1dd4-4d00-9fdc-2c5c51f08a93`
- **source:** onboarding
- **slug:** `hotel-la-calcina-venezia-2`
- **città:** Venezia
- **indirizzo:** Fondamenta Zattere Ai Gesuati, 780, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-calcina-venezia-2
- **sito:** https://www.lacalcina.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=5609961843129954990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-calcina-venezia-2.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

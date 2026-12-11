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

## Batch 211 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Colombo
- **id:** `611264b4-42c6-4745-aa0e-7bc8eaa4a1aa`
- **source:** onboarding
- **slug:** `hotel-colombo-breda-di-piave`
- **città:** Breda di Piave
- **indirizzo:** Piazza Cristoforo Colombo, 1, 31030 Saletto-San Bartolomeo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-colombo-breda-di-piave
- **sito:** https://hotelcolombo.eatbu.com/
- **Google Maps:** https://maps.google.com/?cid=12991613946192411668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-colombo-breda-di-piave.it.html

### 2. Hotel Dotto
- **id:** `7857b1a3-66d5-4da3-a011-f4ee584082e9`
- **source:** onboarding
- **slug:** `hotel-dotto-breda-di-piave`
- **città:** Breda di Piave
- **indirizzo:** Piazza Croce, 9 31052 Varago di, 31052 Varago TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dotto-breda-di-piave
- **sito:** http://www.hoteldotto.it/
- **Google Maps:** https://maps.google.com/?cid=2884849712876139699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dotto-breda-di-piave.it.html

### 3. Thai Si Hotel & Royal Thai Spa
- **id:** `e39aefbe-7610-4247-81b9-ac52081d94e7`
- **source:** onboarding
- **slug:** `thai-si-hotel-royal-thai-spa-breda-di-piave`
- **città:** Breda di Piave
- **indirizzo:** Via G. Vecellio, 56/A, 31027 Lovadina TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/thai-si-hotel-royal-thai-spa-breda-di-piave
- **sito:** http://www.thai-si.it/
- **Google Maps:** https://maps.google.com/?cid=3867525514330238525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/thai-si-hotel-royal-thai-spa-breda-di-piave.it.html

### 4. Villa Vitturi
- **id:** `b058be5f-360c-4a62-abbb-ee58811b0000`
- **source:** onboarding
- **slug:** `villa-vitturi-breda-di-piave`
- **città:** Breda di Piave
- **indirizzo:** Via Saltore, 1, 31052 Saltore TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-vitturi-breda-di-piave
- **sito:** http://villavitturi.it/
- **Google Maps:** https://maps.google.com/?cid=18309853396475864045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-vitturi-breda-di-piave.it.html

### 5. Albergo Ristorante Made With Love
- **id:** `004ffa38-15ef-4d60-b74a-5bc10f7ea637`
- **source:** onboarding
- **slug:** `albergo-ristorante-made-with-love-breganze`
- **città:** Breganze
- **indirizzo:** Via Roma, 119, 36042 Breganze VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-made-with-love-breganze
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16723255618339506000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-made-with-love-breganze.it.html

### 6. B&B alloggi affittacamere ISBA
- **id:** `1df95f4f-8a35-4913-968b-f04dda97bc24`
- **source:** onboarding
- **slug:** `b-b-alloggi-affittacamere-isba-breganze`
- **città:** Breganze
- **indirizzo:** Via Crosara, 66, 36042 Breganze VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alloggi-affittacamere-isba-breganze
- **sito:** https://www.bbisba.com/
- **Google Maps:** https://maps.google.com/?cid=3028977271980098812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alloggi-affittacamere-isba-breganze.it.html

### 7. B&B Cà Breganze
- **id:** `fe1fc224-63e9-4f29-b988-68fe86da6225`
- **source:** onboarding
- **slug:** `b-b-ca-breganze-breganze`
- **città:** Breganze
- **indirizzo:** Via San Felice, 84, 36042 Breganze VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-breganze-breganze
- **sito:** https://www.cabreganze.com/
- **Google Maps:** https://maps.google.com/?cid=12261592236557947753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-breganze-breganze.it.html

### 8. B&B La Ferrata
- **id:** `e752c531-cf78-434a-b201-fe9f9c3f2393`
- **source:** onboarding
- **slug:** `b-b-la-ferrata-breganze`
- **città:** Breganze
- **indirizzo:** Via San Gaetano, 6, 36042 Breganze VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-ferrata-breganze
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17834718385960444268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-ferrata-breganze.it.html

### 9. bed and breakfast da Michela
- **id:** `691d48b5-6e7f-4e73-9c30-f36bc0ffaa9d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-da-michela-breganze`
- **città:** Breganze
- **indirizzo:** Via Santa Eurosia, 57, 36042 Breganze VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-da-michela-breganze
- **sito:** https://www.facebook.com/BedBreakfastDaMichela/
- **Google Maps:** https://maps.google.com/?cid=14811939675926982697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-da-michela-breganze.it.html

### 10. Borghetto San Biagio
- **id:** `469beb35-a631-4f1b-ad27-82486bdcf8a9`
- **source:** onboarding
- **slug:** `borghetto-san-biagio-breganze`
- **città:** Breganze
- **indirizzo:** Via S. Biagio, 7, 36030 Grumolo Pedemonte VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borghetto-san-biagio-breganze
- **sito:** http://www.borghettosanbiagio.com/
- **Google Maps:** https://maps.google.com/?cid=5744142002275521109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borghetto-san-biagio-breganze.it.html

### 11. Casa Lidia
- **id:** `830dc424-123f-4008-a836-3fa5f38f98d5`
- **source:** onboarding
- **slug:** `casa-lidia-breganze`
- **città:** Breganze
- **indirizzo:** Via San Gaetano, 50, 36042 Breganze VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-lidia-breganze
- **sito:** http://www.casalidia.it/
- **Google Maps:** https://maps.google.com/?cid=16464932287600110111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-lidia-breganze.it.html

### 12. K-Farm Resort
- **id:** `d41f084e-12b9-443d-8e5b-01a70eacac08`
- **source:** onboarding
- **slug:** `k-farm-resort-breganze`
- **città:** Breganze
- **indirizzo:** Via Marchiori, 16, 36034 Fondo Muri VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/k-farm-resort-breganze
- **sito:** http://www.k-farmresort.com/
- **Google Maps:** https://maps.google.com/?cid=10834411602392362183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/k-farm-resort-breganze.it.html

### 13. Locanda la Corte dei Galli
- **id:** `aa0c0a3c-86b1-46f1-a68d-783abcd58103`
- **source:** onboarding
- **slug:** `locanda-la-corte-dei-galli-breganze`
- **città:** Breganze
- **indirizzo:** Località Pra' Secco, 1, 36010 Carrè VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-corte-dei-galli-breganze
- **sito:** https://www.lacortedeigalli.it/
- **Google Maps:** https://maps.google.com/?cid=7791796984993707898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-corte-dei-galli-breganze.it.html

### 14. Ristorante Hotel Pedrocchi
- **id:** `16c975e8-0a93-467a-bb3f-d8960939155d`
- **source:** onboarding
- **slug:** `ristorante-hotel-pedrocchi-breganze`
- **città:** Breganze
- **indirizzo:** Via Perlena, 63, 36030 San Giorgio di Perlena VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-pedrocchi-breganze
- **sito:** https://hotelpedrocchi.it/
- **Google Maps:** https://maps.google.com/?cid=1220478703412398067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-pedrocchi-breganze.it.html

### 15. Sweet Hotel
- **id:** `09da7307-0dec-409a-894b-6ce95488d9b6`
- **source:** onboarding
- **slug:** `sweet-hotel-breganze`
- **città:** Breganze
- **indirizzo:** P.zza Libertà, 11, 36060 Longa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sweet-hotel-breganze
- **sito:** https://www.sweetworld.it/
- **Google Maps:** https://maps.google.com/?cid=10029229543550836224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sweet-hotel-breganze.it.html

### 16. La Macina Agriturismo
- **id:** `5cecdc78-0173-422d-bb7e-4002e8cc71ce`
- **source:** onboarding
- **slug:** `la-macina-agriturismo-bregnano`
- **città:** Bregnano
- **indirizzo:** Via Beato Michele Carcano, 1, 22070 Bregnano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-macina-agriturismo-bregnano
- **sito:** https://lamacinacomo.it/
- **Google Maps:** https://maps.google.com/?cid=965812768010687409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-macina-agriturismo-bregnano.it.html

### 17. B&B Casa Lulù
- **id:** `094e4426-6e57-4298-9ec1-17be92d49abd`
- **source:** onboarding
- **slug:** `b-b-casa-lulu-brembate`
- **città:** Brembate
- **indirizzo:** Via Pista Crespi, 44, 24041 Brembate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-lulu-brembate
- **sito:** http://www.bbcasalulu.it/
- **Google Maps:** https://maps.google.com/?cid=16240462510866055490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-lulu-brembate.it.html

### 18. B&B Lolly
- **id:** `03e16097-2f98-4f01-a808-9510a8bee7f1`
- **source:** onboarding
- **slug:** `b-b-lolly-brembate`
- **città:** Brembate
- **indirizzo:** VIA Antonio Locatelli, 64, 24041 Brembate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lolly-brembate
- **sito:** http://lollybed.it/
- **Google Maps:** https://maps.google.com/?cid=7508126759007334399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lolly-brembate.it.html

### 19. B&B Oasi Brembate
- **id:** `339accf8-aa05-4752-beef-907e7e0be250`
- **source:** onboarding
- **slug:** `b-b-oasi-brembate-brembate`
- **città:** Brembate
- **indirizzo:** Via Grignano, 31, 24041 Brembate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-oasi-brembate-brembate
- **sito:** https://www.booking.com/hotel/it/oasi-brembate-bed-and-breakfast.it.html
- **Google Maps:** https://maps.google.com/?cid=18232470598618660779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-oasi-brembate-brembate.it.html

### 20. B&B Pontevecchio
- **id:** `58bad804-a4dc-4f00-b015-433303ef4ae2`
- **source:** onboarding
- **slug:** `b-b-pontevecchio-brembate`
- **città:** Brembate
- **indirizzo:** Via San Vittore, 18, 24041 Brembate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pontevecchio-brembate
- **sito:** http://www.pontevecchiobb.it/
- **Google Maps:** https://maps.google.com/?cid=8834524524880164503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pontevecchio-brembate.it.html

### 21. GuglielMotel
- **id:** `8270935b-40c7-4e81-a49d-1462b49c7fe5`
- **source:** onboarding
- **slug:** `guglielmotel-brembate`
- **città:** Brembate
- **indirizzo:** Via delle Industrie, 1, 24041 Brembate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guglielmotel-brembate
- **sito:** http://www.guglielmotel.it/
- **Google Maps:** https://maps.google.com/?cid=10084075530233956660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guglielmotel-brembate.it.html

### 22. Hotel Tech
- **id:** `c565a82e-52fc-461d-9ec7-cbdf1d611f32`
- **source:** onboarding
- **slug:** `hotel-tech-brembate`
- **città:** Brembate
- **indirizzo:** Via Vittorio Veneto, 31, 24041 Brembate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tech-brembate
- **sito:** http://www.hotel-tech.it/
- **Google Maps:** https://maps.google.com/?cid=12122487125329385845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tech-brembate.it.html

### 23. B&B lungoilfiume
- **id:** `c6b281d9-7301-4ca7-99ef-32748b63ba9c`
- **source:** onboarding
- **slug:** `b-b-lungoilfiume-brembate-di-sopra`
- **città:** Brembate di Sopra
- **indirizzo:** Via Antonio Vivaldi, 3 A, 24030 Brembate di Sopra BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lungoilfiume-brembate-di-sopra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9348922536714756976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lungoilfiume-brembate-di-sopra.it.html

### 24. Le Lanterne BnB Jacuzzi Suite
- **id:** `67e588ba-50b8-43d5-acb3-b14f3fd7c364`
- **source:** onboarding
- **slug:** `le-lanterne-bnb-jacuzzi-suite-brembate-di-sopra`
- **città:** Brembate di Sopra
- **indirizzo:** Via Cà Frerì, 5, 24018 Villa d'Almè BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-lanterne-bnb-jacuzzi-suite-brembate-di-sopra
- **sito:** http://le-lanterne-bnb-guest-house.org.es/
- **Google Maps:** https://maps.google.com/?cid=11708010962459166086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-lanterne-bnb-jacuzzi-suite-brembate-di-sopra.it.html

### 25. B&B Mezzaluna - Ca' d'la Tonilla
- **id:** `082d206d-549f-41f0-94f9-1622aa4e30f3`
- **source:** onboarding
- **slug:** `b-b-mezzaluna-ca-d-la-tonilla-breme`
- **città:** Breme
- **indirizzo:** Via Mezzaluna, 12, 27020 Breme PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mezzaluna-ca-d-la-tonilla-breme
- **sito:** https://www.tonilla.com/
- **Google Maps:** https://maps.google.com/?cid=12860120687758266657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mezzaluna-ca-d-la-tonilla-breme.it.html

### 26. B&B “La Corte dei Gelsi”
- **id:** `1c1cd745-d008-4005-b763-882ca63ee38c`
- **source:** onboarding
- **slug:** `b-b-la-corte-dei-gelsi-brendola`
- **città:** Brendola
- **indirizzo:** via Postumia, 27, 36040 Brendola VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-dei-gelsi-brendola
- **sito:** https://lacortedeigelsi.com/
- **Google Maps:** https://maps.google.com/?cid=12891300058493250695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-dei-gelsi-brendola.it.html

### 27. B&B La Quiete
- **id:** `4baf9a01-5b4e-4438-8e11-a356ba1f43ce`
- **source:** onboarding
- **slug:** `b-b-la-quiete-brendola`
- **città:** Brendola
- **indirizzo:** Piazza del Popolo, 3, 36040 Brendola VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-quiete-brendola
- **sito:** http://www.bedlaquiete.it/
- **Google Maps:** https://maps.google.com/?cid=15259556916349597915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-quiete-brendola.it.html

### 28. Bed and Breakfast a Vicenza El Pavejo
- **id:** `84d21cc6-3f29-45bc-a8e2-1f0a61fceb8e`
- **source:** onboarding
- **slug:** `bed-and-breakfast-a-vicenza-el-pavejo-brendola`
- **città:** Brendola
- **indirizzo:** Via San Vito, n. 66, 36040 Brendola VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-a-vicenza-el-pavejo-brendola
- **sito:** http://www.agriturismoelpavejo.it/
- **Google Maps:** https://maps.google.com/?cid=2658007616135941311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-a-vicenza-el-pavejo-brendola.it.html

### 29. B&B La finestra sul giardino
- **id:** `223eae32-50df-46f3-a95e-8d0794b0fab0`
- **source:** onboarding
- **slug:** `b-b-la-finestra-sul-giardino-brenna`
- **città:** Brenna
- **indirizzo:** V.le Ospedale, 11, 22063 Cantù CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-finestra-sul-giardino-brenna
- **sito:** http://www.lafinestrasulgiardino.it/
- **Google Maps:** https://maps.google.com/?cid=7960265394504812422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-finestra-sul-giardino-brenna.it.html

### 30. Casa Maria
- **id:** `603e054c-455a-4457-b408-995600115678`
- **source:** onboarding
- **slug:** `casa-maria-brenna`
- **città:** Brenna
- **indirizzo:** Via S. Francesco D'Assisi, 26, 22063 Cantù CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-maria-brenna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12142367211654775390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-maria-brenna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

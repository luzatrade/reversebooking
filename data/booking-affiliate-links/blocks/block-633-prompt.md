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

## Batch 633 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Carnival Palace Hotel - Venice Collection
- **id:** `5676c2c2-72a2-4825-992a-920f7fe8c574`
- **source:** onboarding
- **slug:** `carnival-palace-hotel-venice-collection-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Cannaregio, 929, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carnival-palace-hotel-venice-collection-venezia
- **sito:** https://www.carnivalpalace.com/?utm_medium=organic&utm_source=GB
- **Google Maps:** https://maps.google.com/?cid=15660492496357679805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carnival-palace-hotel-venice-collection-venezia.it.html

### 2. Casa Mimma
- **id:** `9c5bc51e-7130-4d1a-8fb9-514c252fed20`
- **source:** onboarding
- **slug:** `casa-mimma-venezia`
- **città:** Venezia
- **indirizzo:** Ramo Orsetti, 1412/c, 30135 Venezia VE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-mimma-venezia
- **sito:** http://www.casamimma.it/
- **Google Maps:** https://maps.google.com/?cid=10822164475876030064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-mimma-venezia.it.html

### 3. Charming Palace Santa Fosca
- **id:** `091b462c-c472-4c2f-a1cf-28d5b8910428`
- **source:** onboarding
- **slug:** `charming-palace-santa-fosca-venezia`
- **città:** Venezia
- **indirizzo:** Cannaregio, 2320, Fondamenta Trapolin, 2320, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/charming-palace-santa-fosca-venezia
- **sito:** https://www.palacesantafosca.com/?partner=14512&utm_source=google&utm_medium=organic&utm_campaign=MyBusiness
- **Google Maps:** https://maps.google.com/?cid=4744664109401541330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/charming-palace-santa-fosca-venezia.it.html

### 4. Donà Palace
- **id:** `8822cc8c-3065-494b-898e-132236b2f339`
- **source:** onboarding
- **slug:** `dona-palace-venezia`
- **città:** Venezia
- **indirizzo:** S. Marco, 391, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dona-palace-venezia
- **sito:** https://www.donapalace.it/it/dona-palace/
- **Google Maps:** https://maps.google.com/?cid=17970760341877449180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dona-palace-venezia.it.html

### 5. Dream Hub Hotel
- **id:** `0fd8efed-cee5-44af-b213-5ea099539d92`
- **source:** onboarding
- **slug:** `dream-hub-hotel-venezia`
- **città:** Venezia
- **indirizzo:** Piazzale Bainsizza, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dream-hub-hotel-venezia
- **sito:** https://dreamhubvenice.com/
- **Google Maps:** https://maps.google.com/?cid=6391635191605658725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dream-hub-hotel-venezia.it.html

### 6. Elizabeth Unique Venice
- **id:** `524f1595-2b1b-4c72-9ed1-a55857fb9181`
- **source:** onboarding
- **slug:** `elizabeth-unique-venice-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Cannaregio, 1061, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elizabeth-unique-venice-venezia
- **sito:** https://www.ehvenice.com/
- **Google Maps:** https://maps.google.com/?cid=5338252821195981557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elizabeth-unique-venice-venezia.it.html

### 7. Fiori e Frutti Agri-Resort
- **id:** `b69437cc-cd1f-48fa-95fd-7eedd26b428c`
- **source:** onboarding
- **slug:** `fiori-e-frutti-agri-resort-arcade`
- **città:** Venezia
- **indirizzo:** Via Gatta, 76C, 30170 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fiori-e-frutti-agri-resort-arcade
- **sito:** https://www.fhvenezia.it/fioriefrutti-agriresort/
- **Google Maps:** https://maps.google.com/?cid=14803334378569751497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fiori-e-frutti-agri-resort-arcade.it.html

### 8. Garden Hotel Michelangelo
- **id:** `953ab21a-11c1-43a6-b97d-a9476f1b94ee`
- **source:** onboarding
- **slug:** `garden-hotel-michelangelo-venezia`
- **città:** Venezia
- **indirizzo:** V. Forte Marghera, 69, 30173 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-hotel-michelangelo-venezia
- **sito:** https://www.hotelmichelangelovenezia.it/it
- **Google Maps:** https://maps.google.com/?cid=10205840517961983191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-hotel-michelangelo-venezia.it.html

### 9. Guest House Train Station
- **id:** `a026e23c-d149-43a9-a4b1-a77403d35a41`
- **source:** onboarding
- **slug:** `guest-house-train-station-venezia`
- **città:** Venezia
- **indirizzo:** Via Col di Lana, 14, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-train-station-venezia
- **sito:** https://www.guesthousetrainstation.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=16358234184486615093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-train-station-venezia.it.html

### 10. H O T E L S A N G A L L O
- **id:** `f57bde80-c0f2-4fda-a8ca-f02759c5ef5f`
- **source:** onboarding
- **slug:** `h-o-t-e-l-s-a-n-g-a-l-l-o-venezia`
- **città:** Venezia
- **indirizzo:** Sotoportego del Cavalletto, 1093a, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/h-o-t-e-l-s-a-n-g-a-l-l-o-venezia
- **sito:** http://www.hotelsangallo.com/
- **Google Maps:** https://maps.google.com/?cid=11121883627617732360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/h-o-t-e-l-s-a-n-g-a-l-l-o-venezia.it.html

### 11. Hotel A La Commedia
- **id:** `22047b5d-d758-4f21-989f-6ab16a313142`
- **source:** onboarding
- **slug:** `hotel-a-la-commedia-venezia`
- **città:** Venezia
- **indirizzo:** Per S. Marco, 4596/A, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-a-la-commedia-venezia
- **sito:** https://www.commediahotel.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=1357976244792320350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-a-la-commedia-venezia.it.html

### 12. Hotel Aaron
- **id:** `9cc87f13-9bd4-4e02-8dbf-1fe1be2d83a3`
- **source:** onboarding
- **slug:** `hotel-aaron-venezia`
- **città:** Venezia
- **indirizzo:** Via Giovanni Felisati, 187, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aaron-venezia
- **sito:** http://www.hotelaaron.com/
- **Google Maps:** https://maps.google.com/?cid=2063280032951666642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aaron-venezia.it.html

### 13. Hotel Abbazia
- **id:** `8bd707cf-bcc6-4c6b-a313-d5cce06f7b24`
- **source:** onboarding
- **slug:** `hotel-abbazia-venezia`
- **città:** Venezia
- **indirizzo:** Calle Priuli dei Cavaletti, 68, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-abbazia-venezia
- **sito:** http://www.abbaziahotel.com/
- **Google Maps:** https://maps.google.com/?cid=9791702325910804049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-abbazia-venezia.it.html

### 14. Hotel Adria
- **id:** `c9b5c7fe-82ef-48dc-a86f-cbe8c2899151`
- **source:** onboarding
- **slug:** `hotel-adria-adria-2`
- **città:** Venezia
- **indirizzo:** Via Cappuccina, 34, 30172 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adria-adria-2
- **sito:** http://www.hoteladriavenice.it/
- **Google Maps:** https://maps.google.com/?cid=11871748208908647729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adria-adria-2.it.html

### 15. Hotel Agli Alboretti
- **id:** `d91f6cb7-97b8-48d7-8531-ce15b6075946`
- **source:** onboarding
- **slug:** `hotel-agli-alboretti-agli`
- **città:** Venezia
- **indirizzo:** Rio Terà Foscarini, 884, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-agli-alboretti-agli
- **sito:** http://www.aglialboretti.com/
- **Google Maps:** https://maps.google.com/?cid=545983125230359170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-agli-alboretti-agli.it.html

### 16. Hotel Ai Cavalieri di Venezia
- **id:** `eb6646b3-aaa5-445f-a115-d1f5c0bd1df3`
- **source:** onboarding
- **slug:** `hotel-ai-cavalieri-di-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Calle de Borgoloco, 6108, 30122 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ai-cavalieri-di-venezia-venezia
- **sito:** https://www.hotelaicavalieri.com/?utm_source=gmb&utm_medium=gmb_sito&utm_campaign=gmb_sito
- **Google Maps:** https://maps.google.com/?cid=8896145908150015270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ai-cavalieri-di-venezia-venezia.it.html

### 17. Hotel Ai Due Principi
- **id:** `dfbd7c0a-4cc1-40bf-b862-6662eef9ffde`
- **source:** onboarding
- **slug:** `hotel-ai-due-principi-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Dell'Osmarin Castello, 4972, 30122 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ai-due-principi-venezia
- **sito:** https://www.hotelaidueprincipi.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=4999114948075764687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ai-due-principi-venezia.it.html

### 18. Hotel Al Gazzettino
- **id:** `6024652f-b044-4f05-ad84-d5f8550fa689`
- **source:** onboarding
- **slug:** `hotel-al-gazzettino-venezia`
- **città:** Venezia
- **indirizzo:** S. Marco, 4971, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-gazzettino-venezia
- **sito:** http://www.algazzettino.com/index_ita.html
- **Google Maps:** https://maps.google.com/?cid=16246968466965391432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-gazzettino-venezia.it.html

### 19. Hotel Al Graspo de Ua
- **id:** `208cddbc-33ee-4fd5-93d7-02a462c0e5f5`
- **source:** onboarding
- **slug:** `hotel-al-graspo-de-ua-venezia`
- **città:** Venezia
- **indirizzo:** Sestiere di S. Marco, 5094/A, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-graspo-de-ua-venezia
- **sito:** https://www.hotelalgraspodeua.com/
- **Google Maps:** https://maps.google.com/?cid=8885125111107526499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-graspo-de-ua-venezia.it.html

### 20. Hotel al Malcanton
- **id:** `8e67922e-7a20-490a-8a34-c8bfe5ced3db`
- **source:** onboarding
- **slug:** `hotel-al-malcanton-venezia`
- **città:** Venezia
- **indirizzo:** Sestiere Dorsoduro, 3587, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-malcanton-venezia
- **sito:** http://www.hotelalmalcanton.com/
- **Google Maps:** https://maps.google.com/?cid=2758200949718899474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-malcanton-venezia.it.html

### 21. Hotel Al Ponte dei Sospiri
- **id:** `883c6dda-d738-40a8-b884-406d271d89b0`
- **source:** onboarding
- **slug:** `hotel-al-ponte-dei-sospiri-venezia`
- **città:** Venezia
- **indirizzo:** S. Marco, 381, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-ponte-dei-sospiri-venezia
- **sito:** http://www.alpontedeisospiri.it/
- **Google Maps:** https://maps.google.com/?cid=14532978655144767981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-ponte-dei-sospiri-venezia.it.html

### 22. Hotel Al Ponte Mocenigo
- **id:** `fd7daa90-f4a8-43e6-bfd2-5ad065c21001`
- **source:** onboarding
- **slug:** `hotel-al-ponte-mocenigo-venezia`
- **città:** Venezia
- **indirizzo:** S. Croce 1985, 30135 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-ponte-mocenigo-venezia
- **sito:** https://www.alpontemocenigo.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=1637770409304465883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-ponte-mocenigo-venezia.it.html

### 23. Hotel Al Vivit
- **id:** `1b5c93ab-8c0f-435f-8049-35a54c9c6091`
- **source:** onboarding
- **slug:** `hotel-al-vivit-venezia`
- **città:** Venezia
- **indirizzo:** Piazza Erminio Ferretto, 73, 30174 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-vivit-venezia
- **sito:** http://www.hotelvivit.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=10616592086123078510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-vivit-venezia.it.html

### 24. Hotel Amadeus
- **id:** `5a6e2bf2-6ebf-4727-a248-2732df0182c2`
- **source:** onboarding
- **slug:** `hotel-amadeus-venezia`
- **città:** Venezia
- **indirizzo:** Rio Terà Lista di Spagna, 227, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-amadeus-venezia
- **sito:** https://www.hotelamadeusvenice.it/?utm_medium=organic&utm_source=GB
- **Google Maps:** https://maps.google.com/?cid=11307707278485638075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-amadeus-venezia.it.html

### 25. Hotel Antiche Figure
- **id:** `0b6bad94-62b5-4ac5-9854-5b35d4ae02a1`
- **source:** onboarding
- **slug:** `hotel-antiche-figure-venezia`
- **città:** Venezia
- **indirizzo:** Santa Croce, 687 Fondamenta San Simeon Piccolo, 30135 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antiche-figure-venezia
- **sito:** https://www.hotelantichefigure.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=11110858868038871367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antiche-figure-venezia.it.html

### 26. Hotel Arcadia Venezia
- **id:** `b7b4af67-f5aa-4473-b7db-2811d64594d4`
- **source:** onboarding
- **slug:** `hotel-arcadia-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Rio Terà S. Leonardo, 1333, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-arcadia-venezia-venezia
- **sito:** https://www.hotelarcadia.net/
- **Google Maps:** https://maps.google.com/?cid=13307431597714114604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-arcadia-venezia-venezia.it.html

### 27. Hotel Ariel Silva - Venice Apartments - Cannaregio II Apartments
- **id:** `80a9e49e-3377-4513-883f-9416006338ba`
- **source:** onboarding
- **slug:** `hotel-ariel-silva-venice-apartments-cannaregio-i-venezia`
- **città:** Venezia
- **indirizzo:** Sestiere Cannaregio, 1391/A, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ariel-silva-venice-apartments-cannaregio-i-venezia
- **sito:** https://www.arielsilva.it/
- **Google Maps:** https://maps.google.com/?cid=11287158402588504996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ariel-silva-venice-apartments-cannaregio-i-venezia.it.html

### 28. Hotel Ariston
- **id:** `1ad7eb1c-744b-4ae2-9229-5940c6a03160`
- **source:** onboarding
- **slug:** `hotel-ariston-venezia`
- **città:** Venezia
- **indirizzo:** Via Guido Bergamo, 12, 30174 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ariston-venezia
- **sito:** https://www.hotelaristonvenice.com/
- **Google Maps:** https://maps.google.com/?cid=13319993581700192174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ariston-venezia.it.html

### 29. Hotel Ateneo
- **id:** `98fcd0f6-d42e-4d60-8ae6-a9b39e7dd9a3`
- **source:** onboarding
- **slug:** `hotel-ateneo-venezia`
- **città:** Venezia
- **indirizzo:** Per S. Marco, 1876, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ateneo-venezia
- **sito:** http://www.ateneo.it/
- **Google Maps:** https://maps.google.com/?cid=9119063419998245912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ateneo-venezia.it.html

### 30. Hotel Aurora
- **id:** `ca31110d-2fa6-4ed2-85d2-c5226d0df7df`
- **source:** onboarding
- **slug:** `hotel-aurora-venezia`
- **città:** Venezia
- **indirizzo:** Piazzetta Giordano Bruno, 15, 30174 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aurora-venezia
- **sito:** http://www.hotelaurora.com/
- **Google Maps:** https://maps.google.com/?cid=3298910333671774081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aurora-venezia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

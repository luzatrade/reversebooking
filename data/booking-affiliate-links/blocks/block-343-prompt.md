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

## Batch 343 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Blu Marine
- **id:** `0aba7f84-db5a-4030-8071-5066cd08f276`
- **source:** onboarding
- **slug:** `blu-marine-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Via Lungomare Stefano Pugliese, 29, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blu-marine-catanzaro
- **sito:** https://www.blu-marine.it/
- **Google Maps:** https://maps.google.com/?cid=17322446595422178378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blu-marine-catanzaro.it.html

### 2. Cassiodoro Rooms Affittacamere
- **id:** `47836c27-1f41-4ccd-81bf-8f78bc8bf009`
- **source:** onboarding
- **slug:** `cassiodoro-rooms-affittacamere-catanzaro`
- **città:** Catanzaro
- **indirizzo:** V.le Cassiodoro, 159/183, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cassiodoro-rooms-affittacamere-catanzaro
- **sito:** https://www.bebcassiodoro.com/
- **Google Maps:** https://maps.google.com/?cid=18257934650223816457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cassiodoro-rooms-affittacamere-catanzaro.it.html

### 3. Club House S.R.L.
- **id:** `eabee13d-3adf-467f-b9b7-904fed7497a4`
- **source:** onboarding
- **slug:** `club-house-s-r-l-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Via Giovanni Vercillo, 1, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/club-house-s-r-l-catanzaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12720967371272913975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/club-house-s-r-l-catanzaro.it.html

### 4. Domus b&b
- **id:** `9ca1f621-f5ed-4d43-8d0b-f48f03ba412c`
- **source:** onboarding
- **slug:** `domus-b-b-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Viale Europa, 42, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-b-b-catanzaro
- **sito:** http://www.bbdomuscatanzaro.com/
- **Google Maps:** https://maps.google.com/?cid=229334097407420597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-b-b-catanzaro.it.html

### 5. Grand Hotel Paradiso
- **id:** `555890b8-584d-4eae-93a3-70397955b082`
- **source:** onboarding
- **slug:** `grand-hotel-paradiso-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Viale Europa, 2, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-paradiso-catanzaro
- **sito:** https://www.grandhotelparadiso.it/
- **Google Maps:** https://maps.google.com/?cid=3141689841064169749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-paradiso-catanzaro.it.html

### 6. HOTEL ALEXIA
- **id:** `e645221a-0516-4b7c-b144-f72e4082e0d8`
- **source:** onboarding
- **slug:** `hotel-alexia-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Salita Piazza Roma, 7, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alexia-catanzaro
- **sito:** https://prosecurain.com/b-e-b-hotel-alexia-catanzaro-italy
- **Google Maps:** https://maps.google.com/?cid=4759037347549823109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alexia-catanzaro.it.html

### 7. Hotel Guglielmo - Boutique Hotel Wellness & SPA
- **id:** `43451d75-fec8-4bb4-971d-ac4526828e32`
- **source:** onboarding
- **slug:** `hotel-guglielmo-boutique-hotel-wellness-spa-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Via Azaria Tedeschi, 1, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-guglielmo-boutique-hotel-wellness-spa-catanzaro
- **sito:** http://www.hotelguglielmo.it/
- **Google Maps:** https://maps.google.com/?cid=18336291964892837165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-guglielmo-boutique-hotel-wellness-spa-catanzaro.it.html

### 8. Hotel Palace
- **id:** `6b0219a9-55ba-477a-a15e-1e030767b88b`
- **source:** onboarding
- **slug:** `hotel-palace-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Via Lungomare Stefano Pugliese, 221, 88063 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-catanzaro
- **sito:** https://www.hotel-palace.it/
- **Google Maps:** https://maps.google.com/?cid=9459613104814219488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-catanzaro.it.html

### 9. Pm hotel
- **id:** `5a164f57-34ae-49a1-9c3e-87a4e655493f`
- **source:** onboarding
- **slug:** `pm-hotel-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Viale Europa, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pm-hotel-catanzaro
- **sito:** http://www.pmhotel.eu/
- **Google Maps:** https://maps.google.com/?cid=3021483539969355027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pm-hotel-catanzaro.it.html

### 10. San Giovanni Apartment - Guest House
- **id:** `5c42c4f9-1959-477a-a0c8-6b558859b091`
- **source:** onboarding
- **slug:** `san-giovanni-apartment-guest-house-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Via S. Giorgio, n12, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-giovanni-apartment-guest-house-catanzaro
- **sito:** https://prosecurain.com/san-giovanni-apartment-catanzaro-italy
- **Google Maps:** https://maps.google.com/?cid=12084039430027390374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-giovanni-apartment-guest-house-catanzaro.it.html

### 11. San Michele Apartments - B&B - Hotel- Residence con ristorante convenzionato
- **id:** `b470418d-2995-479b-8030-3e5de386d717`
- **source:** onboarding
- **slug:** `san-michele-apartments-b-b-hotel-residence-con-r-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Viale Europa, 28, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-michele-apartments-b-b-hotel-residence-con-r-catanzaro
- **sito:** http://www.sanmichelegermaneto.it/
- **Google Maps:** https://maps.google.com/?cid=10677190410484294278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-michele-apartments-b-b-hotel-residence-con-r-catanzaro.it.html

### 12. Zaro Suites Bed & Breakfast
- **id:** `eecd7451-f92b-42a8-9fad-22490711aa4f`
- **source:** onboarding
- **slug:** `zaro-suites-bed-breakfast-catanzaro`
- **città:** Catanzaro
- **indirizzo:** Via della Resistenza, 10, 88100 Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zaro-suites-bed-breakfast-catanzaro
- **sito:** https://zarosuites.simdif.com/
- **Google Maps:** https://maps.google.com/?cid=12237693299831625407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zaro-suites-bed-breakfast-catanzaro.it.html

### 13. B&B del Casale Valenti
- **id:** `6a744950-ed7a-44c9-8ed9-6ef57f3fa5ad`
- **source:** onboarding
- **slug:** `b-b-del-casale-valenti-catenanuova`
- **città:** Catenanuova
- **indirizzo:** Via Milano, 36, 94010 Catenanuova EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-casale-valenti-catenanuova
- **sito:** http://www.bbdelcasale.com/
- **Google Maps:** https://maps.google.com/?cid=11507593439142560996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-casale-valenti-catenanuova.it.html

### 14. Beb Il Viandante di Edoardo Daidone
- **id:** `8c22ba5a-104d-489d-9b1d-4819049e5914`
- **source:** onboarding
- **slug:** `beb-il-viandante-di-edoardo-daidone-catenanuova`
- **città:** Catenanuova
- **indirizzo:** Via Alessandro Manzoni, 54/A, 94010 Catenanuova EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-il-viandante-di-edoardo-daidone-catenanuova
- **sito:** https://www.ilviandantecatenanuova.it/
- **Google Maps:** https://maps.google.com/?cid=16148044870454574898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-il-viandante-di-edoardo-daidone-catenanuova.it.html

### 15. Bed & Breakfast Eraclea Minoa Mare
- **id:** `61f44392-783c-4843-a5aa-abda24619c7a`
- **source:** onboarding
- **slug:** `bed-breakfast-eraclea-minoa-mare-cattolica-eraclea`
- **città:** Cattolica Eraclea
- **indirizzo:** Viale Eracle, 6, 92011 Eraclea Minoa AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-eraclea-minoa-mare-cattolica-eraclea
- **sito:** http://www.eracleaminoamare.com/
- **Google Maps:** https://maps.google.com/?cid=18402037405644418487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-eraclea-minoa-mare-cattolica-eraclea.it.html

### 16. Eraclea Minoa Village S.R.L.
- **id:** `7ef2a57e-4dc8-432f-8f2d-a4a651f72d4f`
- **source:** onboarding
- **slug:** `eraclea-minoa-village-s-r-l-cattolica-eraclea`
- **città:** Cattolica Eraclea
- **indirizzo:** Viale Eracle, 2, 92011 Eraclea Minoa AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eraclea-minoa-village-s-r-l-cattolica-eraclea
- **sito:** https://www.eracleaminoavillage.it/
- **Google Maps:** https://maps.google.com/?cid=102797034190171696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eraclea-minoa-village-s-r-l-cattolica-eraclea.it.html

### 17. Scaturchi
- **id:** `93b96726-fe3d-458a-a40f-c8ac9b6e2c36`
- **source:** onboarding
- **slug:** `scaturchi-cattolica-eraclea`
- **città:** Cattolica Eraclea
- **indirizzo:** Via Linosa, 92010 Punta Grande AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/scaturchi-cattolica-eraclea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17344643399637624838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/scaturchi-cattolica-eraclea.it.html

### 18. Aria e Sole
- **id:** `a5b3fa89-f2cd-49d8-a7c6-c39f02a6bc03`
- **source:** onboarding
- **slug:** `aria-e-sole-caulonia`
- **città:** Caulonia
- **indirizzo:** Contrada Strano, 89041 Caulonia RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aria-e-sole-caulonia
- **sito:** https://bebariaesole.com/
- **Google Maps:** https://maps.google.com/?cid=1332127173883726684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aria-e-sole-caulonia.it.html

### 19. B&B e Appartamenti Magna Grecia
- **id:** `60f83543-0673-4bbd-b166-1a1098cdbaf8`
- **source:** onboarding
- **slug:** `b-b-e-appartamenti-magna-grecia-caulonia`
- **città:** Caulonia
- **indirizzo:** viale Magna Grecia &via Pitagora, 89041 Caulonia RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-e-appartamenti-magna-grecia-caulonia
- **sito:** https://www.magnagreciabbeappartamenti.com/
- **Google Maps:** https://maps.google.com/?cid=8576359560772256527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-e-appartamenti-magna-grecia-caulonia.it.html

### 20. Hotel Costarama Di Caporaso Luigi
- **id:** `e1d4e487-f85e-4e81-b35e-1b7eccd6b16e`
- **source:** onboarding
- **slug:** `hotel-costarama-di-caporaso-luigi-cautano`
- **città:** Cautano
- **indirizzo:** Loc. Costa Rama, 82030 Cautano BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-costarama-di-caporaso-luigi-cautano
- **sito:** https://hotel-costarama-caporaso-di-luigi.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=4049953519894126964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-costarama-di-caporaso-luigi-cautano.it.html

### 21. L'Antico Rifugio del Tasso
- **id:** `03c21670-62a5-47ab-855c-eb8a48871edd`
- **source:** onboarding
- **slug:** `l-antico-rifugio-del-tasso-cautano`
- **città:** Cautano
- **indirizzo:** Via Rosato, 82030 Cautano BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antico-rifugio-del-tasso-cautano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3144411702502576269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antico-rifugio-del-tasso-cautano.it.html

### 22. Hotel Motel del Duca
- **id:** `af959109-74ee-46c8-af5c-51650abd6801`
- **source:** onboarding
- **slug:** `hotel-motel-del-duca-cava-manara`
- **città:** Cava Manara
- **indirizzo:** Via Togliatti, 115, 27051 Cava Manara PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-del-duca-cava-manara
- **sito:** http://www.hotelmoteldelduca.it/
- **Google Maps:** https://maps.google.com/?cid=6979894952260431989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-del-duca-cava-manara.it.html

### 23. Relais Torre dei Torti - Luxury Bed and Breakfast
- **id:** `04ee29cf-f74f-4661-a197-60c89d2e8b05`
- **source:** onboarding
- **slug:** `relais-torre-dei-torti-luxury-bed-and-breakfast-cava-manara`
- **città:** Cava Manara
- **indirizzo:** Via Torre de Torti, 16, 27051 Cava Manara PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-torre-dei-torti-luxury-bed-and-breakfast-cava-manara
- **sito:** https://www.relaistorredeitorti.it/
- **Google Maps:** https://maps.google.com/?cid=15272902289646895042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-torre-dei-torti-luxury-bed-and-breakfast-cava-manara.it.html

### 24. Acquaementa
- **id:** `82e27a4d-dc69-4e00-aa7e-11842cd82f27`
- **source:** onboarding
- **slug:** `acquaementa-aramengo`
- **città:** Cavagnolo
- **indirizzo:** Via Scallaro, 30, 10020 Cavagnolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acquaementa-aramengo
- **sito:** http://www.acquaementa.it/
- **Google Maps:** https://maps.google.com/?cid=2029336711147499571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acquaementa-aramengo.it.html

### 25. Agriturismo Parva Domus
- **id:** `9a892b25-b011-4227-a36f-1cfb6193e056`
- **source:** onboarding
- **slug:** `agriturismo-parva-domus-cavagnolo`
- **città:** Cavagnolo
- **indirizzo:** Via Casa Porta, 51, 10020 Cavagnolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-parva-domus-cavagnolo
- **sito:** http://www.parvadomus.it/
- **Google Maps:** https://maps.google.com/?cid=13458335580514481373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-parva-domus-cavagnolo.it.html

### 26. Il Tiglio Affittacamere
- **id:** `ffb9b8a1-7cfb-4cda-b7e8-99283a256320`
- **source:** onboarding
- **slug:** `il-tiglio-affittacamere-cavagnolo`
- **città:** Cavagnolo
- **indirizzo:** Via Montechiaro, 18, 10020 Cavagnolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tiglio-affittacamere-cavagnolo
- **sito:** http://www.facebook.com/iltiglioCavagnolo
- **Google Maps:** https://maps.google.com/?cid=3132419117180424032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tiglio-affittacamere-cavagnolo.it.html

### 27. Borgo Romantico Green Relais
- **id:** `25a100fa-5f48-45d8-9d5a-0e1bf3ec7066`
- **source:** onboarding
- **slug:** `borgo-romantico-green-relais-cavaion-veronese`
- **città:** Cavaion Veronese
- **indirizzo:** Via Preela Poggi, 21, 37010 Cavaion Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-romantico-green-relais-cavaion-veronese
- **sito:** https://www.borgoromantico.com/
- **Google Maps:** https://maps.google.com/?cid=7537651301361583821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-romantico-green-relais-cavaion-veronese.it.html

### 28. Eurocongressi Hotel
- **id:** `478d73a5-fd54-46bf-b9eb-dbb986a4befe`
- **source:** onboarding
- **slug:** `eurocongressi-hotel-cavaion-veronese`
- **città:** Cavaion Veronese
- **indirizzo:** Via Lionello Fiumi, 24, 37010 Cavaion Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eurocongressi-hotel-cavaion-veronese
- **sito:** http://www.larondinaiahotel.it/
- **Google Maps:** https://maps.google.com/?cid=14563134341091043417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eurocongressi-hotel-cavaion-veronese.it.html

### 29. Hotel al Sole - ENJOY HOLIDAY
- **id:** `a12a5d2f-f4ac-4e42-9366-6f305ceec30d`
- **source:** onboarding
- **slug:** `hotel-al-sole-enjoy-holiday-cavaion-veronese`
- **città:** Cavaion Veronese
- **indirizzo:** Via Montesaline, 37010 Cavaion Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-sole-enjoy-holiday-cavaion-veronese
- **sito:** http://www.hotelalsoleverona.com/
- **Google Maps:** https://maps.google.com/?cid=16792292528302004342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-sole-enjoy-holiday-cavaion-veronese.it.html

### 30. Hotel Andreis
- **id:** `83222cc7-c880-44f6-9c4a-d3a182ec1a51`
- **source:** onboarding
- **slug:** `hotel-andreis-cavaion-veronese`
- **città:** Cavaion Veronese
- **indirizzo:** Hotel Andreis, Via Berengario, 26, 37010 Cavaion Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-andreis-cavaion-veronese
- **sito:** http://www.hotelandreis.it/
- **Google Maps:** https://maps.google.com/?cid=10890322166988246125&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-andreis-cavaion-veronese.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

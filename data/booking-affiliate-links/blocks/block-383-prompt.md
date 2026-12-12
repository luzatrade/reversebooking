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

## Batch 383 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Maison Bertin
- **id:** `94bc9853-dbd5-4deb-9892-84bec42410e9`
- **source:** onboarding
- **slug:** `maison-bertin-etroubles`
- **città:** Etroubles
- **indirizzo:** Ruelle Marcoz, 1, 11014 Etroubles AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-bertin-etroubles
- **sito:** http://www.maisonbertin.it/
- **Google Maps:** https://maps.google.com/?cid=12070785720724538377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-bertin-etroubles.it.html

### 2. Agriturismo Casale Mulinaccino
- **id:** `a8e0b3ea-045b-48bf-ab3b-4e8b8ddef1cc`
- **source:** onboarding
- **slug:** `agriturismo-casale-mulinaccino-fabro`
- **città:** Fabro
- **indirizzo:** della Montagna, 38, 05015 Fabro TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casale-mulinaccino-fabro
- **sito:** http://mulinaccino.it/
- **Google Maps:** https://maps.google.com/?cid=8140770281380891473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casale-mulinaccino-fabro.it.html

### 3. Agriturismo Pian di Frattina
- **id:** `bf5d4c48-43aa-4a88-a8f3-d79d43ce39a7`
- **source:** onboarding
- **slug:** `agriturismo-pian-di-frattina-fabro`
- **città:** Fabro
- **indirizzo:** Contrada della Montagna, 43, 05015 Fabro TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pian-di-frattina-fabro
- **sito:** http://piandifrattina.com/
- **Google Maps:** https://maps.google.com/?cid=9147160331457096568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pian-di-frattina-fabro.it.html

### 4. Hotel Il Focolare
- **id:** `ce65e928-9931-40ed-bcc3-1e3a08e69371`
- **source:** onboarding
- **slug:** `hotel-il-focolare-fabro`
- **città:** Fabro
- **indirizzo:** Contrada della Stazione, 57, 05015 Fabro TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-focolare-fabro
- **sito:** http://www.hotelilfocolare.com/dove-siamo.html
- **Google Maps:** https://maps.google.com/?cid=3473264244075490329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-focolare-fabro.it.html

### 5. Il Casale di Lavinia
- **id:** `35bfe6b0-6245-497c-8350-90e69060d557`
- **source:** onboarding
- **slug:** `il-casale-di-lavinia-fabro`
- **città:** Fabro
- **indirizzo:** Contrada della Piaggia, 2A, 05015 Fabro TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-di-lavinia-fabro
- **sito:** https://vacationrentalinspectors.com/il-casale-di-lavinia-italy
- **Google Maps:** https://maps.google.com/?cid=10609809605035490432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-di-lavinia-fabro.it.html

### 6. Affittacamere San Cristoforo
- **id:** `a387043e-3feb-40eb-9e1c-1aca382a0698`
- **source:** onboarding
- **slug:** `affittacamere-san-cristoforo-faenza`
- **città:** Faenza
- **indirizzo:** Via S. Cristoforo di Mezzeno, 1, 48018 Faenza RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-san-cristoforo-faenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15862694628183244076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-san-cristoforo-faenza.it.html

### 7. Agriturismo e Cantina La Sabbiona
- **id:** `fa4ae1ce-39ea-4db7-8689-be807ba303a1`
- **source:** onboarding
- **slug:** `agriturismo-e-cantina-la-sabbiona-faenza`
- **città:** Faenza
- **indirizzo:** Via di Oriolo, 10, 48018 Faenza RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-e-cantina-la-sabbiona-faenza
- **sito:** http://www.lasabbiona.it/
- **Google Maps:** https://maps.google.com/?cid=6545905332400503534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-e-cantina-la-sabbiona-faenza.it.html

### 8. B&B HOTEL Faenza
- **id:** `65b8e3af-dc89-4098-b17e-b6938c286f1c`
- **source:** onboarding
- **slug:** `b-b-hotel-faenza-faenza`
- **città:** Faenza
- **indirizzo:** Via S. Silvestro, 171, 48018 Faenza RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-faenza-faenza
- **sito:** https://www.hotel-bb.com/it/hotel/faenza?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=17262082585038530367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-faenza-faenza.it.html

### 9. Locanda Merlaschio B&B con ristorante
- **id:** `abe5852c-5e8b-4364-9d83-ba07417efb74`
- **source:** onboarding
- **slug:** `locanda-merlaschio-b-b-con-ristorante-faenza`
- **città:** Faenza
- **indirizzo:** Via Merlaschio, 13, 48018 Faenza RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-merlaschio-b-b-con-ristorante-faenza
- **sito:** https://www.locandamerlaschio.it/
- **Google Maps:** https://maps.google.com/?cid=6316568811829012152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-merlaschio-b-b-con-ristorante-faenza.it.html

### 10. Trerè Agriturismo e Vini a Faenza
- **id:** `c5b58721-ee48-47d2-ae90-33e2fecde0b8`
- **source:** onboarding
- **slug:** `trere-agriturismo-e-vini-a-faenza-faenza`
- **città:** Faenza
- **indirizzo:** Via Casale, 19, 48018 Faenza RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trere-agriturismo-e-vini-a-faenza-faenza
- **sito:** https://trere.com/
- **Google Maps:** https://maps.google.com/?cid=7044634278078217610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trere-agriturismo-e-vini-a-faenza-faenza.it.html

### 11. Agriturismo da Maria
- **id:** `4fe24426-8c2c-4d27-b195-46017e6aafc8`
- **source:** onboarding
- **slug:** `agriturismo-da-maria-fagagna`
- **città:** Fagagna
- **indirizzo:** Casali Lini, 39, 33034 Fagagna UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-da-maria-fagagna
- **sito:** https://damaria.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=5401329095852755436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-da-maria-fagagna.it.html

### 12. Albergo Baschera
- **id:** `fc1ac4ef-de27-4a60-a720-491e0011a35d`
- **source:** onboarding
- **slug:** `albergo-baschera-fagagna`
- **città:** Fagagna
- **indirizzo:** Via Umberto I, 6/2, 33034 Fagagna UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-baschera-fagagna
- **sito:** https://www.albergobaschera.it/
- **Google Maps:** https://maps.google.com/?cid=2979490980897791898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-baschera-fagagna.it.html

### 13. San Cataldo Hotel
- **id:** `5f9b6283-7f95-4dcc-9c1c-30b314806e90`
- **source:** onboarding
- **slug:** `san-cataldo-hotel-faggiano`
- **città:** Faggiano
- **indirizzo:** Zona Industriale Faggiano (TA) - Complanare SP 109 - n° 4, 74020 Faggiano TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-cataldo-hotel-faggiano
- **sito:** http://www.sancataldohotel.it/
- **Google Maps:** https://maps.google.com/?cid=6030657174051793593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-cataldo-hotel-faggiano.it.html

### 14. Hotel Campo dei Fiori
- **id:** `64fc7e7b-12f6-4afc-8c04-a12b9f4da18b`
- **source:** onboarding
- **slug:** `hotel-campo-dei-fiori-fagnano-olona`
- **città:** Fagnano Olona
- **indirizzo:** Via Dante Alighieri, 215, 21054 Fagnano Olona VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-campo-dei-fiori-fagnano-olona
- **sito:** https://residencearrighetti.it/
- **Google Maps:** https://maps.google.com/?cid=13940335647445163468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-campo-dei-fiori-fagnano-olona.it.html

### 15. Il Casolare del Medio Olona
- **id:** `ff0539ee-4471-490a-91e9-98461f3f0959`
- **source:** onboarding
- **slug:** `il-casolare-del-medio-olona-fagnano-olona`
- **città:** Fagnano Olona
- **indirizzo:** Via Balzarine, 87, 21054 Fagnano Olona VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casolare-del-medio-olona-fagnano-olona
- **sito:** http://www.ilcasolaredelmedioolona.eu/
- **Google Maps:** https://maps.google.com/?cid=5333832910134515618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casolare-del-medio-olona-fagnano-olona.it.html

### 16. La Corte B&B
- **id:** `ae663b68-eb3c-4179-b296-bd5f15ff0151`
- **source:** onboarding
- **slug:** `la-corte-b-b-fagnano-olona`
- **città:** Fagnano Olona
- **indirizzo:** Via Felice Cavallotti, 6, 21054 Fagnano Olona VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-b-b-fagnano-olona
- **sito:** http://www.lacorteb-b.com/
- **Google Maps:** https://maps.google.com/?cid=14553424081289857167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-b-b-fagnano-olona.it.html

### 17. Albergo Miravalle Fai della Paganella
- **id:** `a739f79e-f571-40f2-ab66-626357da7255`
- **source:** onboarding
- **slug:** `albergo-miravalle-fai-della-paganella-fai-della-paganella`
- **città:** Fai della Paganella
- **indirizzo:** Via Cembran 9-11, 38010 Fai della Paganella TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-miravalle-fai-della-paganella-fai-della-paganella
- **sito:** http://www.miravallefai.it/
- **Google Maps:** https://maps.google.com/?cid=10144134878987998675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-miravalle-fai-della-paganella-fai-della-paganella.it.html

### 18. B&B Fai le Coccole
- **id:** `30eb7146-b677-4275-9739-ba3983dde7b3`
- **source:** onboarding
- **slug:** `b-b-fai-le-coccole-fai-della-paganella`
- **città:** Fai della Paganella
- **indirizzo:** Via Al Belvedere, 49, 38010 Fai della Paganella TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fai-le-coccole-fai-della-paganella
- **sito:** https://www.failecoccole.it/
- **Google Maps:** https://maps.google.com/?cid=16492580990052552745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fai-le-coccole-fai-della-paganella.it.html

### 19. Hotel Stella Alpina
- **id:** `e31c6f2f-8414-4d60-b627-2710f2802ff8`
- **source:** onboarding
- **slug:** `hotel-stella-alpina-fai-della-paganella`
- **città:** Fai della Paganella
- **indirizzo:** Via Guglielmo Marconi, 16, 38010 Fai della Paganella TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stella-alpina-fai-della-paganella
- **sito:** http://www.hotelstellalpina.it/
- **Google Maps:** https://maps.google.com/?cid=1124598190641048296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stella-alpina-fai-della-paganella.it.html

### 20. Affittacamere Don Orazio Antico Casale
- **id:** `8a39c907-5ea1-4b3c-810c-d1ce78cd8535`
- **source:** onboarding
- **slug:** `affittacamere-don-orazio-antico-casale-faicchio`
- **città:** Faicchio
- **indirizzo:** via Iacovelli, 82030 Faicchio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-don-orazio-antico-casale-faicchio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12231507814594215184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-don-orazio-antico-casale-faicchio.it.html

### 21. Affittacamere Il Colle
- **id:** `56fdd047-0829-4a91-bc20-9a1ef8ab662c`
- **source:** onboarding
- **slug:** `affittacamere-il-colle-alife`
- **città:** Faicchio
- **indirizzo:** Via Colle, 3, 82030 Faicchio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-il-colle-alife
- **sito:** https://affittacamere-il-colle.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=10657292894793355141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-il-colle-alife.it.html

### 22. La Cascina nel Bosco
- **id:** `854661d7-6223-4de1-91a1-82890a187fe3`
- **source:** onboarding
- **slug:** `la-cascina-nel-bosco-alife`
- **città:** Faicchio
- **indirizzo:** Cese dei Ceci, 2, 82030 Faicchio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cascina-nel-bosco-alife
- **sito:** https://www.lacascinanelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=17342171558905475834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cascina-nel-bosco-alife.it.html

### 23. La Corte degli Ulivi - Agriturismo & Country House
- **id:** `4f26b5a6-0fe7-4135-8fde-600444c969aa`
- **source:** onboarding
- **slug:** `la-corte-degli-ulivi-agriturismo-country-house-faicchio`
- **città:** Faicchio
- **indirizzo:** SP122, 82030 Faicchio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-degli-ulivi-agriturismo-country-house-faicchio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11209176129074543218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-degli-ulivi-agriturismo-country-house-faicchio.it.html

### 24. Albergo Dolomiti
- **id:** `bd2436ef-3865-4a25-b60f-c6375cdad1cd`
- **source:** onboarding
- **slug:** `albergo-dolomiti-falcade`
- **città:** Falcade
- **indirizzo:** Localita' Caverson, 1, 32020 Falcade BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dolomiti-falcade
- **sito:** http://www.caverson.it/
- **Google Maps:** https://maps.google.com/?cid=53324351195972690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dolomiti-falcade.it.html

### 25. Hotel San Giusto
- **id:** `7895f5d5-0e11-47c7-902a-9b1f2455f329`
- **source:** onboarding
- **slug:** `hotel-san-giusto-falcade`
- **città:** Falcade
- **indirizzo:** Via Fiòita, 2, 32020 Falcade BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giusto-falcade
- **sito:** https://www.hotelfalcadesangiusto.com/?utm_source=google-my-business
- **Google Maps:** https://maps.google.com/?cid=2848549553043392659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giusto-falcade.it.html

### 26. Hotel Scoiattolo
- **id:** `77c5401d-a0ce-4d97-9011-4538b43a7faf`
- **source:** onboarding
- **slug:** `hotel-scoiattolo-falcade`
- **città:** Falcade
- **indirizzo:** Via Pineta, 23, 32020 Falcade BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-scoiattolo-falcade
- **sito:** http://www.hotelscoiattolo.net/
- **Google Maps:** https://maps.google.com/?cid=1992556543042655347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-scoiattolo-falcade.it.html

### 27. Residence Panorama
- **id:** `f5411609-92dc-4449-8eee-f38d33cb99ef`
- **source:** onboarding
- **slug:** `residence-panorama-falcade`
- **città:** Falcade
- **indirizzo:** Localita' Caverson, 2, 32020 Falcade BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-panorama-falcade
- **sito:** http://www.panoramafalcade.it/
- **Google Maps:** https://maps.google.com/?cid=12390976208112952452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-panorama-falcade.it.html

### 28. TEA San Pellegrino
- **id:** `3514c0bf-32d1-475d-92f1-445b0a7cda10`
- **source:** onboarding
- **slug:** `tea-san-pellegrino-falcade`
- **città:** Falcade
- **indirizzo:** Località la Mora, 9, 32020 Falcade BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tea-san-pellegrino-falcade
- **sito:** http://www.teasanpellegrino.com/
- **Google Maps:** https://maps.google.com/?cid=14946199553845199869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tea-san-pellegrino-falcade.it.html

### 29. B&B Mary
- **id:** `6d49719f-709c-4133-ad00-936141e7815d`
- **source:** onboarding
- **slug:** `b-b-mary-falciano-del-massico`
- **città:** Falciano del Massico
- **indirizzo:** Via Crocelle, 52, 81030 Falciano del Massico CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mary-falciano-del-massico
- **sito:** http://bnb-marycaserta.com.es/
- **Google Maps:** https://maps.google.com/?cid=15843527667349199039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mary-falciano-del-massico.it.html

### 30. Albergo Tenda Verde
- **id:** `672213fd-3d44-4820-9617-400bf6f877a0`
- **source:** onboarding
- **slug:** `albergo-tenda-verde-falconara-marittima`
- **città:** Falconara Marittima
- **indirizzo:** Via C. Lorenzo Cesanelli, 4, 60015 Falconara Marittima AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-tenda-verde-falconara-marittima
- **sito:** http://www.hoteltendaverde.it/
- **Google Maps:** https://maps.google.com/?cid=16682969499429027630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-tenda-verde-falconara-marittima.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

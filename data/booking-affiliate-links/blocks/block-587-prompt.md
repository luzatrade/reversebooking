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

## Batch 587 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Bristol
- **id:** `1a7e5304-3f2b-43cb-8ea1-81f2c5019de2`
- **source:** onboarding
- **slug:** `hotel-bristol-bovisio-masciago`
- **città:** Sesto San Giovanni
- **indirizzo:** Via Fratelli Bandiera, 100, 20099 Sesto San Giovanni MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bristol-bovisio-masciago
- **sito:** http://www.hotelbristolsestomilano.com/
- **Google Maps:** https://maps.google.com/?cid=2110645625234440347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bristol-bovisio-masciago.it.html

### 2. Hotel Pone
- **id:** `92309546-16b0-4741-bc95-fe874b800539`
- **source:** onboarding
- **slug:** `hotel-pone-sesto-san-giovanni`
- **città:** Sesto San Giovanni
- **indirizzo:** Via Mincio, 2, 20099 Sesto San Giovanni MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pone-sesto-san-giovanni
- **sito:** https://www.hotelsitaloweb.com/hotel-pone/
- **Google Maps:** https://maps.google.com/?cid=4494562679609774818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pone-sesto-san-giovanni.it.html

### 3. La Casa Nel Parco Affittacamere
- **id:** `975e9220-38ca-40fa-adc9-bb60bb1d1f05`
- **source:** onboarding
- **slug:** `la-casa-nel-parco-affittacamere-sesto-san-giovanni`
- **città:** Sesto San Giovanni
- **indirizzo:** Via Gian Carlo Clerici, 342, 20099 Sesto San Giovanni MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-nel-parco-affittacamere-sesto-san-giovanni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13517223584654456054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-nel-parco-affittacamere-sesto-san-giovanni.it.html

### 4. Albergo Capriolo
- **id:** `aeb60eb5-1b4c-462d-9507-f736f2eeac33`
- **source:** onboarding
- **slug:** `albergo-capriolo-capriolo`
- **città:** Sestola
- **indirizzo:** Via Statale Ovest, 28, 41029 Sestola MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-capriolo-capriolo
- **sito:** https://www.hotel-capriolo.it/
- **Google Maps:** https://maps.google.com/?cid=1106991372797937761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-capriolo-capriolo.it.html

### 5. Guesthouse Loru
- **id:** `aa7e030d-f4bd-42ec-b202-9b9b302c140a`
- **source:** onboarding
- **slug:** `guesthouse-loru-barrali`
- **città:** Sestu
- **indirizzo:** Via Monserrato, 76, 09028 Sestu CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guesthouse-loru-barrali
- **sito:** https://guesthouse-loru.dreaminginrome.com/
- **Google Maps:** https://maps.google.com/?cid=4384714595877954264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guesthouse-loru-barrali.it.html

### 6. Hotel Charlie
- **id:** `78576202-6979-4292-ab33-7930c6f961e7`
- **source:** onboarding
- **slug:** `hotel-charlie-abbadia-cerreto`
- **città:** Settala
- **indirizzo:** Via Don Minzoni, 5, 20049 Caleppio di Settala (MI)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-charlie-abbadia-cerreto
- **sito:** https://www.charliehotel.it/
- **Google Maps:** https://maps.google.com/?cid=8928299924363264805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-charlie-abbadia-cerreto.it.html

### 7. Relais Valle dell'Aquila
- **id:** `f321112e-b2e5-43be-82b5-c24f2f1a67a4`
- **source:** onboarding
- **slug:** `relais-valle-dell-aquila-settefrati`
- **città:** Settefrati
- **indirizzo:** Loc. Massarella, 2, 03040 Settefrati FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-valle-dell-aquila-settefrati
- **sito:** http://www.valledellaquila.it/
- **Google Maps:** https://maps.google.com/?cid=5233571332752125933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-valle-dell-aquila-settefrati.it.html

### 8. B&B Locanda dei Tigli
- **id:** `2e448f85-d461-4d6d-a44f-b292d625d9b5`
- **source:** onboarding
- **slug:** `b-b-locanda-dei-tigli-settime`
- **città:** Settime
- **indirizzo:** Via S. Rocco, 2, 14020 Settime AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-locanda-dei-tigli-settime
- **sito:** https://www.bblocandadeitigli.com/
- **Google Maps:** https://maps.google.com/?cid=9408937753754462933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-locanda-dei-tigli-settime.it.html

### 9. Settimotel
- **id:** `9e936b19-4af1-4703-a644-cb4ca1d8ff30`
- **source:** onboarding
- **slug:** `settimotel-settimo-milanese`
- **città:** Settimo Milanese
- **indirizzo:** Strada Provinciale ex Strada Statale 11 Km 130/776, 20019 Settimo Milanese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/settimotel-settimo-milanese
- **sito:** http://www.settimotel.it/
- **Google Maps:** https://maps.google.com/?cid=12033427139685272851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/settimotel-settimo-milanese.it.html

### 10. B&B HOTEL Settimo Torinese
- **id:** `c5e67a81-5e93-4a71-83bd-55df11bfc670`
- **source:** onboarding
- **slug:** `b-b-hotel-settimo-torinese-settimo-torinese`
- **città:** Settimo Torinese
- **indirizzo:** Via Leinì, 101, 10036 Settimo Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-settimo-torinese-settimo-torinese
- **sito:** https://www.hotel-bb.com/it/hotel/settimo-torinese?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=1834828774525861322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-settimo-torinese-settimo-torinese.it.html

### 11. Green Hotel
- **id:** `bd41d16e-deee-4c56-8cc1-30d0c082ee7a`
- **source:** onboarding
- **slug:** `green-hotel-settimo-torinese`
- **città:** Settimo Torinese
- **indirizzo:** Via Milano, 177, 10036 Settimo Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-hotel-settimo-torinese
- **sito:** http://www.green-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=17176967464139504780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-hotel-settimo-torinese.it.html

### 12. Hotel La Meridiana
- **id:** `09d93956-0ad4-4db6-896e-fd680b47042a`
- **source:** onboarding
- **slug:** `hotel-la-meridiana-settimo-torinese`
- **città:** Settimo Torinese
- **indirizzo:** Piazza Vittorio Veneto, 2B, 10036 Settimo Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-meridiana-settimo-torinese
- **sito:** http://www.hotel-lameridiana.it/
- **Google Maps:** https://maps.google.com/?cid=16050266844612574132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-meridiana-settimo-torinese.it.html

### 13. Il Falco e la Volpe
- **id:** `9cf09e38-5c23-4108-acc5-1da79fb38238`
- **source:** onboarding
- **slug:** `il-falco-e-la-volpe-settimo-vittone`
- **città:** Settimo Vittone
- **indirizzo:** Località Campiglie, 10010 Settimo Vittone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-falco-e-la-volpe-settimo-vittone
- **sito:** http://www.ilfalcoelavolpe.com/
- **Google Maps:** https://maps.google.com/?cid=18431519575348840784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-falco-e-la-volpe-settimo-vittone.it.html

### 14. L'Ospitalità del Castello
- **id:** `6f33858b-d55b-4526-838c-75cd8cec3fba`
- **source:** onboarding
- **slug:** `l-ospitalita-del-castello-settimo-vittone`
- **città:** Settimo Vittone
- **indirizzo:** P. Conte Rinaldo, 7, 10010 Settimo Vittone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-ospitalita-del-castello-settimo-vittone
- **sito:** http://www.lospitalitadelcastello.com/
- **Google Maps:** https://maps.google.com/?cid=7181093490229670378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-ospitalita-del-castello-settimo-vittone.it.html

### 15. Relais del Brigante
- **id:** `cf42c4d6-0be9-4b0a-b181-17482c3fab8c`
- **source:** onboarding
- **slug:** `relais-del-brigante-settimo-vittone`
- **città:** Settimo Vittone
- **indirizzo:** V. Umberto I, 6, 10010 Settimo Vittone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-del-brigante-settimo-vittone
- **sito:** http://www.relaisdelbrigante.com/
- **Google Maps:** https://maps.google.com/?cid=4420976704112287679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-del-brigante-settimo-vittone.it.html

### 16. Villa Sardino
- **id:** `f0430554-f566-487f-88f0-313ccb422a22`
- **source:** onboarding
- **slug:** `villa-sardino-bard`
- **città:** Settimo Vittone
- **indirizzo:** Via Castello, 1, 10010 Settimo Vittone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sardino-bard
- **sito:** https://www.villasardino.it/
- **Google Maps:** https://maps.google.com/?cid=1547223504095250191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sardino-bard.it.html

### 17. B&B Melina Catanzaro Settingiano
- **id:** `09aa31a1-7355-4bf1-9dc1-52adfeb70af3`
- **source:** onboarding
- **slug:** `b-b-melina-catanzaro-settingiano-settingiano`
- **città:** Settingiano
- **indirizzo:** Corso Telesio, 6/8, 88040 Settingiano CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-melina-catanzaro-settingiano-settingiano
- **sito:** http://www.bbmelina.it/
- **Google Maps:** https://maps.google.com/?cid=3453879693213602722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-melina-catanzaro-settingiano-settingiano.it.html

### 18. Kalos Relais
- **id:** `b02df61e-a0db-4560-96d6-6c331a34b2f1`
- **source:** onboarding
- **slug:** `kalos-relais-settingiano`
- **città:** Settingiano
- **indirizzo:** Via Vincenzo Padula, 25B, 88040 Settingiano CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kalos-relais-settingiano
- **sito:** http://www.kalosrelais.it/
- **Google Maps:** https://maps.google.com/?cid=17623825163398869991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kalos-relais-settingiano.it.html

### 19. Villa Maria Bed & Breakfast
- **id:** `7e1c63fe-3636-4ea4-85b4-0139f87f9261`
- **source:** onboarding
- **slug:** `villa-maria-bed-breakfast-settingiano`
- **città:** Settingiano
- **indirizzo:** Via Tommaso Campanella, 10, 88040 Settingiano CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maria-bed-breakfast-settingiano
- **sito:** https://villamariabb.com/
- **Google Maps:** https://maps.google.com/?cid=15395266051992793546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maria-bed-breakfast-settingiano.it.html

### 20. Amistade B&B
- **id:** `8f37946c-4f0e-48bc-aa5b-382f8427eb00`
- **source:** onboarding
- **slug:** `amistade-b-b-aritzo`
- **città:** Seulo
- **indirizzo:** Via Ospitone, 7, 09065 Seulo NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amistade-b-b-aritzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4939129150565673688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amistade-b-b-aritzo.it.html

### 21. B&B lugori di Murgia Stefania
- **id:** `bc28845d-ce87-49ab-bbc8-38bc0f74444d`
- **source:** onboarding
- **slug:** `b-b-lugori-di-murgia-stefania-aritzo`
- **città:** Seulo
- **indirizzo:** località Taccu, 09065 Seulo NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lugori-di-murgia-stefania-aritzo
- **sito:** https://bb-lugori-di-murgia-stefania.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=9949760354543802015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lugori-di-murgia-stefania-aritzo.it.html

### 22. Hotel Miramonti Seulo
- **id:** `16b7d471-4704-4c21-9821-04d5d40b1bdb`
- **source:** onboarding
- **slug:** `hotel-miramonti-seulo-aritzo`
- **città:** Seulo
- **indirizzo:** Localita Genna e sa luna, 09065 Seulo NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-seulo-aritzo
- **sito:** http://www.hotelmiramontiseulo.it/
- **Google Maps:** https://maps.google.com/?cid=16874491903339502149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-seulo-aritzo.it.html

### 23. S'Erbei Niedda Guesthouse
- **id:** `a82fe67d-94ab-4a9f-8517-beb0780bd07c`
- **source:** onboarding
- **slug:** `s-erbei-niedda-guesthouse-aritzo`
- **città:** Seulo
- **indirizzo:** Via Amsicora, 4, 09065 Seulo NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/s-erbei-niedda-guesthouse-aritzo
- **sito:** https://www.serbeiniedda.com/it/
- **Google Maps:** https://maps.google.com/?cid=14748835520566361214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/s-erbei-niedda-guesthouse-aritzo.it.html

### 24. B&B Elio's Place
- **id:** `1f0e73ac-2cfc-42ed-8c3c-f36543cd17cc`
- **source:** onboarding
- **slug:** `b-b-elio-s-place-cassago-brianza`
- **città:** Seveso
- **indirizzo:** Via Giosuè Carducci, 47, 20822 Seveso MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-elio-s-place-cassago-brianza
- **sito:** https://www.facebook.com/Eliosplace/
- **Google Maps:** https://maps.google.com/?cid=15101028642229447221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-elio-s-place-cassago-brianza.it.html

### 25. Hotel Lombardia
- **id:** `a5bfb58e-fe7a-4a4c-9727-74847c0ed1d1`
- **source:** onboarding
- **slug:** `hotel-lombardia-seveso`
- **città:** Seveso
- **indirizzo:** Corso Giuseppe Garibaldi, 5, 20030 Seveso MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lombardia-seveso
- **sito:** http://www.hotel-lombardia.it/
- **Google Maps:** https://maps.google.com/?cid=4245971769875124889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lombardia-seveso.it.html

### 26. Agriturismo Serras D'ala
- **id:** `537d852c-251a-42e3-bebc-b14f4b515306`
- **source:** onboarding
- **slug:** `agriturismo-serras-d-ala-ala-di-stura`
- **città:** Siamaggiore
- **indirizzo:** Localita Tanca Liandro, 09070 Siamaggiore OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-serras-d-ala-ala-di-stura
- **sito:** http://www.serrasdala.com/
- **Google Maps:** https://maps.google.com/?cid=11329668345538235120&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-serras-d-ala-ala-di-stura.it.html

### 27. Agriturismo Su Livariu di Teresa Casu
- **id:** `1923c031-df76-4f3f-bfb5-79459142b27e`
- **source:** onboarding
- **slug:** `agriturismo-su-livariu-di-teresa-casu-siamaggiore`
- **città:** Siamaggiore
- **indirizzo:** Via S. Pietro, 09070 Siamaggiore OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-su-livariu-di-teresa-casu-siamaggiore
- **sito:** http://www.sulivariu.it/
- **Google Maps:** https://maps.google.com/?cid=4203372267896473013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-su-livariu-di-teresa-casu-siamaggiore.it.html

### 28. Chalet n5 Guest House a Catanzaro con camere Deluxe e Comfort minibar incluso e pulizia giornaliera spiaggia inclusa estate
- **id:** `c4f00d3d-86b6-4ddd-9d97-3d59c79a2a8f`
- **source:** onboarding
- **slug:** `chalet-n5-guest-house-a-catanzaro-con-camere-del-caraffa-di-catanzaro`
- **città:** Siano
- **indirizzo:** Via Ferdinandea, 5, 88100 Siano CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-n5-guest-house-a-catanzaro-con-camere-del-caraffa-di-catanzaro
- **sito:** https://www.instagram.com/guesthousechaletn5
- **Google Maps:** https://maps.google.com/?cid=16877024419156960011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-n5-guest-house-a-catanzaro-con-camere-del-caraffa-di-catanzaro.it.html

### 29. ADLER Spa Resort SICILIA
- **id:** `d523e31e-6ba3-431a-b5a4-bd9054eac166`
- **source:** onboarding
- **slug:** `adler-spa-resort-sicilia-siculiana`
- **città:** Siculiana
- **indirizzo:** Contrada Salsa, 92010 Siculiana AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/adler-spa-resort-sicilia-siculiana
- **sito:** http://www.adler-sicilia.com/
- **Google Maps:** https://maps.google.com/?cid=10806474127623030613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/adler-spa-resort-sicilia-siculiana.it.html

### 30. B&B a Siculiana - Santa Lucia al Mare
- **id:** `9545e49e-a476-43bc-8116-f2b287287430`
- **source:** onboarding
- **slug:** `b-b-a-siculiana-santa-lucia-al-mare-siculiana`
- **città:** Siculiana
- **indirizzo:** Via Fontanelle, 2, 92010 Siculiana AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-siculiana-santa-lucia-al-mare-siculiana
- **sito:** https://www.santalucialmare.it/
- **Google Maps:** https://maps.google.com/?cid=4906677647672730703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-siculiana-santa-lucia-al-mare-siculiana.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

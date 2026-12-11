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

## Batch 625 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. HOTEL CLOCCHIATTI NEXT
- **id:** `a55db9b0-2c67-4185-b151-c108cd49a9b6`
- **source:** onboarding
- **slug:** `hotel-clocchiatti-next-udine`
- **città:** Udine
- **indirizzo:** Via Cividale, 29, 33100 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-clocchiatti-next-udine
- **sito:** http://hotelclocchiattinext.it/
- **Google Maps:** https://maps.google.com/?cid=11766414526279602602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-clocchiatti-next-udine.it.html

### 2. Hotel Concorde
- **id:** `f33b8ea7-fc9a-4e33-98b0-7fb0095a932a`
- **source:** onboarding
- **slug:** `hotel-concorde-udine`
- **città:** Udine
- **indirizzo:** Via Pozzuolo, 226, 33100 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-concorde-udine
- **sito:** http://www.hotelconcorde.ud.it/
- **Google Maps:** https://maps.google.com/?cid=1759485301047640311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-concorde-udine.it.html

### 3. Hotel Friuli
- **id:** `4ae080ce-2de4-4040-b9b4-715593cf87d2`
- **source:** onboarding
- **slug:** `hotel-friuli-udine`
- **città:** Udine
- **indirizzo:** Viale del Ledra, 24, 33100 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-friuli-udine
- **sito:** http://www.hotelfriuli.udine.it/?page_id=prodotti&idcontenuto=423&LID=0
- **Google Maps:** https://maps.google.com/?cid=17009036915723338688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-friuli-udine.it.html

### 4. Hotel Principe
- **id:** `48ca3a6d-733a-4893-8cf3-5fe39ca09537`
- **source:** onboarding
- **slug:** `hotel-principe-udine`
- **città:** Udine
- **indirizzo:** V.le Europa Unita, 51, 33100 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-principe-udine
- **sito:** http://www.principe-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=14692273736653842277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-principe-udine.it.html

### 5. Palazzo Richard Leone
- **id:** `d13d5f5b-84f4-4ebd-a84c-4cc668e0183f`
- **source:** onboarding
- **slug:** `palazzo-richard-leone-udine`
- **città:** Udine
- **indirizzo:** Via Pozzuolo, 58, 33100 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-richard-leone-udine
- **sito:** https://www.hotelspretorian.com/palazzo-richard-leone/
- **Google Maps:** https://maps.google.com/?cid=16681342910884939542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-richard-leone-udine.it.html

### 6. Sleep In Udine
- **id:** `cab48936-b44f-4ae6-b7de-b4de63f7e55e`
- **source:** onboarding
- **slug:** `sleep-in-udine-udine`
- **città:** Udine
- **indirizzo:** secondo piano, V.le Europa Unita, 101/int.3, 33100 Udine UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sleep-in-udine-udine
- **sito:** http://www.stopsleepudine.com/sleep-in-udine-fronte-stazione/
- **Google Maps:** https://maps.google.com/?cid=15089406981716161603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sleep-in-udine-udine.it.html

### 7. B&B Fior di Campo
- **id:** `74f26404-31de-465d-9299-481a93268374`
- **source:** onboarding
- **slug:** `b-b-fior-di-campo-uggiate-con-ronago`
- **città:** Uggiate con Ronago
- **indirizzo:** Via Cartiera, 2, 22029 Uggiate con Ronago CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fior-di-campo-uggiate-con-ronago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12505243363972517560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fior-di-campo-uggiate-con-ronago.it.html

### 8. Tenuta de l'Annunziata - Natural Relais
- **id:** `87868fde-b08d-47ef-a824-59877036e0b0`
- **source:** onboarding
- **slug:** `tenuta-de-l-annunziata-natural-relais-uggiate-con-ronago`
- **città:** Uggiate con Ronago
- **indirizzo:** Via Dante Alighieri, 13, 22029 Uggiate con Ronago CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-de-l-annunziata-natural-relais-uggiate-con-ronago
- **sito:** http://www.tenutadelannunziata.it/
- **Google Maps:** https://maps.google.com/?cid=9604170571865628897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-de-l-annunziata-natural-relais-uggiate-con-ronago.it.html

### 9. Hotel Su Marmuri
- **id:** `197779eb-dd06-4f59-869a-f0350b8a5a8e`
- **source:** onboarding
- **slug:** `hotel-su-marmuri-armungia`
- **città:** Ulassai
- **indirizzo:** Corso Vittorio Emanuele II, 20, 08040 Ulassai OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-su-marmuri-armungia
- **sito:** http://www.hotelsumarmuri.com/
- **Google Maps:** https://maps.google.com/?cid=16384814629247429469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-su-marmuri-armungia.it.html

### 10. Agriturismo Su Sattisceddu
- **id:** `2206ea1c-45fb-415c-8794-318df914f6de`
- **source:** onboarding
- **slug:** `agriturismo-su-sattisceddu-uras`
- **città:** Uras
- **indirizzo:** SP47, 09099 Uras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-su-sattisceddu-uras
- **sito:** https://www.hotelscheck-in.com/agriturismosusattiscedduitaly/it/
- **Google Maps:** https://maps.google.com/?cid=17581294288137950475&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-su-sattisceddu-uras.it.html

### 11. Albergo Ristorante La Campagnola
- **id:** `0c01d899-d949-4ae3-9836-ef33806338a7`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-campagnola-bevilacqua`
- **città:** Urbana
- **indirizzo:** Via S. Salvaro, 318, 35040 Urbana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-campagnola-bevilacqua
- **sito:** https://www.ristorantealbergolacampagnolapadova.it/
- **Google Maps:** https://maps.google.com/?cid=15938127061544362505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-campagnola-bevilacqua.it.html

### 12. B&B Ca' Gialla
- **id:** `2700e606-a324-4322-8c53-9cfec41d8e5a`
- **source:** onboarding
- **slug:** `b-b-ca-gialla-urbana`
- **città:** Urbana
- **indirizzo:** Via Roma, 677, 35040 Urbana PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-gialla-urbana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9673471275534299364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-gialla-urbana.it.html

### 13. Agriturismo Le Capannacce
- **id:** `95a9bd21-a628-4d29-b00a-758f9e072cbe`
- **source:** onboarding
- **slug:** `agriturismo-le-capannacce-urbania`
- **città:** Urbania
- **indirizzo:** Località Sant'Andrea in Serra D'Ocre, 23, 61049 Urbania PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-capannacce-urbania
- **sito:** http://www.agriturismolecapannacce.it/
- **Google Maps:** https://maps.google.com/?cid=3271488932674562256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-capannacce-urbania.it.html

### 14. B&B Fox's Hill
- **id:** `a2427d71-0d6b-48a8-87f0-9d2138dcf13d`
- **source:** onboarding
- **slug:** `b-b-fox-s-hill-urbania`
- **città:** Urbania
- **indirizzo:** loc.sant'andrea in serra d'ocre, 24, 61049 Urbania PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fox-s-hill-urbania
- **sito:** http://www.foxhill.it/
- **Google Maps:** https://maps.google.com/?cid=4866492476410844243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fox-s-hill-urbania.it.html

### 15. B&B Mulino della Ricavata
- **id:** `b9a565ce-d094-4c94-a8c3-2d98b74ed4c5`
- **source:** onboarding
- **slug:** `b-b-mulino-della-ricavata-urbania`
- **città:** Urbania
- **indirizzo:** Località Porta Celle, 5, 61049 Urbania PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mulino-della-ricavata-urbania
- **sito:** http://www.mulinodellaricavata.com/
- **Google Maps:** https://maps.google.com/?cid=18184743754982152614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mulino-della-ricavata-urbania.it.html

### 16. Hotel Bramante & Spa
- **id:** `6309b7db-9871-4516-88d8-028f150da0c6`
- **source:** onboarding
- **slug:** `hotel-bramante-spa-urbania`
- **città:** Urbania
- **indirizzo:** Via Roma, 92, 61049 Urbania PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bramante-spa-urbania
- **sito:** http://www.hotelbramantespa.it/
- **Google Maps:** https://maps.google.com/?cid=10181071113667748710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bramante-spa-urbania.it.html

### 17. Albergo Italia - Urbino (pu)
- **id:** `fdd6839d-e396-4fd9-b29c-2841db492a5c`
- **source:** onboarding
- **slug:** `albergo-italia-urbino-pu-urbino`
- **città:** Urbino
- **indirizzo:** Corso Giuseppe Garibaldi, 32, 61029 Urbino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-italia-urbino-pu-urbino
- **sito:** https://www.albergo-italia-urbino.it/
- **Google Maps:** https://maps.google.com/?cid=9887553605457402742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-italia-urbino-pu-urbino.it.html

### 18. Albergo S. Domenico
- **id:** `73a4ae80-9c06-439e-8729-e283449551a1`
- **source:** onboarding
- **slug:** `albergo-s-domenico-urbino`
- **città:** Urbino
- **indirizzo:** Piazza Rinascimento, 3, 61029 Urbino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-s-domenico-urbino
- **sito:** http://www.viphotels.it/
- **Google Maps:** https://maps.google.com/?cid=5312233125087488186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-s-domenico-urbino.it.html

### 19. Domus Urbino
- **id:** `5a72b300-f599-4d82-90b7-4c38532c6df1`
- **source:** onboarding
- **slug:** `domus-urbino-urbino`
- **città:** Urbino
- **indirizzo:** Piazza Rinascimento, 2, 61029 Urbino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-urbino-urbino
- **sito:** https://domus-urbino.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=1906931997648948542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-urbino-urbino.it.html

### 20. Green B&B Urbino
- **id:** `7702e293-fd3c-4365-b0c7-4b546652dcf1`
- **source:** onboarding
- **slug:** `green-b-b-urbino-urbino`
- **città:** Urbino
- **indirizzo:** Via Bocca Trabaria Ovest, 63, 61029 Urbino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-b-b-urbino-urbino
- **sito:** https://chavierrestravelexperience.eu/green-b-amp-b-urbino-italy
- **Google Maps:** https://maps.google.com/?cid=7390863088082230205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-b-b-urbino-urbino.it.html

### 21. Hotel Bonconte
- **id:** `db36a275-04ff-46e5-828c-ed3a332a4ea2`
- **source:** onboarding
- **slug:** `hotel-bonconte-urbino`
- **città:** Urbino
- **indirizzo:** Via delle Mura, 28, 61029 Urbino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bonconte-urbino
- **sito:** http://www.viphotels.it/ita/hotel-pesaro_bonconte.asp
- **Google Maps:** https://maps.google.com/?cid=7509861281602519738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bonconte-urbino.it.html

### 22. Hotel Raffaello - Temporaneamente chiuso
- **id:** `1128f297-c7ec-4e47-b2bb-4052eed2a654`
- **source:** onboarding
- **slug:** `hotel-raffaello-temporaneamente-chiuso-urbino`
- **città:** Urbino
- **indirizzo:** Via Santa Margherita, 40, 61029 Urbino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-raffaello-temporaneamente-chiuso-urbino
- **sito:** http://www.albergoraffaello.com/
- **Google Maps:** https://maps.google.com/?cid=776984113720479002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-raffaello-temporaneamente-chiuso-urbino.it.html

### 23. Le Cerque
- **id:** `af5ea6bb-91f1-4f45-bdb8-535a05a10d00`
- **source:** onboarding
- **slug:** `le-cerque-urbino`
- **città:** Urbino
- **indirizzo:** Via Bocca Trabaria Sud, 100, 61029 Urbino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-cerque-urbino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11528170134392447861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-cerque-urbino.it.html

### 24. Palazzo Giusti Suites and Spa Urbino
- **id:** `af8429d7-60d1-483c-8fa3-e2fbafa00812`
- **source:** onboarding
- **slug:** `palazzo-giusti-suites-and-spa-urbino-urbino`
- **città:** Urbino
- **indirizzo:** Via Vittorio Veneto, 37, 61029 Urbino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-giusti-suites-and-spa-urbino-urbino
- **sito:** https://www.palazzogiustiurbino.com/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=9319674008254018013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-giusti-suites-and-spa-urbino-urbino.it.html

### 25. Villa Liberty Urbino
- **id:** `d0428917-bec6-40a3-a864-63f11c9a406b`
- **source:** onboarding
- **slug:** `villa-liberty-urbino-urbino`
- **città:** Urbino
- **indirizzo:** Viale Antonio Gramsci, 22, 61029 Urbino PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-liberty-urbino-urbino
- **sito:** http://www.villalibertyurbino.com/
- **Google Maps:** https://maps.google.com/?cid=6734037810377677774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-liberty-urbino-urbino.it.html

### 26. Hotel Ristorante La Bettola
- **id:** `b202935b-5ec3-4a2b-8bd6-ae4016ec0109`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-bettola-urgnano`
- **città:** Urgnano
- **indirizzo:** Via Bonaita, 7, 24059 Urgnano BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-bettola-urgnano
- **sito:** http://www.hotelristorantebettola.it/
- **Google Maps:** https://maps.google.com/?cid=17883785084684264920&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-bettola-urgnano.it.html

### 27. Albergo Caprile Sas.
- **id:** `d7cebd54-8492-4c97-a2de-3e99a4823c61`
- **source:** onboarding
- **slug:** `albergo-caprile-sas-uscio`
- **città:** Uscio
- **indirizzo:** Via Giovanni Garaventa, 76, 16030 Uscio GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-caprile-sas-uscio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7558446989165613307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-caprile-sas-uscio.it.html

### 28. ANITA B&B
- **id:** `fdeae0a9-4fbd-4e53-83f1-9565d882c74f`
- **source:** onboarding
- **slug:** `anita-b-b-uscio`
- **città:** Uscio
- **indirizzo:** Via Vecchia Crocetta, 20, 16030 Uscio GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anita-b-b-uscio
- **sito:** https://www.anitabnb-uscio.com/
- **Google Maps:** https://maps.google.com/?cid=3297454161938410004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anita-b-b-uscio.it.html

### 29. Locanda Bell'Aria
- **id:** `1ba0f722-33ae-4a4e-a2fb-7425bdb1a312`
- **source:** onboarding
- **slug:** `locanda-bell-aria-uscio`
- **città:** Uscio
- **indirizzo:** Via Colle Caprile, 26, 16030 Uscio GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-bell-aria-uscio
- **sito:** http://www.locandabellaria.com/
- **Google Maps:** https://maps.google.com/?cid=13281467403841825136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-bell-aria-uscio.it.html

### 30. Hotel Polo
- **id:** `fcf28ffa-223d-4ac1-8a21-8c6eb458b1d7`
- **source:** onboarding
- **slug:** `hotel-polo-usmate-velate`
- **città:** Usmate Velate
- **indirizzo:** Via Gaetano Donizetti, 1, 20865 Usmate Velate MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-polo-usmate-velate
- **sito:** http://www.hotel-polo.it/
- **Google Maps:** https://maps.google.com/?cid=16423662211086271644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-polo-usmate-velate.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

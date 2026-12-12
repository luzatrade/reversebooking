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

## Batch 524 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Residence Giardini
- **id:** `5eb2440b-a1ed-4ed8-987e-50970dea7595`
- **source:** onboarding
- **slug:** `hotel-residence-giardini-piode`
- **città:** Piode
- **indirizzo:** Via Umberto I, 9, 13020 Piode VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-giardini-piode
- **sito:** http://www.ristorantegiardini.it/
- **Google Maps:** https://maps.google.com/?cid=18316165220438021859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-giardini-piode.it.html

### 2. Ristorante Dei Pescatori
- **id:** `bb2bc8e4-bb3b-4ede-b2f0-29ea35140b92`
- **source:** onboarding
- **slug:** `ristorante-dei-pescatori-piode`
- **città:** Piode
- **indirizzo:** Via Ponte, 6, 13020 Piode VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-dei-pescatori-piode
- **sito:** https://pescatoripiode.eu/
- **Google Maps:** https://maps.google.com/?cid=18020125892700910683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-dei-pescatori-piode.it.html

### 3. Ca' de Memi
- **id:** `7c9a5293-59b8-42eb-bd86-591ad0c99c78`
- **source:** onboarding
- **slug:** `ca-de-memi-piombino-dese`
- **città:** Piombino Dese
- **indirizzo:** Via Roma, 4, 35017 Piombino Dese PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-de-memi-piombino-dese
- **sito:** http://www.cadememi.it/
- **Google Maps:** https://maps.google.com/?cid=17768776878994252846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-de-memi-piombino-dese.it.html

### 4. Locanda Monte San Giorgio
- **id:** `dc58c3ee-8b04-473c-bea9-d554e368ab40`
- **source:** onboarding
- **slug:** `locanda-monte-san-giorgio-piossasco`
- **città:** Piossasco
- **indirizzo:** Via Al Piano dei Castelli, 6, 10045 Piossasco TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-monte-san-giorgio-piossasco
- **sito:** https://www.locandamontesangiorgio.com/
- **Google Maps:** https://maps.google.com/?cid=10243661722890585762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-monte-san-giorgio-piossasco.it.html

### 5. Antica Dimora Gallo Basteris
- **id:** `3335ca9e-d37b-4a3d-bf25-fcb801f9c0f2`
- **source:** onboarding
- **slug:** `antica-dimora-gallo-basteris-piozzo`
- **città:** Piozzo
- **indirizzo:** Piazza V Luglio 1944, 37, 12060 Piozzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-gallo-basteris-piozzo
- **sito:** https://anticadimoragallobasteris.it/
- **Google Maps:** https://maps.google.com/?cid=780843053741707353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-gallo-basteris-piozzo.it.html

### 6. RIVIERA DEL SOLE
- **id:** `36384832-1e9b-40d9-a3d0-571ff5b20fa2`
- **source:** onboarding
- **slug:** `riviera-del-sole-piraino`
- **città:** Piraino
- **indirizzo:** Via del Mare, 39/A, 98060 Piraino ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riviera-del-sole-piraino
- **sito:** http://www.rivieradelsole.com/
- **Google Maps:** https://maps.google.com/?cid=3436331430894974660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riviera-del-sole-piraino.it.html

### 7. Agriturismo Villa Buieri
- **id:** `25fccd44-2341-4fb8-8456-cf91e86a826a`
- **source:** onboarding
- **slug:** `agriturismo-villa-buieri-pisa`
- **città:** Pisa
- **indirizzo:** Via della Certosa, 2, 56011 Pisa PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-buieri-pisa
- **sito:** http://www.agriturismovillabuieri.com/
- **Google Maps:** https://maps.google.com/?cid=13043918373963396267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-buieri-pisa.it.html

### 8. Albergo Terranova
- **id:** `ce7b67fc-cdaf-41a0-a29e-48ffab24c86c`
- **source:** onboarding
- **slug:** `albergo-terranova-pisa`
- **città:** Pisa
- **indirizzo:** Via Carlo Cattaneo, 142, 56125 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-terranova-pisa
- **sito:** http://www.albergoterranova.com/
- **Google Maps:** https://maps.google.com/?cid=14422843764312545698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-terranova-pisa.it.html

### 9. B&B 7 Rooms
- **id:** `d60abfaa-6e85-44ab-8c4f-6fd63c84bcfe`
- **source:** onboarding
- **slug:** `b-b-7-rooms-pisa`
- **città:** Pisa
- **indirizzo:** Via Santa Maria, 83, 56126 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-7-rooms-pisa
- **sito:** https://7roomspisa.it/
- **Google Maps:** https://maps.google.com/?cid=1405249788321067779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-7-rooms-pisa.it.html

### 10. B&B Casa Giulia
- **id:** `ad65b9dd-8835-4633-9f30-d0fefbde80c8`
- **source:** onboarding
- **slug:** `b-b-casa-giulia-pisa`
- **città:** Pisa
- **indirizzo:** Via dell'Aeroporto, 67, 56121 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-giulia-pisa
- **sito:** https://www.bookitalyhotels.com/en/hotel/casa-giulia.html
- **Google Maps:** https://maps.google.com/?cid=10849979080894025389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-giulia-pisa.it.html

### 11. B&B Corso Italia
- **id:** `9927881e-15b7-4692-b6fc-89d212b67de0`
- **source:** onboarding
- **slug:** `b-b-corso-italia-pisa`
- **città:** Pisa
- **indirizzo:** Via Titta Ruffo, 2, 56125 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corso-italia-pisa
- **sito:** https://www.bnbpisa.com/
- **Google Maps:** https://maps.google.com/?cid=496001188625672304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corso-italia-pisa.it.html

### 12. B&B da Debora
- **id:** `df338df0-bb2c-463a-9243-00d1216f046d`
- **source:** onboarding
- **slug:** `b-b-da-debora-pisa`
- **città:** Pisa
- **indirizzo:** Via Giuseppe Ferrari, 18, 56121 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-debora-pisa
- **sito:** http://www.bebdadebora-pisa.it/
- **Google Maps:** https://maps.google.com/?cid=16367441770581045570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-debora-pisa.it.html

### 13. B&B da Leo
- **id:** `ae9c5d88-844c-424f-83fe-77f7bcdfca34`
- **source:** onboarding
- **slug:** `b-b-da-leo-pisa`
- **città:** Pisa
- **indirizzo:** Viale Francesco Bonaini, 16, 56125 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-leo-pisa
- **sito:** https://beb.it/daleopisa
- **Google Maps:** https://maps.google.com/?cid=9406563543434360730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-leo-pisa.it.html

### 14. B&B Guerrazzi
- **id:** `6d031e7e-ccbb-4ddf-8257-07e996b83353`
- **source:** onboarding
- **slug:** `b-b-guerrazzi-pisa`
- **città:** Pisa
- **indirizzo:** Via Francesco da Buti, 4, 56125 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-guerrazzi-pisa
- **sito:** http://www.bbguerrazzipisa.it/it/
- **Google Maps:** https://maps.google.com/?cid=3745737521636573663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-guerrazzi-pisa.it.html

### 15. B&B Hotel Pisa Airport
- **id:** `57bfc9f9-3e5a-4de9-9c20-13412430a880`
- **source:** onboarding
- **slug:** `b-b-hotel-pisa-airport-pisa`
- **città:** Pisa
- **indirizzo:** Via Scornigiana, 1, 56121 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-pisa-airport-pisa
- **sito:** https://www.hotel-bb.com/it/hotel/pisa?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=7592059910169341061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-pisa-airport-pisa.it.html

### 16. Bed & Breakfast Dei Cavalieri / CIN IT050026B4PFBNPP82
- **id:** `8626ccb4-6d0d-46ad-8bd2-c2c6532a1acb`
- **source:** onboarding
- **slug:** `bed-breakfast-dei-cavalieri-cin-it050026b4pfbnpp-pisa`
- **città:** Pisa
- **indirizzo:** P.zza Sant'Antonio, 4/6° piano, 56125 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-dei-cavalieri-cin-it050026b4pfbnpp-pisa
- **sito:** https://www.deicavalieri.pisa.it/it/
- **Google Maps:** https://maps.google.com/?cid=17789051553373246404&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-dei-cavalieri-cin-it050026b4pfbnpp-pisa.it.html

### 17. Bed & Tower
- **id:** `83eafd84-a6a9-4044-9320-0d9c48467044`
- **source:** onboarding
- **slug:** `bed-tower-pisa`
- **città:** Pisa
- **indirizzo:** Via Santa Maria, 77, 56126 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-tower-pisa
- **sito:** https://www.hotelsitalico.com/bed-tower/
- **Google Maps:** https://maps.google.com/?cid=14403007954859524848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-tower-pisa.it.html

### 18. Bed and Breakfast "Sognando verso la Torre" Pisa
- **id:** `b349f04e-a184-44f4-bcf8-1e41a2d64da4`
- **source:** onboarding
- **slug:** `bed-and-breakfast-sognando-verso-la-torre-pisa-pisa`
- **città:** Pisa
- **indirizzo:** Via Cardinale Pietro Maffi, 21, 56126 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-sognando-verso-la-torre-pisa-pisa
- **sito:** http://www.bbsognandopisa.it/
- **Google Maps:** https://maps.google.com/?cid=16914754281206586224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-sognando-verso-la-torre-pisa-pisa.it.html

### 19. Colorado Home Bed and Breakfast
- **id:** `472dec4e-5987-44e1-ab75-598c50e539e3`
- **source:** onboarding
- **slug:** `colorado-home-bed-and-breakfast-pisa`
- **città:** Pisa
- **indirizzo:** Via Giuseppe dell'Omodarme, 163, 56121 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colorado-home-bed-and-breakfast-pisa
- **sito:** http://www.coloradohome.it/
- **Google Maps:** https://maps.google.com/?cid=14365966591779269961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colorado-home-bed-and-breakfast-pisa.it.html

### 20. Harmony House Prestige
- **id:** `0e486c8a-c689-4000-956b-d5f5e87dacb6`
- **source:** onboarding
- **slug:** `harmony-house-prestige-pisa`
- **città:** Pisa
- **indirizzo:** Via Guglielmo Marconi, 35, 56121 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/harmony-house-prestige-pisa
- **sito:** https://www.harmonyhouseprestige.com/
- **Google Maps:** https://maps.google.com/?cid=10688139948614273270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/harmony-house-prestige-pisa.it.html

### 21. Hotel Maria Pisa Albergo 3 Stelle
- **id:** `2f74eb3d-d156-4488-98ee-5077ce6b4ee5`
- **source:** onboarding
- **slug:** `hotel-maria-pisa-albergo-3-stelle-pisa`
- **città:** Pisa
- **indirizzo:** Via Pietro Mascagni, 24, 56125 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-maria-pisa-albergo-3-stelle-pisa
- **sito:** http://www.hotelmariapisa.it/
- **Google Maps:** https://maps.google.com/?cid=3295561628777681914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-maria-pisa-albergo-3-stelle-pisa.it.html

### 22. Hotel Pisa Tower
- **id:** `4d5a327b-eed4-4979-9c4a-b0b1583f72ef`
- **source:** onboarding
- **slug:** `hotel-pisa-tower-pisa`
- **città:** Pisa
- **indirizzo:** P.za Daniele Manin, 9, 56126 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pisa-tower-pisa
- **sito:** http://www.hotelpisatower.com/
- **Google Maps:** https://maps.google.com/?cid=1018040981036220273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pisa-tower-pisa.it.html

### 23. La corte di Stelio B&B
- **id:** `31543506-f19a-4f91-b9d4-940bf5456d7d`
- **source:** onboarding
- **slug:** `la-corte-di-stelio-b-b-pisa`
- **città:** Pisa
- **indirizzo:** Via Sant'Agostino, 285, 56121 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-di-stelio-b-b-pisa
- **sito:** http://www.lacortedistelio.it/
- **Google Maps:** https://maps.google.com/?cid=6931931730469675063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-di-stelio-b-b-pisa.it.html

### 24. Michele Guest House Bed and Breakfast
- **id:** `18d9c662-af0a-48fe-aa13-c5fa121106e7`
- **source:** onboarding
- **slug:** `michele-guest-house-bed-and-breakfast-pisa`
- **città:** Pisa
- **indirizzo:** Via Amerigo Vespucci, 103, 56125 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/michele-guest-house-bed-and-breakfast-pisa
- **sito:** http://www.guest-house.it/
- **Google Maps:** https://maps.google.com/?cid=10067639935245010108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/michele-guest-house-bed-and-breakfast-pisa.it.html

### 25. Residenza d'Epoca Relais I Miracoli
- **id:** `8e90bd03-8ed6-4441-9a60-97f06c2861c9`
- **source:** onboarding
- **slug:** `residenza-d-epoca-relais-i-miracoli-pisa`
- **città:** Pisa
- **indirizzo:** Via Santa Maria, 187, 56126 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-d-epoca-relais-i-miracoli-pisa
- **sito:** http://www.relaisimiracoli.it/
- **Google Maps:** https://maps.google.com/?cid=15502434249568429750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-d-epoca-relais-i-miracoli-pisa.it.html

### 26. Rosso di Sera Relais Tuscany
- **id:** `f3389797-1155-40e9-9ac3-6ec096931d06`
- **source:** onboarding
- **slug:** `rosso-di-sera-relais-tuscany-pisa`
- **città:** Pisa
- **indirizzo:** Via Mino Rosi, 12, 56122 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosso-di-sera-relais-tuscany-pisa
- **sito:** https://www.rossodiserarelaistuscany.it/
- **Google Maps:** https://maps.google.com/?cid=6203568393570389713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosso-di-sera-relais-tuscany-pisa.it.html

### 27. Tuscany Gallery
- **id:** `18f20023-6858-4c3d-b60f-567743053950`
- **source:** onboarding
- **slug:** `tuscany-gallery-pisa`
- **città:** Pisa
- **indirizzo:** Via Amerigo Vespucci, 96, 56125 Pisa PI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tuscany-gallery-pisa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12512214260544328620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tuscany-gallery-pisa.it.html

### 28. B&B Quattro Gatti
- **id:** `3051a63b-1697-4669-879a-f07464c85a7a`
- **source:** onboarding
- **slug:** `b-b-quattro-gatti-piscina`
- **città:** Piscina
- **indirizzo:** Fraz, Via Gabellieri, 9, 10060 Piscina TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-quattro-gatti-piscina
- **sito:** https://www.bbquattrogatti.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=12560093137491121767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-quattro-gatti-piscina.it.html

### 29. La Casa sul Blu
- **id:** `7b8dcfed-ca24-410a-b17d-8b2b8b68dedf`
- **source:** onboarding
- **slug:** `la-casa-sul-blu-pisciotta`
- **città:** Pisciotta
- **indirizzo:** Via Praiano, 12, 84066 Pisciotta SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-sul-blu-pisciotta
- **sito:** http://www.lacasasulblu.it/
- **Google Maps:** https://maps.google.com/?cid=15789230629690458495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-sul-blu-pisciotta.it.html

### 30. Marulivo Boutique Hotel
- **id:** `3f6b08cd-9fcb-4aee-8627-0640acee5c0a`
- **source:** onboarding
- **slug:** `marulivo-boutique-hotel-pisciotta`
- **città:** Pisciotta
- **indirizzo:** Via Castello, 21, 84066 Pisciotta SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marulivo-boutique-hotel-pisciotta
- **sito:** http://www.marulivohotel.it/
- **Google Maps:** https://maps.google.com/?cid=15448893038430473427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marulivo-boutique-hotel-pisciotta.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

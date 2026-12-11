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

## Batch 126 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. TRE MERLOT
- **id:** `ccf388e0-14d4-498a-be7b-36488c07b951`
- **source:** onboarding
- **slug:** `tre-merlot-baldissero-torinese`
- **città:** Baldissero Torinese
- **indirizzo:** Via Chieri, 66/2, 10020 Baldissero Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tre-merlot-baldissero-torinese
- **sito:** http://bondiolistudio.it/
- **Google Maps:** https://maps.google.com/?cid=7868052299990712995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tre-merlot-baldissero-torinese.it.html

### 2. b&b Casa Ruffino
- **id:** `1b85b6cb-d26e-4e60-94de-41dc15ccdff7`
- **source:** onboarding
- **slug:** `b-b-casa-ruffino-balestrate`
- **città:** Balestrate
- **indirizzo:** Via Madonna del Ponte, 49, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-ruffino-balestrate
- **sito:** http://www.casaruffino.it/
- **Google Maps:** https://maps.google.com/?cid=9478779691477884984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-ruffino-balestrate.it.html

### 3. B&B I TRAMONTI DEL GOLFO
- **id:** `ba43fb25-bcec-4b06-8af9-0368f8886031`
- **source:** onboarding
- **slug:** `b-b-i-tramonti-del-golfo-balestrate`
- **città:** Balestrate
- **indirizzo:** Via Pio la Torre, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-tramonti-del-golfo-balestrate
- **sito:** https://relait.cyou/tramonti-del-golfo-ie4t4v
- **Google Maps:** https://maps.google.com/?cid=8372636376285872468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-tramonti-del-golfo-balestrate.it.html

### 4. B&B Stanze del Mare
- **id:** `f5d0c38b-026e-41a6-8701-1c67f5f5c555`
- **source:** onboarding
- **slug:** `b-b-stanze-del-mare-balestrate`
- **città:** Balestrate
- **indirizzo:** Via Libertà, 38, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stanze-del-mare-balestrate
- **sito:** http://stanze-delmare.com.es/
- **Google Maps:** https://maps.google.com/?cid=16629006799325704285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stanze-del-mare-balestrate.it.html

### 5. Balestrate Center Rooms
- **id:** `c5d069b3-848f-4fa4-8d32-3adaf58e08a7`
- **source:** onboarding
- **slug:** `balestrate-center-rooms-balestrate`
- **città:** Balestrate
- **indirizzo:** Via Pitrè, 17, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/balestrate-center-rooms-balestrate
- **sito:** https://www.balestratecenterrooms.it/
- **Google Maps:** https://maps.google.com/?cid=11535268617896750714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/balestrate-center-rooms-balestrate.it.html

### 6. Bed and Breakfast "La casa sul mare "
- **id:** `afb45cde-7d4b-4f86-95bc-a439bdbbc9ce`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-casa-sul-mare-balestrate`
- **città:** Balestrate
- **indirizzo:** Via della Repubblica, 13, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-casa-sul-mare-balestrate
- **sito:** http://www.lacasasulmare.com/
- **Google Maps:** https://maps.google.com/?cid=18302470103022892120&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-casa-sul-mare-balestrate.it.html

### 7. Casa Quinzio B&B
- **id:** `98bd8890-e221-4d6c-bdf8-2fe5e4f6c907`
- **source:** onboarding
- **slug:** `casa-quinzio-b-b-balestrate`
- **città:** Balestrate
- **indirizzo:** Via D.d'Aosta, 99, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-quinzio-b-b-balestrate
- **sito:** http://www.casaquinzio.it/
- **Google Maps:** https://maps.google.com/?cid=10318591949763329707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-quinzio-b-b-balestrate.it.html

### 8. casa vacanze lidia
- **id:** `0c702802-2d47-4d5a-ae86-f0fc259a9b2f`
- **source:** onboarding
- **slug:** `casa-vacanze-lidia-balestrate`
- **città:** Balestrate
- **indirizzo:** Via IV Novembre, 23, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-lidia-balestrate
- **sito:** https://stayedhotel.com/casa-vacanze-lidia-italy
- **Google Maps:** https://maps.google.com/?cid=1014100188303497624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-lidia-balestrate.it.html

### 9. Case Playa
- **id:** `1c2db4bc-8b22-4d96-a4ee-f4be79838a9a`
- **source:** onboarding
- **slug:** `case-playa-balestrate`
- **città:** Balestrate
- **indirizzo:** Contrada Forgia, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/case-playa-balestrate
- **sito:** https://www.caseplaya.it/
- **Google Maps:** https://maps.google.com/?cid=1309355638541718751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/case-playa-balestrate.it.html

### 10. Hotel Costa Azul
- **id:** `8f69b9e2-3850-4ad4-ae25-61efd71dae58`
- **source:** onboarding
- **slug:** `hotel-costa-azul-balestrate`
- **città:** Balestrate
- **indirizzo:** Contrada Forgia, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-costa-azul-balestrate
- **sito:** http://www.hotelcostaazul.it/
- **Google Maps:** https://maps.google.com/?cid=9376879334048649099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-costa-azul-balestrate.it.html

### 11. Hotel Marina Holiday Resort & Spa
- **id:** `bd9dd897-81be-493d-878e-aa1d4c3ec933`
- **source:** onboarding
- **slug:** `hotel-marina-holiday-resort-spa-balestrate`
- **città:** Balestrate
- **indirizzo:** Via Riva dei Pescatori, s.n., Via del Mare, 1, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marina-holiday-resort-spa-balestrate
- **sito:** https://www.marinaholiday.it/
- **Google Maps:** https://maps.google.com/?cid=12010597367164169546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marina-holiday-resort-spa-balestrate.it.html

### 12. Il Girasole B & B
- **id:** `2d06ae69-a283-41e7-b481-e40da1f590a0`
- **source:** onboarding
- **slug:** `il-girasole-b-b-balestrate`
- **città:** Balestrate
- **indirizzo:** Via Lepanto, 11, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-girasole-b-b-balestrate
- **sito:** http://www.ilgirasolebb.com/
- **Google Maps:** https://maps.google.com/?cid=275369909943977550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-girasole-b-b-balestrate.it.html

### 13. La Balestra B&B
- **id:** `d0d3aaba-db3b-4a06-9312-38e985487cb3`
- **source:** onboarding
- **slug:** `la-balestra-b-b-balestrate`
- **città:** Balestrate
- **indirizzo:** Via V. Emanuele Orlando, 24, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-balestra-b-b-balestrate
- **sito:** https://www.labalestrabb.eu/
- **Google Maps:** https://maps.google.com/?cid=5262660899768441565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-balestra-b-b-balestrate.it.html

### 14. La Casa dei palmizi
- **id:** `90fe6902-a1d1-41a1-98ad-97e8991c1603`
- **source:** onboarding
- **slug:** `la-casa-dei-palmizi-balestrate`
- **città:** Balestrate
- **indirizzo:** Via Giuseppe Mazzini, 65, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-palmizi-balestrate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8168658381535182430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-palmizi-balestrate.it.html

### 15. La Maiolica B&B
- **id:** `193754c7-05f2-4384-aa5f-de6f709dc0f5`
- **source:** onboarding
- **slug:** `la-maiolica-b-b-balestrate`
- **città:** Balestrate
- **indirizzo:** Via Monte Grappa, 88b, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-maiolica-b-b-balestrate
- **sito:** https://la-maiolica-bb.italiapaesaggiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=592638586036609287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-maiolica-b-b-balestrate.it.html

### 16. Le Vele di Balestrate
- **id:** `190b129e-0e82-41de-a861-e766dc7763f1`
- **source:** onboarding
- **slug:** `le-vele-di-balestrate-balestrate`
- **città:** Balestrate
- **indirizzo:** Via Giacomo Leopardi, 4, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-vele-di-balestrate-balestrate
- **sito:** https://leveledibalestrate.it/
- **Google Maps:** https://maps.google.com/?cid=16875057597899276092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-vele-di-balestrate-balestrate.it.html

### 17. Orlando Bayview
- **id:** `5b3c33c3-0a4d-490c-85b8-d43a1f206721`
- **source:** onboarding
- **slug:** `orlando-bayview-balestrate`
- **città:** Balestrate
- **indirizzo:** Via Giovanni Pascoli, 1, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/orlando-bayview-balestrate
- **sito:** http://www.orlandobayview.com/
- **Google Maps:** https://maps.google.com/?cid=16257811875189961622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/orlando-bayview-balestrate.it.html

### 18. Sunset House
- **id:** `01959611-1126-4bb6-8e66-e8dc8079d5ac`
- **source:** onboarding
- **slug:** `sunset-house-balestrate`
- **città:** Balestrate
- **indirizzo:** Via Pitrè, 72, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sunset-house-balestrate
- **sito:** http://www.sunsethousebalestrate.it/
- **Google Maps:** https://maps.google.com/?cid=13014560807075469041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sunset-house-balestrate.it.html

### 19. vanity spa hotel
- **id:** `f3514160-d6c1-4833-b563-0717180cb3fc`
- **source:** onboarding
- **slug:** `vanity-spa-hotel-balestrate`
- **città:** Balestrate
- **indirizzo:** Via Roma, 65, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vanity-spa-hotel-balestrate
- **sito:** http://www.vanityspa.it/
- **Google Maps:** https://maps.google.com/?cid=7636526770271781199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vanity-spa-hotel-balestrate.it.html

### 20. Villa Rosa Bella Vista Balestrate
- **id:** `a0641ae2-040c-4002-ac82-264e5edc109f`
- **source:** onboarding
- **slug:** `villa-rosa-bella-vista-balestrate-balestrate`
- **città:** Balestrate
- **indirizzo:** Via Carlo Alberto Dalla Chiesa, 14, 90041 Balestrate PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-rosa-bella-vista-balestrate-balestrate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5860288032505701846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-rosa-bella-vista-balestrate-balestrate.it.html

### 21. Albergo Ristorante Cecchin
- **id:** `9fb1ab39-0df5-4a6d-9f19-8847dfea4402`
- **source:** onboarding
- **slug:** `albergo-ristorante-cecchin-balestrino`
- **città:** Balestrino
- **indirizzo:** Via Provinciale, 1, 17020 Balestrino SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-cecchin-balestrino
- **sito:** https://www.albergocecchin.net/
- **Google Maps:** https://maps.google.com/?cid=1182013279914863451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-cecchin-balestrino.it.html

### 22. Antico Melo
- **id:** `cb10d676-ccc1-40f0-a2eb-6f974d2168f4`
- **source:** onboarding
- **slug:** `antico-melo-balestrino`
- **città:** Balestrino
- **indirizzo:** Via Campo, 12, 17034 Castelvecchio di Rocca Barbena SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-melo-balestrino
- **sito:** http://www.anticomelo.it/
- **Google Maps:** https://maps.google.com/?cid=5852142782514875038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-melo-balestrino.it.html

### 23. Hotel Ca de Berna
- **id:** `04c7efdb-3023-4d27-8fab-742ea4070ae2`
- **source:** onboarding
- **slug:** `hotel-ca-de-berna-balestrino`
- **città:** Balestrino
- **indirizzo:** Via I. Lucifredi, 6, 17020 Balestrino SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ca-de-berna-balestrino
- **sito:** http://www.cadeberna.it/
- **Google Maps:** https://maps.google.com/?cid=10916476228065914266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ca-de-berna-balestrino.it.html

### 24. Il Poggio di Balestrino
- **id:** `8ffe9464-7687-4ac7-bc55-08dd956260ad`
- **source:** onboarding
- **slug:** `il-poggio-di-balestrino-balestrino`
- **città:** Balestrino
- **indirizzo:** Via I. Lucifredi, 9, 17020 Balestrino SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-poggio-di-balestrino-balestrino
- **sito:** https://sophierecommends.eu/b-amp-b-poggio-di-balestrino-italy
- **Google Maps:** https://maps.google.com/?cid=2386476812287601404&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-poggio-di-balestrino-balestrino.it.html

### 25. Le case rotte
- **id:** `1ae6235a-516a-40a7-9d56-d6fbaec23fda`
- **source:** onboarding
- **slug:** `le-case-rotte-balestrino`
- **città:** Balestrino
- **indirizzo:** Località Fossato, 1, 17020 Balestrino SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-case-rotte-balestrino
- **sito:** http://www.agriturismolecaserotte.it/
- **Google Maps:** https://maps.google.com/?cid=9189793011936177954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-case-rotte-balestrino.it.html

### 26. Affittacamere Le Grigne
- **id:** `3a958c11-d836-42d5-8e94-76e93bc4bbf7`
- **source:** onboarding
- **slug:** `affittacamere-le-grigne-ballabio`
- **città:** Ballabio
- **indirizzo:** Via Aurelio Saffi, 13, 23811 Ballabio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-le-grigne-ballabio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16179911891454382577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-le-grigne-ballabio.it.html

### 27. Albergo Ristorante Sporting Club
- **id:** `dcfc9686-3c23-408d-ba61-a041fc59d631`
- **source:** onboarding
- **slug:** `albergo-ristorante-sporting-club-ballabio`
- **città:** Ballabio
- **indirizzo:** Via Casimiro Ferrari, 3, 23811 Ballabio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-sporting-club-ballabio
- **sito:** http://www.albergosportingclub.it/
- **Google Maps:** https://maps.google.com/?cid=9261139368906673498&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-sporting-club-ballabio.it.html

### 28. B&B Il Colombé
- **id:** `1514d1dc-3e90-42e4-b22e-1c86d911509b`
- **source:** onboarding
- **slug:** `b-b-il-colombe-ballabio`
- **città:** Ballabio
- **indirizzo:** Via Giuseppe Mazzini, 3, 23891 Barzanò LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-colombe-ballabio
- **sito:** http://www.ilcolombebb.it/
- **Google Maps:** https://maps.google.com/?cid=16031013272386036340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-colombe-ballabio.it.html

### 29. Il bosco - vicino al lago, vicino alle montagne
- **id:** `e0a7ee35-26e8-4693-95e8-3ef62343f2cb`
- **source:** onboarding
- **slug:** `il-bosco-vicino-al-lago-vicino-alle-montagne-ballabio`
- **città:** Ballabio
- **indirizzo:** Via Provinciale, 6, 23811 Ballabio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-bosco-vicino-al-lago-vicino-alle-montagne-ballabio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9524393694445114275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-bosco-vicino-al-lago-vicino-alle-montagne-ballabio.it.html

### 30. LA CHAMBRE D'HOTE
- **id:** `779a30ab-03f3-4c6a-8dc3-3b9a3a5a22a2`
- **source:** onboarding
- **slug:** `la-chambre-d-hote-ballabio`
- **città:** Ballabio
- **indirizzo:** Via Giuseppe Parini, 3, 23811 Ballabio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-chambre-d-hote-ballabio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12754851615773178280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-chambre-d-hote-ballabio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

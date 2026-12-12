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

## Batch 436 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed and Breakfast Terre del Sud
- **id:** `65bc9769-e6f0-4d35-b6b5-b54ce7586a34`
- **source:** onboarding
- **slug:** `bed-and-breakfast-terre-del-sud-locri`
- **città:** Locri
- **indirizzo:** V. Oliverio, 19, 89044 Locri RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-terre-del-sud-locri
- **sito:** http://www.bebterredelsud.it/
- **Google Maps:** https://maps.google.com/?cid=8172073986036265113&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-terre-del-sud-locri.it.html

### 2. Erasippe Residence
- **id:** `31ca66f5-b7f8-48b9-aa7f-922702e69b85`
- **source:** onboarding
- **slug:** `erasippe-residence-locri`
- **città:** Locri
- **indirizzo:** Via Erasippe, 13, 89044 Locri RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/erasippe-residence-locri
- **sito:** http://www.erasippe.it/
- **Google Maps:** https://maps.google.com/?cid=6065687070510068758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/erasippe-residence-locri.it.html

### 3. Hotel Costa Blu
- **id:** `d7e70bc6-1a91-4167-9011-fc4bfd6ad398`
- **source:** onboarding
- **slug:** `hotel-costa-blu-locri`
- **città:** Locri
- **indirizzo:** Contrada Mandorleto, 19, 89044 Locri RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-costa-blu-locri
- **sito:** https://hotel-costa-blu.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=6217918434793946326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-costa-blu-locri.it.html

### 4. Hotel Residence Gnura Momma
- **id:** `5b76d108-5e8e-49ac-a6c7-01b964a2429f`
- **source:** onboarding
- **slug:** `hotel-residence-gnura-momma-locri`
- **città:** Locri
- **indirizzo:** Via Don Vittorio, 63, 89044 Locri RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-gnura-momma-locri
- **sito:** http://www.gnuramomma.it/
- **Google Maps:** https://maps.google.com/?cid=10392551890138517841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-gnura-momma-locri.it.html

### 5. Kore Suites&Apartments
- **id:** `53aa41de-6eaa-45a8-85c1-b96ee9b265ac`
- **source:** onboarding
- **slug:** `kore-suites-apartments-locri`
- **città:** Locri
- **indirizzo:** Via Agesidamo, 34, 89044 Locri RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kore-suites-apartments-locri
- **sito:** https://koresuites.it/
- **Google Maps:** https://maps.google.com/?cid=7632080569963171347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kore-suites-apartments-locri.it.html

### 6. Albergo Castello
- **id:** `5a142f56-99b6-4453-b452-b14000c987e8`
- **source:** onboarding
- **slug:** `albergo-castello-abbadia-cerreto`
- **città:** Lodi
- **indirizzo:** Piazza Castello, 2, 26900 Lodi (LO)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-castello-abbadia-cerreto
- **sito:** https://hotel-ristorante-castello.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=3737350079542536416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-castello-abbadia-cerreto.it.html

### 7. B&B Lodi Centro
- **id:** `c03331b1-8b3b-4128-bfa6-28e947fac7b4`
- **source:** onboarding
- **slug:** `b-b-lodi-centro-lodi`
- **città:** Lodi
- **indirizzo:** Via Marsala, 49/A, 26900 Lodi LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lodi-centro-lodi
- **sito:** http://www.lodicentro.com/
- **Google Maps:** https://maps.google.com/?cid=7128274040244847269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lodi-centro-lodi.it.html

### 8. Europa University Rooms Hotel
- **id:** `3cfa7260-734f-446a-9c2f-c0a7275b715f`
- **source:** onboarding
- **slug:** `europa-university-rooms-hotel-lodi`
- **città:** Lodi
- **indirizzo:** Viale Pavia, 5, 26900 Lodi LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/europa-university-rooms-hotel-lodi
- **sito:** https://m.facebook.com/europauniversityrooms/
- **Google Maps:** https://maps.google.com/?cid=6368335263790216722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/europa-university-rooms-hotel-lodi.it.html

### 9. Foresteria - Casa di Lucio
- **id:** `f1a44a20-0f1c-4156-94fc-373e4adce0d4`
- **source:** onboarding
- **slug:** `foresteria-casa-di-lucio-abbadia-cerreto`
- **città:** Lodi
- **indirizzo:** Via Agello, 8, 26900 Lodi (LO)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-casa-di-lucio-abbadia-cerreto
- **sito:** http://casadilucio.it/
- **Google Maps:** https://maps.google.com/?cid=1617492337854390228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-casa-di-lucio-abbadia-cerreto.it.html

### 10. ALBERGO LODRINO - Zeta affittacamere
- **id:** `5d5e198d-b2a7-4fe2-bd87-d2c799663ae0`
- **source:** onboarding
- **slug:** `albergo-lodrino-zeta-affittacamere-lodrino`
- **città:** Lodrino
- **indirizzo:** Via Kennedy, 6E, 25060 Lodrino BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-lodrino-zeta-affittacamere-lodrino
- **sito:** https://www.albergolodrino.it/
- **Google Maps:** https://maps.google.com/?cid=1327003711211363415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-lodrino-zeta-affittacamere-lodrino.it.html

### 11. Bed & breakfast Isola Verde
- **id:** `c2721c37-d507-44c6-aae6-768e06cdae31`
- **source:** onboarding
- **slug:** `bed-breakfast-isola-verde-lodrino`
- **città:** Lodrino
- **indirizzo:** Via Resolvino, 4, 25060 Lodrino BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-isola-verde-lodrino
- **sito:** http://www.bebisolaverde.it/
- **Google Maps:** https://maps.google.com/?cid=2152141545567099448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-isola-verde-lodrino.it.html

### 12. b&b CASA 71
- **id:** `233c2e1a-e601-4646-aa50-df2d41a1eb10`
- **source:** onboarding
- **slug:** `b-b-casa-71-carnate`
- **città:** Lomagna
- **indirizzo:** Via Milano, 71, 23871 Lomagna LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-71-carnate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7458679404077716305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-71-carnate.it.html

### 13. B&B Il Melograno
- **id:** `556ac3fe-40c0-41eb-b717-7e92561fce88`
- **source:** onboarding
- **slug:** `b-b-il-melograno-lomazzo`
- **città:** Lomazzo
- **indirizzo:** Via del Mandresco, 5, 22074 Lomazzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-melograno-lomazzo
- **sito:** http://www.bbilmelograno.it/
- **Google Maps:** https://maps.google.com/?cid=16767896654493466640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-melograno-lomazzo.it.html

### 14. B&B Les Fleurettes
- **id:** `6394a262-10a0-48c7-9856-18e6765673a8`
- **source:** onboarding
- **slug:** `b-b-les-fleurettes-lomazzo`
- **città:** Lomazzo
- **indirizzo:** Vicolo Privato Appennini, 22074 Lomazzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-les-fleurettes-lomazzo
- **sito:** https://www.lesfleurettes.com/
- **Google Maps:** https://maps.google.com/?cid=4597286071913828083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-les-fleurettes-lomazzo.it.html

### 15. Hotel Ristorante Marinoni
- **id:** `ca57ca08-bee1-4b01-b539-44c8fc0a44da`
- **source:** onboarding
- **slug:** `hotel-ristorante-marinoni-lomazzo`
- **città:** Lomazzo
- **indirizzo:** Via Cavour, 3, 22074 Lomazzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-marinoni-lomazzo
- **sito:** http://www.hotelmarinoni.it/
- **Google Maps:** https://maps.google.com/?cid=9666233356419847890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-marinoni-lomazzo.it.html

### 16. Just Hotel Lomazzo
- **id:** `aca3e5a1-a6e2-4a19-b4a5-e84c6ac03a3e`
- **source:** onboarding
- **slug:** `just-hotel-lomazzo-lomazzo`
- **città:** Lomazzo
- **indirizzo:** Via Ceresio, 49, 22074 Lomazzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/just-hotel-lomazzo-lomazzo
- **sito:** https://www.justhotelgroup.it/just-hotel-lomazzo/
- **Google Maps:** https://maps.google.com/?cid=10151673142511596915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/just-hotel-lomazzo-lomazzo.it.html

### 17. Agriturismo Parco Campofelice
- **id:** `9d0f7219-f9c0-4e1b-88ab-425e0216bdfd`
- **source:** onboarding
- **slug:** `agriturismo-parco-campofelice-lombardore`
- **città:** Lombardore
- **indirizzo:** 85, Via Torino Poligono, 10040 Lombardore TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-parco-campofelice-lombardore
- **sito:** http://www.parcocampofelice.it/
- **Google Maps:** https://maps.google.com/?cid=1115145154450906100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-parco-campofelice-lombardore.it.html

### 18. Ristorante Albergo Antica Dimora San Michele
- **id:** `e963bcd4-d8ba-4e73-bebe-1e5f46e71caf`
- **source:** onboarding
- **slug:** `ristorante-albergo-antica-dimora-san-michele-alzano-scrivia`
- **città:** Lomello
- **indirizzo:** Via Roma, 2, 27034 Lomello PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-antica-dimora-san-michele-alzano-scrivia
- **sito:** http://www.anticadimorasanmichele.it/
- **Google Maps:** https://maps.google.com/?cid=2724071651342949725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-antica-dimora-san-michele-alzano-scrivia.it.html

### 19. Airport Hotel Malpensa
- **id:** `88d13caa-f729-4649-a35d-4662aab57a2e`
- **source:** onboarding
- **slug:** `airport-hotel-malpensa-buscate`
- **città:** Lonate Pozzolo
- **indirizzo:** Via Luigi Pirandello, 16, 21015 Lonate Pozzolo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/airport-hotel-malpensa-buscate
- **sito:** http://www.airportmotel.it/
- **Google Maps:** https://maps.google.com/?cid=7630622681705933566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/airport-hotel-malpensa-buscate.it.html

### 20. B&B Villa Margherita
- **id:** `f8fd52de-8c21-483c-a851-a5b24204aecf`
- **source:** onboarding
- **slug:** `b-b-villa-margherita-cameri`
- **città:** Lonate Pozzolo
- **indirizzo:** Via Castano Primo, 4, 21015 Lonate Pozzolo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-margherita-cameri
- **sito:** https://bb-villa-margherita.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=15273602958068054251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-margherita-cameri.it.html

### 21. Hotel & Motel Malpensa Inn AirPort Malpensa Milano
- **id:** `39867dbc-19a2-4f1f-991f-29d9309c90db`
- **source:** onboarding
- **slug:** `hotel-motel-malpensa-inn-airport-malpensa-milano-castano-primo`
- **città:** Lonate Pozzolo
- **indirizzo:** Via Sant'Anna, 25, 21015 Lonate Pozzolo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-malpensa-inn-airport-malpensa-milano-castano-primo
- **sito:** https://www.malpensainn.com/
- **Google Maps:** https://maps.google.com/?cid=1851925143279408658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-malpensa-inn-airport-malpensa-milano-castano-primo.it.html

### 22. I’M B&B
- **id:** `e1de8b38-7cfd-44ba-8d0b-2362ef464d03`
- **source:** onboarding
- **slug:** `i-m-b-b-castano-primo`
- **città:** Lonate Pozzolo
- **indirizzo:** Via Santa Caterina, 81, 21015 Lonate Pozzolo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-m-b-b-castano-primo
- **sito:** https://www.imbeb.it/
- **Google Maps:** https://maps.google.com/?cid=11385092525559898810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-m-b-b-castano-primo.it.html

### 23. Albergo Trattoria Regina
- **id:** `fd73e5a1-86c8-44a2-a0a8-554ae595eddb`
- **source:** onboarding
- **slug:** `albergo-trattoria-regina-lonato-del-garda`
- **città:** Lonato del Garda
- **indirizzo:** Via XXIV Maggio, 61, 25017 Lonato del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-trattoria-regina-lonato-del-garda
- **sito:** https://albergo-trattoria-regina.italyforever.top/
- **Google Maps:** https://maps.google.com/?cid=11076388746520018855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-trattoria-regina-lonato-del-garda.it.html

### 24. B&B La Pergola di Sant'Antonio
- **id:** `c0b052be-1571-442e-aa1b-fc7aac0c90c0`
- **source:** onboarding
- **slug:** `b-b-la-pergola-di-sant-antonio-lonato-del-garda`
- **città:** Lonato del Garda
- **indirizzo:** Via S. Antonio, 15, 25017 Lonato del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-pergola-di-sant-antonio-lonato-del-garda
- **sito:** http://www.lapergola.biz/
- **Google Maps:** https://maps.google.com/?cid=9867773777131460624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-pergola-di-sant-antonio-lonato-del-garda.it.html

### 25. Bed & Breakfast Belfiore
- **id:** `cedaafc8-2739-4791-889a-241682574b31`
- **source:** onboarding
- **slug:** `bed-breakfast-belfiore-belfiore`
- **città:** Lonato del Garda
- **indirizzo:** Via Sorattino, 42, 25017 Lonato del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-belfiore-belfiore
- **sito:** https://www.facebook.com/BB.Belfiore/
- **Google Maps:** https://maps.google.com/?cid=6997543219149450293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-belfiore-belfiore.it.html

### 26. Corte Mira
- **id:** `be1d25bf-f98c-4160-b375-3dcb5cefa3c1`
- **source:** onboarding
- **slug:** `corte-mira-lonato-del-garda`
- **città:** Lonato del Garda
- **indirizzo:** Via Brodenella, 1B, 25017 Lonato del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-mira-lonato-del-garda
- **sito:** https://cortemira.kross.travel/
- **Google Maps:** https://maps.google.com/?cid=6011320550566145343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-mira-lonato-del-garda.it.html

### 27. Central Hotel London
- **id:** `e9f5adbe-3aeb-44d8-bac7-0da5b7bf2843`
- **source:** onboarding
- **slug:** `central-hotel-london-london`
- **città:** London
- **indirizzo:** 16-18 Argyle St, London WC1H 8EG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/central-hotel-london-london
- **sito:** http://www.centralhotellondon.com/
- **Google Maps:** https://maps.google.com/?cid=15138598963646008511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/central-hotel-london-london.it.html

### 28. City London Hotel
- **id:** `45f55edd-60c1-4289-88b7-9cacdc8c5993`
- **source:** onboarding
- **slug:** `city-london-hotel-london`
- **città:** London
- **indirizzo:** 30 Borough Rd, London SE1 0AJ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/city-london-hotel-london
- **sito:** http://www.citylondonhotel.com/
- **Google Maps:** https://maps.google.com/?cid=6703236596033285504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/city-london-hotel-london.it.html

### 29. Holiday Inn Express London - Southwark by IHG
- **id:** `f00252b3-2ec3-42c0-a231-6aa159998f66`
- **source:** onboarding
- **slug:** `holiday-inn-express-london-southwark-by-ihg-london`
- **città:** London
- **indirizzo:** 103-109 Southwark St, London SE1 0JQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-inn-express-london-southwark-by-ihg-london
- **sito:** https://www.ihg.com/holidayinnexpress/hotels/gb/en/london/lonsw/hoteldetail?cm_mmc=GoogleMaps-_-EX-_-GB-_-LONSW
- **Google Maps:** https://maps.google.com/?cid=8984786941275296482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-inn-express-london-southwark-by-ihg-london.it.html

### 30. Hotel Indigo London - 1 Leicester Square by IHG
- **id:** `feb04db4-9feb-4b01-8bb9-c9ee03b51687`
- **source:** onboarding
- **slug:** `hotel-indigo-london-1-leicester-square-by-ihg-london`
- **città:** London
- **indirizzo:** 1 Leicester Square, London WC2H 7NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-indigo-london-1-leicester-square-by-ihg-london
- **sito:** https://www.ihg.com/hotelindigo/hotels/gb/en/london/lonls/hoteldetail?cm_mmc=GoogleMaps-_-IN-_-GB-_-LONLS
- **Google Maps:** https://maps.google.com/?cid=10964633925819826090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-indigo-london-1-leicester-square-by-ihg-london.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

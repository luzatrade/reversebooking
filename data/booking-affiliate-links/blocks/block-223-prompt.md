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

## Batch 223 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villa Party B&B Tiffany
- **id:** `6f456a36-63ac-4d0b-9147-5ca4d2c02e17`
- **source:** onboarding
- **slug:** `villa-party-b-b-tiffany-bruino`
- **città:** Bruino
- **indirizzo:** Via Susa - Pinerolo, 62, 10090 Bruino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-party-b-b-tiffany-bruino
- **sito:** https://bb-tiffany.italyexperience.top/
- **Google Maps:** https://maps.google.com/?cid=3402138877753481590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-party-b-b-tiffany-bruino.it.html

### 2. 4 Racconti
- **id:** `32d1a2c7-4e43-4c87-ab2e-e6efdd8891dc`
- **source:** onboarding
- **slug:** `4-racconti-brumano`
- **città:** Brumano
- **indirizzo:** Via Monsignore B. Cappelletti, 3, 24037 Brumano BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/4-racconti-brumano
- **sito:** https://www.bandb4racconti.com/
- **Google Maps:** https://maps.google.com/?cid=3294250129820510643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/4-racconti-brumano.it.html

### 3. Rifugio Resegone Brumano
- **id:** `5790630d-86e3-48f1-99fc-ad255171b73c`
- **source:** onboarding
- **slug:** `rifugio-resegone-brumano-brumano`
- **città:** Brumano
- **indirizzo:** Loc. Croci, 24037 Brumano BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-resegone-brumano-brumano
- **sito:** https://rifugio-resegone.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=8473966424271275724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-resegone-brumano-brumano.it.html

### 4. albergo Vista Lago Brunate
- **id:** `de6e3c71-c5a9-465e-ac4f-03f5f988cb0f`
- **source:** onboarding
- **slug:** `albergo-vista-lago-brunate-brunate`
- **città:** Brunate
- **indirizzo:** Via Roma, 25, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-vista-lago-brunate-brunate
- **sito:** https://www.hotelvistalago.it/
- **Google Maps:** https://maps.google.com/?cid=154703680935388624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-vista-lago-brunate-brunate.it.html

### 5. Alle Vigne 5
- **id:** `e810de7a-3830-4fd4-9a5b-9683b441f171`
- **source:** onboarding
- **slug:** `alle-vigne-5-brunate`
- **città:** Brunate
- **indirizzo:** Via alle Vigne, 5, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alle-vigne-5-brunate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10143191605233315110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alle-vigne-5-brunate.it.html

### 6. Antica Dimora I Faggi di San Giorgio
- **id:** `133f1216-9243-425c-b9be-adef0b5d471f`
- **source:** onboarding
- **slug:** `antica-dimora-i-faggi-di-san-giorgio-brunate`
- **città:** Brunate
- **indirizzo:** Via alle Colme, 11, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-i-faggi-di-san-giorgio-brunate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5359767627545063350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-i-faggi-di-san-giorgio-brunate.it.html

### 7. B&B Brunate Kangucavallo
- **id:** `9d0dbe4d-94a7-4ae1-8ddf-c9b7448ed0bd`
- **source:** onboarding
- **slug:** `b-b-brunate-kangucavallo-brunate`
- **città:** Brunate
- **indirizzo:** Via Regonda, 2, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-brunate-kangucavallo-brunate
- **sito:** https://www.kangucavallo.eu/
- **Google Maps:** https://maps.google.com/?cid=2536848434360994476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-brunate-kangucavallo-brunate.it.html

### 8. B&B Villa al Sole
- **id:** `1127821b-c378-4c1f-90ac-56080e908aab`
- **source:** onboarding
- **slug:** `b-b-villa-al-sole-brunate`
- **città:** Brunate
- **indirizzo:** Via per Civiglio, 54, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-al-sole-brunate
- **sito:** http://www.lavillaalsole.com/
- **Google Maps:** https://maps.google.com/?cid=2391230702143313731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-al-sole-brunate.it.html

### 9. B&B Villa Mirandola
- **id:** `78a3f01f-6920-4b8b-8386-b85494dd9ddf`
- **source:** onboarding
- **slug:** `b-b-villa-mirandola-brunate`
- **città:** Brunate
- **indirizzo:** Via Mulattiera per S. Maurizio, 20, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-mirandola-brunate
- **sito:** https://villamirandola.it/
- **Google Maps:** https://maps.google.com/?cid=17211057068903585335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-mirandola-brunate.it.html

### 10. Baita Sorriso
- **id:** `11fcc488-8e74-488f-b7f5-80e369c3456d`
- **source:** onboarding
- **slug:** `baita-sorriso-brunate`
- **città:** Brunate
- **indirizzo:** 38, Via ai Piani, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baita-sorriso-brunate
- **sito:** http://www.baitasorriso.com/
- **Google Maps:** https://maps.google.com/?cid=18093100971385289895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baita-sorriso-brunate.it.html

### 11. Bellavista Boutique Hotel e Ristorante
- **id:** `243ef683-dd3a-437b-8101-ec09ac7b5f63`
- **source:** onboarding
- **slug:** `bellavista-boutique-hotel-e-ristorante-brunate`
- **città:** Brunate
- **indirizzo:** Piazza Bonacossa, 2, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellavista-boutique-hotel-e-ristorante-brunate
- **sito:** http://www.bellavistabrunate.com/
- **Google Maps:** https://maps.google.com/?cid=2830249115403645517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellavista-boutique-hotel-e-ristorante-brunate.it.html

### 12. Casa di Emanuele - B&B
- **id:** `62873aed-da74-44a4-a56f-877854cd5036`
- **source:** onboarding
- **slug:** `casa-di-emanuele-b-b-brunate`
- **città:** Brunate
- **indirizzo:** Via Monte Rosa, 26, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-emanuele-b-b-brunate
- **sito:** https://www.casadiemanuele.it/
- **Google Maps:** https://maps.google.com/?cid=13012746447209431483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-emanuele-b-b-brunate.it.html

### 13. Hotel Paradiso Como
- **id:** `5ee08324-d17e-4032-827b-8854c821a3b4`
- **source:** onboarding
- **slug:** `hotel-paradiso-como-brunate`
- **città:** Brunate
- **indirizzo:** Via Giacomo Scalini, 70, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paradiso-como-brunate
- **sito:** http://www.hotelparadisocomo.com/
- **Google Maps:** https://maps.google.com/?cid=4694409353956740444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paradiso-como-brunate.it.html

### 14. Laura B&B
- **id:** `72d3dc4a-f32a-4325-9f93-c90e8ce87d92`
- **source:** onboarding
- **slug:** `laura-b-b-brunate`
- **città:** Brunate
- **indirizzo:** Via Alessandro Volta, 40, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/laura-b-b-brunate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1867955107040471363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/laura-b-b-brunate.it.html

### 15. Locanda Volta
- **id:** `48503ef9-f8d1-4d8b-9a49-8171a4221cef`
- **source:** onboarding
- **slug:** `locanda-volta-brunate`
- **città:** Brunate
- **indirizzo:** Via Alessandro Volta, 40, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-volta-brunate
- **sito:** https://locanda-volta.italytour.top/
- **Google Maps:** https://maps.google.com/?cid=17489456053411830828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-volta-brunate.it.html

### 16. Nuvole Garden Hotel Lake Como
- **id:** `43ded8d7-0d66-4245-86aa-f27eb9b7b254`
- **source:** onboarding
- **slug:** `nuvole-garden-hotel-lake-como-brunate`
- **città:** Brunate
- **indirizzo:** Piazza Bonacossa, 12, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nuvole-garden-hotel-lake-como-brunate
- **sito:** https://www.nuvolegarden.com/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=16548717780289188901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nuvole-garden-hotel-lake-como-brunate.it.html

### 17. Relais Villino Rubini
- **id:** `48fcc914-7b3b-4f31-9416-b23c21aec6f2`
- **source:** onboarding
- **slug:** `relais-villino-rubini-brunate`
- **città:** Brunate
- **indirizzo:** Via Giacomo Scalini, 62, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-villino-rubini-brunate
- **sito:** https://www.villinorubini.com/
- **Google Maps:** https://maps.google.com/?cid=403879664901063287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-villino-rubini-brunate.it.html

### 18. Ristorante - Hotel Locanda Milano 1873
- **id:** `1cb0da77-702d-4434-8097-5f77c9a55582`
- **source:** onboarding
- **slug:** `ristorante-hotel-locanda-milano-1873-brunate`
- **città:** Brunate
- **indirizzo:** Via Alessandro Volta, 62, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-locanda-milano-1873-brunate
- **sito:** http://www.locandamilano.com/
- **Google Maps:** https://maps.google.com/?cid=1349559509783660171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-locanda-milano-1873-brunate.it.html

### 19. SunsetLake
- **id:** `09647275-0157-481f-897c-5a52d22217e7`
- **source:** onboarding
- **slug:** `sunsetlake-brunate`
- **città:** Brunate
- **indirizzo:** Via Parco Nidrino, 20, 22034 Brunate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sunsetlake-brunate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8249155132835012636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sunsetlake-brunate.it.html

### 20. Agriturismo Conte Brunello
- **id:** `ef069183-3248-4d73-8d1b-cf4053fafd51`
- **source:** onboarding
- **slug:** `agriturismo-conte-brunello-brunello`
- **città:** Brunello
- **indirizzo:** Via Panoramica, 13, 25087 Salò BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-conte-brunello-brunello
- **sito:** http://contebrunello.org/
- **Google Maps:** https://maps.google.com/?cid=12894812587201818880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-conte-brunello-brunello.it.html

### 21. Stay Hotel
- **id:** `10fc6baa-273d-4017-8273-2f5e5b0b77d8`
- **source:** onboarding
- **slug:** `stay-hotel-brunello`
- **città:** Brunello
- **indirizzo:** Via Gallarate, 2, 21020 Brunello VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stay-hotel-brunello
- **sito:** https://www.stay-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=6451208715918773415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stay-hotel-brunello.it.html

### 22. Agalma
- **id:** `5665e2f4-da8e-4523-b7b2-e2bde921c60f`
- **source:** onboarding
- **slug:** `agalma-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Centrale, 8, 39031 Brunico BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agalma-brunico-bruneck
- **sito:** https://agalmabrunico.com/
- **Google Maps:** https://maps.google.com/?cid=3482059877998615432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agalma-brunico-bruneck.it.html

### 23. Albergo Oberraut Ristorante
- **id:** `12d472b2-c220-4c0a-837d-ba0920eca6ee`
- **source:** onboarding
- **slug:** `albergo-oberraut-ristorante-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Ameto, 1, 39031 Brunico BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-oberraut-ristorante-brunico-bruneck
- **sito:** http://www.oberraut.it/
- **Google Maps:** https://maps.google.com/?cid=16635039352792230656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-oberraut-ristorante-brunico-bruneck.it.html

### 24. Aparthotel Panorama
- **id:** `37006421-3357-4579-a0ec-e1b3548f538b`
- **source:** onboarding
- **slug:** `aparthotel-panorama-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Gisse, 36, 39030 Gais BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aparthotel-panorama-brunico-bruneck
- **sito:** https://www.aparthotel-panorama.com/?utm_source=google&utm_medium=organic&utm_campaign=google_mybusiness
- **Google Maps:** https://maps.google.com/?cid=16429042332281640837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aparthotel-panorama-brunico-bruneck.it.html

### 25. B&B Apartment Obermair
- **id:** `41c6d7c1-b1c2-414c-bb6b-5e68716d1899`
- **source:** onboarding
- **slug:** `b-b-apartment-obermair-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via In der Sandgrube, 16, 39031 Riscone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-apartment-obermair-brunico-bruneck
- **sito:** https://www.obermair.biz/
- **Google Maps:** https://maps.google.com/?cid=5670944007348527756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-apartment-obermair-brunico-bruneck.it.html

### 26. B&B Niedermairhof
- **id:** `8f2a72df-2b8f-48f4-884a-0b472be42589`
- **source:** onboarding
- **slug:** `b-b-niedermairhof-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Duca Teodone, 1, 39031 Brunico BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-niedermairhof-brunico-bruneck
- **sito:** https://www.nmhof.it/
- **Google Maps:** https://maps.google.com/?cid=12370381174845872383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-niedermairhof-brunico-bruneck.it.html

### 27. Garni Hattlerhof B&B
- **id:** `1945eb67-b66e-48c2-b524-3f94ac0738b5`
- **source:** onboarding
- **slug:** `garni-hattlerhof-b-b-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Pipen, 2, 39031 Brunico BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-hattlerhof-b-b-brunico-bruneck
- **sito:** http://www.hattlerhof.com/
- **Google Maps:** https://maps.google.com/?cid=4997917172512735201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-hattlerhof-b-b-brunico-bruneck.it.html

### 28. Garni Schorneck
- **id:** `5b696aaa-fbc7-4fdd-9c3b-71c8c1e53498`
- **source:** onboarding
- **slug:** `garni-schorneck-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Funivia, 11/a, 39031 Riscone BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-schorneck-brunico-bruneck
- **sito:** https://www.schorneck.com/
- **Google Maps:** https://maps.google.com/?cid=14030565716228431581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-schorneck-brunico-bruneck.it.html

### 29. Hotel ANDER
- **id:** `43516153-75bb-49b9-94cf-38b83307c1fb`
- **source:** onboarding
- **slug:** `hotel-ander-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Campo Tures, 1, 39031 Brunico BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ander-brunico-bruneck
- **sito:** http://www.hotelander.com/
- **Google Maps:** https://maps.google.com/?cid=11953280696924513873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ander-brunico-bruneck.it.html

### 30. Hotel Bologna Brunico (BZ)
- **id:** `d5bd77e5-eb10-43fa-bf81-86c87931f7c9`
- **source:** onboarding
- **slug:** `hotel-bologna-brunico-bz-brunico-bruneck`
- **città:** Brunico/Bruneck
- **indirizzo:** Via Leonardo Da Vinci, 1, 39031 Brunico BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bologna-brunico-bz-brunico-bruneck
- **sito:** http://www.hotel-bologna.it/
- **Google Maps:** https://maps.google.com/?cid=14357613449014926352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bologna-brunico-bz-brunico-bruneck.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

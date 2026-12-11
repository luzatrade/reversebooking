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

## Batch 214 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Lake Front Hotel Brenzone
- **id:** `5a6c9d63-c78d-4f81-b9f3-137e4b12fde5`
- **source:** onboarding
- **slug:** `lake-front-hotel-brenzone-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via XX Settembre, 26, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lake-front-hotel-brenzone-brenzone-sul-garda
- **sito:** https://www.hotelbrenzone.eu/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=9945675689380244485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lake-front-hotel-brenzone-brenzone-sul-garda.it.html

### 2. Piccolo Hotel
- **id:** `5c58ff2a-bc44-497e-bd6a-213312446a42`
- **source:** onboarding
- **slug:** `piccolo-hotel-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via Lavesino, 12, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccolo-hotel-brenzone-sul-garda
- **sito:** https://www.piccolohotel.eu/
- **Google Maps:** https://maps.google.com/?cid=4781575859859236465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccolo-hotel-brenzone-sul-garda.it.html

### 3. Villa Isabella
- **id:** `7c969d62-9d2f-40d6-b9dc-7d061eba02a5`
- **source:** onboarding
- **slug:** `villa-isabella-brenzone-sul-garda`
- **città:** Brenzone sul Garda
- **indirizzo:** Via Vecchia, 10 Fraz. Assenza, 37010 Brenzone sul Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-isabella-brenzone-sul-garda
- **sito:** http://www.villaisabella.com/
- **Google Maps:** https://maps.google.com/?cid=17925689870476459060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-isabella-brenzone-sul-garda.it.html

### 4. B&B Stazione Don Camillo
- **id:** `70da06d9-050c-446a-b9d6-da1fb6c22478`
- **source:** onboarding
- **slug:** `b-b-stazione-don-camillo-brescello`
- **città:** Brescello
- **indirizzo:** Viale Venturini, 11, 42041 Brescello RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stazione-don-camillo-brescello
- **sito:** https://www.bbstazionedoncamillobrescello.com/
- **Google Maps:** https://maps.google.com/?cid=8925370327798015319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stazione-don-camillo-brescello.it.html

### 5. Hotel Brixellum
- **id:** `425566b3-65b2-4a76-a267-684f7764b942`
- **source:** onboarding
- **slug:** `hotel-brixellum-brescello`
- **città:** Brescello
- **indirizzo:** Via F. Cavallotti, 58, 42041 Brescello RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brixellum-brescello
- **sito:** https://brixellum.top/
- **Google Maps:** https://maps.google.com/?cid=9543185438168648434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brixellum-brescello.it.html

### 6. Hotel Don Camillo
- **id:** `304a3e6d-0515-46cf-8555-087289c32d84`
- **source:** onboarding
- **slug:** `hotel-don-camillo-brescello`
- **città:** Brescello
- **indirizzo:** Via Strada della Cisa, 60, 42041 Brescello RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-don-camillo-brescello
- **sito:** https://hoteldoncamillobrescello.top/
- **Google Maps:** https://maps.google.com/?cid=3808653759708667671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-don-camillo-brescello.it.html

### 7. La Casa all'ombra della Chiesa
- **id:** `0237c080-d834-4e21-99e5-40c926fddbae`
- **source:** onboarding
- **slug:** `la-casa-all-ombra-della-chiesa-brescello`
- **città:** Brescello
- **indirizzo:** Via M. Nizzoli, 42041 Brescello RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-all-ombra-della-chiesa-brescello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15723767486309167555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-all-ombra-della-chiesa-brescello.it.html

### 8. La Sosta fuori stazione B&B
- **id:** `840d40e1-8563-43e4-8157-3fb569f55cde`
- **source:** onboarding
- **slug:** `la-sosta-fuori-stazione-b-b-brescello`
- **città:** Brescello
- **indirizzo:** Viale Venturini, 12, 42041 Brescello RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sosta-fuori-stazione-b-b-brescello
- **sito:** http://www.lasosta-beb.it/
- **Google Maps:** https://maps.google.com/?cid=6560798760309712667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sosta-fuori-stazione-b-b-brescello.it.html

### 9. Agriturismo Fior di Pesco
- **id:** `b1576ddc-076b-4736-8ecb-b0cf850d2bba`
- **source:** onboarding
- **slug:** `agriturismo-fior-di-pesco-brescia`
- **città:** Brescia
- **indirizzo:** Via Pietro Capretti, 1, 25136 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fior-di-pesco-brescia
- **sito:** http://agriturismofiordipesco.it/
- **Google Maps:** https://maps.google.com/?cid=3564571872149163999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fior-di-pesco-brescia.it.html

### 10. Ai poeti
- **id:** `d0ecc271-c7ef-4629-86ec-aa07d9c0f90a`
- **source:** onboarding
- **slug:** `ai-poeti-brescia`
- **città:** Brescia
- **indirizzo:** Via G. Camozzi, 6, 25126 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-poeti-brescia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15062610098528828794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-poeti-brescia.it.html

### 11. Al Binario Brescia
- **id:** `281ec54a-0ced-4f30-969a-4b0f6c525550`
- **source:** onboarding
- **slug:** `al-binario-brescia-brescia`
- **città:** Brescia
- **indirizzo:** Via Giulio Togni, 16, 25122 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-binario-brescia-brescia
- **sito:** https://www.albinariobrescia.com/
- **Google Maps:** https://maps.google.com/?cid=10969805018008927636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-binario-brescia-brescia.it.html

### 12. Albergo La Svolta
- **id:** `675152bd-b0c9-49a3-bbff-d174545ecb72`
- **source:** onboarding
- **slug:** `albergo-la-svolta-brescia`
- **città:** Brescia
- **indirizzo:** Vicolo delle Nottole, 2, 25122 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-svolta-brescia
- **sito:** https://albergolasvolta.top/
- **Google Maps:** https://maps.google.com/?cid=10608617830818664120&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-svolta-brescia.it.html

### 13. Albergo Livio
- **id:** `7013f144-3147-47a3-86e0-9f115a96a2b4`
- **source:** onboarding
- **slug:** `albergo-livio-brescia`
- **città:** Brescia
- **indirizzo:** V. delle Bettole, 68, 25134 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-livio-brescia
- **sito:** https://tomrecommends.eu/livio-italy
- **Google Maps:** https://maps.google.com/?cid=8738391432648589466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-livio-brescia.it.html

### 14. Albergo Orologio
- **id:** `4fd17ccb-a377-4ac2-b49d-611bc1ddf2bd`
- **source:** onboarding
- **slug:** `albergo-orologio-brescia`
- **città:** Brescia
- **indirizzo:** Via Cesare Beccaria, 17, 25121 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-orologio-brescia
- **sito:** https://www.albergoorologio.it/
- **Google Maps:** https://maps.google.com/?cid=2789514791738607944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-orologio-brescia.it.html

### 15. Albergo Ristorante Risorgimento
- **id:** `ed1e7635-ab16-4163-902d-14b56220b4f0`
- **source:** onboarding
- **slug:** `albergo-ristorante-risorgimento-brescia`
- **città:** Brescia
- **indirizzo:** Via Triumplina, 238, 25136 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-risorgimento-brescia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12101314865912384596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-risorgimento-brescia.it.html

### 16. Antica Filanda
- **id:** `fa6d382d-48f6-4951-998f-74a2088835ce`
- **source:** onboarding
- **slug:** `antica-filanda-brescia`
- **città:** Brescia
- **indirizzo:** Via Filande, 34, 25125 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-filanda-brescia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10488100155373473207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-filanda-brescia.it.html

### 17. Atena Dolce Vita | Luxury Suites
- **id:** `ba859b08-ab44-4f6f-9c92-d205d10a8bd1`
- **source:** onboarding
- **slug:** `atena-dolce-vita-luxury-suites-brescia`
- **città:** Brescia
- **indirizzo:** Via Codignole, 52, 25124 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/atena-dolce-vita-luxury-suites-brescia
- **sito:** https://atenasuites.com/
- **Google Maps:** https://maps.google.com/?cid=16013553950929873015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/atena-dolce-vita-luxury-suites-brescia.it.html

### 18. B&B HOTEL Brescia
- **id:** `defbdd4b-588a-4d17-b0c8-743b05ec6f9f`
- **source:** onboarding
- **slug:** `b-b-hotel-brescia-brescia`
- **città:** Brescia
- **indirizzo:** Piazzale Cremona, 20, 25121 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-brescia-brescia
- **sito:** https://www.hotel-bb.com/it/hotel/brescia?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=16686976079776242272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-brescia-brescia.it.html

### 19. B&B Millefiori
- **id:** `594bf22e-9d24-49f4-937d-5a300199d616`
- **source:** onboarding
- **slug:** `b-b-millefiori-brescia`
- **città:** Brescia
- **indirizzo:** Via Contrada del mangano, 14, 25122 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-millefiori-brescia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5841040763984552341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-millefiori-brescia.it.html

### 20. B&B Vesta
- **id:** `d1065793-5bf3-4e54-9fa4-d7ac9127e689`
- **source:** onboarding
- **slug:** `b-b-vesta-brescia`
- **città:** Brescia
- **indirizzo:** Via Leonida Bissolati, 23, 25124 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vesta-brescia
- **sito:** http://bebvesta.it/
- **Google Maps:** https://maps.google.com/?cid=10504326938133363498&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vesta-brescia.it.html

### 21. Barbarino Casa Appartamento Vacanze
- **id:** `29e4b818-3984-494b-8178-9e29f5ee213b`
- **source:** onboarding
- **slug:** `barbarino-casa-appartamento-vacanze-brescia`
- **città:** Brescia
- **indirizzo:** Via S. Rocchino, 151, 25123 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/barbarino-casa-appartamento-vacanze-brescia
- **sito:** https://sites.google.com/view/barbarino/home?authuser=2
- **Google Maps:** https://maps.google.com/?cid=13087112521672175552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/barbarino-casa-appartamento-vacanze-brescia.it.html

### 22. Bed & Breakfast Corte dall'Era
- **id:** `f88739ab-d28e-43e4-bb57-007ac30efbe1`
- **source:** onboarding
- **slug:** `bed-breakfast-corte-dall-era-brescia`
- **città:** Brescia
- **indirizzo:** Via Milano, 96, 25126 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-corte-dall-era-brescia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5054008603768153864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-corte-dall-era-brescia.it.html

### 23. BED AND BREAKFAST CAPITOLIUMAD
- **id:** `1904843d-8aa9-42c7-a8a0-f7bf97ab8e2e`
- **source:** onboarding
- **slug:** `bed-and-breakfast-capitoliumad-brescia`
- **città:** Brescia
- **indirizzo:** Via dei Musei, 75, 25121 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-capitoliumad-brescia
- **sito:** http://www.capitoliumad.it/
- **Google Maps:** https://maps.google.com/?cid=884203335942639156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-capitoliumad-brescia.it.html

### 24. Bed And Breakfast la Terrazza
- **id:** `fdbc0f03-b6bd-48c0-8f8e-f7b73c8576fa`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-terrazza-brescia`
- **città:** Brescia
- **indirizzo:** Viale della Stazione, 33, 25122 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-terrazza-brescia
- **sito:** http://www.bresciabedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=14733817742014757395&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-terrazza-brescia.it.html

### 25. BiancaVilla B&B
- **id:** `7960a0f0-df67-465d-830f-4f92ed39872d`
- **source:** onboarding
- **slug:** `biancavilla-b-b-brescia`
- **città:** Brescia
- **indirizzo:** Via Fura, 108, 25125 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/biancavilla-b-b-brescia
- **sito:** https://www.facebook.com/Biancavilla.BB/?fref=ts
- **Google Maps:** https://maps.google.com/?cid=14780671393000549565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/biancavilla-b-b-brescia.it.html

### 26. Casa Marcolini Facella Fondazione Padre Marcolini
- **id:** `f968a947-7cf2-4c81-895a-f6f6b5e419d7`
- **source:** onboarding
- **slug:** `casa-marcolini-facella-fondazione-padre-marcolin-brescia`
- **città:** Brescia
- **indirizzo:** Via delle Grazzine, 14, 25128 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-marcolini-facella-fondazione-padre-marcolin-brescia
- **sito:** http://www.casamarcolinifacella.it/
- **Google Maps:** https://maps.google.com/?cid=12307857793488481675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-marcolini-facella-fondazione-padre-marcolin-brescia.it.html

### 27. Cascina Maggia
- **id:** `2501263f-55e3-47c8-a68e-45e72c98bf77`
- **source:** onboarding
- **slug:** `cascina-maggia-brescia`
- **città:** Brescia
- **indirizzo:** Via della Maggia, 3, 25124 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-maggia-brescia
- **sito:** https://sites.google.com/view/cascina-maggia-brescia/inicio
- **Google Maps:** https://maps.google.com/?cid=16987424627307519421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-maggia-brescia.it.html

### 28. Corte Novella Hotel & Residence
- **id:** `a7dbd2a5-122a-45b6-8ace-a56aeb84398d`
- **source:** onboarding
- **slug:** `corte-novella-hotel-residence-brescia`
- **città:** Brescia
- **indirizzo:** Via S. Martino della Battaglia, 16, 25121 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-novella-hotel-residence-brescia
- **sito:** https://www.cortenovella.it/
- **Google Maps:** https://maps.google.com/?cid=3772659347948201778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-novella-hotel-residence-brescia.it.html

### 29. Dimore Morelli Brescia
- **id:** `1dda95d2-de06-440f-8411-594674f57106`
- **source:** onboarding
- **slug:** `dimore-morelli-brescia-brescia`
- **città:** Brescia
- **indirizzo:** P.le Spedali Civili, 27, 25123 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimore-morelli-brescia-brescia
- **sito:** https://www.dimoremorelli.it/
- **Google Maps:** https://maps.google.com/?cid=14262564458565113003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimore-morelli-brescia-brescia.it.html

### 30. DoubleTree by Hilton Brescia
- **id:** `57a3d9b3-0ddf-4db0-8650-f70be76a626f`
- **source:** onboarding
- **slug:** `doubletree-by-hilton-brescia-brescia`
- **città:** Brescia
- **indirizzo:** Viale Europa, 45, 25133 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/doubletree-by-hilton-brescia-brescia
- **sito:** https://www.hilton.com/en/hotels/vrnbrdi-doubletree-brescia/?SEO_id=GMB-EMEA-DI-VRNBRDI
- **Google Maps:** https://maps.google.com/?cid=4853213935795202855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/doubletree-by-hilton-brescia-brescia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

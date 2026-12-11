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

## Batch 452 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Mya - soggiorno di lusso
- **id:** `791ed20d-a0f0-4d7f-ae51-a685c93ec587`
- **source:** onboarding
- **slug:** `mya-soggiorno-di-lusso-melendugno`
- **città:** Melendugno
- **indirizzo:** Via Borgagne, 45, 73026 Melendugno LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mya-soggiorno-di-lusso-melendugno
- **sito:** http://www.myawellness.it/
- **Google Maps:** https://maps.google.com/?cid=3948468742964770882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mya-soggiorno-di-lusso-melendugno.it.html

### 2. Salento Ada's House B&B
- **id:** `7df1c144-9cfb-4d5b-8d9f-910d97c6b0a3`
- **source:** onboarding
- **slug:** `salento-ada-s-house-b-b-melendugno`
- **città:** Melendugno
- **indirizzo:** Via Raffaello Sanzio, 10, 73026 Melendugno LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salento-ada-s-house-b-b-melendugno
- **sito:** http://www.salentoadashouse.it/
- **Google Maps:** https://maps.google.com/?cid=706624022517059536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salento-ada-s-house-b-b-melendugno.it.html

### 3. B&B Il Casale della Gioia
- **id:** `00027772-ca19-4851-89f7-8a02b2664604`
- **source:** onboarding
- **slug:** `b-b-il-casale-della-gioia-melfi`
- **città:** Melfi
- **indirizzo:** Contrada Cardinale, 85025 Melfi PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-casale-della-gioia-melfi
- **sito:** https://vacationrentalinspect.com/il-casale-della-gioia-italy
- **Google Maps:** https://maps.google.com/?cid=3632905114230587321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-casale-della-gioia-melfi.it.html

### 4. B&B White House
- **id:** `53924c54-3529-4ee5-90c1-223da1fa8455`
- **source:** onboarding
- **slug:** `b-b-white-house-melfi`
- **città:** Melfi
- **indirizzo:** Via Venezia, 1, 85025 Melfi PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-white-house-melfi
- **sito:** http://white-house-bnb-melfi.com.es/
- **Google Maps:** https://maps.google.com/?cid=5464663004338332927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-white-house-melfi.it.html

### 5. La Bella vista Castello
- **id:** `117fcb1d-5d21-4c1a-8fc4-dcb703a2a5a6`
- **source:** onboarding
- **slug:** `la-bella-vista-castello-melfi`
- **città:** Melfi
- **indirizzo:** Contrada Perrone, SP9 di Leonessa, 85025 Melfi PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bella-vista-castello-melfi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1693834042980349637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bella-vista-castello-melfi.it.html

### 6. Le stanze di Giulia
- **id:** `97a708cf-74cf-49e3-8c78-9f3d878b2207`
- **source:** onboarding
- **slug:** `le-stanze-di-giulia-aquilonia`
- **città:** Melfi
- **indirizzo:** Vico S. Biagio, 40, 85025 Melfi PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanze-di-giulia-aquilonia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2514904385742161926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanze-di-giulia-aquilonia.it.html

### 7. Masseria Spinale Wine Resort
- **id:** `e63d19a3-e7a1-4af5-86b7-53170ea8d4b6`
- **source:** onboarding
- **slug:** `masseria-spinale-wine-resort-candela`
- **città:** Melfi
- **indirizzo:** Contrada Camarda, 85025 Melfi PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-spinale-wine-resort-candela
- **sito:** https://www.masseriaspinale.it/
- **Google Maps:** https://maps.google.com/?cid=6546741889633318503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-spinale-wine-resort-candela.it.html

### 8. Amada Hotel Siracusa
- **id:** `d617cf4b-5367-46a4-b378-ae36aca9cc3d`
- **source:** onboarding
- **slug:** `amada-hotel-siracusa-melilli`
- **città:** Melilli
- **indirizzo:** Via Parma, 15, 96010 Città Giardino SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amada-hotel-siracusa-melilli
- **sito:** https://amadahotelsiracusa.com/
- **Google Maps:** https://maps.google.com/?cid=12911352744078138221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amada-hotel-siracusa-melilli.it.html

### 9. B&B MELIBLEO
- **id:** `2d513f31-77ec-4ed3-a19a-a06e02903a40`
- **source:** onboarding
- **slug:** `b-b-melibleo-melilli`
- **città:** Melilli
- **indirizzo:** Via Prazio, 9, 96010 Melilli SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-melibleo-melilli
- **sito:** https://bb-melibleo.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=956819810107268665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-melibleo-melilli.it.html

### 10. Città della Notte - hotel tra Catania e Siracusa, Sicily hotel, cinema multisala, teatro, sala congressi, discoteca.
- **id:** `ca0c8cef-7c98-4462-8dac-f3553a28d37d`
- **source:** onboarding
- **slug:** `citta-della-notte-hotel-tra-catania-e-siracusa-s-melilli`
- **città:** Melilli
- **indirizzo:** Strada provinciale 3, Bivio Augusta, Contrada Campana, 96010, 96010 Melilli SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/citta-della-notte-hotel-tra-catania-e-siracusa-s-melilli
- **sito:** http://www.cittadellanotte.com/
- **Google Maps:** https://maps.google.com/?cid=9651487991362848640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/citta-della-notte-hotel-tra-catania-e-siracusa-s-melilli.it.html

### 11. La Casa Dei Mori a Melilli
- **id:** `b2e2a50f-fa6a-49d1-b1a4-98295c2b0d91`
- **source:** onboarding
- **slug:** `la-casa-dei-mori-a-melilli-melilli`
- **città:** Melilli
- **indirizzo:** Via Iblea, 32, 96010 Melilli SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-mori-a-melilli-melilli
- **sito:** https://alistraveltips.com/la-casa-dei-mori-melilli1-italy
- **Google Maps:** https://maps.google.com/?cid=9152003427471364859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-mori-a-melilli-melilli.it.html

### 12. Venti di Brucoli
- **id:** `c5a760ca-f157-4248-954e-17f587fabeaf`
- **source:** onboarding
- **slug:** `venti-di-brucoli-melilli`
- **città:** Melilli
- **indirizzo:** Via Canale, 99, 96011 Brucoli SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/venti-di-brucoli-melilli
- **sito:** https://vacation-stays.com/venti-di-brucoli-italy
- **Google Maps:** https://maps.google.com/?cid=11439447044592779653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/venti-di-brucoli-melilli.it.html

### 13. Grand Hotel Balestrieri
- **id:** `1c3b5233-cea7-4909-950b-2ffe10e29072`
- **source:** onboarding
- **slug:** `grand-hotel-balestrieri-melissa`
- **città:** Melissa
- **indirizzo:** Via Litorale Nord, snc, 88814 Melissa KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-balestrieri-melissa
- **sito:** https://grandhotelbalestrieri.eu/?cs=goomaps
- **Google Maps:** https://maps.google.com/?cid=5476592975681883520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-balestrieri-melissa.it.html

### 14. Hotel Melissa - Ristorante Pizzeria Il Delfino
- **id:** `92d011ec-131c-480b-b641-3bedbb5a49d9`
- **source:** onboarding
- **slug:** `hotel-melissa-ristorante-pizzeria-il-delfino-melissa`
- **città:** Melissa
- **indirizzo:** Via Pontino, 40, 88814 Melissa KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-melissa-ristorante-pizzeria-il-delfino-melissa
- **sito:** http://www.hotelmelissa.com/
- **Google Maps:** https://maps.google.com/?cid=16462494724604433024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-melissa-ristorante-pizzeria-il-delfino-melissa.it.html

### 15. Mediterraneo bed and breakfast ed appartamenti
- **id:** `15220849-f4bc-4489-910f-3b42d4953031`
- **source:** onboarding
- **slug:** `mediterraneo-bed-and-breakfast-ed-appartamenti-melissa`
- **città:** Melissa
- **indirizzo:** Via Gattatico, 23, 88814 Melissa KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mediterraneo-bed-and-breakfast-ed-appartamenti-melissa
- **sito:** http://www.bebmediterraneo.it/
- **Google Maps:** https://maps.google.com/?cid=4084373220760364990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mediterraneo-bed-and-breakfast-ed-appartamenti-melissa.it.html

### 16. Casa Lerario
- **id:** `421d099c-5128-412d-bc30-cee2ec72caa0`
- **source:** onboarding
- **slug:** `casa-lerario-melizzano`
- **città:** Melizzano
- **indirizzo:** Contrada Laura, 6, 82030 Melizzano BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-lerario-melizzano
- **sito:** http://www.casalerario.it/
- **Google Maps:** https://maps.google.com/?cid=979933688554298743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-lerario-melizzano.it.html

### 17. B&B Marietta
- **id:** `05b44baf-f7f3-424f-bef4-c54d98c3ea69`
- **source:** onboarding
- **slug:** `b-b-marietta-melle`
- **città:** Melle
- **indirizzo:** Via Vecchia Castellar, 2, 12020 Melle CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-marietta-melle
- **sito:** https://bebmarietta.wixsite.com/home
- **Google Maps:** https://maps.google.com/?cid=16342626319586063238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-marietta-melle.it.html

### 18. Ostello Antagonisti
- **id:** `571a586e-021b-4335-bbe5-15c549648d71`
- **source:** onboarding
- **slug:** `ostello-antagonisti-melle`
- **città:** Melle
- **indirizzo:** Via Carrera, 3/a, 12020 Melle CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-antagonisti-melle
- **sito:** https://antagonistimelle.com/ostello
- **Google Maps:** https://maps.google.com/?cid=20992979418711671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-antagonisti-melle.it.html

### 19. Hotel Ristorante Baraglia
- **id:** `45661eff-1459-4710-95cd-5fee8c927984`
- **source:** onboarding
- **slug:** `hotel-ristorante-baraglia-mello`
- **città:** Mello
- **indirizzo:** Via Bondo, 8, 23010 Mello SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-baraglia-mello
- **sito:** http://www.hotelbaraglia.it/
- **Google Maps:** https://maps.google.com/?cid=8917646072991854350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-baraglia-mello.it.html

### 20. Hotel Visconti
- **id:** `45ef807b-af35-46dc-972d-4dbad2ddd291`
- **source:** onboarding
- **slug:** `hotel-visconti-melzo`
- **città:** Melzo
- **indirizzo:** Via C. Colombo, 3, 20066 Melzo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-visconti-melzo
- **sito:** http://www.hotelviscontimelzo.it/
- **Google Maps:** https://maps.google.com/?cid=16465124675268498996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-visconti-melzo.it.html

### 21. Il Topazio B&B
- **id:** `6004e7b7-eb05-4b9d-90a5-62b8bc9d0efe`
- **source:** onboarding
- **slug:** `il-topazio-b-b-caponago`
- **città:** Melzo
- **indirizzo:** Via Aldo Moro, 111, 20066 Melzo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-topazio-b-b-caponago
- **sito:** https://www.iltopaziomelzo.com/
- **Google Maps:** https://maps.google.com/?cid=18439459805250037254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-topazio-b-b-caponago.it.html

### 22. La Mansarda B&B
- **id:** `921ca988-f705-4f5f-a209-484f395c861a`
- **source:** onboarding
- **slug:** `la-mansarda-b-b-boffalora-d-adda`
- **città:** Melzo
- **indirizzo:** Via Sant'Antonio, 5, 20066 Melzo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-mansarda-b-b-boffalora-d-adda
- **sito:** https://www.bebmelzo.com/it/camera/la-mansarda?info[arrival_date]=31/01/2025&info[departure_date]=02/02/2025&info[total_adult]=2
- **Google Maps:** https://maps.google.com/?cid=6980479587660386527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-mansarda-b-b-boffalora-d-adda.it.html

### 23. Società Agricola Oriolo
- **id:** `1f68ea11-50a3-4aa7-9e92-7ab6dc04c458`
- **source:** onboarding
- **slug:** `societa-agricola-oriolo-melzo`
- **città:** Melzo
- **indirizzo:** Via Quattro Vie, 16, 20066 Melzo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/societa-agricola-oriolo-melzo
- **sito:** http://www.agricolaoriolo.com/
- **Google Maps:** https://maps.google.com/?cid=12655575280196186749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/societa-agricola-oriolo-melzo.it.html

### 24. Albergo Ristorante Il Vapore
- **id:** `5848e629-8030-4f6b-a550-33f014320eb2`
- **source:** onboarding
- **slug:** `albergo-ristorante-il-vapore-menaggio`
- **città:** Menaggio
- **indirizzo:** Piazza Tommaso Grossi, 3, 22017 Menaggio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-il-vapore-menaggio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11559679119420981968&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-il-vapore-menaggio.it.html

### 25. B&B A Casa di Anna
- **id:** `a1ed9555-c2bd-4413-850d-62c558410e1c`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-anna-menaggio`
- **città:** Menaggio
- **indirizzo:** Via L. Cadorna, 9, 22017 Menaggio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-anna-menaggio
- **sito:** http://acasadianna.jimdofree.com/
- **Google Maps:** https://maps.google.com/?cid=12215392838404235350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-anna-menaggio.it.html

### 26. B&B Balcone Fiorito
- **id:** `cdc89049-32f4-4765-a506-8658c9d53999`
- **source:** onboarding
- **slug:** `b-b-balcone-fiorito-menaggio`
- **città:** Menaggio
- **indirizzo:** Via A. Wyatt, 26, 22017 Menaggio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-balcone-fiorito-menaggio
- **sito:** http://www.bbbalconefiorito.it/
- **Google Maps:** https://maps.google.com/?cid=9094420921980974156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-balcone-fiorito-menaggio.it.html

### 27. B&B By Lussy
- **id:** `e32f5cc6-9d2d-4e7f-a673-6c8bc6821dc2`
- **source:** onboarding
- **slug:** `b-b-by-lussy-menaggio`
- **città:** Menaggio
- **indirizzo:** Via per la Grona, 69, 22017 Menaggio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-by-lussy-menaggio
- **sito:** https://samanthastraveltips.com/b-amp-b-by-lussy-camera-verde-italy
- **Google Maps:** https://maps.google.com/?cid=856054564427828205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-by-lussy-menaggio.it.html

### 28. Garden Rooms
- **id:** `ef88174d-9de3-420a-a80d-9ba282bbc591`
- **source:** onboarding
- **slug:** `garden-rooms-menaggio`
- **città:** Menaggio
- **indirizzo:** Via Armando Diaz, 30, 22017 Menaggio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-rooms-menaggio
- **sito:** http://www.gardenroomsmenaggio.it/
- **Google Maps:** https://maps.google.com/?cid=3625910136060256790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-rooms-menaggio.it.html

### 29. Hotel Bellavista
- **id:** `51fd2b05-2ca5-46c8-b599-9e8d89c938ef`
- **source:** onboarding
- **slug:** `hotel-bellavista-menaggio`
- **città:** Menaggio
- **indirizzo:** Via IV Novembre, 21, 22017 Menaggio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bellavista-menaggio
- **sito:** http://www.hotel-bellavista.org/
- **Google Maps:** https://maps.google.com/?cid=16607578632076596672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bellavista-menaggio.it.html

### 30. Hotel Loveno 2 stars
- **id:** `014182bf-7998-46e2-b937-72cc7aa77af9`
- **source:** onboarding
- **slug:** `hotel-loveno-2-stars-menaggio`
- **città:** Menaggio
- **indirizzo:** Via N. Sauro, 55, 22017 Menaggio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-loveno-2-stars-menaggio
- **sito:** https://hotellovenolakecomoitaly.com/
- **Google Maps:** https://maps.google.com/?cid=3424812439727713151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-loveno-2-stars-menaggio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

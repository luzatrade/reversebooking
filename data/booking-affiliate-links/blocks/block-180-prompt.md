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

## Batch 180 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Il Borgo Di Pegui
- **id:** `0f6574d6-f42b-4f53-a266-15566a94b1f1`
- **source:** onboarding
- **slug:** `il-borgo-di-pegui-bolano`
- **città:** Bolano
- **indirizzo:** Frazione Pegui, 23, 19020 Calice al Cornoviglio SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-di-pegui-bolano
- **sito:** https://www.booking.com/hotel/it/il-borgo-di-pegui.html?aid=7954519&label=bedbreakfasthtl
- **Google Maps:** https://maps.google.com/?cid=16335788008181446567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-di-pegui-bolano.it.html

### 2. Relax nella natura
- **id:** `35383e26-ac5c-41c1-b525-b5a9e9b913b3`
- **source:** onboarding
- **slug:** `relax-nella-natura-bolano`
- **città:** Bolano
- **indirizzo:** Via Lavaggia, 8, 19020 Bolano SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relax-nella-natura-bolano
- **sito:** https://www.youtube.com/watch?v=zrLNYgFA5lk
- **Google Maps:** https://maps.google.com/?cid=15116953126042531385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relax-nella-natura-bolano.it.html

### 3. Residence Monte Bello
- **id:** `95b0ca5f-d71b-44f0-abe6-bb8510398aa7`
- **source:** onboarding
- **slug:** `residence-monte-bello-bolano`
- **città:** Bolano
- **indirizzo:** via Monte Bello di Fondo, 19020 Bolano SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-monte-bello-bolano
- **sito:** http://www.residencemontebello.it/
- **Google Maps:** https://maps.google.com/?cid=4865070781736147921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-monte-bello-bolano.it.html

### 4. Villa Altar
- **id:** `1fb51cbc-dd35-48a2-9623-01124c9d405a`
- **source:** onboarding
- **slug:** `villa-altar-bolano`
- **città:** Bolano
- **indirizzo:** Via Nuova, 26, 19020 Bolano SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-altar-bolano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3956759853351465902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-altar-bolano.it.html

### 5. Casa Gaia - CIN IT016084C2RJ6U6TQH
- **id:** `f2afa46d-23c3-433f-a15a-aac736a19d80`
- **source:** onboarding
- **slug:** `casa-gaia-cin-it016084c2rj6u6tqh-bolgare`
- **città:** Bolgare
- **indirizzo:** Via Rasetto, 6, 24060 Costa di Mezzate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-gaia-cin-it016084c2rj6u6tqh-bolgare
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2017156355001741872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-gaia-cin-it016084c2rj6u6tqh-bolgare.it.html

### 6. Fish Art Restaurant
- **id:** `fc826e65-4b1f-4bd4-8048-a022573c5868`
- **source:** onboarding
- **slug:** `fish-art-restaurant-arese`
- **città:** Bollate
- **indirizzo:** Via Milano, 40, 20021 Bollate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fish-art-restaurant-arese
- **sito:** https://dngfishart.wixsite.com/bollate
- **Google Maps:** https://maps.google.com/?cid=5130832969770592428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fish-art-restaurant-arese.it.html

### 7. Hotel bulà
- **id:** `5d119d14-409d-41e2-a748-78b85ee670b8`
- **source:** onboarding
- **slug:** `hotel-bula-bollate`
- **città:** Bollate
- **indirizzo:** Via Caduti Bollatesi, Via XI Febbraio, 38, 20021 Bollate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bula-bollate
- **sito:** http://hotelbula.it/
- **Google Maps:** https://maps.google.com/?cid=11987577282031792806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bula-bollate.it.html

### 8. Hotel La Torretta
- **id:** `c5463f1c-777b-4bff-a06b-e1ce5bcc1dcb`
- **source:** onboarding
- **slug:** `hotel-la-torretta-arese`
- **città:** Bollate
- **indirizzo:** Via Trento, 111, 20021 Bollate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-torretta-arese
- **sito:** http://www.hotellatorretta.it/
- **Google Maps:** https://maps.google.com/?cid=12211471939930162353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-torretta-arese.it.html

### 9. Hotel Ristorante Pizzeria Al Mulino
- **id:** `6e496d9e-5a11-40c1-95af-41d03304ba34`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-al-mulino-arese`
- **città:** Bollate
- **indirizzo:** Via Repubblica, 75, 20021 Bollate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-al-mulino-arese
- **sito:** http://hotel-ristorante-al-mulino.eatbu.com/
- **Google Maps:** https://maps.google.com/?cid=4164174208764726730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-al-mulino-arese.it.html

### 10. 7 Lakes - Aparthotel Rta
- **id:** `0f5452aa-b94b-44a5-93fa-d8c7a283d36a`
- **source:** onboarding
- **slug:** `7-lakes-aparthotel-rta-bollengo`
- **città:** Bollengo
- **indirizzo:** Strada Statale del Lago di Viverone, 24, 10010 Germanina TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/7-lakes-aparthotel-rta-bollengo
- **sito:** https://www.7lakes.it/
- **Google Maps:** https://maps.google.com/?cid=6674182491528132315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/7-lakes-aparthotel-rta-bollengo.it.html

### 11. B&B Antiche Pietre
- **id:** `5ead4602-1f3d-4260-b1c5-3c240a8ab632`
- **source:** onboarding
- **slug:** `b-b-antiche-pietre-alice-castello`
- **città:** Bollengo
- **indirizzo:** Via Castello, 18, 10012 Bollengo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antiche-pietre-alice-castello
- **sito:** https://www.bbantichepietre.it/
- **Google Maps:** https://maps.google.com/?cid=204706306592591157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antiche-pietre-alice-castello.it.html

### 12. B&B La Pausa - B&B economico del pellegrino sulla Via Francigena, vicino la Serra Morenica di Ivrea
- **id:** `9bad9953-792a-41a4-a032-351b1ddf4e93`
- **source:** onboarding
- **slug:** `b-b-la-pausa-b-b-economico-del-pellegrino-sulla-bollengo`
- **città:** Bollengo
- **indirizzo:** Via G. Cossavella, 54A, 10012 Bollengo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-pausa-b-b-economico-del-pellegrino-sulla-bollengo
- **sito:** http://www.bed-and-breakfast.it/pagina.cfm?id=28141&idregione=12
- **Google Maps:** https://maps.google.com/?cid=16977402492639350780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-pausa-b-b-economico-del-pellegrino-sulla-bollengo.it.html

### 13. 051 Room & Breakfast
- **id:** `c279beb3-fa5d-429e-88d7-81bba04b0b7e`
- **source:** onboarding
- **slug:** `051-room-breakfast-bologna`
- **città:** Bologna
- **indirizzo:** Via S. Vitale, 4, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/051-room-breakfast-bologna
- **sito:** https://www.h2cb.com/
- **Google Maps:** https://maps.google.com/?cid=8934197454830674700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/051-room-breakfast-bologna.it.html

### 14. 4 Star Bologna - Suite SPA, Rooms & Apartments - Self Check-in
- **id:** `fc9bead0-84b4-40c5-887e-5b2cc08c351c`
- **source:** onboarding
- **slug:** `4-star-bologna-suite-spa-rooms-apartments-self-c-bologna`
- **città:** Bologna
- **indirizzo:** Viale Angelo Masini, 20, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/4-star-bologna-suite-spa-rooms-apartments-self-c-bologna
- **sito:** https://www.4starbologna.com/
- **Google Maps:** https://maps.google.com/?cid=3560375135465624348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/4-star-bologna-suite-spa-rooms-apartments-self-c-bologna.it.html

### 15. A casa di Giotto
- **id:** `da0d8a83-8b90-42d9-886b-e7e2d2bc35c0`
- **source:** onboarding
- **slug:** `a-casa-di-giotto-bologna`
- **città:** Bologna
- **indirizzo:** Via Don Luigi Sturzo, 43, 40135 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-giotto-bologna
- **sito:** https://www.hotelsitalian.com/a-casa-di-giotto/
- **Google Maps:** https://maps.google.com/?cid=5437109638979724690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-giotto-bologna.it.html

### 16. affittacamere Borgonuovo
- **id:** `d1d4f34e-b50c-4684-8e5c-67a9ffe18f35`
- **source:** onboarding
- **slug:** `affittacamere-borgonuovo-bologna`
- **città:** Bologna
- **indirizzo:** Via Borgonuovo, 9, 40123 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-borgonuovo-bologna
- **sito:** https://beb.it/affittacamereborgonuovo
- **Google Maps:** https://maps.google.com/?cid=15331792731264809277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-borgonuovo-bologna.it.html

### 17. Affittacamere San Felice 135
- **id:** `8004118a-38b6-46ed-8358-9b86ce75e887`
- **source:** onboarding
- **slug:** `affittacamere-san-felice-135-bologna`
- **città:** Bologna
- **indirizzo:** Via S. Felice, 135/2, 40122 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-san-felice-135-bologna
- **sito:** http://www.sanfelice135.it/
- **Google Maps:** https://maps.google.com/?cid=12316558318339375725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-san-felice-135-bologna.it.html

### 18. Affitti Brevi Bologna
- **id:** `2cc5fe9b-f1cc-454a-8a4f-a6cc8081b7de`
- **source:** onboarding
- **slug:** `affitti-brevi-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Via Marsala, 23, 40126 Bologna BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affitti-brevi-bologna-bologna
- **sito:** https://www.bedandbreakfastbologna.net/
- **Google Maps:** https://maps.google.com/?cid=5834671191172398040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affitti-brevi-bologna-bologna.it.html

### 19. Agriturismo Ben Ti Voglio
- **id:** `78aae87f-ec08-40cc-8277-e35f0bd8a2a1`
- **source:** onboarding
- **slug:** `agriturismo-ben-ti-voglio-bologna`
- **città:** Bologna
- **indirizzo:** Località Castell'Arienti, 5, 40141 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ben-ti-voglio-bologna
- **sito:** https://agriturismobentivoglio.it/
- **Google Maps:** https://maps.google.com/?cid=5398304372930504657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ben-ti-voglio-bologna.it.html

### 20. Albergo Centrale Bologna
- **id:** `7b8ade01-38a3-42db-aea7-fc21a2c6c285`
- **source:** onboarding
- **slug:** `albergo-centrale-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Vicolo Cattani, 7, 40126 Bologna BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-centrale-bologna-bologna
- **sito:** http://www.albergocentralebologna.it/
- **Google Maps:** https://maps.google.com/?cid=2653699908205496156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-centrale-bologna-bologna.it.html

### 21. Albergo delle Drapperie
- **id:** `cdcc9b90-d63f-477b-9e66-c84b705e0e1d`
- **source:** onboarding
- **slug:** `albergo-delle-drapperie-bologna`
- **città:** Bologna
- **indirizzo:** Via Drapperie, 5, 40124 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-delle-drapperie-bologna
- **sito:** https://www.albergodrapperie.com/
- **Google Maps:** https://maps.google.com/?cid=11884300929787044911&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-delle-drapperie-bologna.it.html

### 22. Albergo Garisenda
- **id:** `ad83c719-b3f4-498f-8f8f-0f050e09192e`
- **source:** onboarding
- **slug:** `albergo-garisenda-bologna`
- **città:** Bologna
- **indirizzo:** Galleria del Leone, 1, 40125 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-garisenda-bologna
- **sito:** http://www.albergogarisenda.com/
- **Google Maps:** https://maps.google.com/?cid=10759746882621050629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-garisenda-bologna.it.html

### 23. Albergo Rossini 1936 Small & Charming
- **id:** `97d6752c-6a80-4a44-a59f-c4883529edb5`
- **source:** onboarding
- **slug:** `albergo-rossini-1936-small-charming-bologna`
- **città:** Bologna
- **indirizzo:** Via dei Bibiena, 11, 40126 Bologna BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-rossini-1936-small-charming-bologna
- **sito:** http://www.albergorossini.com/
- **Google Maps:** https://maps.google.com/?cid=12469740868218603878&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-rossini-1936-small-charming-bologna.it.html

### 24. Albergo San Vitale
- **id:** `62be5d7a-9cc1-476b-909e-b29d50c05303`
- **source:** onboarding
- **slug:** `albergo-san-vitale-bologna`
- **città:** Bologna
- **indirizzo:** Via S. Vitale, 94, 40125 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-san-vitale-bologna
- **sito:** http://www.albergosanvitale.com/
- **Google Maps:** https://maps.google.com/?cid=18401993871594160418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-san-vitale-bologna.it.html

### 25. Amatì Design Hotel con Centro Congressi a Bologna
- **id:** `e5a89552-b74f-4b64-9285-7b223dfbd620`
- **source:** onboarding
- **slug:** `amati-design-hotel-con-centro-congressi-a-bologn-bologna`
- **città:** Bologna
- **indirizzo:** Via Rigosa, 14 Zola Predosa, 40069 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amati-design-hotel-con-centro-congressi-a-bologn-bologna
- **sito:** http://www.amatidesignhotel.it/
- **Google Maps:** https://maps.google.com/?cid=14281154136340942382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amati-design-hotel-con-centro-congressi-a-bologn-bologna.it.html

### 26. Astoria Deluxe Rooms
- **id:** `9f709985-3263-470b-ba55-02179fecc383`
- **source:** onboarding
- **slug:** `astoria-deluxe-rooms-bologna`
- **città:** Bologna
- **indirizzo:** Via Cesare Boldrini, 18, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/astoria-deluxe-rooms-bologna
- **sito:** https://www.astoria.bo.it/struttura_category/astoria-deluxe-rooms/
- **Google Maps:** https://maps.google.com/?cid=5870146310444069041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/astoria-deluxe-rooms-bologna.it.html

### 27. Astoria Hotel
- **id:** `34ecb2cc-086e-46dc-948a-9bd6bd23b001`
- **source:** onboarding
- **slug:** `astoria-hotel-bologna`
- **città:** Bologna
- **indirizzo:** Via Fratelli Rosselli, 14, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/astoria-hotel-bologna
- **sito:** http://www.astoria.bo.it/
- **Google Maps:** https://maps.google.com/?cid=11788541237198377478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/astoria-hotel-bologna.it.html

### 28. B&B AlbertaD
- **id:** `fe743f44-1c6f-4303-89ac-d9332c85f33f`
- **source:** onboarding
- **slug:** `b-b-albertad-bologna`
- **città:** Bologna
- **indirizzo:** Via Sant'Isaia, 58, 40123 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-albertad-bologna
- **sito:** http://www.albertadbedandbreakfast.com/
- **Google Maps:** https://maps.google.com/?cid=8021920107936027996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-albertad-bologna.it.html

### 29. B&B Amendola16
- **id:** `f32ec160-ffa5-450d-86d4-73a46212d710`
- **source:** onboarding
- **slug:** `b-b-amendola16-bologna`
- **città:** Bologna
- **indirizzo:** Via Giovanni Amendola, 16, 40121 Bologna BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-amendola16-bologna
- **sito:** https://amendola16.it/
- **Google Maps:** https://maps.google.com/?cid=16832530641661361531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-amendola16-bologna.it.html

### 30. b&b Casa Elide
- **id:** `afbd0e55-969e-41b3-ad70-65ea1827c92b`
- **source:** onboarding
- **slug:** `b-b-casa-elide-bologna`
- **città:** Bologna
- **indirizzo:** Via Irnerio, 35, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-elide-bologna
- **sito:** https://www.bbdielide.it/
- **Google Maps:** https://maps.google.com/?cid=11581873509578765835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-elide-bologna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 268 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&BVillaMariaTrefontane(TP)
- **id:** `1e9d9486-c563-4e9c-b6dc-0caa4d7d634d`
- **source:** onboarding
- **slug:** `b-bvillamariatrefontane-tp-campobello-di-mazara`
- **città:** Campobello di Mazara
- **indirizzo:** Via Piemonte, Via 140 Est, 10, 91021 Tre Fontane TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-bvillamariatrefontane-tp-campobello-di-mazara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10792963435576760843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-bvillamariatrefontane-tp-campobello-di-mazara.it.html

### 2. casa Bon Bon
- **id:** `0debdf5f-f65b-40f8-8a82-9b7a7c631084`
- **source:** onboarding
- **slug:** `casa-bon-bon-campobello-di-mazara`
- **città:** Campobello di Mazara
- **indirizzo:** Via 50, n° 8, 91022 Triscina TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-bon-bon-campobello-di-mazara
- **sito:** https://bonbonsicilia-erpum.wordpress.com/?_gl=1*xlytd7*_gcl_au*OTE2ODg4MzA0LjE3NjA5NjQzODAuMTg0MTgyMTMzNy4xNzYxMDU1NzU2LjE3NjEwNTU3NTg.
- **Google Maps:** https://maps.google.com/?cid=18153701538230515490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-bon-bon-campobello-di-mazara.it.html

### 3. Hotel Admeto
- **id:** `add7f4eb-41a2-48de-ad72-70b0888766c5`
- **source:** onboarding
- **slug:** `hotel-admeto-campobello-di-mazara`
- **città:** Campobello di Mazara
- **indirizzo:** Via Palinuro, 3, 91022 Marinella TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-admeto-campobello-di-mazara
- **sito:** http://www.hoteladmeto.it/
- **Google Maps:** https://maps.google.com/?cid=4772209753699642140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-admeto-campobello-di-mazara.it.html

### 4. Hotel Club Ramuxara
- **id:** `9913027e-24b6-4fe6-9ae4-2b531ea8ecdc`
- **source:** onboarding
- **slug:** `hotel-club-ramuxara-campobello-di-mazara`
- **città:** Campobello di Mazara
- **indirizzo:** Via Tonnara Fontana, 180, 91021 Campobello di Mazara TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-club-ramuxara-campobello-di-mazara
- **sito:** http://www.zahiraresort.it/
- **Google Maps:** https://maps.google.com/?cid=1353619649247889562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-club-ramuxara-campobello-di-mazara.it.html

### 5. Hotel La Rosa
- **id:** `f361c96d-27ce-4b9d-b017-824129756bbf`
- **source:** onboarding
- **slug:** `hotel-la-rosa-campobello-di-mazara`
- **città:** Campobello di Mazara
- **indirizzo:** Via Pigafetta, 2, 91022 Marinella TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-rosa-campobello-di-mazara
- **sito:** https://larosahotel.eu/
- **Google Maps:** https://maps.google.com/?cid=1875819047110697823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-rosa-campobello-di-mazara.it.html

### 6. Hotel Miramare Garzia - Albergo vista mare, Parco Archeologico Selinunte, Castelvetrano Trapani Sicilia
- **id:** `4f4bdd14-2ffe-4fa9-a7c0-1f4f5e0aa8c2`
- **source:** onboarding
- **slug:** `hotel-miramare-garzia-albergo-vista-mare-parco-a-campobello-di-mazara`
- **città:** Campobello di Mazara
- **indirizzo:** Via Pigafetta, 2, 91022 Selinunte, Castelvetrano TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramare-garzia-albergo-vista-mare-parco-a-campobello-di-mazara
- **sito:** https://www.hotelmiramaregarzia.it/?utm_source=google&utm_medium=wix_google_business_profile&utm_campaign=10199604321011489648
- **Google Maps:** https://maps.google.com/?cid=16313111920037114190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramare-garzia-albergo-vista-mare-parco-a-campobello-di-mazara.it.html

### 7. La Terrazza Sul Mar Mediterraneo
- **id:** `9e060716-caa6-46f6-86c3-14f56179fff1`
- **source:** onboarding
- **slug:** `la-terrazza-sul-mar-mediterraneo-campobello-di-mazara`
- **città:** Campobello di Mazara
- **indirizzo:** Via degli Argonauti, 24, 91022 Marinella TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-sul-mar-mediterraneo-campobello-di-mazara
- **sito:** https://staid-hotel.eu/apartment-gli-argonauti-di-selinunte-italy
- **Google Maps:** https://maps.google.com/?cid=13959252872123500421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-sul-mar-mediterraneo-campobello-di-mazara.it.html

### 8. Mangia's Selinunte Resort
- **id:** `cdb94167-217b-4fbd-8d11-2241a11a17bd`
- **source:** onboarding
- **slug:** `mangia-s-selinunte-resort-campobello-di-mazara`
- **città:** Campobello di Mazara
- **indirizzo:** Contrada Belice di Mare, 91022 Selinunte TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mangia-s-selinunte-resort-campobello-di-mazara
- **sito:** https://www.mangias.com/it/resort/mangias-selinunte-resort-sicily?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=gbp
- **Google Maps:** https://maps.google.com/?cid=6128297300444592912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mangia-s-selinunte-resort-campobello-di-mazara.it.html

### 9. Selinunte Boutique Hotel
- **id:** `878073a2-d54a-4bc6-a3ce-ceefc458bfd1`
- **source:** onboarding
- **slug:** `selinunte-boutique-hotel-campobello-di-mazara`
- **città:** Campobello di Mazara
- **indirizzo:** Via Giovanni Caboto, 118, 91022 Marinella TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/selinunte-boutique-hotel-campobello-di-mazara
- **sito:** https://selinunteboutiquehotel.it/
- **Google Maps:** https://maps.google.com/?cid=572895139214018043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/selinunte-boutique-hotel-campobello-di-mazara.it.html

### 10. Villa Medusa - Camper Sicilia
- **id:** `ee2bf7e8-020d-4fff-ad2a-7583eefc08d1`
- **source:** onboarding
- **slug:** `villa-medusa-camper-sicilia-campobello-di-mazara`
- **città:** Campobello di Mazara
- **indirizzo:** Bosco Vecchio, 1/2, 91021 Campobello di Mazara TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-medusa-camper-sicilia-campobello-di-mazara
- **sito:** https://camper-sicilia.com/
- **Google Maps:** https://maps.google.com/?cid=17519739493156724563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-medusa-camper-sicilia-campobello-di-mazara.it.html

### 11. Wind Resort
- **id:** `9923d70a-1b36-4916-90bd-f5f9362492b9`
- **source:** onboarding
- **slug:** `wind-resort-campobello-di-mazara`
- **città:** Campobello di Mazara
- **indirizzo:** Contrada Puzziteddu, 91021 Campobello di Mazara TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wind-resort-campobello-di-mazara
- **sito:** https://www.windresort.it/
- **Google Maps:** https://maps.google.com/?cid=10097683511809997319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wind-resort-campobello-di-mazara.it.html

### 12. Zahira Resort
- **id:** `b5f97870-9172-40f2-b083-eab887edd80c`
- **source:** onboarding
- **slug:** `zahira-resort-campobello-di-mazara`
- **città:** Campobello di Mazara
- **indirizzo:** Via Tonnara Fontana, 180, 91021 Campobello di Mazara TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zahira-resort-campobello-di-mazara
- **sito:** http://www.zahiraresort.it/
- **Google Maps:** https://maps.google.com/?cid=6678869609906027594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zahira-resort-campobello-di-mazara.it.html

### 13. Hotel Lo Sciatore
- **id:** `74259238-ec68-4fe7-b5e4-5220c4636ab5`
- **source:** onboarding
- **slug:** `hotel-lo-sciatore-campochiaro`
- **città:** Campochiaro
- **indirizzo:** KM 388, KM 388,71, 86027 Campitello Matese CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lo-sciatore-campochiaro
- **sito:** http://www.hotellosciatore.eu/
- **Google Maps:** https://maps.google.com/?cid=8490218987749985656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lo-sciatore-campochiaro.it.html

### 14. Hotel Miletto & Spa
- **id:** `1d7de199-3408-455e-848e-d743ec39d27e`
- **source:** onboarding
- **slug:** `hotel-miletto-spa-campochiaro`
- **città:** Campochiaro
- **indirizzo:** Via, 86027 Campitello Matese CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miletto-spa-campochiaro
- **sito:** https://www.hotelmiletto.it/
- **Google Maps:** https://maps.google.com/?cid=13395146112701708417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miletto-spa-campochiaro.it.html

### 15. Alla Casa dei Nonni
- **id:** `3dc24100-09fd-4eea-a71f-714248e5a6cd`
- **source:** onboarding
- **slug:** `alla-casa-dei-nonni-campodarsego`
- **città:** Campodarsego
- **indirizzo:** Via Rossignolo, 29, 35011 Campodarsego PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-casa-dei-nonni-campodarsego
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3405047968394408485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-casa-dei-nonni-campodarsego.it.html

### 16. Hotel Ariston
- **id:** `c1d84a42-dc54-4649-a524-055a6250ef1b`
- **source:** onboarding
- **slug:** `hotel-ariston-campodarsego`
- **città:** Campodarsego
- **indirizzo:** Via Antoniana, 230, 35011 Campodarsego PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ariston-campodarsego
- **sito:** http://www.hotel-ariston.com/
- **Google Maps:** https://maps.google.com/?cid=221528905337695662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ariston-campodarsego.it.html

### 17. Rosalimone B&B
- **id:** `1d190c92-1381-4f50-96e6-971ea3aa14cf`
- **source:** onboarding
- **slug:** `rosalimone-b-b-campodarsego`
- **città:** Campodarsego
- **indirizzo:** Via P. Massimiliano Kolbe, 38, 35011 Campodarsego PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosalimone-b-b-campodarsego
- **sito:** http://www.rosalimone.it/
- **Google Maps:** https://maps.google.com/?cid=9317842152781106004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosalimone-b-b-campodarsego.it.html

### 18. Agritur Agrihouse - Val di Non, Trentino
- **id:** `9249a592-e88e-4fd2-a1ea-68b1adf527e5`
- **source:** onboarding
- **slug:** `agritur-agrihouse-val-di-non-trentino-campodenno`
- **città:** Campodenno
- **indirizzo:** Vicolo della Rotonda, 3, 38010 Campodenno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-agrihouse-val-di-non-trentino-campodenno
- **sito:** https://www.airbnb.it/rooms/4636190?adults=1&children=0&infants=0&check_in=2023-05-02&check_out=2023-05-09&source_impression_id=p3_1682934005_cz9R9ExHu20vUE1k
- **Google Maps:** https://maps.google.com/?cid=12837371452812264500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-agrihouse-val-di-non-trentino-campodenno.it.html

### 19. Agritur Casamela
- **id:** `f3f4fe0a-e4f0-4952-960c-0e4e11c6c364`
- **source:** onboarding
- **slug:** `agritur-casamela-campodenno`
- **città:** Campodenno
- **indirizzo:** Via alle Tovare, 16, 38012 Taio TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-casamela-campodenno
- **sito:** https://www.agriturcasamela.it/
- **Google Maps:** https://maps.google.com/?cid=15579090508470274518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-casamela-campodenno.it.html

### 20. Agritur La Pieve
- **id:** `9ed799fa-428b-4237-a217-9ab4ea50ea23`
- **source:** onboarding
- **slug:** `agritur-la-pieve-campodenno`
- **città:** Campodenno
- **indirizzo:** Via di Sant'Eusebio, 4, 38012 Torra TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-la-pieve-campodenno
- **sito:** http://www.agriturlapieve.it/
- **Google Maps:** https://maps.google.com/?cid=13852162053691563279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-la-pieve-campodenno.it.html

### 21. Agritur Piccolo Fiore
- **id:** `70a54d91-34da-4c7e-abff-da4e6819ae4e`
- **source:** onboarding
- **slug:** `agritur-piccolo-fiore-campodenno`
- **città:** Campodenno
- **indirizzo:** Via S. Marcello, 40, 38012 Dardine TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-piccolo-fiore-campodenno
- **sito:** http://www.agriturpiccolofiore.it/
- **Google Maps:** https://maps.google.com/?cid=86590708246940341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-piccolo-fiore-campodenno.it.html

### 22. Albergo Ristorante Scoiattolo
- **id:** `167138a1-e159-4c5a-8503-4686f226388d`
- **source:** onboarding
- **slug:** `albergo-ristorante-scoiattolo-campodenno`
- **città:** Campodenno
- **indirizzo:** 38010 Pineta TN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-scoiattolo-campodenno
- **sito:** http://www.ristorante-scoiattolo.it/
- **Google Maps:** https://maps.google.com/?cid=600111347393905676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-scoiattolo-campodenno.it.html

### 23. ALPS LOVER
- **id:** `22b0dffe-2759-4dc5-b54d-b0d3914b4e1a`
- **source:** onboarding
- **slug:** `alps-lover-campodenno`
- **città:** Campodenno
- **indirizzo:** Via Luc, 6, 38010 Lover TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alps-lover-campodenno
- **sito:** http://www.alpslover.it/
- **Google Maps:** https://maps.google.com/?cid=1084604818822906871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alps-lover-campodenno.it.html

### 24. B&b Al Trifoglio
- **id:** `8a99648f-4d49-422e-a6e9-07344a24bd23`
- **source:** onboarding
- **slug:** `b-b-al-trifoglio-campodenno`
- **città:** Campodenno
- **indirizzo:** Via Castel Belasi, 8, 38010 Campodenno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-trifoglio-campodenno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11953875090825938491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-trifoglio-campodenno.it.html

### 25. B&B La casa del Sole Campodenno
- **id:** `69e272d0-68f4-4713-a936-7a55428800fc`
- **source:** onboarding
- **slug:** `b-b-la-casa-del-sole-campodenno-campodenno`
- **città:** Campodenno
- **indirizzo:** Via Soì, 12, 38010 Campodenno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-del-sole-campodenno-campodenno
- **sito:** http://www.beblacasadelsoletrentino.com/
- **Google Maps:** https://maps.google.com/?cid=12751679165002415423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-del-sole-campodenno-campodenno.it.html

### 26. B&B Vivi l'Attimo
- **id:** `eb6bba40-baef-465d-99a1-aa21ffe3ec61`
- **source:** onboarding
- **slug:** `b-b-vivi-l-attimo-campodenno`
- **città:** Campodenno
- **indirizzo:** Via Dossi, 6, 38010 Quetta TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vivi-l-attimo-campodenno
- **sito:** https://www.vivilattimo.it/
- **Google Maps:** https://maps.google.com/?cid=12901663777026727580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vivi-l-attimo-campodenno.it.html

### 27. Chalet Tovel - Mountain Lake
- **id:** `7d09be5a-bf8f-4b0b-b082-9833bf878622`
- **source:** onboarding
- **slug:** `chalet-tovel-mountain-lake-campodenno`
- **città:** Campodenno
- **indirizzo:** Località Lago di, 38019 Tovel TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-tovel-mountain-lake-campodenno
- **sito:** http://www.chaletovel.it/
- **Google Maps:** https://maps.google.com/?cid=1710741178235668234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-tovel-mountain-lake-campodenno.it.html

### 28. Hotel Rifugio Sores
- **id:** `984f7d30-6aa8-48d3-831a-2d58098f9d65`
- **source:** onboarding
- **slug:** `hotel-rifugio-sores-campodenno`
- **città:** Campodenno
- **indirizzo:** Via Predaia, 1, 38012 Tres TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rifugio-sores-campodenno
- **sito:** https://www.hotelrifugiosores.it/
- **Google Maps:** https://maps.google.com/?cid=12659653218968313351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rifugio-sores-campodenno.it.html

### 29. E Spunta La Luna
- **id:** `71b03ab5-4c8a-4d54-81eb-3cc29804cbd6`
- **source:** onboarding
- **slug:** `e-spunta-la-luna-campodimele`
- **città:** Campodimele
- **indirizzo:** Str. Vicinale Meroli, 4, 04020 Campodimele LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/e-spunta-la-luna-campodimele
- **sito:** https://amandastraveltips.com/e-spunta-la-luna-italy
- **Google Maps:** https://maps.google.com/?cid=15376368073504434011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/e-spunta-la-luna-campodimele.it.html

### 30. Agriturismo Tenuta Colle San Pietro - Ristorante tipico con alloggi e fattoria didattica
- **id:** `c55106ee-c1f6-4fad-8936-fd73c5a16a3d`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-colle-san-pietro-ristorante-t-campodipietra`
- **città:** Campodipietra
- **indirizzo:** C/da San Pietro, 22/a, 86010 Campodipietra CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-colle-san-pietro-ristorante-t-campodipietra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1672538860498219245&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-colle-san-pietro-ristorante-t-campodipietra.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

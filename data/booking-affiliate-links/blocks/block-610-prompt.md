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

## Batch 610 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. The Knot Tokyo Shinjuku
- **id:** `ac7650ad-d29e-41ef-a3af-01f182130a64`
- **source:** onboarding
- **slug:** `the-knot-tokyo-shinjuku-tokyo`
- **città:** Tokyo
- **indirizzo:** 4-chōme-31-1 Nishishinjuku, Shinjuku City, Tokyo 160-0023
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-knot-tokyo-shinjuku-tokyo
- **sito:** https://hotel-the-knot.jp/tokyoshinjuku/
- **Google Maps:** https://maps.google.com/?cid=3571431522569493413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-knot-tokyo-shinjuku-tokyo.it.html

### 2. WPÜ HOTEL
- **id:** `daa86a7a-26b7-4d07-b644-73280db77bc8`
- **source:** onboarding
- **slug:** `wpu-hotel-tokyo`
- **città:** Tokyo
- **indirizzo:** 7-chōme-10-5 Nishishinjuku, Shinjuku City, Tokyo 160-0023
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wpu-hotel-tokyo
- **sito:** https://hotel.wpu.co/shinjuku/
- **Google Maps:** https://maps.google.com/?cid=17037231371124072841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wpu-hotel-tokyo.it.html

### 3. Agriturismo Colle Regnano
- **id:** `a8e9dfc4-0657-4bf1-8d23-e3b65a2521bb`
- **source:** onboarding
- **slug:** `agriturismo-colle-regnano-tolentino`
- **città:** Tolentino
- **indirizzo:** Contrada Casadicristo, 11, 62029 Tolentino MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-colle-regnano-tolentino
- **sito:** http://www.colleregnano.it/
- **Google Maps:** https://maps.google.com/?cid=8221917211991641927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-colle-regnano-tolentino.it.html

### 4. Hotel Cluentum
- **id:** `9ebdd3c4-6eb8-46eb-848c-9a8c4e9d4d29`
- **source:** onboarding
- **slug:** `hotel-cluentum-tolentino`
- **città:** Tolentino
- **indirizzo:** Nuova S.S, Contrada S. Martino, 77 Km 69 + 141, 62029 Tolentino MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cluentum-tolentino
- **sito:** http://www.hotelcluentum.it/
- **Google Maps:** https://maps.google.com/?cid=14159573840444310025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cluentum-tolentino.it.html

### 5. Hotel Il Boschetto
- **id:** `c257f848-de5c-48b2-a000-255778c62037`
- **source:** onboarding
- **slug:** `hotel-il-boschetto-tolentino`
- **città:** Tolentino
- **indirizzo:** Via Sandro Pertini, 55, 62029 Tolentino MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-boschetto-tolentino
- **sito:** http://www.hotel-il-boschetto.it/
- **Google Maps:** https://maps.google.com/?cid=6328635969994106962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-boschetto-tolentino.it.html

### 6. Hotel Milano
- **id:** `350357a2-671e-49bc-96b3-567bbab92fb8`
- **source:** onboarding
- **slug:** `hotel-milano-tolentino`
- **città:** Tolentino
- **indirizzo:** Via Roma, 13, 62029 Tolentino MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-tolentino
- **sito:** https://www.hotelmilanotolentino.it/
- **Google Maps:** https://maps.google.com/?cid=3036521421752013852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-tolentino.it.html

### 7. Interno Marche
- **id:** `9534f3ec-8771-49aa-a24c-7906df24c3e0`
- **source:** onboarding
- **slug:** `interno-marche-tolentino`
- **città:** Tolentino
- **indirizzo:** Viale Cesare Battisti, 15, 62029 Tolentino MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/interno-marche-tolentino
- **sito:** https://www.internomarche.it/
- **Google Maps:** https://maps.google.com/?cid=3204901880486723711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/interno-marche-tolentino.it.html

### 8. Autenticum Agriturismo Tolfa
- **id:** `79a3ff34-13de-49f2-80c6-54c1f8e12dbc`
- **source:** onboarding
- **slug:** `autenticum-agriturismo-tolfa-tolfa`
- **città:** Tolfa
- **indirizzo:** Via della Rocca, 14, 00059 Tolfa RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/autenticum-agriturismo-tolfa-tolfa
- **sito:** https://www.autenticum.it/
- **Google Maps:** https://maps.google.com/?cid=11493402354356590979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/autenticum-agriturismo-tolfa-tolfa.it.html

### 9. B&B Rosa Dei Venti
- **id:** `d70e6234-b7e7-45d9-b6be-50c6c514ec9f`
- **source:** onboarding
- **slug:** `b-b-rosa-dei-venti-tolfa`
- **città:** Tolfa
- **indirizzo:** Via Annibal Caro, 137, 00059 Tolfa RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rosa-dei-venti-tolfa
- **sito:** http://www.rosadeiventi-tolfa.blogspot.com/
- **Google Maps:** https://maps.google.com/?cid=7513099349602115013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rosa-dei-venti-tolfa.it.html

### 10. Casa dei Faggi, Tolfa
- **id:** `381827fd-fcf5-4737-81d7-6e5c1f989335`
- **source:** onboarding
- **slug:** `casa-dei-faggi-tolfa-tolfa`
- **città:** Tolfa
- **indirizzo:** Via dei Faggi, 13, 00059 Tolfa RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dei-faggi-tolfa-tolfa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8539913909905071026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dei-faggi-tolfa-tolfa.it.html

### 11. Convento dei Cappuccini
- **id:** `1fa3e995-87b8-43e5-a9a2-9836c41860cf`
- **source:** onboarding
- **slug:** `convento-dei-cappuccini-tolfa`
- **città:** Tolfa
- **indirizzo:** Via Annibal Caro, 135, 00059 Tolfa RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/convento-dei-cappuccini-tolfa
- **sito:** https://www.conventocappuccinitolfa.it/
- **Google Maps:** https://maps.google.com/?cid=12536056086000480385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/convento-dei-cappuccini-tolfa.it.html

### 12. Antico Affittacamere di Tollegno
- **id:** `d9fcaa0b-8ffa-40ed-8b13-d8bcf19ea078`
- **source:** onboarding
- **slug:** `antico-affittacamere-di-tollegno-tollegno`
- **città:** Tollegno
- **indirizzo:** Via Garibaldi, 49, 13818 Tollegno BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-affittacamere-di-tollegno-tollegno
- **sito:** https://www.booking.com/hotel/it/antico-affittacamere-di-tollegno.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=7293114094725834267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-affittacamere-di-tollegno-tollegno.it.html

### 13. B&B Il Gomitolo - Soggiorno di charme
- **id:** `cac0fece-9c1f-451c-8429-6fc42cda4210`
- **source:** onboarding
- **slug:** `b-b-il-gomitolo-soggiorno-di-charme-tollegno`
- **città:** Tollegno
- **indirizzo:** Via XX Settembre, 32, 13818 Tollegno BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-gomitolo-soggiorno-di-charme-tollegno
- **sito:** http://www.benvenutialgomitolo.it/
- **Google Maps:** https://maps.google.com/?cid=16801182011736796806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-gomitolo-soggiorno-di-charme-tollegno.it.html

### 14. La Cà di Carol
- **id:** `d296707a-3b4e-4e08-8411-e3b4f6d1de20`
- **source:** onboarding
- **slug:** `la-ca-di-carol-tollegno`
- **città:** Tollegno
- **indirizzo:** Regione Ronco Tonone, 5, 13818 Tollegno BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ca-di-carol-tollegno
- **sito:** http://lacadicarol.it/
- **Google Maps:** https://maps.google.com/?cid=17903812694569309481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ca-di-carol-tollegno.it.html

### 15. Collina fiorita
- **id:** `752c562f-353c-4104-a3a3-cabd454fac11`
- **source:** onboarding
- **slug:** `collina-fiorita-tollo`
- **città:** Tollo
- **indirizzo:** Contrada S. Biagio, 66010 Tollo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/collina-fiorita-tollo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4495760536199052649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/collina-fiorita-tollo.it.html

### 16. Villa Marusia
- **id:** `137c5b22-b88b-4968-9c4f-4335a79b6530`
- **source:** onboarding
- **slug:** `villa-marusia-tollo`
- **città:** Tollo
- **indirizzo:** Contrada Santa Lucia, 3b, 66010 Tollo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-marusia-tollo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15222394765371582333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-marusia-tollo.it.html

### 17. Al Benvenuto Hotel & Restaurant
- **id:** `402ad968-2fbe-4376-8d06-6a4afef868f5`
- **source:** onboarding
- **slug:** `al-benvenuto-hotel-restaurant-tolmezzo`
- **città:** Tolmezzo
- **indirizzo:** Via Grialba, 9, 33028 Tolmezzo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-benvenuto-hotel-restaurant-tolmezzo
- **sito:** http://www.albenvenuto.it/
- **Google Maps:** https://maps.google.com/?cid=10595432567436314497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-benvenuto-hotel-restaurant-tolmezzo.it.html

### 18. Pergola Rooms
- **id:** `229bb6cf-8aa8-4ad9-80da-17550c51d6c9`
- **source:** onboarding
- **slug:** `pergola-rooms-tolmezzo`
- **città:** Tolmezzo
- **indirizzo:** Via Gio Batta de Marchi, 2/Primo piano, 33028 Tolmezzo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pergola-rooms-tolmezzo
- **sito:** https://www.pergolarooms.it/
- **Google Maps:** https://maps.google.com/?cid=18217783716716874442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pergola-rooms-tolmezzo.it.html

### 19. Hotel Tulbia
- **id:** `3f6fbb7e-bc9e-43a8-8148-ac4d7a8ae2b2`
- **source:** onboarding
- **slug:** `hotel-tulbia-tolve`
- **città:** Tolve
- **indirizzo:** Via S. Maria, 18 c, Via S. Maria, 18/C, 85017 Tolve PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tulbia-tolve
- **sito:** https://www.booking.com/hotel/it/la-pergolina.it.html?aid=378671&label=tolve-MXqkwyI7sxNthvwXBVxctwS477291303269:pl:ta:p1:p2:ac:ap:neg:fi:tikwd-1008194452797:lp9202870:li:dec:dm:ppccp=UmFuZG9tSVYkc2RlIyh9YcLgEXIAJSu2VP3A6bqMiZI&sid=b72ffa0b104d159957d07a0c51b33130&all_sr_blocks=334543102_419777728_2_1_0&checkin=2025-09-27&checkout=2025-09-28&dest_id=-130873&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&highlighted_blocks=334543102_419777728_2_1_0&hpos=1&matching_block_id=334543102_419777728_2_1_0&no_rooms=1&req_adults=2&req_children=0&room1=A,A&sb_price_type=total&sr_order=popularity&sr_pri_blocks=334543102_419777728_2_1_0__9000&srepoch=1759042136&srpvid=15c5349190480499&type=total&ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=4703149931717093613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tulbia-tolve.it.html

### 20. La Pergolina Hotel
- **id:** `88e7a0a7-8304-466f-9310-df7db52f56e4`
- **source:** onboarding
- **slug:** `la-pergolina-hotel-tolve`
- **città:** Tolve
- **indirizzo:** Via Amalfi, 4/A, 85017 Tolve PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pergolina-hotel-tolve
- **sito:** http://202.190.10.227/
- **Google Maps:** https://maps.google.com/?cid=3160245215380764537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pergolina-hotel-tolve.it.html

### 21. B&B Pra da Lares
- **id:** `fc9e5454-99c8-4b7f-804b-2e2cc2b26e21`
- **source:** onboarding
- **slug:** `b-b-pra-da-lares-ton`
- **città:** Ton
- **indirizzo:** sp, 124, 38010 Ton TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pra-da-lares-ton
- **sito:** https://pradalares.com/
- **Google Maps:** https://maps.google.com/?cid=7857003451502982626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pra-da-lares-ton.it.html

### 22. Hotel Belvedere
- **id:** `e382dbce-88c4-4be4-9d5b-4f21a34a0830`
- **source:** onboarding
- **slug:** `hotel-belvedere-tonara`
- **città:** Tonara
- **indirizzo:** SS295, Via Monsignor Tore, 39, 08039 Tonara NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-tonara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3484951353122641430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-tonara.it.html

### 23. Agriturismo 'Il Balcone sul Monferrato'
- **id:** `dd18ba03-4d15-4ea1-a0c5-75f289f2cdac`
- **source:** onboarding
- **slug:** `agriturismo-il-balcone-sul-monferrato-alfiano-natta`
- **città:** Tonco
- **indirizzo:** Località Casa Paletti, 30, 14039 Tonco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-balcone-sul-monferrato-alfiano-natta
- **sito:** https://www.facebook.com/pg/ilbalconesulmonferrato/posts/?ref=page_internal
- **Google Maps:** https://maps.google.com/?cid=6231771041061214140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-balcone-sul-monferrato-alfiano-natta.it.html

### 24. La Corte di Gerardo
- **id:** `2b04c369-d64c-4b72-913f-4e446cf54db0`
- **source:** onboarding
- **slug:** `la-corte-di-gerardo-alfiano-natta`
- **città:** Tonco
- **indirizzo:** Via Don Lorenzo Milani, 32/34, 14039 Tonco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-di-gerardo-alfiano-natta
- **sito:** http://www.lacortedigerardo.it/
- **Google Maps:** https://maps.google.com/?cid=9248365560774549964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-di-gerardo-alfiano-natta.it.html

### 25. Villa Belforte
- **id:** `a7612335-7bb0-4e35-93db-97eca1ac67c7`
- **source:** onboarding
- **slug:** `villa-belforte-belforte-monferrato`
- **città:** Tonco
- **indirizzo:** Via Asti, 29, 14039 Tonco AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-belforte-belforte-monferrato
- **sito:** https://www.villabelforte.it/index.php/it/
- **Google Maps:** https://maps.google.com/?cid=12002217663976267216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-belforte-belforte-monferrato.it.html

### 26. Hotel Ristorante Al Prato
- **id:** `694f9cab-0164-4437-b350-c898cc9fa8f3`
- **source:** onboarding
- **slug:** `hotel-ristorante-al-prato-tonezza-del-cimone`
- **città:** Tonezza del Cimone
- **indirizzo:** Contrà Sarcello, 4, 36040 Tonezza del Cimone VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-al-prato-tonezza-del-cimone
- **sito:** https://www.alprato.com/
- **Google Maps:** https://maps.google.com/?cid=6679664190072103034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-al-prato-tonezza-del-cimone.it.html

### 27. Emidio Pepe
- **id:** `e7f40332-9e7a-4fb3-bc2e-a0eb9b73d66d`
- **source:** onboarding
- **slug:** `emidio-pepe-torano-nuovo`
- **città:** Torano Nuovo
- **indirizzo:** Contrada Chiesi, 10, 64010 Torano Nuovo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/emidio-pepe-torano-nuovo
- **sito:** http://www.emidiopepe.com/
- **Google Maps:** https://maps.google.com/?cid=16643496925000233081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/emidio-pepe-torano-nuovo.it.html

### 28. Villa Yucca - B&B and Glamping
- **id:** `418ae803-85da-439f-a034-0c0f1871674c`
- **source:** onboarding
- **slug:** `villa-yucca-b-b-and-glamping-torano-nuovo`
- **città:** Torano Nuovo
- **indirizzo:** Contrada Flaio, 35, 64010 Torano Nuovo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-yucca-b-b-and-glamping-torano-nuovo
- **sito:** http://villayucca.it/
- **Google Maps:** https://maps.google.com/?cid=18298308320786518108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-yucca-b-b-and-glamping-torano-nuovo.it.html

### 29. Agriturismo Fattoria Dalcastagnè
- **id:** `6f6c91b7-bdf8-4922-9c28-b267d30c5a5e`
- **source:** onboarding
- **slug:** `agriturismo-fattoria-dalcastagne-torcegno`
- **città:** Torcegno
- **indirizzo:** Loc Mosili, 16, 38050 Torcegno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fattoria-dalcastagne-torcegno
- **sito:** http://www.agriturdalcastagne.it/
- **Google Maps:** https://maps.google.com/?cid=3654035406569002003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fattoria-dalcastagne-torcegno.it.html

### 30. Hotel Negritella
- **id:** `ea2b4e58-14ec-4a1b-a15e-856981cfc4ea`
- **source:** onboarding
- **slug:** `hotel-negritella-torcegno`
- **città:** Torcegno
- **indirizzo:** Frazione Campestrini, 24, 38050 Torcegno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-negritella-torcegno
- **sito:** http://www.hotelnegritellatrentino.it/
- **Google Maps:** https://maps.google.com/?cid=3550620945847302386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-negritella-torcegno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 060 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Masseria Cielogreco
- **id:** `9e65fca5-1ef9-426c-a9c4-93acf00cc305`
- **source:** onboarding
- **slug:** `masseria-cielogreco-amendolara`
- **città:** Amendolara
- **indirizzo:** Contrada Cielogreco, snc, 87071 Amendolara CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-cielogreco-amendolara
- **sito:** https://www.agriturismocielogreco.it/
- **Google Maps:** https://maps.google.com/?cid=13472641490101175945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-cielogreco-amendolara.it.html

### 2. Masseria Stamato
- **id:** `716ca2d1-63f4-4343-8dfd-6e7c7f7c4747`
- **source:** onboarding
- **slug:** `masseria-stamato-amendolara`
- **città:** Amendolara
- **indirizzo:** contrada fragalizzi, 3, 87071 Amendolara CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-stamato-amendolara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10813268276747200317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-stamato-amendolara.it.html

### 3. Villaggio calabria agriturismo La Lista
- **id:** `985f641e-f099-4133-b6f6-b5c24cdd9d1f`
- **source:** onboarding
- **slug:** `villaggio-calabria-agriturismo-la-lista-amendolara`
- **città:** Amendolara
- **indirizzo:** S.S. n, S.da Statale 106 Jonica, 87071 Marina di Amendolara CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-calabria-agriturismo-la-lista-amendolara
- **sito:** http://www.lalista.it/
- **Google Maps:** https://maps.google.com/?cid=7985620406641135509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-calabria-agriturismo-la-lista-amendolara.it.html

### 4. Albergo Ristorante Monterosa
- **id:** `cbf3789e-be02-4104-9bb5-2173dbca2e23`
- **source:** onboarding
- **slug:** `albergo-ristorante-monterosa-ameno`
- **città:** Ameno
- **indirizzo:** Viale Armando Diaz, 7, 28010 Ameno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-monterosa-ameno
- **sito:** http://www.albergoristorantemonterosa.com/
- **Google Maps:** https://maps.google.com/?cid=12818171471152036807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-monterosa-ameno.it.html

### 5. B&b Lortallino
- **id:** `7d0c31c5-417d-4588-9367-674914ab7b9d`
- **source:** onboarding
- **slug:** `b-b-lortallino-ameno`
- **città:** Ameno
- **indirizzo:** Località Lortallino, 4, 28010 Ameno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lortallino-ameno
- **sito:** http://beb-lortallino.com.es/
- **Google Maps:** https://maps.google.com/?cid=9029231648857226246&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lortallino-ameno.it.html

### 6. Hotel Battle of Britain
- **id:** `5a4b259e-c5b3-4602-b9c1-1b98eda3c3db`
- **source:** onboarding
- **slug:** `hotel-battle-of-britain-ameno`
- **città:** Ameno
- **indirizzo:** Viale Santuario Bocciola, 17, 28010 Ameno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-battle-of-britain-ameno
- **sito:** http://www.hotelbattleofbritain.com/
- **Google Maps:** https://maps.google.com/?cid=16660753765102182511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-battle-of-britain-ameno.it.html

### 7. L'Oasi Amena
- **id:** `6e076bfe-0360-432b-8212-048c7f65cae6`
- **source:** onboarding
- **slug:** `l-oasi-amena-ameno`
- **città:** Ameno
- **indirizzo:** Viale Giacomo Matteotti, 3, 28010 Ameno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-oasi-amena-ameno
- **sito:** http://www.oasiamena.com/
- **Google Maps:** https://maps.google.com/?cid=6410967933528170408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-oasi-amena-ameno.it.html

### 8. L'Oca Mannara
- **id:** `3f4dffaa-fbd5-4072-b996-46e1a76875d2`
- **source:** onboarding
- **slug:** `l-oca-mannara-ameno`
- **città:** Ameno
- **indirizzo:** via Leonardo Strigini, 1, 28010 Ameno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-oca-mannara-ameno
- **sito:** https://loca-mannara.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=9378310477784467301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-oca-mannara-ameno.it.html

### 9. Ostello del Quadrifoglio by Le Pigne World
- **id:** `4c36e005-bd7f-4443-813e-286baba59b42`
- **source:** onboarding
- **slug:** `ostello-del-quadrifoglio-by-le-pigne-world-ameno`
- **città:** Ameno
- **indirizzo:** Vicolo Filiberti, 8, 28010 Ameno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-del-quadrifoglio-by-le-pigne-world-ameno
- **sito:** http://www.ostellodelquadrifoglio.it/
- **Google Maps:** https://maps.google.com/?cid=9984095970948798689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-del-quadrifoglio-by-le-pigne-world-ameno.it.html

### 10. Villa Antica Colonia Spa&Wellness
- **id:** `25ccf890-29ce-475f-8932-508d551c2c1d`
- **source:** onboarding
- **slug:** `villa-antica-colonia-spa-wellness-ameno`
- **città:** Ameno
- **indirizzo:** Via Primatesta, 7, 28028 Crabbia NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-antica-colonia-spa-wellness-ameno
- **sito:** http://www.anticacolonia.com/
- **Google Maps:** https://maps.google.com/?cid=9216949639312116399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-antica-colonia-spa-wellness-ameno.it.html

### 11. Amorosi
- **id:** `d86e064f-0c98-47f4-9b72-bd626d67ba29`
- **source:** onboarding
- **slug:** `amorosi-amorosi`
- **città:** Amorosi
- **indirizzo:** Via Telese, 296, 82031 Telese BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amorosi-amorosi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1172648395072215440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amorosi-amorosi.it.html

### 12. B&B LA CASA DEI FIORI
- **id:** `a9dfef56-1a5d-4e23-a2b5-1106037fb59a`
- **source:** onboarding
- **slug:** `b-b-la-casa-dei-fiori-alvignano`
- **città:** Amorosi
- **indirizzo:** Via Telese, 166, 82031 Amorosi BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-dei-fiori-alvignano
- **sito:** https://surilovestotravel.com/b-amp-b-la-casa-dei-fiori-italy
- **Google Maps:** https://maps.google.com/?cid=15691414569884534830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-dei-fiori-alvignano.it.html

### 13. B&B Le Magnolie
- **id:** `bf4e6045-80be-4a00-bc83-2bcc6f7daeeb`
- **source:** onboarding
- **slug:** `b-b-le-magnolie-alvignano`
- **città:** Amorosi
- **indirizzo:** Via Roma, 61, 82031 Amorosi BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-magnolie-alvignano
- **sito:** https://surilovestotravel.com/b-amp-b-le-magnolie-amorosi-italy
- **Google Maps:** https://maps.google.com/?cid=7676462094377340134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-magnolie-alvignano.it.html

### 14. B&B Mon Amour CASA VACANZA ,amorosi benevento
- **id:** `66fe1b69-19a5-40c9-ae60-b7bb5314230b`
- **source:** onboarding
- **slug:** `b-b-mon-amour-casa-vacanza-amorosi-benevento-amorosi`
- **città:** Amorosi
- **indirizzo:** Via S. Salvatore, 19, 82031 Amorosi BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mon-amour-casa-vacanza-amorosi-benevento-amorosi
- **sito:** https://casa-vacanza-mon-amour.italyvacations.top/
- **Google Maps:** https://maps.google.com/?cid=14287397313578375748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mon-amour-casa-vacanza-amorosi-benevento-amorosi.it.html

### 15. Dimora Rosae B&B
- **id:** `42509bdd-08b6-4314-b6ca-9d615df8d26c`
- **source:** onboarding
- **slug:** `dimora-rosae-b-b-amorosi`
- **città:** Amorosi
- **indirizzo:** Via Ferrovia, 4, 82037 Telese BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-rosae-b-b-amorosi
- **sito:** https://dimorarosae.it/
- **Google Maps:** https://maps.google.com/?cid=10675149114547037227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-rosae-b-b-amorosi.it.html

### 16. Hotel Ristorante La Piana
- **id:** `a1301b56-976e-43f2-8236-2287e4c61caf`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-piana-alife`
- **città:** Amorosi
- **indirizzo:** Via Telese, 296, 82031 Amorosi BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-piana-alife
- **sito:** http://www.hotellapiana.com/?utm_source=google&utm_medium=organic&utm_campaign=Knowledge_Graph
- **Google Maps:** https://maps.google.com/?cid=7529614151473292476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-piana-alife.it.html

### 17. La Rosa Nel Cortile B&B
- **id:** `1987a078-53ce-414f-b7c8-9e5c2fee794c`
- **source:** onboarding
- **slug:** `la-rosa-nel-cortile-b-b-amorosi`
- **città:** Amorosi
- **indirizzo:** Via Roma, 56, 82031 Amorosi BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-nel-cortile-b-b-amorosi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7205762952648406098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-nel-cortile-b-b-amorosi.it.html

### 18. La Torre B&B Home and Relax
- **id:** `1f37bf04-8cc0-46fa-8d8f-d11e6fa4affe`
- **source:** onboarding
- **slug:** `la-torre-b-b-home-and-relax-amorosi`
- **città:** Amorosi
- **indirizzo:** 63 Via San Salvatore Bis, Via S. Salvatore, 59, 82031 Amorosi BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torre-b-b-home-and-relax-amorosi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9075168896293808167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torre-b-b-home-and-relax-amorosi.it.html

### 19. Nerium house
- **id:** `a26c085e-593d-406d-aa7f-1c4f034563d7`
- **source:** onboarding
- **slug:** `nerium-house-amorosi`
- **città:** Amorosi
- **indirizzo:** Via Telese, 268, 82031 Amorosi BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nerium-house-amorosi
- **sito:** http://bebnerium.com/
- **Google Maps:** https://maps.google.com/?cid=14605678529537803315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nerium-house-amorosi.it.html

### 20. Villa Annamaria - B&B e casa vacanze
- **id:** `574a34e6-0199-48bc-9fab-f0d33e4c6f0c`
- **source:** onboarding
- **slug:** `villa-annamaria-b-b-e-casa-vacanze-amorosi`
- **città:** Amorosi
- **indirizzo:** Via S. Nicola, 7, 82031 Amorosi BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-annamaria-b-b-e-casa-vacanze-amorosi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6097090612929373960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-annamaria-b-b-e-casa-vacanze-amorosi.it.html

### 21. Villa Mariarosaria
- **id:** `2f5629d2-2cbd-442e-9160-8b52622eef8d`
- **source:** onboarding
- **slug:** `villa-mariarosaria-amorosi`
- **città:** Amorosi
- **indirizzo:** Via Campagnano, 82031 Amorosi BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-mariarosaria-amorosi
- **sito:** https://www.airbnb.it/rooms/1272993273963959536?adults=1&children=0&enable_m3_private_room=true&infants=0&pets=0&search_mode=regular_search&check_in=2025-03-01&check_out=2025-03-06&source_impression_id=p3_1731918048_P3qHIQy8i7Pnyr6i&previous_page_section_name=1000&federated_search_id=9a85113b-5540-4286-b83b-5caa1519235c
- **Google Maps:** https://maps.google.com/?cid=1455619524085881110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-mariarosaria-amorosi.it.html

### 22. Albergo Dal Cortesan
- **id:** `017b5315-4ecb-4659-8fd6-7fa6f8d3dcf1`
- **source:** onboarding
- **slug:** `albergo-dal-cortesan-ampezzo`
- **città:** Ampezzo
- **indirizzo:** V. Nazionale, 170, 33021 Ampezzo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dal-cortesan-ampezzo
- **sito:** http://www.dalcortesan.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=18330357312252099421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dal-cortesan-ampezzo.it.html

### 23. Albergo Grimani
- **id:** `d95a03e1-c6d1-481d-945f-6860fe891fd0`
- **source:** onboarding
- **slug:** `albergo-grimani-ampezzo`
- **città:** Ampezzo
- **indirizzo:** V. Nazionale, 35, 33021 Ampezzo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-grimani-ampezzo
- **sito:** http://www.residenzagrimani.it/
- **Google Maps:** https://maps.google.com/?cid=11381574450598303953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-grimani-ampezzo.it.html

### 24. Albergo ristorante AriaPura
- **id:** `54d2d9fd-3f16-4359-bb2c-573469f0a28c`
- **source:** onboarding
- **slug:** `albergo-ristorante-ariapura-ampezzo`
- **città:** Ampezzo
- **indirizzo:** S.da Esterna Corso, 7, 33021 Ampezzo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-ariapura-ampezzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1159586030234687302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-ariapura-ampezzo.it.html

### 25. BIKE & BIKERS HOTEL RESTAURANT
- **id:** `4fca391b-6e53-43da-80c0-2f5bf6fe7134`
- **source:** onboarding
- **slug:** `bike-bikers-hotel-restaurant-ampezzo`
- **città:** Ampezzo
- **indirizzo:** V. Nazionale, 5, 33021 Ampezzo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bike-bikers-hotel-restaurant-ampezzo
- **sito:** https://www.bikebikershotel.it/
- **Google Maps:** https://maps.google.com/?cid=3231168516959152333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bike-bikers-hotel-restaurant-ampezzo.it.html

### 26. Depandance - Albergo Grimani
- **id:** `0aede5db-5d59-40b5-8e78-f9050f641dea`
- **source:** onboarding
- **slug:** `depandance-albergo-grimani-ampezzo`
- **città:** Ampezzo
- **indirizzo:** Piazza Zona Libera 1944, 9/interno, 33021 Ampezzo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/depandance-albergo-grimani-ampezzo
- **sito:** https://www.residenzagrimani.it/
- **Google Maps:** https://maps.google.com/?cid=17427525257820349710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/depandance-albergo-grimani-ampezzo.it.html

### 27. Hotel Davòst
- **id:** `e3a18eb8-4aaf-47bd-8bf3-c89f6db6a624`
- **source:** onboarding
- **slug:** `hotel-davost-ampezzo`
- **città:** Ampezzo
- **indirizzo:** Via Tagliamento, 26, 33024 Forni di Sopra UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-davost-ampezzo
- **sito:** http://www.hoteldavost.it/
- **Google Maps:** https://maps.google.com/?cid=9300540913341766900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-davost-ampezzo.it.html

### 28. Hotel Italia
- **id:** `cee1b273-4f63-4a04-992d-543a6335d957`
- **source:** onboarding
- **slug:** `hotel-italia-ampezzo`
- **città:** Ampezzo
- **indirizzo:** Via Venezia, 35, 33024 Forni di Sopra UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-ampezzo
- **sito:** https://www.hotelitaliafvg.com/it
- **Google Maps:** https://maps.google.com/?cid=11165551853174836925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-ampezzo.it.html

### 29. Hotel Posta
- **id:** `4628d3af-9819-42ae-8b4f-b25703e67bf0`
- **source:** onboarding
- **slug:** `hotel-posta-ampezzo`
- **città:** Ampezzo
- **indirizzo:** V. Nazionale, 174, 33024 Forni di Sopra UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-posta-ampezzo
- **sito:** http://www.hotelposta.org/
- **Google Maps:** https://maps.google.com/?cid=14966559959001283538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-posta-ampezzo.it.html

### 30. Hotel Villa Alpina
- **id:** `1adc8359-c15c-4bc2-83df-5b4164790a94`
- **source:** onboarding
- **slug:** `hotel-villa-alpina-ampezzo`
- **città:** Ampezzo
- **indirizzo:** Via Madonna della Salute, 18, 33024 Forni di Sopra UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-alpina-ampezzo
- **sito:** https://villaalpinaud.it/
- **Google Maps:** https://maps.google.com/?cid=7341968077952289660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-alpina-ampezzo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

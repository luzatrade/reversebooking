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

## Batch 347 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Arco dei Sogni
- **id:** `8bdc20d1-132d-4cae-9af9-c666ef6035f0`
- **source:** onboarding
- **slug:** `b-b-arco-dei-sogni-celano`
- **città:** Celano
- **indirizzo:** SS 696 del Parco Regionale Sirente-Velino, 67043 Celano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-arco-dei-sogni-celano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15877372460568532279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-arco-dei-sogni-celano.it.html

### 2. Hotel Lory
- **id:** `7897f0e2-9cdc-4dfd-86e9-9d617cbf5714`
- **source:** onboarding
- **slug:** `hotel-lory-celano`
- **città:** Celano
- **indirizzo:** Via Oreste Ranelletti, 335, 67043 Celano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lory-celano
- **sito:** http://www.loryhotel.it/
- **Google Maps:** https://maps.google.com/?cid=9899406064895915237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lory-celano.it.html

### 3. Hotel Ristorante Mastrodattia
- **id:** `60396962-c379-4452-a625-4e04ab4db55e`
- **source:** onboarding
- **slug:** `hotel-ristorante-mastrodattia-celano`
- **città:** Celano
- **indirizzo:** Via Luigi Giuliani, 35, 67043 Celano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-mastrodattia-celano
- **sito:** https://www.mastrodattia.it/
- **Google Maps:** https://maps.google.com/?cid=3369869191585157079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-mastrodattia-celano.it.html

### 4. Vittoria
- **id:** `52b2285b-5b8d-41fc-a241-b693df95e0c3`
- **source:** onboarding
- **slug:** `vittoria-celano`
- **città:** Celano
- **indirizzo:** Via Benedetto Croce, 80, 67043 Celano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vittoria-celano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17466567547625632669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vittoria-celano.it.html

### 5. Agriturismo Maniero Cerulli
- **id:** `1af48cde-dc5f-41f6-8147-aed4cb6e98a5`
- **source:** onboarding
- **slug:** `agriturismo-maniero-cerulli-celenza-valfortore`
- **città:** Celenza Valfortore
- **indirizzo:** Contrada Conca D'Oro, 71035 Celenza Valfortore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-maniero-cerulli-celenza-valfortore
- **sito:** https://www.facebook.com/AgriturismoManieroCerulli
- **Google Maps:** https://maps.google.com/?cid=10175550945666564568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-maniero-cerulli-celenza-valfortore.it.html

### 6. Bed & Breakfast Celeste - Palazzo D'Addario
- **id:** `36be5a38-2b33-4e6a-a731-ed8f5a9971b3`
- **source:** onboarding
- **slug:** `bed-breakfast-celeste-palazzo-d-addario-baselice`
- **città:** Celenza Valfortore
- **indirizzo:** Largo Belvedere Cerulli, 7, 71035 Celenza Valfortore FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-celeste-palazzo-d-addario-baselice
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3960518440796447456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-celeste-palazzo-d-addario-baselice.it.html

### 7. Agriturismo Pietro Falcone
- **id:** `bcf5fbc0-f676-4091-81c4-f9ee4ad86c26`
- **source:** onboarding
- **slug:** `agriturismo-pietro-falcone-celico`
- **città:** Celico
- **indirizzo:** Str. Cimitero, 87053 Celico CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pietro-falcone-celico
- **sito:** https://agriturismo-pietro-falcone.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=11804683273691013637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pietro-falcone-celico.it.html

### 8. Ristorante Albergo Rifugio Montescuro
- **id:** `17f35f46-f0b4-4b6d-96dc-11332c65649c`
- **source:** onboarding
- **slug:** `ristorante-albergo-rifugio-montescuro-celico`
- **città:** Celico
- **indirizzo:** V. Valico Montescuro, 87053 Celico CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-rifugio-montescuro-celico
- **sito:** https://www.rifugiomontescuro.com/
- **Google Maps:** https://maps.google.com/?cid=580024684759083708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-rifugio-montescuro-celico.it.html

### 9. B&B Le Sirene
- **id:** `8cc0564e-9a10-4855-8c02-71324c761c02`
- **source:** onboarding
- **slug:** `b-b-le-sirene-cellamare`
- **città:** Cellamare
- **indirizzo:** Via Nicolo' Giudice, 1, 70010 Cellamare BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-sirene-cellamare
- **sito:** http://lesirene-bnb.com.es/
- **Google Maps:** https://maps.google.com/?cid=3469397482419032953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-sirene-cellamare.it.html

### 10. B&B HOTEL Riviera Celle Ligure
- **id:** `5c06dc24-592e-4068-9401-19716686ecb6`
- **source:** onboarding
- **slug:** `b-b-hotel-riviera-celle-ligure-celle-ligure`
- **città:** Celle Ligure
- **indirizzo:** Via Federico Colla, 55, 17015 Celle Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-riviera-celle-ligure-celle-ligure
- **sito:** https://www.hotel-bb.com/it/hotel/celle-ligure
- **Google Maps:** https://maps.google.com/?cid=8830341128959580687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-riviera-celle-ligure-celle-ligure.it.html

### 11. Bed & Breakfast Gioiello
- **id:** `fdc9e745-0179-4e24-87c6-7fc41b7643e7`
- **source:** onboarding
- **slug:** `bed-breakfast-gioiello-celle-ligure`
- **città:** Celle Ligure
- **indirizzo:** Via Monte Tabor, 65, 17015 Celle Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-gioiello-celle-ligure
- **sito:** https://www.hotelbbgioiello.it/
- **Google Maps:** https://maps.google.com/?cid=3103189838983103865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-gioiello-celle-ligure.it.html

### 12. Hotel Flora
- **id:** `ba6abf02-455a-4082-b274-7cfb1045ae49`
- **source:** onboarding
- **slug:** `hotel-flora-celle-ligure`
- **città:** Celle Ligure
- **indirizzo:** Via Monte Tabor, 47, 17015 Celle Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-flora-celle-ligure
- **sito:** http://www.hotelflora-celle.it
- **Google Maps:** https://maps.google.com/?cid=17922957821993836834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-flora-celle-ligure.it.html

### 13. Agriturismo Casale Bonaparte
- **id:** `61bb9e24-d3ed-4564-8100-b7145c687c24`
- **source:** onboarding
- **slug:** `agriturismo-casale-bonaparte-cellere`
- **città:** Cellere
- **indirizzo:** Strada Provinciale Doganella, km 17.00, 01010 Cellere VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casale-bonaparte-cellere
- **sito:** http://www.casalebonaparte.it/
- **Google Maps:** https://maps.google.com/?cid=642394921812222698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casale-bonaparte-cellere.it.html

### 14. Panfilo Farmhouse
- **id:** `fcad5378-c9b6-49bb-ac1a-8769241fab9a`
- **source:** onboarding
- **slug:** `panfilo-farmhouse-cellino-attanasio`
- **città:** Cellino Attanasio
- **indirizzo:** Via Astelina, 1, 64036 Cellino Attanasio TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/panfilo-farmhouse-cellino-attanasio
- **sito:** https://www.panfilofarmhouse.com/
- **Google Maps:** https://maps.google.com/?cid=10278595406301166548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/panfilo-farmhouse-cellino-attanasio.it.html

### 15. Tenute Al Bano
- **id:** `55b621ee-9f41-435e-9b43-f4aaa812827f`
- **source:** onboarding
- **slug:** `tenute-al-bano-albano-laziale`
- **città:** Cellino San Marco
- **indirizzo:** San Giovanni Bosco, 1, 72020 Cellino San Marco BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenute-al-bano-albano-laziale
- **sito:** https://www.tenutealbano.com/
- **Google Maps:** https://maps.google.com/?cid=12560108846781872453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenute-al-bano-albano-laziale.it.html

### 16. VILLA CECILIA BED AND BREAKFAST
- **id:** `5ed8548c-47c4-4167-9e0f-dd0badcb799a`
- **source:** onboarding
- **slug:** `villa-cecilia-bed-and-breakfast-cellole`
- **città:** Cellole
- **indirizzo:** Via delle Monache, 81030 Cellole CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cecilia-bed-and-breakfast-cellole
- **sito:** http://villaceciliabeb.it/
- **Google Maps:** https://maps.google.com/?cid=8633481589454908456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cecilia-bed-and-breakfast-cellole.it.html

### 17. B&B Cascina Ronco Grande
- **id:** `b2615d7a-6e9c-4ab9-8952-d5b92c8ce358`
- **source:** onboarding
- **slug:** `b-b-cascina-ronco-grande-cenate-sopra`
- **città:** Cenate Sopra
- **indirizzo:** VIA Cascina ronco grande, 24060 Cenate Sopra BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-ronco-grande-cenate-sopra
- **sito:** http://www.cascinaroncogrande.com/
- **Google Maps:** https://maps.google.com/?cid=12292457144764489342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-ronco-grande-cenate-sopra.it.html

### 18. B&B Vinea Prisca Family Resort 1998
- **id:** `5a8ff373-d264-4386-bf02-ecc0c4424bb7`
- **source:** onboarding
- **slug:** `b-b-vinea-prisca-family-resort-1998-cenate-sotto`
- **città:** Cenate Sotto
- **indirizzo:** Via S. Bernardo, 1A, 24069 Cenate Sotto BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vinea-prisca-family-resort-1998-cenate-sotto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7103750691167590385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vinea-prisca-family-resort-1998-cenate-sotto.it.html

### 19. Agriturismo con camere Green Valley
- **id:** `ef208c17-85c4-4208-839d-255e3fc50596`
- **source:** onboarding
- **slug:** `agriturismo-con-camere-green-valley-cene`
- **città:** Cene
- **indirizzo:** Via Valle Rossa, 73, 24020 Cene BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-con-camere-green-valley-cene
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11722064197730566658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-con-camere-green-valley-cene.it.html

### 20. Agriturismo Ippolita Lucchetti
- **id:** `b8ab53b9-edd9-4e00-83a2-cbe1e0cf45d4`
- **source:** onboarding
- **slug:** `agriturismo-ippolita-lucchetti-cene`
- **città:** Cene
- **indirizzo:** Localita, Via Valle Rossa, 24020 Cene BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ippolita-lucchetti-cene
- **sito:** http://www.martinicoldipaste.com/
- **Google Maps:** https://maps.google.com/?cid=12386168500027382615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ippolita-lucchetti-cene.it.html

### 21. Bed And Breakfast Montino
- **id:** `98b9fa84-29f1-46d3-a863-31ef6565ab10`
- **source:** onboarding
- **slug:** `bed-and-breakfast-montino-cene`
- **città:** Cene
- **indirizzo:** Via Campione, 18, 24020 Cene BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-montino-cene
- **sito:** http://www.bbmontino.com/
- **Google Maps:** https://maps.google.com/?cid=7116762158326346891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-montino-cene.it.html

### 22. Hotel & Ristorante sushi Oro
- **id:** `866e0b88-1068-4a9d-a814-a77af957ed60`
- **source:** onboarding
- **slug:** `hotel-ristorante-sushi-oro-argelato`
- **città:** Cento
- **indirizzo:** Via Giovannina, 57, 44042 Cento FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-sushi-oro-argelato
- **sito:** https://emenu-global.sandypos.com/?rid=12228&tid=-1&ver=5
- **Google Maps:** https://maps.google.com/?cid=7899637603073816415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-sushi-oro-argelato.it.html

### 23. Amaltea Bed and Breakfast
- **id:** `a475212d-6a17-4884-994e-db681b81c14a`
- **source:** onboarding
- **slug:** `amaltea-bed-and-breakfast-centola`
- **città:** Centola
- **indirizzo:** Via S. Margherita, 23, 84051 Centola SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amaltea-bed-and-breakfast-centola
- **sito:** http://www.beb-palinuro.it/
- **Google Maps:** https://maps.google.com/?cid=7092290643310628907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amaltea-bed-and-breakfast-centola.it.html

### 24. Grand Hotel San Pietro
- **id:** `9ba19e62-38b6-4385-aa1e-944827a8d84a`
- **source:** onboarding
- **slug:** `grand-hotel-san-pietro-centola`
- **città:** Centola
- **indirizzo:** Corso Carlo Pisacane, 171, 84051 Centola SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-san-pietro-centola
- **sito:** http://www.grandhotelsanpietro.com/?utm_source=google&utm_medium=organic&utm_campaign=google_mybusiness&utm_content=hotel
- **Google Maps:** https://maps.google.com/?cid=267820527791694766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-san-pietro-centola.it.html

### 25. Hotel Borgo Antico
- **id:** `de4aa151-d879-41ae-ab19-71fa5437c56e`
- **source:** onboarding
- **slug:** `hotel-borgo-antico-centola`
- **città:** Centola
- **indirizzo:** Via Vallone Cassiere, 84051 Centola SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-borgo-antico-centola
- **sito:** http://www.cilentoborgoantico.it/
- **Google Maps:** https://maps.google.com/?cid=7615086326272098753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-borgo-antico-centola.it.html

### 26. Hotel Seven Residence
- **id:** `23b2b801-2554-4e34-9542-5485effbfe91`
- **source:** onboarding
- **slug:** `hotel-seven-residence-centola`
- **città:** Centola
- **indirizzo:** Via Piana, SR562, 84051 Centola SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-seven-residence-centola
- **sito:** http://www.hotelsevenresidence.it/
- **Google Maps:** https://maps.google.com/?cid=11915145881592308577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-seven-residence-centola.it.html

### 27. Agriturismo Il Talento Nella Quiete Lago di Como
- **id:** `f2ad7639-6ff3-4fae-9b5c-f3b6fa7d5027`
- **source:** onboarding
- **slug:** `agriturismo-il-talento-nella-quiete-lago-di-como-centro-valle-intelvi`
- **città:** Centro Valle Intelvi
- **indirizzo:** Via al Fareè, 16, 22023 Centro Valle Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-talento-nella-quiete-lago-di-como-centro-valle-intelvi
- **sito:** https://iltalentonellaquiete.com/
- **Google Maps:** https://maps.google.com/?cid=10868206135431920770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-talento-nella-quiete-lago-di-como-centro-valle-intelvi.it.html

### 28. Giardino tra i laghi
- **id:** `c2ce4de9-2e2c-46c0-9c3c-4fa44eba3785`
- **source:** onboarding
- **slug:** `giardino-tra-i-laghi-centro-valle-intelvi`
- **città:** Centro Valle Intelvi
- **indirizzo:** Via Tenente Rigamonti, 26A, 22023 Centro Valle Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardino-tra-i-laghi-centro-valle-intelvi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13555197484672195342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardino-tra-i-laghi-centro-valle-intelvi.it.html

### 29. Hotel La Torre - Valle d'Intelvi, vicino al LAGO DI COMO e di LUGANO Castiglione d'Intelvi
- **id:** `f66fa91a-7afe-4d17-a78f-72494dd926cf`
- **source:** onboarding
- **slug:** `hotel-la-torre-valle-d-intelvi-vicino-al-lago-di-centro-valle-intelvi`
- **città:** Centro Valle Intelvi
- **indirizzo:** Via Roma, località Castiglione, 53, 22023 Centro Valle Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-torre-valle-d-intelvi-vicino-al-lago-di-centro-valle-intelvi
- **sito:** https://www.albergolatorre.net/
- **Google Maps:** https://maps.google.com/?cid=14865340880185565715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-torre-valle-d-intelvi-vicino-al-lago-di-centro-valle-intelvi.it.html

### 30. Villa Simplicitas e Solferino
- **id:** `9d290525-31a7-4a6d-a207-11b149f46cef`
- **source:** onboarding
- **slug:** `villa-simplicitas-e-solferino-centro-valle-intelvi`
- **città:** Centro Valle Intelvi
- **indirizzo:** Localita' Villa Simplicitas, 22023 Centro Valle Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-simplicitas-e-solferino-centro-valle-intelvi
- **sito:** http://www.villasimplicitas.it/
- **Google Maps:** https://maps.google.com/?cid=16662674969746520317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-simplicitas-e-solferino-centro-valle-intelvi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

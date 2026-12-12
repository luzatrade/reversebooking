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

## Batch 037 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Acqua Marina
- **id:** `7ff9723a-338e-470d-bdb0-5f01b24674e6`
- **source:** onboarding
- **slug:** `hotel-acqua-marina-albissola-marina`
- **città:** Albissola Marina
- **indirizzo:** Via Matteo Repetto, 108, 17012 Albissola Marina SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-acqua-marina-albissola-marina
- **sito:** http://www.acquamarinahotel.it/
- **Google Maps:** https://maps.google.com/?cid=3681726825466992780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-acqua-marina-albissola-marina.it.html

### 2. Hotel Europa
- **id:** `869c7e50-3130-4889-b351-df307a0382e3`
- **source:** onboarding
- **slug:** `hotel-europa-albissola-marina`
- **città:** Albissola Marina
- **indirizzo:** Viale Liguria, 22, 17012 Albissola Marina SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-albissola-marina
- **sito:** http://www.hoteleuropaalbissola.com/
- **Google Maps:** https://maps.google.com/?cid=7320647976140079371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-albissola-marina.it.html

### 3. Hotel Garden Albisola marina
- **id:** `82b4b425-b834-4358-91fd-56e5d8b07035`
- **source:** onboarding
- **slug:** `hotel-garden-albisola-marina-albissola-marina`
- **città:** Albissola Marina
- **indirizzo:** Viale Alessandro Faraggiana, 6, 17012 Albissola Marina SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garden-albisola-marina-albissola-marina
- **sito:** http://www.hotelgardenalbissola.com/
- **Google Maps:** https://maps.google.com/?cid=16018707680490246539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garden-albisola-marina-albissola-marina.it.html

### 4. Hotel Nuovo Metropol
- **id:** `f1ddf9dc-e33d-4707-b31b-b95915077b7f`
- **source:** onboarding
- **slug:** `hotel-nuovo-metropol-albissola-marina`
- **città:** Albissola Marina
- **indirizzo:** Via Filippo Gentile, 1, 17012 Albissola Marina SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nuovo-metropol-albissola-marina
- **sito:** http://www.nuovometropol.it/
- **Google Maps:** https://maps.google.com/?cid=4718189634733378353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nuovo-metropol-albissola-marina.it.html

### 5. Joy bandb
- **id:** `f592d721-5b6e-44ca-90cb-9365fe9f87a5`
- **source:** onboarding
- **slug:** `joy-bandb-albissola-marina`
- **città:** Albissola Marina
- **indirizzo:** Via Barrili, 6, 17012 Albissola Marina SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/joy-bandb-albissola-marina
- **sito:** https://joy-bandb.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=9561324946300077697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/joy-bandb-albissola-marina.it.html

### 6. Ostello "Le Stuoie"
- **id:** `a06b7dfa-a564-4a6c-9dbc-4578dd7b7fd0`
- **source:** onboarding
- **slug:** `ostello-le-stuoie-albissola-marina`
- **città:** Albissola Marina
- **indirizzo:** Via Italia, 49, 17012 Albissola Marina SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-le-stuoie-albissola-marina
- **sito:** http://www.lestuoiehostel.it/
- **Google Maps:** https://maps.google.com/?cid=18268571641616944422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-le-stuoie-albissola-marina.it.html

### 7. Soleblu Guesthouse
- **id:** `43446c85-2c70-4e46-97bf-a68665e6fd23`
- **source:** onboarding
- **slug:** `soleblu-guesthouse-albissola-marina`
- **città:** Albissola Marina
- **indirizzo:** Viale Faraggiana, 4, 17012 Albissola Marina SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/soleblu-guesthouse-albissola-marina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1447881482778498171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/soleblu-guesthouse-albissola-marina.it.html

### 8. Vittoria
- **id:** `923de1a2-6228-4347-8a05-8dba97fb7a7f`
- **source:** onboarding
- **slug:** `vittoria-albissola-marina`
- **città:** Albissola Marina
- **indirizzo:** Viale Giovanni Battista Perata, 17012 Albissola Marina SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vittoria-albissola-marina
- **sito:** https://www.booking.com/hotel/it/vittoria-albissola.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=9887128596891811902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vittoria-albissola-marina.it.html

### 9. Agriturismo Laghi d'Insubria Albizzate.
- **id:** `7ea1cf20-289b-4f3b-95cd-d4271567b4e6`
- **source:** onboarding
- **slug:** `agriturismo-laghi-d-insubria-albizzate-albizzate`
- **città:** Albizzate
- **indirizzo:** Via Cascina Bertolina, 5, 21041 Albizzate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-laghi-d-insubria-albizzate-albizzate
- **sito:** http://www.vitinsubria.it/
- **Google Maps:** https://maps.google.com/?cid=1390135018326328162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-laghi-d-insubria-albizzate-albizzate.it.html

### 10. Home Sweet Home Milano Malpensa Airport
- **id:** `53489588-336f-496d-ab29-1f160afe0aac`
- **source:** onboarding
- **slug:** `home-sweet-home-milano-malpensa-airport-albizzate`
- **città:** Albizzate
- **indirizzo:** Via Giovanni XXIII, 108, 21010 Cardano al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/home-sweet-home-milano-malpensa-airport-albizzate
- **sito:** https://staying-at.life/home-sweet-home-cardano-al-campo-italy
- **Google Maps:** https://maps.google.com/?cid=11023064727415201208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/home-sweet-home-milano-malpensa-airport-albizzate.it.html

### 11. Residence Mxp rooms
- **id:** `25215719-938e-41df-bc64-f01991c20d7a`
- **source:** onboarding
- **slug:** `residence-mxp-rooms-albizzate`
- **città:** Albizzate
- **indirizzo:** Via dell'Ongaro, 8, 21010 Cardano al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-mxp-rooms-albizzate
- **sito:** http://www.mxp-rooms.it/
- **Google Maps:** https://maps.google.com/?cid=14450617031305065232&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-mxp-rooms-albizzate.it.html

### 12. The Dreamers B&B
- **id:** `13a3d691-5eaa-4e3a-aff2-b669cfb79c79`
- **source:** onboarding
- **slug:** `the-dreamers-b-b-albizzate`
- **città:** Albizzate
- **indirizzo:** Via Daniele Manin, 19, 21010 Cardano Al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-dreamers-b-b-albizzate
- **sito:** https://thedreamersbandb.top/
- **Google Maps:** https://maps.google.com/?cid=9183363994620283636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-dreamers-b-b-albizzate.it.html

### 13. I Tre Merli
- **id:** `07e00d4f-c454-478c-9f3a-fb3277bf6b03`
- **source:** onboarding
- **slug:** `i-tre-merli-albonese`
- **città:** Albonese
- **indirizzo:** Via Maestra, 36, 27036 Madonna del Campo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-tre-merli-albonese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7046952846764303866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-tre-merli-albonese.it.html

### 14. Ristorante Locanda Milano
- **id:** `52dc423e-121d-41d2-95c4-fdf52a229792`
- **source:** onboarding
- **slug:** `ristorante-locanda-milano-albonese`
- **città:** Albonese
- **indirizzo:** Via Roma, 18, 27025 Gambolo' PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-locanda-milano-albonese
- **sito:** http://www.ristorantemilano.it/
- **Google Maps:** https://maps.google.com/?cid=15532690393553218896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-locanda-milano-albonese.it.html

### 15. Agriturismo Il Sorbo
- **id:** `54abf230-17db-4494-aae1-bb30b21f6f9d`
- **source:** onboarding
- **slug:** `agriturismo-il-sorbo-albosaggia`
- **città:** Albosaggia
- **indirizzo:** Località Campelli snc, 23010 Albosaggia SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-sorbo-albosaggia
- **sito:** https://www.facebook.com/IlSorbodiAlbosaggia
- **Google Maps:** https://maps.google.com/?cid=7312109043564017983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-sorbo-albosaggia.it.html

### 16. Agriturismo Stella Orobica
- **id:** `0603400c-f825-4fce-8dec-824457f9bb9e`
- **source:** onboarding
- **slug:** `agriturismo-stella-orobica-albosaggia`
- **città:** Albosaggia
- **indirizzo:** V. Torchione, 32, 23010 Albosaggia SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-stella-orobica-albosaggia
- **sito:** http://www.stellaorobica.it/
- **Google Maps:** https://maps.google.com/?cid=5822598369967256459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-stella-orobica-albosaggia.it.html

### 17. Agriturismo Terra del Sole
- **id:** `4040d4a8-0e06-4445-bd76-712444daeac0`
- **source:** onboarding
- **slug:** `agriturismo-terra-del-sole-albosaggia`
- **città:** Albosaggia
- **indirizzo:** V. Adda, 2624, 23010 Albosaggia SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terra-del-sole-albosaggia
- **sito:** http://www.alloggiterradelsole.it/
- **Google Maps:** https://maps.google.com/?cid=321270910469014861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terra-del-sole-albosaggia.it.html

### 18. Appartamento Le Chalet
- **id:** `c4208b4e-00f5-49aa-a695-e5071bb3f145`
- **source:** onboarding
- **slug:** `appartamento-le-chalet-albosaggia`
- **città:** Albosaggia
- **indirizzo:** Via Monaci, 11, A23010 Albosaggia SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamento-le-chalet-albosaggia
- **sito:** https://bbcaviro.it/accommodation/appartamento-le-chalet/
- **Google Maps:** https://maps.google.com/?cid=2033364205130293606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamento-le-chalet-albosaggia.it.html

### 19. B&B Ca' Murada
- **id:** `5e67116a-806b-4ec8-ab96-b249abcd418e`
- **source:** onboarding
- **slug:** `b-b-ca-murada-albosaggia`
- **città:** Albosaggia
- **indirizzo:** V. Donadelli, 20, 23100 Albosaggia SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-murada-albosaggia
- **sito:** http://www.camurada.it/
- **Google Maps:** https://maps.google.com/?cid=11099204417613840736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-murada-albosaggia.it.html

### 20. B&B Ca' Virò
- **id:** `4651a073-1b35-4174-a612-83ffba52a507`
- **source:** onboarding
- **slug:** `b-b-ca-viro-albosaggia`
- **città:** Albosaggia
- **indirizzo:** Via Coltra, 21 A, 23010 Torchione SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-viro-albosaggia
- **sito:** http://www.bbcaviro.it/
- **Google Maps:** https://maps.google.com/?cid=6536433136286826081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-viro-albosaggia.it.html

### 21. Cà ROSSA - B&B
- **id:** `2f105d31-9a08-4c75-9966-9fdf754f431d`
- **source:** onboarding
- **slug:** `ca-rossa-b-b-albosaggia`
- **città:** Albosaggia
- **indirizzo:** Via Cà Rossa, 336, 23020 Montagna In Valtellina SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-rossa-b-b-albosaggia
- **sito:** http://www.carossa.eu/
- **Google Maps:** https://maps.google.com/?cid=14421702438483327167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-rossa-b-b-albosaggia.it.html

### 22. Ca' Dottori
- **id:** `ee61d1e3-0ee2-4240-88c9-07789b388e6f`
- **source:** onboarding
- **slug:** `ca-dottori-albosaggia`
- **città:** Albosaggia
- **indirizzo:** Via Dottori, 16, 23010 valtellina SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-dottori-albosaggia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6039781977247192122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-dottori-albosaggia.it.html

### 23. Chalet Monaci Alla Fontana
- **id:** `2b265b4a-e7c6-45b0-bc6b-c3fe2eb13502`
- **source:** onboarding
- **slug:** `chalet-monaci-alla-fontana-albosaggia`
- **città:** Albosaggia
- **indirizzo:** Via Monaci, 12/C, 23010 Albosaggia SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-monaci-alla-fontana-albosaggia
- **sito:** https://www.allogi-lombardia.it/chalet-monaci-alla-fontana-junior-suite/
- **Google Maps:** https://maps.google.com/?cid=6754038721093401511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-monaci-alla-fontana-albosaggia.it.html

### 24. Fiada Holiday Home
- **id:** `6f33e51e-b77b-4433-af77-22a2d6c45c22`
- **source:** onboarding
- **slug:** `fiada-holiday-home-albosaggia`
- **città:** Albosaggia
- **indirizzo:** Via Torre, 10, 23010 Albosaggia SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fiada-holiday-home-albosaggia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17776126390145393766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fiada-holiday-home-albosaggia.it.html

### 25. Hotel Campelli
- **id:** `6fe9be72-2db1-4941-b411-9d272c1586a9`
- **source:** onboarding
- **slug:** `hotel-campelli-albosaggia`
- **città:** Albosaggia
- **indirizzo:** Via Moia, 6, 23010 Albosaggia SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-campelli-albosaggia
- **sito:** https://www.campelli.it/?utm_source=gmb&utm_medium=organic&utm_campaign=maps
- **Google Maps:** https://maps.google.com/?cid=13056099407506745593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-campelli-albosaggia.it.html

### 26. Luna di miele
- **id:** `424b93fc-171c-4ea6-8b04-4d33afc385de`
- **source:** onboarding
- **slug:** `luna-di-miele-albosaggia`
- **città:** Albosaggia
- **indirizzo:** Via Monaci, 165, 23010 Albosaggia SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luna-di-miele-albosaggia
- **sito:** https://luna-di-miele1.webnode.it/contatti/
- **Google Maps:** https://maps.google.com/?cid=745824395584639523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luna-di-miele-albosaggia.it.html

### 27. Orobie Holiday Apartments
- **id:** `c637c79f-2d97-4739-b71b-dbbbc854cdbb`
- **source:** onboarding
- **slug:** `orobie-holiday-apartments-albosaggia`
- **città:** Albosaggia
- **indirizzo:** Vicolo Cà Pedruzzi, 7, 23010 Albosaggia SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/orobie-holiday-apartments-albosaggia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7504291981998583797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/orobie-holiday-apartments-albosaggia.it.html

### 28. Alle Tre Colline Agriturismo e Cantina - Albugnano
- **id:** `b88fdba4-b12a-412d-8369-d68e7a74aeab`
- **source:** onboarding
- **slug:** `alle-tre-colline-agriturismo-e-cantina-albugnano-albugnano`
- **città:** Albugnano
- **indirizzo:** Località Vezzolano, 60, 14022 Albugnano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alle-tre-colline-agriturismo-e-cantina-albugnano-albugnano
- **sito:** http://www.alletrecolline.com/
- **Google Maps:** https://maps.google.com/?cid=13984885546508772068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alle-tre-colline-agriturismo-e-cantina-albugnano-albugnano.it.html

### 29. B&B I colori del Monferrato
- **id:** `9a07805c-e40d-41c1-aae9-f72f46c0bd4d`
- **source:** onboarding
- **slug:** `b-b-i-colori-del-monferrato-albugnano`
- **città:** Albugnano
- **indirizzo:** Via Asti, 10, 14026 Montiglio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-colori-del-monferrato-albugnano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1586559031745031818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-colori-del-monferrato-albugnano.it.html

### 30. B&B Naturin - Vegan Eco Farm
- **id:** `3df0973d-28af-43da-9853-652e25a37c78`
- **source:** onboarding
- **slug:** `b-b-naturin-vegan-eco-farm-albugnano`
- **città:** Albugnano
- **indirizzo:** VIA CASCINA COLOMBARO, 2, 10020 Piazzo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-naturin-vegan-eco-farm-albugnano
- **sito:** https://www.bbnaturin.it/
- **Google Maps:** https://maps.google.com/?cid=5217179521728622081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-naturin-vegan-eco-farm-albugnano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 257 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Locanda del Centro
- **id:** `c497e2d5-3cdd-4931-9b4d-339a2b95c9fb`
- **source:** onboarding
- **slug:** `locanda-del-centro-cambiano`
- **città:** Cambiano
- **indirizzo:** Via Lorenzo Martini, 34, 10020 Cambiano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-centro-cambiano
- **sito:** https://www.locandadelcentrocambiano.com/
- **Google Maps:** https://maps.google.com/?cid=4864046672261621401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-centro-cambiano.it.html

### 2. Agriturismo Al Motto
- **id:** `31be1cc7-cff2-4fda-80e1-d0e2cd23b2ab`
- **source:** onboarding
- **slug:** `agriturismo-al-motto-cambiasca`
- **città:** Cambiasca
- **indirizzo:** Via Sant'Anna, 7, 28814 Cambiasca VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-motto-cambiasca
- **sito:** http://www.agriturismoalmotto.it/
- **Google Maps:** https://maps.google.com/?cid=6802902770930608648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-motto-cambiasca.it.html

### 3. Locanda Il Gallo
- **id:** `c8b06ffc-6ec6-45fa-bd61-0e70de9ae6f4`
- **source:** onboarding
- **slug:** `locanda-il-gallo-cambiasca`
- **città:** Cambiasca
- **indirizzo:** Via S. Carlo, 7, 28831 Feriolo VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-il-gallo-cambiasca
- **sito:** http://www.locandailgallo.com/
- **Google Maps:** https://maps.google.com/?cid=15191512772564688369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-il-gallo-cambiasca.it.html

### 4. B&B La Varda
- **id:** `37f95480-68c3-43b2-884d-524f6cad5585`
- **source:** onboarding
- **slug:** `b-b-la-varda-camburzano`
- **città:** Camburzano
- **indirizzo:** Via Almasso, 4, 13888 Ceresane-Curanuova BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-varda-camburzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15507911067594557668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-varda-camburzano.it.html

### 5. La Locanda dei Cartunè
- **id:** `ad041b7b-cfcc-4b49-bcae-36d877df0bdd`
- **source:** onboarding
- **slug:** `la-locanda-dei-cartune-camerana`
- **città:** Camerana
- **indirizzo:** Via Padre Giovanni Secco, 8, 12070 Tetti CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-dei-cartune-camerana
- **sito:** https://la-locanda-dei-cartun.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=13479113058796303505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-dei-cartune-camerana.it.html

### 6. Rifugio La Pavoncella
- **id:** `90b920c3-5153-4ae6-9fe6-3c3f7d0aca79`
- **source:** onboarding
- **slug:** `rifugio-la-pavoncella-camerana`
- **città:** Camerana
- **indirizzo:** Loc. San Giovanni Belbo, 1, 12072 Camerana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-la-pavoncella-camerana
- **sito:** http://www.rifugiolapavoncella.com/
- **Google Maps:** https://maps.google.com/?cid=12874354064965558080&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-la-pavoncella-camerana.it.html

### 7. Albergo Ristorante da Nazzarè
- **id:** `5bb3bb73-c291-492b-8320-b66ffaa781e9`
- **source:** onboarding
- **slug:** `albergo-ristorante-da-nazzare-camerano`
- **città:** Camerano
- **indirizzo:** Via Aspio Terme, 39, 60021 Camerano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-da-nazzare-camerano
- **sito:** http://www.hotelnazzare.com/
- **Google Maps:** https://maps.google.com/?cid=13101386860046592677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-da-nazzare-camerano.it.html

### 8. Aspio Hotel & Bakery
- **id:** `25e77a8c-11df-4c02-82e2-90973238751b`
- **source:** onboarding
- **slug:** `aspio-hotel-bakery-camerano`
- **città:** Camerano
- **indirizzo:** Via Aspio Terme, snc, 60021 Camerano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aspio-hotel-bakery-camerano
- **sito:** http://www.aspio.it/
- **Google Maps:** https://maps.google.com/?cid=4402028233357033370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aspio-hotel-bakery-camerano.it.html

### 9. Aspio Residence
- **id:** `15d32d0e-9364-43ae-bf03-a23fee972e96`
- **source:** onboarding
- **slug:** `aspio-residence-camerano`
- **città:** Camerano
- **indirizzo:** Via Albano Corneli, Frazione Aspio, 6, 60021 Camerano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aspio-residence-camerano
- **sito:** https://aspioresidence.it/
- **Google Maps:** https://maps.google.com/?cid=4588731514602048700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aspio-residence-camerano.it.html

### 10. Hotel Concorde Camerano
- **id:** `ec43bbbd-6f05-474f-9ba1-4aa69f2642a4`
- **source:** onboarding
- **slug:** `hotel-concorde-camerano-camerano`
- **città:** Camerano
- **indirizzo:** Via Aspio Terme, 191, 60021 Camerano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-concorde-camerano-camerano
- **sito:** https://www.hotelconcordeancona.com/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=5165967448257339523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-concorde-camerano-camerano.it.html

### 11. Palazzo Ruschioni Boutique Hotel
- **id:** `7629a116-d72b-4d30-b0f9-3bc8b4ba74f9`
- **source:** onboarding
- **slug:** `palazzo-ruschioni-boutique-hotel-camerano`
- **città:** Camerano
- **indirizzo:** Via S. Francesco, 22, 60021 Camerano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-ruschioni-boutique-hotel-camerano
- **sito:** http://www.palazzoruschioni.it/
- **Google Maps:** https://maps.google.com/?cid=15554937961954715167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-ruschioni-boutique-hotel-camerano.it.html

### 12. Ristorante Hotel la Perla
- **id:** `e8405d23-ccc9-45af-af12-38c2c5269c48`
- **source:** onboarding
- **slug:** `ristorante-hotel-la-perla-camerano`
- **città:** Camerano
- **indirizzo:** Via Direttissima del Conero, 1/3, 60021 Camerano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-la-perla-camerano
- **sito:** https://www.laperlaristoranteancona.it/
- **Google Maps:** https://maps.google.com/?cid=10421861299585387846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-la-perla-camerano.it.html

### 13. Al Mobile Antico
- **id:** `6010c00e-919f-4e4f-9b40-05b25822ebfa`
- **source:** onboarding
- **slug:** `al-mobile-antico-camerano-casasco`
- **città:** Camerano Casasco
- **indirizzo:** Via Angelo Gatti, 20, 14020 Camerano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-mobile-antico-camerano-casasco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14593198128096097704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-mobile-antico-camerano-casasco.it.html

### 14. da Nonna Irene
- **id:** `13077010-49ad-4793-9094-8589cf7df83e`
- **source:** onboarding
- **slug:** `da-nonna-irene-camerano-casasco`
- **città:** Camerano Casasco
- **indirizzo:** Via Francesco Vercelli, 17, 14020 Camerano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-nonna-irene-camerano-casasco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17799131694088164867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-nonna-irene-camerano-casasco.it.html

### 15. Agriturismo al Maso
- **id:** `ad308085-3f7b-4683-8e63-6c6157581ed3`
- **source:** onboarding
- **slug:** `agriturismo-al-maso-cassiglio`
- **città:** Camerata Cornello
- **indirizzo:** Via Bretto, 16, 24010 Camerata Cornello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-maso-cassiglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9854099175899488893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-maso-cassiglio.it.html

### 16. Agriturismo Il posto delle fragole
- **id:** `db9b9ab6-6b10-4bff-b41b-85cb55711002`
- **source:** onboarding
- **slug:** `agriturismo-il-posto-delle-fragole-camerata-cornello`
- **città:** Camerata Cornello
- **indirizzo:** Via Sentino, 3, 24015 Sentino, San Giovanni Bianco BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-posto-delle-fragole-camerata-cornello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9096897094488003154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-posto-delle-fragole-camerata-cornello.it.html

### 17. La Tana del Tasso Rooms&Breakfast
- **id:** `1966b3a4-5266-4d3d-8655-fe84ebd1b99d`
- **source:** onboarding
- **slug:** `la-tana-del-tasso-rooms-breakfast-camerata-cornello`
- **città:** Camerata Cornello
- **indirizzo:** Via Cornello, 19, 24010 Camerata Cornello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tana-del-tasso-rooms-breakfast-camerata-cornello
- **sito:** http://www.latanadeltassocornello.it/
- **Google Maps:** https://maps.google.com/?cid=16141815913278095848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tana-del-tasso-rooms-breakfast-camerata-cornello.it.html

### 18. Ostello Brembo - Camere e relax
- **id:** `7cff75a7-761c-4482-85e9-634321dc118c`
- **source:** onboarding
- **slug:** `ostello-brembo-camere-e-relax-camerata-cornello`
- **città:** Camerata Cornello
- **indirizzo:** Via Orbrembo, 20, 24010 Camerata Cornello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-brembo-camere-e-relax-camerata-cornello
- **sito:** https://www.ostellobrembo.com/camere
- **Google Maps:** https://maps.google.com/?cid=6964351845778749717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-brembo-camere-e-relax-camerata-cornello.it.html

### 19. ParinaInn-Locanda
- **id:** `6fadf065-dfe7-4ec6-be84-484b6bfc4ff1`
- **source:** onboarding
- **slug:** `parinainn-locanda-camerata-cornello`
- **città:** Camerata Cornello
- **indirizzo:** Via Orbrembo, 106, 24010 Camerata Cornello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parinainn-locanda-camerata-cornello
- **sito:** http://parinainn.it/
- **Google Maps:** https://maps.google.com/?cid=18336611995982249339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parinainn-locanda-camerata-cornello.it.html

### 20. B&B La Quercia che Ride
- **id:** `ba9ee62e-d330-4ca3-9f0d-f64e0daff5c0`
- **source:** onboarding
- **slug:** `b-b-la-quercia-che-ride-camerata-nuova`
- **città:** Camerata Nuova
- **indirizzo:** Località Grottelle snc, Camerata Nuova, 00020, 00020 Camerata Nuova RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-quercia-che-ride-camerata-nuova
- **sito:** https://www.laquerciacheride.it/
- **Google Maps:** https://maps.google.com/?cid=14060440107268715625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-quercia-che-ride-camerata-nuova.it.html

### 21. B&B La Stella Danzante
- **id:** `7b528989-10fc-4894-af1a-2c5a5ad13f06`
- **source:** onboarding
- **slug:** `b-b-la-stella-danzante-camerata-nuova`
- **città:** Camerata Nuova
- **indirizzo:** Loc, Colle Santo Stefano, 5, 00020 Camerata Nuova RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-stella-danzante-camerata-nuova
- **sito:** https://ricardostravelexperience.eu/la-stella-danzante-b-amp-b-italy
- **Google Maps:** https://maps.google.com/?cid=11017491107806629484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-stella-danzante-camerata-nuova.it.html

### 22. b&b Villa Arboretum
- **id:** `f0387d58-f24f-462e-ad94-3920329e6563`
- **source:** onboarding
- **slug:** `b-b-villa-arboretum-camerata-nuova`
- **città:** Camerata Nuova
- **indirizzo:** SP48b, 00020 Camerata Nuova RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-arboretum-camerata-nuova
- **sito:** http://www.villaarboretum.com/
- **Google Maps:** https://maps.google.com/?cid=17543115431346001519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-arboretum-camerata-nuova.it.html

### 23. Elle Shelter
- **id:** `b0f43728-d273-48ee-8cd2-71c48a821b8e`
- **source:** onboarding
- **slug:** `elle-shelter-camerata-nuova`
- **città:** Camerata Nuova
- **indirizzo:** Via della Torre, 2, 67067 Scanzano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elle-shelter-camerata-nuova
- **sito:** http://www.booking.com/Share-dbj5Om
- **Google Maps:** https://maps.google.com/?cid=945059578360876282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elle-shelter-camerata-nuova.it.html

### 24. B&B La Grancia
- **id:** `4cedb64d-87bf-4f76-a448-3d487e32e1d1`
- **source:** onboarding
- **slug:** `b-b-la-grancia-camerata-picena`
- **città:** Camerata Picena
- **indirizzo:** Via Grancetta, 193, 60033 Grancetta AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-grancia-camerata-picena
- **sito:** https://www.bblagrancia.it/
- **Google Maps:** https://maps.google.com/?cid=5351385538810542424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-grancia-camerata-picena.it.html

### 25. Locanda delle Saline
- **id:** `2f19ad75-7b21-42ce-9c67-b597a780c8bf`
- **source:** onboarding
- **slug:** `locanda-delle-saline-camerata-picena`
- **città:** Camerata Picena
- **indirizzo:** Via Saline, 9, 60020 Camerata Picena AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-delle-saline-camerata-picena
- **sito:** http://www.agriturismolesaline.it/
- **Google Maps:** https://maps.google.com/?cid=13760002705338898413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-delle-saline-camerata-picena.it.html

### 26. Meris affittacamere
- **id:** `558e0fb4-8401-445d-99ff-c104ebcbabe8`
- **source:** onboarding
- **slug:** `meris-affittacamere-camerata-picena`
- **città:** Camerata Picena
- **indirizzo:** Via Toscana, 24, 60030 Sant'Ubaldo AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/meris-affittacamere-camerata-picena
- **sito:** https://wanderlodge.eu/meris-affittacamere-italy
- **Google Maps:** https://maps.google.com/?cid=8957395378676290940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/meris-affittacamere-camerata-picena.it.html

### 27. B&B Villa Noemi
- **id:** `4a300a89-2022-47be-9b9c-11c7fe26b741`
- **source:** onboarding
- **slug:** `b-b-villa-noemi-cameri`
- **città:** Cameri
- **indirizzo:** Via F. Baracca, 14, 28062 Cameri (NO)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-noemi-cameri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=467042193808639579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-noemi-cameri.it.html

### 28. Corte Langosco
- **id:** `0e18de72-0d41-4e7a-a2aa-10295901fac0`
- **source:** onboarding
- **slug:** `corte-langosco-cameri`
- **città:** Cameri
- **indirizzo:** Cascina Picchetta, 95, 28062 Cameri NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-langosco-cameri
- **sito:** http://www.cortelangosco.it/
- **Google Maps:** https://maps.google.com/?cid=6444522478480796657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-langosco-cameri.it.html

### 29. Hotel Camelia
- **id:** `beb0b655-7fa1-4caa-aea5-ff28566b72d4`
- **source:** onboarding
- **slug:** `hotel-camelia-cameri`
- **città:** Cameri
- **indirizzo:** Str. per Novara, 131, 28062 Cameri NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-camelia-cameri
- **sito:** http://www.hotel-camelia.it/
- **Google Maps:** https://maps.google.com/?cid=8838260295056748591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-camelia-cameri.it.html

### 30. Villa Calcaterra
- **id:** `ce05b460-9a44-4ba9-94e2-58d2ff8910b0`
- **source:** onboarding
- **slug:** `villa-calcaterra-cameri`
- **città:** Cameri
- **indirizzo:** Via Piave, 2, 28062 Cameri NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-calcaterra-cameri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5472507047846556010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-calcaterra-cameri.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

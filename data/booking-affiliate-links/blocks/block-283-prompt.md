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

## Batch 283 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Cà 'd Carlot
- **id:** `3cdbc81e-ae0e-435f-a67a-fd133f359bb8`
- **source:** onboarding
- **slug:** `ca-d-carlot-cantarana`
- **città:** Cantarana
- **indirizzo:** Regione Bricco Morra, 11, 14010 Cantarana AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-d-carlot-cantarana
- **sito:** http://www.cadcarlot.it/
- **Google Maps:** https://maps.google.com/?cid=11728335117887870373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-d-carlot-cantarana.it.html

### 2. Cascina Caldera ASTI - Affittacamere con ristorazione
- **id:** `c0299816-2dc6-468e-b509-1e39cbc8ca46`
- **source:** onboarding
- **slug:** `cascina-caldera-asti-affittacamere-con-ristorazi-cantarana`
- **città:** Cantarana
- **indirizzo:** Regione Torrazzo, 9, 14010 Cantarana AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-caldera-asti-affittacamere-con-ristorazi-cantarana
- **sito:** https://www.cascinacaldera.com/
- **Google Maps:** https://maps.google.com/?cid=14197128069404357642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-caldera-asti-affittacamere-con-ristorazi-cantarana.it.html

### 3. Cascina Martinetta
- **id:** `b4668135-f038-4f13-a957-04be8a29d1ca`
- **source:** onboarding
- **slug:** `cascina-martinetta-cantarana`
- **città:** Cantarana
- **indirizzo:** Borgata Martinetta, 14015 San Pietro AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-martinetta-cantarana
- **sito:** http://cascinamartinetta.onuniverse.com/
- **Google Maps:** https://maps.google.com/?cid=11179794757417243567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-martinetta-cantarana.it.html

### 4. Il Martinetto
- **id:** `5fe26d9d-2a7f-4f32-b261-bf1e9a8e7608`
- **source:** onboarding
- **slug:** `il-martinetto-cantarana`
- **città:** Cantarana
- **indirizzo:** Via del Martinetto, 10, 14010 Cantarana AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-martinetto-cantarana
- **sito:** http://www.ilmartinetto.it/
- **Google Maps:** https://maps.google.com/?cid=7973215512443880649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-martinetto-cantarana.it.html

### 5. La Terrazza Affittacamere
- **id:** `49421d45-16c6-418f-a07e-122a760fbdb5`
- **source:** onboarding
- **slug:** `la-terrazza-affittacamere-cantarana`
- **città:** Cantarana
- **indirizzo:** Regione Palazzasso, 36/5, 14010 Cantarana AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-affittacamere-cantarana
- **sito:** https://laterrazzaaffittacamere.com/
- **Google Maps:** https://maps.google.com/?cid=11388556138256740380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-affittacamere-cantarana.it.html

### 6. Hotel Ristorante Pizzeria Eden
- **id:** `67f1ae74-9080-4a51-a2cd-a6171c7744d5`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-eden-cantello`
- **città:** Cantello
- **indirizzo:** Via Elvezia, 39, 21050 Cantello VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-eden-cantello
- **sito:** https://www.edenhotelristorante.it/
- **Google Maps:** https://maps.google.com/?cid=1233600489617169189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-eden-cantello.it.html

### 7. Madonnina Albergo Ristorante
- **id:** `be960428-e49a-4b72-9862-f5e59dd662c6`
- **source:** onboarding
- **slug:** `madonnina-albergo-ristorante-albiolo`
- **città:** Cantello
- **indirizzo:** Largo Lanfranco da Ligurno, 1, 21050 Cantello VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/madonnina-albergo-ristorante-albiolo
- **sito:** https://www.madonnina.it/
- **Google Maps:** https://maps.google.com/?cid=13180194327868868144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/madonnina-albergo-ristorante-albiolo.it.html

### 8. Agriturismo Il Borgo nel Bosco
- **id:** `c3d50dd6-5422-4d08-92b3-cd95ee921199`
- **source:** onboarding
- **slug:** `agriturismo-il-borgo-nel-bosco-canterano`
- **città:** Canterano
- **indirizzo:** Via di Codoccia, 1, 00020 Canterano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-borgo-nel-bosco-canterano
- **sito:** https://www.ilborgonelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=3306595971016144772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-borgo-nel-bosco-canterano.it.html

### 9. Hotel Stazione di Posta
- **id:** `97aac7c0-7cb4-4c37-9fc5-897149ae44c8`
- **source:** onboarding
- **slug:** `hotel-stazione-di-posta-cantiano`
- **città:** Cantiano
- **indirizzo:** Via Flaminia, km 221 230, 61044 Cantiano PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stazione-di-posta-cantiano
- **sito:** http://hotel-stazione-di-posta.com.es/
- **Google Maps:** https://maps.google.com/?cid=3173515428543009534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stazione-di-posta-cantiano.it.html

### 10. La Stazione Di Posta
- **id:** `65a03b38-13e5-40ce-a1dd-7ed075b08870`
- **source:** onboarding
- **slug:** `la-stazione-di-posta-cantiano`
- **città:** Cantiano
- **indirizzo:** SS3, 61044 Cantiano PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stazione-di-posta-cantiano
- **sito:** http://www.lastazionediposta.com/
- **Google Maps:** https://maps.google.com/?cid=9193567273432289257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stazione-di-posta-cantiano.it.html

### 11. OSTELLO DEL VOLO
- **id:** `e5413444-596c-488a-b14d-9957745f0b37`
- **source:** onboarding
- **slug:** `ostello-del-volo-cantiano`
- **città:** Cantiano
- **indirizzo:** Frazione Villa Scirca, 32, 06028 Scirca PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-del-volo-cantiano
- **sito:** https://www.ostellodelvolo.com/
- **Google Maps:** https://maps.google.com/?cid=4553365513800644212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-del-volo-cantiano.it.html

### 12. Serendipity, Boutique Country House
- **id:** `2ed45339-2997-4adc-8c01-93387854e136`
- **source:** onboarding
- **slug:** `serendipity-boutique-country-house-cantiano`
- **città:** Cantiano
- **indirizzo:** Località S. Rocco, 11, 61044 Cantiano PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/serendipity-boutique-country-house-cantiano
- **sito:** http://www.serendipitycantiano.it/
- **Google Maps:** https://maps.google.com/?cid=3448450502661049517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/serendipity-boutique-country-house-cantiano.it.html

### 13. Albergo Ristorante Cantoira ****
- **id:** `a3dba478-7c2e-4dfc-9823-e63115e24d41`
- **source:** onboarding
- **slug:** `albergo-ristorante-cantoira-cantoira`
- **città:** Cantoira
- **indirizzo:** Via Roma, 137, 10070 Cantoira TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-cantoira-cantoira
- **sito:** http://www.albergoristorantecantoira.com/
- **Google Maps:** https://maps.google.com/?cid=1020597542074957099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-cantoira-cantoira.it.html

### 14. Camping La Roccia
- **id:** `24df7823-0e63-41ea-a7a3-cf3d3f52f208`
- **source:** onboarding
- **slug:** `camping-la-roccia-cantoira`
- **città:** Cantoira
- **indirizzo:** Strada Provinciale 33 dir 1, 1, 10070 Cantoira TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-la-roccia-cantoira
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16092786959295790608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-la-roccia-cantoira.it.html

### 15. Rifugio Salvin
- **id:** `fcf4b49c-02cc-4b30-803b-e76a71800c7f`
- **source:** onboarding
- **slug:** `rifugio-salvin-cantoira`
- **città:** Cantoira
- **indirizzo:** Località Salvin, 10070 Monastero di Lanzo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-salvin-cantoira
- **sito:** http://www.rifugiosalvin.it/
- **Google Maps:** https://maps.google.com/?cid=14046715789390756916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-salvin-cantoira.it.html

### 16. Cant del Gal
- **id:** `b0d99d3b-cd97-4e24-b2f6-ee9a4962b947`
- **source:** onboarding
- **slug:** `cant-del-gal-cant`
- **città:** Cantù
- **indirizzo:** Localita' Sabbionade, 1, 38054 Fiera di Primiero TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cant-del-gal-cant
- **sito:** http://www.cantdelgal.it/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=4541775019370847702&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cant-del-gal-cant.it.html

### 17. Agriturismo Le Macine- Poggio Cono,TE
- **id:** `577aa107-dce7-47b0-9b45-52436bdd2afe`
- **source:** onboarding
- **slug:** `agriturismo-le-macine-poggio-cono-te-canzano`
- **città:** Canzano
- **indirizzo:** Frazione, 64100 Poggio Cono TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-macine-poggio-cono-te-canzano
- **sito:** http://www.agrilemacine.it/index.asp
- **Google Maps:** https://maps.google.com/?cid=5992041997431440272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-macine-poggio-cono-te-canzano.it.html

### 18. Bed and Breakfast Memory
- **id:** `149b0157-c2eb-4c74-b0e0-2009f06ad7de`
- **source:** onboarding
- **slug:** `bed-and-breakfast-memory-canzano`
- **città:** Canzano
- **indirizzo:** Via Macera, 16, 64020 Canzano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-memory-canzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9534224623391637025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-memory-canzano.it.html

### 19. Casina Margherita
- **id:** `36c3fbfb-ab11-4d0f-94cb-7273205908c8`
- **source:** onboarding
- **slug:** `casina-margherita-canzano`
- **città:** Canzano
- **indirizzo:** Località Casale, 15, 64020 Canzano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casina-margherita-canzano
- **sito:** http://www.cerullispinozzi.it/la-casina/
- **Google Maps:** https://maps.google.com/?cid=9621043001126639260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casina-margherita-canzano.it.html

### 20. Hotel Villa Gobbi (3 stelle)
- **id:** `e8f4dee9-c37b-46ea-bdd7-822b84f3c94a`
- **source:** onboarding
- **slug:** `hotel-villa-gobbi-3-stelle-canzano`
- **città:** Canzano
- **indirizzo:** SS150, 323, 64020 Castelnuovo Vomano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-gobbi-3-stelle-canzano
- **sito:** http://www.villagobbi.com/
- **Google Maps:** https://maps.google.com/?cid=71999265193326535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-gobbi-3-stelle-canzano.it.html

### 21. La Grande Quercia
- **id:** `9ea38b7f-d5d1-40fe-9828-1eeead42d3ae`
- **source:** onboarding
- **slug:** `la-grande-quercia-canzano`
- **città:** Canzano
- **indirizzo:** Contrada Fontanella, 64100 Caprafico TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-grande-quercia-canzano
- **sito:** http://www.lagrandequercia-abruzzo.com/
- **Google Maps:** https://maps.google.com/?cid=2885322066230585039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-grande-quercia-canzano.it.html

### 22. Albergo Sorgente
- **id:** `efd93a80-0b53-422f-8382-9079b24675ab`
- **source:** onboarding
- **slug:** `albergo-sorgente-annone-di-brianza`
- **città:** Canzo
- **indirizzo:** Via Gajum, 36, 22035 Canzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sorgente-annone-di-brianza
- **sito:** http://www.albergosorgente.com/
- **Google Maps:** https://maps.google.com/?cid=3676857206546138720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sorgente-annone-di-brianza.it.html

### 23. B&B La Corte del Segrino
- **id:** `9a818c22-8f28-4bde-b7af-b0befd73a1c8`
- **source:** onboarding
- **slug:** `b-b-la-corte-del-segrino-canzo`
- **città:** Canzo
- **indirizzo:** Via Segrino, 7/F, 22035 Canzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-del-segrino-canzo
- **sito:** https://www.facebook.com/lacortedelsegrino
- **Google Maps:** https://maps.google.com/?cid=16913391627708147191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-del-segrino-canzo.it.html

### 24. Il Mulino di Valeria
- **id:** `52801f4f-6889-446c-a885-edd268da0c8e`
- **source:** onboarding
- **slug:** `il-mulino-di-valeria-canzo`
- **città:** Canzo
- **indirizzo:** Via Gajum, 31F, 22035 Canzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-mulino-di-valeria-canzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11634707451234131445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-mulino-di-valeria-canzo.it.html

### 25. Lake house canzo
- **id:** `610c5eff-5f94-4ba0-86cc-5f0115caed45`
- **source:** onboarding
- **slug:** `lake-house-canzo-canzo`
- **città:** Canzo
- **indirizzo:** Via Torretta, 7, 22035 Canzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lake-house-canzo-canzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2363812344673120100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lake-house-canzo-canzo.it.html

### 26. Hotel All'Orologio
- **id:** `6d5581bb-2a5e-4296-b490-74238cbc1e9b`
- **source:** onboarding
- **slug:** `hotel-all-orologio-caorle`
- **città:** Caorle
- **indirizzo:** Via del Quadrante, 2, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-all-orologio-caorle
- **sito:** http://www.hotelorologiocaorle.com/
- **Google Maps:** https://maps.google.com/?cid=15472815387179929206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-all-orologio-caorle.it.html

### 27. Hotel Ambassador
- **id:** `907e074d-3edc-4edc-ae99-f280bb247b32`
- **source:** onboarding
- **slug:** `hotel-ambassador-caorle`
- **città:** Caorle
- **indirizzo:** Via Giovanni da Verazzano, 4, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ambassador-caorle
- **sito:** http://www.caorlehotel.it/
- **Google Maps:** https://maps.google.com/?cid=15278754339058925483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ambassador-caorle.it.html

### 28. Hotel Austria
- **id:** `9747d967-31d0-4b37-b4ca-b81a7080c937`
- **source:** onboarding
- **slug:** `hotel-austria-caorle`
- **città:** Caorle
- **indirizzo:** Via della Serenissima, 15, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-austria-caorle
- **sito:** http://www.hotelaustria.it/
- **Google Maps:** https://maps.google.com/?cid=6443713599292984002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-austria-caorle.it.html

### 29. Hotel Bellevue
- **id:** `14c52097-04a7-4650-b576-fb0a197eb599`
- **source:** onboarding
- **slug:** `hotel-bellevue-caorle`
- **città:** Caorle
- **indirizzo:** Piazza Alcide De Gasperi, 3, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bellevue-caorle
- **sito:** https://www.hotelbellevuecaorle.it/
- **Google Maps:** https://maps.google.com/?cid=9639318634288861455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bellevue-caorle.it.html

### 30. Hotel Continental
- **id:** `c18bd6e8-9540-468e-9e44-ae807857e360`
- **source:** onboarding
- **slug:** `hotel-continental-caorle`
- **città:** Caorle
- **indirizzo:** Lungomare Trieste, 49, 30021 Caorle VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-continental-caorle
- **sito:** http://www.hotelcontinentalcaorle.it/
- **Google Maps:** https://maps.google.com/?cid=5808375097453035093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-continental-caorle.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

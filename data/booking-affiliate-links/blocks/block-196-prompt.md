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

## Batch 196 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Park Hotel Ripaverde
- **id:** `26b6daa8-5fb3-4004-9024-d7421c6bd178`
- **source:** onboarding
- **slug:** `park-hotel-ripaverde-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** Viale Giovanni XXIII, 36, 50032 Borgo San Lorenzo FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-ripaverde-borgo-san-lorenzo
- **sito:** http://www.ripaverde.it/
- **Google Maps:** https://maps.google.com/?cid=226066414512962492&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-ripaverde-borgo-san-lorenzo.it.html

### 2. Villa la Topaia
- **id:** `2f851d19-c46c-4d25-acff-4416a6572c23`
- **source:** onboarding
- **slug:** `villa-la-topaia-borgo-san-lorenzo`
- **città:** Borgo San Lorenzo
- **indirizzo:** Via S. Giovanni Maggiore, 58, 50032 Borgo San Lorenzo FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-la-topaia-borgo-san-lorenzo
- **sito:** http://www.agriturismolatopaia.it/
- **Google Maps:** https://maps.google.com/?cid=1170001808649274771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-la-topaia-borgo-san-lorenzo.it.html

### 3. Agriturismo Raimondi Cominesi Amilcare
- **id:** `603e0434-d462-472e-a879-58dfd23d1f62`
- **source:** onboarding
- **slug:** `agriturismo-raimondi-cominesi-amilcare-borgo-san-siro`
- **città:** Borgo San Siro
- **indirizzo:** Località Fornazzo, 27026 Madonna delle Bozzole PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-raimondi-cominesi-amilcare-borgo-san-siro
- **sito:** https://www.agriturismoraimondi.it/
- **Google Maps:** https://maps.google.com/?cid=2550766093696637562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-raimondi-cominesi-amilcare-borgo-san-siro.it.html

### 4. Yoghi & Bubu - Appartamenti Per Brevi Periodi/Casa Vacanze/ B&B Cir018018
- **id:** `f64a584f-5d1e-4bad-8323-b22b71701952`
- **source:** onboarding
- **slug:** `yoghi-bubu-appartamenti-per-brevi-periodi-casa-v-borgo-san-siro`
- **città:** Borgo San Siro
- **indirizzo:** Via Maestra, 70, 27020 Borgo San Siro PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/yoghi-bubu-appartamenti-per-brevi-periodi-casa-v-borgo-san-siro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3467366048680472055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/yoghi-bubu-appartamenti-per-brevi-periodi-casa-v-borgo-san-siro.it.html

### 5. Antica Casa Balsari
- **id:** `e974d0f5-c95c-4c01-8451-f68af5c32420`
- **source:** onboarding
- **slug:** `antica-casa-balsari-borgo-ticino`
- **città:** Borgo Ticino
- **indirizzo:** Piazza Martiri, 16, 28040 Borgo Ticino NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-casa-balsari-borgo-ticino
- **sito:** https://www.anticacasabalsari.it/
- **Google Maps:** https://maps.google.com/?cid=13765731920976075308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-casa-balsari-borgo-ticino.it.html

### 6. B&B La Cascina di Monia e Mario
- **id:** `1e086a62-229f-4fff-ad5a-2e02c40a46d9`
- **source:** onboarding
- **slug:** `b-b-la-cascina-di-monia-e-mario-borgo-ticino`
- **città:** Borgo Ticino
- **indirizzo:** Via dei Cesari, 23, 28040 Borgo Ticino NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-cascina-di-monia-e-mario-borgo-ticino
- **sito:** http://www.lacascinadimoniaemario.it/
- **Google Maps:** https://maps.google.com/?cid=8003810265017658178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-cascina-di-monia-e-mario-borgo-ticino.it.html

### 7. Cascina Baselli
- **id:** `fb5e750d-594e-481f-8e4e-2ab35a068bd7`
- **source:** onboarding
- **slug:** `cascina-baselli-borgo-ticino`
- **città:** Borgo Ticino
- **indirizzo:** Via Labriola, 3, 28040 Borgo Ticino NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-baselli-borgo-ticino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13377482557384846228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-baselli-borgo-ticino.it.html

### 8. Albergo Ristorante Riviera
- **id:** `649c6aaf-01e9-4339-9235-033be6d0775e`
- **source:** onboarding
- **slug:** `albergo-ristorante-riviera-borgo-tossignano`
- **città:** Borgo Tossignano
- **indirizzo:** Via Montanara Nord, 39, 40021 Borgo Tossignano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-riviera-borgo-tossignano
- **sito:** https://www.facebook.com/albergo.riviera
- **Google Maps:** https://maps.google.com/?cid=3772866375262958199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-riviera-borgo-tossignano.it.html

### 9. B&B di Paola e Luca
- **id:** `06c1c52e-ade4-441b-bab3-bba8aa81897e`
- **source:** onboarding
- **slug:** `b-b-di-paola-e-luca-borgo-tossignano`
- **città:** Borgo Tossignano
- **indirizzo:** Via Rio Gambellaro, 1b, 40021 Borgo Tossignano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-di-paola-e-luca-borgo-tossignano
- **sito:** https://www.bedandbreakfast.eu/it/a/u7zNddqqUIFm/bb-di-paola-e-luca
- **Google Maps:** https://maps.google.com/?cid=14369002461759686295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-di-paola-e-luca-borgo-tossignano.it.html

### 10. Cà vanello b&bio
- **id:** `9b594eb9-bd42-4394-af42-2a46ce61f9fd`
- **source:** onboarding
- **slug:** `ca-vanello-b-bio-borgo-tossignano`
- **città:** Borgo Tossignano
- **indirizzo:** Via Montanara Sud, 24, 40021 Borgo Tossignano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-vanello-b-bio-borgo-tossignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15880823545164261142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-vanello-b-bio-borgo-tossignano.it.html

### 11. Collina Lindo
- **id:** `60d3a1a3-ffd4-480a-81fd-8f7de5e6f3dc`
- **source:** onboarding
- **slug:** `collina-lindo-borgo-tossignano`
- **città:** Borgo Tossignano
- **indirizzo:** Via Rio Mescola, 8, 40021 Borgo Tossignano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/collina-lindo-borgo-tossignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17713980555853763496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/collina-lindo-borgo-tossignano.it.html

### 12. horvàth imre egyhazashollos
- **id:** `9c05ec51-ac50-4dd9-8b5f-265e9797cfe5`
- **source:** onboarding
- **slug:** `horvath-imre-egyhazashollos-borgo-tossignano`
- **città:** Borgo Tossignano
- **indirizzo:** Via Rio Mescola, 16, 40021 Borgo Tossignano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/horvath-imre-egyhazashollos-borgo-tossignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11419680325506724022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/horvath-imre-egyhazashollos-borgo-tossignano.it.html

### 13. Ostello dei Gessi
- **id:** `3557a666-0567-4c38-bdac-d2c523a22851`
- **source:** onboarding
- **slug:** `ostello-dei-gessi-borgo-tossignano`
- **città:** Borgo Tossignano
- **indirizzo:** Piazza Andrea Costa, 13, 40021 Tossignano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-dei-gessi-borgo-tossignano
- **sito:** http://prolocoborgotossignano.it/ostello-dei-gessi/
- **Google Maps:** https://maps.google.com/?cid=13017146869764542455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-dei-gessi-borgo-tossignano.it.html

### 14. Secret Garden of Tossignano
- **id:** `2e7dbac3-4135-4b86-950b-dd6013969903`
- **source:** onboarding
- **slug:** `secret-garden-of-tossignano-borgo-tossignano`
- **città:** Borgo Tossignano
- **indirizzo:** Via Castiglione, 20, 40021 Tossignano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/secret-garden-of-tossignano-borgo-tossignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15172525673036334193&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/secret-garden-of-tossignano-borgo-tossignano.it.html

### 15. Agriturismo Biologico Terra Antica
- **id:** `0a52c511-d161-4290-ab4f-10f28e021a19`
- **source:** onboarding
- **slug:** `agriturismo-biologico-terra-antica-borgo-val-di-taro`
- **città:** Borgo Val di Taro
- **indirizzo:** Località Cappella di San Martino, 31, 43043 Borgo Val di Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-biologico-terra-antica-borgo-val-di-taro
- **sito:** http://www.terra-antica.it/
- **Google Maps:** https://maps.google.com/?cid=11041550168828833609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-biologico-terra-antica-borgo-val-di-taro.it.html

### 16. Agriturismo Il Noce d'Oro
- **id:** `417ea213-3826-4999-a4e0-aa8397a27ca3`
- **source:** onboarding
- **slug:** `agriturismo-il-noce-d-oro-borgo-val-di-taro`
- **città:** Borgo Val di Taro
- **indirizzo:** Localita' Il Fornello, Frazione di San Martino, 26, 43043 Borgo Val di Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-noce-d-oro-borgo-val-di-taro
- **sito:** http://www.ilnocedoro.it/
- **Google Maps:** https://maps.google.com/?cid=14581586252915930196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-noce-d-oro-borgo-val-di-taro.it.html

### 17. Agriturismo Le Querciole
- **id:** `b3022e8c-8574-47e9-88cb-efec4077b535`
- **source:** onboarding
- **slug:** `agriturismo-le-querciole-borgo-val-di-taro`
- **città:** Borgo Val di Taro
- **indirizzo:** Localita San Pietro 3, 43043 Borgo Val di Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-querciole-borgo-val-di-taro
- **sito:** http://www.agriturismo-lequerciole.it/
- **Google Maps:** https://maps.google.com/?cid=9658878911589322896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-querciole-borgo-val-di-taro.it.html

### 18. Albergo Bar Firenze
- **id:** `29260fae-8208-4f30-8ed2-1451991e417b`
- **source:** onboarding
- **slug:** `albergo-bar-firenze-borgo-val-di-taro`
- **città:** Borgo Val di Taro
- **indirizzo:** Piazza Giuseppe Verdi, 3, 43043 Borgo Val di Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bar-firenze-borgo-val-di-taro
- **sito:** http://www.albergo-firenze.it/
- **Google Maps:** https://maps.google.com/?cid=5572552839985774680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bar-firenze-borgo-val-di-taro.it.html

### 19. Albergo Roma
- **id:** `ca339e6a-cbc3-400f-88fc-42a454e30c8a`
- **source:** onboarding
- **slug:** `albergo-roma-borgo-val-di-taro`
- **città:** Borgo Val di Taro
- **indirizzo:** Largo Roma, 9, 43043 Borgo Val di Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-roma-borgo-val-di-taro
- **sito:** http://www.nuovoalbergoroma.it/
- **Google Maps:** https://maps.google.com/?cid=11542936328692129771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-roma-borgo-val-di-taro.it.html

### 20. B&B Borgoeden
- **id:** `b13bd751-92f6-4f74-bf5f-5df219ceab85`
- **source:** onboarding
- **slug:** `b-b-borgoeden-borgo-val-di-taro`
- **città:** Borgo Val di Taro
- **indirizzo:** Località Marzocco di Brunelli, 48, 43043 Borgo Val di Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgoeden-borgo-val-di-taro
- **sito:** https://santiagorecommends.eu/borgoeden-italy
- **Google Maps:** https://maps.google.com/?cid=12345195145849515466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgoeden-borgo-val-di-taro.it.html

### 21. B&B Rose e Cioccolato
- **id:** `503f4a97-85e2-485b-b4fa-200b7724cf43`
- **source:** onboarding
- **slug:** `b-b-rose-e-cioccolato-borgo-val-di-taro`
- **città:** Borgo Val di Taro
- **indirizzo:** Località Brunelli, 22, 43043 Borgo Val di Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rose-e-cioccolato-borgo-val-di-taro
- **sito:** http://www.rosecioccolato.com/
- **Google Maps:** https://maps.google.com/?cid=14757072520692566825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rose-e-cioccolato-borgo-val-di-taro.it.html

### 22. LIBERTY ROOM AND BREAKFAST
- **id:** `9f2991e0-4961-4197-b417-402bc904d265`
- **source:** onboarding
- **slug:** `liberty-room-and-breakfast-borgo-val-di-taro`
- **città:** Borgo Val di Taro
- **indirizzo:** Via Montegrappa, 4, 43043 Borgo Val di Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/liberty-room-and-breakfast-borgo-val-di-taro
- **sito:** http://www.libertyroomandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=6531044628723169089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/liberty-room-and-breakfast-borgo-val-di-taro.it.html

### 23. AGRITURISMO Az.Agr. SAETTA' di Marco Casagrande
- **id:** `c0cb8427-42bd-461f-afd8-855a697733f4`
- **source:** onboarding
- **slug:** `agriturismo-az-agr-saetta-di-marco-casagrande-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Saettà, 155, 32026 Lentiai BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-az-agr-saetta-di-marco-casagrande-borgo-valbelluna
- **sito:** http://agriturismosaetta-dolomiti.it/
- **Google Maps:** https://maps.google.com/?cid=14909031321295966265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-az-agr-saetta-di-marco-casagrande-borgo-valbelluna.it.html

### 24. Agriturismo Bon Tajer
- **id:** `e2e8f680-4578-4b57-9327-bdb555eb48b9`
- **source:** onboarding
- **slug:** `agriturismo-bon-tajer-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Colderù, 112, 32026 Lentiai BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bon-tajer-borgo-valbelluna
- **sito:** http://www.bontajer.it/
- **Google Maps:** https://maps.google.com/?cid=12814478677640423384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bon-tajer-borgo-valbelluna.it.html

### 25. Agriturismo Ca' Ribelli
- **id:** `f54bef66-7367-429e-9572-cdc42468bb85`
- **source:** onboarding
- **slug:** `agriturismo-ca-ribelli-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Rive di Villa, 60, 32026 Borgo Valbelluna BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-ribelli-borgo-valbelluna
- **sito:** https://www.arcaprealpina.it/agriturismo/
- **Google Maps:** https://maps.google.com/?cid=14701745353128924381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-ribelli-borgo-valbelluna.it.html

### 26. Agriturismo Casa Marietta
- **id:** `8685214a-ddb8-4f54-85d2-5e83a20a09ff`
- **source:** onboarding
- **slug:** `agriturismo-casa-marietta-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Campo, 5, 32026 Borgo Valbelluna BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-marietta-borgo-valbelluna
- **sito:** https://casamarietta.eu/
- **Google Maps:** https://maps.google.com/?cid=11236341026655754406&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-marietta-borgo-valbelluna.it.html

### 27. Agriturismo Fattoria Ortoalpino
- **id:** `ad6cb6e0-7231-4b0c-bb35-1920d720fb91`
- **source:** onboarding
- **slug:** `agriturismo-fattoria-ortoalpino-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Località Confos, 69/a, 32026 Borgo Valbelluna BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fattoria-ortoalpino-borgo-valbelluna
- **sito:** http://www.ortoalpino.it/
- **Google Maps:** https://maps.google.com/?cid=8729601069027019694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fattoria-ortoalpino-borgo-valbelluna.it.html

### 28. agriturismo la casa nei boschi
- **id:** `a92bc4b8-5c1b-4a05-8c3e-451f828f0665`
- **source:** onboarding
- **slug:** `agriturismo-la-casa-nei-boschi-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Boschi, 14, 32026 Borgo Valbelluna BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-casa-nei-boschi-borgo-valbelluna
- **sito:** https://agriturismo-la-casa-nei-boschi.it/
- **Google Maps:** https://maps.google.com/?cid=1710674726866274557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-casa-nei-boschi-borgo-valbelluna.it.html

### 29. Antica Villa Sophie B&B
- **id:** `c7d1115a-1a45-490b-9f0c-e8e78d784e2b`
- **source:** onboarding
- **slug:** `antica-villa-sophie-b-b-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Donatori Sangue, 6, 32026 Sant'Antonio Tortal BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-villa-sophie-b-b-borgo-valbelluna
- **sito:** http://www.anticavillasophie.it/
- **Google Maps:** https://maps.google.com/?cid=6702906021008922231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-villa-sophie-b-b-borgo-valbelluna.it.html

### 30. B&B Ai Pianai
- **id:** `cc45a6cc-2ffe-402e-ab2b-bd156289d927`
- **source:** onboarding
- **slug:** `b-b-ai-pianai-borgo-valbelluna`
- **città:** Borgo Valbelluna
- **indirizzo:** Via Pellegai, 128, 32026 MEL BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ai-pianai-borgo-valbelluna
- **sito:** http://www.aipianai.it/
- **Google Maps:** https://maps.google.com/?cid=17723219762694323104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ai-pianai-borgo-valbelluna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

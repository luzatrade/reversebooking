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

## Batch 011 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bar Albergo Martini
- **id:** `047958b5-c7f7-4f90-bdb6-d0ff57066f45`
- **source:** onboarding
- **slug:** `bar-albergo-martini-acquasparta`
- **città:** Acquasparta
- **indirizzo:** Via Guglielmo Marconi, 26, 05021 Acquasparta TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bar-albergo-martini-acquasparta
- **sito:** http://www.amamartini.it/
- **Google Maps:** https://maps.google.com/?cid=13414328337196230872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bar-albergo-martini-acquasparta.it.html

### 2. Bed & Breakfast Le Cerque
- **id:** `ae6d9c32-b0e5-48f9-b517-f187872741cd`
- **source:** onboarding
- **slug:** `bed-breakfast-le-cerque-acquasparta`
- **città:** Acquasparta
- **indirizzo:** Viale Cerquestrette, 210/A, 06049 San Martino In Trignano PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-le-cerque-acquasparta
- **sito:** http://www.lecerque.it/
- **Google Maps:** https://maps.google.com/?cid=17415884317631598919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-le-cerque-acquasparta.it.html

### 3. Hotel DUE STELLE
- **id:** `f0924f33-3d93-4c0f-8c56-d6d24e359d5a`
- **source:** onboarding
- **slug:** `hotel-due-stelle-acquasparta`
- **città:** Acquasparta
- **indirizzo:** Via Don Vincenzo Cavalletti, 39, 05026 Farnetta TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-due-stelle-acquasparta
- **sito:** http://www.hotelduestelle.com/
- **Google Maps:** https://maps.google.com/?cid=15126068030048935783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-due-stelle-acquasparta.it.html

### 4. Il Pianaccio
- **id:** `caea9100-14b6-48e0-aeea-758c6a890e4b`
- **source:** onboarding
- **slug:** `il-pianaccio-acquasparta`
- **città:** Acquasparta
- **indirizzo:** Viale Cerquestrette, 164, 06049 San Martino In Trignano PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-pianaccio-acquasparta
- **sito:** http://www.ilpianaccio.com/
- **Google Maps:** https://maps.google.com/?cid=7100155795053841495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-pianaccio-acquasparta.it.html

### 5. La Perticara Agriturismo
- **id:** `0dfa472d-d2da-4c86-95a7-e74eccbb3188`
- **source:** onboarding
- **slug:** `la-perticara-agriturismo-acquasparta`
- **città:** Acquasparta
- **indirizzo:** Via Campagna, 29, 05021 Acquasparta TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-perticara-agriturismo-acquasparta
- **sito:** http://www.laperticara.com/
- **Google Maps:** https://maps.google.com/?cid=4191378392995851693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-perticara-agriturismo-acquasparta.it.html

### 6. Relais Tenuta Amerina
- **id:** `f29dcd28-6615-445a-ba02-27ce838ef597`
- **source:** onboarding
- **slug:** `relais-tenuta-amerina-acquasparta`
- **città:** Acquasparta
- **indirizzo:** Str. di Merlone, 05021 Acquasparta TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-tenuta-amerina-acquasparta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4197667666789811603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-tenuta-amerina-acquasparta.it.html

### 7. Torre Sangiovanni Albergo & Ristorante
- **id:** `34bb2657-61f2-4a79-9383-0c02be6ba44e`
- **source:** onboarding
- **slug:** `torre-sangiovanni-albergo-ristorante-acquasparta`
- **città:** Acquasparta
- **indirizzo:** Vocabolo Castello, 26/G, 06059 Collevalenza PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torre-sangiovanni-albergo-ristorante-acquasparta
- **sito:** http://www.torre-sangiovanni.it/
- **Google Maps:** https://maps.google.com/?cid=18028258955253799990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torre-sangiovanni-albergo-ristorante-acquasparta.it.html

### 8. Al Settimo Cielo
- **id:** `4cefb3b9-c542-4da5-81fc-eb584f54e7ef`
- **source:** onboarding
- **slug:** `al-settimo-cielo-acquaviva-collecroce`
- **città:** Acquaviva Collecroce
- **indirizzo:** SP163, 86036 Montenero di Bisaccia CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-settimo-cielo-acquaviva-collecroce
- **sito:** http://www.alsettimocielo.com/
- **Google Maps:** https://maps.google.com/?cid=13745671101321919617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-settimo-cielo-acquaviva-collecroce.it.html

### 9. Albergo Diffuso "Borgo delle Fonti"
- **id:** `c70e0f76-10dc-4eb8-a138-825fe50d6433`
- **source:** onboarding
- **slug:** `albergo-diffuso-borgo-delle-fonti-acquaviva-collecroce`
- **città:** Acquaviva Collecroce
- **indirizzo:** Via Trento, 3, 86030 Acquaviva Collecroce CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-borgo-delle-fonti-acquaviva-collecroce
- **sito:** https://www.molisewow.com/borgodellefonti
- **Google Maps:** https://maps.google.com/?cid=4605954798372709933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-borgo-delle-fonti-acquaviva-collecroce.it.html

### 10. B&B Pozzo Innamorato
- **id:** `1e25ce46-e702-4b1b-8e31-8e8dadc12d9e`
- **source:** onboarding
- **slug:** `b-b-pozzo-innamorato-acquaviva-collecroce`
- **città:** Acquaviva Collecroce
- **indirizzo:** 86036 Montenero di Bisaccia CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pozzo-innamorato-acquaviva-collecroce
- **sito:** https://pozzoinnamorato.online/
- **Google Maps:** https://maps.google.com/?cid=3651415277664303594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pozzo-innamorato-acquaviva-collecroce.it.html

### 11. B&B Gocciaverde
- **id:** `410c3e6c-6c34-4d01-b0b2-827c0aa977c2`
- **source:** onboarding
- **slug:** `b-b-gocciaverde-acquaviva-d-isernia`
- **città:** Acquaviva d'Isernia
- **indirizzo:** Via Olmo, 86070 Rocchetta Alta IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gocciaverde-acquaviva-d-isernia
- **sito:** http://www.bnbgocciaverde.it/
- **Google Maps:** https://maps.google.com/?cid=655197742732812222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gocciaverde-acquaviva-d-isernia.it.html

### 12. b&b Il Lavatoio Dimora Storica
- **id:** `759a859e-7983-4193-bbc8-15082f077106`
- **source:** onboarding
- **slug:** `b-b-il-lavatoio-dimora-storica-acquaviva-d-isernia`
- **città:** Acquaviva d'Isernia
- **indirizzo:** Via Paradiso, 18, 67031 Castel di Sangro AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-lavatoio-dimora-storica-acquaviva-d-isernia
- **sito:** http://www.lavatoio.com/
- **Google Maps:** https://maps.google.com/?cid=1478816910998159750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-lavatoio-dimora-storica-acquaviva-d-isernia.it.html

### 13. Palazzo De' Farrocco
- **id:** `48180a74-4cf4-492a-b8dd-a1633f4d14b9`
- **source:** onboarding
- **slug:** `palazzo-de-farrocco-acquaviva-d-isernia`
- **città:** Acquaviva d'Isernia
- **indirizzo:** Piazza S. Anna, 1, 86072 Cerro al Volturno IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-de-farrocco-acquaviva-d-isernia
- **sito:** http://www.palazzodefarrocco.com/
- **Google Maps:** https://maps.google.com/?cid=12322729021489523947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-de-farrocco-acquaviva-d-isernia.it.html

### 14. Sport Village Hotel & Spa
- **id:** `f2ae2bdf-4b57-49f6-b08d-8ab887169ec2`
- **source:** onboarding
- **slug:** `sport-village-hotel-spa-acquaviva-d-isernia`
- **città:** Acquaviva d'Isernia
- **indirizzo:** Piazza del Mezzogiorno, 6, 67031 Castel di Sangro AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sport-village-hotel-spa-acquaviva-d-isernia
- **sito:** https://www.sportvillagehotel.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=9291231672474064767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sport-village-hotel-spa-acquaviva-d-isernia.it.html

### 15. Albertario | B&B e Affittacamere
- **id:** `f89ea387-266f-475c-a6c0-cb48a0e98886`
- **source:** onboarding
- **slug:** `albertario-b-b-e-affittacamere-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Piazza Don Albertario, 16, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albertario-b-b-e-affittacamere-acquaviva-delle-fonti
- **sito:** http://www.albertariobb.it/
- **Google Maps:** https://maps.google.com/?cid=1462417885759607547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albertario-b-b-e-affittacamere-acquaviva-delle-fonti.it.html

### 16. Altrove Bed&Breakfast
- **id:** `76e2c8fa-e1d2-411d-952e-e59119a06826`
- **source:** onboarding
- **slug:** `altrove-bed-breakfast-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Vico II Piergentile, 16, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/altrove-bed-breakfast-acquaviva-delle-fonti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13781384976902765011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/altrove-bed-breakfast-acquaviva-delle-fonti.it.html

### 17. Aqua - Letto e Colazione
- **id:** `8f6ee91f-d906-42af-bd25-2176b46399ac`
- **source:** onboarding
- **slug:** `aqua-letto-e-colazione-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Giulio Cafaro 1, Estramurale S. Pietro, 83, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aqua-letto-e-colazione-acquaviva-delle-fonti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5924280483681904462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aqua-letto-e-colazione-acquaviva-delle-fonti.it.html

### 18. B&B Bellini Appartamento
- **id:** `f179da94-e886-42d6-8d26-e75f43b895d3`
- **source:** onboarding
- **slug:** `b-b-bellini-appartamento-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Roberto Colaninno, 51, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bellini-appartamento-acquaviva-delle-fonti
- **sito:** https://smarthotelstay.com/b-n-b-bellini-appartamento-acquaviva-delle-fonti/
- **Google Maps:** https://maps.google.com/?cid=852932993718867220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bellini-appartamento-acquaviva-delle-fonti.it.html

### 19. B&B dell'Orologio
- **id:** `7bb8efa4-3688-435a-9328-d25decd28ffb`
- **source:** onboarding
- **slug:** `b-b-dell-orologio-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Giovanni Squicciarini, 9, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dell-orologio-acquaviva-delle-fonti
- **sito:** https://timothylovestotravel.com/b-amp-b-dell-orologio-italy
- **Google Maps:** https://maps.google.com/?cid=12093702459790553941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dell-orologio-acquaviva-delle-fonti.it.html

### 20. B&B La Stazione
- **id:** `b78840ac-4dbe-445e-bc2c-df1fe5c64aa5`
- **source:** onboarding
- **slug:** `b-b-la-stazione-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Giovanni XXIII, 61, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-stazione-acquaviva-delle-fonti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11248200656941597223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-stazione-acquaviva-delle-fonti.it.html

### 21. B&B PIAZZA KOLBE
- **id:** `34bdf72f-78ee-44ae-8393-0efd6281dd4f`
- **source:** onboarding
- **slug:** `b-b-piazza-kolbe-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Massimiliano Kolbe, 3, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piazza-kolbe-acquaviva-delle-fonti
- **sito:** https://www.bebpiazzakolbe.it/
- **Google Maps:** https://maps.google.com/?cid=15388585759738137381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piazza-kolbe-acquaviva-delle-fonti.it.html

### 22. B&B Terraeccellente Italia
- **id:** `74cec85f-ef59-47e0-925d-08011bb1d999`
- **source:** onboarding
- **slug:** `b-b-terraeccellente-italia-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Estramurale Giovanni Battista Molignani, 26, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-terraeccellente-italia-acquaviva-delle-fonti
- **sito:** http://terraeccellenteitaliabnb.it/
- **Google Maps:** https://maps.google.com/?cid=13513553536212585146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-terraeccellente-italia-acquaviva-delle-fonti.it.html

### 23. Bed & Breakfast Via Roma 15
- **id:** `f553cef3-b926-4d8c-bbc0-c695893e72d3`
- **source:** onboarding
- **slug:** `bed-breakfast-via-roma-15-casamassima`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Roma, 15, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-via-roma-15-casamassima
- **sito:** http://www.bb-viaroma.it/
- **Google Maps:** https://maps.google.com/?cid=7806535788472848263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-via-roma-15-casamassima.it.html

### 24. Boutique Hotel Casa Del Teatro
- **id:** `47e6da61-0f7e-4d76-9a33-a00356120dee`
- **source:** onboarding
- **slug:** `boutique-hotel-casa-del-teatro-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Mele, 5, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-casa-del-teatro-acquaviva-delle-fonti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8979155908115416048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-casa-del-teatro-acquaviva-delle-fonti.it.html

### 25. Garibaldi House - B&B Luxury
- **id:** `110ffa5a-a162-432e-ad17-65e7259a0102`
- **source:** onboarding
- **slug:** `garibaldi-house-b-b-luxury-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Piazza Giuseppe Garibaldi, 18/primo piano, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garibaldi-house-b-b-luxury-acquaviva-delle-fonti
- **sito:** https://www.allogi-puglia.it/aribaldi-house-bb-luxury/
- **Google Maps:** https://maps.google.com/?cid=7359918960008253243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garibaldi-house-b-b-luxury-acquaviva-delle-fonti.it.html

### 26. HYDRIA GUEST HOUSE ART GALLERY
- **id:** `0ce0530a-b09f-4e30-bde4-ccee1c748815`
- **source:** onboarding
- **slug:** `hydria-guest-house-art-gallery-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Pozzo Contella, 9, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hydria-guest-house-art-gallery-acquaviva-delle-fonti
- **sito:** https://www.booking.com/Share-4CjF0e
- **Google Maps:** https://maps.google.com/?cid=4192273740593444686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hydria-guest-house-art-gallery-acquaviva-delle-fonti.it.html

### 27. Il rifugio di Vaaz
- **id:** `dfdbaa48-3b9d-42ee-81c5-14a8ad6b0a65`
- **source:** onboarding
- **slug:** `il-rifugio-di-vaaz-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Francesco Paolo Dalfino, 36, 70010 Sammichele di Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-rifugio-di-vaaz-acquaviva-delle-fonti
- **sito:** http://ilrifugiodivaaz.it/
- **Google Maps:** https://maps.google.com/?cid=3347503321231180273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-rifugio-di-vaaz-acquaviva-delle-fonti.it.html

### 28. Inn Puglia Guest House
- **id:** `2c245e3f-77b2-425e-8a3b-7fcc844a4f74`
- **source:** onboarding
- **slug:** `inn-puglia-guest-house-al`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Maselli Campagna, 141, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/inn-puglia-guest-house-al
- **sito:** https://innpugliaguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=17236284371480698783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/inn-puglia-guest-house-al.it.html

### 29. Interno 4 - Maselli
- **id:** `cd884227-fd21-4c58-9e4e-df37a0e2527f`
- **source:** onboarding
- **slug:** `interno-4-maselli-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Sebastiano di Chio, 12, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/interno-4-maselli-acquaviva-delle-fonti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4156552973382928364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/interno-4-maselli-acquaviva-delle-fonti.it.html

### 30. Italians B&B Luxury Suite
- **id:** `2f55f546-d75d-4bbb-be6c-2a7c649310e5`
- **source:** onboarding
- **slug:** `italians-b-b-luxury-suite-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Arco Tampoia, 9, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/italians-b-b-luxury-suite-acquaviva-delle-fonti
- **sito:** https://timothylovestotravel.com/italians-b-amp-b-luxury-suite-italy
- **Google Maps:** https://maps.google.com/?cid=16537405877777172471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/italians-b-b-luxury-suite-acquaviva-delle-fonti.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

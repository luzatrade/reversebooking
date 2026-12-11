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

## Batch 432 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Cascina Donda Agriturismo
- **id:** `f4f60bcf-4ef8-4a31-986f-1d426860a104`
- **source:** onboarding
- **slug:** `cascina-donda-agriturismo-buronzo`
- **città:** Lessona
- **indirizzo:** Str. Vicinale Battiana Corte, 13853 Lessona BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-donda-agriturismo-buronzo
- **sito:** http://www.cascinadonda.it/
- **Google Maps:** https://maps.google.com/?cid=1139456542643476395&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-donda-agriturismo-buronzo.it.html

### 2. Locanda della Stazione
- **id:** `2aeafe85-883f-4efd-baa8-240c6226b8ca`
- **source:** onboarding
- **slug:** `locanda-della-stazione-arborio`
- **città:** Lessona
- **indirizzo:** Via Francesco Cesone, 12, 13853 Lessona BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-della-stazione-arborio
- **sito:** http://www.locandadellastazione.com/
- **Google Maps:** https://maps.google.com/?cid=2367287193319628473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-della-stazione-arborio.it.html

### 3. Bed & Breakfast Casa Famiani
- **id:** `73bcd268-2397-4ecb-8167-926a54d57d15`
- **source:** onboarding
- **slug:** `bed-breakfast-casa-famiani-letojanni`
- **città:** Letojanni
- **indirizzo:** CIR: 19083038C100301-CIN: IT083038C19YSKRBXO, Via Millo, 4, 98037 Letojanni ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-casa-famiani-letojanni
- **sito:** http://www.casafamiani.it/
- **Google Maps:** https://maps.google.com/?cid=17300555369984338996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-casa-famiani-letojanni.it.html

### 4. Hotel da Peppe
- **id:** `4dfb01c9-471d-41f0-bc55-1a4ca612d1bf`
- **source:** onboarding
- **slug:** `hotel-da-peppe-letojanni`
- **città:** Letojanni
- **indirizzo:** Via Vittorio Emanuele, 346, 98037 Letojanni ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-da-peppe-letojanni
- **sito:** http://www.hoteldapeppe.it/
- **Google Maps:** https://maps.google.com/?cid=80990186505557136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-da-peppe-letojanni.it.html

### 5. Hotel San Pietro Beach
- **id:** `250de81d-53f2-4c47-8ccb-722a25d655ad`
- **source:** onboarding
- **slug:** `hotel-san-pietro-beach-letojanni`
- **città:** Letojanni
- **indirizzo:** Via Luigi Rizzo, 98037 Letojanni ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-pietro-beach-letojanni
- **sito:** https://hotelsanpietrobeach.com/
- **Google Maps:** https://maps.google.com/?cid=16674737117473270828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-pietro-beach-letojanni.it.html

### 6. I Tesori del Mare
- **id:** `5a6783ae-c373-4cdf-a8b6-f43e4564b1ab`
- **source:** onboarding
- **slug:** `i-tesori-del-mare-letojanni`
- **città:** Letojanni
- **indirizzo:** Vico Adua, 12, 98037 Letojanni ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-tesori-del-mare-letojanni
- **sito:** https://thetravelinspect.com/i-tesori-del-mare-italy
- **Google Maps:** https://maps.google.com/?cid=3155573838548181544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-tesori-del-mare-letojanni.it.html

### 7. Orizzonte Hotel
- **id:** `a3914ecf-2707-45d9-9441-8307bada3507`
- **source:** onboarding
- **slug:** `orizzonte-hotel-letojanni`
- **città:** Letojanni
- **indirizzo:** Via Michelangelo Garufi, 34, 98037 Letojanni ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/orizzonte-hotel-letojanni
- **sito:** http://orizzontehoteltaormina.com/
- **Google Maps:** https://maps.google.com/?cid=12481505856117761867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/orizzonte-hotel-letojanni.it.html

### 8. Palazzo Durante
- **id:** `a54d7ada-1cb1-43f6-8603-f74bf78a9e93`
- **source:** onboarding
- **slug:** `palazzo-durante-letojanni`
- **città:** Letojanni
- **indirizzo:** Piazza Durante, 14, 98037 Letojanni ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-durante-letojanni
- **sito:** http://www.palazzodurante.it/
- **Google Maps:** https://maps.google.com/?cid=10942580607844043446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-durante-letojanni.it.html

### 9. B&B Al Castello di Lettere
- **id:** `dc542712-9cc9-42b1-91bb-2cd9b195f1f1`
- **source:** onboarding
- **slug:** `b-b-al-castello-di-lettere-angri`
- **città:** Lettere
- **indirizzo:** Via Casa Sabatino, 25, 80050 Lettere NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-castello-di-lettere-angri
- **sito:** https://securestay.eu/bnb-al-castello-di-lettere
- **Google Maps:** https://maps.google.com/?cid=3264589368267834835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-castello-di-lettere-angri.it.html

### 10. Mary's Dream
- **id:** `f749c23b-769e-4fa6-b962-826edc3ba06b`
- **source:** onboarding
- **slug:** `mary-s-dream-lettomanoppello`
- **città:** Lettomanoppello
- **indirizzo:** Via Circonvallazione, 24, 65020 Lettomanoppello PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mary-s-dream-lettomanoppello
- **sito:** https://www.marysdream.it/
- **Google Maps:** https://maps.google.com/?cid=2607543934997059916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mary-s-dream-lettomanoppello.it.html

### 11. Abetaia
- **id:** `30cb1e26-2bfa-49fb-ba5c-9fe6ac4753cc`
- **source:** onboarding
- **slug:** `abetaia-levanto`
- **città:** Levanto
- **indirizzo:** Località Pian Del Momo, 19015 Levanto SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abetaia-levanto
- **sito:** http://www.hotelabetaia.it/
- **Google Maps:** https://maps.google.com/?cid=17347836100092014370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abetaia-levanto.it.html

### 12. B&B Il Ghiro
- **id:** `6a59664c-d011-40b0-964e-fb3d6f8ff702`
- **source:** onboarding
- **slug:** `b-b-il-ghiro-levanto`
- **città:** Levanto
- **indirizzo:** Località Lavaggiorosso, snc, 19015 Levanto SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-ghiro-levanto
- **sito:** https://www.ilghirodilevanto.it/
- **Google Maps:** https://maps.google.com/?cid=10271156535045419680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-ghiro-levanto.it.html

### 13. B&B Piè del Castello
- **id:** `2ff9896b-6fc9-485b-8479-6524707290e5`
- **source:** onboarding
- **slug:** `b-b-pie-del-castello-levanto`
- **città:** Levanto
- **indirizzo:** Via Guido Semenza, 2, 19015 Levanto SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pie-del-castello-levanto
- **sito:** http://www.piedelcastello.com/
- **Google Maps:** https://maps.google.com/?cid=13322537497452796907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pie-del-castello-levanto.it.html

### 14. Hotel "Al Terra di Mare"
- **id:** `746e7aa1-3644-421f-aabd-877299cc53c6`
- **source:** onboarding
- **slug:** `hotel-al-terra-di-mare-levanto`
- **città:** Levanto
- **indirizzo:** Località Gallona, 19015 Levanto SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-terra-di-mare-levanto
- **sito:** http://www.alterradimare.it/
- **Google Maps:** https://maps.google.com/?cid=7239861431396577470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-terra-di-mare-levanto.it.html

### 15. Hotel Europa
- **id:** `08c83e7c-0627-445f-bafb-d0740ba28af2`
- **source:** onboarding
- **slug:** `hotel-europa-levanto`
- **città:** Levanto
- **indirizzo:** Via Dante Alighieri, 39, 19015 Levanto SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-levanto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13976249590771141013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-levanto.it.html

### 16. Hotel Garden
- **id:** `51797a7d-54a8-47aa-8177-85e23cd8e886`
- **source:** onboarding
- **slug:** `hotel-garden-levanto`
- **città:** Levanto
- **indirizzo:** Corso Italia, 6, 19015 Levanto SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garden-levanto
- **sito:** http://www.nuovogarden.com/
- **Google Maps:** https://maps.google.com/?cid=12278442818764924852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garden-levanto.it.html

### 17. Hotel il Colle
- **id:** `84c0adbe-f309-4c36-8681-33df593f2037`
- **source:** onboarding
- **slug:** `hotel-il-colle-levanto`
- **città:** Levanto
- **indirizzo:** Localita' Colle Di Gritta, 19015 Levanto SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-colle-levanto
- **sito:** https://www.hotelilcollemonterosso.it/
- **Google Maps:** https://maps.google.com/?cid=7448575445594394673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-colle-levanto.it.html

### 18. Hotel Palace
- **id:** `91792c83-02a9-4f89-932c-61d93573c1ff`
- **source:** onboarding
- **slug:** `hotel-palace-levanto`
- **città:** Levanto
- **indirizzo:** Corso Roma, 25, 19015 Levanto SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-levanto
- **sito:** http://www.hotelpalacelevanto.it/
- **Google Maps:** https://maps.google.com/?cid=13926724654986998068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-levanto.it.html

### 19. Hotel Villa Margherita
- **id:** `bf23e76d-0217-4cd8-8da4-1c8eea9d3de9`
- **source:** onboarding
- **slug:** `hotel-villa-margherita-levanto`
- **città:** Levanto
- **indirizzo:** Via Trento e Trieste, 31, 19015 Levanto SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-margherita-levanto
- **sito:** http://www.villamargherita.net/
- **Google Maps:** https://maps.google.com/?cid=589956486809675989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-margherita-levanto.it.html

### 20. La Madonnetta - Dimora d'epoca -
- **id:** `7fff717a-8701-4a72-991e-e5123d0d8662`
- **source:** onboarding
- **slug:** `la-madonnetta-dimora-d-epoca-levanto`
- **città:** Levanto
- **indirizzo:** Via Trento e Trieste, 46, 19015 Levanto SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-madonnetta-dimora-d-epoca-levanto
- **sito:** http://www.madonetta.it/
- **Google Maps:** https://maps.google.com/?cid=693021456866440188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-madonnetta-dimora-d-epoca-levanto.it.html

### 21. Park Hotel Argento
- **id:** `6c1b6533-5f72-4273-bef0-04ded3bdbb30`
- **source:** onboarding
- **slug:** `park-hotel-argento-levanto`
- **città:** Levanto
- **indirizzo:** Via per Sant'anna, 1, 19015 Levanto SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-argento-levanto
- **sito:** https://www.parkhotelargento.com/
- **Google Maps:** https://maps.google.com/?cid=17638098684736695037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-argento-levanto.it.html

### 22. La Quiete B&B
- **id:** `44fd8063-03b9-46a0-9468-3c7147575887`
- **source:** onboarding
- **slug:** `la-quiete-b-b-leverano`
- **città:** Leverano
- **indirizzo:** Via Nicolo Piccinni, 13, 73045 Leverano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-quiete-b-b-leverano
- **sito:** https://www.facebook.com/share/h9Cjj6ZcX2ACZPiu/
- **Google Maps:** https://maps.google.com/?cid=1118111070479469377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-quiete-b-b-leverano.it.html

### 23. Terra di Negroamaro Agriturismo
- **id:** `b02ce663-7059-42ff-a178-565008f577f1`
- **source:** onboarding
- **slug:** `terra-di-negroamaro-agriturismo-leverano`
- **città:** Leverano
- **indirizzo:** 73045 Leverano LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terra-di-negroamaro-agriturismo-leverano
- **sito:** http://www.terradinegroamaro.it/gm.html
- **Google Maps:** https://maps.google.com/?cid=17781861405880144888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terra-di-negroamaro-agriturismo-leverano.it.html

### 24. Orchidea selvatica
- **id:** `05b01e13-70a3-45a0-9055-0dec4bea5c97`
- **source:** onboarding
- **slug:** `orchidea-selvatica-levice`
- **città:** Levice
- **indirizzo:** 12070 Levice CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/orchidea-selvatica-levice
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13536198713826097784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/orchidea-selvatica-levice.it.html

### 25. Al Cacciatore - Albergo - Ristorante - Bar
- **id:** `2942ce36-ff94-45d6-8719-53a4fc88fece`
- **source:** onboarding
- **slug:** `al-cacciatore-albergo-ristorante-bar-levico-terme`
- **città:** Levico Terme
- **indirizzo:** Località Prati di Monte, 38056 Levico Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-cacciatore-albergo-ristorante-bar-levico-terme
- **sito:** https://alcacciatorelevico.it/
- **Google Maps:** https://maps.google.com/?cid=17787939210942933828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-cacciatore-albergo-ristorante-bar-levico-terme.it.html

### 26. B&B & Appartamenti Alla Loggia Dell'imperatore
- **id:** `cbc9a36e-13de-4668-a3a1-01e2e33ee406`
- **source:** onboarding
- **slug:** `b-b-appartamenti-alla-loggia-dell-imperatore-levico-terme`
- **città:** Levico Terme
- **indirizzo:** Via G. Prati, 27, 38056 Levico Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-appartamenti-alla-loggia-dell-imperatore-levico-terme
- **sito:** http://www.allaloggiadellimperatore.com/
- **Google Maps:** https://maps.google.com/?cid=1038531439172672762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-appartamenti-alla-loggia-dell-imperatore-levico-terme.it.html

### 27. B&B Casa d'Arte
- **id:** `50cfcedf-4ed7-4b83-ae25-6a5e3cd0cfb2`
- **source:** onboarding
- **slug:** `b-b-casa-d-arte-levico-terme`
- **città:** Levico Terme
- **indirizzo:** Vicolo delle Caodigne, 14/app.2, 38056 Levico Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-d-arte-levico-terme
- **sito:** https://bb-casa-darte.amolitalia.top/
- **Google Maps:** https://maps.google.com/?cid=7429395067768941917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-d-arte-levico-terme.it.html

### 28. BellaVista Relax Hotel
- **id:** `f55ad148-3e0f-4c43-8504-ea49a1920c88`
- **source:** onboarding
- **slug:** `bellavista-relax-hotel-levico-terme`
- **città:** Levico Terme
- **indirizzo:** Via Vittorio Emanuele III, 7, 38056 Levico Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellavista-relax-hotel-levico-terme
- **sito:** https://www.bellavistarelax.it/
- **Google Maps:** https://maps.google.com/?cid=8639415017088234444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellavista-relax-hotel-levico-terme.it.html

### 29. Hotel Al Sorriso
- **id:** `c458a6c8-c345-4ea6-b4f8-bcca630969a0`
- **source:** onboarding
- **slug:** `hotel-al-sorriso-levico-terme`
- **città:** Levico Terme
- **indirizzo:** Via Segantini, 14, 38056 Levico Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-sorriso-levico-terme
- **sito:** http://www.hotelsorriso.it/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=9262004987209620531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-sorriso-levico-terme.it.html

### 30. Hotel Dolomiti
- **id:** `0fce6240-342e-41ed-b2ed-243f705e59f8`
- **source:** onboarding
- **slug:** `hotel-dolomiti-levico-terme`
- **città:** Levico Terme
- **indirizzo:** Traversa Lido, 8, 38056 Levico Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dolomiti-levico-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8212577315002917817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dolomiti-levico-terme.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

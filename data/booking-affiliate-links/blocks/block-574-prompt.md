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

## Batch 574 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Tenuta degli Uliveti B&B
- **id:** `bc06aaab-a68b-47b4-a45a-ffd163b180e9`
- **source:** onboarding
- **slug:** `tenuta-degli-uliveti-b-b-sant-elia-fiumerapido`
- **città:** Sant'Elia Fiumerapido
- **indirizzo:** Via Degli Uliveti, 03049 Sant'Elia Fiumerapido FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-degli-uliveti-b-b-sant-elia-fiumerapido
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=874843017157381302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-degli-uliveti-b-b-sant-elia-fiumerapido.it.html

### 2. b&b da nonna 'Nzia
- **id:** `664a33f8-ca2e-4674-8405-faaefe9be35f`
- **source:** onboarding
- **slug:** `b-b-da-nonna-nzia-sant-eusanio-del-sangro`
- **città:** Sant'Eusanio del Sangro
- **indirizzo:** Corso Margherita, 25, 66037 Sant'Eusanio del Sangro CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-nonna-nzia-sant-eusanio-del-sangro
- **sito:** https://danonna.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=12620112315986265554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-nonna-nzia-sant-eusanio-del-sangro.it.html

### 3. Le Fontanelle Country House
- **id:** `5dbac9ca-3632-44da-b595-27bb237b6a5b`
- **source:** onboarding
- **slug:** `le-fontanelle-country-house-sant-ippolito`
- **città:** Sant'Ippolito
- **indirizzo:** Via Fontanelle, 11, 61040 Sant'Ippolito PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-fontanelle-country-house-sant-ippolito
- **sito:** https://lefontanelle.eu/
- **Google Maps:** https://maps.google.com/?cid=5833520844581806925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-fontanelle-country-house-sant-ippolito.it.html

### 4. Il Gruccione
- **id:** `28880c5a-aeff-414c-b69e-844d28886b62`
- **source:** onboarding
- **slug:** `il-gruccione-sant-omero`
- **città:** Sant'Omero
- **indirizzo:** Via Santa Maria ad Cellas, 18, 64027 Sant'Omero TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-gruccione-sant-omero
- **sito:** https://gueststay.eu/il-gruccione-sant-omero
- **Google Maps:** https://maps.google.com/?cid=8005790812113483316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-gruccione-sant-omero.it.html

### 5. Agriturismo Scuderia Della Valle
- **id:** `0977b6e4-110a-464e-a53c-a9f4254c67ee`
- **source:** onboarding
- **slug:** `agriturismo-scuderia-della-valle-sant-omobono-terme`
- **città:** Sant'Omobono Terme
- **indirizzo:** Via Prabutè, 2, 24038 Sant'Omobono Terme BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-scuderia-della-valle-sant-omobono-terme
- **sito:** http://www.scuderiadellavalle.it/
- **Google Maps:** https://maps.google.com/?cid=15951128111672676922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-scuderia-della-valle-sant-omobono-terme.it.html

### 6. Albergo Ristorante Bigiù
- **id:** `a9747d6f-bba6-49f5-afa2-368de08f4e97`
- **source:** onboarding
- **slug:** `albergo-ristorante-bigiu-sant-omobono-terme`
- **città:** Sant'Omobono Terme
- **indirizzo:** Via alle Fonti, 109, 24038 Sant'Omobono Terme BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-bigiu-sant-omobono-terme
- **sito:** http://www.bigiu.it/
- **Google Maps:** https://maps.google.com/?cid=4155718684967427384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-bigiu-sant-omobono-terme.it.html

### 7. B&B Le Casette
- **id:** `eaf4fd8c-9d6f-4cf4-a2d1-7701ed42e0b9`
- **source:** onboarding
- **slug:** `b-b-le-casette-sant-onofrio`
- **città:** Sant'Onofrio
- **indirizzo:** Piazza Umberto I, 47, 89843 Sant'Onofrio VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-casette-sant-onofrio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1846558678395669801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-casette-sant-onofrio.it.html

### 8. Bed and Breakfast "Home Pacifico"
- **id:** `53f08d82-9346-4380-870f-3ba9913dd067`
- **source:** onboarding
- **slug:** `bed-and-breakfast-home-pacifico-sant-onofrio`
- **città:** Sant'Onofrio
- **indirizzo:** Contrada Cocari, snc, 89843 Sant'Onofrio VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-home-pacifico-sant-onofrio
- **sito:** https://homepacificobb.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=2935114252067866419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-home-pacifico-sant-onofrio.it.html

### 9. Agriturismo Il cielo in terra
- **id:** `8d65e14e-3bd8-4414-bb12-d608ad337557`
- **source:** onboarding
- **slug:** `agriturismo-il-cielo-in-terra-calcata`
- **città:** Sant'Oreste
- **indirizzo:** Località Monte Fontana, 1, 00060 Sant'Oreste RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-cielo-in-terra-calcata
- **sito:** https://www.ilcielointerra.com/
- **Google Maps:** https://maps.google.com/?cid=14653334050087787336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-cielo-in-terra-calcata.it.html

### 10. B&B 22 - Santa Brigida
- **id:** `9ad684b5-9fed-4ea7-ad6e-5d6f986237e6`
- **source:** onboarding
- **slug:** `b-b-22-santa-brigida-santa-brigida`
- **città:** Santa Brigida
- **indirizzo:** Via Taleggio, 22, 24010 Santa Brigida BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-22-santa-brigida-santa-brigida
- **sito:** http://www.beb22santabrigida.com/
- **Google Maps:** https://maps.google.com/?cid=15268826730590858516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-22-santa-brigida-santa-brigida.it.html

### 11. Riva del Sol Beach Resort
- **id:** `1d73352e-504d-454d-a590-fe4e85cc2909`
- **source:** onboarding
- **slug:** `riva-del-sol-beach-resort-santa-caterina-dello-ionio`
- **città:** Santa Caterina dello Ionio
- **indirizzo:** Località Cuttura, Contrada Cuttura, 1, 88060 Santa Caterina dello Ionio CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riva-del-sol-beach-resort-santa-caterina-dello-ionio
- **sito:** https://www.rivadelsolbeachresort.com/
- **Google Maps:** https://maps.google.com/?cid=10851620589811641540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riva-del-sol-beach-resort-santa-caterina-dello-ionio.it.html

### 12. Agriturismo Villa Assunta
- **id:** `3675044d-203c-4659-94a0-137c7253743e`
- **source:** onboarding
- **slug:** `agriturismo-villa-assunta-alimena`
- **città:** Santa Caterina Villarmosa
- **indirizzo:** C/da Musciarello, 93018 Santa Caterina Villarmosa CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-assunta-alimena
- **sito:** https://www.agriturismovillaassunta.it/
- **Google Maps:** https://maps.google.com/?cid=419235475608702751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-assunta-alimena.it.html

### 13. B&B La Casa In Pietra
- **id:** `4cb8d0d1-0f00-4ac1-93ac-6ced517265e5`
- **source:** onboarding
- **slug:** `b-b-la-casa-in-pietra-alimena`
- **città:** Santa Caterina Villarmosa
- **indirizzo:** Via Piano Castelnuovo, 16, 93018 Santa Caterina Villarmosa CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-in-pietra-alimena
- **sito:** https://codicesicilynegozi.com/2017/05/24/casa-di-pietra/
- **Google Maps:** https://maps.google.com/?cid=7035664433643553307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-in-pietra-alimena.it.html

### 14. Castello Piraino
- **id:** `76c529ca-fb2b-4010-8450-f89bd40a00cc`
- **source:** onboarding
- **slug:** `castello-piraino-alimena`
- **città:** Santa Caterina Villarmosa
- **indirizzo:** Contrada Piraino, 93018 Santa Caterina Villarmosa CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-piraino-alimena
- **sito:** https://www.facebook.com/profile.php?id=100069361744734
- **Google Maps:** https://maps.google.com/?cid=8953708727818841492&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-piraino-alimena.it.html

### 15. Soggiorno Salento
- **id:** `2cacf3b6-2325-4127-9c9d-6d3913e36393`
- **source:** onboarding
- **slug:** `soggiorno-salento-santa-cesarea-terme`
- **città:** Santa Cesarea Terme
- **indirizzo:** Via Roma, 73020 Santa Cesarea Terme LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/soggiorno-salento-santa-cesarea-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16665283888527460101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/soggiorno-salento-santa-cesarea-terme.it.html

### 16. Albergo Belvedere con ristorante e pizzeria
- **id:** `f72d8966-0865-4092-ac43-8cb1d6bc7ff6`
- **source:** onboarding
- **slug:** `albergo-belvedere-con-ristorante-e-pizzeria-santa-cristina-gela`
- **città:** Santa Cristina Gela
- **indirizzo:** Viale Scanderbeg, 2, 90082 Santa Cristina Gela PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-belvedere-con-ristorante-e-pizzeria-santa-cristina-gela
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10178342420304300242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-belvedere-con-ristorante-e-pizzeria-santa-cristina-gela.it.html

### 17. Flyhouse Sicilia
- **id:** `c2b5228a-fee0-40f5-b143-030127622429`
- **source:** onboarding
- **slug:** `flyhouse-sicilia-santa-cristina-gela`
- **città:** Santa Cristina Gela
- **indirizzo:** Via Gioacchino Rossini, 90037 Santa Cristina Gela PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/flyhouse-sicilia-santa-cristina-gela
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5596793391860677765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/flyhouse-sicilia-santa-cristina-gela.it.html

### 18. Casa Presenza
- **id:** `5ba2c48f-ed31-42b7-bb77-c553bcc45c29`
- **source:** onboarding
- **slug:** `casa-presenza-santa-elisabetta`
- **città:** Santa Elisabetta
- **indirizzo:** Contrada Carbonia, 92020 Santa Elisabetta AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-presenza-santa-elisabetta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16499565408049433837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-presenza-santa-elisabetta.it.html

### 19. Hotel Eden
- **id:** `a5bf580b-5bd3-418c-8130-f8ddf90af470`
- **source:** onboarding
- **slug:** `hotel-eden-santa-fiora`
- **città:** Santa Fiora
- **indirizzo:** Via roma, 1, 58037 Santa Fiora GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-santa-fiora
- **sito:** https://www.hoteledensantafiora.it/
- **Google Maps:** https://maps.google.com/?cid=17828032426908235091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-santa-fiora.it.html

### 20. Hotel Valle del Fiora
- **id:** `da40307f-25cf-480d-a464-7bb217f085b9`
- **source:** onboarding
- **slug:** `hotel-valle-del-fiora-abbadia-san-salvatore`
- **città:** Santa Fiora
- **indirizzo:** Via Ferdinando di Giulio, 96/98, 58037 Santa Fiora (GR)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valle-del-fiora-abbadia-san-salvatore
- **sito:** http://hotelvalledelfiora.it/
- **Google Maps:** https://maps.google.com/?cid=7957215798860876433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valle-del-fiora-abbadia-san-salvatore.it.html

### 21. La Fuga Luxury Experience
- **id:** `34bac03a-329a-4877-84c5-957f8a37fbcc`
- **source:** onboarding
- **slug:** `la-fuga-luxury-experience-santa-fiora`
- **città:** Santa Fiora
- **indirizzo:** V. delle Mura, 27, 58037 Santa Fiora GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fuga-luxury-experience-santa-fiora
- **sito:** http://www.lafugaluxuryexperience.it/
- **Google Maps:** https://maps.google.com/?cid=13231204874209493389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fuga-luxury-experience-santa-fiora.it.html

### 22. Agriturismo Villa Cefalà
- **id:** `3e264350-a131-4238-b3d0-27d97b982549`
- **source:** onboarding
- **slug:** `agriturismo-villa-cefala-santa-flavia`
- **città:** Santa Flavia
- **indirizzo:** SS 113 Settentrionale Sicula, 48, 90017 Santa Flavia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-cefala-santa-flavia
- **sito:** http://www.tenutacefala.it/
- **Google Maps:** https://maps.google.com/?cid=16260599205103085686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-cefala-santa-flavia.it.html

### 23. B&B LA CALETTA
- **id:** `3d856620-35a5-4763-b35e-2dd865ebbc5d`
- **source:** onboarding
- **slug:** `b-b-la-caletta-santa-flavia`
- **città:** Santa Flavia
- **indirizzo:** Piano Torre, 17, 90017 Santa Flavia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-caletta-santa-flavia
- **sito:** http://www.lacalettabb.eu/
- **Google Maps:** https://maps.google.com/?cid=3100207348522543824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-caletta-santa-flavia.it.html

### 24. Bed and Breakfast Case Giannone
- **id:** `34897539-4b66-4ad9-a40a-b55efac2c500`
- **source:** onboarding
- **slug:** `bed-and-breakfast-case-giannone-santa-flavia`
- **città:** Santa Flavia
- **indirizzo:** Via Luigi Einaudi, 90017 Santa Flavia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-case-giannone-santa-flavia
- **sito:** http://www.casegiannone.com/
- **Google Maps:** https://maps.google.com/?cid=14880045727440245573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-case-giannone-santa-flavia.it.html

### 25. Domina Zagarella Sicily - Santa Flavia
- **id:** `eac2f8a1-a40d-482e-880c-6f114f86288f`
- **source:** onboarding
- **slug:** `domina-zagarella-sicily-santa-flavia-santa-flavia`
- **città:** Santa Flavia
- **indirizzo:** SS 113 Settentrionale Sicula, 77, 90017 Santa Flavia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domina-zagarella-sicily-santa-flavia-santa-flavia
- **sito:** http://www.dominasicily.com/
- **Google Maps:** https://maps.google.com/?cid=2097601461582269304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domina-zagarella-sicily-santa-flavia-santa-flavia.it.html

### 26. Donna Concetta
- **id:** `7e3a0af6-251e-4d06-b279-58da3c391084`
- **source:** onboarding
- **slug:** `donna-concetta-santa-flavia`
- **città:** Santa Flavia
- **indirizzo:** Via Roma, 113, 90017 Santa Flavia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donna-concetta-santa-flavia
- **sito:** https://saveit.cyou/donna-concetta-87bgd4
- **Google Maps:** https://maps.google.com/?cid=7263297966444146847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donna-concetta-santa-flavia.it.html

### 27. Hotel Baia Del Sole
- **id:** `ad5c769a-6436-4383-8163-66aef3f6d9ce`
- **source:** onboarding
- **slug:** `hotel-baia-del-sole-santa-flavia`
- **città:** Santa Flavia
- **indirizzo:** Via Raffaello Sanzio, 67, 90017 Santa Flavia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-baia-del-sole-santa-flavia
- **sito:** https://www.facebook.com/HOTELbds/
- **Google Maps:** https://maps.google.com/?cid=13832823138299290890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-baia-del-sole-santa-flavia.it.html

### 28. Hotel Borgo di Ciàula
- **id:** `74f7f9da-948b-4437-b711-d2355fdc07d8`
- **source:** onboarding
- **slug:** `hotel-borgo-di-ciaula-santa-flavia`
- **città:** Santa Flavia
- **indirizzo:** Via Roma, 113, 90017 Santa Flavia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-borgo-di-ciaula-santa-flavia
- **sito:** https://borgodiciaula.com/
- **Google Maps:** https://maps.google.com/?cid=3018785530827421639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-borgo-di-ciaula-santa-flavia.it.html

### 29. Villa Edera Rental Rooms
- **id:** `2cd03708-f6f5-463e-92b1-09947518e436`
- **source:** onboarding
- **slug:** `villa-edera-rental-rooms-santa-flavia`
- **città:** Santa Flavia
- **indirizzo:** Via Alcide De Gasperi, 17, 90017 Santa Flavia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-edera-rental-rooms-santa-flavia
- **sito:** https://www.villaederabnb.it/
- **Google Maps:** https://maps.google.com/?cid=1038726667617643109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-edera-rental-rooms-santa-flavia.it.html

### 30. Villa Franca
- **id:** `20ec1895-872c-40c9-b15b-8bef87bc1147`
- **source:** onboarding
- **slug:** `villa-franca-santa-flavia`
- **città:** Santa Flavia
- **indirizzo:** SS113, km, 90017 Santa Flavia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-franca-santa-flavia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5481215350270233143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-franca-santa-flavia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

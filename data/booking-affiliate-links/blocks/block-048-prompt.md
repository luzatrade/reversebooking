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

## Batch 048 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Casa Alpago
- **id:** `97d551c8-ecbe-49b6-a5ad-192b877d0183`
- **source:** onboarding
- **slug:** `casa-alpago-alpago`
- **città:** Alpago
- **indirizzo:** Via Cansiglio, Via Giuseppe Garibaldi, 72b, 32016 Alpago BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-alpago-alpago
- **sito:** https://ospitalitaveneta.it/
- **Google Maps:** https://maps.google.com/?cid=9765835737193935463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-alpago-alpago.it.html

### 2. Dolada Ristorante & Boutique hotel
- **id:** `65fb3f0e-12b8-4be4-8c63-210599f66c07`
- **source:** onboarding
- **slug:** `dolada-ristorante-boutique-hotel-alpago`
- **città:** Alpago
- **indirizzo:** Via Dolada, 21, 32016 Plois BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolada-ristorante-boutique-hotel-alpago
- **sito:** http://www.dolada.it/
- **Google Maps:** https://maps.google.com/?cid=16299684010323880131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolada-ristorante-boutique-hotel-alpago.it.html

### 3. Hotel Dante
- **id:** `e81d0127-00d5-41d6-a0c9-74bc87ab7b3f`
- **source:** onboarding
- **slug:** `hotel-dante-alpago`
- **città:** Alpago
- **indirizzo:** Via Lizzona, 32014 Lizzona BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dante-alpago
- **sito:** http://www.hoteldante-dolomiti.it/dove-siamo
- **Google Maps:** https://maps.google.com/?cid=7819732772176873386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dante-alpago.it.html

### 4. Sport Hotel
- **id:** `3a4e492f-5a8e-4a8c-86a7-a6717945d262`
- **source:** onboarding
- **slug:** `sport-hotel-alpago`
- **città:** Alpago
- **indirizzo:** Piazzale della Puppa, 5, 33081 Piancavallo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sport-hotel-alpago
- **sito:** http://www.sporthotelpiancavallo.com/
- **Google Maps:** https://maps.google.com/?cid=16332096512689791597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sport-hotel-alpago.it.html

### 5. Da Noi Panoramic Guest Stay
- **id:** `fa4b7f18-bbe4-4902-be34-624e530e561a`
- **source:** onboarding
- **slug:** `da-noi-panoramic-guest-stay-alpette`
- **città:** Alpette
- **indirizzo:** Località Ceretto, 3, 10082 Cuorgnè TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-noi-panoramic-guest-stay-alpette
- **sito:** https://danoigueststay.it/
- **Google Maps:** https://maps.google.com/?cid=15663207572440300194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-noi-panoramic-guest-stay-alpette.it.html

### 6. Casa Delle Ortensie
- **id:** `8a195a6c-4cb4-4184-bc7c-a13280500589`
- **source:** onboarding
- **slug:** `casa-delle-ortensie-alpignano`
- **città:** Alpignano
- **indirizzo:** Via Dieci Martiri del Maiolo, 2, 10091 Alpignano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-delle-ortensie-alpignano
- **sito:** https://casa-delle-ortensie.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=5073649538776390475&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-delle-ortensie-alpignano.it.html

### 7. Cascina Bucolica
- **id:** `abb5a7a4-f143-4b3a-87bc-830bd33e4f70`
- **source:** onboarding
- **slug:** `cascina-bucolica-alpignano`
- **città:** Alpignano
- **indirizzo:** Via Colgiansesco, 12, 10091 Alpignano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-bucolica-alpignano
- **sito:** http://www.cascinabucolica.it/
- **Google Maps:** https://maps.google.com/?cid=17741150418002911291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-bucolica-alpignano.it.html

### 8. Le Fantasie di Tizi
- **id:** `ab60b33b-65bd-4b64-b5cb-3194658b97db`
- **source:** onboarding
- **slug:** `le-fantasie-di-tizi-alpignano`
- **città:** Alpignano
- **indirizzo:** Via Valdellatorre, 147, 10091 Alpignano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-fantasie-di-tizi-alpignano
- **sito:** https://le-fantasie-di-tizi.dreaminginrome.com/
- **Google Maps:** https://maps.google.com/?cid=260004917432917255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-fantasie-di-tizi-alpignano.it.html

### 9. Albergo Elvira
- **id:** `341bea38-9262-40ae-8509-ff6f1dbbfbe8`
- **source:** onboarding
- **slug:** `albergo-elvira-alseno`
- **città:** Alseno
- **indirizzo:** Via delle Terme, 17, 43039 Bagni di Tabiano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-elvira-alseno
- **sito:** https://albergoelvira.it/
- **Google Maps:** https://maps.google.com/?cid=11579926002800152085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-elvira-alseno.it.html

### 10. Albergo Esperia
- **id:** `c6f4d4f0-f884-4e9c-8271-34c02afe246d`
- **source:** onboarding
- **slug:** `albergo-esperia-alseno`
- **città:** Alseno
- **indirizzo:** Viale Maria Luigia, 5, 43039 Bagni di Tabiano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-esperia-alseno
- **sito:** http://www.albergoesperia.com/
- **Google Maps:** https://maps.google.com/?cid=3268085968591842545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-esperia-alseno.it.html

### 11. B&B Villa Bellaria
- **id:** `f54045bb-1900-409e-9284-a1b3a8764b93`
- **source:** onboarding
- **slug:** `b-b-villa-bellaria-alseno`
- **città:** Alseno
- **indirizzo:** Strada Fellegara-Mola, 380, 29010 Cortina di Alseno PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-bellaria-alseno
- **sito:** http://www.villabellariabb.it/
- **Google Maps:** https://maps.google.com/?cid=14946253439945161520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-bellaria-alseno.it.html

### 12. B&B vittorio
- **id:** `5500a259-ca97-4e85-a49f-e18a8ead2ac1`
- **source:** onboarding
- **slug:** `b-b-vittorio-alseno`
- **città:** Alseno
- **indirizzo:** Via Giovanni Pascoli, 43039 31Salsomaggiore Terme PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vittorio-alseno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=49571392584880579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vittorio-alseno.it.html

### 13. IL CERE
- **id:** `7b6fbc0d-0816-4e3f-83cd-14cb74a3f54a`
- **source:** onboarding
- **slug:** `il-cere-alseno`
- **città:** Alseno
- **indirizzo:** Strada Salsediana Ovest, 2051, 29010 Alseno PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cere-alseno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16983532213853261040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cere-alseno.it.html

### 14. La Rondanina
- **id:** `4da68cd7-568b-4554-bc3c-1296796daa73`
- **source:** onboarding
- **slug:** `la-rondanina-alseno`
- **città:** Alseno
- **indirizzo:** Via Sandrone, 231, 29010 Castelnuovo Fogliani PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rondanina-alseno
- **sito:** https://www.larondanina.it/
- **Google Maps:** https://maps.google.com/?cid=6684109736743728974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rondanina-alseno.it.html

### 15. Villa Lorenzo
- **id:** `805ec651-f9e2-499d-9cb4-0952107f20de`
- **source:** onboarding
- **slug:** `villa-lorenzo-alserio`
- **città:** Alserio
- **indirizzo:** Via Giosuè Carducci, 18, Via S. Giuseppe, 2/Ingresso Eventi, 20836 Capriano MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lorenzo-alserio
- **sito:** http://www.villalorenzo.it/
- **Google Maps:** https://maps.google.com/?cid=9551231787779354706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lorenzo-alserio.it.html

### 16. Villa Oldrado
- **id:** `7e39cdf1-d970-440b-a03a-1308cb6cba80`
- **source:** onboarding
- **slug:** `villa-oldrado-alserio`
- **città:** Alserio
- **indirizzo:** Via Vittorio Vergani, 21, 22063 Cantù CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-oldrado-alserio
- **sito:** https://www.facebook.com/Villa-Oldrado-BB-858468994286244/
- **Google Maps:** https://maps.google.com/?cid=16170577496052449087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-oldrado-alserio.it.html

### 17. B&B Ca’ Növa
- **id:** `432f383b-5b0e-40b8-a2d4-32ea8c461a0d`
- **source:** onboarding
- **slug:** `b-b-ca-nova-alta-val-tidone`
- **città:** Alta Val Tidone
- **indirizzo:** SP7, 7, 27061 Mandasco PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-nova-alta-val-tidone
- **sito:** https://www.canovaoltrepo.com/
- **Google Maps:** https://maps.google.com/?cid=3258805500873358375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-nova-alta-val-tidone.it.html

### 18. B&B Casa Favari CIN IT033049C12IFS3XXN
- **id:** `394e3111-3368-4a98-b809-c9a8c5ebd0fc`
- **source:** onboarding
- **slug:** `b-b-casa-favari-cin-it033049c12ifs3xxn-alta-val-tidone`
- **città:** Alta Val Tidone
- **indirizzo:** Località Casa Favari, SP44, 29031 Alta Val Tidone PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-favari-cin-it033049c12ifs3xxn-alta-val-tidone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6169468805246292038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-favari-cin-it033049c12ifs3xxn-alta-val-tidone.it.html

### 19. B&B Casa Piantone
- **id:** `fdea8c93-5171-4053-a484-54ffa1ab931f`
- **source:** onboarding
- **slug:** `b-b-casa-piantone-alta-val-tidone`
- **città:** Alta Val Tidone
- **indirizzo:** Località Piantone, 1, 29031 Nibbiano PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-piantone-alta-val-tidone
- **sito:** http://www.casapiantone.it/
- **Google Maps:** https://maps.google.com/?cid=8605608165775506898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-piantone-alta-val-tidone.it.html

### 20. B&B Il Giardino di Laura
- **id:** `a4d8d58c-bc96-4709-bdfd-8f69742eaa6b`
- **source:** onboarding
- **slug:** `b-b-il-giardino-di-laura-alta-val-tidone`
- **città:** Alta Val Tidone
- **indirizzo:** SS 412 della Val Tidone, 70, 29010 Castelnovo Val Tidone PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-di-laura-alta-val-tidone
- **sito:** http://www.ilgiardinodilaura.it/
- **Google Maps:** https://maps.google.com/?cid=15022924028527183859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-di-laura-alta-val-tidone.it.html

### 21. Bar Albergo Ristorante Penice
- **id:** `a0c76006-8a54-4f55-9e8c-4d674e26d4dc`
- **source:** onboarding
- **slug:** `bar-albergo-ristorante-penice-alta-val-tidone`
- **città:** Alta Val Tidone
- **indirizzo:** Frazione Casa Matti, 17, 19, 27050 Casa Matti PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bar-albergo-ristorante-penice-alta-val-tidone
- **sito:** http://www.albergopenice.it/
- **Google Maps:** https://maps.google.com/?cid=15957022475866580407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bar-albergo-ristorante-penice-alta-val-tidone.it.html

### 22. Castello di Tassara
- **id:** `9363b95f-c6db-4e0f-9f45-fd69ac37142f`
- **source:** onboarding
- **slug:** `castello-di-tassara-alta-val-tidone`
- **città:** Alta Val Tidone
- **indirizzo:** 29031 Tassara PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-tassara-alta-val-tidone
- **sito:** https://www.castelloditassara.com/
- **Google Maps:** https://maps.google.com/?cid=8248564251813888493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-tassara-alta-val-tidone.it.html

### 23. "Rondanino" Ristorante Hotel
- **id:** `47e0c7c3-da9b-4b58-be9d-73b434e2a5e0`
- **source:** onboarding
- **slug:** `rondanino-ristorante-hotel-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Località Rondanino, 1, 22024 Alta Valle Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rondanino-ristorante-hotel-alta-valle-intelvi
- **sito:** https://www.rondanino.it/
- **Google Maps:** https://maps.google.com/?cid=6181729564861374036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rondanino-ristorante-hotel-alta-valle-intelvi.it.html

### 24. Agriturismo La Nevera
- **id:** `976a37fb-ff14-42e1-af71-bdacbb7793f9`
- **source:** onboarding
- **slug:** `agriturismo-la-nevera-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Località Caslè, 5, 22024 Lanzo D'intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-nevera-alta-valle-intelvi
- **sito:** http://www.lanevera.it/
- **Google Maps:** https://maps.google.com/?cid=3084165085419897599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-nevera-alta-valle-intelvi.it.html

### 25. Albergo Ristorante Belvedere
- **id:** `18ecaa97-55d8-4a23-b264-b096e8e225c8`
- **source:** onboarding
- **slug:** `albergo-ristorante-belvedere-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Intelvi CO IT, Viale Guglielmo Poletti, 27, 22020 Alta Valle, CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-belvedere-alta-valle-intelvi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13487360811484236691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-belvedere-alta-valle-intelvi.it.html

### 26. B&B "Michelina" nel CENTRO STORICO di Castiglione d'Intelvi - BED AND BREAKFAST vicino al LAGO di COMO e di Lugano
- **id:** `da43b3b2-cb6d-4fd5-9121-23e21fa3564c`
- **source:** onboarding
- **slug:** `b-b-michelina-nel-centro-storico-di-castiglione-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Via Roma, 37, 22023 Castiglione D'intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-michelina-nel-centro-storico-di-castiglione-alta-valle-intelvi
- **sito:** https://www.bbmichelina.it/
- **Google Maps:** https://maps.google.com/?cid=17538930977902803339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-michelina-nel-centro-storico-di-castiglione-alta-valle-intelvi.it.html

### 27. B&B CA'SUANA
- **id:** `5be7d613-9cd1-4ce8-8f47-4760118123a0`
- **source:** onboarding
- **slug:** `b-b-ca-suana-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Piazza, Via Martino Novi, 6, 22024 Lanzo D'intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-suana-alta-valle-intelvi
- **sito:** http://www.casuana.com/
- **Google Maps:** https://maps.google.com/?cid=15062764301189384717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-suana-alta-valle-intelvi.it.html

### 28. Cavaria
- **id:** `a1564977-af39-43ff-a208-588a7b77d2a2`
- **source:** onboarding
- **slug:** `cavaria-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Via Provinciale, 187, 22023 San Fedele Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cavaria-alta-valle-intelvi
- **sito:** http://www.albergocavaria.it/
- **Google Maps:** https://maps.google.com/?cid=6095209231974073814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cavaria-alta-valle-intelvi.it.html

### 29. Hotel Corte di Santa Libera
- **id:** `c8bfb9cc-522f-49cb-bdcf-9d74589c7baf`
- **source:** onboarding
- **slug:** `hotel-corte-di-santa-libera-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Via Santa Liberata, 19, 22023 San Fedele Intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corte-di-santa-libera-alta-valle-intelvi
- **sito:** http://www.hotelsantalibera.it/
- **Google Maps:** https://maps.google.com/?cid=14732376477322594443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corte-di-santa-libera-alta-valle-intelvi.it.html

### 30. Hotel Funicolare
- **id:** `c82e7939-7b50-41ea-994c-c32b8b227826`
- **source:** onboarding
- **slug:** `hotel-funicolare-alta-valle-intelvi`
- **città:** Alta Valle Intelvi
- **indirizzo:** Viale Guglielmo Poletti, 30, 22024 Lanzo D'intelvi CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-funicolare-alta-valle-intelvi
- **sito:** http://www.hotelfunicolare.com/
- **Google Maps:** https://maps.google.com/?cid=1474688818790136371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-funicolare-alta-valle-intelvi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

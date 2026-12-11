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

## Batch 381 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Bristol Enna Centro
- **id:** `2d2099ce-bd00-44f0-b732-458dc431383e`
- **source:** onboarding
- **slug:** `hotel-bristol-enna-centro-enna`
- **città:** Enna
- **indirizzo:** Piazza Arcangelo Ghisleri, 13, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bristol-enna-centro-enna
- **sito:** http://www.hotelbristolen.it/
- **Google Maps:** https://maps.google.com/?cid=9067852035993942039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bristol-enna-centro-enna.it.html

### 2. Hotel Sicilia - Enna
- **id:** `a92c4dec-ae3c-4592-8418-9fe898c1a48c`
- **source:** onboarding
- **slug:** `hotel-sicilia-enna-enna`
- **città:** Enna
- **indirizzo:** Piazza Napoleone Colajanni, 7, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sicilia-enna-enna
- **sito:** http://www.hotelsiciliaenna.it/
- **Google Maps:** https://maps.google.com/?cid=16971976128994480440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sicilia-enna-enna.it.html

### 3. IlPiccoloHotel
- **id:** `21b41b42-3e80-4c10-91d8-4776e45cf3a1`
- **source:** onboarding
- **slug:** `ilpiccolohotel-enna`
- **città:** Enna
- **indirizzo:** Viale Guglielmo Borremans, 69, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ilpiccolohotel-enna
- **sito:** https://ilpiccolohotel.italiapaesaggiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=6767982704307752430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ilpiccolohotel-enna.it.html

### 4. Locanda Susuiusu
- **id:** `613deb00-0421-40cd-8ada-2f300de2ab77`
- **source:** onboarding
- **slug:** `locanda-susuiusu-alimena`
- **città:** Enna
- **indirizzo:** Via S. Girolamo, 45, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-susuiusu-alimena
- **sito:** http://www.locandasusuiusu.it/
- **Google Maps:** https://maps.google.com/?cid=7426498631109760182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-susuiusu-alimena.it.html

### 5. P&G DESIGN BY LAGO WELCOME
- **id:** `368e570a-0650-4cb4-b951-ab23ef7c0ed4`
- **source:** onboarding
- **slug:** `p-g-design-by-lago-welcome-alimena`
- **città:** Enna
- **indirizzo:** Via Fratelli Attilio e Guido Vigna, 121/123, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/p-g-design-by-lago-welcome-alimena
- **sito:** http://www.pgdesignenna.it/
- **Google Maps:** https://maps.google.com/?cid=6157597666678562984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/p-g-design-by-lago-welcome-alimena.it.html

### 6. Ristorante e Hotel Al Ritrovo
- **id:** `47ce4c3f-a6d0-428c-b509-48f89a70a5c7`
- **source:** onboarding
- **slug:** `ristorante-e-hotel-al-ritrovo-enna`
- **città:** Enna
- **indirizzo:** SS117bis, 94015 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-e-hotel-al-ritrovo-enna
- **sito:** http://hotelalritrovo.com/
- **Google Maps:** https://maps.google.com/?cid=5064575674140604442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-e-hotel-al-ritrovo-enna.it.html

### 7. Riviera Hotel
- **id:** `3197581b-ce06-4d66-8f05-9250e9367c83`
- **source:** onboarding
- **slug:** `riviera-hotel-enna`
- **città:** Enna
- **indirizzo:** Lago di Pergusa, 94010 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riviera-hotel-enna
- **sito:** http://www.hotelrivieraenna.com/
- **Google Maps:** https://maps.google.com/?cid=4525307503370534000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riviera-hotel-enna.it.html

### 8. Una Casa al Belvedere
- **id:** `3fb9b68b-f8e2-4abc-8deb-1215e604fd84`
- **source:** onboarding
- **slug:** `una-casa-al-belvedere-enna`
- **città:** Enna
- **indirizzo:** Piazza Francesco Crispi, 9, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/una-casa-al-belvedere-enna
- **sito:** https://unacasaalbelvedere.com/
- **Google Maps:** https://maps.google.com/?cid=7195111762910645182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/una-casa-al-belvedere-enna.it.html

### 9. Albergo Miramonti
- **id:** `e3d2dbb0-6ae3-42bb-a702-6b7a6016c2ba`
- **source:** onboarding
- **slug:** `albergo-miramonti-entracque`
- **città:** Entracque
- **indirizzo:** Viale J. F. Kennedy, 2, 12010 Entracque CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-miramonti-entracque
- **sito:** https://albergo-miramonti.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=10709546534154432523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-miramonti-entracque.it.html

### 10. Millaenya Inn - Ristorante Locanda B&b Pizzeria Vineria
- **id:** `1bd32131-a250-4318-ab75-adb2aad98df6`
- **source:** onboarding
- **slug:** `millaenya-inn-ristorante-locanda-b-b-pizzeria-vi-entratico`
- **città:** Entratico
- **indirizzo:** Via Nazionale, 8, 24060 Entratico BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/millaenya-inn-ristorante-locanda-b-b-pizzeria-vi-entratico
- **sito:** http://www.millaenya.it/
- **Google Maps:** https://maps.google.com/?cid=8081719372314629204&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/millaenya-inn-ristorante-locanda-b-b-pizzeria-vi-entratico.it.html

### 11. B&B Mombracco
- **id:** `ae026e26-8e64-48c5-a393-47f62267a8dc`
- **source:** onboarding
- **slug:** `b-b-mombracco-bibiana`
- **città:** Envie
- **indirizzo:** Via dei Peano, 16, 12030 Envie CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mombracco-bibiana
- **sito:** https://staytrip.eu/bnb-mombracco-envie/
- **Google Maps:** https://maps.google.com/?cid=546822580441547342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mombracco-bibiana.it.html

### 12. La casa di cate & adry
- **id:** `365b635d-50bb-4636-b8ed-c7b564181bde`
- **source:** onboarding
- **slug:** `la-casa-di-cate-adry-envie`
- **città:** Envie
- **indirizzo:** Via Roma, 176, 12030 Envie CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-cate-adry-envie
- **sito:** https://hotellone.eu/la-casa-di-cate-adry-envie
- **Google Maps:** https://maps.google.com/?cid=16704023974407147159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-cate-adry-envie.it.html

### 13. le faye B&B - Home restaurant
- **id:** `5b509944-036b-4e9f-9b02-5f3a472dba19`
- **source:** onboarding
- **slug:** `le-faye-b-b-home-restaurant-envie`
- **città:** Envie
- **indirizzo:** V. Belvedere Villa, 2, 12030 Envie CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-faye-b-b-home-restaurant-envie
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5594648863983530636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-faye-b-b-home-restaurant-envie.it.html

### 14. Affitta camere Foresteria San Giuseppe
- **id:** `9cdd6ccd-a9f1-4f68-a388-7c5de74f0042`
- **source:** onboarding
- **slug:** `affitta-camere-foresteria-san-giuseppe-erba`
- **città:** Erba
- **indirizzo:** Via Como, 19, 22036 Erba CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affitta-camere-foresteria-san-giuseppe-erba
- **sito:** http://www.trattoriasangiuseppe.it/
- **Google Maps:** https://maps.google.com/?cid=14869609504210070758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affitta-camere-foresteria-san-giuseppe-erba.it.html

### 15. Agriturismo La Roggia
- **id:** `76d663fd-29da-4d8f-8112-9c772600396b`
- **source:** onboarding
- **slug:** `agriturismo-la-roggia-erba`
- **città:** Erba
- **indirizzo:** Via Alserio 29, 22036 Erba CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-roggia-erba
- **sito:** https://veniit.cyou/agriturismo-roggia-qp3ixi
- **Google Maps:** https://maps.google.com/?cid=16505755226681019864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-roggia-erba.it.html

### 16. B&B A Casa Di Giorgio
- **id:** `3ffc5869-c885-4ddf-a5d7-71849fb8ac6d`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-giorgio-erba`
- **città:** Erba
- **indirizzo:** Via Cesare Cantù, 1I, 22036 Erba CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-giorgio-erba
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17947384596883232729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-giorgio-erba.it.html

### 17. B&B Erba
- **id:** `96025e61-e971-4fe5-a7e4-d7b4679f2d31`
- **source:** onboarding
- **slug:** `b-b-erba-erba`
- **città:** Erba
- **indirizzo:** Viale Resegone, 19, 22036 Erba CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-erba-erba
- **sito:** https://www.beberba.it/
- **Google Maps:** https://maps.google.com/?cid=14802104934234447035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-erba-erba.it.html

### 18. B&B Il Coniglio Sulla Luna
- **id:** `327a7f2d-f58e-43e2-bd9f-488497623613`
- **source:** onboarding
- **slug:** `b-b-il-coniglio-sulla-luna-erba`
- **città:** Erba
- **indirizzo:** Via Vincenzo Bellini, 15, 22036 Erba CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-coniglio-sulla-luna-erba
- **sito:** http://www.ilconigliosullaluna.it/
- **Google Maps:** https://maps.google.com/?cid=5300669795009602265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-coniglio-sulla-luna-erba.it.html

### 19. Bed And Breakfast Erba Gatta
- **id:** `a56eef91-a5fe-41f8-855f-90ab596af9f2`
- **source:** onboarding
- **slug:** `bed-and-breakfast-erba-gatta-erba`
- **città:** Erba
- **indirizzo:** Via Trieste, 8, 22036 Erba CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-erba-gatta-erba
- **sito:** https://www.hotelscheck-in.com/bberbagatta-como/it/
- **Google Maps:** https://maps.google.com/?cid=8902302023300341864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-erba-gatta-erba.it.html

### 20. Hotel Leonardo Da Vinci
- **id:** `70be3962-2a5e-4fe2-961b-93b2320f1236`
- **source:** onboarding
- **slug:** `hotel-leonardo-da-vinci-erba`
- **città:** Erba
- **indirizzo:** Via Leonardo Da Vinci, 6, 22037 Erba CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-leonardo-da-vinci-erba
- **sito:** https://www.hotelleonardodavinci.com/
- **Google Maps:** https://maps.google.com/?cid=7329007159997142732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-leonardo-da-vinci-erba.it.html

### 21. Relais & Spa Castello di Casiglio
- **id:** `d72f25ba-29e3-4f57-97ec-9020e444cf8d`
- **source:** onboarding
- **slug:** `relais-spa-castello-di-casiglio-erba`
- **città:** Erba
- **indirizzo:** Via Cesare Cantù, 21, 22036 Erba CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-spa-castello-di-casiglio-erba
- **sito:** https://www.hotelcastellodicasiglio.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=7414797270186862941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-spa-castello-di-casiglio-erba.it.html

### 22. HILL COLLE - Camere & Bistrot
- **id:** `899ccc63-2448-4d49-8e03-e917aad0a1df`
- **source:** onboarding
- **slug:** `hill-colle-camere-bistrot-erbusco`
- **città:** Erbusco
- **indirizzo:** Via Trieste, 8/A, 25030 Erbusco BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hill-colle-camere-bistrot-erbusco
- **sito:** https://hillcolle.com/
- **Google Maps:** https://maps.google.com/?cid=14118369207586524681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hill-colle-camere-bistrot-erbusco.it.html

### 23. L’Albereta Relais & Châteaux
- **id:** `42c67316-5f38-499e-b643-329d1ac920c0`
- **source:** onboarding
- **slug:** `l-albereta-relais-chateaux-erbusco`
- **città:** Erbusco
- **indirizzo:** Via Vittorio Emanuele, 23, 25030 Erbusco BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-albereta-relais-chateaux-erbusco
- **sito:** http://www.albereta.it/
- **Google Maps:** https://maps.google.com/?cid=11248784147050425102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-albereta-relais-chateaux-erbusco.it.html

### 24. La casa in collina
- **id:** `e58c6c9d-aaf3-45de-8049-2634d163ae95`
- **source:** onboarding
- **slug:** `la-casa-in-collina-erbusco`
- **città:** Erbusco
- **indirizzo:** Via Bellavista, 9, 25030 Erbusco BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-in-collina-erbusco
- **sito:** https://lacasadellazia.com/
- **Google Maps:** https://maps.google.com/?cid=9515450776881498864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-in-collina-erbusco.it.html

### 25. Affittacamere Antico Borgo Erice
- **id:** `a517b06e-d9f1-4462-8f36-3deeadcdc9ce`
- **source:** onboarding
- **slug:** `affittacamere-antico-borgo-erice-erice`
- **città:** Erice
- **indirizzo:** Via Gian Filippo Guarnotti, 12, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-antico-borgo-erice-erice
- **sito:** http://www.ericeanticoborgo.com/
- **Google Maps:** https://maps.google.com/?cid=12124584763015944320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-antico-borgo-erice-erice.it.html

### 26. Al Postale 17
- **id:** `4ac42d99-3fac-4064-a489-7505b7bb83d1`
- **source:** onboarding
- **slug:** `al-postale-17-erice`
- **città:** Erice
- **indirizzo:** Via Vittorio Emanuele, 111, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-postale-17-erice
- **sito:** https://al-postale-17.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=5744704319050095859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-postale-17-erice.it.html

### 27. Albergo • Hotel Edelweiss
- **id:** `9aa048e8-6e9a-46e7-a75f-e2b96b06f2a1`
- **source:** onboarding
- **slug:** `albergo-hotel-edelweiss-erice`
- **città:** Erice
- **indirizzo:** Via Padre Vincenzo Cortile, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-edelweiss-erice
- **sito:** http://hotel-edelweiss-erice.com.es/
- **Google Maps:** https://maps.google.com/?cid=11243166115865723613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-edelweiss-erice.it.html

### 28. Albergo Villa San Giovanni
- **id:** `98936b52-ab9d-4901-8b07-a61c3dc0c382`
- **source:** onboarding
- **slug:** `albergo-villa-san-giovanni-erice`
- **città:** Erice
- **indirizzo:** Viale Nunzio Nasi, 12, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-villa-san-giovanni-erice
- **sito:** https://hotel-villa-san-giovanni.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=1225168209776438805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-villa-san-giovanni-erice.it.html

### 29. B&B Bella vista
- **id:** `a20cb596-35a8-439a-bd42-96bd7d385b9c`
- **source:** onboarding
- **slug:** `b-b-bella-vista-erice`
- **città:** Erice
- **indirizzo:** Via Chiaramonte, n.25, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bella-vista-erice
- **sito:** https://www.bellavistaerice.it/
- **Google Maps:** https://maps.google.com/?cid=16807761997033601631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bella-vista-erice.it.html

### 30. B&B Erice Mare
- **id:** `0ac1afad-ddcf-46fc-820e-30f7eff09066`
- **source:** onboarding
- **slug:** `b-b-erice-mare-erice`
- **città:** Erice
- **indirizzo:** Via Darete, 47 Pizzolungo rinominata, via Leda, 11, 91016 Erice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-erice-mare-erice
- **sito:** http://www.ericemare.it/
- **Google Maps:** https://maps.google.com/?cid=3422313844685275776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-erice-mare-erice.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

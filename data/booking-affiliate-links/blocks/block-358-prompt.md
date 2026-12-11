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

## Batch 358 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Casa delle More
- **id:** `059d3cdc-6b95-4067-80c1-4b89afa68b51`
- **source:** onboarding
- **slug:** `casa-delle-more-civitaquana`
- **città:** Civitaquana
- **indirizzo:** Contrada Olmo della Biocca snc, 65010 Civitaquana PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-delle-more-civitaquana
- **sito:** http://casadellemore.com/
- **Google Maps:** https://maps.google.com/?cid=8474721694056386001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-delle-more-civitaquana.it.html

### 2. Acquamarina
- **id:** `0eb144d3-bcb4-4f63-b761-8cb2175d6f76`
- **source:** onboarding
- **slug:** `acquamarina-civitavecchia`
- **città:** Civitavecchia
- **indirizzo:** Via delle Rose, 47A, 00053 Civitavecchia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acquamarina-civitavecchia
- **sito:** https://hotel-detail.eu/acquamarina-civitavecchia-italy
- **Google Maps:** https://maps.google.com/?cid=16588919726858492071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acquamarina-civitavecchia.it.html

### 3. B&B MABELL
- **id:** `fad1a29e-0a7a-4baf-9492-febc46854b0f`
- **source:** onboarding
- **slug:** `b-b-mabell-civitavecchia`
- **città:** Civitavecchia
- **indirizzo:** Via Sant'Agostino, 7a, 00053 Civitavecchia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mabell-civitavecchia
- **sito:** http://www.bbmabell.it/
- **Google Maps:** https://maps.google.com/?cid=3717962157720584837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mabell-civitavecchia.it.html

### 4. Hotel Baia Del Sole
- **id:** `6916f9e3-593f-4b49-8f1a-8fea675e83ce`
- **source:** onboarding
- **slug:** `hotel-baia-del-sole-civitavecchia`
- **città:** Civitavecchia
- **indirizzo:** Via Daniele Rossi, snc, 00053 Civitavecchia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-baia-del-sole-civitavecchia
- **sito:** http://www.residencesunbay.it/
- **Google Maps:** https://maps.google.com/?cid=4004135819492208662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-baia-del-sole-civitavecchia.it.html

### 5. Hotel Borgo del Mare
- **id:** `d404f00e-5773-4932-aa10-69338ed1202b`
- **source:** onboarding
- **slug:** `hotel-borgo-del-mare-civitavecchia`
- **città:** Civitavecchia
- **indirizzo:** Via Olimpia, 3, 00053 Civitavecchia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-borgo-del-mare-civitavecchia
- **sito:** http://www.hotelborgodelmare.it/
- **Google Maps:** https://maps.google.com/?cid=4969006087389752414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-borgo-del-mare-civitavecchia.it.html

### 6. Hotel Mediterraneo
- **id:** `7f8259e3-611b-4134-8ffa-fb653fe800f0`
- **source:** onboarding
- **slug:** `hotel-mediterraneo-civitavecchia`
- **città:** Civitavecchia
- **indirizzo:** Viale Giuseppe Garibaldi, 38, 00053 Civitavecchia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mediterraneo-civitavecchia
- **sito:** https://www.ericsoft.biz/it/BookingEngine/Book?idh=225562B81D221AEC&beta=true&cur=EUR&guests=15553-6
- **Google Maps:** https://maps.google.com/?cid=10969080543717682572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mediterraneo-civitavecchia.it.html

### 7. Hotel Traiano
- **id:** `6c04a747-6088-487a-b492-3611dd8b9fc8`
- **source:** onboarding
- **slug:** `hotel-traiano-civitavecchia`
- **città:** Civitavecchia
- **indirizzo:** Via Fabio Filzi, 1, 00053 Civitavecchia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-traiano-civitavecchia
- **sito:** http://www.hoteltraiano.com/
- **Google Maps:** https://maps.google.com/?cid=1157481063791921021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-traiano-civitavecchia.it.html

### 8. I Tre Leoni Affittacamere
- **id:** `95c3bd8d-bd73-4b4c-8a59-2be880808d67`
- **source:** onboarding
- **slug:** `i-tre-leoni-affittacamere-civitavecchia`
- **città:** Civitavecchia
- **indirizzo:** Via delle Ginestre, 1, 00053 Civitavecchia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-tre-leoni-affittacamere-civitavecchia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8276936433751661957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-tre-leoni-affittacamere-civitavecchia.it.html

### 9. Maison De Revel B&B Civitavecchia
- **id:** `0c22a64f-0319-4716-a1a1-ef161aaea812`
- **source:** onboarding
- **slug:** `maison-de-revel-b-b-civitavecchia-civitavecchia`
- **città:** Civitavecchia
- **indirizzo:** Lungomare Ammiraglio Thaon de Revel, 30, 00053 Civitavecchia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-de-revel-b-b-civitavecchia-civitavecchia
- **sito:** http://www.maisonderevel.it/
- **Google Maps:** https://maps.google.com/?cid=461724304328349599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-de-revel-b-b-civitavecchia-civitavecchia.it.html

### 10. Oasi del Relax
- **id:** `665020f0-cfcb-49e5-b6f8-cba3882ea4b1`
- **source:** onboarding
- **slug:** `oasi-del-relax-civitavecchia`
- **città:** Civitavecchia
- **indirizzo:** Via G.M.Amicizia, Via Amicizia, 7/n°7, 00053 Civitavecchia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-del-relax-civitavecchia
- **sito:** http://www.oasidelrelax.it/
- **Google Maps:** https://maps.google.com/?cid=14357066196018555185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-del-relax-civitavecchia.it.html

### 11. Quattro Stelle al Porto
- **id:** `d8db66ce-536f-4545-97eb-7f527707ec04`
- **source:** onboarding
- **slug:** `quattro-stelle-al-porto-civitavecchia`
- **città:** Civitavecchia
- **indirizzo:** Via Neghelli, 2A, 00053 Civitavecchia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/quattro-stelle-al-porto-civitavecchia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16875267172669948050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/quattro-stelle-al-porto-civitavecchia.it.html

### 12. Suites Matteotti 57 Civitavecchia
- **id:** `b86089fa-e19c-469e-a78a-a559caa7fc1a`
- **source:** onboarding
- **slug:** `suites-matteotti-57-civitavecchia-civitavecchia`
- **città:** Civitavecchia
- **indirizzo:** Viale Giacomo Matteotti, 57, 00053 Civitavecchia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suites-matteotti-57-civitavecchia-civitavecchia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8291201737757738573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suites-matteotti-57-civitavecchia-civitavecchia.it.html

### 13. Tenuta dell'Argento
- **id:** `0d14048b-50f1-4abe-b775-0754a47f9c4d`
- **source:** onboarding
- **slug:** `tenuta-dell-argento-civitavecchia`
- **città:** Civitavecchia
- **indirizzo:** Via Colline dell'Argento, 00053 Civitavecchia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-dell-argento-civitavecchia
- **sito:** https://tenutadellargento.com/
- **Google Maps:** https://maps.google.com/?cid=3101380542725233099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-dell-argento-civitavecchia.it.html

### 14. affittacamere le rondini
- **id:** `6c1a4d98-076d-45e2-bc50-f6e5aacad374`
- **source:** onboarding
- **slug:** `affittacamere-le-rondini-civitella-alfedena`
- **città:** Civitella Alfedena
- **indirizzo:** Via Roma, 19, 67030 Civitella Alfedena AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-le-rondini-civitella-alfedena
- **sito:** https://affittacamere-le-rondini.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=17701245034097095802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-le-rondini-civitella-alfedena.it.html

### 15. Albergo Ai Quattro Camosci
- **id:** `68206716-eada-4076-b031-99c90b4623fa`
- **source:** onboarding
- **slug:** `albergo-ai-quattro-camosci-civitella-alfedena`
- **città:** Civitella Alfedena
- **indirizzo:** Via Nazionale, 25, 67030 Civitella Alfedena AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ai-quattro-camosci-civitella-alfedena
- **sito:** http://www.ai4camosci.it/
- **Google Maps:** https://maps.google.com/?cid=17241550922742803428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ai-quattro-camosci-civitella-alfedena.it.html

### 16. Hotel Valdirose
- **id:** `efff7c79-9961-4364-a134-842c2718bf14`
- **source:** onboarding
- **slug:** `hotel-valdirose-civitella-alfedena`
- **città:** Civitella Alfedena
- **indirizzo:** Via Della Vittoria, 51, 67030 Civitella Alfedena AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valdirose-civitella-alfedena
- **sito:** https://www.hotelvaldirose.it/
- **Google Maps:** https://maps.google.com/?cid=15584231350971020762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valdirose-civitella-alfedena.it.html

### 17. Country House Il Piacere
- **id:** `137f75f4-a068-44c6-8bd6-29800e44c670`
- **source:** onboarding
- **slug:** `country-house-il-piacere-civitella-del-tronto`
- **città:** Civitella del Tronto
- **indirizzo:** Via Ugo La Malfa, 64010 Civitella del Tronto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-il-piacere-civitella-del-tronto
- **sito:** http://www.ilpiacere.biz/
- **Google Maps:** https://maps.google.com/?cid=14579498733905056495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-il-piacere-civitella-del-tronto.it.html

### 18. Hotel Ristorante Fortezza
- **id:** `aca41fa3-bbc3-43f6-aa3b-ea7fc81df163`
- **source:** onboarding
- **slug:** `hotel-ristorante-fortezza-civitella-del-tronto`
- **città:** Civitella del Tronto
- **indirizzo:** Corso Giuseppe Mazzini, 24, 64010 Civitella del Tronto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-fortezza-civitella-del-tronto
- **sito:** https://www.hotelfortezza.it/
- **Google Maps:** https://maps.google.com/?cid=5360711033007947205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-fortezza-civitella-del-tronto.it.html

### 19. IL SALICE Hotel Ristorante Pizzeria
- **id:** `1b075d28-38a7-49f8-a07a-73cbd09071ad`
- **source:** onboarding
- **slug:** `il-salice-hotel-ristorante-pizzeria-civitella-del-tronto`
- **città:** Civitella del Tronto
- **indirizzo:** Viale Vibrata, 13/A, 64010 Civitella del Tronto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-salice-hotel-ristorante-pizzeria-civitella-del-tronto
- **sito:** https://www.hotelristoranteilsalice.it/
- **Google Maps:** https://maps.google.com/?cid=14375878751832176146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-salice-hotel-ristorante-pizzeria-civitella-del-tronto.it.html

### 20. Hotel Relais Santa Genoveffa
- **id:** `f13dd136-d49e-4e1c-a42d-b4e86f82d88b`
- **source:** onboarding
- **slug:** `hotel-relais-santa-genoveffa-civitella-paganico`
- **città:** Civitella Paganico
- **indirizzo:** Podere Santa Genoveffa, 29, 58045 Civitella Paganico GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-relais-santa-genoveffa-civitella-paganico
- **sito:** http://www.santagenoveffa.it/
- **Google Maps:** https://maps.google.com/?cid=2657143045369114241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-relais-santa-genoveffa-civitella-paganico.it.html

### 21. Locanda nel Cassero ristorante
- **id:** `77bb8365-e700-47b2-ada5-9a7264c05390`
- **source:** onboarding
- **slug:** `locanda-nel-cassero-ristorante-civitella-paganico`
- **città:** Civitella Paganico
- **indirizzo:** Via del Cassero, 29, 58045 Civitella Paganico GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-nel-cassero-ristorante-civitella-paganico
- **sito:** http://www.locandanelcassero.com/
- **Google Maps:** https://maps.google.com/?cid=9282594550857226418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-nel-cassero-ristorante-civitella-paganico.it.html

### 22. Albergo La Perla Della Valle
- **id:** `64fe2a54-f08f-41e4-8084-af3d424ad09a`
- **source:** onboarding
- **slug:** `albergo-la-perla-della-valle-civitella-roveto`
- **città:** Civitella Roveto
- **indirizzo:** Via dei Santi, 30, 67054 Civitella Roveto AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-perla-della-valle-civitella-roveto
- **sito:** https://albergo-la-perla-della-valle.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=15182175856592857861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-perla-della-valle-civitella-roveto.it.html

### 23. Agriturismo da Ysy
- **id:** `d63ab62c-f797-4000-823a-2024876e7f67`
- **source:** onboarding
- **slug:** `agriturismo-da-ysy-civo`
- **città:** Civo
- **indirizzo:** Frazione Serone, 23010 Civo SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-da-ysy-civo
- **sito:** https://www.tenutavecchiotorchio-civo.it/
- **Google Maps:** https://maps.google.com/?cid=10338319805402365641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-da-ysy-civo.it.html

### 24. Hotel Bellavista
- **id:** `9ff12be5-deda-49ff-9c71-bfee1fa8c117`
- **source:** onboarding
- **slug:** `hotel-bellavista-civo`
- **città:** Civo
- **indirizzo:** Frazione Poira, 21, 23010 Civo SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bellavista-civo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7977855305387687162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bellavista-civo.it.html

### 25. Albergo Ristorante Dolomiti Claut
- **id:** `e1dcd18c-4091-4f11-b785-8dc78c92c362`
- **source:** onboarding
- **slug:** `albergo-ristorante-dolomiti-claut-claut`
- **città:** Claut
- **indirizzo:** Via A. Giordani, 17, 33080 Claut PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-dolomiti-claut-claut
- **sito:** https://www.albergodolomiticlaut.it/
- **Google Maps:** https://maps.google.com/?cid=11812816124450572419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-dolomiti-claut-claut.it.html

### 26. Agriturismo Il Palazzetto
- **id:** `b3290f10-c9c3-44c6-a7e7-7b77aad65b9e`
- **source:** onboarding
- **slug:** `agriturismo-il-palazzetto-clavesana`
- **città:** Clavesana
- **indirizzo:** borgata Palazzetto 18, 12060 Clavesana CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-palazzetto-clavesana
- **sito:** http://www.agriturismoilpalazzetto.it/
- **Google Maps:** https://maps.google.com/?cid=12011252929219940082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-palazzetto-clavesana.it.html

### 27. Agritur Primo Sole
- **id:** `171a03a7-b675-41ac-bb2e-e697abaa1770`
- **source:** onboarding
- **slug:** `agritur-primo-sole-cles`
- **città:** Cles
- **indirizzo:** Vicolo dei Ponti, 15, 38023 Cles TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-primo-sole-cles
- **sito:** http://www.agriturprimosole-valdinon.it/
- **Google Maps:** https://maps.google.com/?cid=13349637456250898883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-primo-sole-cles.it.html

### 28. Casa Fellin 1891 B&B
- **id:** `2d0af37c-57ac-4d65-8612-66dee33dfcb9`
- **source:** onboarding
- **slug:** `casa-fellin-1891-b-b-cles`
- **città:** Cles
- **indirizzo:** Via Enrico Bergamo, 12, 38023 Cles TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-fellin-1891-b-b-cles
- **sito:** https://beb.it/casafellin1891
- **Google Maps:** https://maps.google.com/?cid=3175510201046627383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-fellin-1891-b-b-cles.it.html

### 29. Il Tempo Locanda - Ristorante - b&b
- **id:** `5d36e51b-4589-4015-a0de-23bb3ec251fa`
- **source:** onboarding
- **slug:** `il-tempo-locanda-ristorante-b-b-cleto`
- **città:** Cleto
- **indirizzo:** Via Roma, 87030 Cleto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tempo-locanda-ristorante-b-b-cleto
- **sito:** http://www.locandailtempo.it/
- **Google Maps:** https://maps.google.com/?cid=1262245428922945559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tempo-locanda-ristorante-b-b-cleto.it.html

### 30. Albergo Della Posta
- **id:** `edf42169-0921-40e5-8a77-122e7bfdb37f`
- **source:** onboarding
- **slug:** `albergo-della-posta-clusone`
- **città:** Clusone
- **indirizzo:** Via Giuseppe Mazzini, 18, 24023 Clusone BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-della-posta-clusone
- **sito:** http://www.albergoposta.eu/
- **Google Maps:** https://maps.google.com/?cid=11666979138909338310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-della-posta-clusone.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

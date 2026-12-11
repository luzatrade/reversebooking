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

## Batch 427 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Grand Hotel Astoria
- **id:** `dd68db55-8353-4476-8501-8b02ce4bdfed`
- **source:** onboarding
- **slug:** `grand-hotel-astoria-lavarone`
- **città:** Lavarone
- **indirizzo:** Piazza Italia, 1, 38046 Lavarone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-astoria-lavarone
- **sito:** https://www.grandhotelastorialavarone.com/
- **Google Maps:** https://maps.google.com/?cid=459900025872107652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-astoria-lavarone.it.html

### 2. Hotel du Lac Parc & Residence
- **id:** `761fd374-17c2-4132-a342-f529148239c8`
- **source:** onboarding
- **slug:** `hotel-du-lac-parc-residence-lavarone`
- **città:** Lavarone
- **indirizzo:** Via Trieste, 32, 38046 Lavarone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-du-lac-parc-residence-lavarone
- **sito:** http://www.hoteldulaclavarone.it/
- **Google Maps:** https://maps.google.com/?cid=16784531396008332824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-du-lac-parc-residence-lavarone.it.html

### 3. Albergo Italia
- **id:** `ac3c3cff-233f-4dca-8689-b659d105ccd2`
- **source:** onboarding
- **slug:** `albergo-italia-ascoli-satriano`
- **città:** Lavello
- **indirizzo:** Via Giovanni Robbe, 21, 85024 Lavello PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-italia-ascoli-satriano
- **sito:** https://www.albergoitalialavello.it/
- **Google Maps:** https://maps.google.com/?cid=6413845330456996050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-italia-ascoli-satriano.it.html

### 4. Borgo San Barbato Resort Spa & Golf | 5 stelle lusso
- **id:** `5e6a9959-e812-46f6-a694-4ad59615aeb9`
- **source:** onboarding
- **slug:** `borgo-san-barbato-resort-spa-golf-5-stelle-lusso-lavello`
- **città:** Lavello
- **indirizzo:** Strada Statale 93 km 56,300 85024, 85024 Lavello PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-san-barbato-resort-spa-golf-5-stelle-lusso-lavello
- **sito:** http://www.sanbarbatoresort.com/
- **Google Maps:** https://maps.google.com/?cid=16968084672718396347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-san-barbato-resort-spa-golf-5-stelle-lusso-lavello.it.html

### 5. B&B MANITO
- **id:** `a62033c6-4893-46b3-803b-8bf7cff8140d`
- **source:** onboarding
- **slug:** `b-b-manito-lavena-ponte-tresa`
- **città:** Lavena Ponte Tresa
- **indirizzo:** Via Valle, 4, 21037 Lavena Ponte Tresa VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-manito-lavena-ponte-tresa
- **sito:** https://www.hotelinswiss.com/bb-manito/
- **Google Maps:** https://maps.google.com/?cid=4981649612360789096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-manito-lavena-ponte-tresa.it.html

### 6. Hotel Grotto Bagat
- **id:** `02bf3486-ec81-40b7-b5d8-19b00c0a6cc2`
- **source:** onboarding
- **slug:** `hotel-grotto-bagat-lavena-ponte-tresa`
- **città:** Lavena Ponte Tresa
- **indirizzo:** Via Brusimpiano, 18, 21037 Lavena Ponte Tresa VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-grotto-bagat-lavena-ponte-tresa
- **sito:** https://www.hotelgrottobagat.com/
- **Google Maps:** https://maps.google.com/?cid=2863901271827233137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-grotto-bagat-lavena-ponte-tresa.it.html

### 7. Hotel Ristorante pizzeria Carillon
- **id:** `d77bf232-9c80-4bd8-979d-e595655a9704`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-carillon-lavena-ponte-tresa`
- **città:** Lavena Ponte Tresa
- **indirizzo:** Via Grumello, 4, 21037 Lavena Ponte Tresa VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-carillon-lavena-ponte-tresa
- **sito:** https://www.hotelcarillon.net/
- **Google Maps:** https://maps.google.com/?cid=10404062764419258599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-carillon-lavena-ponte-tresa.it.html

### 8. B&B IL CILIEGIO DI ZOE
- **id:** `c77d8457-39d3-4239-afcf-db9836b57dbe`
- **source:** onboarding
- **slug:** `b-b-il-ciliegio-di-zoe-laveno-mombello`
- **città:** Laveno-Mombello
- **indirizzo:** Via Vignola, 18, 21014 Laveno-Mombello VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-ciliegio-di-zoe-laveno-mombello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6540550070757614399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-ciliegio-di-zoe-laveno-mombello.it.html

### 9. Hotel del Conte
- **id:** `52ceb635-9c3e-48f1-829c-362213b0db47`
- **source:** onboarding
- **slug:** `hotel-del-conte-arizzano`
- **città:** Laveno-Mombello
- **indirizzo:** Viale G. Garibaldi, 15, 21014 Laveno-Mombello VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-conte-arizzano
- **sito:** https://hotelcontelaveno.it/
- **Google Maps:** https://maps.google.com/?cid=12952837238159024506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-conte-arizzano.it.html

### 10. La Dama del Porto - Ristorante e Camere
- **id:** `e185b2d1-c5d3-40d2-9e95-f47101bf819d`
- **source:** onboarding
- **slug:** `la-dama-del-porto-ristorante-e-camere-laveno-mombello`
- **città:** Laveno-Mombello
- **indirizzo:** Via dei Pescatori, 2, 21014 Laveno-Mombello VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dama-del-porto-ristorante-e-camere-laveno-mombello
- **sito:** https://www.ladamadelporto.com/
- **Google Maps:** https://maps.google.com/?cid=7255628242853759838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dama-del-porto-ristorante-e-camere-laveno-mombello.it.html

### 11. Locanda Da I Baldi
- **id:** `be9a4e3a-26ef-4963-97ab-74f6dcc1e232`
- **source:** onboarding
- **slug:** `locanda-da-i-baldi-laveno-mombello`
- **città:** Laveno-Mombello
- **indirizzo:** Viale G. Garibaldi, 7, 21014 Laveno-Mombello VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-da-i-baldi-laveno-mombello
- **sito:** https://www.daibaldi.it/locanda/
- **Google Maps:** https://maps.google.com/?cid=9820628448749852365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-da-i-baldi-laveno-mombello.it.html

### 12. Locanda Pozzetto
- **id:** `689657e8-3759-4097-8540-61f032cfc305`
- **source:** onboarding
- **slug:** `locanda-pozzetto-laveno-mombello`
- **città:** Laveno-Mombello
- **indirizzo:** Via Montecristo, 23, 21014 Laveno-Mombello VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-pozzetto-laveno-mombello
- **sito:** https://www.pozzettolocanda.com/menu/
- **Google Maps:** https://maps.google.com/?cid=1587469988594311240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-pozzetto-laveno-mombello.it.html

### 13. Ostello Sociale Borgo Venno
- **id:** `72cf535a-20fb-4ce5-ba22-e7b5e76af7cc`
- **source:** onboarding
- **slug:** `ostello-sociale-borgo-venno-lavenone`
- **città:** Lavenone
- **indirizzo:** Via Roma, 4, 25074 Lavenone BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-sociale-borgo-venno-lavenone
- **sito:** http://ostello-sociale-borgo-venno.org.es/
- **Google Maps:** https://maps.google.com/?cid=4640442179445687573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-sociale-borgo-venno-lavenone.it.html

### 14. B&B Il Tritone
- **id:** `2c6a2ec1-88b0-4efd-8f9f-a0df1c2e17c3`
- **source:** onboarding
- **slug:** `b-b-il-tritone-andretta`
- **città:** Laviano
- **indirizzo:** Piazza della Repubblica, 25, 84020 Laviano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-tritone-andretta
- **sito:** https://www.iltritonebeb.com/it/
- **Google Maps:** https://maps.google.com/?cid=212575448665411594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-tritone-andretta.it.html

### 15. Hotel Relais agli Olivi
- **id:** `80f396dd-e02b-48a0-8e45-84437f0a5904`
- **source:** onboarding
- **slug:** `hotel-relais-agli-olivi-agli`
- **città:** Lazise
- **indirizzo:** Via A. Salieri, 14, 37017 Lazise VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-relais-agli-olivi-agli
- **sito:** https://www.relaisagliolivi.com/
- **Google Maps:** https://maps.google.com/?cid=6679031947022146614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-relais-agli-olivi-agli.it.html

### 16. Aléa Rooms
- **id:** `7321e4e5-728a-4af6-8d47-42d99c4da481`
- **source:** onboarding
- **slug:** `alea-rooms-condr`
- **città:** Lecce
- **indirizzo:** Via Cosimo di Palma, 9, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alea-rooms-condr
- **sito:** https://alearooms.it/
- **Google Maps:** https://maps.google.com/?cid=17788190461609414110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alea-rooms-condr.it.html

### 17. Antiche Volte B&B
- **id:** `9df6af61-c716-40d5-9287-005a34343129`
- **source:** onboarding
- **slug:** `antiche-volte-b-b-condr`
- **città:** Lecce
- **indirizzo:** Via Antonello Coniger, 22, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antiche-volte-b-b-condr
- **sito:** http://www.antichevoltelecce.com/
- **Google Maps:** https://maps.google.com/?cid=17281232194196403131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antiche-volte-b-b-condr.it.html

### 18. Arco Vecchio Urban Suite - Epoca Collection
- **id:** `313ef11c-6dc7-4b09-b885-cdba1a0805b9`
- **source:** onboarding
- **slug:** `arco-vecchio-urban-suite-epoca-collection-lecce`
- **città:** Lecce
- **indirizzo:** Via Balbo Quinto Fabio, 5, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arco-vecchio-urban-suite-epoca-collection-lecce
- **sito:** https://arcovecchio.epocacollection.com/
- **Google Maps:** https://maps.google.com/?cid=8555274277687176070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arco-vecchio-urban-suite-epoca-collection-lecce.it.html

### 19. Arryvo Hotel
- **id:** `5e9f0af7-3a18-493b-8321-f65ae6509f60`
- **source:** onboarding
- **slug:** `arryvo-hotel-lecce`
- **città:** Lecce
- **indirizzo:** Via Adua, 24, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arryvo-hotel-lecce
- **sito:** http://www.arryvo.com/
- **Google Maps:** https://maps.google.com/?cid=5908361299885287860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arryvo-hotel-lecce.it.html

### 20. B&B Aedes - Il Giardino dei Sogni
- **id:** `3d710e72-8f85-4e3b-8e81-c919b8a08c55`
- **source:** onboarding
- **slug:** `b-b-aedes-il-giardino-dei-sogni-lecce`
- **città:** Lecce
- **indirizzo:** Via Lombardia, 8, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aedes-il-giardino-dei-sogni-lecce
- **sito:** https://www.aedesresort.it/
- **Google Maps:** https://maps.google.com/?cid=6156789696105200129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aedes-il-giardino-dei-sogni-lecce.it.html

### 21. B&B Centro Storico
- **id:** `4cc32194-889e-4f09-b915-f78b27061274`
- **source:** onboarding
- **slug:** `b-b-centro-storico-lecce`
- **città:** Lecce
- **indirizzo:** Via Andrea Vignes, 2/B, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-centro-storico-lecce
- **sito:** http://www.centrostoricolecce.it/
- **Google Maps:** https://maps.google.com/?cid=14300744339097444221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-centro-storico-lecce.it.html

### 22. B&B Dimi House
- **id:** `111c7687-983f-4e09-ad30-119049e7ce4c`
- **source:** onboarding
- **slug:** `b-b-dimi-house-condr`
- **città:** Lecce
- **indirizzo:** Via Filippo Bacile, 19, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimi-house-condr
- **sito:** http://www.dimihouse.com/
- **Google Maps:** https://maps.google.com/?cid=1325960991539126958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimi-house-condr.it.html

### 23. B&B Il Giardino della Scuncerta
- **id:** `50cc7f15-35ea-4db7-a8af-f53380e92148`
- **source:** onboarding
- **slug:** `b-b-il-giardino-della-scuncerta-condr`
- **città:** Lecce
- **indirizzo:** Via Giovanni Andrea Coppola, 38, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-della-scuncerta-condr
- **sito:** http://www.ilgiardinodellascuncerta.it/
- **Google Maps:** https://maps.google.com/?cid=13775981903363583851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-della-scuncerta-condr.it.html

### 24. B&B Lecce Mon Amour
- **id:** `61eaa7cf-158c-4dde-8f4e-e45ef3338265`
- **source:** onboarding
- **slug:** `b-b-lecce-mon-amour-condr`
- **città:** Lecce
- **indirizzo:** Via Giuseppe Mantovano, 8, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lecce-mon-amour-condr
- **sito:** http://www.leccemonamour.com/
- **Google Maps:** https://maps.google.com/?cid=15378442895693129032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lecce-mon-amour-condr.it.html

### 25. B&B Mamma Splendora
- **id:** `9a5cbcc0-5d0c-4b72-9ea4-72eba6c12993`
- **source:** onboarding
- **slug:** `b-b-mamma-splendora-condr`
- **città:** Lecce
- **indirizzo:** Via Guglielmotto D'Otranto, 19, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mamma-splendora-condr
- **sito:** https://www.mammasplendora.it/
- **Google Maps:** https://maps.google.com/?cid=16942412996850902730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mamma-splendora-condr.it.html

### 26. B&B Manzoni
- **id:** `59228546-5abd-4046-b286-a0fbc2a195f2`
- **source:** onboarding
- **slug:** `b-b-manzoni-condr`
- **città:** Lecce
- **indirizzo:** 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-manzoni-condr
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17274350066960222719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-manzoni-condr.it.html

### 27. B&B Nidi di Feo
- **id:** `b8435b3e-9c38-4ed2-af28-87934dde901c`
- **source:** onboarding
- **slug:** `b-b-nidi-di-feo-condr`
- **città:** Lecce
- **indirizzo:** Via Adriatica, 128, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nidi-di-feo-condr
- **sito:** http://www.nididifeo.it/
- **Google Maps:** https://maps.google.com/?cid=10324976815756262873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nidi-di-feo-condr.it.html

### 28. B&B Prezioso Suites & Rooms Lecce
- **id:** `5e713004-fdc1-422a-a503-507f0f41633e`
- **source:** onboarding
- **slug:** `b-b-prezioso-suites-rooms-lecce-lecce`
- **città:** Lecce
- **indirizzo:** Via G. D'Annunzio, 74, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-prezioso-suites-rooms-lecce-lecce
- **sito:** https://www.preziosolecce.it/
- **Google Maps:** https://maps.google.com/?cid=9313858622210884368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-prezioso-suites-rooms-lecce-lecce.it.html

### 29. B&B SALento Garden di Manno Stefano
- **id:** `f2b403f8-7172-4451-a039-bb7ed69016a6`
- **source:** onboarding
- **slug:** `b-b-salento-garden-di-manno-stefano-condr`
- **città:** Lecce
- **indirizzo:** Via Vittorio Tondi, 2, 73100 Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-salento-garden-di-manno-stefano-condr
- **sito:** http://dimoresalento-garden.com.es/
- **Google Maps:** https://maps.google.com/?cid=1825303895785242063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-salento-garden-di-manno-stefano-condr.it.html

### 30. B&B Toma Street
- **id:** `afdad4b4-1be6-46fa-86f8-e8bf40c608a3`
- **source:** onboarding
- **slug:** `b-b-toma-street-lecce`
- **città:** Lecce
- **indirizzo:** Via Gioacchino Toma, 9, 73100 Lecce LE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-toma-street-lecce
- **sito:** http://www.tomastreet.it/
- **Google Maps:** https://maps.google.com/?cid=5763505870307510882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-toma-street-lecce.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

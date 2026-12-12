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

## Batch 150 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Tirol Natural Idyll
- **id:** `98460dd0-eb87-4243-887f-82881b79802b`
- **source:** onboarding
- **slug:** `hotel-tirol-natural-idyll-bedollo`
- **città:** Bedollo
- **indirizzo:** C.D.Santuari, 3, 38048 Montesover TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tirol-natural-idyll-bedollo
- **sito:** http://www.hotel-tirol.it/
- **Google Maps:** https://maps.google.com/?cid=14128199245002311068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tirol-natural-idyll-bedollo.it.html

### 2. Relais Dolomiti
- **id:** `c455c63e-1416-44f5-8e2c-ce9041a9e796`
- **source:** onboarding
- **slug:** `relais-dolomiti-bedollo`
- **città:** Bedollo
- **indirizzo:** Via Guglielmo Marconi, 95, 38043 Cialini TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-dolomiti-bedollo
- **sito:** https://www.relaisdolomiti.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=5007599334006414397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-dolomiti-bedollo.it.html

### 3. Agriturismo Agricampeggio Società Agricola Cacigolara
- **id:** `0cec6640-1003-4367-88e2-9de2427aa001`
- **source:** onboarding
- **slug:** `agriturismo-agricampeggio-societa-agricola-cacig-bedonia`
- **città:** Bedonia
- **indirizzo:** Località Cacigolara, 8, 500 meters on the right after passing Breia (Compiano), 43043 Borgo Val di Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-agricampeggio-societa-agricola-cacig-bedonia
- **sito:** http://cacigolara.it/
- **Google Maps:** https://maps.google.com/?cid=5505022391824462317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-agricampeggio-societa-agricola-cacig-bedonia.it.html

### 4. Agriturismo La Tempestosa, Agriturismo, Ristorante, Ristorazione Tipica Bedonia (PR)
- **id:** `174a49f1-f2c1-4c20-bcba-b1521a86319b`
- **source:** onboarding
- **slug:** `agriturismo-la-tempestosa-agriturismo-ristorante-bedonia`
- **città:** Bedonia
- **indirizzo:** Località Momarola, 33, 43041 Bedonia PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-tempestosa-agriturismo-ristorante-bedonia
- **sito:** https://agriturismo-la-tempestosa-agriturismo-ristorante.amolitalia.top/
- **Google Maps:** https://maps.google.com/?cid=14172131802960660996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-tempestosa-agriturismo-ristorante-bedonia.it.html

### 5. B&B Celeste
- **id:** `2ca9861c-da2a-4861-8d14-16af0ab02a30`
- **source:** onboarding
- **slug:** `b-b-celeste-bedonia`
- **città:** Bedonia
- **indirizzo:** SP359R, 14, 43041 Bedonia PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-celeste-bedonia
- **sito:** https://g.page/b-b-celeste
- **Google Maps:** https://maps.google.com/?cid=8971269328522328972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-celeste-bedonia.it.html

### 6. Hotel - Albergo - Casa per ferie del Seminario Vescovile di Bedonia
- **id:** `69925c2b-8632-4a55-9edd-1bc2a3b9dfee`
- **source:** onboarding
- **slug:** `hotel-albergo-casa-per-ferie-del-seminario-vesco-bedonia`
- **città:** Bedonia
- **indirizzo:** Via Don S.Raffi, 30, 43041 Bedonia PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-casa-per-ferie-del-seminario-vesco-bedonia
- **sito:** https://www.seminariobedonia.it/accoglienza/
- **Google Maps:** https://maps.google.com/?cid=4396083803034096555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-casa-per-ferie-del-seminario-vesco-bedonia.it.html

### 7. Hotel Residence Sant'Anna
- **id:** `2701e05d-4b2e-47c6-aa28-13615b6e7d86`
- **source:** onboarding
- **slug:** `hotel-residence-sant-anna-bedonia`
- **città:** Bedonia
- **indirizzo:** Via Roma, 3-5, 43041 Bedonia PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-sant-anna-bedonia
- **sito:** https://www.albergosantanna.it/
- **Google Maps:** https://maps.google.com/?cid=7442169971642489521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-sant-anna-bedonia.it.html

### 8. Hotel Ristorante San Marco
- **id:** `da882942-abc2-43cd-9a80-0a574ad920c5`
- **source:** onboarding
- **slug:** `hotel-ristorante-san-marco-bedonia`
- **città:** Bedonia
- **indirizzo:** Via Monsignor Checchi, 2, 43041 Bedonia PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-san-marco-bedonia
- **sito:** http://www.hotelsanmarcobedonia.com/
- **Google Maps:** https://maps.google.com/?cid=1627416763275635671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-san-marco-bedonia.it.html

### 9. Ristorante - Hotel Stella Azzurra
- **id:** `106543be-bf1c-4a88-a707-67e86bc04005`
- **source:** onboarding
- **slug:** `ristorante-hotel-stella-azzurra-bedonia`
- **città:** Bedonia
- **indirizzo:** Località Cavignaga, 100, 43041 Bedonia PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-stella-azzurra-bedonia
- **sito:** https://www.stellaazzurrabedonia.com/
- **Google Maps:** https://maps.google.com/?cid=4519805704432588617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-stella-azzurra-bedonia.it.html

### 10. Villa Tre Angeli
- **id:** `67d3b156-4357-4c39-b6ea-52f3c4332fbd`
- **source:** onboarding
- **slug:** `villa-tre-angeli-bedonia`
- **città:** Bedonia
- **indirizzo:** Via Roma, 37, 43041 Bedonia PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-tre-angeli-bedonia
- **sito:** http://villatreangeli.com/
- **Google Maps:** https://maps.google.com/?cid=8212790470000895282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-tre-angeli-bedonia.it.html

### 11. Il Castello Di Venere - Foresteria Lombarda
- **id:** `b1ea91a6-b79b-47a0-9091-144ee90f7ef0`
- **source:** onboarding
- **slug:** `il-castello-di-venere-foresteria-lombarda-bedulita`
- **città:** Bedulita
- **indirizzo:** Via Giacomo Quarenghi, 50, 24037 Calchera-frontale BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-castello-di-venere-foresteria-lombarda-bedulita
- **sito:** https://ilcastellodivenere.com/il-castello-di-venere/
- **Google Maps:** https://maps.google.com/?cid=13039365485915713734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-castello-di-venere-foresteria-lombarda-bedulita.it.html

### 12. Ristorante Bar Albergo da Elia
- **id:** `be946cf1-3361-4f9d-8d2c-45f8c8c782b4`
- **source:** onboarding
- **slug:** `ristorante-bar-albergo-da-elia-bedulita`
- **città:** Bedulita
- **indirizzo:** Viale V. Veneto, 176, 24038 Selino Basso BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-bar-albergo-da-elia-bedulita
- **sito:** https://www.daelia.it/
- **Google Maps:** https://maps.google.com/?cid=5506904162182844646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-bar-albergo-da-elia-bedulita.it.html

### 13. Albergo Canetta
- **id:** `08f6b3f2-0dd2-4aea-8614-934e5dd581b9`
- **source:** onboarding
- **slug:** `albergo-canetta-bee`
- **città:** Bee
- **indirizzo:** Via Belvedere, 23, 28818 Pollino VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-canetta-bee
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=86015810410177963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-canetta-bee.it.html

### 14. Chi Ghinn
- **id:** `3716cd30-a7d6-4c71-954f-1ff827f2c92e`
- **source:** onboarding
- **slug:** `chi-ghinn-bee`
- **città:** Bee
- **indirizzo:** Via Maggiore, 21, 28813 Bee VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chi-ghinn-bee
- **sito:** http://www.chighinn.com/
- **Google Maps:** https://maps.google.com/?cid=11788937702680419703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chi-ghinn-bee.it.html

### 15. Kimyô Exclusive House, SPA e Wellness
- **id:** `400f2ace-626d-41da-8793-1e29a5008db6`
- **source:** onboarding
- **slug:** `kimyo-exclusive-house-spa-e-wellness-bee`
- **città:** Bee
- **indirizzo:** Via Farinet, 34, 28813 Bee VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kimyo-exclusive-house-spa-e-wellness-bee
- **sito:** https://kimyo.it/
- **Google Maps:** https://maps.google.com/?cid=8205813087777202043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kimyo-exclusive-house-spa-e-wellness-bee.it.html

### 16. La Casa degli Aceri
- **id:** `e34a758e-55dc-43ee-982b-0fddaa5146d5`
- **source:** onboarding
- **slug:** `la-casa-degli-aceri-bee`
- **città:** Bee
- **indirizzo:** Via Riva, 2, 28813 Pian Nava VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-degli-aceri-bee
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15800634221837939831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-degli-aceri-bee.it.html

### 17. la casa nel bosco BeB
- **id:** `2ae2a0c0-6b50-4839-919a-db55727e0ef5`
- **source:** onboarding
- **slug:** `la-casa-nel-bosco-beb-bee`
- **città:** Bee
- **indirizzo:** Via per Esio, 3, 28813 Bee VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-nel-bosco-beb-bee
- **sito:** https://www.lacasanelboscobeb.it/
- **Google Maps:** https://maps.google.com/?cid=7637859658908668047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-nel-bosco-beb-bee.it.html

### 18. Hotel San Luigi
- **id:** `ca858cae-a0ed-4596-b530-cfee4535b08d`
- **source:** onboarding
- **slug:** `hotel-san-luigi-beinasco`
- **città:** Beinasco
- **indirizzo:** Via S. Luigi, 5, 10092 Beinasco TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-luigi-beinasco
- **sito:** http://www.hotelsanluigi.it/ita/home.php
- **Google Maps:** https://maps.google.com/?cid=12158290123168489110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-luigi-beinasco.it.html

### 19. Agriturismo Cascina Veja
- **id:** `12a7a8f5-48a8-484a-bebb-f4e609a46b08`
- **source:** onboarding
- **slug:** `agriturismo-cascina-veja-beinette`
- **città:** Beinette
- **indirizzo:** Fraz, Frazione Vigna, 4, 12013 Chiusa di Pesio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-veja-beinette
- **sito:** http://www.cascinaveja.com/
- **Google Maps:** https://maps.google.com/?cid=591046549399390616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-veja-beinette.it.html

### 20. Agriturismo La Dimora del Contadino
- **id:** `2916c718-8d5f-4008-84ac-52b130edcb58`
- **source:** onboarding
- **slug:** `agriturismo-la-dimora-del-contadino-beinette`
- **città:** Beinette
- **indirizzo:** Strada del Merlo, 121, 12084 Mondovì CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-dimora-del-contadino-beinette
- **sito:** http://www.agriturismoladimoradelcontadino.com/
- **Google Maps:** https://maps.google.com/?cid=10187116067715053912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-dimora-del-contadino-beinette.it.html

### 21. Albergo Ristorante Bacco Beinette
- **id:** `0bcb8a8e-81ef-4442-a02e-18eacab96e78`
- **source:** onboarding
- **slug:** `albergo-ristorante-bacco-beinette-beinette`
- **città:** Beinette
- **indirizzo:** Via XXIV Maggio, 37, 12081 Beinette CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-bacco-beinette-beinette
- **sito:** http://albergo-bacco.com/
- **Google Maps:** https://maps.google.com/?cid=5536982893802257704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-bacco-beinette-beinette.it.html

### 22. B&B antiche radici
- **id:** `0d8596d1-094b-419d-ae04-b299998ed0a4`
- **source:** onboarding
- **slug:** `b-b-antiche-radici-beinette`
- **città:** Beinette
- **indirizzo:** 8M36+V9, 12013 Chiusa di Pesio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antiche-radici-beinette
- **sito:** https://antiche-radici.it/page/2
- **Google Maps:** https://maps.google.com/?cid=12567421838706280927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antiche-radici-beinette.it.html

### 23. B&B L'Abric
- **id:** `3718bca9-5c3c-4ae4-ae22-5cb49d3650ae`
- **source:** onboarding
- **slug:** `b-b-l-abric-beinette`
- **città:** Beinette
- **indirizzo:** Via Maestra, 16, 12015 Limonetto CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-abric-beinette
- **sito:** http://www.bbabric.it/
- **Google Maps:** https://maps.google.com/?cid=13906447011655548967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-abric-beinette.it.html

### 24. B&B La Coccinella
- **id:** `a34f9b71-bef6-41e8-9674-c33180e32331`
- **source:** onboarding
- **slug:** `b-b-la-coccinella-beinette`
- **città:** Beinette
- **indirizzo:** Via Tetti Vittorio, 10, 12012 Rivoira CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-coccinella-beinette
- **sito:** http://lacoccinella-boves.com.es/
- **Google Maps:** https://maps.google.com/?cid=2905797176349173834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-coccinella-beinette.it.html

### 25. Cascina La Commenda
- **id:** `caf2e4f7-c2ef-4dbb-8984-11fd81b78890`
- **source:** onboarding
- **slug:** `cascina-la-commenda-beinette`
- **città:** Beinette
- **indirizzo:** Via Vecchia di Santa Margherita, 5, 12016 Santa Margherita CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-la-commenda-beinette
- **sito:** http://www.cascinalacommenda.it/
- **Google Maps:** https://maps.google.com/?cid=1766382946423173441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-la-commenda-beinette.it.html

### 26. Casa Laino
- **id:** `86075a77-64f8-48ae-99cd-722d3b807e63`
- **source:** onboarding
- **slug:** `casa-laino-belcastro`
- **città:** Belcastro
- **indirizzo:** Andali, Piazza Raffaele, 88070 Belcastro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-laino-belcastro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14119371006587772271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-laino-belcastro.it.html

### 27. Nirvana Club Village
- **id:** `06743c05-8cbc-4fb2-8d7c-ff3776b2ea2b`
- **source:** onboarding
- **slug:** `nirvana-club-village-belcastro`
- **città:** Belcastro
- **indirizzo:** Contrada Magliacane, 40, 88050 Belcastro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nirvana-club-village-belcastro
- **sito:** https://villaggionirvana.it/
- **Google Maps:** https://maps.google.com/?cid=5832255163074604410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nirvana-club-village-belcastro.it.html

### 28. Agriturismo Corte dei Fiori
- **id:** `427eebfe-5c57-42c7-ab38-b0e4aece020c`
- **source:** onboarding
- **slug:** `agriturismo-corte-dei-fiori-belfiore`
- **città:** Belfiore
- **indirizzo:** Str. delle Caselle, 173, 37013 Pesina VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-dei-fiori-belfiore
- **sito:** http://www.agriturismocortedeifiori.com/
- **Google Maps:** https://maps.google.com/?cid=6166059789465574759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-dei-fiori-belfiore.it.html

### 29. Agriturismo Il Melograno
- **id:** `848d83b3-d3a0-4998-b61c-16bc8f5d981b`
- **source:** onboarding
- **slug:** `agriturismo-il-melograno-belfiore`
- **città:** Belfiore
- **indirizzo:** Località Pigno, 8/d, 37069 Villafranca di Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-melograno-belfiore
- **sito:** http://www.aziendailmelograno.it/
- **Google Maps:** https://maps.google.com/?cid=9958380866008137097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-melograno-belfiore.it.html

### 30. Antico Casale Bergamini
- **id:** `a1af2cb2-ef18-45be-88bb-d84ad285e6f8`
- **source:** onboarding
- **slug:** `antico-casale-bergamini-belfiore`
- **città:** Belfiore
- **indirizzo:** Via Stazione Vecchia, 764, 37015 Sant'Ambrogio di Valpolicella VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-casale-bergamini-belfiore
- **sito:** http://www.anticocasalebergamini.com/
- **Google Maps:** https://maps.google.com/?cid=7592872013285934469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-casale-bergamini-belfiore.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

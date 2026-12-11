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

## Batch 488 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Stallaini
- **id:** `d73e15c7-f80e-47d1-b5ab-caf5700cb5ae`
- **source:** onboarding
- **slug:** `agriturismo-stallaini-noto`
- **città:** Noto
- **indirizzo:** Contrada Stallaini, 96017 Noto SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-stallaini-noto
- **sito:** http://www.agriturismostallaini.com/
- **Google Maps:** https://maps.google.com/?cid=15096556112962727856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-stallaini-noto.it.html

### 2. Casa Vendicari Boutique Hotel
- **id:** `fc6891e3-0107-4965-989f-f1cecfee9c6d`
- **source:** onboarding
- **slug:** `casa-vendicari-boutique-hotel-noto`
- **città:** Noto
- **indirizzo:** Contrada Vendicari, 96017 Noto SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vendicari-boutique-hotel-noto
- **sito:** http://www.casavendicari.it/
- **Google Maps:** https://maps.google.com/?cid=13512407448841239810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vendicari-boutique-hotel-noto.it.html

### 3. Dimora delle Balze
- **id:** `ea0f355a-66e3-4b66-94de-e51e8f6990d4`
- **source:** onboarding
- **slug:** `dimora-delle-balze-noto`
- **città:** Noto
- **indirizzo:** SS287, 96017 Noto SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-delle-balze-noto
- **sito:** https://dimoradellebalze.com/
- **Google Maps:** https://maps.google.com/?cid=10374802784298642636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-delle-balze-noto.it.html

### 4. Feudo Bauly - Ristorante, Hotel, Ricevimenti
- **id:** `5b943072-5537-4e89-b5f3-76417ac58562`
- **source:** onboarding
- **slug:** `feudo-bauly-ristorante-hotel-ricevimenti-noto`
- **città:** Noto
- **indirizzo:** C/da Bauly, 96017 Noto SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/feudo-bauly-ristorante-hotel-ricevimenti-noto
- **sito:** http://www.feudobauly.com/
- **Google Maps:** https://maps.google.com/?cid=13522251429774588645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/feudo-bauly-ristorante-hotel-ricevimenti-noto.it.html

### 5. Il Borghetto di Santa Lucia
- **id:** `9f17c7b9-7379-40ea-ab9d-9d345d394f3a`
- **source:** onboarding
- **slug:** `il-borghetto-di-santa-lucia-noto`
- **città:** Noto
- **indirizzo:** Contrada Santa Lucia, 96017, 96017 Noto SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borghetto-di-santa-lucia-noto
- **sito:** http://ilborghettodisantalucia.flazio.com/
- **Google Maps:** https://maps.google.com/?cid=5384872994311740187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borghetto-di-santa-lucia-noto.it.html

### 6. La Dimora del Pensatore
- **id:** `0cac8b23-3f90-4f74-8c5e-bb4a6c765607`
- **source:** onboarding
- **slug:** `la-dimora-del-pensatore-noto`
- **città:** Noto
- **indirizzo:** CONTRADA ALFANO, snc, 96017 Noto SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-del-pensatore-noto
- **sito:** https://ladimoradelpensatore.com/
- **Google Maps:** https://maps.google.com/?cid=7383835332946658839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-del-pensatore-noto.it.html

### 7. Masseria degli Ulivi
- **id:** `3cbc9955-bc76-4f61-b02a-2661946e2928`
- **source:** onboarding
- **slug:** `masseria-degli-ulivi-noto`
- **città:** Noto
- **indirizzo:** Contrada Porcari snc, SS287, 96017 Noto SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-degli-ulivi-noto
- **sito:** https://www.masseriadegliulivi.com/
- **Google Maps:** https://maps.google.com/?cid=14585047239626945912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-degli-ulivi-noto.it.html

### 8. Best Western Hotel Imperiale
- **id:** `a4055a43-7deb-4572-a6ef-44f7396f6afe`
- **source:** onboarding
- **slug:** `best-western-hotel-imperiale-canna`
- **città:** Nova Siri
- **indirizzo:** Via Maiorana, 75020 Nova Siri MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-imperiale-canna
- **sito:** http://www.hotelimperialenovasiri.it/
- **Google Maps:** https://maps.google.com/?cid=18253928787728613676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-imperiale-canna.it.html

### 9. Eco Resort dei Siriti
- **id:** `20ba1852-43d2-4712-9d53-a0bffc615aa2`
- **source:** onboarding
- **slug:** `eco-resort-dei-siriti-canna`
- **città:** Nova Siri
- **indirizzo:** Contrada Piantata, 75020 Nova Siri MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eco-resort-dei-siriti-canna
- **sito:** http://www.ecoresortdeisiriti.it/
- **Google Maps:** https://maps.google.com/?cid=8125663058568732629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eco-resort-dei-siriti-canna.it.html

### 10. Siris Hotel
- **id:** `82e2448f-7550-4cc2-a2e4-f40f0578cc0c`
- **source:** onboarding
- **slug:** `siris-hotel-canna`
- **città:** Nova Siri
- **indirizzo:** Via Magna Grecia, 2, 75020 Nova Siri MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/siris-hotel-canna
- **sito:** http://www.sirishotel.it/
- **Google Maps:** https://maps.google.com/?cid=668084318246447489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/siris-hotel-canna.it.html

### 11. Toccacielo
- **id:** `12726573-b993-45ce-8e1d-fe490b35c88f`
- **source:** onboarding
- **slug:** `toccacielo-canna`
- **città:** Nova Siri
- **indirizzo:** Contrada Laccata, 75020 Nova Siri MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/toccacielo-canna
- **sito:** http://www.toccacielo.it/
- **Google Maps:** https://maps.google.com/?cid=15394340551536146800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/toccacielo-canna.it.html

### 12. Hotel Magda
- **id:** `5f025247-e472-42bf-b50f-d59042c1dcb5`
- **source:** onboarding
- **slug:** `hotel-magda-carpegna`
- **città:** Novafeltria
- **indirizzo:** Via Aurelio Saffi, 55, 47863 Novafeltria RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-magda-carpegna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16203646755189691084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-magda-carpegna.it.html

### 13. Affitta Camere Novara
- **id:** `0f60a9ee-a207-485e-85f0-6ae4920c5cc2`
- **source:** onboarding
- **slug:** `affitta-camere-novara-novara`
- **città:** Novara
- **indirizzo:** Viale Dante Alighieri, 26/28, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affitta-camere-novara-novara
- **sito:** https://www.affittacamerenovara.it/
- **Google Maps:** https://maps.google.com/?cid=9200975784922079260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affitta-camere-novara-novara.it.html

### 14. Albergo Italia
- **id:** `456a9611-88b5-4be5-8a5a-0ccef1466a57`
- **source:** onboarding
- **slug:** `albergo-italia-albano-vercellese`
- **città:** Novara
- **indirizzo:** Via Paolo Solaroli, 8, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-italia-albano-vercellese
- **sito:** http://www.albergoitalia.novara.it/
- **Google Maps:** https://maps.google.com/?cid=3277138876116234135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-italia-albano-vercellese.it.html

### 15. B&B Affittacamere Lively
- **id:** `06a91ff6-6843-4c68-bceb-667894025a83`
- **source:** onboarding
- **slug:** `b-b-affittacamere-lively-novara`
- **città:** Novara
- **indirizzo:** Corso Risorgimento, 147/a, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-affittacamere-lively-novara
- **sito:** https://www.booking.com/Share-IgCJAUY
- **Google Maps:** https://maps.google.com/?cid=885055974126266625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-affittacamere-lively-novara.it.html

### 16. B&B Il Broletto
- **id:** `ac969c92-1b32-45b0-94ae-f4d66fb76864`
- **source:** onboarding
- **slug:** `b-b-il-broletto-novara`
- **città:** Novara
- **indirizzo:** Via Nicolao Sottile, 6, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-broletto-novara
- **sito:** http://ilbroletto-bnb.com.es/
- **Google Maps:** https://maps.google.com/?cid=15886601210111188696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-broletto-novara.it.html

### 17. B&B Mazzini15
- **id:** `745e6bee-f1e1-4735-ab7c-a9e9bba3565f`
- **source:** onboarding
- **slug:** `b-b-mazzini15-novara`
- **città:** Novara
- **indirizzo:** Corso Giuseppe Mazzini, 15, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mazzini15-novara
- **sito:** http://www.mazzini15.com/
- **Google Maps:** https://maps.google.com/?cid=3389510142265477168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mazzini15-novara.it.html

### 18. B&BMagicHouse Cin IT003106C1TA3BSIY9
- **id:** `b44fa00d-9607-4bae-bbae-a1cae70fb44d`
- **source:** onboarding
- **slug:** `b-bmagichouse-cin-it003106c1ta3bsiy9-novara`
- **città:** Novara
- **indirizzo:** Corso Risorgimento, 45, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-bmagichouse-cin-it003106c1ta3bsiy9-novara
- **sito:** http://www.bbmagichouse.it/
- **Google Maps:** https://maps.google.com/?cid=1753054969383228257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-bmagichouse-cin-it003106c1ta3bsiy9-novara.it.html

### 19. Bella Italia Palace Hotel
- **id:** `d29d4501-70a1-4b75-b4fa-85c48f81b446`
- **source:** onboarding
- **slug:** `bella-italia-palace-hotel-novara`
- **città:** Novara
- **indirizzo:** LARGO GUIDO DONEGANI 6, Corso Trieste, 54, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bella-italia-palace-hotel-novara
- **sito:** https://www.bellaitaliahotel.com/
- **Google Maps:** https://maps.google.com/?cid=6848385940451260860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bella-italia-palace-hotel-novara.it.html

### 20. Croce di Malta
- **id:** `ffea4326-4514-49e1-b168-ae30566949d2`
- **source:** onboarding
- **slug:** `croce-di-malta-albonese`
- **città:** Novara
- **indirizzo:** Via Giulio Biglieri, 2a, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/croce-di-malta-albonese
- **sito:** http://www.crocedimaltanovara.it/
- **Google Maps:** https://maps.google.com/?cid=1171708501411883805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/croce-di-malta-albonese.it.html

### 21. Hotel Cristallo
- **id:** `426e9856-ae4d-43a0-a6a0-df8d49603b7e`
- **source:** onboarding
- **slug:** `hotel-cristallo-albonese`
- **città:** Novara
- **indirizzo:** Corso Milano, 60D, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristallo-albonese
- **sito:** https://hotelcristallonovara.it/it/
- **Google Maps:** https://maps.google.com/?cid=13196081933752823153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristallo-albonese.it.html

### 22. Hotel Residence Sogno
- **id:** `5199cfb4-84fa-4258-a366-e114eb9cdabf`
- **source:** onboarding
- **slug:** `hotel-residence-sogno-novara`
- **città:** Novara
- **indirizzo:** Via Enrico Tazzoli, 5, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-sogno-novara
- **sito:** https://www.hotelresidencesognonovara.it/
- **Google Maps:** https://maps.google.com/?cid=17341020068205363953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-sogno-novara.it.html

### 23. Hotel Ristorante Pizzeria Cavallo Bianco
- **id:** `fb76e4f1-a25e-47fe-ac8d-00ab5f4ff6bb`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-cavallo-bianco-albonese`
- **città:** Novara
- **indirizzo:** Corso della Vittoria, 6/B, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-cavallo-bianco-albonese
- **sito:** https://www.hotelcavallobianco.com/
- **Google Maps:** https://maps.google.com/?cid=6516298958958302697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-cavallo-bianco-albonese.it.html

### 24. Hotel Stazione
- **id:** `0466dedc-bc2e-4dde-bf77-4aecc2791a4a`
- **source:** onboarding
- **slug:** `hotel-stazione-albonese`
- **città:** Novara
- **indirizzo:** Viale Alessandro Manzoni, 4C, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stazione-albonese
- **sito:** http://www.hotelstazionenovara.it/
- **Google Maps:** https://maps.google.com/?cid=9960217247591279369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stazione-albonese.it.html

### 25. La Cupola
- **id:** `2a105e9b-2ddc-49af-b8af-bea81402a9d3`
- **source:** onboarding
- **slug:** `la-cupola-novara`
- **città:** Novara
- **indirizzo:** Corso Milano, 43, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cupola-novara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11671660806867276759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cupola-novara.it.html

### 26. LVG Hotel Collection - Cavour
- **id:** `fbd5eb9d-f26d-48ac-b50d-68253da4794d`
- **source:** onboarding
- **slug:** `lvg-hotel-collection-cavour-novara`
- **città:** Novara
- **indirizzo:** Via S. Francesco D'Assisi, 6, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lvg-hotel-collection-cavour-novara
- **sito:** https://www.lvghotelcollection.com/portfolio/hotel-cavour-novara/
- **Google Maps:** https://maps.google.com/?cid=6026993710818377786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lvg-hotel-collection-cavour-novara.it.html

### 27. LVG Hotel Collection - Tornielli 9
- **id:** `1f32a3fc-7e70-4c77-93bd-110f64585395`
- **source:** onboarding
- **slug:** `lvg-hotel-collection-tornielli-9-novara`
- **città:** Novara
- **indirizzo:** Via dei Tornielli, 9, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lvg-hotel-collection-tornielli-9-novara
- **sito:** https://www.lvghotelcollection.com/portfolio/hotel-tornielli-9-novara/
- **Google Maps:** https://maps.google.com/?cid=922732357751868892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lvg-hotel-collection-tornielli-9-novara.it.html

### 28. Residence Matteotti
- **id:** `8db3e958-7b45-4366-989c-87c9f3cd7358`
- **source:** onboarding
- **slug:** `residence-matteotti-albonese`
- **città:** Novara
- **indirizzo:** Largo Buscaglia Carlo, 11A, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-matteotti-albonese
- **sito:** http://www.residencematteotti.it/
- **Google Maps:** https://maps.google.com/?cid=5473370156813324329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-matteotti-albonese.it.html

### 29. Ventitrémarzo
- **id:** `3bfdb985-be74-46af-bf2c-b972baaf97ed`
- **source:** onboarding
- **slug:** `ventitremarzo-albonese`
- **città:** Novara
- **indirizzo:** Corso XXIII Marzo, 118, 28100 Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ventitremarzo-albonese
- **sito:** http://www.ventitremarzo.com/
- **Google Maps:** https://maps.google.com/?cid=4435553141619697312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ventitremarzo-albonese.it.html

### 30. Appartamenti Antica Corte Milanese
- **id:** `d1f58c60-7b35-4d44-b2e4-1c804104786a`
- **source:** onboarding
- **slug:** `appartamenti-antica-corte-milanese-novate-milanese`
- **città:** Novate Milanese
- **indirizzo:** Via Repubblica, 86, 20026 Novate Milanese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-antica-corte-milanese-novate-milanese
- **sito:** https://www.anticacortemilanese.it/
- **Google Maps:** https://maps.google.com/?cid=17633136812281877638&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-antica-corte-milanese-novate-milanese.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

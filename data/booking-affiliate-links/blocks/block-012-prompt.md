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

## Batch 012 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Maison
- **id:** `378693bf-429e-4a5d-bd70-dd97a9397585`
- **source:** onboarding
- **slug:** `la-maison-casamassima`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Antonio De Marinis, 2, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-maison-casamassima
- **sito:** https://www.lamaison-acquaviva.it/
- **Google Maps:** https://maps.google.com/?cid=5325980548325721741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-maison-casamassima.it.html

### 2. Mirò B&B
- **id:** `19d2e176-c2ae-423b-b53c-efe1aa4157e4`
- **source:** onboarding
- **slug:** `miro-b-b-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Martiri delle Foibe, 1, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/miro-b-b-acquaviva-delle-fonti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8097624039140580217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/miro-b-b-acquaviva-delle-fonti.it.html

### 3. Palace B&B
- **id:** `3c6d6655-8101-4d9b-b8c4-6258da6daf29`
- **source:** onboarding
- **slug:** `palace-b-b-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Roma, 7, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palace-b-b-acquaviva-delle-fonti
- **sito:** https://palace-bb.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=15961739855330092035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palace-b-b-acquaviva-delle-fonti.it.html

### 4. Pumo Home - Apulian Luxury Rooms
- **id:** `5d309400-f9e0-48e3-a104-c24738ec2d69`
- **source:** onboarding
- **slug:** `pumo-home-apulian-luxury-rooms-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Francesco Cirillo, 20, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pumo-home-apulian-luxury-rooms-acquaviva-delle-fonti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17014775524090230253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pumo-home-apulian-luxury-rooms-acquaviva-delle-fonti.it.html

### 5. Supriani Luxury Bed & Breakfast
- **id:** `e5116a06-c3b5-4956-b85b-5f23d1c5e22f`
- **source:** onboarding
- **slug:** `supriani-luxury-bed-breakfast-acquaviva-delle-fonti`
- **città:** Acquaviva delle Fonti
- **indirizzo:** Via Francesco, Via Supriani, 42, 70021 Acquaviva delle Fonti BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/supriani-luxury-bed-breakfast-acquaviva-delle-fonti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3863438077832385456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/supriani-luxury-bed-breakfast-acquaviva-delle-fonti.it.html

### 6. Agriturismo Aqua Viva
- **id:** `0f8a513a-9cc7-4aa9-a864-cc1dd8445d16`
- **source:** onboarding
- **slug:** `agriturismo-aqua-viva-acquaviva-picena`
- **città:** Acquaviva Picena
- **indirizzo:** Via Santa Caterina, 8, 63075 Acquaviva Picena AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-aqua-viva-acquaviva-picena
- **sito:** http://www.agriturismoaquaviva.net/
- **Google Maps:** https://maps.google.com/?cid=14853865676932209810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-aqua-viva-acquaviva-picena.it.html

### 7. B&B Il Giardino Mediterraneo
- **id:** `b439235e-cb11-4b82-985c-a075fb4aef3c`
- **source:** onboarding
- **slug:** `b-b-il-giardino-mediterraneo-acquaviva-picena`
- **città:** Acquaviva Picena
- **indirizzo:** Via Carlo Alberto Dalla Chiesa, 58, 63075 Acquaviva Picena AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-mediterraneo-acquaviva-picena
- **sito:** https://www.bbilgiardinomediterraneo.com/
- **Google Maps:** https://maps.google.com/?cid=9687526639118051036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-mediterraneo-acquaviva-picena.it.html

### 8. B&B Verdemare
- **id:** `8b852e53-d9fa-4626-8a80-7e2f28739c27`
- **source:** onboarding
- **slug:** `b-b-verdemare-acquaviva-picena`
- **città:** Acquaviva Picena
- **indirizzo:** Contrada Casarica, 29, 63075 Acquaviva Picena AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-verdemare-acquaviva-picena
- **sito:** https://www.bb-verdemare.com/
- **Google Maps:** https://maps.google.com/?cid=1953280161068018250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-verdemare-acquaviva-picena.it.html

### 9. Hotel Oviv • La dimora del Borgo
- **id:** `f924bcbe-ed1b-4041-bc18-d2a6b6509421`
- **source:** onboarding
- **slug:** `hotel-oviv-la-dimora-del-borgo-acquaviva-picena`
- **città:** Acquaviva Picena
- **indirizzo:** Via Marziale, 43, 63075 Acquaviva Picena AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-oviv-la-dimora-del-borgo-acquaviva-picena
- **sito:** https://www.hoteloviv.it/
- **Google Maps:** https://maps.google.com/?cid=11743746399848971491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-oviv-la-dimora-del-borgo-acquaviva-picena.it.html

### 10. B&B Acquaviva
- **id:** `c2c5ebe4-6d80-4688-979c-358531cc8a18`
- **source:** onboarding
- **slug:** `b-b-acquaviva-acquaviva-platani`
- **città:** Acquaviva Platani
- **indirizzo:** Via Umberto I, n137, 93010 Acquaviva Platani CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-acquaviva-acquaviva-platani
- **sito:** https://timothylovestotravel.com/room-amp-breakfast-acquaviva-italy
- **Google Maps:** https://maps.google.com/?cid=2180782209039207625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-acquaviva-acquaviva-platani.it.html

### 11. Casa Paradiso - Ospitalità Diffusa
- **id:** `19e00bcd-2b3f-4f4f-8c05-17963917c481`
- **source:** onboarding
- **slug:** `casa-paradiso-ospitalita-diffusa-acquaviva-platani`
- **città:** Acquaviva Platani
- **indirizzo:** Via Carracchia di Sopra, 24, 90030 Castronovo di Sicilia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-paradiso-ospitalita-diffusa-acquaviva-platani
- **sito:** http://casaparadiso.cloud/
- **Google Maps:** https://maps.google.com/?cid=12294440548749849766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-paradiso-ospitalita-diffusa-acquaviva-platani.it.html

### 12. Tenuta Lanza Il Mulino
- **id:** `9ae93fd6-beef-4fcc-b776-4c88942dea54`
- **source:** onboarding
- **slug:** `tenuta-lanza-il-mulino-acquaviva-platani`
- **città:** Acquaviva Platani
- **indirizzo:** Contrada Mulino, 93010 Acquaviva Platani CL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-lanza-il-mulino-acquaviva-platani
- **sito:** http://agriturismosicilianoilmulino.it/
- **Google Maps:** https://maps.google.com/?cid=10046402889983626379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-lanza-il-mulino-acquaviva-platani.it.html

### 13. Agriturismo Antico Frantoio Salmeri
- **id:** `c1f5a28d-3704-43ec-87df-b884b75c9f4e`
- **source:** onboarding
- **slug:** `agriturismo-antico-frantoio-salmeri-acquedolci`
- **città:** Acquedolci
- **indirizzo:** Contrada Nicetta, Snc, 98070 Acquedolci ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-antico-frantoio-salmeri-acquedolci
- **sito:** https://agriturismo-villa-nicetta-di-salmeri-salvatore.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=3165056145251066616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-antico-frantoio-salmeri-acquedolci.it.html

### 14. Agriturismo La Valle degli Ulivi | Nebrodi
- **id:** `86f75fb4-bf78-4d25-949d-42e76abdd9c8`
- **source:** onboarding
- **slug:** `agriturismo-la-valle-degli-ulivi-nebrodi-acquedolci`
- **città:** Acquedolci
- **indirizzo:** SS 113 Settentrionale Sicula, 98070 Acquedolci ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-valle-degli-ulivi-nebrodi-acquedolci
- **sito:** https://lavalledegliuliviagriturismo.com/
- **Google Maps:** https://maps.google.com/?cid=1967170618616969773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-valle-degli-ulivi-nebrodi-acquedolci.it.html

### 15. Agriturismo Villa Ortoleva
- **id:** `edef9ec9-8827-4168-b2a2-b6c5c8519e78`
- **source:** onboarding
- **slug:** `agriturismo-villa-ortoleva-acquedolci`
- **città:** Acquedolci
- **indirizzo:** Contrada oliveto, 98070 Acquedolci ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-ortoleva-acquedolci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18070188425463460963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-ortoleva-acquedolci.it.html

### 16. Assabinirica
- **id:** `5b79b297-d6cc-47a8-99d4-30b51c14f2c6`
- **source:** onboarding
- **slug:** `assabinirica-acquedolci`
- **città:** Acquedolci
- **indirizzo:** Contrada oliveto, 98070 Acquedolci ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/assabinirica-acquedolci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8827299002606850453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/assabinirica-acquedolci.it.html

### 17. BeB Nonna Sicilia
- **id:** `f7716862-005c-432f-a3c7-562ce9b28ac5`
- **source:** onboarding
- **slug:** `beb-nonna-sicilia-acquedolci`
- **città:** Acquedolci
- **indirizzo:** Via Beato Felice, 98070 Rocca di Capri Leone ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-nonna-sicilia-acquedolci
- **sito:** https://beb-nonna-sicilia.vederelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=13214527790362340682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-nonna-sicilia-acquedolci.it.html

### 18. Hotel Bed and Breakfast "Il Geranio"
- **id:** `3bddeeb4-3413-4654-9c02-d81959621531`
- **source:** onboarding
- **slug:** `hotel-bed-and-breakfast-il-geranio-acquedolci`
- **città:** Acquedolci
- **indirizzo:** Contrada S. Marina, 98070 Acquedolci ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bed-and-breakfast-il-geranio-acquedolci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=524723963761657273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bed-and-breakfast-il-geranio-acquedolci.it.html

### 19. Le Tre Stelle Marine
- **id:** `42417ae3-5a6f-49e2-a09a-2ff8e993a3cc`
- **source:** onboarding
- **slug:** `le-tre-stelle-marine-acquedolci`
- **città:** Acquedolci
- **indirizzo:** Via Ricca Salerno, 57, 98070 Acquedolci ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-tre-stelle-marine-acquedolci
- **sito:** https://www.hotelscheck-in.com/letrestellemarinemessina/it/
- **Google Maps:** https://maps.google.com/?cid=14253171666959729177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-tre-stelle-marine-acquedolci.it.html

### 20. Palazzo Fortunato S.R.L.
- **id:** `2f124001-530c-42bf-b5e0-7f5484ce53a8`
- **source:** onboarding
- **slug:** `palazzo-fortunato-s-r-l-acquedolci`
- **città:** Acquedolci
- **indirizzo:** Via Peschiera, 16, 98076 Sant'Agata di Militello ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-fortunato-s-r-l-acquedolci
- **sito:** http://www.hotelpalazzofortunato.com/
- **Google Maps:** https://maps.google.com/?cid=11845593009793695360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-fortunato-s-r-l-acquedolci.it.html

### 21. Syfar Palace Hotel
- **id:** `d415a429-a5fb-4423-b7a0-f0b729308ffa`
- **source:** onboarding
- **slug:** `syfar-palace-hotel-acquedolci`
- **città:** Acquedolci
- **indirizzo:** Contrada Buffone, 98070 Acquedolci ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/syfar-palace-hotel-acquedolci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=527507005414664522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/syfar-palace-hotel-acquedolci.it.html

### 22. Thea B&B
- **id:** `58e924ac-2c3c-487d-b9fa-9155e99265e7`
- **source:** onboarding
- **slug:** `thea-b-b-acquedolci`
- **città:** Acquedolci
- **indirizzo:** Via Cirino Scaglione, 7, 98070 Acquedolci ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/thea-b-b-acquedolci
- **sito:** http://www.bbthea.it/
- **Google Maps:** https://maps.google.com/?cid=4993145629264873660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/thea-b-b-acquedolci.it.html

### 23. Agriturismo - Costa dei Platani
- **id:** `566fc2f1-e138-42f5-aa90-f3edfdd81dd3`
- **source:** onboarding
- **slug:** `agriturismo-costa-dei-platani-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Strada Comunale della Maggiora, 89, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-costa-dei-platani-acqui-terme
- **sito:** http://www.costadeiplatani.com/
- **Google Maps:** https://maps.google.com/?cid=15723249603454998632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-costa-dei-platani-acqui-terme.it.html

### 24. Albergo Nuovo Gianduja
- **id:** `313364d8-f7bc-44c5-953f-45c2057da1e2`
- **source:** onboarding
- **slug:** `albergo-nuovo-gianduja-cassine`
- **città:** Acqui Terme
- **indirizzo:** Viale Einaudi, 24, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-nuovo-gianduja-cassine
- **sito:** http://www.albergonuovogianduja.it/
- **Google Maps:** https://maps.google.com/?cid=12978263670474199726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-nuovo-gianduja-cassine.it.html

### 25. B&B Borgo Inferiore 24
- **id:** `9d4ff7eb-2f3c-4c09-984a-9acfe0db0037`
- **source:** onboarding
- **slug:** `b-b-borgo-inferiore-24-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Borgo Inferiore Lussito, 24, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-inferiore-24-acqui-terme
- **sito:** http://www.borgoinferiore24.it/
- **Google Maps:** https://maps.google.com/?cid=6252352065609159150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-inferiore-24-acqui-terme.it.html

### 26. B&B Dei Cappuccini
- **id:** `77f2a7c1-d53c-4ca5-b07b-0abb4fdcd25c`
- **source:** onboarding
- **slug:** `b-b-dei-cappuccini-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Via Ferdinando Magellano, 10, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dei-cappuccini-acqui-terme
- **sito:** http://www.deicappuccini.it/
- **Google Maps:** https://maps.google.com/?cid=3428731169884513056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dei-cappuccini-acqui-terme.it.html

### 27. B&B La Lacia
- **id:** `4d4206bb-6510-465e-8425-44885b4ef380`
- **source:** onboarding
- **slug:** `b-b-la-lacia-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Regione Lacia, 7, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-lacia-acqui-terme
- **sito:** http://www.lalacia.it/?lang=en
- **Google Maps:** https://maps.google.com/?cid=17852165196027667219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-lacia-acqui-terme.it.html

### 28. B&B Maggiora 131
- **id:** `bacf1931-7612-49ed-8ab6-21b29791fbd7`
- **source:** onboarding
- **slug:** `b-b-maggiora-131-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Strada della Maggiora, 131, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-maggiora-131-acqui-terme
- **sito:** https://www.bbmaggiora131.it/
- **Google Maps:** https://maps.google.com/?cid=1818860648773078232&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-maggiora-131-acqui-terme.it.html

### 29. Bed & Breakfast Casa Bolla
- **id:** `10333279-9b8c-4a14-b723-81e7b4424375`
- **source:** onboarding
- **slug:** `bed-breakfast-casa-bolla-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Str. Moirano, 11, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-casa-bolla-acqui-terme
- **sito:** http://www.casabolla.it/
- **Google Maps:** https://maps.google.com/?cid=14154531724983387461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-casa-bolla-acqui-terme.it.html

### 30. Cascina Marcantonio
- **id:** `6128cad1-3859-486d-b8d9-4b60f27da4ef`
- **source:** onboarding
- **slug:** `cascina-marcantonio-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Strada Comunale della Maggiora, 140, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-marcantonio-acqui-terme
- **sito:** https://www.cascinamarcantonio.it/
- **Google Maps:** https://maps.google.com/?cid=7166766633037828909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-marcantonio-acqui-terme.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

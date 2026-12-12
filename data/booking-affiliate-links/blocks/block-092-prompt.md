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

## Batch 092 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Locanda Viridarium
- **id:** `cc6f43cd-f571-4418-8973-e4e1da326994`
- **source:** onboarding
- **slug:** `locanda-viridarium-arqu-petrarca`
- **città:** Arquà Petrarca
- **indirizzo:** Via Fontanelle, 5, 35032 Arquà Petrarca PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-viridarium-arqu-petrarca
- **sito:** https://locandaviridarium.top/
- **Google Maps:** https://maps.google.com/?cid=12317612030838791840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-viridarium-arqu-petrarca.it.html

### 2. Locazione Turistica Borgo Petrarca
- **id:** `477e2a4f-14b1-458d-83eb-2efb2e1108a7`
- **source:** onboarding
- **slug:** `locazione-turistica-borgo-petrarca-arqu-petrarca`
- **città:** Arquà Petrarca
- **indirizzo:** Via Roma, 2, 35032 Arquà Petrarca PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locazione-turistica-borgo-petrarca-arqu-petrarca
- **sito:** https://www.borgopetrarca.it/
- **Google Maps:** https://maps.google.com/?cid=11527319818053581010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locazione-turistica-borgo-petrarca-arqu-petrarca.it.html

### 3. Locazione Turistica La Giuggiola
- **id:** `436bfca4-6bbe-4278-a278-d4c513efd3f3`
- **source:** onboarding
- **slug:** `locazione-turistica-la-giuggiola-arqu-petrarca`
- **città:** Arquà Petrarca
- **indirizzo:** Via Jacopo da Arquà, 28, 35032 Arquà Petrarca PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locazione-turistica-la-giuggiola-arqu-petrarca
- **sito:** http://www.locazioneturisticalagiuggiola.it/
- **Google Maps:** https://maps.google.com/?cid=14262814934927575837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locazione-turistica-la-giuggiola-arqu-petrarca.it.html

### 4. B&B Il giardino segreto
- **id:** `af4f892b-4a6f-4a9a-b9c4-1c0357cfe229`
- **source:** onboarding
- **slug:** `b-b-il-giardino-segreto-arqu-polesine`
- **città:** Arquà Polesine
- **indirizzo:** Via I Maggio, 18, 44033 Riva del Po FE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-segreto-arqu-polesine
- **sito:** http://www.ilgiardinosegreto.net/
- **Google Maps:** https://maps.google.com/?cid=5917954201130582406&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-segreto-arqu-polesine.it.html

### 5. Corte Bussari
- **id:** `93329a9c-1eae-444c-ad5a-2b054477721e`
- **source:** onboarding
- **slug:** `corte-bussari-arqu-polesine`
- **città:** Arquà Polesine
- **indirizzo:** Via Valmolin Superiore, 1432, 45031 Arqua' Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-bussari-arqu-polesine
- **sito:** http://www.cortebussari.it/
- **Google Maps:** https://maps.google.com/?cid=8503141011863139381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-bussari-arqu-polesine.it.html

### 6. UNA Hotels Occhiobello
- **id:** `57fd15af-3aec-4360-a062-01a430e9bf78`
- **source:** onboarding
- **slug:** `una-hotels-occhiobello-arqu-polesine`
- **città:** Arquà Polesine
- **indirizzo:** Via Eridania, 36, 45030 Santa Maria Maddalena RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/una-hotels-occhiobello-arqu-polesine
- **sito:** https://www.unaitalianhospitality.com/it/soggiorni/una-hotels-occhiobello
- **Google Maps:** https://maps.google.com/?cid=18414269395787715733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/una-hotels-occhiobello-arqu-polesine.it.html

### 7. Villa Saraceni
- **id:** `22cf48a0-6cfb-4e53-ad89-355b0c78856f`
- **source:** onboarding
- **slug:** `villa-saraceni-arqu-polesine`
- **città:** Arquà Polesine
- **indirizzo:** Via Giuseppe Mazzini, 78, 45030 Chiesa RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-saraceni-arqu-polesine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8948028469829532188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-saraceni-arqu-polesine.it.html

### 8. agriturismo ristorante guerrin meschino
- **id:** `f88a3151-64d2-400a-aaf1-aea58e04ed30`
- **source:** onboarding
- **slug:** `agriturismo-ristorante-guerrin-meschino-arquata-del-tronto`
- **città:** Arquata del Tronto
- **indirizzo:** Via Del Pian Grande, 1, 06046 Castelluccio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ristorante-guerrin-meschino-arquata-del-tronto
- **sito:** http://www.guerrinmeschino.it/
- **Google Maps:** https://maps.google.com/?cid=8595242906198732586&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ristorante-guerrin-meschino-arquata-del-tronto.it.html

### 9. B&B Il Castagneto Dei Sibillini
- **id:** `42a03de6-24b5-4201-84aa-6fb9641d4317`
- **source:** onboarding
- **slug:** `b-b-il-castagneto-dei-sibillini-arquata-del-tronto`
- **città:** Arquata del Tronto
- **indirizzo:** Frazione Abetito Colle, 111, 63094 Abetito AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-castagneto-dei-sibillini-arquata-del-tronto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3487968803222042514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-castagneto-dei-sibillini-arquata-del-tronto.it.html

### 10. B&B Nonna Pia
- **id:** `a43277d2-198c-469b-b5e4-9567105ade0b`
- **source:** onboarding
- **slug:** `b-b-nonna-pia-arquata-del-tronto`
- **città:** Arquata del Tronto
- **indirizzo:** Frazione Favalanciata, 5, 63095 Favalanciata AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nonna-pia-arquata-del-tronto
- **sito:** http://www.nonnapia.it/
- **Google Maps:** https://maps.google.com/?cid=10232507081707301663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nonna-pia-arquata-del-tronto.it.html

### 11. Locanda De' Senari
- **id:** `55fee46a-1ed1-48af-9449-4a647887cf40`
- **source:** onboarding
- **slug:** `locanda-de-senari-arquata-del-tronto`
- **città:** Arquata del Tronto
- **indirizzo:** 06046 Castelluccio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-de-senari-arquata-del-tronto
- **sito:** https://www.agriturismosenari.it/
- **Google Maps:** https://maps.google.com/?cid=16172412775894091722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-de-senari-arquata-del-tronto.it.html

### 12. B&B DELY
- **id:** `232a153d-031c-464e-b30f-e3eed01526e1`
- **source:** onboarding
- **slug:** `b-b-dely-arquata-scrivia`
- **città:** Arquata Scrivia
- **indirizzo:** Via Roma, 89, 15061 Arquata Scrivia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dely-arquata-scrivia
- **sito:** http://www.delybnb.com/
- **Google Maps:** https://maps.google.com/?cid=8556496212666730352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dely-arquata-scrivia.it.html

### 13. B&B Forest View
- **id:** `eb572cbb-0735-4d15-ab6d-dfd4fab7ad3a`
- **source:** onboarding
- **slug:** `b-b-forest-view-arquata-scrivia`
- **città:** Arquata Scrivia
- **indirizzo:** Frazione Sottovalle, 59, 15061 Arquata Scrivia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-forest-view-arquata-scrivia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15856450215692522653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-forest-view-arquata-scrivia.it.html

### 14. B&B Villa S. Anna
- **id:** `a29c79ba-d93a-4fbc-8549-ca2b76afad30`
- **source:** onboarding
- **slug:** `b-b-villa-s-anna-arquata-scrivia`
- **città:** Arquata Scrivia
- **indirizzo:** SP144, 23, 15061 Arquata Scrivia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-s-anna-arquata-scrivia
- **sito:** https://bb-villa-anna.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=18348608502457061023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-s-anna-arquata-scrivia.it.html

### 15. Dory's apartment
- **id:** `6fa6dd0b-2698-42bc-87f3-696e8cb378ad`
- **source:** onboarding
- **slug:** `dory-s-apartment-arquata-scrivia`
- **città:** Arquata Scrivia
- **indirizzo:** S.da Per Rigoroso, 4, 15061 Arquata Scrivia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dory-s-apartment-arquata-scrivia
- **sito:** https://my-stay-experience.eu/dory-39-s-apartment-italy
- **Google Maps:** https://maps.google.com/?cid=14513244435439171065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dory-s-apartment-arquata-scrivia.it.html

### 16. La Pradellina B&B Arquata Scrivia Allevamento Jack Russell Terrier e Australian Cattle Dog
- **id:** `df4634c2-a190-47ab-b092-e8e998c24a6b`
- **source:** onboarding
- **slug:** `la-pradellina-b-b-arquata-scrivia-allevamento-ja-arquata-scrivia`
- **città:** Arquata Scrivia
- **indirizzo:** Località Pradella, 67, 15061 Arquata Scrivia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pradellina-b-b-arquata-scrivia-allevamento-ja-arquata-scrivia
- **sito:** http://www.lapradellina.it/
- **Google Maps:** https://maps.google.com/?cid=1920407909837392362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pradellina-b-b-arquata-scrivia-allevamento-ja-arquata-scrivia.it.html

### 17. Villa Paradiso Charme&Design
- **id:** `ef59a8dd-2326-4b9b-975a-7dc1da8b1e95`
- **source:** onboarding
- **slug:** `villa-paradiso-charme-design-arquata-scrivia`
- **città:** Arquata Scrivia
- **indirizzo:** Via Moriassi, 75, 15061 Arquata Scrivia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-paradiso-charme-design-arquata-scrivia
- **sito:** http://www.villaparadiso75.com/it/villa-paradiso/
- **Google Maps:** https://maps.google.com/?cid=13853535897963111233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-paradiso-charme-design-arquata-scrivia.it.html

### 18. agriturismo Corte Zecchina
- **id:** `5a246d9e-0488-4c3b-9abd-eadd161f3302`
- **source:** onboarding
- **slug:** `agriturismo-corte-zecchina-arre`
- **città:** Arre
- **indirizzo:** Via Beverare, 59, 35028 Piove di Sacco PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-zecchina-arre
- **sito:** https://cortezecchina.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=10819839945863698767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-zecchina-arre.it.html

### 19. Ca' Brazzo Bed Relais
- **id:** `826ca51f-a1b3-4afa-9ab9-b21c9e270a80`
- **source:** onboarding
- **slug:** `ca-brazzo-bed-relais-arre`
- **città:** Arre
- **indirizzo:** Via Cà Brazzo, 33/A, 35020 Arre PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-brazzo-bed-relais-arre
- **sito:** http://www.cabrazzobedrelais.it/
- **Google Maps:** https://maps.google.com/?cid=13253787539323239236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-brazzo-bed-relais-arre.it.html

### 20. Borgo San Valentino
- **id:** `20f7f130-a3aa-4f82-a685-99ac8e56f93e`
- **source:** onboarding
- **slug:** `borgo-san-valentino-arrone`
- **città:** Arrone
- **indirizzo:** Via dello Sportello, 2, 05031 Casteldilago TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-san-valentino-arrone
- **sito:** http://www.borgosanvalentino.it/
- **Google Maps:** https://maps.google.com/?cid=11883903126723155157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-san-valentino-arrone.it.html

### 21. Casa Argenti
- **id:** `88031fb9-a467-40c8-af9a-14b34979c7c1`
- **source:** onboarding
- **slug:** `casa-argenti-arrone`
- **città:** Arrone
- **indirizzo:** Via degli Olivi, n° 1, 05031 Arrone TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-argenti-arrone
- **sito:** https://www.casaargenti.it/
- **Google Maps:** https://maps.google.com/?cid=11338639593314361895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-argenti-arrone.it.html

### 22. Case Vacanza Fiocchi
- **id:** `89e1bbd7-0e87-497a-898a-300a7a92cde6`
- **source:** onboarding
- **slug:** `case-vacanza-fiocchi-arrone`
- **città:** Arrone
- **indirizzo:** SP17, 05031 Arrone TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/case-vacanza-fiocchi-arrone
- **sito:** http://www.residencefiocchi.com/
- **Google Maps:** https://maps.google.com/?cid=592986592947997045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/case-vacanza-fiocchi-arrone.it.html

### 23. Hotel Miralago - Piediluco (TR)
- **id:** `3a12c4a6-46e7-44c2-8199-4f2be7402dca`
- **source:** onboarding
- **slug:** `hotel-miralago-piediluco-tr-arrone`
- **città:** Arrone
- **indirizzo:** Viale Vincenzo Noceta, 2, 05100 Piediluco TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miralago-piediluco-tr-arrone
- **sito:** https://www.miralagohotel.net/
- **Google Maps:** https://maps.google.com/?cid=3864278982521510305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miralago-piediluco-tr-arrone.it.html

### 24. Hotel Turrita
- **id:** `6cfc2327-7286-4227-b93d-dc33db31948f`
- **source:** onboarding
- **slug:** `hotel-turrita-arrone`
- **città:** Arrone
- **indirizzo:** Vocabolo Isola, 5, 05031 Arrone TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-turrita-arrone
- **sito:** https://www.hotelspretorian.com/hotel-turrita/
- **Google Maps:** https://maps.google.com/?cid=14070951933326482002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-turrita-arrone.it.html

### 25. L'Antico Casale
- **id:** `b371be37-b895-45b8-a798-006352e47dad`
- **source:** onboarding
- **slug:** `l-antico-casale-arrone`
- **città:** Arrone
- **indirizzo:** Strada di Moggio, 10, 05100 Marmore TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antico-casale-arrone
- **sito:** https://anticocasalemarmore.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=3071546089790621919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antico-casale-arrone.it.html

### 26. La Magnolia b&b come a casa tua
- **id:** `6c84c36d-a3c4-4676-86b7-e5e34bd0e166`
- **source:** onboarding
- **slug:** `la-magnolia-b-b-come-a-casa-tua-arrone`
- **città:** Arrone
- **indirizzo:** Via Guglielmo Marconi, 35, 05031 Arrone TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-magnolia-b-b-come-a-casa-tua-arrone
- **sito:** https://www.lamagnoliabedandbreakfast.com/
- **Google Maps:** https://maps.google.com/?cid=1158102494817895775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-magnolia-b-b-come-a-casa-tua-arrone.it.html

### 27. Loggia sul Nera
- **id:** `34312d9a-a1f0-4988-ad51-f2115c46f8d2`
- **source:** onboarding
- **slug:** `loggia-sul-nera-arrone`
- **città:** Arrone
- **indirizzo:** Via Mezza Costa, 14, 05031 Arrone TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/loggia-sul-nera-arrone
- **sito:** http://www.loggiasulnera.com/
- **Google Maps:** https://maps.google.com/?cid=2247913039318464480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/loggia-sul-nera-arrone.it.html

### 28. Rossi Ristorante Trattoria
- **id:** `e3d5116c-f9f9-456f-a26a-07b8e4577db0`
- **source:** onboarding
- **slug:** `rossi-ristorante-trattoria-arrone`
- **città:** Arrone
- **indirizzo:** Vocabolo Isola, 7, 05031 Arrone TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rossi-ristorante-trattoria-arrone
- **sito:** https://www.ristorantetrattoriarossi.com/
- **Google Maps:** https://maps.google.com/?cid=2259897617437877795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rossi-ristorante-trattoria-arrone.it.html

### 29. Homely - Malpensa & Fiere Milano
- **id:** `0ac0776c-5a8a-48ec-9adf-afa491294c33`
- **source:** onboarding
- **slug:** `homely-malpensa-fiere-milano-arsago-seprio`
- **città:** Arsago Seprio
- **indirizzo:** Via Falcone e Borsellino, 18, 21010 Cardano Al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/homely-malpensa-fiere-milano-arsago-seprio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17366981244811252045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/homely-malpensa-fiere-milano-arsago-seprio.it.html

### 30. Villa Giglio
- **id:** `8cbf92c8-b34d-4634-9c1c-35824e0c3e1a`
- **source:** onboarding
- **slug:** `villa-giglio-arsago-seprio`
- **città:** Arsago Seprio
- **indirizzo:** Via Beltrami, 18/b, 21010 Arsago Seprio VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-giglio-arsago-seprio
- **sito:** https://bbvillagiglio.com/
- **Google Maps:** https://maps.google.com/?cid=13688501505135560967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-giglio-arsago-seprio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

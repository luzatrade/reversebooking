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

## Batch 396 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Oasi del Fiumefreddo
- **id:** `a72872da-29a0-4837-81ad-45a0b6229904`
- **source:** onboarding
- **slug:** `agriturismo-oasi-del-fiumefreddo-fiumefreddo-di-sicilia`
- **città:** Fiumefreddo di Sicilia
- **indirizzo:** SP71i, 29, 95013 Fiumefreddo di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-oasi-del-fiumefreddo-fiumefreddo-di-sicilia
- **sito:** http://www.oasidelfiumefreddo.it/
- **Google Maps:** https://maps.google.com/?cid=15446687483111631847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-oasi-del-fiumefreddo-fiumefreddo-di-sicilia.it.html

### 2. B&B Casa Paolo
- **id:** `0873402a-96b7-45e5-bb1f-5b0a87aede8b`
- **source:** onboarding
- **slug:** `b-b-casa-paolo-fiumefreddo-di-sicilia`
- **città:** Fiumefreddo di Sicilia
- **indirizzo:** Via Ponte Borea, 25, 95013 Fiumefreddo di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-paolo-fiumefreddo-di-sicilia
- **sito:** http://www.casapaolo.it/
- **Google Maps:** https://maps.google.com/?cid=11459855142807718303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-paolo-fiumefreddo-di-sicilia.it.html

### 3. Feudogrande Bio Relais Hotel
- **id:** `89b0a916-2511-4898-974c-1ad055693830`
- **source:** onboarding
- **slug:** `feudogrande-bio-relais-hotel-fiumefreddo-di-sicilia`
- **città:** Fiumefreddo di Sicilia
- **indirizzo:** Via Maccarone, 84, 95013 Fiumefreddo di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/feudogrande-bio-relais-hotel-fiumefreddo-di-sicilia
- **sito:** http://www.feudogrande.it/
- **Google Maps:** https://maps.google.com/?cid=16341000880102163914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/feudogrande-bio-relais-hotel-fiumefreddo-di-sicilia.it.html

### 4. Il Giardino degli Ovali
- **id:** `893ab4b7-4df5-4a92-bb64-88b9161d6b96`
- **source:** onboarding
- **slug:** `il-giardino-degli-ovali-fiumefreddo-di-sicilia`
- **città:** Fiumefreddo di Sicilia
- **indirizzo:** SP72ii, 19a, 95013 Fiumefreddo di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-degli-ovali-fiumefreddo-di-sicilia
- **sito:** https://www.giardinodegliovali.com/it
- **Google Maps:** https://maps.google.com/?cid=15597763436800693685&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-degli-ovali-fiumefreddo-di-sicilia.it.html

### 5. Terrazza Angela
- **id:** `670cb5cb-92df-4e5b-81dd-3929b911332f`
- **source:** onboarding
- **slug:** `terrazza-angela-fiumefreddo-di-sicilia`
- **città:** Fiumefreddo di Sicilia
- **indirizzo:** Via Marina, 21B, 95013 Fiumefreddo di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazza-angela-fiumefreddo-di-sicilia
- **sito:** https://www.libro-italia.it/terrazza-angela/
- **Google Maps:** https://maps.google.com/?cid=10199799935081311039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazza-angela-fiumefreddo-di-sicilia.it.html

### 6. Veda Elegant Rooms b&b casa vacanze hotel con piscina zona taormina
- **id:** `48d634b7-f576-4a13-9e7e-5dd2def86773`
- **source:** onboarding
- **slug:** `veda-elegant-rooms-b-b-casa-vacanze-hotel-con-pi-fiumefreddo-di-sicilia`
- **città:** Fiumefreddo di Sicilia
- **indirizzo:** Via Morandi, 15, 95013 Fiumefreddo Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/veda-elegant-rooms-b-b-casa-vacanze-hotel-con-pi-fiumefreddo-di-sicilia
- **sito:** https://www.vedaelegantrooms.com/
- **Google Maps:** https://maps.google.com/?cid=6698556457460700094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/veda-elegant-rooms-b-b-casa-vacanze-hotel-con-pi-fiumefreddo-di-sicilia.it.html

### 7. QC Termeroma Spa and Resort
- **id:** `85ffb03d-6328-4359-b371-ff35e802483f`
- **source:** onboarding
- **slug:** `qc-termeroma-resort-spa-fiumicino`
- **città:** Fiumicino
- **indirizzo:** Via Portuense 2178, 00054 Fiumicino (RM), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/qc-termeroma-resort-spa-fiumicino
- **sito:** https://www.qctermeroma.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=QC%20Termeroma%20Spa%20and%20Resort%2041.782%2C12.2612
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/qc-termeroma-resort-spa-fiumicino.it.html

### 8. Agriturismo Il Macereto
- **id:** `de39b882-40c0-403b-b20c-51b27add6a09`
- **source:** onboarding
- **slug:** `agriturismo-il-macereto-fivizzano`
- **città:** Fivizzano
- **indirizzo:** via macereto, 2, 54013 Fivizzano MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-macereto-fivizzano
- **sito:** http://www.agriturismoilmacereto.it/
- **Google Maps:** https://maps.google.com/?cid=8301117564092205689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-macereto-fivizzano.it.html

### 9. Agriturismo La Praduscella di Bonfigli Armandina
- **id:** `dab02c3d-372f-4527-b4b3-76f63e1c8e21`
- **source:** onboarding
- **slug:** `agriturismo-la-praduscella-di-bonfigli-armandina-fivizzano`
- **città:** Fivizzano
- **indirizzo:** Località Praduscella 1 Moncigoli, Fivizzano 54011, 54011 Fivizzano MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-praduscella-di-bonfigli-armandina-fivizzano
- **sito:** http://www.agriturismolapraduscella.com/
- **Google Maps:** https://maps.google.com/?cid=14050387190838114191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-praduscella-di-bonfigli-armandina-fivizzano.it.html

### 10. B&B La Luna dei Medici
- **id:** `4af0dea2-63de-4226-a5ea-7c9f30a6d3b4`
- **source:** onboarding
- **slug:** `b-b-la-luna-dei-medici-fivizzano`
- **città:** Fivizzano
- **indirizzo:** Via Roma, 119, 54013 Fivizzano MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-luna-dei-medici-fivizzano
- **sito:** http://www.lalunadeimedici.com/
- **Google Maps:** https://maps.google.com/?cid=9949973884216511822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-luna-dei-medici-fivizzano.it.html

### 11. B&b La Risorgiva
- **id:** `34a5d7d8-609b-46eb-86cf-c1a76303815a`
- **source:** onboarding
- **slug:** `b-b-la-risorgiva-fivizzano`
- **città:** Fivizzano
- **indirizzo:** SP16, 54013 Fivizzano MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-risorgiva-fivizzano
- **sito:** https://www.larisorgiva-fivizzano.com/
- **Google Maps:** https://maps.google.com/?cid=8512823961653286160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-risorgiva-fivizzano.it.html

### 12. podere groppini
- **id:** `5156a021-6070-45b6-813f-787c3c54917d`
- **source:** onboarding
- **slug:** `podere-groppini-fivizzano`
- **città:** Fivizzano
- **indirizzo:** Via Groppini, 54013 Fivizzano MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/podere-groppini-fivizzano
- **sito:** https://www.agriturismodiladallacqua.it/lagriturismo/podere-i-groppini/
- **Google Maps:** https://maps.google.com/?cid=17791630325260898746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/podere-groppini-fivizzano.it.html

### 13. Contegnaga B&B
- **id:** `e9de76ce-a70d-4b77-8675-ccdddeb1d79e`
- **source:** onboarding
- **slug:** `contegnaga-b-b-flero`
- **città:** Flero
- **indirizzo:** Via S. Martino, 47, 25020 Flero BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/contegnaga-b-b-flero
- **sito:** https://alojamientos-rurales-la-torca.spainforever.top/
- **Google Maps:** https://maps.google.com/?cid=18252107504858514755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/contegnaga-b-b-flero.it.html

### 14. La casa di Amelie
- **id:** `d8be3e80-51ee-4f25-ab25-131108d81025`
- **source:** onboarding
- **slug:** `la-casa-di-amelie-flero`
- **città:** Flero
- **indirizzo:** Via E. Rinaldini, 52, 25020 Flero BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-amelie-flero
- **sito:** http://www.lacasadiamelie.it/
- **Google Maps:** https://maps.google.com/?cid=18113135943261412353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-amelie-flero.it.html

### 15. Novotel Firenze Nord Aeroporto
- **id:** `da3ada60-1269-4a8d-b6b1-c2565b4d0c00`
- **source:** onboarding
- **slug:** `novotel-firenze-nord-aeroporto-florence`
- **città:** Florence
- **indirizzo:** Via Tevere 23 Osmannoro, Sesto Fiorentino, 50019 Florence, FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/novotel-firenze-nord-aeroporto-florence
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=1798&merchantid=seo-maps-IT-1798&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=14424807022557204393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/novotel-firenze-nord-aeroporto-florence.it.html

### 16. Barone Montefeo
- **id:** `d67e5d1e-d09a-4a4d-b330-255cffc77677`
- **source:** onboarding
- **slug:** `barone-montefeo-floresta`
- **città:** Floresta
- **indirizzo:** Via Pio la Torre, 98064 Colla Maffone ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/barone-montefeo-floresta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15687039506896297546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/barone-montefeo-floresta.it.html

### 17. Camping Agatos
- **id:** `3b5ec54c-492f-402d-ad8d-37f1292865aa`
- **source:** onboarding
- **slug:** `camping-agatos-floresta`
- **città:** Floresta
- **indirizzo:** Via Umberto I, 311, 98030 Floresta (ME)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-agatos-floresta
- **sito:** http://www.campingagatos.it/
- **Google Maps:** https://maps.google.com/?cid=7433106467367381649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-agatos-floresta.it.html

### 18. Hotel San'Anna
- **id:** `0562394c-11a5-4dea-98af-b100fdabb096`
- **source:** onboarding
- **slug:** `hotel-san-anna-floresta`
- **città:** Floresta
- **indirizzo:** Via Vittorio Emanuele, 109, 98030 Floresta ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-anna-floresta
- **sito:** http://www.hotelsantannafloresta.com/
- **Google Maps:** https://maps.google.com/?cid=15362581890219888292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-anna-floresta.it.html

### 19. Agriturismo Don Mauro
- **id:** `466123e4-cb5f-4f52-9749-485142070054`
- **source:** onboarding
- **slug:** `agriturismo-don-mauro-floridia`
- **città:** Floridia
- **indirizzo:** Via Cugno Canne, 19, 96014 Floridia SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-don-mauro-floridia
- **sito:** http://www.donmauro.com/
- **Google Maps:** https://maps.google.com/?cid=15634410487229660097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-don-mauro-floridia.it.html

### 20. B&B Archimede | bed & breakfast Floridia
- **id:** `9100bfaa-0bd9-44ab-93a9-70bdf18ca5b6`
- **source:** onboarding
- **slug:** `b-b-archimede-bed-breakfast-floridia-floridia`
- **città:** Floridia
- **indirizzo:** Via Archimede, 305, 96014 Floridia SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-archimede-bed-breakfast-floridia-floridia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=562652472847210867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-archimede-bed-breakfast-floridia-floridia.it.html

### 21. B&B Mediterraneo
- **id:** `7c407603-289e-4870-8dea-bd19b317e3cd`
- **source:** onboarding
- **slug:** `b-b-mediterraneo-floridia`
- **città:** Floridia
- **indirizzo:** Viale Vittorio Veneto, N°186/Scala B, 96014 Floridia SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mediterraneo-floridia
- **sito:** https://www.bbmediterraneo.com/
- **Google Maps:** https://maps.google.com/?cid=6904939442575444242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mediterraneo-floridia.it.html

### 22. Crispi 10
- **id:** `99669e5a-0957-4f64-a758-5d935998d75f`
- **source:** onboarding
- **slug:** `crispi-10-floridia`
- **città:** Floridia
- **indirizzo:** Via Francesco Crispi, 12, 96014 Floridia SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/crispi-10-floridia
- **sito:** https://crispi-10.italyhotelguide.top/
- **Google Maps:** https://maps.google.com/?cid=5006648020550165287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/crispi-10-floridia.it.html

### 23. Hotel Vittorio Emanuele
- **id:** `3bc8e176-607e-4d4f-91de-5c1f99edb19a`
- **source:** onboarding
- **slug:** `hotel-vittorio-emanuele-floridia`
- **città:** Floridia
- **indirizzo:** Corso Vittorio Emanuele, 765, 96014 Floridia SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vittorio-emanuele-floridia
- **sito:** http://www.hotelvittorioemanuele.it/
- **Google Maps:** https://maps.google.com/?cid=13820558732294977337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vittorio-emanuele-floridia.it.html

### 24. Rudy Arenaile
- **id:** `c895ab7b-6ff6-4ffe-967f-ba6542661fd3`
- **source:** onboarding
- **slug:** `rudy-arenaile-floridia`
- **città:** Floridia
- **indirizzo:** Via Isola Bali, 17, 96100 Arenella SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rudy-arenaile-floridia
- **sito:** http://www.rudyarenaile.it/
- **Google Maps:** https://maps.google.com/?cid=14498780068003565401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rudy-arenaile-floridia.it.html

### 25. Azienda Agrituristica Petrilli
- **id:** `f07c315e-8025-4f55-8dcc-c78c8b7740ed`
- **source:** onboarding
- **slug:** `azienda-agrituristica-petrilli-accadia`
- **città:** Flumeri
- **indirizzo:** Via Scampata, 83040 Flumeri AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-petrilli-accadia
- **sito:** https://www.petrilli.it/
- **Google Maps:** https://maps.google.com/?cid=16315274686117644109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-petrilli-accadia.it.html

### 26. Anima Sardinia
- **id:** `04b40500-bce0-4843-9ff3-6b7b66d3d729`
- **source:** onboarding
- **slug:** `anima-sardinia-fluminimaggiore`
- **città:** Fluminimaggiore
- **indirizzo:** LOC. Gutturu Mandara S.P. 83 33,840 km 09010 Fluminimaggiore, 09010 fluminimnaggiore CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anima-sardinia-fluminimaggiore
- **sito:** http://animahotel.it/
- **Google Maps:** https://maps.google.com/?cid=9214322181986751643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anima-sardinia-fluminimaggiore.it.html

### 27. B&B L'Asfodelo
- **id:** `9f9513ec-0218-4c27-bde4-22ef98281a89`
- **source:** onboarding
- **slug:** `b-b-l-asfodelo-fluminimaggiore`
- **città:** Fluminimaggiore
- **indirizzo:** Via Antas, 40, 09010 Fluminimaggiore CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-asfodelo-fluminimaggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17348500639059219739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-asfodelo-fluminimaggiore.it.html

### 28. centro di turismo equestre Shangrila'
- **id:** `8ab0c71f-96d2-4901-9583-2b5245d66d22`
- **source:** onboarding
- **slug:** `centro-di-turismo-equestre-shangrila-fluminimaggiore`
- **città:** Fluminimaggiore
- **indirizzo:** Via San Giovanni, 09010 Fluminimaggiore CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/centro-di-turismo-equestre-shangrila-fluminimaggiore
- **sito:** http://www.bebshangrila.com/
- **Google Maps:** https://maps.google.com/?cid=15684886805216338179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/centro-di-turismo-equestre-shangrila-fluminimaggiore.it.html

### 29. Albergo Ristorante Conca d'Oro
- **id:** `5374bc9a-087c-4daa-aaa7-4a3808732009`
- **source:** onboarding
- **slug:** `albergo-ristorante-conca-d-oro-foggia`
- **città:** Foggia
- **indirizzo:** Strada Statale 16, km.683, 71122 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-conca-d-oro-foggia
- **sito:** https://www.hotelconcadorofoggia.it/
- **Google Maps:** https://maps.google.com/?cid=931759385070648966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-conca-d-oro-foggia.it.html

### 30. Altopiano Rooms
- **id:** `c09e6166-d136-4d5e-90d0-5cf2af4c8e8d`
- **source:** onboarding
- **slug:** `altopiano-rooms-foggia`
- **città:** Foggia
- **indirizzo:** Via Bainsizza, 1, 71121 Foggia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/altopiano-rooms-foggia
- **sito:** https://altopianorooms.top/
- **Google Maps:** https://maps.google.com/?cid=18048891136816004494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/altopiano-rooms-foggia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

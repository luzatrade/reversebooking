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

## Batch 594 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Bastia Hotel
- **id:** `4308d981-e6ff-417c-9aeb-46ec6c2075f8`
- **source:** onboarding
- **slug:** `la-bastia-hotel-attigliano`
- **città:** Soriano Nel Cimino
- **indirizzo:** Via Giovanni XXIII, 39, 01038 Soriano Nel Cimino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bastia-hotel-attigliano
- **sito:** http://www.labastia.it/
- **Google Maps:** https://maps.google.com/?cid=6481675553287966214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bastia-hotel-attigliano.it.html

### 2. La Locanda del Principe
- **id:** `bca67450-2add-4d5f-9b70-930aabaf5e1b`
- **source:** onboarding
- **slug:** `la-locanda-del-principe-attigliano`
- **città:** Soriano Nel Cimino
- **indirizzo:** Strada Ortana Km. 18.600, 01038 Soriano Nel Cimino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-principe-attigliano
- **sito:** http://www.locandadelprincipe.com/
- **Google Maps:** https://maps.google.com/?cid=8984656642209811381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-principe-attigliano.it.html

### 3. Palazzo Catalani
- **id:** `5539e0c5-6f32-4a42-a100-1f2e06e02d19`
- **source:** onboarding
- **slug:** `palazzo-catalani-soriano-nel-cimino`
- **città:** Soriano Nel Cimino
- **indirizzo:** Via Montecavallo, 26, 01038 Soriano Nel Cimino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-catalani-soriano-nel-cimino
- **sito:** https://tophotelreservations.com/palazzo-catalani?utm_source=google&utm_medium=organic&utm_campaign=pcr-gmb-listing&utm_content=gmb-listing_weblink
- **Google Maps:** https://maps.google.com/?cid=10369637259753531757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-catalani-soriano-nel-cimino.it.html

### 4. B&B Il Nido dello Svasso
- **id:** `79b0743a-4873-45d1-b6d6-50390acef899`
- **source:** onboarding
- **slug:** `b-b-il-nido-dello-svasso-sorico`
- **città:** Sorico
- **indirizzo:** Via Vittorio Emanuele, 41A, 22010 Sorico CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-nido-dello-svasso-sorico
- **sito:** http://www.ilnidodellosvasso.com/
- **Google Maps:** https://maps.google.com/?cid=7360270789201536423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-nido-dello-svasso-sorico.it.html

### 5. Hotel del Mera
- **id:** `511cbe26-b156-46e8-b908-d318d5ef5ba7`
- **source:** onboarding
- **slug:** `hotel-del-mera-andalo-valtellino`
- **città:** Sorico
- **indirizzo:** Via Dascio, 11, 22010 Sorico CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-mera-andalo-valtellino
- **sito:** https://www.hoteldelmera.com/
- **Google Maps:** https://maps.google.com/?cid=17792958072666792823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-mera-andalo-valtellino.it.html

### 6. Hotel Europa
- **id:** `787ab597-ddc9-4e8f-8436-56ef5071fc58`
- **source:** onboarding
- **slug:** `hotel-europa-andalo-valtellino`
- **città:** Sorico
- **indirizzo:** Via Cesare Battisti, 4, 22010 Sorico CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-andalo-valtellino
- **sito:** http://www.europasorico.com/
- **Google Maps:** https://maps.google.com/?cid=5143138877639025143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-andalo-valtellino.it.html

### 7. B&B IL CORTILE
- **id:** `de039039-23ba-4dea-86ae-4430b4a72ce4`
- **source:** onboarding
- **slug:** `b-b-il-cortile-soriso`
- **città:** Soriso
- **indirizzo:** Via Dante, 3, 28010 Soriso NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cortile-soriso
- **sito:** https://sites.google.com/view/bebilcortilesoriso/home
- **Google Maps:** https://maps.google.com/?cid=14228550974587603923&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cortile-soriso.it.html

### 8. Bed & Breakfast Alcalicanto
- **id:** `e006fc4d-766e-469f-b8ad-e36c4833b02b`
- **source:** onboarding
- **slug:** `bed-breakfast-alcalicanto-sorisole`
- **città:** Sorisole
- **indirizzo:** Via Michelangelo Buonarroti, 2B, 24010 Sorisole BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-alcalicanto-sorisole
- **sito:** http://www.alcalicanto.it/
- **Google Maps:** https://maps.google.com/?cid=13267246700799017340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-alcalicanto-sorisole.it.html

### 9. Albergo Ristorante Miravalle
- **id:** `ccc41ba1-13c0-499b-9d55-714b76e34318`
- **source:** onboarding
- **slug:** `albergo-ristorante-miravalle-sormano`
- **città:** Sormano
- **indirizzo:** Via Pian del Tivano, 27, 22030 Sormano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-miravalle-sormano
- **sito:** https://www.hotelscheck-in.com/albergoristorantemiravallecomo/it/
- **Google Maps:** https://maps.google.com/?cid=3631889609524097454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-miravalle-sormano.it.html

### 10. Agriturismo Primaluce Sorrento
- **id:** `ec0926d6-4766-4518-ba0e-f7237269e838`
- **source:** onboarding
- **slug:** `agriturismo-primaluce-sorrento-sorrento`
- **città:** Sorrento
- **indirizzo:** Via Rivezzoli, 9, 80067 Sorrento NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-primaluce-sorrento-sorrento
- **sito:** http://primalucesorrento.com/
- **Google Maps:** https://maps.google.com/?cid=18296899347977487192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-primaluce-sorrento-sorrento.it.html

### 11. Bed & Breakfast Il nodo
- **id:** `80bb5bc1-e7e1-416a-b91b-f68bcb3fa0b1`
- **source:** onboarding
- **slug:** `bed-breakfast-il-nodo-sorrento`
- **città:** Sorrento
- **indirizzo:** Via Atigliana, 19, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-il-nodo-sorrento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15373813286094167141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-il-nodo-sorrento.it.html

### 12. Bed and Breakfast Palazzo Saltovar
- **id:** `1679a21c-e44a-4ee3-b721-b9524cdf2d28`
- **source:** onboarding
- **slug:** `bed-and-breakfast-palazzo-saltovar-sorrento`
- **città:** Sorrento
- **indirizzo:** Corso Italia, 44, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-palazzo-saltovar-sorrento
- **sito:** http://www.palazzosaltovar.it/
- **Google Maps:** https://maps.google.com/?cid=14036918774889422721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-palazzo-saltovar-sorrento.it.html

### 13. Boutique Hotel Sorrento Flats
- **id:** `3eb995f8-2561-4e03-9237-3424bc940b47`
- **source:** onboarding
- **slug:** `boutique-hotel-sorrento-flats-sorrento`
- **città:** Sorrento
- **indirizzo:** Via dell'Accademia, 16, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-sorrento-flats-sorrento
- **sito:** http://www.sorrentoflats.com/
- **Google Maps:** https://maps.google.com/?cid=18401528588556184302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-sorrento-flats-sorrento.it.html

### 14. Casa a Mare Sorrento
- **id:** `e7c8b00e-484e-4665-bedd-e5896f5d9637`
- **source:** onboarding
- **slug:** `casa-a-mare-sorrento-sorrento`
- **città:** Sorrento
- **indirizzo:** Via Marina Grande, 7, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-a-mare-sorrento-sorrento
- **sito:** https://casa-a-mare.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=10699642561841078434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-a-mare-sorrento-sorrento.it.html

### 15. Casa Sorrentina
- **id:** `ff9bca0f-9889-4f50-b165-fdb45ad8fc53`
- **source:** onboarding
- **slug:** `casa-sorrentina-sorrento`
- **città:** Sorrento
- **indirizzo:** Corso Italia, 134, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-sorrentina-sorrento
- **sito:** http://www.casasorrentina.com/it/
- **Google Maps:** https://maps.google.com/?cid=11668030021582849491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-sorrentina-sorrento.it.html

### 16. Grand Hotel Excelsior Vittoria
- **id:** `d29568b8-9ec8-4b4d-bc9b-9ee76fbc33b7`
- **source:** onboarding
- **slug:** `grand-hotel-excelsior-vittoria-sorrento`
- **città:** Sorrento
- **indirizzo:** Piazza Torquato Tasso, 34, 80067 Sorrento (NA), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-excelsior-vittoria-sorrento
- **sito:** https://www.exvitt.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Grand%20Hotel%20Excelsior%20Vittoria%2040.627702%2014.375628
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-excelsior-vittoria-sorrento.it.html

### 17. La Maison des Tout le Monde
- **id:** `4884f14b-9c3b-4317-8bb8-e078f3a214c7`
- **source:** onboarding
- **slug:** `la-maison-des-tout-le-monde-sorrento`
- **città:** Sorrento
- **indirizzo:** Via Marziale, 27b/Scala, 80067, 80065 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-maison-des-tout-le-monde-sorrento
- **sito:** http://www.maisontoutlemonde.com/
- **Google Maps:** https://maps.google.com/?cid=5541374280832556271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-maison-des-tout-le-monde-sorrento.it.html

### 18. Luiselle Charming Accommodation Sorrento
- **id:** `9ae83928-8235-49b3-95f4-c460a697b582`
- **source:** onboarding
- **slug:** `luiselle-charming-accommodation-sorrento-sorrento`
- **città:** Sorrento
- **indirizzo:** Via degli Aranci, 116, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luiselle-charming-accommodation-sorrento-sorrento
- **sito:** https://www.luiselleaccommodation.com/italiano.html
- **Google Maps:** https://maps.google.com/?cid=3808218458159225470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luiselle-charming-accommodation-sorrento-sorrento.it.html

### 19. Malù Bed & Breakfast Sorrento
- **id:** `668ff43a-f36f-4664-a569-90b69f7b56c3`
- **source:** onboarding
- **slug:** `malu-bed-breakfast-sorrento-sorrento`
- **città:** Sorrento
- **indirizzo:** Via degli Aranci, 25, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/malu-bed-breakfast-sorrento-sorrento
- **sito:** https://www.bebmalu.com/it
- **Google Maps:** https://maps.google.com/?cid=13123716223693240586&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/malu-bed-breakfast-sorrento-sorrento.it.html

### 20. Palazzo Spasiano
- **id:** `8a5010d4-f745-4cd6-abf0-4b3cb7fbdbae`
- **source:** onboarding
- **slug:** `palazzo-spasiano-sorrento`
- **città:** Sorrento
- **indirizzo:** Corso Italia, 211, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-spasiano-sorrento
- **sito:** https://www.palazzospasiano.com/
- **Google Maps:** https://maps.google.com/?cid=1869370071886180274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-spasiano-sorrento.it.html

### 21. Piazza Tasso Max Relais & Suites
- **id:** `fefcc3cc-a4ac-4dc8-ab01-50d508517c8f`
- **source:** onboarding
- **slug:** `piazza-tasso-max-relais-suites-sorrento`
- **città:** Sorrento
- **indirizzo:** piazza tasso, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piazza-tasso-max-relais-suites-sorrento
- **sito:** http://www.piazzatassomaxsorrento.com/
- **Google Maps:** https://maps.google.com/?cid=11278439267896904073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piazza-tasso-max-relais-suites-sorrento.it.html

### 22. Sirentum
- **id:** `cbf67c18-4b77-4110-9c7c-2ea3ca883d41`
- **source:** onboarding
- **slug:** `sirentum-sorrento`
- **città:** Sorrento
- **indirizzo:** Via degli Aranci, 77, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sirentum-sorrento
- **sito:** http://www.sirentum.com/
- **Google Maps:** https://maps.google.com/?cid=16890835434027954450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sirentum-sorrento.it.html

### 23. Sorrento Belvedere B&B
- **id:** `86652270-8422-49f0-b450-8f7c667bf204`
- **source:** onboarding
- **slug:** `sorrento-belvedere-b-b-sorrento`
- **città:** Sorrento
- **indirizzo:** Via Luigi de Maio, 14, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sorrento-belvedere-b-b-sorrento
- **sito:** http://www.belvederesorrento.com/
- **Google Maps:** https://maps.google.com/?cid=11588066762023299770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sorrento-belvedere-b-b-sorrento.it.html

### 24. Sorrento Relais
- **id:** `b25dd902-c2df-493c-9942-2a6c8ac80431`
- **source:** onboarding
- **slug:** `sorrento-relais-sorrento`
- **città:** Sorrento
- **indirizzo:** Via Bernardino Rota, 5, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sorrento-relais-sorrento
- **sito:** https://www.sorrentorelais.com/
- **Google Maps:** https://maps.google.com/?cid=17556918792094608923&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sorrento-relais-sorrento.it.html

### 25. Surriento Suites B&B
- **id:** `b2ed61da-9a34-4d70-b2c9-179bbd5da087`
- **source:** onboarding
- **slug:** `surriento-suites-b-b-sorrento`
- **città:** Sorrento
- **indirizzo:** Via Marina Piccola, 55, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/surriento-suites-b-b-sorrento
- **sito:** https://www.surrientosuites.com/
- **Google Maps:** https://maps.google.com/?cid=15440772439545255352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/surriento-suites-b-b-sorrento.it.html

### 26. Vhome B&B
- **id:** `f37f85b4-efc4-4a94-b49d-d35e7b68afcb`
- **source:** onboarding
- **slug:** `vhome-b-b-sorrento`
- **città:** Sorrento
- **indirizzo:** Via Parsano, 6, 80067 Sorrento NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vhome-b-b-sorrento
- **sito:** https://www.vhome.it/it/
- **Google Maps:** https://maps.google.com/?cid=13353491205048502669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vhome-b-b-sorrento.it.html

### 27. B&B Golfo Asinara -suite con Idromassaggio R4976
- **id:** `9d1aa31c-fcfb-43f6-9adc-a6776441cb3f`
- **source:** onboarding
- **slug:** `b-b-golfo-asinara-suite-con-idromassaggio-r4976-sorso`
- **città:** Sorso
- **indirizzo:** Via Porto Torres, 25, 07037 Sorso SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-golfo-asinara-suite-con-idromassaggio-r4976-sorso
- **sito:** https://www.golfoasinara.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=2877965096760493565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-golfo-asinara-suite-con-idromassaggio-r4976-sorso.it.html

### 28. B&B Piazza San Pantaleo
- **id:** `ecd67e8c-d203-4d68-a419-a02acbbbe8c0`
- **source:** hotel
- **slug:** `b-b-piazza-san-pantaleo-sorso`
- **città:** Sorso
- **indirizzo:** Piazza S. Pantaleo, 14, 07037 Sorso SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-piazza-san-pantaleo-sorso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14196870202094778746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-piazza-san-pantaleo-sorso.it.html

### 29. I Cappuccini B&B
- **id:** `c9d9efdd-674c-43e6-b7a9-1a86d0b5e048`
- **source:** onboarding
- **slug:** `i-cappuccini-b-b-sorso`
- **città:** Sorso
- **indirizzo:** Via Cappuccini, 1/3, 07037 Sorso SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-cappuccini-b-b-sorso
- **sito:** https://sites.google.com/view/icappuccini/home
- **Google Maps:** https://maps.google.com/?cid=8619395799593902337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-cappuccini-b-b-sorso.it.html

### 30. Su Giardinu
- **id:** `8f5bc870-f197-4b3d-bb47-754a84b4e0ac`
- **source:** onboarding
- **slug:** `su-giardinu-sorso`
- **città:** Sorso
- **indirizzo:** Via Giacomo Puccini, 28A, 07037 Sorso SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/su-giardinu-sorso
- **sito:** https://sugiardinu.com/
- **Google Maps:** https://maps.google.com/?cid=10177321443476805311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/su-giardinu-sorso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

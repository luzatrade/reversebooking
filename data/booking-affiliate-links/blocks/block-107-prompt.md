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

## Batch 107 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Al Castel
- **id:** `ca90f5ec-9013-4cc5-9e9b-cf0e579ee02e`
- **source:** onboarding
- **slug:** `b-b-al-castel-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Ajarnola, 56, 32040 Padola BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-castel-auronzo-di-cadore
- **sito:** http://turappartamenti.it/
- **Google Maps:** https://maps.google.com/?cid=9813700846686690821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-castel-auronzo-di-cadore.it.html

### 2. B&b Campitello 13
- **id:** `e31901ef-3b02-45e8-bbb0-f286a86a60bc`
- **source:** onboarding
- **slug:** `b-b-campitello-13-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Campitello, 13, 32040 Campitello BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-campitello-13-auronzo-di-cadore
- **sito:** https://campitello13.it/
- **Google Maps:** https://maps.google.com/?cid=7687705193134807335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-campitello-13-auronzo-di-cadore.it.html

### 3. B&B Dimora Al Bivacco
- **id:** `783ba792-0cc3-491c-beb0-36d373095996`
- **source:** onboarding
- **slug:** `b-b-dimora-al-bivacco-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via degli Alpini, 56, 32044 Pieve di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-al-bivacco-auronzo-di-cadore
- **sito:** http://www.dimoraalbivacco.it/
- **Google Maps:** https://maps.google.com/?cid=2664672935685271861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-al-bivacco-auronzo-di-cadore.it.html

### 4. B&B Il Bucaneve
- **id:** `785566f7-8697-4ca2-8a71-52607fef3c55`
- **source:** onboarding
- **slug:** `b-b-il-bucaneve-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Costa, 17G, 32045 Costalissoio BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-bucaneve-auronzo-di-cadore
- **sito:** https://ilbucanevebeb.com/
- **Google Maps:** https://maps.google.com/?cid=18330499166640471659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-bucaneve-auronzo-di-cadore.it.html

### 5. B&b Meuble Bar Giustina
- **id:** `cae9d152-30d7-4adc-90b8-5d7f71d9e447`
- **source:** onboarding
- **slug:** `b-b-meuble-bar-giustina-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Largo Tarin, 5, 32041 Auronzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-meuble-bar-giustina-auronzo-di-cadore
- **sito:** https://www.meublegiustina.it/
- **Google Maps:** https://maps.google.com/?cid=6067741932374321268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-meuble-bar-giustina-auronzo-di-cadore.it.html

### 6. B&B Rossodisera
- **id:** `e654a846-c54b-4b0b-a373-5617a586188e`
- **source:** onboarding
- **slug:** `b-b-rossodisera-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Calvi Pier Fortunato, 15, 32040 Domegge di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rossodisera-auronzo-di-cadore
- **sito:** http://www.dolomitirossodisera.com/
- **Google Maps:** https://maps.google.com/?cid=6154088999063861831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rossodisera-auronzo-di-cadore.it.html

### 7. B&B Verdi Armonie
- **id:** `602e682d-8f90-4bff-b86f-9fa92175d8d7`
- **source:** onboarding
- **slug:** `b-b-verdi-armonie-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Loreto, 36, 32040 Lozzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-verdi-armonie-auronzo-di-cadore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16641364692033911397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-verdi-armonie-auronzo-di-cadore.it.html

### 8. Bed&Breakfast Bar La Coa
- **id:** `410e58be-7367-4b1d-9ccc-7e62397890b5`
- **source:** onboarding
- **slug:** `bed-breakfast-bar-la-coa-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Roma, 10, 32041 Auronzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-bar-la-coa-auronzo-di-cadore
- **sito:** https://www.bblacoa.it/
- **Google Maps:** https://maps.google.com/?cid=910655956830269546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-bar-la-coa-auronzo-di-cadore.it.html

### 9. Belvedere Alloggio Turistico
- **id:** `9af83ba1-beca-409b-a943-bbdc994bde3c`
- **source:** onboarding
- **slug:** `belvedere-alloggio-turistico-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Riziò, 20, 32041 Auronzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-alloggio-turistico-auronzo-di-cadore
- **sito:** http://www.belvedereauronzo.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=1247276682944906162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-alloggio-turistico-auronzo-di-cadore.it.html

### 10. Cadore Haus
- **id:** `409fd24e-3222-4b19-8d2b-777d3e35b238`
- **source:** onboarding
- **slug:** `cadore-haus-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Saletta, 30, 32041 Auronzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cadore-haus-auronzo-di-cadore
- **sito:** https://www.booking.com/hotel/it/cadore-haus.it.html
- **Google Maps:** https://maps.google.com/?cid=10810859060894448552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cadore-haus-auronzo-di-cadore.it.html

### 11. Fra Rose e Mughi
- **id:** `6767900a-0414-4de7-94b6-c47b53e72ceb`
- **source:** onboarding
- **slug:** `fra-rose-e-mughi-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Cialoi, 14, 32040 Domegge di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fra-rose-e-mughi-auronzo-di-cadore
- **sito:** http://fra-rose-mughi.com.es/
- **Google Maps:** https://maps.google.com/?cid=2070933624994694621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fra-rose-e-mughi-auronzo-di-cadore.it.html

### 12. Hotel Auronzo Dolomites, Affiliated by Meliá
- **id:** `d7d9f471-7304-42a0-9960-bcafb934ad67`
- **source:** onboarding
- **slug:** `hotel-auronzo-dolomites-affiliated-by-melia-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Roma, 30, 32041 Auronzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-auronzo-dolomites-affiliated-by-melia-auronzo-di-cadore
- **sito:** https://www.melia.com/en/hotels/italy/dolomites/hotel-auronzo-dolomites-6700?utm_campaign=google&utm_content=6700&utm_medium=organic&utm_source=directories
- **Google Maps:** https://maps.google.com/?cid=15487192616988169538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-auronzo-dolomites-affiliated-by-melia-auronzo-di-cadore.it.html

### 13. La Culla B&B
- **id:** `594b034f-83e5-4cb2-8f46-0d39868ce140`
- **source:** onboarding
- **slug:** `la-culla-b-b-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** via ajarnola 48, check-in, Via Valgrande, 54, 32040 Padola BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-culla-b-b-auronzo-di-cadore
- **sito:** http://lacullabnb.it/
- **Google Maps:** https://maps.google.com/?cid=15863075039902726722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-culla-b-b-auronzo-di-cadore.it.html

### 14. Le Crode Auronzo
- **id:** `30b11262-74d8-494c-aa4f-ac9519b8c28c`
- **source:** onboarding
- **slug:** `le-crode-auronzo-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Pier Fortunato Calvi, 3, 32041 Auronzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-crode-auronzo-auronzo-di-cadore
- **sito:** https://www.lecrodeauronzo.it/
- **Google Maps:** https://maps.google.com/?cid=4245921370111502450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-crode-auronzo-auronzo-di-cadore.it.html

### 15. B&B Maison Civico 13
- **id:** `91b81740-fb20-48da-8478-794724597de6`
- **source:** onboarding
- **slug:** `b-b-maison-civico-13-ausonia`
- **città:** Ausonia
- **indirizzo:** Via Provinciale, 13, 03040 Ausonia FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-maison-civico-13-ausonia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17531460315517909525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-maison-civico-13-ausonia.it.html

### 16. Bed & Breakfast Casa Fratelli Castelli
- **id:** `28933d00-94f9-41dd-a14d-4ba139dc10f3`
- **source:** onboarding
- **slug:** `bed-breakfast-casa-fratelli-castelli-ausonia`
- **città:** Ausonia
- **indirizzo:** Piazza G. Galilei, 4, 03040 Ausonia FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-casa-fratelli-castelli-ausonia
- **sito:** https://www.casafratellicastelli.com/
- **Google Maps:** https://maps.google.com/?cid=18097791733656933693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-casa-fratelli-castelli-ausonia.it.html

### 17. Come Prima country house
- **id:** `c829a82f-4818-4ff2-9190-bce54f9cf253`
- **source:** onboarding
- **slug:** `come-prima-country-house-ausonia`
- **città:** Ausonia
- **indirizzo:** Via Granelle, 2, 03040 Ausonia FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/come-prima-country-house-ausonia
- **sito:** https://www.comeprima-ausonia.com/
- **Google Maps:** https://maps.google.com/?cid=1302420740325269272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/come-prima-country-house-ausonia.it.html

### 18. Emme House Bed&Breakfast
- **id:** `e7b6bad2-c7db-47c7-81a3-050a638742d0`
- **source:** onboarding
- **slug:** `emme-house-bed-breakfast-ausonia`
- **città:** Ausonia
- **indirizzo:** Piazza Italia, 03045 Monticelli FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/emme-house-bed-breakfast-ausonia
- **sito:** https://beb.it/emmehouse
- **Google Maps:** https://maps.google.com/?cid=7572902013157373904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/emme-house-bed-breakfast-ausonia.it.html

### 19. Hotel Ausonia
- **id:** `55008c17-c329-40dd-832a-6f8be6833dd2`
- **source:** onboarding
- **slug:** `hotel-ausonia-ausonia`
- **città:** Ausonia
- **indirizzo:** Traversa XV Pineta, 11, 48015 Milano Marittima RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ausonia-ausonia
- **sito:** https://www.hotel-ausonia.com/
- **Google Maps:** https://maps.google.com/?cid=11839631774690549198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ausonia-ausonia.it.html

### 20. Minturnae Hotel
- **id:** `20793a1f-97c2-4419-bb9d-cc8629a82526`
- **source:** onboarding
- **slug:** `minturnae-hotel-ausonia`
- **città:** Ausonia
- **indirizzo:** Viale Pietro Fedele, 105, 04026 Marina di Minturno LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/minturnae-hotel-ausonia
- **sito:** https://www.minturnaehotel.it/
- **Google Maps:** https://maps.google.com/?cid=474757509105180946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/minturnae-hotel-ausonia.it.html

### 21. Affittacamere La piazzetta
- **id:** `c70698d9-e781-4611-9b45-997abbd5af5d`
- **source:** onboarding
- **slug:** `affittacamere-la-piazzetta-austis`
- **città:** Austis
- **indirizzo:** Corso V. Emanuele, 64, 08030 Austis NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-piazzetta-austis
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2579208447272068560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-piazzetta-austis.it.html

### 22. Agriturismo Da Valore
- **id:** `a65679ce-6ed2-453c-999b-779991946d5c`
- **source:** onboarding
- **slug:** `agriturismo-da-valore-austis`
- **città:** Austis
- **indirizzo:** Località Sa Paule, 08030 Austis NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-da-valore-austis
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11573946101951222894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-da-valore-austis.it.html

### 23. Agriturismo S’Argalasi
- **id:** `6ce8171d-7b6c-4151-95cc-705a1d14c1db`
- **source:** onboarding
- **slug:** `agriturismo-s-argalasi-abbasanta`
- **città:** Austis
- **indirizzo:** 09080 Austis (NU)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-s-argalasi-abbasanta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10751823610602005124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-s-argalasi-abbasanta.it.html

### 24. KIKINA - Bed and Breakfast
- **id:** `00139742-1f8d-44ae-871a-5649e4f74b02`
- **source:** onboarding
- **slug:** `kikina-bed-and-breakfast-austis`
- **città:** Austis
- **indirizzo:** Via Carlo Alberto, 4, 08030 Austis NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kikina-bed-and-breakfast-austis
- **sito:** http://www.kikina.flazio.com/
- **Google Maps:** https://maps.google.com/?cid=379530403650228450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kikina-bed-and-breakfast-austis.it.html

### 25. B&B I glicini
- **id:** `9023f8ba-2d73-4a53-8a51-56f882a14f09`
- **source:** onboarding
- **slug:** `b-b-i-glicini-avegno`
- **città:** Avegno
- **indirizzo:** Via S. Lorenzo, 16, 16030 Avegno GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-glicini-avegno
- **sito:** https://www.iglicinidivescina.it/
- **Google Maps:** https://maps.google.com/?cid=15446186222665278047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-glicini-avegno.it.html

### 26. B&B Passo Selvatico
- **id:** `99695d4d-7914-42e7-aeed-8bab404a4ce6`
- **source:** onboarding
- **slug:** `b-b-passo-selvatico-avegno`
- **città:** Avegno
- **indirizzo:** Passo Selvatico, 11, 16030 Avegno GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-passo-selvatico-avegno
- **sito:** http://www.passoselvatico.it/
- **Google Maps:** https://maps.google.com/?cid=56092295992516910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-passo-selvatico-avegno.it.html

### 27. B&B Quincas Berro d'Agua
- **id:** `59262459-3756-458f-9462-34ecfdc910b9`
- **source:** onboarding
- **slug:** `b-b-quincas-berro-d-agua-avegno`
- **città:** Avegno
- **indirizzo:** Via Belvedere, 16030 Avegno GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-quincas-berro-d-agua-avegno
- **sito:** https://www.bed-and-breakfast.it/it/liguria/quincas-berro-dagua-avegno/6517
- **Google Maps:** https://maps.google.com/?cid=14170527601588575185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-quincas-berro-d-agua-avegno.it.html

### 28. Cà di Toni
- **id:** `0a5b0747-62f4-411b-a682-13c56996e7a3`
- **source:** onboarding
- **slug:** `ca-di-toni-avegno`
- **città:** Avegno
- **indirizzo:** Passo Sepozzo Superiore, 5, 16030 Testana GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-di-toni-avegno
- **sito:** https://www.facebook.com/caditonitestana/?modal=admin_todo_tour
- **Google Maps:** https://maps.google.com/?cid=17614628651531717520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-di-toni-avegno.it.html

### 29. Casa Ori
- **id:** `2ca2840a-d27f-4ab9-91b7-81aab4674a2d`
- **source:** onboarding
- **slug:** `casa-ori-avegno`
- **città:** Avegno
- **indirizzo:** Via Guglielmo Marconi, 34, 16030 Salto GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ori-avegno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2607064706956186959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ori-avegno.it.html

### 30. Locanda Da Nonno Puin (albergo)
- **id:** `e8035a65-553e-478b-a82a-7958ddb7099b`
- **source:** onboarding
- **slug:** `locanda-da-nonno-puin-albergo-avegno`
- **città:** Avegno
- **indirizzo:** Via Cristoforo Colombo, 47, 16047 Ferrada GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-da-nonno-puin-albergo-avegno
- **sito:** http://www.nonnopuinelallanorma.it/
- **Google Maps:** https://maps.google.com/?cid=7191081033933119725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-da-nonno-puin-albergo-avegno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

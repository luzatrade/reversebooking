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

## Batch 542 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. affitta camere Ravenna BLU DARSENA
- **id:** `3f90fc72-c28f-410f-bb00-a759fa54f9e6`
- **source:** onboarding
- **slug:** `affitta-camere-ravenna-blu-darsena-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Magazzini Anteriori, 27, 48122 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affitta-camere-ravenna-blu-darsena-ravenna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5605519328970872517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affitta-camere-ravenna-blu-darsena-ravenna.it.html

### 2. Albergo del Cuore
- **id:** `2441276e-afe3-4472-82f1-281ffdb61c60`
- **source:** onboarding
- **slug:** `albergo-del-cuore-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Rocca Brancaleone, 42, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-del-cuore-ravenna
- **sito:** http://www.albergodelcuore.it/
- **Google Maps:** https://maps.google.com/?cid=13678987991033629928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-del-cuore-ravenna.it.html

### 3. Amy Rooms
- **id:** `fa48e7ab-5711-472c-8a85-a568e4588ced`
- **source:** onboarding
- **slug:** `amy-rooms-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Antica Zecca, 6, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amy-rooms-ravenna
- **sito:** https://www.amyrooms.it/
- **Google Maps:** https://maps.google.com/?cid=8869887515144941325&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amy-rooms-ravenna.it.html

### 4. B&B HOTEL Ravenna
- **id:** `a05690e9-5221-46fc-be1b-8c5b9c653c57`
- **source:** onboarding
- **slug:** `b-b-hotel-ravenna-ravenna`
- **città:** Ravenna
- **indirizzo:** Viale della Lirica, 141, 48124 Ravenna RA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-ravenna-ravenna
- **sito:** https://www.hotel-bb.com/it/hotel/ravenna?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=14748426620503558208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-ravenna-ravenna.it.html

### 5. Casa Aurora
- **id:** `8a00c207-e0c3-4444-8d7d-d29b13da3bc4`
- **source:** onboarding
- **slug:** `casa-aurora-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Giuseppe Pasolini, 27, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-aurora-ravenna
- **sito:** http://www.casaurora.com/
- **Google Maps:** https://maps.google.com/?cid=8085828404809005112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-aurora-ravenna.it.html

### 6. Exclusive ApartHotel La Reunion
- **id:** `dffda49f-f349-4e76-a355-8bdd1c3308ef`
- **source:** onboarding
- **slug:** `exclusive-aparthotel-la-reunion-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Corrado Ricci, 29, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/exclusive-aparthotel-la-reunion-ravenna
- **sito:** https://www.lareunion.it/
- **Google Maps:** https://maps.google.com/?cid=13170051860268430535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/exclusive-aparthotel-la-reunion-ravenna.it.html

### 7. Hotel Bisanzio
- **id:** `cb65c82b-f69a-420e-8974-433082311d39`
- **source:** onboarding
- **slug:** `hotel-bisanzio-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Salara, 30, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bisanzio-ravenna
- **sito:** https://www.bisanziohotel.com/
- **Google Maps:** https://maps.google.com/?cid=6498110226074349425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bisanzio-ravenna.it.html

### 8. Hotel Centrale Byron
- **id:** `ea0ff7ed-d9aa-47df-bb57-d2cc4034d0ce`
- **source:** onboarding
- **slug:** `hotel-centrale-byron-ravenna`
- **città:** Ravenna
- **indirizzo:** Via IV Novembre, 14, 48122 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centrale-byron-ravenna
- **sito:** http://www.hotelsravenna.it/byron/it-IT
- **Google Maps:** https://maps.google.com/?cid=3001357879807944926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centrale-byron-ravenna.it.html

### 9. Hotel Diana
- **id:** `98ed69a6-411b-47f1-aca2-63fd1c0ec6e1`
- **source:** onboarding
- **slug:** `hotel-diana-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Girolamo Rossi, 47, 48100 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diana-ravenna
- **sito:** http://www.hoteldiana.ra.it/
- **Google Maps:** https://maps.google.com/?cid=7949655900215357953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diana-ravenna.it.html

### 10. Hotel Italia
- **id:** `4c88702b-dc53-42cc-8b22-5fcf206074d4`
- **source:** onboarding
- **slug:** `hotel-italia-ravenna`
- **città:** Ravenna
- **indirizzo:** Viale Giorgio Pallavicini, 4, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-ravenna
- **sito:** http://hotelitaliaravenna.it/
- **Google Maps:** https://maps.google.com/?cid=11270637845527440133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-ravenna.it.html

### 11. Hotel Minerva
- **id:** `81787cc2-b79d-44a6-93f5-b4feab1671e0`
- **source:** onboarding
- **slug:** `hotel-minerva-ravenna`
- **città:** Ravenna
- **indirizzo:** V.le Pier Maroncelli, 1, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-minerva-ravenna
- **sito:** http://www.hotelminervaravenna.it/
- **Google Maps:** https://maps.google.com/?cid=11208648241366973772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-minerva-ravenna.it.html

### 12. Hotel Mosaico
- **id:** `0221c00c-b3c5-4f84-94ef-8a294239df9c`
- **source:** onboarding
- **slug:** `hotel-mosaico-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Darsena, 9, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mosaico-ravenna
- **sito:** https://www.hotelmosaico.it/
- **Google Maps:** https://maps.google.com/?cid=1604403038655731310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mosaico-ravenna.it.html

### 13. Hotel NH Ravenna
- **id:** `7fd03275-c010-47a3-8be1-5312eaf681f7`
- **source:** onboarding
- **slug:** `hotel-nh-ravenna-ravenna`
- **città:** Ravenna
- **indirizzo:** Piazza Goffredo Mameli, 1, 48100 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-ravenna-ravenna
- **sito:** https://www.nh-hotels.com/en/hotel/nh-ravenna?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=5936310474801692827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-ravenna-ravenna.it.html

### 14. Hotel Palazzo Bezzi
- **id:** `73f37ce8-1cf6-4285-990b-9159a5aa09eb`
- **source:** onboarding
- **slug:** `hotel-palazzo-bezzi-ravenna`
- **città:** Ravenna
- **indirizzo:** Via di Roma, 45, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-bezzi-ravenna
- **sito:** http://www.palazzobezzi.it/
- **Google Maps:** https://maps.google.com/?cid=16399102979570538105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-bezzi-ravenna.it.html

### 15. Hotel Palazzo Galletti Abbiosi
- **id:** `5d1cf2cf-a956-43ff-b54f-ce11b8301535`
- **source:** onboarding
- **slug:** `hotel-palazzo-galletti-abbiosi-ravenna`
- **città:** Ravenna
- **indirizzo:** via di, Via di Roma, 140, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-galletti-abbiosi-ravenna
- **sito:** http://www.palazzogallettiabbiosi.it/
- **Google Maps:** https://maps.google.com/?cid=6000398679734470414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-galletti-abbiosi-ravenna.it.html

### 16. Hotel Ravenna
- **id:** `895c4447-451c-46f1-93c6-e332b1a0f93f`
- **source:** onboarding
- **slug:** `hotel-ravenna-ravenna`
- **città:** Ravenna
- **indirizzo:** V.le Pier Maroncelli, 12, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ravenna-ravenna
- **sito:** http://www.hotelravenna.ra.it/
- **Google Maps:** https://maps.google.com/?cid=13178052142353352596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ravenna-ravenna.it.html

### 17. Hotel Roma
- **id:** `57c41340-b1e9-4627-beaf-0b237866f9c4`
- **source:** onboarding
- **slug:** `hotel-roma-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Candiano, 26, 48100 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roma-ravenna
- **sito:** https://www.hotelromaravenna.com/
- **Google Maps:** https://maps.google.com/?cid=9929863407676289488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roma-ravenna.it.html

### 18. Hotel Sant'Andrea
- **id:** `0ab6b7a1-36f4-4618-a9dc-c916289dbd0b`
- **source:** onboarding
- **slug:** `hotel-sant-andrea-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Carlo Cattaneo, 33, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sant-andrea-ravenna
- **sito:** http://www.santandreahotel.com/
- **Google Maps:** https://maps.google.com/?cid=9947000683754678119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sant-andrea-ravenna.it.html

### 19. Le Tre Gemme - Luxury Rooms
- **id:** `0d4898de-c0fb-4315-b3e9-f60e269b07f0`
- **source:** onboarding
- **slug:** `le-tre-gemme-luxury-rooms-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Antica Zecca, 6, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-tre-gemme-luxury-rooms-ravenna
- **sito:** https://www.letregemme.it/
- **Google Maps:** https://maps.google.com/?cid=5967125578320388436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-tre-gemme-luxury-rooms-ravenna.it.html

### 20. Maison degli Artisti
- **id:** `a97e92e5-cf65-4293-81d7-fd17814a7c86`
- **source:** onboarding
- **slug:** `maison-degli-artisti-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Armando Diaz, 42, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-degli-artisti-ravenna
- **sito:** http://www.maisondegliartisti.it/
- **Google Maps:** https://maps.google.com/?cid=13096972512151700280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-degli-artisti-ravenna.it.html

### 21. Room & Breakfast D'Annunzio
- **id:** `d84d330d-b81a-42bb-8d9c-376eb48a7577`
- **source:** onboarding
- **slug:** `room-breakfast-d-annunzio-ravenna`
- **città:** Ravenna
- **indirizzo:** Piazza Gabriele D'Annunzio, 6/P.2, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-breakfast-d-annunzio-ravenna
- **sito:** https://ravennasuites.bookpage.io/it/properties/143456?ad=2&ch=0&sd=2025-05-28&ed=2025-05-29&page=1
- **Google Maps:** https://maps.google.com/?cid=6144822509162681645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-breakfast-d-annunzio-ravenna.it.html

### 22. Terrazza Zalamella B&B
- **id:** `b0d38441-1d61-44f0-8eca-c3a4261a4159`
- **source:** onboarding
- **slug:** `terrazza-zalamella-b-b-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Giuseppe Zalamella, 33, 48123 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazza-zalamella-b-b-ravenna
- **sito:** http://www.terrazzazalamella.it/
- **Google Maps:** https://maps.google.com/?cid=14838247930766749484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazza-zalamella-b-b-ravenna.it.html

### 23. Valentino Luxury Rooms | B&B Ravenna
- **id:** `28b944a3-e85f-4cde-ae10-c562bf87d153`
- **source:** onboarding
- **slug:** `valentino-luxury-rooms-b-b-ravenna-ravenna`
- **città:** Ravenna
- **indirizzo:** Via Antica Zecca, 6, 48121 Ravenna RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/valentino-luxury-rooms-b-b-ravenna-ravenna
- **sito:** https://www.valentinorooms.it/
- **Google Maps:** https://maps.google.com/?cid=7191784128777732706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/valentino-luxury-rooms-b-b-ravenna-ravenna.it.html

### 24. Agriturismo Casa Balata - Realmonte - Agrigento Valle dei Templi - Scala dei Turchi
- **id:** `d2e18a3d-c3c4-48b8-bb2c-a026a0af14e2`
- **source:** onboarding
- **slug:** `agriturismo-casa-balata-realmonte-agrigento-vall-chiusa-sclafani`
- **città:** Realmonte
- **indirizzo:** Contrada Rina Cannameli 57, 92010 Realmonte AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-balata-realmonte-agrigento-vall-chiusa-sclafani
- **sito:** https://www.casabalata.it/
- **Google Maps:** https://maps.google.com/?cid=15501175264440822684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-balata-realmonte-agrigento-vall-chiusa-sclafani.it.html

### 25. B&B Don Angelo Miramare
- **id:** `a9df9af8-1c6f-4754-aac9-ddc334fc6fc2`
- **source:** onboarding
- **slug:** `b-b-don-angelo-miramare-realmonte`
- **città:** Realmonte
- **indirizzo:** Via Miramare, 15, 92010 Realmonte AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-don-angelo-miramare-realmonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8310975351910074596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-don-angelo-miramare-realmonte.it.html

### 26. B&B Figli dei Fiori da Leo e Ginella
- **id:** `eab02228-a52b-4364-bd3b-6e2bba635799`
- **source:** onboarding
- **slug:** `b-b-figli-dei-fiori-da-leo-e-ginella-realmonte`
- **città:** Realmonte
- **indirizzo:** Via Stazione, 22, 92010 Realmonte AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-figli-dei-fiori-da-leo-e-ginella-realmonte
- **sito:** https://b-b-as-a-flower-child-leo-and-ginella.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=10587843176763302727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-figli-dei-fiori-da-leo-e-ginella-realmonte.it.html

### 27. B&B Mammaliturchi
- **id:** `82f0e231-65fa-4fa5-8c55-6219afa8a35d`
- **source:** onboarding
- **slug:** `b-b-mammaliturchi-realmonte`
- **città:** Realmonte
- **indirizzo:** Via Linosa, 8, 92010 Realmonte AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mammaliturchi-realmonte
- **sito:** https://bb-mammalitruchi.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=596862210082887429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mammaliturchi-realmonte.it.html

### 28. Bed and Breakfast La Torre
- **id:** `7604b15f-5552-4400-ad9f-78bae10f9551`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-torre-realmonte`
- **città:** Realmonte
- **indirizzo:** Via Pergola, 1, 92010 Realmonte AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-torre-realmonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14803799060217960869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-torre-realmonte.it.html

### 29. Villa Maria Sofia scala dei turchi Realmonte Agrigento
- **id:** `fd13f7e5-8253-41d6-8947-2c50128842bf`
- **source:** onboarding
- **slug:** `villa-maria-sofia-scala-dei-turchi-realmonte-agr-realmonte`
- **città:** Realmonte
- **indirizzo:** SP68, 169, 92010 Realmonte AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maria-sofia-scala-dei-turchi-realmonte-agr-realmonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9099562431682599237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maria-sofia-scala-dei-turchi-realmonte-agr-realmonte.it.html

### 30. Al Collio Ristorante Hotel Pizzeria
- **id:** `4adad036-c760-4611-a13e-e3d5f527af41`
- **source:** onboarding
- **slug:** `al-collio-ristorante-hotel-pizzeria-reana-del-rojale`
- **città:** Reana del Rojale
- **indirizzo:** Via Centrale, 22, 33010 Reana del Rojale UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-collio-ristorante-hotel-pizzeria-reana-del-rojale
- **sito:** https://www.alcollio.it/
- **Google Maps:** https://maps.google.com/?cid=9074640606818050116&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-collio-ristorante-hotel-pizzeria-reana-del-rojale.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 365 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Breakfast e Casa Vacanza Corleone | Cuor di Leone
- **id:** `e3b72525-d555-4418-b7b5-b6a17a6ab7d7`
- **source:** onboarding
- **slug:** `bed-breakfast-e-casa-vacanza-corleone-cuor-di-le-corleone`
- **città:** Corleone
- **indirizzo:** Via S. Aldisio, 107, 90034 Corleone PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-e-casa-vacanza-corleone-cuor-di-le-corleone
- **sito:** https://www.cuordileonecasavacanza.it/
- **Google Maps:** https://maps.google.com/?cid=12711706491700227839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-e-casa-vacanza-corleone-cuor-di-le-corleone.it.html

### 2. Corleone bed and breakfast
- **id:** `785d85f6-444a-4aa1-afbc-099fb448b196`
- **source:** onboarding
- **slug:** `corleone-bed-and-breakfast-corleone`
- **città:** Corleone
- **indirizzo:** Via Ravenna, 6, 90034 Corleone PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corleone-bed-and-breakfast-corleone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12878649463758927080&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corleone-bed-and-breakfast-corleone.it.html

### 3. Corleone Guesthouse
- **id:** `dbb6d6d6-7deb-44d1-9c68-d4d19f2d8412`
- **source:** onboarding
- **slug:** `corleone-guesthouse-corleone`
- **città:** Corleone
- **indirizzo:** Via Santa Lucia, 24, 90034 Corleone PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corleone-guesthouse-corleone
- **sito:** https://www.bella-sicilia.it/corleone-guesthouse/
- **Google Maps:** https://maps.google.com/?cid=11866181344808200154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corleone-guesthouse-corleone.it.html

### 4. DREAM CORLEONE ONE
- **id:** `7bd08b28-4974-4364-bfad-70e6becdc2ab`
- **source:** onboarding
- **slug:** `dream-corleone-one-corleone`
- **città:** Corleone
- **indirizzo:** Discesa Santa Maria, 3, 90034 Corleone PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dream-corleone-one-corleone
- **sito:** https://www.bella-sicilia.it/dream-corleone-one/
- **Google Maps:** https://maps.google.com/?cid=17844496049898243182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dream-corleone-one-corleone.it.html

### 5. Il Gattopardo Bed & Breakfast
- **id:** `956ac01d-7990-4292-bc28-86d062bf799d`
- **source:** onboarding
- **slug:** `il-gattopardo-bed-breakfast-corleone`
- **città:** Corleone
- **indirizzo:** Via Sant'Agostino, 21, 90034 Corleone PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-gattopardo-bed-breakfast-corleone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9420776876128045446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-gattopardo-bed-breakfast-corleone.it.html

### 6. L' edera
- **id:** `5332bf5f-edc6-48ad-a2f3-5ab4add42576`
- **source:** onboarding
- **slug:** `l-edera-corleone`
- **città:** Corleone
- **indirizzo:** Via Giovanni Verga, 3, 90034 Corleone PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-edera-corleone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9936070014900432187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-edera-corleone.it.html

### 7. La casa di Bia
- **id:** `3b0ff274-4407-432e-9979-900097b34a9e`
- **source:** onboarding
- **slug:** `la-casa-di-bia-corleone`
- **città:** Corleone
- **indirizzo:** Via Giuseppe Impastato, 90034 Corleone PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-bia-corleone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7560236847731524475&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-bia-corleone.it.html

### 8. Leon d'Oro Corleone
- **id:** `f6d4593b-ce1d-4183-a0b4-34595d5ea969`
- **source:** onboarding
- **slug:** `leon-d-oro-corleone-corleone`
- **città:** Corleone
- **indirizzo:** Via Madre Teresa Cortimiglia, 2, 90034 Corleone PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leon-d-oro-corleone-corleone
- **sito:** http://www.leondorocorleone.it/
- **Google Maps:** https://maps.google.com/?cid=11975601245121984924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leon-d-oro-corleone-corleone.it.html

### 9. Sicilian Charm House in Sambuca
- **id:** `58fa83cb-04ae-45f6-a706-701b54f4e0be`
- **source:** onboarding
- **slug:** `sicilian-charm-house-in-sambuca-corleone`
- **città:** Corleone
- **indirizzo:** Via Astrologo, 11, 92017 Sambuca di Sicilia AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sicilian-charm-house-in-sambuca-corleone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1236081350568329164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sicilian-charm-house-in-sambuca-corleone.it.html

### 10. Agriturismo CuoreLieto del Cilento
- **id:** `52b4714e-1d06-4958-9bd5-0d7907a5f192`
- **source:** onboarding
- **slug:** `agriturismo-cuorelieto-del-cilento-corleto-monforte`
- **città:** Corleto Monforte
- **indirizzo:** Località Cerabona Strada Provinciale 12/c, snc, 84020 Corleto Monforte SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cuorelieto-del-cilento-corleto-monforte
- **sito:** http://agriturismo-cuorelieto-del-cilento.com.es/
- **Google Maps:** https://maps.google.com/?cid=8330219276973251863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cuorelieto-del-cilento-corleto-monforte.it.html

### 11. B&B O' Stiavucco
- **id:** `e382910b-6add-46dc-8880-d32bba11db9c`
- **source:** onboarding
- **slug:** `b-b-o-stiavucco-corleto-monforte`
- **città:** Corleto Monforte
- **indirizzo:** Via S. Teodoro, 69, 84020 Corleto Monforte SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-o-stiavucco-corleto-monforte
- **sito:** https://www.stiavucco.it/
- **Google Maps:** https://maps.google.com/?cid=14098939407219579191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-o-stiavucco-corleto-monforte.it.html

### 12. B&B Villa Le Arcate
- **id:** `d557d716-9366-428c-a8de-ec7a63713638`
- **source:** onboarding
- **slug:** `b-b-villa-le-arcate-accettura`
- **città:** Corleto Perticara
- **indirizzo:** Via Luigi Einaudi, 15, 85012 Corleto Perticara PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-le-arcate-accettura
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8610583903907578971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-le-arcate-accettura.it.html

### 13. Convil Hotel
- **id:** `30097e73-0292-4c35-a021-85f4cc794a67`
- **source:** onboarding
- **slug:** `convil-hotel-accettura`
- **città:** Corleto Perticara
- **indirizzo:** Localita' Conche, 85012 Corleto Perticara PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/convil-hotel-accettura
- **sito:** https://www.convilhotel.it/
- **Google Maps:** https://maps.google.com/?cid=8114482733678819074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/convil-hotel-accettura.it.html

### 14. Priore
- **id:** `b8485b8c-9e23-47ec-ad79-8fb9fdc40bbd`
- **source:** onboarding
- **slug:** `priore-aliano`
- **città:** Corleto Perticara
- **indirizzo:** Via Zanardelli, 2, 85012 Corleto Perticara PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/priore-aliano
- **sito:** https://priore.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=17804155671663924596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/priore-aliano.it.html

### 15. B&B De I Bravi - Charming guest house
- **id:** `3d6ef00b-eafc-42e9-bf92-4cbf3a8882c9`
- **source:** onboarding
- **slug:** `b-b-de-i-bravi-charming-guest-house-cormano`
- **città:** Cormano
- **indirizzo:** V. Angelo Bizzozero, 1F, 20032 Cormano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-de-i-bravi-charming-guest-house-cormano
- **sito:** http://www.bnbmilano.it/
- **Google Maps:** https://maps.google.com/?cid=14158181073194620913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-de-i-bravi-charming-guest-house-cormano.it.html

### 16. B&b La Corte di Brusuglio
- **id:** `83d91587-a09a-4711-a9ed-3b3e41482b28`
- **source:** onboarding
- **slug:** `b-b-la-corte-di-brusuglio-cormano`
- **città:** Cormano
- **indirizzo:** Via Renzo Villa, 3, 20032 Cormano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-di-brusuglio-cormano
- **sito:** https://www.hotels-italiano.com/bb-la-corte-di-brusuglio/
- **Google Maps:** https://maps.google.com/?cid=7864183957421184291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-di-brusuglio-cormano.it.html

### 17. Michelangelo Apartments
- **id:** `c7e3d329-080c-4e15-9968-3b2e99327441`
- **source:** onboarding
- **slug:** `michelangelo-apartments-cormano`
- **città:** Cormano
- **indirizzo:** Via IV Novembre, 27, 20032 Cormano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/michelangelo-apartments-cormano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18366845052564798888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/michelangelo-apartments-cormano.it.html

### 18. Villa Felcaro - Relais, Lodge & Restaurant
- **id:** `2b8bc48f-3614-4aed-b7c2-de029638d5e3`
- **source:** onboarding
- **slug:** `villa-felcaro-relais-lodge-restaurant-bagnaria-arsa`
- **città:** Cormons
- **indirizzo:** Via S. Giovanni, 45, 34071 Cormons GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-felcaro-relais-lodge-restaurant-bagnaria-arsa
- **sito:** http://www.hotelfelcaro.it/
- **Google Maps:** https://maps.google.com/?cid=1043385244407913163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-felcaro-relais-lodge-restaurant-bagnaria-arsa.it.html

### 19. Villa Rosi Affittacamere
- **id:** `68e1a9dd-2ce9-45cb-a6f5-7f7041bac74f`
- **source:** onboarding
- **slug:** `villa-rosi-affittacamere-cormons`
- **città:** Cormons
- **indirizzo:** Via Risorgimento, 2, 34071 Cormons GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-rosi-affittacamere-cormons
- **sito:** http://www.villarosi.allafilanda.com/
- **Google Maps:** https://maps.google.com/?cid=325849647506876466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-rosi-affittacamere-cormons.it.html

### 20. Antica Locanda Roncaglia
- **id:** `9f91e028-1a4a-4f8c-9d63-3984bdd5481e`
- **source:** onboarding
- **slug:** `antica-locanda-roncaglia-corna-imagna`
- **città:** Corna Imagna
- **indirizzo:** Via Roncaglia, 21, 24030 Corna Imagna BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-locanda-roncaglia-corna-imagna
- **sito:** https://www.instagram.com/locandaroncaglia
- **Google Maps:** https://maps.google.com/?cid=16658252594112356138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-locanda-roncaglia-corna-imagna.it.html

### 21. B&B I Due Leoni
- **id:** `a702fba1-93f1-430f-9fea-18cbd0e1ce66`
- **source:** onboarding
- **slug:** `b-b-i-due-leoni-cornaredo`
- **città:** Cornaredo
- **indirizzo:** Via Filanda, 10, 20007 Cornaredo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-due-leoni-cornaredo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2733153887003081694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-due-leoni-cornaredo.it.html

### 22. B&B Villa Milano
- **id:** `25054803-585a-4265-a929-fb3cccff806f`
- **source:** onboarding
- **slug:** `b-b-villa-milano-cornaredo`
- **città:** Cornaredo
- **indirizzo:** Via Ghisolfa, 48, 20010 Cornaredo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-milano-cornaredo
- **sito:** https://rhospitality.bookpage.io/it
- **Google Maps:** https://maps.google.com/?cid=3073399379180548387&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-milano-cornaredo.it.html

### 23. Hotel Peralba Cornaredo
- **id:** `18ab9cd4-f8b7-4713-aac1-93a099a34079`
- **source:** onboarding
- **slug:** `hotel-peralba-cornaredo-cornaredo`
- **città:** Cornaredo
- **indirizzo:** Via Giacomo Matteotti, 18, 20007 Cornaredo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-peralba-cornaredo-cornaredo
- **sito:** http://www.hotelperalba.com/
- **Google Maps:** https://maps.google.com/?cid=2413092059061204635&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-peralba-cornaredo-cornaredo.it.html

### 24. Living Hotel Milano
- **id:** `edc7076b-5eb6-4de1-b23d-d357ba032dba`
- **source:** onboarding
- **slug:** `living-hotel-milano-cornaredo`
- **città:** Cornaredo
- **indirizzo:** Via Giacomo Matteotti, 18, 20010 Cornaredo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/living-hotel-milano-cornaredo
- **sito:** https://www.mylivinghotel.com/
- **Google Maps:** https://maps.google.com/?cid=9749651557076401138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/living-hotel-milano-cornaredo.it.html

### 25. La Corte Guesthouse - Appartamento con Giardino privato
- **id:** `f662e321-f4db-4ff1-a083-b05791526375`
- **source:** onboarding
- **slug:** `la-corte-guesthouse-appartamento-con-giardino-pr-cornate-d-adda`
- **città:** Cornate d'Adda
- **indirizzo:** Via Giacomo Matteotti, 20872 Cornate d'Adda MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-guesthouse-appartamento-con-giardino-pr-cornate-d-adda
- **sito:** https://www.lacorteguesthouse.com/
- **Google Maps:** https://maps.google.com/?cid=8626920483622868298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-guesthouse-appartamento-con-giardino-pr-cornate-d-adda.it.html

### 26. Casalloro
- **id:** `712461a4-c7d8-4896-8782-122ef6d34088`
- **source:** onboarding
- **slug:** `casalloro-cornedo-vicentino`
- **città:** Cornedo Vicentino
- **indirizzo:** Via Nanti, 10, 36073 Cornedo Vicentino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casalloro-cornedo-vicentino
- **sito:** https://www.casalloro.com/
- **Google Maps:** https://maps.google.com/?cid=3298247965719186687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casalloro-cornedo-vicentino.it.html

### 27. Masari Alla Casa Rossa
- **id:** `8d2a2a52-2cc2-45ae-8bec-6025de60597a`
- **source:** onboarding
- **slug:** `masari-alla-casa-rossa-cornedo-vicentino`
- **città:** Cornedo Vicentino
- **indirizzo:** Via Spesse 5 (Impostare come tappa intermedia, e poi proseguire verso la nostra sede, Via Grigio, 36070 Cornedo Vicentino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masari-alla-casa-rossa-cornedo-vicentino
- **sito:** http://www.masari.it/
- **Google Maps:** https://maps.google.com/?cid=13768658967749415220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masari-alla-casa-rossa-cornedo-vicentino.it.html

### 28. Cascina Sesmones Hotel & Restaurant
- **id:** `e8e4db17-cc83-420b-a60b-f2cc13b94b5a`
- **source:** onboarding
- **slug:** `cascina-sesmones-hotel-restaurant-cornegliano-laudense`
- **città:** Cornegliano Laudense
- **indirizzo:** Cascina Sesmones, 26854 Cornegliano Laudense LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-sesmones-hotel-restaurant-cornegliano-laudense
- **sito:** https://cascinasesmones.it/
- **Google Maps:** https://maps.google.com/?cid=3397184883038590278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-sesmones-hotel-restaurant-cornegliano-laudense.it.html

### 29. Albergo Trattoria Ghirardini
- **id:** `5915f766-d908-4ea1-ade0-79c353af34cc`
- **source:** onboarding
- **slug:** `albergo-trattoria-ghirardini-corniglio`
- **città:** Corniglio
- **indirizzo:** Località Bosco, 106, 43021 Corniglio PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-trattoria-ghirardini-corniglio
- **sito:** https://albergoristoranteghirardini.it/
- **Google Maps:** https://maps.google.com/?cid=8362709707127874108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-trattoria-ghirardini-corniglio.it.html

### 30. Albergo Hotel Rose e Crown
- **id:** `2eceda15-f145-4c2f-bd19-45ce18a197a8`
- **source:** onboarding
- **slug:** `albergo-hotel-rose-e-crown-correggio`
- **città:** Correggio
- **indirizzo:** Via Fosdondo, 80, 42015 Correggio RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-rose-e-crown-correggio
- **sito:** https://hotelrosecrown.it/
- **Google Maps:** https://maps.google.com/?cid=769837249339957457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-rose-e-crown-correggio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

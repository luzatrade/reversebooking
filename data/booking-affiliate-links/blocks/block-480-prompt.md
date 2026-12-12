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

## Batch 480 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel New Garden
- **id:** `a91a3fc6-0f2c-49bd-b33b-5ee18b01ffb6`
- **source:** onboarding
- **slug:** `hotel-new-garden-nago-torbole`
- **città:** Nago-Torbole
- **indirizzo:** Via Giacomo Matteotti, 100, 38069 Nago-Torbole TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-new-garden-nago-torbole
- **sito:** http://www.hotelnewgarden.it/
- **Google Maps:** https://maps.google.com/?cid=9359745733192812814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-new-garden-nago-torbole.it.html

### 2. Hotel Vela
- **id:** `be717f97-8635-42cb-9bdd-bdaaaef91695`
- **source:** onboarding
- **slug:** `hotel-vela-nago-torbole`
- **città:** Nago-Torbole
- **indirizzo:** Via Str. Granda, 2, 38062 Nago-Torbole TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vela-nago-torbole
- **sito:** https://www.lavelahoteltorbole.it/
- **Google Maps:** https://maps.google.com/?cid=9089830017571462671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vela-nago-torbole.it.html

### 3. Hotel Villa Magnolia, hotel Torbole am Gardasee
- **id:** `7ec70571-a177-4a2f-91b3-38fb3fbe34d5`
- **source:** onboarding
- **slug:** `hotel-villa-magnolia-hotel-torbole-am-gardasee-nago-torbole`
- **città:** Nago-Torbole
- **indirizzo:** Via della Lòva, 8, 38069 Nago-Torbole TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-magnolia-hotel-torbole-am-gardasee-nago-torbole
- **sito:** http://www.hotelvillamagnolia.it/
- **Google Maps:** https://maps.google.com/?cid=13743714950944196080&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-magnolia-hotel-torbole-am-gardasee-nago-torbole.it.html

### 4. Ristorante Pizzeria Lake Hotel Benaco Torbole sul Garda
- **id:** `5c7912c6-88a7-4c30-bd25-a596c7d7ba42`
- **source:** onboarding
- **slug:** `ristorante-pizzeria-lake-hotel-benaco-torbole-su-nago-torbole`
- **città:** Nago-Torbole
- **indirizzo:** Via Benaco, 35, 38069 Nago-Torbole TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-pizzeria-lake-hotel-benaco-torbole-su-nago-torbole
- **sito:** http://www.onbenaco.com/
- **Google Maps:** https://maps.google.com/?cid=11770461009473261746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-pizzeria-lake-hotel-benaco-torbole-su-nago-torbole.it.html

### 5. B&B Bagolari
- **id:** `e7efc41a-e306-482b-a6dd-3608e599c7ef`
- **source:** onboarding
- **slug:** `b-b-bagolari-nanto`
- **città:** Nanto
- **indirizzo:** Via dei Pilastri, 5, 36024 Nanto VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bagolari-nanto
- **sito:** https://bagolaribnb.com/
- **Google Maps:** https://maps.google.com/?cid=9785489167308826038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bagolari-nanto.it.html

### 6. Agriturismo Antica Masseria Fioretti
- **id:** `9deea1b2-132a-46f0-a4f0-3508650a01e3`
- **source:** onboarding
- **slug:** `agriturismo-antica-masseria-fioretti-napoli`
- **città:** Napoli
- **indirizzo:** V. Tirone, 13, 80145 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-antica-masseria-fioretti-napoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4169743665506759406&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-antica-masseria-fioretti-napoli.it.html

### 7. Agriturismo Balestrieri
- **id:** `c254d95a-2bc0-4022-a867-46b7debe5267`
- **source:** onboarding
- **slug:** `agriturismo-balestrieri-napoli`
- **città:** Napoli
- **indirizzo:** Via Parroco Giustino Russolillo, 110, 80126 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-balestrieri-napoli
- **sito:** https://agriturismobalestrieri.eatbu.com/?lang=it
- **Google Maps:** https://maps.google.com/?cid=12429031499819781782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-balestrieri-napoli.it.html

### 8. Alcaprì Suite Napoli
- **id:** `5a81d2fe-7838-467b-9726-d77185949c20`
- **source:** onboarding
- **slug:** `alcapri-suite-napoli-napoli`
- **città:** Napoli
- **indirizzo:** Via Luigi Palmieri, 29, 80133 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alcapri-suite-napoli-napoli
- **sito:** https://wa.me/393341697711
- **Google Maps:** https://maps.google.com/?cid=16431064130820462240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alcapri-suite-napoli-napoli.it.html

### 9. Altea Royale - B&B Napoli - Hotel Napoli - Bed and Breakfast Napoli Centro
- **id:** `2730a589-f007-4dec-a251-c8af0b04acdb`
- **source:** onboarding
- **slug:** `altea-royale-b-b-napoli-hotel-napoli-bed-and-bre-napoli`
- **città:** Napoli
- **indirizzo:** Via Postica Maddalena, 43 g, 80139 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/altea-royale-b-b-napoli-hotel-napoli-bed-and-bre-napoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12095725670236512839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/altea-royale-b-b-napoli-hotel-napoli-bed-and-bre-napoli.it.html

### 10. Art Street Hotel
- **id:** `428ff49c-11a8-4b62-84a4-baca369ecde0`
- **source:** onboarding
- **slug:** `art-street-hotel-napoli`
- **città:** Napoli
- **indirizzo:** Via Cesare Rosaroll, 6, 80139 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/art-street-hotel-napoli
- **sito:** http://www.artstreethotel.it/
- **Google Maps:** https://maps.google.com/?cid=13052626291026097128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/art-street-hotel-napoli.it.html

### 11. Atlantic Ostello B&B
- **id:** `f29780fb-3940-4045-abb8-4526af2089ef`
- **source:** onboarding
- **slug:** `atlantic-ostello-b-b-napoli`
- **città:** Napoli
- **indirizzo:** Via Genova, 63, 80143 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/atlantic-ostello-b-b-napoli
- **sito:** https://roomchooser.eu/atlantic-ostello-bb-napoli
- **Google Maps:** https://maps.google.com/?cid=16351993304388825751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/atlantic-ostello-b-b-napoli.it.html

### 12. AuRoom Luxury Accommodation
- **id:** `2a418f44-b3ba-40ed-a8e5-9f279d1d0cd7`
- **source:** onboarding
- **slug:** `auroom-luxury-accommodation-napoli`
- **città:** Napoli
- **indirizzo:** Via Alessandro Poerio, 14, 80139 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/auroom-luxury-accommodation-napoli
- **sito:** https://au-room.it/
- **Google Maps:** https://maps.google.com/?cid=1687916584406270875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/auroom-luxury-accommodation-napoli.it.html

### 13. B&B Antica Capri
- **id:** `f923a21b-4f9b-4371-8bab-5fdc38bef227`
- **source:** onboarding
- **slug:** `b-b-antica-capri-napoli`
- **città:** Napoli
- **indirizzo:** Via Speranzella, 109, 80132 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antica-capri-napoli
- **sito:** http://www.bbanticacapri.it/
- **Google Maps:** https://maps.google.com/?cid=4952915629954450208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antica-capri-napoli.it.html

### 14. B&B Caesar
- **id:** `5a8013d9-ec18-4298-8846-2e11617ec2f8`
- **source:** onboarding
- **slug:** `b-b-caesar-cesar`
- **città:** Napoli
- **indirizzo:** P.za Nicola Amore, 14, 80138 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-caesar-cesar
- **sito:** https://sites.google.com/view/caesar-napoli/
- **Google Maps:** https://maps.google.com/?cid=702301725234255596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-caesar-cesar.it.html

### 15. B&B Del Corso
- **id:** `6c1035db-b4a9-4e06-bee5-339d38c16d10`
- **source:** onboarding
- **slug:** `b-b-del-corso-napoli`
- **città:** Napoli
- **indirizzo:** Corso Giuseppe Garibaldi, 340C, 80139 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-corso-napoli
- **sito:** https://www.bnbnapoli.it/
- **Google Maps:** https://maps.google.com/?cid=17687875789271740314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-corso-napoli.it.html

### 16. B&B Firenze 32
- **id:** `68122496-f5e7-42ca-99ca-beb96a091a37`
- **source:** onboarding
- **slug:** `b-b-firenze-32-napoli`
- **città:** Napoli
- **indirizzo:** Via Firenze, 32, 80142 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-firenze-32-napoli
- **sito:** http://www.bbfirenze32.it/
- **Google Maps:** https://maps.google.com/?cid=10760371818867092834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-firenze-32-napoli.it.html

### 17. B&B HOTEL Napoli
- **id:** `7d8567e7-f655-4d59-89c7-37c4365a8aad`
- **source:** onboarding
- **slug:** `b-b-hotel-napoli-napoli`
- **città:** Napoli
- **indirizzo:** P.za Giuseppe Garibaldi, 32, 80142 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-napoli-napoli
- **sito:** https://www.hotel-bb.com/it/hotel/napoli?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=6267316100462397825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-napoli-napoli.it.html

### 18. B&B MAGEVA
- **id:** `9f33a841-ee6f-4df1-86d7-6b945593d8ba`
- **source:** onboarding
- **slug:** `b-b-mageva-napoli`
- **città:** Napoli
- **indirizzo:** Via Mianella, 25, 80145 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mageva-napoli
- **sito:** https://bb-mageva.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=10324072820963732244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mageva-napoli.it.html

### 19. B&B S Home
- **id:** `14faddd5-f829-4fd0-a1e1-8c358b29991d`
- **source:** onboarding
- **slug:** `b-b-s-home-napoli`
- **città:** Napoli
- **indirizzo:** via Provinciale delle Brecce, 88, 80147 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-s-home-napoli
- **sito:** https://www.bebshomenapoli.com/
- **Google Maps:** https://maps.google.com/?cid=12754792217081612840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-s-home-napoli.it.html

### 20. B&B Vico Grande
- **id:** `e31768eb-3f45-4a89-9455-6e249f4a4a7b`
- **source:** onboarding
- **slug:** `b-b-vico-grande-napoli`
- **città:** Napoli
- **indirizzo:** Vico Grande, 18, 80139 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vico-grande-napoli
- **sito:** http://www.vicograndenapoli.it/
- **Google Maps:** https://maps.google.com/?cid=9491185362850194240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vico-grande-napoli.it.html

### 21. Barbato
- **id:** `7fac8fa8-4028-441a-acbe-dc3c29fcb128`
- **source:** onboarding
- **slug:** `barbato-napoli`
- **città:** Napoli
- **indirizzo:** Corso Secondigliano, 498/500, 80144 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/barbato-napoli
- **sito:** https://direct-book.com/properties/hotelbarbatodirect
- **Google Maps:** https://maps.google.com/?cid=286690833826842788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/barbato-napoli.it.html

### 22. Bed & Breakfast 248
- **id:** `71358639-f3f7-4b0a-ad5f-d68fc2d5a61a`
- **source:** onboarding
- **slug:** `bed-breakfast-248-napoli`
- **città:** Napoli
- **indirizzo:** C.so Umberto I, 248, 80138 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-248-napoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3715033454126707372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-248-napoli.it.html

### 23. Bed & Breakfast FReBI's Home
- **id:** `3a3b5b6e-4f5f-4384-b0f6-5d409a5bd4a6`
- **source:** onboarding
- **slug:** `bed-breakfast-frebi-s-home-napoli`
- **città:** Napoli
- **indirizzo:** Via Casanova, 47, 80143 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-frebi-s-home-napoli
- **sito:** https://www.frebishome.it/
- **Google Maps:** https://maps.google.com/?cid=15049757123564845086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-frebi-s-home-napoli.it.html

### 24. Bed And Breakfast Napoli
- **id:** `e5b0d1f2-e9a7-4129-84b3-27e30938cd23`
- **source:** onboarding
- **slug:** `bed-and-breakfast-napoli-napoli`
- **città:** Napoli
- **indirizzo:** P.za Giuseppe Garibaldi, 39, 80142 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-napoli-napoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14082234730757996473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-napoli-napoli.it.html

### 25. Bed and Breakfast Napoli Plebiscito
- **id:** `882c05dd-01d0-4170-bcae-e6a8bd5eeaa0`
- **source:** onboarding
- **slug:** `bed-and-breakfast-napoli-plebiscito-napoli`
- **città:** Napoli
- **indirizzo:** Via Chiaia, 216/2º piano, 80121 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-napoli-plebiscito-napoli
- **sito:** https://www.bed-and-breakfast.it/it/campania/bb-napoli-plebiscito/51629
- **Google Maps:** https://maps.google.com/?cid=4020445125031185867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-napoli-plebiscito-napoli.it.html

### 26. Best Western Hotel Plaza
- **id:** `c4760d3a-6ddc-496b-ae7a-3049e6a810cc`
- **source:** onboarding
- **slug:** `best-western-hotel-plaza-napoli`
- **città:** Napoli
- **indirizzo:** P.za Principe Umberto, I, 23, 80142 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-plaza-napoli
- **sito:** https://www.bestwestern.com/it_IT/book/hotel-details.98247.html?iata=00171880&ssob=BLBWI0004G&cid=BLBWI0004G:google:gmb:98247
- **Google Maps:** https://maps.google.com/?cid=10602639133998155246&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-plaza-napoli.it.html

### 27. Buono Hotel
- **id:** `8ce84831-10f6-446a-8b68-7e4cbe6af739`
- **source:** onboarding
- **slug:** `buono-hotel-napoli`
- **città:** Napoli
- **indirizzo:** Via Nuova Poggioreale, 158/G, 80143 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/buono-hotel-napoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3677535104014619262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/buono-hotel-napoli.it.html

### 28. CammaRoomì
- **id:** `937a91fe-8b69-4f9e-9508-72cc7643f731`
- **source:** onboarding
- **slug:** `cammaroomi-napoli`
- **città:** Napoli
- **indirizzo:** Corso Arnaldo Lucci, 157/1° piano, 80142 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cammaroomi-napoli
- **sito:** https://cammaroomi.it/
- **Google Maps:** https://maps.google.com/?cid=2746057883064906046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cammaroomi-napoli.it.html

### 29. CaraFe'&CaraSpe' BB NAPOLI
- **id:** `9b5a5bf6-06c0-471f-a502-bb03694855a7`
- **source:** onboarding
- **slug:** `carafe-caraspe-bb-napoli-napoli`
- **città:** Napoli
- **indirizzo:** Via Silvio Spaventa, n. 42/4 piano, 80142 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carafe-caraspe-bb-napoli-napoli
- **sito:** https://m.facebook.com/CaraFe.CaraSpe.BB/
- **Google Maps:** https://maps.google.com/?cid=17669874825070576796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carafe-caraspe-bb-napoli-napoli.it.html

### 30. Culture Hotel Centro Storico
- **id:** `e27c01eb-12a9-4c12-a39c-35ed1b929ec1`
- **source:** onboarding
- **slug:** `culture-hotel-centro-storico-napoli`
- **città:** Napoli
- **indirizzo:** Via Monteoliveto, 15, 80134 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/culture-hotel-centro-storico-napoli
- **sito:** http://centrostorico.culturehotel.it/
- **Google Maps:** https://maps.google.com/?cid=15630575275678569785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/culture-hotel-centro-storico-napoli.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

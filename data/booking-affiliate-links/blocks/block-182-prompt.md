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

## Batch 182 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Cristina Rossi Bed and Breakfast
- **id:** `9fa27251-038f-428f-8b03-818e4b271b5f`
- **source:** onboarding
- **slug:** `cristina-rossi-bed-and-breakfast-bologna`
- **città:** Bologna
- **indirizzo:** Via di Porta di Castello, 6, 40121 Bologna BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cristina-rossi-bed-and-breakfast-bologna
- **sito:** http://www.cristinarossi.it/
- **Google Maps:** https://maps.google.com/?cid=2383413131570950938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cristina-rossi-bed-and-breakfast-bologna.it.html

### 2. Design Club Collection
- **id:** `c0d46d8e-7b9b-4a01-8021-54cf60926bf3`
- **source:** onboarding
- **slug:** `design-club-collection-bologna`
- **città:** Bologna
- **indirizzo:** Via Nazario Sauro, 25, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/design-club-collection-bologna
- **sito:** https://designclubcollection.com/
- **Google Maps:** https://maps.google.com/?cid=11176046829616456522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/design-club-collection-bologna.it.html

### 3. Elizabeth Lifestyle Hotel
- **id:** `0c385312-33cd-46a4-a99b-74d00fad2820`
- **source:** onboarding
- **slug:** `elizabeth-lifestyle-hotel-bologna`
- **città:** Bologna
- **indirizzo:** Via Ferrarese, 161, 40128 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elizabeth-lifestyle-hotel-bologna
- **sito:** https://www.elhbologna.com/
- **Google Maps:** https://maps.google.com/?cid=2653553430417906762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elizabeth-lifestyle-hotel-bologna.it.html

### 4. Falegnami Suites - BolognaRooms
- **id:** `30a6e1da-b534-43b0-9afc-21b3c3507785`
- **source:** onboarding
- **slug:** `falegnami-suites-bolognarooms-bologna`
- **città:** Bologna
- **indirizzo:** Via de' Falegnami, 16, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/falegnami-suites-bolognarooms-bologna
- **sito:** https://www.bolognarooms.com/
- **Google Maps:** https://maps.google.com/?cid=469848667380224895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/falegnami-suites-bolognarooms-bologna.it.html

### 5. Galliera Residence B&B
- **id:** `65be1b98-5732-4a9b-8c2c-ab1277b96fe1`
- **source:** onboarding
- **slug:** `galliera-residence-b-b-bologna`
- **città:** Bologna
- **indirizzo:** Via Galliera, 64, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/galliera-residence-b-b-bologna
- **sito:** https://www.gallieraresidence.it/
- **Google Maps:** https://maps.google.com/?cid=16123221810341688009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/galliera-residence-b-b-bologna.it.html

### 6. Good Morning Bologna - Marsala R&B
- **id:** `34e28fbf-30e2-4259-8d58-53ac896facbe`
- **source:** onboarding
- **slug:** `good-morning-bologna-marsala-r-b-bologna`
- **città:** Bologna
- **indirizzo:** Via Marsala, 20/2, 40126 Bologna BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/good-morning-bologna-marsala-r-b-bologna
- **sito:** http://www.goodmorningbologna.com/
- **Google Maps:** https://maps.google.com/?cid=6047939072531586508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/good-morning-bologna-marsala-r-b-bologna.it.html

### 7. Grand Hotel Majestic "già Baglioni"
- **id:** `bdd654a2-e215-4f44-a1ee-10fdb4b6b026`
- **source:** onboarding
- **slug:** `grand-hotel-majestic-gia-baglioni-bologna-2`
- **città:** Bologna
- **indirizzo:** Via dell'Indipendenza, 8, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-majestic-gia-baglioni-bologna-2
- **sito:** http://grandhotelmajestic.duetorrihotels.com/
- **Google Maps:** https://maps.google.com/?cid=828775728366035421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-majestic-gia-baglioni-bologna-2.it.html

### 8. Grand Hotel Majestic già Baglioni
- **id:** `407fdf6a-8cb2-4a45-876a-0719d1143a8b`
- **source:** onboarding
- **slug:** `grand-hotel-majestic-gia-baglioni-bologna`
- **città:** Bologna
- **indirizzo:** Via dell'Indipendenza 8, 40121 Bologna (BO), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-majestic-gia-baglioni-bologna
- **sito:** https://www.grandhotelmajestic.duetorrihotels.com/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Grand%20Hotel%20Majestic%20gi%C3%A0%20Baglioni%20Via%20dell'Indipendenza%208%2C%2040121%20Bologna%20(BO)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-majestic-gia-baglioni-bologna.it.html

### 9. Gregorini Bingham - Art Luxury Suites
- **id:** `7b7d9c8d-4a24-42c8-b5f5-edf62b6e5be5`
- **source:** onboarding
- **slug:** `gregorini-bingham-art-luxury-suites-bologna`
- **città:** Bologna
- **indirizzo:** Palazzo Gregorini-Bingham, Via Barberia, 32, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gregorini-bingham-art-luxury-suites-bologna
- **sito:** https://www.gregorinibingham.com/
- **Google Maps:** https://maps.google.com/?cid=12908550835029014651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gregorini-bingham-art-luxury-suites-bologna.it.html

### 10. Hotel Accademia
- **id:** `ac831cb1-5435-4ed2-bcd6-2ab2779877f0`
- **source:** onboarding
- **slug:** `hotel-accademia-bologna`
- **città:** Bologna
- **indirizzo:** Via delle Belle Arti, 6, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-accademia-bologna
- **sito:** http://www.hotelaccademia.com/
- **Google Maps:** https://maps.google.com/?cid=10605178284116004064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-accademia-bologna.it.html

### 11. Hotel Astor
- **id:** `7044ad2e-7199-41f8-82d0-84e2dbcdd891`
- **source:** onboarding
- **slug:** `hotel-astor-bologna`
- **città:** Bologna
- **indirizzo:** Via Aristotile Fioravanti, 42/2, 40129 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-astor-bologna
- **sito:** https://www.astor-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=6040423216822665894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-astor-bologna.it.html

### 12. Hotel Atlantic Bologna
- **id:** `9d8f0176-ca7a-4640-b7c7-e9bd649a8566`
- **source:** onboarding
- **slug:** `hotel-atlantic-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Via Galliera, 46, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-atlantic-bologna-bologna
- **sito:** http://www.hotelatlanticbologna.it/
- **Google Maps:** https://maps.google.com/?cid=5604777303761817194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-atlantic-bologna-bologna.it.html

### 13. Hotel Blumen Collection by GSA Hotels
- **id:** `68f691eb-fadf-4adb-a1c0-b1e5acde9f53`
- **source:** onboarding
- **slug:** `hotel-blumen-collection-by-gsa-hotels-bologna`
- **città:** Bologna
- **indirizzo:** Via Mazzini, 45/C, 40137 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-blumen-collection-by-gsa-hotels-bologna
- **sito:** https://www.hotelblumen.it/
- **Google Maps:** https://maps.google.com/?cid=15388732412194511142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-blumen-collection-by-gsa-hotels-bologna.it.html

### 14. Hotel Cavour
- **id:** `8a04e3ee-31f1-4fd2-a3b0-a1a0d8885bd8`
- **source:** onboarding
- **slug:** `hotel-cavour-bologna`
- **città:** Bologna
- **indirizzo:** Via Goito, 4, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cavour-bologna
- **sito:** http://www.cavour-hotel.com/
- **Google Maps:** https://maps.google.com/?cid=12046181748158502056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cavour-bologna.it.html

### 15. Hotel Corona d'Oro 1890
- **id:** `32efd075-6a02-40b9-9f3c-2f08b39d51ea`
- **source:** onboarding
- **slug:** `hotel-corona-d-oro-1890-bologna`
- **città:** Bologna
- **indirizzo:** Via Guglielmo Oberdan, 12, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corona-d-oro-1890-bologna
- **sito:** https://www.hco.it/it
- **Google Maps:** https://maps.google.com/?cid=13821159387654271462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corona-d-oro-1890-bologna.it.html

### 16. Hotel del Borgo
- **id:** `ea4fb7f9-89b2-40f9-afdb-7888d7c5fabf`
- **source:** onboarding
- **slug:** `hotel-del-borgo-bologna`
- **città:** Bologna
- **indirizzo:** V. Marco Emilio Lepido, 195, 40132 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-borgo-bologna
- **sito:** http://www.hoteldelborgo.it/
- **Google Maps:** https://maps.google.com/?cid=16963123464809663357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-borgo-bologna.it.html

### 17. Hotel Donatello
- **id:** `4a46ae6d-0484-43c9-b3af-829764c5a004`
- **source:** onboarding
- **slug:** `hotel-donatello-bologna`
- **città:** Bologna
- **indirizzo:** Via dell'Indipendenza, 65, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-donatello-bologna
- **sito:** http://www.hoteldonatello.com/
- **Google Maps:** https://maps.google.com/?cid=935621156806449493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-donatello-bologna.it.html

### 18. Hotel Giardinetto Al Sant’Orsola
- **id:** `b33dfc52-3773-480a-8c74-d8e5c8c7b371`
- **source:** onboarding
- **slug:** `hotel-giardinetto-al-sant-orsola-bologna`
- **città:** Bologna
- **indirizzo:** Via Giuseppe Massarenti, 76, 40138 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardinetto-al-sant-orsola-bologna
- **sito:** http://www.hotelgiardinetto-bo.com/
- **Google Maps:** https://maps.google.com/?cid=5228767322714513512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardinetto-al-sant-orsola-bologna.it.html

### 19. Hotel Holiday
- **id:** `e086fd51-6dde-4e0a-a576-b856d2eccc05`
- **source:** onboarding
- **slug:** `hotel-holiday-bologna`
- **città:** Bologna
- **indirizzo:** Via Bertiera, 13, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-holiday-bologna
- **sito:** https://www.hotelholiday-bo.com/
- **Google Maps:** https://maps.google.com/?cid=15095013743814486996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-holiday-bologna.it.html

### 20. Hotel I Portici
- **id:** `af0a4cec-374a-48f0-b903-3a797495b502`
- **source:** onboarding
- **slug:** `hotel-i-portici-calderara-di-reno`
- **città:** Bologna
- **indirizzo:** Via dell'Indipendenza, 69, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-i-portici-calderara-di-reno
- **sito:** https://www.iporticihotel.com/
- **Google Maps:** https://maps.google.com/?cid=4892396062483557493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-i-portici-calderara-di-reno.it.html

### 21. Hotel Il Canale
- **id:** `d05eb3eb-e391-43b0-aa21-911bb459c16c`
- **source:** onboarding
- **slug:** `hotel-il-canale-bologna`
- **città:** Bologna
- **indirizzo:** Via Bertiera, 2, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-canale-bologna
- **sito:** http://www.hotelilcanale.it/
- **Google Maps:** https://maps.google.com/?cid=14105224810107591333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-canale-bologna.it.html

### 22. Hotel Liberty 1904
- **id:** `73d715cb-905b-4c26-82e9-b8a1c6c1b5c8`
- **source:** onboarding
- **slug:** `hotel-liberty-1904-bologna`
- **città:** Bologna
- **indirizzo:** Via Giuseppe Massarenti, 98/C, 40138 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-liberty-1904-bologna
- **sito:** http://www.hotellibertybologna.eu/
- **Google Maps:** https://maps.google.com/?cid=3570266914376524526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-liberty-1904-bologna.it.html

### 23. Hotel Maxim
- **id:** `639275a2-9dfa-4137-8128-4a4436b66dad`
- **source:** onboarding
- **slug:** `hotel-maxim-bologna`
- **città:** Bologna
- **indirizzo:** V. Stalingrado, 152, 40128 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-maxim-bologna
- **sito:** http://www.hotelmaximbologna.com/
- **Google Maps:** https://maps.google.com/?cid=18172465553837663877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-maxim-bologna.it.html

### 24. Hotel Metropolitan
- **id:** `dfc91a9a-8698-4cc3-ae87-3162581def1e`
- **source:** onboarding
- **slug:** `hotel-metropolitan-bologna`
- **città:** Bologna
- **indirizzo:** Via dell'Orso, 6, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-metropolitan-bologna
- **sito:** http://www.hotelmetropolitan.com/
- **Google Maps:** https://maps.google.com/?cid=9414555164877126665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-metropolitan-bologna.it.html

### 25. Hotel NH Bologna De La Gare
- **id:** `222fc533-132f-42be-b46f-01be39e5ae9d`
- **source:** onboarding
- **slug:** `hotel-nh-bologna-de-la-gare-bologna`
- **città:** Bologna
- **indirizzo:** P.za XX Settembre, 2, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-bologna-de-la-gare-bologna
- **sito:** https://www.nh-hotels.com/en/hotel/nh-bologna-de-la-gare?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=4030594014712153723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-bologna-de-la-gare-bologna.it.html

### 26. Hotel Palace Bologna
- **id:** `256802d8-2188-4ded-b305-7f2d04248744`
- **source:** onboarding
- **slug:** `hotel-palace-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Via Monte Grappa, 9/2, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-bologna-bologna
- **sito:** https://www.hotelpalacebologna.com/
- **Google Maps:** https://maps.google.com/?cid=6562996724552188081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-bologna-bologna.it.html

### 27. Hotel Panorama
- **id:** `a6b75dcd-df99-4c08-b316-bd3c31f24dda`
- **source:** onboarding
- **slug:** `hotel-panorama-bologna`
- **città:** Bologna
- **indirizzo:** Via Giovanni Livraghi, 1, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-panorama-bologna
- **sito:** http://www.hotelpanoramabologna.it/
- **Google Maps:** https://maps.google.com/?cid=6565586254994524654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-panorama-bologna.it.html

### 28. Hotel Perla
- **id:** `e0460301-7a18-4dd9-b82e-b250efcbbea6`
- **source:** onboarding
- **slug:** `hotel-perla-bologna`
- **città:** Bologna
- **indirizzo:** Via S. Vitale, 77/2, 40125 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-perla-bologna
- **sito:** https://perla1.wixsite.com/hotelperla
- **Google Maps:** https://maps.google.com/?cid=17918325271282956559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-perla-bologna.it.html

### 29. Hotel Porta San Mamolo
- **id:** `bbd7160b-d48a-4793-a679-3361fc345fc1`
- **source:** onboarding
- **slug:** `hotel-porta-san-mamolo-bologna`
- **città:** Bologna
- **indirizzo:** Vicolo del Falcone, 6/8, 40124 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-porta-san-mamolo-bologna
- **sito:** https://www.hotel-portasanmamolo.it/
- **Google Maps:** https://maps.google.com/?cid=17660055569319275656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-porta-san-mamolo-bologna.it.html

### 30. Hotel Re Enzo
- **id:** `e7135523-fbbe-4e65-867d-17b6f5d9de3a`
- **source:** onboarding
- **slug:** `hotel-re-enzo-bologna`
- **città:** Bologna
- **indirizzo:** Via Santa Croce, 26, 40122 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-re-enzo-bologna
- **sito:** http://www.hotelreenzo.it/
- **Google Maps:** https://maps.google.com/?cid=13084342148530804569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-re-enzo-bologna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

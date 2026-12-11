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

## Batch 181 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Dell'Orso
- **id:** `236bc153-a8d8-4cd7-be4f-290112d2c98d`
- **source:** onboarding
- **slug:** `b-b-dell-orso-bologna`
- **città:** Bologna
- **indirizzo:** Via dell'Orso, 5, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dell-orso-bologna
- **sito:** http://www.bbdellorso.it/
- **Google Maps:** https://maps.google.com/?cid=3925735952881640627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dell-orso-bologna.it.html

### 2. B&B Fuori Dai Coppi Bologna
- **id:** `c5c15700-f004-4494-b733-d96c779c2ac8`
- **source:** onboarding
- **slug:** `b-b-fuori-dai-coppi-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Via Castiglione, 6, 40124 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fuori-dai-coppi-bologna-bologna
- **sito:** https://beb.it/fuoridaicoppi
- **Google Maps:** https://maps.google.com/?cid=14118618017095729836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fuori-dai-coppi-bologna-bologna.it.html

### 3. B&B Galleria Cavour
- **id:** `9a225947-3bdf-4971-bdcb-b8e5a77beeee`
- **source:** onboarding
- **slug:** `b-b-galleria-cavour-bologna`
- **città:** Bologna
- **indirizzo:** Galleria Cavour, 2, 40124 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-galleria-cavour-bologna
- **sito:** http://www.bbgalleriacavourbologna.it/
- **Google Maps:** https://maps.google.com/?cid=505324099212443495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-galleria-cavour-bologna.it.html

### 4. B&B Hope Regency
- **id:** `c8d888c9-bfe0-4cb0-817c-77c16411a35d`
- **source:** onboarding
- **slug:** `b-b-hope-regency-bologna`
- **città:** Bologna
- **indirizzo:** Via Antonio di Vincenzo, 40, 40129 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hope-regency-bologna
- **sito:** http://www.bbhope.it/
- **Google Maps:** https://maps.google.com/?cid=17390808743333031626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hope-regency-bologna.it.html

### 5. B&B La Magnolia
- **id:** `88a2d565-8f30-4d0b-8288-61244eda3343`
- **source:** onboarding
- **slug:** `b-b-la-magnolia-casalecchio-di-reno`
- **città:** Bologna
- **indirizzo:** Via Andrea Costa, 45, 40134 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-magnolia-casalecchio-di-reno
- **sito:** http://www.lamagnolia-bologna.com/
- **Google Maps:** https://maps.google.com/?cid=11182506398875963694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-magnolia-casalecchio-di-reno.it.html

### 6. B&B Le stanze di Sara
- **id:** `e989c9d1-7cc8-46cb-927d-d1512245da40`
- **source:** onboarding
- **slug:** `b-b-le-stanze-di-sara-bologna`
- **città:** Bologna
- **indirizzo:** Via S. Felice, 38/5, 40122 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-stanze-di-sara-bologna
- **sito:** https://beb.it/lestanzedisara
- **Google Maps:** https://maps.google.com/?cid=8705678422928129698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-stanze-di-sara-bologna.it.html

### 7. B&B Residenza Palazzo Marchesini
- **id:** `17b18099-1a20-4fe8-b1c2-fc1fd3f2fb92`
- **source:** onboarding
- **slug:** `b-b-residenza-palazzo-marchesini-bologna`
- **città:** Bologna
- **indirizzo:** Via Marsala, 26, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-residenza-palazzo-marchesini-bologna
- **sito:** https://www.residenzapalazzomarchesini.it/
- **Google Maps:** https://maps.google.com/?cid=6002337261110506043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-residenza-palazzo-marchesini-bologna.it.html

### 8. Bed & Breakfast Chalet i Colli
- **id:** `f26dc778-91c9-4a74-99de-052dc4ca7ede`
- **source:** onboarding
- **slug:** `bed-breakfast-chalet-i-colli-bologna`
- **città:** Bologna
- **indirizzo:** Via di Monte Albano, 25, 40135 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-chalet-i-colli-bologna
- **sito:** https://bed-breakfast-chalet-i-colli.italyforever.top/
- **Google Maps:** https://maps.google.com/?cid=2547843423069458397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-chalet-i-colli-bologna.it.html

### 9. Bed and Breakfast Antica Residenza d'Azeglio HOTEL
- **id:** `51575101-4906-48cb-a81b-bf2063ba82bd`
- **source:** onboarding
- **slug:** `bed-and-breakfast-antica-residenza-d-azeglio-hot-azeglio`
- **città:** Bologna
- **indirizzo:** Via d'Azeglio, N 64, 40123 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-antica-residenza-d-azeglio-hot-azeglio
- **sito:** http://www.anticaresidenzadazeglio.it/
- **Google Maps:** https://maps.google.com/?cid=10978769918110657606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-antica-residenza-d-azeglio-hot-azeglio.it.html

### 10. Bed And Breakfast Arcobaleno
- **id:** `c5ba4f18-436c-4f4b-8c68-90b09cc57028`
- **source:** onboarding
- **slug:** `bed-and-breakfast-arcobaleno-bologna`
- **città:** Bologna
- **indirizzo:** Via Alessandro Algardi, 10, 40128 Bologna BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-arcobaleno-bologna
- **sito:** http://www.bb-arcobaleno.com/
- **Google Maps:** https://maps.google.com/?cid=8488188948090017003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-arcobaleno-bologna.it.html

### 11. Bed And Breakfast Centrale
- **id:** `b587eadd-0683-4086-8e51-740906306af1`
- **source:** onboarding
- **slug:** `bed-and-breakfast-centrale-bologna`
- **città:** Bologna
- **indirizzo:** Via Giovanni Amendola, 11, 40121 Bologna BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-centrale-bologna
- **sito:** http://www.bbcentrale.com/
- **Google Maps:** https://maps.google.com/?cid=9412445552610369920&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-centrale-bologna.it.html

### 12. Bed and Brekfast Bologna San Felice
- **id:** `9ded4e7b-1a83-4b74-8c56-5f7aafd4c52b`
- **source:** onboarding
- **slug:** `bed-and-brekfast-bologna-san-felice-bologna`
- **città:** Bologna
- **indirizzo:** Via S. Felice, 96, 40122 Bologna BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-brekfast-bologna-san-felice-bologna
- **sito:** http://www.bolognasanfelice.it/
- **Google Maps:** https://maps.google.com/?cid=2420474172491931308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-brekfast-bologna-san-felice-bologna.it.html

### 13. Bibliò Rooms - Guesthouse Bologna
- **id:** `c8c46d2e-c9a9-4f09-b055-db197cb035c2`
- **source:** onboarding
- **slug:** `biblio-rooms-guesthouse-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Via Nazario Sauro, 15, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/biblio-rooms-guesthouse-bologna-bologna
- **sito:** https://www.bibliorooms.com/
- **Google Maps:** https://maps.google.com/?cid=2412642473866753874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/biblio-rooms-guesthouse-bologna-bologna.it.html

### 14. Bohoostel
- **id:** `4dabd0cc-626b-42e6-a160-ed1fa51cd758`
- **source:** onboarding
- **slug:** `bohoostel-bologna`
- **città:** Bologna
- **indirizzo:** Via Camillo Casarini, 23, 40131 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bohoostel-bologna
- **sito:** https://www.bohoostel.com/
- **Google Maps:** https://maps.google.com/?cid=16460518169890734319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bohoostel-bologna.it.html

### 15. BOLOGNA BED STATION
- **id:** `822063d8-e3d5-4582-bc7b-0963dcb9588d`
- **source:** onboarding
- **slug:** `bologna-bed-station-bologna`
- **città:** Bologna
- **indirizzo:** Via Giovanni Amendola, 17, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bologna-bed-station-bologna
- **sito:** https://bolognabedstation.it/
- **Google Maps:** https://maps.google.com/?cid=6041754605485381113&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bologna-bed-station-bologna.it.html

### 16. Bologna Centrale Stanze B&B
- **id:** `9ad84d03-3bcb-48f7-84dd-e563f029ee51`
- **source:** onboarding
- **slug:** `bologna-centrale-stanze-b-b-bologna`
- **città:** Bologna
- **indirizzo:** Via Cesare Boldrini, 5/2, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bologna-centrale-stanze-b-b-bologna
- **sito:** http://beb.it/bolognacentralestanze
- **Google Maps:** https://maps.google.com/?cid=3474219457103428746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bologna-centrale-stanze-b-b-bologna.it.html

### 17. Bologna Homestay B&B
- **id:** `2cf91c26-9b2c-43d7-83bd-f32b15f1550e`
- **source:** onboarding
- **slug:** `bologna-homestay-b-b-bologna`
- **città:** Bologna
- **indirizzo:** Via Ferrarese, 147, 40128 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bologna-homestay-b-b-bologna
- **sito:** http://www.bolognahomestay.it/
- **Google Maps:** https://maps.google.com/?cid=13637820318024002572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bologna-homestay-b-b-bologna.it.html

### 18. Bologna nel Cuore B&B e Suite di Charme
- **id:** `b14aa882-938f-4444-8c1b-2de2a1e42981`
- **source:** onboarding
- **slug:** `bologna-nel-cuore-b-b-e-suite-di-charme-bologna`
- **città:** Bologna
- **indirizzo:** Via Cesare Battisti, 29, 40123 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bologna-nel-cuore-b-b-e-suite-di-charme-bologna
- **sito:** http://www.bolognanelcuore.it/
- **Google Maps:** https://maps.google.com/?cid=2835208724701072768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bologna-nel-cuore-b-b-e-suite-di-charme-bologna.it.html

### 19. BOLOGNA SUITE
- **id:** `0afc8e80-e579-43a9-86af-72e006b825c9`
- **source:** onboarding
- **slug:** `bologna-suite-bologna`
- **città:** Bologna
- **indirizzo:** Via Marcantonio Franceschini, 12, 40138 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bologna-suite-bologna
- **sito:** http://bolognasuite.it/
- **Google Maps:** https://maps.google.com/?cid=1958556477569794027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bologna-suite-bologna.it.html

### 20. Buon Hotel Bologna Centro
- **id:** `2ee744f6-645f-45a4-b819-743225569610`
- **source:** onboarding
- **slug:** `buon-hotel-bologna-centro-bologna`
- **città:** Bologna
- **indirizzo:** Via degli Usberti, 4, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/buon-hotel-bologna-centro-bologna
- **sito:** http://www.buonhotel.it/
- **Google Maps:** https://maps.google.com/?cid=8244298348571198038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/buon-hotel-bologna-centro-bologna.it.html

### 21. Ca' Fosca Due Torri
- **id:** `ce0c4380-2374-40fe-95dd-cfbe61f04d9b`
- **source:** onboarding
- **slug:** `ca-fosca-due-torri-bologna`
- **città:** Bologna
- **indirizzo:** Via Caprarie, 7, 40124 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-fosca-due-torri-bologna
- **sito:** http://www.cafoscaduetorri.com/
- **Google Maps:** https://maps.google.com/?cid=4264498807254698824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-fosca-due-torri-bologna.it.html

### 22. Camere e stanze per studenti. Coop. Archiginnasio
- **id:** `728f6e33-583f-43a2-8502-798ffdd7e03f`
- **source:** onboarding
- **slug:** `camere-e-stanze-per-studenti-coop-archiginnasio-bologna`
- **città:** Bologna
- **indirizzo:** Via Guglielmo Marconi, 49, 40122 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-e-stanze-per-studenti-coop-archiginnasio-bologna
- **sito:** http://www.archiginnasio.com/
- **Google Maps:** https://maps.google.com/?cid=8501528925712367527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-e-stanze-per-studenti-coop-archiginnasio-bologna.it.html

### 23. Casa Ardizzoni
- **id:** `effb96b2-f8ec-4500-a9b4-98a94125bc91`
- **source:** onboarding
- **slug:** `casa-ardizzoni-bologna`
- **città:** Bologna
- **indirizzo:** Via Giuseppe Maria Mitelli, 8, 40128 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ardizzoni-bologna
- **sito:** https://www.casardizzoni.it/
- **Google Maps:** https://maps.google.com/?cid=14231688901311397139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ardizzoni-bologna.it.html

### 24. Casa Conoscenti
- **id:** `b0aa942b-6101-4392-9a37-8980bb7a3ce2`
- **source:** onboarding
- **slug:** `casa-conoscenti-bologna`
- **città:** Bologna
- **indirizzo:** Via Manzoni, 6/D, 40121 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-conoscenti-bologna
- **sito:** https://www.iconoscenti.com/casa-i-conoscenti/
- **Google Maps:** https://maps.google.com/?cid=8061384810852820594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-conoscenti-bologna.it.html

### 25. Casa Morandi B&B
- **id:** `818fcb22-e6cd-4412-bad8-266f1d2edfb6`
- **source:** onboarding
- **slug:** `casa-morandi-b-b-bologna`
- **città:** Bologna
- **indirizzo:** Via Calamosco, 11, 40127 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-morandi-b-b-bologna
- **sito:** http://www.casamorandi.com/
- **Google Maps:** https://maps.google.com/?cid=6610340787874662357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-morandi-b-b-bologna.it.html

### 26. Casa Munay Bologna
- **id:** `44f32842-41dd-4556-bfb2-1c8b5652c2e3`
- **source:** onboarding
- **slug:** `casa-munay-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Via Angelo Venturoli, 3, 40138 Bologna BO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-munay-bologna-bologna
- **sito:** https://www.casamunay.it/
- **Google Maps:** https://maps.google.com/?cid=6920685610347937461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-munay-bologna-bologna.it.html

### 27. Central City Rooms Group
- **id:** `12b90bee-99ad-42bb-a6e0-a2486ecf99c1`
- **source:** onboarding
- **slug:** `central-city-rooms-group-bologna`
- **città:** Bologna
- **indirizzo:** Via Jacopo Barozzi, 2, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/central-city-rooms-group-bologna
- **sito:** http://centralcityinn.com/
- **Google Maps:** https://maps.google.com/?cid=7739562437086940281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/central-city-rooms-group-bologna.it.html

### 28. Corte Sant'Orsola 4
- **id:** `da615147-a0fd-4d97-b071-f8084a35581e`
- **source:** onboarding
- **slug:** `corte-sant-orsola-4-bologna`
- **città:** Bologna
- **indirizzo:** Via Giuseppe Massarenti, 4, 40138 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-sant-orsola-4-bologna
- **sito:** http://www.lacortedelsantorsola.com/
- **Google Maps:** https://maps.google.com/?cid=17158653751942416715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-sant-orsola-4-bologna.it.html

### 29. Cosmopolitan Central Rooms
- **id:** `3a3192be-b229-4d9d-a842-492da7d90eff`
- **source:** onboarding
- **slug:** `cosmopolitan-central-rooms-bologna`
- **città:** Bologna
- **indirizzo:** Galleria Acquaderni 4, Via Rizzoli, 34/36, 40126 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cosmopolitan-central-rooms-bologna
- **sito:** https://www.h2cb.com/
- **Google Maps:** https://maps.google.com/?cid=8050645997888842733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cosmopolitan-central-rooms-bologna.it.html

### 30. Cozy Suite | Unique Stay in Bologna
- **id:** `dea84b13-6b88-4417-a691-47356329d064`
- **source:** onboarding
- **slug:** `cozy-suite-unique-stay-in-bologna-bologna`
- **città:** Bologna
- **indirizzo:** Via Santo Stefano, 164, 40125 Bologna BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cozy-suite-unique-stay-in-bologna-bologna
- **sito:** https://www.bolognaexperience.org/
- **Google Maps:** https://maps.google.com/?cid=1214821167432127369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cozy-suite-unique-stay-in-bologna-bologna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 422 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Saba, İstanbul
- **id:** `c3b37ca6-488d-4173-8290-8efedee5ed90`
- **source:** onboarding
- **slug:** `hotel-saba-istanbul-istanbul`
- **città:** Istanbul
- **indirizzo:** Binbirdirek, Şht. Mehmetpaşa Ykş. No:6, 34122 Fatih/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-saba-istanbul-istanbul
- **sito:** https://www.rezervasyonal.info/saba.html
- **Google Maps:** https://maps.google.com/?cid=16551269073578688630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-saba-istanbul-istanbul.it.html

### 2. İmagine İstanbul Hotel - Sultanahmet
- **id:** `4035b933-79f4-4669-9030-678520f41759`
- **source:** onboarding
- **slug:** `imagine-istanbul-hotel-sultanahmet-istanbul`
- **città:** Istanbul
- **indirizzo:** Emin Sinan, Pertevpaşa Sok. No: 57, 34126 Fatih/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/imagine-istanbul-hotel-sultanahmet-istanbul
- **sito:** https://www.imagineistanbul.com.tr/
- **Google Maps:** https://maps.google.com/?cid=11212600187278887937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/imagine-istanbul-hotel-sultanahmet-istanbul.it.html

### 3. Radisson Hotel Istanbul Sultanahmet
- **id:** `25a05f24-086f-489c-bde3-2a568020bf1f`
- **source:** onboarding
- **slug:** `radisson-hotel-istanbul-sultanahmet-istanbul`
- **città:** Istanbul
- **indirizzo:** Sultanahmet TR, Sultanahmet Mah, Kennedy Cad. No:12, 34122 Fatih/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/radisson-hotel-istanbul-sultanahmet-istanbul
- **sito:** https://www.radissonhotels.com/en-us/hotels/radisson-istanbul-sultanahmet?cid=a:se+b:gmb+c:emea+i:local+e:rad+d:eerut+h:TRISTSUK
- **Google Maps:** https://maps.google.com/?cid=10684751935036653272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/radisson-hotel-istanbul-sultanahmet-istanbul.it.html

### 4. Ring Stone Hotels Bosphorus
- **id:** `a3712f94-9a02-4596-a6aa-15b75e418d66`
- **source:** onboarding
- **slug:** `ring-stone-hotels-bosphorus-istanbul`
- **città:** Istanbul
- **indirizzo:** Asmalı Mescit, İstiklal Cd. No:182, 34430 Beyoğlu/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ring-stone-hotels-bosphorus-istanbul
- **sito:** https://www.ringstonehotels.com/
- **Google Maps:** https://maps.google.com/?cid=141027325852897327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ring-stone-hotels-bosphorus-istanbul.it.html

### 5. Rixos Pera İstanbul
- **id:** `639316a1-fcb6-4b36-8d4e-ff99696e9f7c`
- **source:** onboarding
- **slug:** `rixos-pera-istanbul-istanbul`
- **città:** Istanbul
- **indirizzo:** Kamer Hatun, Meşrutiyet Cd. No:44, 34435 Beyoğlu/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rixos-pera-istanbul-istanbul
- **sito:** https://www.rixos.com/en/hotel-resort/rixos-pera-istanbul
- **Google Maps:** https://maps.google.com/?cid=10229038874910285351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rixos-pera-istanbul-istanbul.it.html

### 6. Sheraton Istanbul City Center
- **id:** `cdb429c9-99a9-4995-9fcf-6a88216c987a`
- **source:** onboarding
- **slug:** `sheraton-istanbul-city-center-istanbul`
- **città:** Istanbul
- **indirizzo:** Hacıahmet, Kurtuluş Deresi Cd. No:23, 34440 Beyoğlu/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sheraton-istanbul-city-center-istanbul
- **sito:** https://www.marriott.com/en-us/hotels/istsd-sheraton-istanbul-city-center/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=4638723277675843658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sheraton-istanbul-city-center-istanbul.it.html

### 7. Sura Hagia Sophia Hotel İstanbul
- **id:** `b6a949f6-8bdd-4345-aa27-12f3ed83502a`
- **source:** onboarding
- **slug:** `sura-hagia-sophia-hotel-istanbul-istanbul`
- **città:** Istanbul
- **indirizzo:** Alemdar, Ticarethane Sk. No:10, 34122 Fatih/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sura-hagia-sophia-hotel-istanbul-istanbul
- **sito:** https://surahotels.com/sura-hagia-sophia-hotel
- **Google Maps:** https://maps.google.com/?cid=5292974616173945866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sura-hagia-sophia-hotel-istanbul-istanbul.it.html

### 8. The Elysium Taksim
- **id:** `e0f1810e-81aa-474e-92b3-e4367d92ef81`
- **source:** onboarding
- **slug:** `the-elysium-taksim-istanbul`
- **città:** Istanbul
- **indirizzo:** İnönü, Harbiye Çayırı Sk. No:1, 34373 Şişli/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-elysium-taksim-istanbul
- **sito:** https://theelysiumtaksim.com/
- **Google Maps:** https://maps.google.com/?cid=1594681788522267029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-elysium-taksim-istanbul.it.html

### 9. The Story Hotel Pera
- **id:** `fe727df6-857d-4235-81cd-10dedc6e8d62`
- **source:** onboarding
- **slug:** `the-story-hotel-pera-istanbul`
- **città:** Istanbul
- **indirizzo:** Tomtom, Kumbaracı Yokuşu Sok. No:66, 34435 Beyoğlu/İstanbul
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-story-hotel-pera-istanbul
- **sito:** http://www.thestoryhotelpera.com/
- **Google Maps:** https://maps.google.com/?cid=1485937027746041305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-story-hotel-pera-istanbul.it.html

### 10. Hotel Relais Villa Annamaria bed and breakfast
- **id:** `649b9430-6651-40da-b3c4-2cb49d718c01`
- **source:** onboarding
- **slug:** `hotel-relais-villa-annamaria-bed-and-breakfast-istrana`
- **città:** Istrana
- **indirizzo:** Via Cavour, 1/G, 31036 Istrana TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-relais-villa-annamaria-bed-and-breakfast-istrana
- **sito:** https://beb.it/relaisvillaannamaria/it
- **Google Maps:** https://maps.google.com/?cid=10756257994821470177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-relais-villa-annamaria-bed-and-breakfast-istrana.it.html

### 11. B&B Il Vicoletto
- **id:** `641b97df-62d2-4580-8518-304085d7fd08`
- **source:** onboarding
- **slug:** `b-b-il-vicoletto-itri`
- **città:** Itri
- **indirizzo:** Vico Casale, 3, 04020 Itri LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vicoletto-itri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18094292546389162519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vicoletto-itri.it.html

### 12. Ostello Ossigeno
- **id:** `54b6efe2-effa-4af9-a153-e066db735088`
- **source:** onboarding
- **slug:** `ostello-ossigeno-itri`
- **città:** Itri
- **indirizzo:** Strada Regionale, 82, 04020 Itri LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-ossigeno-itri
- **sito:** https://www.ostellossigeno.it/
- **Google Maps:** https://maps.google.com/?cid=1945663937553656139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-ossigeno-itri.it.html

### 13. Sa Mariposa
- **id:** `a93b0228-af8a-48ee-9b52-98a2e7e0986e`
- **source:** onboarding
- **slug:** `sa-mariposa-ittiri`
- **città:** Ittiri
- **indirizzo:** Via Aldo Moro, 29, 07044 Ittiri SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-mariposa-ittiri
- **sito:** http://www.bebsamariposa.it/
- **Google Maps:** https://maps.google.com/?cid=11749527667741443522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-mariposa-ittiri.it.html

### 14. B&P La Gusteria
- **id:** `2acb34e2-6e3c-4956-a784-6862d800848c`
- **source:** onboarding
- **slug:** `b-p-la-gusteria-ivrea`
- **città:** Ivrea
- **indirizzo:** Via Quattro Martiri, 5, 10015 Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-p-la-gusteria-ivrea
- **sito:** http://la-gusteria.com.es//
- **Google Maps:** https://maps.google.com/?cid=6761449897105888496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-p-la-gusteria-ivrea.it.html

### 15. Bed and breakfast Cascina Moncrava
- **id:** `a29eaa68-ae17-47c3-9997-ce88925fa3da`
- **source:** onboarding
- **slug:** `bed-and-breakfast-cascina-moncrava-ivrea`
- **città:** Ivrea
- **indirizzo:** Via Moncrava, 7, 10015 Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-cascina-moncrava-ivrea
- **sito:** https://www.cascinamoncrava.com/
- **Google Maps:** https://maps.google.com/?cid=2894534175642859997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-cascina-moncrava-ivrea.it.html

### 16. Bed and Breakfast Il Tuchino
- **id:** `b0c05b57-e370-4292-9631-4516f54b25b8`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-tuchino-ivrea`
- **città:** Ivrea
- **indirizzo:** Piazza Lamarmora, 20, 10015 Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-tuchino-ivrea
- **sito:** https://iltuchino.com/
- **Google Maps:** https://maps.google.com/?cid=4349895263431748640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-tuchino-ivrea.it.html

### 17. Ca' Matilde
- **id:** `83118fb3-9d4c-4c51-8d62-69e45b0320c0`
- **source:** onboarding
- **slug:** `ca-matilde-ivrea`
- **città:** Ivrea
- **indirizzo:** Via Cantone Getto, 45, 10015 Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-matilde-ivrea
- **sito:** http://ca-matilde.com.es/
- **Google Maps:** https://maps.google.com/?cid=3915158230165364178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-matilde-ivrea.it.html

### 18. Camelia
- **id:** `19f584ac-ac8b-4235-986b-c8adeddf24d6`
- **source:** onboarding
- **slug:** `camelia-ivrea`
- **città:** Ivrea
- **indirizzo:** Corso Costantino Nigra, 37, 10015 Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camelia-ivrea
- **sito:** https://rosastravelexperience.com/camelia-ivrea-italy
- **Google Maps:** https://maps.google.com/?cid=15221896848323788618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camelia-ivrea.it.html

### 19. Guest house "Borgo Yporegia"
- **id:** `6d6fc28c-acae-4461-8951-c103444da96b`
- **source:** onboarding
- **slug:** `guest-house-borgo-yporegia-ivrea`
- **città:** Ivrea
- **indirizzo:** Via Corte D'Assise, 6, 10015 Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-borgo-yporegia-ivrea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9661843444992965570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-borgo-yporegia-ivrea.it.html

### 20. Hotel La Villa Sure Hotel Collection by Best Western
- **id:** `d4bfdd56-75f5-4de1-8e80-930e5557b1fd`
- **source:** onboarding
- **slug:** `hotel-la-villa-sure-hotel-collection-by-best-wes-ivrea`
- **città:** Ivrea
- **indirizzo:** Via Torino, 334, 10015 Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-villa-sure-hotel-collection-by-best-wes-ivrea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13299822237465791051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-villa-sure-hotel-collection-by-best-wes-ivrea.it.html

### 21. La Fiorana Ivrea
- **id:** `bf680d36-e4fe-4f11-8f06-30c99e40c8e3`
- **source:** onboarding
- **slug:** `la-fiorana-ivrea-ivrea`
- **città:** Ivrea
- **indirizzo:** Via dei Chiodi, 1, 10015 Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fiorana-ivrea-ivrea
- **sito:** http://www.lafioranaivrea.it/
- **Google Maps:** https://maps.google.com/?cid=1204808403275004997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fiorana-ivrea-ivrea.it.html

### 22. Ostello del Canoa - Acquapiatta
- **id:** `75e88774-d77f-42ce-aa7c-bd735253a2c9`
- **source:** onboarding
- **slug:** `ostello-del-canoa-acquapiatta-ivrea`
- **città:** Ivrea
- **indirizzo:** Via Dora Baltea, 1d, 10015 Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-del-canoa-acquapiatta-ivrea
- **sito:** http://www.ostelloivrea.it/
- **Google Maps:** https://maps.google.com/?cid=18088167717912374952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-del-canoa-acquapiatta-ivrea.it.html

### 23. Sei da Noi - Affittacamere
- **id:** `8a210ef8-fac3-48a6-98db-21e825bfffe1`
- **source:** onboarding
- **slug:** `sei-da-noi-affittacamere-ivrea`
- **città:** Ivrea
- **indirizzo:** Via Francesco Ruffini, 17, 10015 Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sei-da-noi-affittacamere-ivrea
- **sito:** https://www.facebook.com/seida.noi
- **Google Maps:** https://maps.google.com/?cid=6301477635941010372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sei-da-noi-affittacamere-ivrea.it.html

### 24. B&B Aesis La Dolce Collina
- **id:** `ed9801c7-584c-4e76-9b0e-09de4f469be0`
- **source:** onboarding
- **slug:** `b-b-aesis-la-dolce-collina-jesi`
- **città:** Jesi
- **indirizzo:** Via Maccarata, 2, 60035 Jesi AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aesis-la-dolce-collina-jesi
- **sito:** http://aesisladolcecollina.com/
- **Google Maps:** https://maps.google.com/?cid=13317806815500013048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aesis-la-dolce-collina-jesi.it.html

### 25. B&B Da Zia Ore
- **id:** `b4cd31eb-b398-4985-9309-de3b1798104a`
- **source:** onboarding
- **slug:** `b-b-da-zia-ore-jesi`
- **città:** Jesi
- **indirizzo:** Vicolo Bujo, 1, 60035 Jesi AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-zia-ore-jesi
- **sito:** https://daziaore.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=1030243937812829030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-zia-ore-jesi.it.html

### 26. Hotel Dei Nani
- **id:** `0e4b168e-5032-4f0e-bff0-6ac2c105ffe4`
- **source:** onboarding
- **slug:** `hotel-dei-nani-jesi`
- **città:** Jesi
- **indirizzo:** Viale del Lavoro, 34, 60035 Jesi AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-nani-jesi
- **sito:** http://www.hoteldeinani.it/
- **Google Maps:** https://maps.google.com/?cid=17588812110011916605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-nani-jesi.it.html

### 27. Hotel Federico II
- **id:** `467d3834-7c26-4ac3-961a-594c3f504e09`
- **source:** onboarding
- **slug:** `hotel-federico-ii-jesi`
- **città:** Jesi
- **indirizzo:** Via Ancona, 92, 60035 Jesi AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-federico-ii-jesi
- **sito:** http://www.hotelfederico2.it/
- **Google Maps:** https://maps.google.com/?cid=14421668949589390860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-federico-ii-jesi.it.html

### 28. Juliette Rooms Jesi affittacamere
- **id:** `890e608a-838e-457c-b444-33b359ba99df`
- **source:** onboarding
- **slug:** `juliette-rooms-jesi-affittacamere-apiro`
- **città:** Jesi
- **indirizzo:** Mura Occidentali, 10 bis, 60035 Jesi AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/juliette-rooms-jesi-affittacamere-apiro
- **sito:** https://www.juliettejesi.com/
- **Google Maps:** https://maps.google.com/?cid=8615746993786567438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/juliette-rooms-jesi-affittacamere-apiro.it.html

### 29. Mariani Hotel Jesi
- **id:** `3f7f5ed4-b19e-48b2-8cdc-766d4c741838`
- **source:** onboarding
- **slug:** `mariani-hotel-jesi-jesi`
- **città:** Jesi
- **indirizzo:** Via dell'Orfanotrofio, 10, 60035 Jesi AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mariani-hotel-jesi-jesi
- **sito:** http://www.hotelmariani.com/
- **Google Maps:** https://maps.google.com/?cid=13425942874600456980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mariani-hotel-jesi-jesi.it.html

### 30. Agriturismo Regina di Cuori
- **id:** `2372c3ae-1a9a-4308-a37a-0a8fef5fb671`
- **source:** onboarding
- **slug:** `agriturismo-regina-di-cuori-l-aquila`
- **città:** L'Aquila
- **indirizzo:** Via Tredici Cantoni, 67100 L'Aquila AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-regina-di-cuori-l-aquila
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6109732082201451718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-regina-di-cuori-l-aquila.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

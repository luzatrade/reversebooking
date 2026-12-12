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

## Batch 368 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Boutique Suites - Palazzo Crati 1800
- **id:** `ce8bf493-14ef-4194-9695-b2dd797429c1`
- **source:** onboarding
- **slug:** `boutique-suites-palazzo-crati-1800-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Don Luigi Maletta, 3, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-suites-palazzo-crati-1800-cosenza
- **sito:** https://boutiquesuites.it/
- **Google Maps:** https://maps.google.com/?cid=5124192551130511522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-suites-palazzo-crati-1800-cosenza.it.html

### 2. Brettia Guest Rooms
- **id:** `ece303dd-ede6-47db-bb20-4e91a5d1af26`
- **source:** onboarding
- **slug:** `brettia-guest-rooms-cosenza`
- **città:** Cosenza
- **indirizzo:** Viale Trieste, 53, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brettia-guest-rooms-cosenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14605652833763477090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brettia-guest-rooms-cosenza.it.html

### 3. clc home b&b cosenza
- **id:** `36d60218-977f-4f9b-afa6-2ae4a19c7d11`
- **source:** onboarding
- **slug:** `clc-home-b-b-cosenza-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Domenico Milelli, 26, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/clc-home-b-b-cosenza-cosenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3668074835098718240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/clc-home-b-b-cosenza-cosenza.it.html

### 4. Dimora "De Matera"
- **id:** `679faaa1-7446-4d45-98c9-b942fd87448d`
- **source:** onboarding
- **slug:** `dimora-de-matera-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Antonio Serra, 24, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-de-matera-cosenza
- **sito:** http://www.dimoradematera.com/
- **Google Maps:** https://maps.google.com/?cid=4154912054678638313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-de-matera-cosenza.it.html

### 5. Dimora Storica Giostra Vecchia - Palazzo Grisolia 1809
- **id:** `eb9c0c83-4aa7-4aa8-9ed5-38c3c2970fbe`
- **source:** onboarding
- **slug:** `dimora-storica-giostra-vecchia-palazzo-grisolia-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Giostra Vecchia, 2, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-storica-giostra-vecchia-palazzo-grisolia-cosenza
- **sito:** https://www.booking.com/hotel/it/dimora-storica-giostra-vecchia-palazzo-grisolia-1809-cosenza.it.html
- **Google Maps:** https://maps.google.com/?cid=18199917563033559856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-storica-giostra-vecchia-palazzo-grisolia-cosenza.it.html

### 6. Donna Giovanna Guest House
- **id:** `428d6367-96b0-4b02-a981-81d0f75a573f`
- **source:** onboarding
- **slug:** `donna-giovanna-guest-house-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Piave, 98, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donna-giovanna-guest-house-cosenza
- **sito:** https://www.donnagiovannaguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=6850633850335015456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donna-giovanna-guest-house-cosenza.it.html

### 7. Hotel Excelsior
- **id:** `423f56f6-d48b-4872-bdf6-10d94c20cd27`
- **source:** onboarding
- **slug:** `hotel-excelsior-cosenza`
- **città:** Cosenza
- **indirizzo:** Piazza Giacomo Matteotti, 14, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-excelsior-cosenza
- **sito:** http://www.htlexcelsior.it/
- **Google Maps:** https://maps.google.com/?cid=8639749044178635301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-excelsior-cosenza.it.html

### 8. Italiana Hotels Cosenza
- **id:** `abe92023-a436-44ef-a486-0903e2af67bd`
- **source:** onboarding
- **slug:** `italiana-hotels-cosenza-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Panebianco, 452, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/italiana-hotels-cosenza-cosenza
- **sito:** http://www.hicosenza.it/
- **Google Maps:** https://maps.google.com/?cid=13240267610238875975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/italiana-hotels-cosenza-cosenza.it.html

### 9. Kosentia B&B
- **id:** `b8db1dec-a47c-4bbd-a973-20af8e8c0e27`
- **source:** onboarding
- **slug:** `kosentia-b-b-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Cesare Marini, 9, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kosentia-b-b-cosenza
- **sito:** https://www.facebook.com/profile.php?id=100091210007101
- **Google Maps:** https://maps.google.com/?cid=5985282851091399003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kosentia-b-b-cosenza.it.html

### 10. La Bienbi'
- **id:** `a430cdb4-5f46-4be6-b941-244ec22ac4f1`
- **source:** onboarding
- **slug:** `la-bienbi-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Terenzio Tavolaro, 10, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bienbi-cosenza
- **sito:** https://labienbi.it/
- **Google Maps:** https://maps.google.com/?cid=6936998590017849838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bienbi-cosenza.it.html

### 11. Misve Home
- **id:** `a30efb23-54e2-4fdd-b18a-a297286a8bbe`
- **source:** onboarding
- **slug:** `misve-home-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Savoia, 6, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/misve-home-cosenza
- **sito:** http://misvehome.com.es/
- **Google Maps:** https://maps.google.com/?cid=10548898446682184267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/misve-home-cosenza.it.html

### 12. Palazzo Lupinacci Dimora Storica
- **id:** `5ca930dd-b8e5-4947-ad19-54b14e3f1ad8`
- **source:** onboarding
- **slug:** `palazzo-lupinacci-dimora-storica-cosenza`
- **città:** Cosenza
- **indirizzo:** Piazza Tommaso Ortale, 20, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-lupinacci-dimora-storica-cosenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9898481792309671241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-lupinacci-dimora-storica-cosenza.it.html

### 13. Royal Hotel
- **id:** `9bc853b2-a9ae-4de5-b5ef-0189053c2912`
- **source:** onboarding
- **slug:** `royal-hotel-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Delle Medaglie D'Oro, Via XXIV Maggio, 1, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/royal-hotel-cosenza
- **sito:** https://www.hotelroyalcosenza.it/
- **Google Maps:** https://maps.google.com/?cid=5650860500539154385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/royal-hotel-cosenza.it.html

### 14. Via Piave 82 Bed and Breakfast
- **id:** `d7e62a7a-1636-437e-98b9-69c06b7a9548`
- **source:** onboarding
- **slug:** `via-piave-82-bed-and-breakfast-cosenza`
- **città:** Cosenza
- **indirizzo:** Via Piave, 82/scala D, 87100 Cosenza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-piave-82-bed-and-breakfast-cosenza
- **sito:** https://via-piave-82-bed-and-breakfast.percorsiitaliani.top/
- **Google Maps:** https://maps.google.com/?cid=6075611631355265029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-piave-82-bed-and-breakfast-cosenza.it.html

### 15. Agriturismo l'Eco
- **id:** `98684a79-aa65-4ac3-b55b-8d56e658fe3a`
- **source:** onboarding
- **slug:** `agriturismo-l-eco-cosio-valtellino`
- **città:** Cosio Valtellino
- **indirizzo:** località Dossa, Via Biella, snc, 23013 Cosio Valtellino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-eco-cosio-valtellino
- **sito:** https://www.agriturismoeco.it/
- **Google Maps:** https://maps.google.com/?cid=6596457072497994753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-eco-cosio-valtellino.it.html

### 16. Agriturismo Volpe Golosa
- **id:** `4736db17-a82e-420a-a7d7-a70dece2728c`
- **source:** onboarding
- **slug:** `agriturismo-volpe-golosa-cosio-valtellino`
- **città:** Cosio Valtellino
- **indirizzo:** Localita' Dossa, 180, 23013 Cosio Valtellino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-volpe-golosa-cosio-valtellino
- **sito:** https://www.volpegolosa.com/
- **Google Maps:** https://maps.google.com/?cid=13458556011362431402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-volpe-golosa-cosio-valtellino.it.html

### 17. B&B Portobello
- **id:** `06b9c7ff-0a13-4b65-8d72-ee76337b4429`
- **source:** onboarding
- **slug:** `b-b-portobello-cosio-valtellino`
- **città:** Cosio Valtellino
- **indirizzo:** Via Statale 285 Regoledo di, 23013 Cosio Valtellino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-portobello-cosio-valtellino
- **sito:** http://bbportobello.com/
- **Google Maps:** https://maps.google.com/?cid=1478180383715563249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-portobello-cosio-valtellino.it.html

### 18. Hotel Rezia Valtellina
- **id:** `bd1f0207-13b5-4c62-846a-9ebaa3455dc4`
- **source:** onboarding
- **slug:** `hotel-rezia-valtellina-cosio-valtellino`
- **città:** Cosio Valtellino
- **indirizzo:** Via Statale, 33, 23013 Cosio Valtellino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rezia-valtellina-cosio-valtellino
- **sito:** http://www.reziavaltellina.eu/
- **Google Maps:** https://maps.google.com/?cid=3378086257226454630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rezia-valtellina-cosio-valtellino.it.html

### 19. Residenza Conca Verde B&B
- **id:** `23af7113-d533-4cee-bf07-de05f1884d7f`
- **source:** onboarding
- **slug:** `residenza-conca-verde-b-b-cosio-valtellino`
- **città:** Cosio Valtellino
- **indirizzo:** Via Europa, 30, 23013 Cosio Valtellino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-conca-verde-b-b-cosio-valtellino
- **sito:** https://recommendedbydavid.eu/residenza-conca-verde-b-amp-b-italy
- **Google Maps:** https://maps.google.com/?cid=8079919374675275298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-conca-verde-b-b-cosio-valtellino.it.html

### 20. Albergo Tina
- **id:** `0af44e7d-0ee5-4dd1-ac24-72e204a08d51`
- **source:** onboarding
- **slug:** `albergo-tina-arborio`
- **città:** Cossato
- **indirizzo:** Via G. Matteotti, 21, 13836 Cossato BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-tina-arborio
- **sito:** http://www.albergotina.it/
- **Google Maps:** https://maps.google.com/?cid=17536179983376610154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-tina-arborio.it.html

### 21. Bed and Breakfast Villa Botto
- **id:** `a8eab8e2-6c63-42e6-bb69-72b3efdb0925`
- **source:** onboarding
- **slug:** `bed-and-breakfast-villa-botto-cossato`
- **città:** Cossato
- **indirizzo:** Via per Castelletto Cervo, 418, 13836 Cossato BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-villa-botto-cossato
- **sito:** http://www.bbvillabotto.com/
- **Google Maps:** https://maps.google.com/?cid=3230096358320142402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-villa-botto-cossato.it.html

### 22. BnB da Felicia
- **id:** `3b9b9d4b-0b18-4266-acb3-b9e2dd0524ee`
- **source:** onboarding
- **slug:** `bnb-da-felicia-albano-vercellese`
- **città:** Cossato
- **indirizzo:** Via Maffei, 529/A, 13836 Cossato BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnb-da-felicia-albano-vercellese
- **sito:** https://vacationrentalscan.com/da-felicia-italy
- **Google Maps:** https://maps.google.com/?cid=13314099310423358844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnb-da-felicia-albano-vercellese.it.html

### 23. La Carosera B&B
- **id:** `24ef0093-9d23-43d7-bd7e-e919db9b2f8f`
- **source:** onboarding
- **slug:** `la-carosera-b-b-balocco`
- **città:** Cossato
- **indirizzo:** Via Castellengo, 29, 13836 Cossato BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-carosera-b-b-balocco
- **sito:** http://www.lacarosera.it/
- **Google Maps:** https://maps.google.com/?cid=8614574841900591047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-carosera-b-b-balocco.it.html

### 24. Albergo al Castello
- **id:** `eabd0bf9-61d7-4ad1-9b67-cf1f97d0fcec`
- **source:** onboarding
- **slug:** `albergo-al-castello-cosseria`
- **città:** Cosseria
- **indirizzo:** Località Bosi, 12, 17010 Cosseria SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-castello-cosseria
- **sito:** http://www.alcastello.biz/
- **Google Maps:** https://maps.google.com/?cid=11349289435525953613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-castello-cosseria.it.html

### 25. Albergo Ristorante Al Castello
- **id:** `2810d590-2861-498b-b94f-a9a3ef4df451`
- **source:** onboarding
- **slug:** `albergo-ristorante-al-castello-cosseria`
- **città:** Cosseria
- **indirizzo:** Località Bosi, 12, 17010 Cosseria SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-al-castello-cosseria
- **sito:** http://www.alcastello.biz/
- **Google Maps:** https://maps.google.com/?cid=519933495613404719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-al-castello-cosseria.it.html

### 26. B&B I Calleri garden & rooms
- **id:** `3e11fcbe-306d-4f0f-bdca-00341e0f13c8`
- **source:** onboarding
- **slug:** `b-b-i-calleri-garden-rooms-cosseria`
- **città:** Cosseria
- **indirizzo:** Località Calleri, 92, 17010 Cosseria SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-calleri-garden-rooms-cosseria
- **sito:** http://icallericosseria.wixsite.com/icalleri
- **Google Maps:** https://maps.google.com/?cid=6761292216243162859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-calleri-garden-rooms-cosseria.it.html

### 27. B&B La casa dei cuori
- **id:** `589866e8-cf47-4d11-aabc-17ee5c38ee38`
- **source:** onboarding
- **slug:** `b-b-la-casa-dei-cuori-cosseria`
- **città:** Cosseria
- **indirizzo:** Loc, Località Povigna, 70, 17010 Cosseria SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-dei-cuori-cosseria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4844107231300020553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-dei-cuori-cosseria.it.html

### 28. B&B La casa del Daino
- **id:** `24975aed-826b-4d3d-8639-eaca31b57da0`
- **source:** onboarding
- **slug:** `b-b-la-casa-del-daino-cosseria`
- **città:** Cosseria
- **indirizzo:** Unnamed Road, 17017, 17010 Cosseria SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-del-daino-cosseria
- **sito:** https://francescastraveltips.com/b-amp-b-la-casa-del-daino-italy
- **Google Maps:** https://maps.google.com/?cid=7187565794726671680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-del-daino-cosseria.it.html

### 29. Azienda Agricola Corte Merina
- **id:** `3307c287-4064-4a6f-8bdf-779fe7227533`
- **source:** onboarding
- **slug:** `azienda-agricola-corte-merina-brunello`
- **città:** Cossogno
- **indirizzo:** Località Merina, 28801 Cossogno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-corte-merina-brunello
- **sito:** http://www.cortemerina.it/
- **Google Maps:** https://maps.google.com/?cid=9310616898979506760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-corte-merina-brunello.it.html

### 30. Hotel filippo
- **id:** `d48acb7b-5f59-4f09-bf49-aa6d048e2ed1`
- **source:** onboarding
- **slug:** `hotel-filippo-costa-masnaga`
- **città:** Costa Masnaga
- **indirizzo:** Via M. Buonarroti, 3, 23845 Costa Masnaga LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-filippo-costa-masnaga
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10018593990542043202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-filippo-costa-masnaga.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

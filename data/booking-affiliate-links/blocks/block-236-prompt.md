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

## Batch 236 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Cacciatori di Burrone Mauro & C. Sas
- **id:** `59cff856-fded-4dd1-81b7-ae5456e0522f`
- **source:** onboarding
- **slug:** `albergo-cacciatori-di-burrone-mauro-c-sas-cabella-ligure`
- **città:** Cabella Ligure
- **indirizzo:** Località Aie di, Via Cosola, 41, 15060 Cabella Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cacciatori-di-burrone-mauro-c-sas-cabella-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3581769095884230081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cacciatori-di-burrone-mauro-c-sas-cabella-ligure.it.html

### 2. Albergo Capanne di Cosola
- **id:** `65fb2d00-7ced-4e14-89a4-c73e51e7f169`
- **source:** onboarding
- **slug:** `albergo-capanne-di-cosola-cabella-ligure`
- **città:** Cabella Ligure
- **indirizzo:** Loc. Capanne di Cosola, 5, 15060 Cabella Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-capanne-di-cosola-cabella-ligure
- **sito:** http://www.capannedicosola.it/
- **Google Maps:** https://maps.google.com/?cid=3845526317275178603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-capanne-di-cosola-cabella-ligure.it.html

### 3. Albergo Ponte
- **id:** `003be5bc-9beb-4ab9-b4b3-b5f966e39275`
- **source:** onboarding
- **slug:** `albergo-ponte-cabella-ligure`
- **città:** Cabella Ligure
- **indirizzo:** Frazione Montaldo di Cosola, 5, 15060 Cabella Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ponte-cabella-ligure
- **sito:** http://www.albergoristoranteponte.it/
- **Google Maps:** https://maps.google.com/?cid=13351423632576545072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ponte-cabella-ligure.it.html

### 4. La Baita
- **id:** `b72b4c7a-108a-4d20-a563-53fc62019b17`
- **source:** onboarding
- **slug:** `la-baita-cabella-ligure`
- **città:** Cabella Ligure
- **indirizzo:** Regione Salogni, 12, 15054 Salogni AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-baita-cabella-ligure
- **sito:** https://www.labaita-salogni.it/
- **Google Maps:** https://maps.google.com/?cid=6670734486503665247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-baita-cabella-ligure.it.html

### 5. Ristorante Albergo Cacciatori
- **id:** `7c485e08-5f7a-45d6-adfd-4e93d9d35607`
- **source:** onboarding
- **slug:** `ristorante-albergo-cacciatori-cabella-ligure`
- **città:** Cabella Ligure
- **indirizzo:** Frazione Aie di Cosola, 41, 15060 Aie Cosola AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-cacciatori-cabella-ligure
- **sito:** http://www.ristorantealbergocacciatori.it/
- **Google Maps:** https://maps.google.com/?cid=4317000439653922177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-cacciatori-cabella-ligure.it.html

### 6. Abbamele
- **id:** `3df6ea8c-8794-4cd3-aa03-43fa271b1d50`
- **source:** onboarding
- **slug:** `abbamele-cabras`
- **città:** Cabras
- **indirizzo:** Via Trieste, 54, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abbamele-cabras
- **sito:** http://www.abbamele.it/
- **Google Maps:** https://maps.google.com/?cid=13534564038622630429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abbamele-cabras.it.html

### 7. Affittacamere Shardana
- **id:** `8b76dc61-dfb6-493d-974e-6e07126e399b`
- **source:** onboarding
- **slug:** `affittacamere-shardana-cabras`
- **città:** Cabras
- **indirizzo:** Via Sassari, 21, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-shardana-cabras
- **sito:** http://www.vacanzeneltramonto.it/
- **Google Maps:** https://maps.google.com/?cid=14794288513805379908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-shardana-cabras.it.html

### 8. Agriturismo S'incant'e Sinis
- **id:** `25e9c1a3-158c-416f-b411-59ba7fdfcef9`
- **source:** onboarding
- **slug:** `agriturismo-s-incant-e-sinis-abbasanta`
- **città:** Cabras
- **indirizzo:** Loc. Nuraghe Molas, 09072 Cabras (OR)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-s-incant-e-sinis-abbasanta
- **sito:** http://www.sincantu.it/
- **Google Maps:** https://maps.google.com/?cid=3511499294616325708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-s-incant-e-sinis-abbasanta.it.html

### 9. Agriturismo Sa Crannaccia
- **id:** `c54f8d56-c589-4f21-8de8-c5c66c8e3596`
- **source:** onboarding
- **slug:** `agriturismo-sa-crannaccia-cabras`
- **città:** Cabras
- **indirizzo:** Corso Amerigo Vespucci, 32, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sa-crannaccia-cabras
- **sito:** http://www.sacrannaccia.com/
- **Google Maps:** https://maps.google.com/?cid=3398991400047441370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sa-crannaccia-cabras.it.html

### 10. Albergo Diffuso Aquae Sinis
- **id:** `6b3cc59c-c628-4bee-8e22-ea648c160d1b`
- **source:** onboarding
- **slug:** `albergo-diffuso-aquae-sinis-cabras`
- **città:** Cabras
- **indirizzo:** Via Cesare Battisti, 44, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-aquae-sinis-cabras
- **sito:** http://www.aquaesinis.it/
- **Google Maps:** https://maps.google.com/?cid=3515326993792640356&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-aquae-sinis-cabras.it.html

### 11. Alice Bed and Breakfast
- **id:** `b915408b-3534-42e5-907b-127c6d7c46f9`
- **source:** onboarding
- **slug:** `alice-bed-and-breakfast-cabras`
- **città:** Cabras
- **indirizzo:** Corso Italia, 72, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alice-bed-and-breakfast-cabras
- **sito:** http://www.bb-alice.it/
- **Google Maps:** https://maps.google.com/?cid=17391333837451248973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alice-bed-and-breakfast-cabras.it.html

### 12. Artista B&B
- **id:** `ce5af7cf-9653-472a-a9ac-bd99058e89df`
- **source:** onboarding
- **slug:** `artista-b-b-cabras`
- **città:** Cabras
- **indirizzo:** via Lanusei, 14, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/artista-b-b-cabras
- **sito:** http://www.facebook.com/artistabedandbreakfast
- **Google Maps:** https://maps.google.com/?cid=7184351833889113501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/artista-b-b-cabras.it.html

### 13. B&B DiVino
- **id:** `9d8e4854-f09a-4dbb-a7cd-81e286cd4553`
- **source:** onboarding
- **slug:** `b-b-divino-cabras`
- **città:** Cabras
- **indirizzo:** Via Salvator Angelo de Castro, 125, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-divino-cabras
- **sito:** https://alisastraveltips.com/b-amp-b-divino-cabras-italy
- **Google Maps:** https://maps.google.com/?cid=13657278980598837628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-divino-cabras.it.html

### 14. Bed & Breakfast Gi & Giò
- **id:** `0f5d6284-4d91-4434-bc6e-3abfbed255aa`
- **source:** onboarding
- **slug:** `bed-breakfast-gi-gio-cabras`
- **città:** Cabras
- **indirizzo:** Via Tharros, 187, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-gi-gio-cabras
- **sito:** https://bedandbreakfastgiandgio.top/
- **Google Maps:** https://maps.google.com/?cid=18041627725898613429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-gi-gio-cabras.it.html

### 15. Civico 47
- **id:** `f6f7afb6-3357-41e5-a5de-6dc16175aff9`
- **source:** onboarding
- **slug:** `civico-47-cabras`
- **città:** Cabras
- **indirizzo:** Via Sassari, 47, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico-47-cabras
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8029835987690025353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico-47-cabras.it.html

### 16. Domo La Laguna
- **id:** `e54f3153-8cb3-4646-a1d6-97686258eb8c`
- **source:** onboarding
- **slug:** `domo-la-laguna-cabras`
- **città:** Cabras
- **indirizzo:** P.za Stagno, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domo-la-laguna-cabras
- **sito:** https://www.domolalaguna.com/
- **Google Maps:** https://maps.google.com/?cid=15837514733203082675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domo-la-laguna-cabras.it.html

### 17. Gioia Guest House
- **id:** `2067a785-edc9-408f-a078-330b36d61677`
- **source:** onboarding
- **slug:** `gioia-guest-house-cabras`
- **città:** Cabras
- **indirizzo:** 6/A Via Salvator Anjelo de Castro, Via Regina Elena, 28, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gioia-guest-house-cabras
- **sito:** http://www.gioiaguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=8426914932520130254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gioia-guest-house-cabras.it.html

### 18. Hotel Gran Torre
- **id:** `8e77d2ff-23b2-4e62-bd24-6844b77f3996`
- **source:** onboarding
- **slug:** `hotel-gran-torre-cabras`
- **città:** Cabras
- **indirizzo:** strada Torregrande Pontile, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gran-torre-cabras
- **sito:** http://www.hotelgrantorre.it/
- **Google Maps:** https://maps.google.com/?cid=8408802794843433239&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gran-torre-cabras.it.html

### 19. Hotel Villa Canu
- **id:** `ed0535f1-82ee-4af4-ae61-0e2c36bd695c`
- **source:** onboarding
- **slug:** `hotel-villa-canu-cabras`
- **città:** Cabras
- **indirizzo:** Via Firenze, 9, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-canu-cabras
- **sito:** http://www.hotelvillacanu.com/
- **Google Maps:** https://maps.google.com/?cid=12669533341962022341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-canu-cabras.it.html

### 20. Il Tuo Relax
- **id:** `5582c8b6-2407-4919-b363-c2adc1d1ece2`
- **source:** onboarding
- **slug:** `il-tuo-relax-cabras`
- **città:** Cabras
- **indirizzo:** Via Giuseppe Garibaldi, 35, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tuo-relax-cabras
- **sito:** http://www.iltuorelax.it/
- **Google Maps:** https://maps.google.com/?cid=891219465476330422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tuo-relax-cabras.it.html

### 21. Monte Prama B&B Cabras
- **id:** `29312bd3-b484-4061-99a3-3885fc8f01b0`
- **source:** onboarding
- **slug:** `monte-prama-b-b-cabras-cabras`
- **città:** Cabras
- **indirizzo:** Via Armando Diaz, 55, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monte-prama-b-b-cabras-cabras
- **sito:** https://www.agriturismopinuccia.it/
- **Google Maps:** https://maps.google.com/?cid=13740841864494610207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monte-prama-b-b-cabras-cabras.it.html

### 22. Palazzo Ma.Ri.lu.
- **id:** `4264adda-a58f-4147-9a89-f25266e99021`
- **source:** onboarding
- **slug:** `palazzo-ma-ri-lu-cabras`
- **città:** Cabras
- **indirizzo:** Via Asproni, 7, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-ma-ri-lu-cabras
- **sito:** https://beb.it/palazzomarilu/it/
- **Google Maps:** https://maps.google.com/?cid=2144923921816893731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-ma-ri-lu-cabras.it.html

### 23. S'Apprigu
- **id:** `c92c19b6-fb02-47aa-8782-fc2d6236feef`
- **source:** onboarding
- **slug:** `s-apprigu-cabras`
- **città:** Cabras
- **indirizzo:** Via Roma, 34, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/s-apprigu-cabras
- **sito:** https://www.hotelscheck-in.com/bbsapprigucabras/it/
- **Google Maps:** https://maps.google.com/?cid=14838151693386044787&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/s-apprigu-cabras.it.html

### 24. Sa Pedrera Country Hotel
- **id:** `acd6da33-e550-4b16-a120-feb120f6ea57`
- **source:** onboarding
- **slug:** `sa-pedrera-country-hotel-cabras`
- **città:** Cabras
- **indirizzo:** Strada Provinciale Cabras - S. Giovanni di Sinis, Km 7, 5, 09072 Cabras OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-pedrera-country-hotel-cabras
- **sito:** http://www.hotelsapedrera.com/
- **Google Maps:** https://maps.google.com/?cid=6668314841693818913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-pedrera-country-hotel-cabras.it.html

### 25. Agriturismo Cicala Giuseppe Faso
- **id:** `9af20393-8487-449e-8294-ff703c2c63b2`
- **source:** onboarding
- **slug:** `agriturismo-cicala-giuseppe-faso-caccamo`
- **città:** Caccamo
- **indirizzo:** Contrada Misa, 90012 Caccamo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cicala-giuseppe-faso-caccamo
- **sito:** http://www.agriturismocicala.it/
- **Google Maps:** https://maps.google.com/?cid=2306719661127322103&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cicala-giuseppe-faso-caccamo.it.html

### 26. B&B De Spuches House Via Liccio n.40/A Caccamo
- **id:** `16ae41de-2e77-45fd-b8a3-0c6121871c36`
- **source:** onboarding
- **slug:** `b-b-de-spuches-house-via-liccio-n-40-a-caccamo-alia`
- **città:** Caccamo
- **indirizzo:** Via Liccio, Via Siragusa, 90012 Caccamo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-de-spuches-house-via-liccio-n-40-a-caccamo-alia
- **sito:** https://www.booking.com/Share-eXDdXI
- **Google Maps:** https://maps.google.com/?cid=12972049595371776819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-de-spuches-house-via-liccio-n-40-a-caccamo-alia.it.html

### 27. Il Cortile Holiday House
- **id:** `ea2b31d0-222b-45ae-ba88-e077f62ada00`
- **source:** onboarding
- **slug:** `il-cortile-holiday-house-caccamo`
- **città:** Caccamo
- **indirizzo:** Via Orto degli Angeli, 16, 90012 Caccamo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortile-holiday-house-caccamo
- **sito:** http://www.ilcortilecaccamo.it/
- **Google Maps:** https://maps.google.com/?cid=15704924692181905957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortile-holiday-house-caccamo.it.html

### 28. La Casetta Di Rosina
- **id:** `2dd51e14-c27d-447a-9ce4-76afd2cd18f9`
- **source:** onboarding
- **slug:** `la-casetta-di-rosina-caccamo`
- **città:** Caccamo
- **indirizzo:** Piazza Zafferana, 22, 90012 Caccamo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-di-rosina-caccamo
- **sito:** https://www.bella-sicilia.it/la-casetta-di-rosina/
- **Google Maps:** https://maps.google.com/?cid=8927454368756125016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-di-rosina-caccamo.it.html

### 29. Trinacria Luxury Rooms Caccamo
- **id:** `11bb8f2b-fb42-4d9c-9128-e52b3512e1d7`
- **source:** onboarding
- **slug:** `trinacria-luxury-rooms-caccamo-alia`
- **città:** Caccamo
- **indirizzo:** Corso Umberto I, 84, 90012 Caccamo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trinacria-luxury-rooms-caccamo-alia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3744559870294388683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trinacria-luxury-rooms-caccamo-alia.it.html

### 30. Villa Lachesi a Caccamo PA
- **id:** `219215b7-829e-4546-84ab-a44ebb72c663`
- **source:** onboarding
- **slug:** `villa-lachesi-a-caccamo-pa-alia`
- **città:** Caccamo
- **indirizzo:** Contrada Santa Nicola s, n.c- 21, 90012 Caccamo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lachesi-a-caccamo-pa-alia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15005171013639571577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lachesi-a-caccamo-pa-alia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 492 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Le Cerquette Olevano Romano
- **id:** `fe46827e-9817-4b9d-9efb-c54d89fa847b`
- **source:** onboarding
- **slug:** `agriturismo-le-cerquette-olevano-romano-olevano-romano`
- **città:** Olevano Romano
- **indirizzo:** Contrada Lanetto, Casa, Contrada Casa Livieri, 00035 Olevano Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-cerquette-olevano-romano-olevano-romano
- **sito:** http://www.lecerquette.it/
- **Google Maps:** https://maps.google.com/?cid=2535134757672170908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-cerquette-olevano-romano-olevano-romano.it.html

### 2. B&B LE TERRAZZE
- **id:** `e8399d07-b4f2-4d20-b84e-c9569a30dd4e`
- **source:** onboarding
- **slug:** `b-b-le-terrazze-olevano-sul-tusciano`
- **città:** Olevano sul Tusciano
- **indirizzo:** VIA ACHILLE VIANELLI, N° 13, 84062 Olevano sul Tusciano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-terrazze-olevano-sul-tusciano
- **sito:** https://recommendedbyali.com/le-terrazze-olevano-sul-tusciano-italy
- **Google Maps:** https://maps.google.com/?cid=17752508734772163531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-terrazze-olevano-sul-tusciano.it.html

### 3. La Corte e L'Uva
- **id:** `698046d2-c759-426c-b71b-a9b75c66e59e`
- **source:** onboarding
- **slug:** `la-corte-e-l-uva-olgiate-comasco`
- **città:** Olgiate Comasco
- **indirizzo:** Via A. Volta, 16, 22077 Olgiate Comasco CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-e-l-uva-olgiate-comasco
- **sito:** http://lacorteeluva.it/
- **Google Maps:** https://maps.google.com/?cid=10093719741836410781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-e-l-uva-olgiate-comasco.it.html

### 4. La Maison di Gio & Gio
- **id:** `f68e34f6-1e61-4e18-b1fb-31c666a4dfeb`
- **source:** onboarding
- **slug:** `la-maison-di-gio-gio-olgiate-comasco`
- **città:** Olgiate Comasco
- **indirizzo:** Via Pier Amato Perretta, 19 a, 22077 Olgiate Comasco CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-maison-di-gio-gio-olgiate-comasco
- **sito:** https://www.lamaisondigioegio.com/
- **Google Maps:** https://maps.google.com/?cid=1977120302738419105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-maison-di-gio-gio-olgiate-comasco.it.html

### 5. Il Giuggiolo Bed & Breakfast
- **id:** `422be9f3-6d0f-4b15-a3c2-d0ca34b44e99`
- **source:** onboarding
- **slug:** `il-giuggiolo-bed-breakfast-burago-di-molgora`
- **città:** Olgiate Molgora
- **indirizzo:** Via Panoramica, 18, 23887 Olgiate Molgora LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giuggiolo-bed-breakfast-burago-di-molgora
- **sito:** http://www.giuggiolo.it/
- **Google Maps:** https://maps.google.com/?cid=12641991327308370510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giuggiolo-bed-breakfast-burago-di-molgora.it.html

### 6. La Casetta Verde B&B
- **id:** `dbb37233-c900-4461-bc03-4836481e9280`
- **source:** onboarding
- **slug:** `la-casetta-verde-b-b-burago-di-molgora`
- **città:** Olgiate Molgora
- **indirizzo:** Via Mirasole, 109, 23887 Olgiate Molgora LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-verde-b-b-burago-di-molgora
- **sito:** https://www.lacasettaverde-bnb.it/
- **Google Maps:** https://maps.google.com/?cid=701081221480652362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-verde-b-b-burago-di-molgora.it.html

### 7. Hotel D120
- **id:** `4aeddd16-e150-423c-968a-54040d901971`
- **source:** onboarding
- **slug:** `hotel-d120-olgiate-olona`
- **città:** Olgiate Olona
- **indirizzo:** Via Armando Diaz, 120, 21057 Olgiate Olona VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-d120-olgiate-olona
- **sito:** https://www.hoteld120.com/
- **Google Maps:** https://maps.google.com/?cid=8188500657303155393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-d120-olgiate-olona.it.html

### 8. MO.OM Hotel
- **id:** `95593978-ac74-4175-96bb-c33b4a9994c4`
- **source:** onboarding
- **slug:** `mo-om-hotel-olgiate-olona`
- **città:** Olgiate Olona
- **indirizzo:** Via S. Francesco D'Assisi, 15, 21057 Olgiate Olona VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mo-om-hotel-olgiate-olona
- **sito:** https://www.moomhotel.com/?utm_source=google&utm_medium=organic&utm_campaign=GMB
- **Google Maps:** https://maps.google.com/?cid=1122934664910190871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mo-om-hotel-olgiate-olona.it.html

### 9. St. Gregory B&B
- **id:** `608c9106-9ac3-4786-82a5-caf02319cc3d`
- **source:** onboarding
- **slug:** `st-gregory-b-b-buscate`
- **città:** Olgiate Olona
- **indirizzo:** Piazza S. Gregorio, 5/6, 21057 Olgiate Olona VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/st-gregory-b-b-buscate
- **sito:** https://beb.it/stgregory/it/
- **Google Maps:** https://maps.google.com/?cid=6055946024657815755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/st-gregory-b-b-buscate.it.html

### 10. BlueLake Inn
- **id:** `ab9977c7-dde8-4698-aa09-6406fe5abe8b`
- **source:** onboarding
- **slug:** `bluelake-inn-olginate`
- **città:** Olginate
- **indirizzo:** Via Cesare Cantù, lato sinistro, 7, 23854 Olginate LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bluelake-inn-olginate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14849212120885780562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bluelake-inn-olginate.it.html

### 11. Gli olivi
- **id:** `0ec8d58e-e087-4aba-9dc6-170cd767ae66`
- **source:** onboarding
- **slug:** `gli-olivi-benetutti`
- **città:** Oliena
- **indirizzo:** Via Alghero, 6, 08025 Oliena NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gli-olivi-benetutti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12177861171087343335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gli-olivi-benetutti.it.html

### 12. Locanda Tipica Sa Corte
- **id:** `7a4c852c-572c-445d-83f9-f5011b788674`
- **source:** onboarding
- **slug:** `locanda-tipica-sa-corte-benetutti`
- **città:** Oliena
- **indirizzo:** Via Nuoro, 138, 08025 Oliena NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-tipica-sa-corte-benetutti
- **sito:** http://www.sacorte.it/
- **Google Maps:** https://maps.google.com/?cid=3128377700656764846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-tipica-sa-corte-benetutti.it.html

### 13. B&B La Gatta Bianca
- **id:** `f8969eae-2cf1-40f6-9460-f296a8e5588c`
- **source:** onboarding
- **slug:** `b-b-la-gatta-bianca-oliveri`
- **città:** Oliveri
- **indirizzo:** Via Giacomo Matteotti, 8, 98060 Oliveri ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-gatta-bianca-oliveri
- **sito:** http://www.beblagattabianca.it/
- **Google Maps:** https://maps.google.com/?cid=17008349746661385673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-gatta-bianca-oliveri.it.html

### 14. Hotel Riviera Azzurra Ristorante
- **id:** `9e2772da-12d3-4ed3-a169-be400846560d`
- **source:** onboarding
- **slug:** `hotel-riviera-azzurra-ristorante-oliveri`
- **città:** Oliveri
- **indirizzo:** Via del Mare, 1, 98060 Oliveri ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riviera-azzurra-ristorante-oliveri
- **sito:** https://www.rivierazzurraoliveri.it/
- **Google Maps:** https://maps.google.com/?cid=6861490216858495364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riviera-azzurra-ristorante-oliveri.it.html

### 15. La Ruota
- **id:** `0cfcbf2e-4162-4d9a-8294-55ae4a3bb166`
- **source:** onboarding
- **slug:** `la-ruota-oliveri`
- **città:** Oliveri
- **indirizzo:** Via Cristoforo Colombo, 17, 98060 Oliveri ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ruota-oliveri
- **sito:** https://www.laruotadioliveri.it/
- **Google Maps:** https://maps.google.com/?cid=15903990367095687217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ruota-oliveri.it.html

### 16. Scirocco House
- **id:** `08a7c8f5-e8b3-499b-a83d-adaaebf78d62`
- **source:** onboarding
- **slug:** `scirocco-house-oliveri`
- **città:** Oliveri
- **indirizzo:** Via Salvatore Quasimodo, 2, 98060 Oliveri ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/scirocco-house-oliveri
- **sito:** https://sciroccohouse.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=1569788844717315773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/scirocco-house-oliveri.it.html

### 17. Sea Elegance Home Holiday
- **id:** `650387d4-c780-40f7-b198-f7ce2ef19fab`
- **source:** onboarding
- **slug:** `sea-elegance-home-holiday-oliveri`
- **città:** Oliveri
- **indirizzo:** Via Diodoro, 16, 98060 Oliveri ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sea-elegance-home-holiday-oliveri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4311423772173138860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sea-elegance-home-holiday-oliveri.it.html

### 18. B&B - Casa Vacanze il Vicolo - Oliveto Citra
- **id:** `db4d04b8-800f-4e93-9095-93325d49338d`
- **source:** onboarding
- **slug:** `b-b-casa-vacanze-il-vicolo-oliveto-citra-oliveto-citra`
- **città:** Oliveto Citra
- **indirizzo:** Via Plebiscito, 84020 Oliveto Citra SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-vacanze-il-vicolo-oliveto-citra-oliveto-citra
- **sito:** https://completedstay.com/bnb-il-vicolo-oliveto-citra/
- **Google Maps:** https://maps.google.com/?cid=7967081833735331150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-vacanze-il-vicolo-oliveto-citra-oliveto-citra.it.html

### 19. B&B Tenuta Bianca
- **id:** `017a64b9-e867-4cbd-8dbc-de3c2a3af217`
- **source:** onboarding
- **slug:** `b-b-tenuta-bianca-caposele`
- **città:** Oliveto Citra
- **indirizzo:** Via dell'Anfiteatro, 29, 84020 Oliveto Citra SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tenuta-bianca-caposele
- **sito:** http://bnb-tenutabianca.com.es/
- **Google Maps:** https://maps.google.com/?cid=1310292314433879557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tenuta-bianca-caposele.it.html

### 20. La Plaza Affittacamere Ollolai
- **id:** `085f4fa4-6d40-4de3-b858-715f11e95403`
- **source:** onboarding
- **slug:** `la-plaza-affittacamere-ollolai-ollolai`
- **città:** Ollolai
- **indirizzo:** Piazza Guglielmo Marconi, 4, 08020 Ollolai NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-plaza-affittacamere-ollolai-ollolai
- **sito:** http://laplazaaffittacamereollolai.it/
- **Google Maps:** https://maps.google.com/?cid=5018279893806348240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-plaza-affittacamere-ollolai-ollolai.it.html

### 21. Albergo Residence Mont Gelè
- **id:** `acf00de1-5d2a-4cd5-8758-2cca2d0db80d`
- **source:** onboarding
- **slug:** `albergo-residence-mont-gele-ollomont`
- **città:** Ollomont
- **indirizzo:** Frazione Voueces, 3, 11010 Ollomont AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-residence-mont-gele-ollomont
- **sito:** http://www.montgele.it/
- **Google Maps:** https://maps.google.com/?cid=10721115481967327751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-residence-mont-gele-ollomont.it.html

### 22. Affittacamere Ciro
- **id:** `4d7aeeea-cd1c-4d71-807a-9c0b63a17d63`
- **source:** onboarding
- **slug:** `affittacamere-ciro-olmeneta`
- **città:** Olmeneta
- **indirizzo:** Via Graffignana, 7, 26010 Olmeneta CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-ciro-olmeneta
- **sito:** https://www.booking.com/hotel/it/affittacamere-olmeneta.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=12008896349837359733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-ciro-olmeneta.it.html

### 23. Agriturismo I Due Angeli
- **id:** `a00b70f9-0eee-407e-85e0-5be7c3b3235e`
- **source:** onboarding
- **slug:** `agriturismo-i-due-angeli-ome`
- **città:** Ome
- **indirizzo:** Via Pianello, 19, 25050 Ome BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-due-angeli-ome
- **sito:** http://www.dueangeli.it/
- **Google Maps:** https://maps.google.com/?cid=9642328620715376477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-due-angeli-ome.it.html

### 24. b&b Ai Bonde
- **id:** `f3df40b2-328b-4573-b2bc-3ece8d61df0c`
- **source:** onboarding
- **slug:** `b-b-ai-bonde-ome`
- **città:** Ome
- **indirizzo:** Via A. Manzoni, 23, 25050 Ome BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ai-bonde-ome
- **sito:** https://www.booking.com/Share-BA0X3k
- **Google Maps:** https://maps.google.com/?cid=3807806621738702686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ai-bonde-ome.it.html

### 25. B&B CASA DEL VICOLO
- **id:** `0158aecb-9ee0-4727-80c3-ffd05462e786`
- **source:** onboarding
- **slug:** `b-b-casa-del-vicolo-ome`
- **città:** Ome
- **indirizzo:** Vicolo Nas, 10, 25050 Ome BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-del-vicolo-ome
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6157972556615184461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-del-vicolo-ome.it.html

### 26. Corte Martinola Bed & Breakfast in Franciacorta
- **id:** `b0865ebc-00fe-4ecb-806f-83c39cace9be`
- **source:** onboarding
- **slug:** `corte-martinola-bed-breakfast-in-franciacorta-ome`
- **città:** Ome
- **indirizzo:** Vicolo Martinola, 3, 25050 Ome BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-martinola-bed-breakfast-in-franciacorta-ome
- **sito:** https://www.cortemartinola.it/
- **Google Maps:** https://maps.google.com/?cid=10579562680007793990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-martinola-bed-breakfast-in-franciacorta-ome.it.html

### 27. Hotel La Fonte
- **id:** `3fcf7464-7198-448b-bf96-70616dd8a93b`
- **source:** onboarding
- **slug:** `hotel-la-fonte-ome`
- **città:** Ome
- **indirizzo:** Via dei Sabbioni, 16, 25050 Ome BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-fonte-ome
- **sito:** http://www.lafontehotelfranciacorta.it/
- **Google Maps:** https://maps.google.com/?cid=8137031995665356307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-fonte-ome.it.html

### 28. Hotel-Ristorante San Michele
- **id:** `c7c24547-31e2-46dc-90c8-c32f858ab13c`
- **source:** onboarding
- **slug:** `hotel-ristorante-san-michele-ome`
- **città:** Ome
- **indirizzo:** Via S. Michele, 5, 25050 Ome BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-san-michele-ome
- **sito:** https://ristorantesanmiche9.wixstudio.com/my-site-2
- **Google Maps:** https://maps.google.com/?cid=7169635706795751420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-san-michele-ome.it.html

### 29. Ome sweet Ome
- **id:** `605eea85-eb34-4336-878d-8e5b562c531e`
- **source:** onboarding
- **slug:** `ome-sweet-ome-ome`
- **città:** Ome
- **indirizzo:** Via Cerezzata, 19, 25050 Ome BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ome-sweet-ome-ome
- **sito:** http://www.omesweetomefranciacorta.com/
- **Google Maps:** https://maps.google.com/?cid=1180561023932154427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ome-sweet-ome-ome.it.html

### 30. BB Antica Corte di Omegna
- **id:** `39eddf98-6ecd-457d-9785-80c3f3bef80a`
- **source:** onboarding
- **slug:** `bb-antica-corte-di-omegna-omegna`
- **città:** Omegna
- **indirizzo:** Via Curotti, 74, 28887 Omegna VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-antica-corte-di-omegna-omegna
- **sito:** http://bnb-anticacorte.com.es/
- **Google Maps:** https://maps.google.com/?cid=15292156481462031014&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-antica-corte-di-omegna-omegna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 217 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Casa Pucci Milano
- **id:** `28807bc8-53f1-4255-b6d2-3000109bafc9`
- **source:** onboarding
- **slug:** `b-b-casa-pucci-milano-bresso`
- **città:** Bresso
- **indirizzo:** Via Dante Alighieri, 14a, 20091 Bresso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-pucci-milano-bresso
- **sito:** https://casapuccimilano.it/
- **Google Maps:** https://maps.google.com/?cid=12827041493628089803&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-pucci-milano-bresso.it.html

### 2. Casa Alice Guest House
- **id:** `387a9f1b-656c-4918-afca-54d03a167307`
- **source:** onboarding
- **slug:** `casa-alice-guest-house-bresso`
- **città:** Bresso
- **indirizzo:** Via Edmondo De Amicis, 10, 20091 Bresso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-alice-guest-house-bresso
- **sito:** http://www.casaalice.it/
- **Google Maps:** https://maps.google.com/?cid=10612067427061099879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-alice-guest-house-bresso.it.html

### 3. Neo Hotel
- **id:** `a09fe448-0ee1-4f64-b850-ef24cfcbf5d6`
- **source:** onboarding
- **slug:** `neo-hotel-bresso`
- **città:** Bresso
- **indirizzo:** Via XXV Aprile, 49/51, 20091 Bresso MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/neo-hotel-bresso
- **sito:** https://www.neohotel.it/?utm_source=google&utm_medium=organic&utm_campaign=GMB
- **Google Maps:** https://maps.google.com/?cid=434386367796725049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/neo-hotel-bresso.it.html

### 4. Agriturismo La Betulla
- **id:** `a223fc33-e426-4b1b-85e6-1da354361d21`
- **source:** onboarding
- **slug:** `agriturismo-la-betulla-brezzo-di-bedero`
- **città:** Brezzo di Bedero
- **indirizzo:** Via Belmonte, 50, 21010 Brezzo di Bedero VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-betulla-brezzo-di-bedero
- **sito:** http://www.agriturismobetulla.com/
- **Google Maps:** https://maps.google.com/?cid=2666771177948507065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-betulla-brezzo-di-bedero.it.html

### 5. Agriturismo Tschang Wilma
- **id:** `e2e2df25-9208-430c-bcde-94113c06ad97`
- **source:** onboarding
- **slug:** `agriturismo-tschang-wilma-brezzo-di-bedero`
- **città:** Brezzo di Bedero
- **indirizzo:** 9, via Pira Pianeggi, 21010 Caldè VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tschang-wilma-brezzo-di-bedero
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4007008290793917909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tschang-wilma-brezzo-di-bedero.it.html

### 6. Luino Casa Amatissima
- **id:** `8b79533b-4fe0-40d9-aab9-b6aefb4e7129`
- **source:** onboarding
- **slug:** `luino-casa-amatissima-brezzo-di-bedero`
- **città:** Brezzo di Bedero
- **indirizzo:** Via Portovaltravaglia, 16, 21010 Brezzo di Bedero VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luino-casa-amatissima-brezzo-di-bedero
- **sito:** https://stayedhotel.com/casa-amatissima-italy
- **Google Maps:** https://maps.google.com/?cid=8096933398503223021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luino-casa-amatissima-brezzo-di-bedero.it.html

### 7. Albergo della Ceramica
- **id:** `678d90a5-13d1-4421-82da-bd748a1aa41c`
- **source:** onboarding
- **slug:** `albergo-della-ceramica-briaglia`
- **città:** Briaglia
- **indirizzo:** Via XX Settembre, 2, 12089 Villanova Mondovì CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-della-ceramica-briaglia
- **sito:** http://www.albergodellaceramica.it/
- **Google Maps:** https://maps.google.com/?cid=7818126617181904981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-della-ceramica-briaglia.it.html

### 8. B&B Bricco della Guardia
- **id:** `3ba7ad06-3080-4cea-847d-bd97b136bf4b`
- **source:** onboarding
- **slug:** `b-b-bricco-della-guardia-briaglia`
- **città:** Briaglia
- **indirizzo:** Via A. Borsarelli, 37/a, 12080 Briaglia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bricco-della-guardia-briaglia
- **sito:** https://briccodellaguardia.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=3816165249822320537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bricco-della-guardia-briaglia.it.html

### 9. B&B Bricco Fiore
- **id:** `225f4c98-bd80-4bfe-9ad9-9d71d859d6fe`
- **source:** onboarding
- **slug:** `b-b-bricco-fiore-briaglia`
- **città:** Briaglia
- **indirizzo:** Via Niella Tanaro, 5, 12080 Briaglia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bricco-fiore-briaglia
- **sito:** http://www.briccofiore.it/
- **Google Maps:** https://maps.google.com/?cid=2365413655621834504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bricco-fiore-briaglia.it.html

### 10. B&B Caplin
- **id:** `b8ee2e03-291a-45e2-b4ea-6384dc130745`
- **source:** onboarding
- **slug:** `b-b-caplin-briaglia`
- **città:** Briaglia
- **indirizzo:** Via Località Gratteria, 11, 12084 Mondovì CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-caplin-briaglia
- **sito:** http://caplin.bookmysuite.top/
- **Google Maps:** https://maps.google.com/?cid=2859961296814261680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-caplin-briaglia.it.html

### 11. Casa Calleri
- **id:** `00a2e768-0cd7-42b5-9d51-f9fda47c4239`
- **source:** onboarding
- **slug:** `casa-calleri-briaglia`
- **città:** Briaglia
- **indirizzo:** Via A. Borsarelli, 6, 12080 Briaglia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-calleri-briaglia
- **sito:** http://www.casacalleri.it/
- **Google Maps:** https://maps.google.com/?cid=17668493783027298529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-calleri-briaglia.it.html

### 12. Dimora della Posta
- **id:** `e9276c36-68c7-43c7-8620-0e9eab28cf45`
- **source:** onboarding
- **slug:** `dimora-della-posta-briaglia`
- **città:** Briaglia
- **indirizzo:** Corso Statuto, 16, 12084 Mondovì CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-della-posta-briaglia
- **sito:** https://dimoradellaposta.com/
- **Google Maps:** https://maps.google.com/?cid=5411076384958894135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-della-posta-briaglia.it.html

### 13. Relais Colle Messino
- **id:** `878e64ee-bed0-4d99-b24f-aafc01f2cf30`
- **source:** onboarding
- **slug:** `relais-colle-messino-briaglia`
- **città:** Briaglia
- **indirizzo:** Via Ellero Tetti, 14, 12080 Briaglia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-colle-messino-briaglia
- **sito:** http://www.relaiscollemessino.it/
- **Google Maps:** https://maps.google.com/?cid=17336569417065450237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-colle-messino-briaglia.it.html

### 14. Albergo Solari
- **id:** `80664f67-ea93-4e5b-83c6-85da94037501`
- **source:** onboarding
- **slug:** `albergo-solari-briatico`
- **città:** Briatico
- **indirizzo:** Via Gabriele d'Annunzio, 30, 89817 Briatico VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-solari-briatico
- **sito:** https://www.hotelscheck-in.com/hotelsolari/it/
- **Google Maps:** https://maps.google.com/?cid=6119436220050631058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-solari-briatico.it.html

### 15. B&B Il Giardino Sul Mare
- **id:** `2b499069-3a31-4e27-b22f-2c5fdde64363`
- **source:** onboarding
- **slug:** `b-b-il-giardino-sul-mare-briatico`
- **città:** Briatico
- **indirizzo:** SS522, 89817 Briatico VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-sul-mare-briatico
- **sito:** https://bbilgiardinosulmare.it/
- **Google Maps:** https://maps.google.com/?cid=11354102447784336905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-sul-mare-briatico.it.html

### 16. B&B La casa di Tina - Briatico
- **id:** `75b4ccd3-6285-492e-8b1c-14c3d00abbf4`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-tina-briatico-briatico`
- **città:** Briatico
- **indirizzo:** Via Lungomare, 69, 89817 Briatico VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-tina-briatico-briatico
- **sito:** http://casaditina.calabria.it/
- **Google Maps:** https://maps.google.com/?cid=11953098798994398094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-tina-briatico-briatico.it.html

### 17. Bed And Breakfast Coral Blue
- **id:** `d9fb1aec-528a-4eda-96cc-2e31dab8f4a3`
- **source:** onboarding
- **slug:** `bed-and-breakfast-coral-blue-briatico`
- **città:** Briatico
- **indirizzo:** S.p.Triparni Portosalvo, 89900 Briatico VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-coral-blue-briatico
- **sito:** http://www.coral-blue.it/
- **Google Maps:** https://maps.google.com/?cid=17232487853663031376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-coral-blue-briatico.it.html

### 18. Hotel Costa Bella
- **id:** `f4b502ca-a71c-4c6f-b537-980965cb4c25`
- **source:** onboarding
- **slug:** `hotel-costa-bella-briatico`
- **città:** Briatico
- **indirizzo:** Strada St, Località Solaro, 522, 89817 Briatico VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-costa-bella-briatico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8778071327380673736&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-costa-bella-briatico.it.html

### 19. Hotel Granduca
- **id:** `238872b3-863d-4e2c-a3cd-a632154eaece`
- **source:** onboarding
- **slug:** `hotel-granduca-briatico`
- **città:** Briatico
- **indirizzo:** Contrada scrugli, 89817 Briatico VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-granduca-briatico
- **sito:** http://www.granducahotel.it/
- **Google Maps:** https://maps.google.com/?cid=6941367586684976321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-granduca-briatico.it.html

### 20. Palazzo Marzano
- **id:** `e3eec4fa-700e-4e1e-b714-52987206e833`
- **source:** onboarding
- **slug:** `palazzo-marzano-briatico`
- **città:** Briatico
- **indirizzo:** Corso Margherita, 89817 Briatico VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-marzano-briatico
- **sito:** http://www.palazzomarzano.it/
- **Google Maps:** https://maps.google.com/?cid=17058605043871460768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-marzano-briatico.it.html

### 21. Residenza La Meridiana
- **id:** `7f7ddfac-0723-4063-b425-fa92621365f2`
- **source:** onboarding
- **slug:** `residenza-la-meridiana-briatico`
- **città:** Briatico
- **indirizzo:** Corso Margherita, 46, 89817 Briatico VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-la-meridiana-briatico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16631886944042497857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-la-meridiana-briatico.it.html

### 22. Villa Paglianiti - Your Family Residence !
- **id:** `33f9fcbd-3a05-47c9-a925-daabec695923`
- **source:** onboarding
- **slug:** `villa-paglianiti-your-family-residence-briatico`
- **città:** Briatico
- **indirizzo:** Contrada, Località la Brace, 1, 89817 Briatico VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-paglianiti-your-family-residence-briatico
- **sito:** https://www.villapaglianiti.it/
- **Google Maps:** https://maps.google.com/?cid=4339857248160169639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-paglianiti-your-family-residence-briatico.it.html

### 23. Villaggio Hotel Lido San Giuseppe
- **id:** `fa87d16c-acf7-487f-a6e9-430912b08208`
- **source:** onboarding
- **slug:** `villaggio-hotel-lido-san-giuseppe-briatico`
- **città:** Briatico
- **indirizzo:** Loc. Brace, 89817 Briatico VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-hotel-lido-san-giuseppe-briatico
- **sito:** https://www.villaggiosangiuseppe.it/
- **Google Maps:** https://maps.google.com/?cid=6567596463604211925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-hotel-lido-san-giuseppe-briatico.it.html

### 24. Agriturismo Bacca Blu
- **id:** `6a427012-91c0-4c11-b5fc-3a3529c342b8`
- **source:** onboarding
- **slug:** `agriturismo-bacca-blu-bricherasio`
- **città:** Bricherasio
- **indirizzo:** Str. Rivà, 31, 10060 Bricherasio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bacca-blu-bricherasio
- **sito:** http://www.baccablu.it/
- **Google Maps:** https://maps.google.com/?cid=1610289404867621093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bacca-blu-bricherasio.it.html

### 25. Agriturismo La Casetta - Ristorante - B&B
- **id:** `9c853dd4-dbda-405e-880a-2909c75dda25`
- **source:** onboarding
- **slug:** `agriturismo-la-casetta-ristorante-b-b-bricherasio`
- **città:** Bricherasio
- **indirizzo:** Str. Cuccia, 25, 10060 Bricherasio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-casetta-ristorante-b-b-bricherasio
- **sito:** https://lacasettadimonica.com/
- **Google Maps:** https://maps.google.com/?cid=6837152682704202096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-casetta-ristorante-b-b-bricherasio.it.html

### 26. Agriturismo Turina - B&B a Bricherasio
- **id:** `b3852d75-22a1-4795-ac92-a2ad39a49fc0`
- **source:** onboarding
- **slug:** `agriturismo-turina-b-b-a-bricherasio-bricherasio`
- **città:** Bricherasio
- **indirizzo:** Str. Tagliarea, 16, 10060 Bricherasio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-turina-b-b-a-bricherasio-bricherasio
- **sito:** http://www.agriturismoturina.it/
- **Google Maps:** https://maps.google.com/?cid=11624626250587401166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-turina-b-b-a-bricherasio-bricherasio.it.html

### 27. B&B Agrialpi
- **id:** `29da96d8-e9d0-4e22-805a-4e9997dade36`
- **source:** onboarding
- **slug:** `b-b-agrialpi-bricherasio`
- **città:** Bricherasio
- **indirizzo:** Str. Roncaglia, 35, 10060 Bricherasio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-agrialpi-bricherasio
- **sito:** http://www.agrialpi.com/
- **Google Maps:** https://maps.google.com/?cid=12307081513246726156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-agrialpi-bricherasio.it.html

### 28. B&B Le Mimose
- **id:** `1b0a65ef-fc2b-45a0-b7b7-4f6750784ec4`
- **source:** onboarding
- **slug:** `b-b-le-mimose-bricherasio`
- **città:** Bricherasio
- **indirizzo:** Str. Cesani Sardegna, 52, 10060 Bricherasio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-mimose-bricherasio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14350670238556894752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-mimose-bricherasio.it.html

### 29. B&B Villa Tagliarea - Eventi e Soggiorni
- **id:** `28e62d94-1b5f-499c-9c96-507f305504c3`
- **source:** onboarding
- **slug:** `b-b-villa-tagliarea-eventi-e-soggiorni-bricherasio`
- **città:** Bricherasio
- **indirizzo:** Str. Rivà, 49, 10060 Bricherasio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-tagliarea-eventi-e-soggiorni-bricherasio
- **sito:** http://www.villatagliarea.com/
- **Google Maps:** https://maps.google.com/?cid=9083117908131958168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-tagliarea-eventi-e-soggiorni-bricherasio.it.html

### 30. Cascina Marie Location e Beb
- **id:** `0bf48b15-c467-4f10-858a-c0fd75b15a03`
- **source:** onboarding
- **slug:** `cascina-marie-location-e-beb-bricherasio`
- **città:** Bricherasio
- **indirizzo:** Str. Avaro, 4, 10060 Bricherasio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-marie-location-e-beb-bricherasio
- **sito:** https://cascinamarie-spaziolistici.it/
- **Google Maps:** https://maps.google.com/?cid=7343567178497473079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-marie-location-e-beb-bricherasio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 075 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Osteria dei Segreti Spa Resort
- **id:** `1c67cf4d-e695-4908-b4a4-03135ebd60f0`
- **source:** onboarding
- **slug:** `osteria-dei-segreti-spa-resort-appignano`
- **città:** Appignano
- **indirizzo:** Contrada Verdefiore, 41, 62010 Appignano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/osteria-dei-segreti-spa-resort-appignano
- **sito:** https://www.osteriadeisegreti.com/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=2624758450554342570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/osteria-dei-segreti-spa-resort-appignano.it.html

### 2. Relais La Colombaia
- **id:** `1ee97855-b3b6-49a7-83ac-7f1faa4c2e9f`
- **source:** onboarding
- **slug:** `relais-la-colombaia-appignano`
- **città:** Appignano
- **indirizzo:** Contrada Carreggiano, 62010 Appignano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-la-colombaia-appignano
- **sito:** https://www.la-colombaia.it/
- **Google Maps:** https://maps.google.com/?cid=314185428625556974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-la-colombaia-appignano.it.html

### 3. Ristorante Country House La Colombaia
- **id:** `76c5b9ac-81d1-4944-8399-e43e9b56b93c`
- **source:** onboarding
- **slug:** `ristorante-country-house-la-colombaia-appignano`
- **città:** Appignano
- **indirizzo:** Contrada Carreggiano, 10, 62010 Appignano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-country-house-la-colombaia-appignano
- **sito:** https://ristorante.la-colombaia.it/
- **Google Maps:** https://maps.google.com/?cid=17705342598433936558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-country-house-la-colombaia-appignano.it.html

### 4. Villa Verdefiore
- **id:** `9a7783bf-e23a-4ead-9710-ff7dc5d00996`
- **source:** onboarding
- **slug:** `villa-verdefiore-appignano`
- **città:** Appignano
- **indirizzo:** Contrada Verdefiore, 43/a, 62010 Appignano MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-verdefiore-appignano
- **sito:** https://www.villaverdefiore.it/it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=9579441984391847182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-verdefiore-appignano.it.html

### 5. Il Gigante
- **id:** `e532a35d-1615-4e5d-8ba9-bcd36d35cdf4`
- **source:** onboarding
- **slug:** `il-gigante-appignano-del-tronto`
- **città:** Appignano del Tronto
- **indirizzo:** Contrada Valle Orta, 63083 Appignano del Tronto AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-gigante-appignano-del-tronto
- **sito:** https://www.facebook.com/ilgiganteap/
- **Google Maps:** https://maps.google.com/?cid=5281048416760812262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-gigante-appignano-del-tronto.it.html

### 6. Albergo "Arisch"
- **id:** `a4c57583-4750-4cb9-9c1b-fd445280b82c`
- **source:** onboarding
- **slug:** `albergo-arisch-aprica`
- **città:** Aprica
- **indirizzo:** Via Privata Gemelli, Sn, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-arisch-aprica
- **sito:** http://www.hotelarisch.com/
- **Google Maps:** https://maps.google.com/?cid=11497490662062026983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-arisch-aprica.it.html

### 7. Albergo "Ginepro"
- **id:** `73d2c179-aec9-4754-bd37-8a8b46bfbeb6`
- **source:** onboarding
- **slug:** `albergo-ginepro-aprica`
- **città:** Aprica
- **indirizzo:** Via Adamello, 27, 23031 Aprica BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ginepro-aprica
- **sito:** http://www.hotelgineproaprica.com/
- **Google Maps:** https://maps.google.com/?cid=11218966989757106452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ginepro-aprica.it.html

### 8. Albergo Aprica
- **id:** `661d53dd-b322-492b-a0f2-7542852afec1`
- **source:** onboarding
- **slug:** `albergo-aprica-aprica`
- **città:** Aprica
- **indirizzo:** Corso Roma, 253, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-aprica-aprica
- **sito:** http://www.hotelaprica.it/
- **Google Maps:** https://maps.google.com/?cid=6963276784902237425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-aprica-aprica.it.html

### 9. Albergo Cioccarelli
- **id:** `de68de09-bae3-4f1f-956d-3ed5e710db5b`
- **source:** onboarding
- **slug:** `albergo-cioccarelli-aprica`
- **città:** Aprica
- **indirizzo:** Via Adamello, 10, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cioccarelli-aprica
- **sito:** http://www.albergocioccarelli.com/
- **Google Maps:** https://maps.google.com/?cid=9302183400343005117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cioccarelli-aprica.it.html

### 10. Appartamenti Vacanze Aprica
- **id:** `bbb66875-962e-4d71-b886-d4af6605fe89`
- **source:** onboarding
- **slug:** `appartamenti-vacanze-aprica-aprica`
- **città:** Aprica
- **indirizzo:** Via Europa, 39, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-vacanze-aprica-aprica
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5336887807938584020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-vacanze-aprica-aprica.it.html

### 11. B&B Penak
- **id:** `ba27c8af-d7dd-4f6c-8b83-77306e439ac5`
- **source:** onboarding
- **slug:** `b-b-penak-aprica`
- **città:** Aprica
- **indirizzo:** Corso Roma, 200, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-penak-aprica
- **sito:** http://www.penakvaltellina.com/
- **Google Maps:** https://maps.google.com/?cid=4032959479191530869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-penak-aprica.it.html

### 12. Cristallo Wellness Hotel
- **id:** `44e5c853-da3e-4bf5-ac94-b9e7637fac03`
- **source:** onboarding
- **slug:** `cristallo-wellness-hotel-aprica`
- **città:** Aprica
- **indirizzo:** Via Pineta, 2, 25040 San Pietro BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cristallo-wellness-hotel-aprica
- **sito:** https://www.hotelcristalloaprica.it/
- **Google Maps:** https://maps.google.com/?cid=10057131079496897802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cristallo-wellness-hotel-aprica.it.html

### 13. Hotel Italia
- **id:** `fce2bf7c-606c-478a-ae08-f10ccf8169f0`
- **source:** onboarding
- **slug:** `hotel-italia-aprica`
- **città:** Aprica
- **indirizzo:** Corso Roma, 146, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-aprica
- **sito:** http://www.hotelitalia-aprica.com/
- **Google Maps:** https://maps.google.com/?cid=3651903545764680019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-aprica.it.html

### 14. Hotel Meublè Ambrosini
- **id:** `698fed15-be64-4d5e-9e3f-4be0d53f3d72`
- **source:** onboarding
- **slug:** `hotel-meuble-ambrosini-aprica`
- **città:** Aprica
- **indirizzo:** Via Magnolta, 7, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-meuble-ambrosini-aprica
- **sito:** https://www.hotelambrosini.it/
- **Google Maps:** https://maps.google.com/?cid=10419584500359189636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-meuble-ambrosini-aprica.it.html

### 15. Hotel Posta
- **id:** `c8fe3341-37fd-4fda-b25b-adc81eb84915`
- **source:** onboarding
- **slug:** `hotel-posta-aprica`
- **città:** Aprica
- **indirizzo:** Corso Roma, 16, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-posta-aprica
- **sito:** https://www.albergoposta.info/
- **Google Maps:** https://maps.google.com/?cid=12539746220100994453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-posta-aprica.it.html

### 16. Hotel Torena
- **id:** `85ae3653-03c4-4f56-ac05-ac3fa3d9e50f`
- **source:** onboarding
- **slug:** `hotel-torena-aprica`
- **città:** Aprica
- **indirizzo:** Corso Roma, 93, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torena-aprica
- **sito:** http://www.hoteltorena.com/
- **Google Maps:** https://maps.google.com/?cid=10066237131994356434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torena-aprica.it.html

### 17. Hotel Urri
- **id:** `86d0503b-c266-4ea0-a280-32253835140b`
- **source:** onboarding
- **slug:** `hotel-urri-aprica`
- **città:** Aprica
- **indirizzo:** Corso Roma, 80, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-urri-aprica
- **sito:** https://urri.com-book.com/
- **Google Maps:** https://maps.google.com/?cid=17640426730775331530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-urri-aprica.it.html

### 18. Hotel-Residence - San Lorenzo.
- **id:** `180dfdeb-ec7f-40af-a675-67e55d8608a6`
- **source:** onboarding
- **slug:** `hotel-residence-san-lorenzo-aprica`
- **città:** Aprica
- **indirizzo:** Via Palabione, 26, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-san-lorenzo-aprica
- **sito:** http://www.albergosanlorenzo.it/
- **Google Maps:** https://maps.google.com/?cid=17545948993816331052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-san-lorenzo-aprica.it.html

### 19. Residence Hotel Biancaneve
- **id:** `39e68448-e999-4e08-a457-bb6f9f53ae73`
- **source:** onboarding
- **slug:** `residence-hotel-biancaneve-aprica`
- **città:** Aprica
- **indirizzo:** Via Italia, 33, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-hotel-biancaneve-aprica
- **sito:** http://www.biancanevehotelresidence.it/
- **Google Maps:** https://maps.google.com/?cid=17615732281439852144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-hotel-biancaneve-aprica.it.html

### 20. Residence Hotel Serenella
- **id:** `72be2ce6-a95e-4432-be51-202cdd183dcb`
- **source:** onboarding
- **slug:** `residence-hotel-serenella-aprica`
- **città:** Aprica
- **indirizzo:** Via Europa, 142, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-hotel-serenella-aprica
- **sito:** http://www.serenella.eu/
- **Google Maps:** https://maps.google.com/?cid=14607278603646368965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-hotel-serenella-aprica.it.html

### 21. Residenza Stella Alpina
- **id:** `9553ce55-5dcc-4970-9005-f2c427cceb96`
- **source:** onboarding
- **slug:** `residenza-stella-alpina-aprica`
- **città:** Aprica
- **indirizzo:** Corso Roma, 3, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-stella-alpina-aprica
- **sito:** https://www.saintjane.it/hotel-and-resort/residence-stella-alpina/
- **Google Maps:** https://maps.google.com/?cid=16935064007164619783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-stella-alpina-aprica.it.html

### 22. Rezidence Baitone, Aprica
- **id:** `bc3ee856-41f2-474e-abdb-75a7795939b9`
- **source:** onboarding
- **slug:** `rezidence-baitone-aprica-aprica`
- **città:** Aprica
- **indirizzo:** Via Europa, 43, 23031 Aprica SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rezidence-baitone-aprica-aprica
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1520379957234837171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rezidence-baitone-aprica-aprica.it.html

### 23. Apricus Boutique Hotel
- **id:** `5ea381f3-8096-4966-a1f4-487f127e86f7`
- **source:** onboarding
- **slug:** `apricus-boutique-hotel-apricale`
- **città:** Apricale
- **indirizzo:** Via IV Novembre, 1, 18030 Apricale IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/apricus-boutique-hotel-apricale
- **sito:** http://www.apricuslocanda.com/?utm_source=google&utm_medium=wix_google_business_profile&utm_campaign=7960347010254145682
- **Google Maps:** https://maps.google.com/?cid=9537745532032733424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/apricus-boutique-hotel-apricale.it.html

### 24. Da Giua' Bed and Breakfast
- **id:** `4d048ab9-7e7f-4f4e-a98f-19d97125db81`
- **source:** onboarding
- **slug:** `da-giua-bed-and-breakfast-apricale`
- **città:** Apricale
- **indirizzo:** Piazza Vittorio Emanuele, II, 7, 18030 Apricale IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-giua-bed-and-breakfast-apricale
- **sito:** http://www.dagiua.it/
- **Google Maps:** https://maps.google.com/?cid=11967958157592903311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-giua-bed-and-breakfast-apricale.it.html

### 25. Da Marta
- **id:** `64132c81-f8da-4b08-a670-4dc0dd82e560`
- **source:** onboarding
- **slug:** `da-marta-apricale`
- **città:** Apricale
- **indirizzo:** Via Martiri della Liberta, 54, 18030 Apricale IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-marta-apricale
- **sito:** http://www.damarta.com/
- **Google Maps:** https://maps.google.com/?cid=6150438164512883544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-marta-apricale.it.html

### 26. La Favorita Apricale
- **id:** `2aa59639-7dd6-4d8c-b603-95771f280b65`
- **source:** onboarding
- **slug:** `la-favorita-apricale-apricale`
- **città:** Apricale
- **indirizzo:** Strada S. Pietro, 1, 18030 Apricale IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-favorita-apricale-apricale
- **sito:** http://www.lafavoritaapricale.com/
- **Google Maps:** https://maps.google.com/?cid=14522713515917940838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-favorita-apricale-apricale.it.html

### 27. Locanda Dei Carugi
- **id:** `fc2afb16-9af0-41bf-bfca-d8365debd8f4`
- **source:** onboarding
- **slug:** `locanda-dei-carugi-apricale`
- **città:** Apricale
- **indirizzo:** Via Roma, 12, 18030 Apricale IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-dei-carugi-apricale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16566392184147610294&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-dei-carugi-apricale.it.html

### 28. Muntaecara
- **id:** `97d97f05-bf65-42cc-99a9-d61137db7f17`
- **source:** onboarding
- **slug:** `muntaecara-apricale`
- **città:** Apricale
- **indirizzo:** A, Via Fiume, 14, 18030 Apricale IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/muntaecara-apricale
- **sito:** http://www.muntaecara.it/
- **Google Maps:** https://maps.google.com/?cid=16455257330943848390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/muntaecara-apricale.it.html

### 29. B&B Federico II
- **id:** `63a3746e-fdd8-43cc-9cef-a51cd7bba3bc`
- **source:** onboarding
- **slug:** `b-b-federico-ii-apricena`
- **città:** Apricena
- **indirizzo:** Corso Generale Torelli, 71011 Apricena FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-federico-ii-apricena
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15278746445574673061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-federico-ii-apricena.it.html

### 30. B&B LUXURY ROOM E SPA
- **id:** `9fc078ee-0c08-47f8-8746-6e62bcfa97bb`
- **source:** onboarding
- **slug:** `b-b-luxury-room-e-spa-apricena`
- **città:** Apricena
- **indirizzo:** Viale Papa Giovanni XXIII, 33, 71011 Apricena FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-luxury-room-e-spa-apricena
- **sito:** https://wellstay.eu/bb-luxury-room-spa-apricena/
- **Google Maps:** https://maps.google.com/?cid=1298704225445966861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-luxury-room-e-spa-apricena.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

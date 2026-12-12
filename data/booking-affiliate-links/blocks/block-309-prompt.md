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

## Batch 309 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Residence Albergo Tre Re
- **id:** `f8b48ad8-cb73-46e1-ab0e-fa3010a73895`
- **source:** onboarding
- **slug:** `residence-albergo-tre-re-carpineti`
- **città:** Carpineti
- **indirizzo:** Via Roma, 17, 42035 Castelnovo ne' Monti RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-albergo-tre-re-carpineti
- **sito:** http://www.residencetrere.it/
- **Google Maps:** https://maps.google.com/?cid=10258817702093182912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-albergo-tre-re-carpineti.it.html

### 2. Ristorante Al Ciocco
- **id:** `f6b970f1-3b35-429b-a5da-a9ad43ce3cba`
- **source:** onboarding
- **slug:** `ristorante-al-ciocco-carpineti`
- **città:** Carpineti
- **indirizzo:** Via Palloncino-tia, 2, 41045 Farneta MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-al-ciocco-carpineti
- **sito:** https://m.facebook.com/pages/category/Restaurant/Ristorante-Al-Ciocco-Farneta-MO-95104597331/
- **Google Maps:** https://maps.google.com/?cid=11382352497841925947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-al-ciocco-carpineti.it.html

### 3. Agriturismo La Fara
- **id:** `df0048d7-0aa8-46f9-be44-bdbee87a836a`
- **source:** onboarding
- **slug:** `agriturismo-la-fara-carpineto-della-nora`
- **città:** Carpineto della Nora
- **indirizzo:** Contrada Fara, 23, 65010 Carpineto della Nora PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fara-carpineto-della-nora
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17561695121404281802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fara-carpineto-della-nora.it.html

### 4. ALMOND B&B
- **id:** `5599354e-130a-4298-aee3-80d890965fdf`
- **source:** onboarding
- **slug:** `almond-b-b-carpineto-della-nora`
- **città:** Carpineto della Nora
- **indirizzo:** Vico Fonte Umano, 12, 65013 Fonte Umano PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/almond-b-b-carpineto-della-nora
- **sito:** https://www.almondbb.it/
- **Google Maps:** https://maps.google.com/?cid=13100906914894166304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/almond-b-b-carpineto-della-nora.it.html

### 5. B&B La Casetta
- **id:** `39da9d6e-45ab-482f-8599-0ec0b9cd6d13`
- **source:** onboarding
- **slug:** `b-b-la-casetta-carpineto-della-nora`
- **città:** Carpineto della Nora
- **indirizzo:** Via S. Martino, 67, 65013 San Martino Bassa PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casetta-carpineto-della-nora
- **sito:** https://www.bed-and-breakfast.it/it/abruzzo/la-casetta-citta-sant-angelo/16568
- **Google Maps:** https://maps.google.com/?cid=12325277991434092390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casetta-carpineto-della-nora.it.html

### 6. Bed and Breakfast La Casa del Casale
- **id:** `8cb8f7bc-3cd4-4de0-b935-406d91d7821c`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-casa-del-casale-carpineto-della-nora`
- **città:** Carpineto della Nora
- **indirizzo:** Via del Casale, 3, 64026 Casal Thaulero TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-casa-del-casale-carpineto-della-nora
- **sito:** http://www.lacasadelcasale.com/
- **Google Maps:** https://maps.google.com/?cid=6545653065134287026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-casa-del-casale-carpineto-della-nora.it.html

### 7. Sinilù B&B
- **id:** `3fa2a08a-d68c-46a7-adf2-3fd70873d517`
- **source:** onboarding
- **slug:** `sinilu-b-b-carpineto-della-nora`
- **città:** Carpineto della Nora
- **indirizzo:** Via Indipendenza, 10, 64028 Pianacce TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sinilu-b-b-carpineto-della-nora
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11773329352646603473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sinilu-b-b-carpineto-della-nora.it.html

### 8. B&B La Colonna
- **id:** `c4428151-623b-4c37-bbcd-0929630d929b`
- **source:** onboarding
- **slug:** `b-b-la-colonna-carpineto-della-nora`
- **città:** Carpineto Romano
- **indirizzo:** Contrada Scarangi, 00032 Carpineto Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-colonna-carpineto-della-nora
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2865448166600245923&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-colonna-carpineto-della-nora.it.html

### 9. B&B La Peschiera
- **id:** `27cd6ffe-f831-4484-9570-b20e4d743a33`
- **source:** onboarding
- **slug:** `b-b-la-peschiera-carpineto-della-nora`
- **città:** Carpineto Romano
- **indirizzo:** Via D. Alighieri, 113, 00032 Carpineto Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-peschiera-carpineto-della-nora
- **sito:** http://www.bb-lapeschiera.it/
- **Google Maps:** https://maps.google.com/?cid=17421496565279372108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-peschiera-carpineto-della-nora.it.html

### 10. B&B Villa Olimpia
- **id:** `ab928f1a-8aea-47ca-9265-8e93eae9ed5a`
- **source:** onboarding
- **slug:** `b-b-villa-olimpia-carpineto-romano`
- **città:** Carpineto Romano
- **indirizzo:** Piazza Regina Margherita, 00032 Carpineto Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-olimpia-carpineto-romano
- **sito:** http://www.villaolimpia.com/
- **Google Maps:** https://maps.google.com/?cid=15200492444313272003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-olimpia-carpineto-romano.it.html

### 11. Jo Sedio residenza
- **id:** `babfe8e5-7497-4fc0-b9d1-edf5c47e0ca6`
- **source:** onboarding
- **slug:** `jo-sedio-residenza-carpineto-romano`
- **città:** Carpineto Romano
- **indirizzo:** Via Cavour, 84, 00032 Carpineto Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jo-sedio-residenza-carpineto-romano
- **sito:** https://cantina-sartoriale.com/cantina-stanze/
- **Google Maps:** https://maps.google.com/?cid=16636285064354039009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jo-sedio-residenza-carpineto-romano.it.html

### 12. Agriturismo Montagnola
- **id:** `bd054364-a830-4927-af04-c25649d17bad`
- **source:** onboarding
- **slug:** `agriturismo-montagnola-carpineto-sinello`
- **città:** Carpineto Sinello
- **indirizzo:** Contrada Matritano, 69, 66030 Carpineto Sinello CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-montagnola-carpineto-sinello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16705111429443304441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-montagnola-carpineto-sinello.it.html

### 13. B&B IL Glicine Carpineto Sinello CH medio Vastese
- **id:** `392e2fc3-9d43-4647-87e3-b53c4a081e3c`
- **source:** onboarding
- **slug:** `b-b-il-glicine-carpineto-sinello-ch-medio-vastes-carpineto-sinello`
- **città:** Carpineto Sinello
- **indirizzo:** Piazza Guglielmo Marconi, 3, 66030 Carpineto Sinello CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-glicine-carpineto-sinello-ch-medio-vastes-carpineto-sinello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=503090890806867690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-glicine-carpineto-sinello-ch-medio-vastes-carpineto-sinello.it.html

### 14. Agriturismo Torre Bruno
- **id:** `92d7405c-54a8-4c64-9d52-391cfdff8ab8`
- **source:** onboarding
- **slug:** `agriturismo-torre-bruno-carpino`
- **città:** Carpino
- **indirizzo:** Localita' Coppa Calva, 71010 Carpino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-torre-bruno-carpino
- **sito:** http://www.torrebruno.it/
- **Google Maps:** https://maps.google.com/?cid=15465185880453190190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-torre-bruno-carpino.it.html

### 15. Agriturismo Villa Costanza
- **id:** `e04a7060-664d-4f31-8ed0-c1ca3bb292ef`
- **source:** onboarding
- **slug:** `agriturismo-villa-costanza-carpino`
- **città:** Carpino
- **indirizzo:** contrada Coppa, Via della Repubblica, 71010 Carpino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-costanza-carpino
- **sito:** https://agriturismovillacostanza.000webhostapp.com/
- **Google Maps:** https://maps.google.com/?cid=62034131425218965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-costanza-carpino.it.html

### 16. Hotel De La Ville
- **id:** `20a9b440-7ac8-42e6-8454-bb5c3af2847b`
- **source:** onboarding
- **slug:** `hotel-de-la-ville-carpino`
- **città:** Carpino
- **indirizzo:** Via Scalabrini, 71010 Carpino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-de-la-ville-carpino
- **sito:** https://www.facebook.com/hoteldelavillecarpino
- **Google Maps:** https://maps.google.com/?cid=2606161435453778121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-de-la-ville-carpino.it.html

### 17. Hotel Pineta
- **id:** `0e0d2cd8-76a1-4975-9999-a40e494ab66f`
- **source:** onboarding
- **slug:** `hotel-pineta-carpino`
- **città:** Carpino
- **indirizzo:** Via Passarella, 6, 71018 San Menaio FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pineta-carpino
- **sito:** http://www.hotelpineta.it/
- **Google Maps:** https://maps.google.com/?cid=8170032259513966793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pineta-carpino.it.html

### 18. Masseria Romagnolo
- **id:** `7f53ead2-517f-488f-a3de-4fcd0c209bdf`
- **source:** onboarding
- **slug:** `masseria-romagnolo-carpino`
- **città:** Carpino
- **indirizzo:** CONTRADA GRAVITA, 71010 Carpino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-romagnolo-carpino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11374466979879483462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-romagnolo-carpino.it.html

### 19. Casa vacanze Quarto di Sopra
- **id:** `985768fa-97cc-4a58-aaa5-be8403cf0a2f`
- **source:** onboarding
- **slug:** `casa-vacanze-quarto-di-sopra-carpinone`
- **città:** Carpinone
- **indirizzo:** Vico I Chiaia, 86093 Carpinone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-quarto-di-sopra-carpinone
- **sito:** http://www.molis-e.it/
- **Google Maps:** https://maps.google.com/?cid=9258373926976406003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-quarto-di-sopra-carpinone.it.html

### 20. Albergo Sergio
- **id:** `52f9e243-023c-4ba0-84a6-6627dd2c9437`
- **source:** onboarding
- **slug:** `albergo-sergio-carrara`
- **città:** Carrara
- **indirizzo:** Via Provinciale Avenza Carrara, 180, 54033 Carrara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sergio-carrara
- **sito:** https://saveit.cyou/albergo-sergio-z32f2u
- **Google Maps:** https://maps.google.com/?cid=1643501832542884047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sergio-carrara.it.html

### 21. B&B Alberica10
- **id:** `87103c9c-043d-403f-89a2-01449d69938f`
- **source:** onboarding
- **slug:** `b-b-alberica10-carrara`
- **città:** Carrara
- **indirizzo:** Piazza Alberica, 10, 54033 Carrara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alberica10-carrara
- **sito:** http://www.alberica10.com/
- **Google Maps:** https://maps.google.com/?cid=9870716236683926873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alberica10-carrara.it.html

### 22. B&B IL MARLO
- **id:** `501a5518-eeee-4064-a327-aa711f7261ca`
- **source:** onboarding
- **slug:** `b-b-il-marlo-carrara`
- **città:** Carrara
- **indirizzo:** Viale delle Pinete, 21, 54033 Carrara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-marlo-carrara
- **sito:** https://www.ilmarlo.it/
- **Google Maps:** https://maps.google.com/?cid=7549136343269252914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-marlo-carrara.it.html

### 23. B&B Nannalia
- **id:** `ae6f4938-24d1-4d0d-8930-f36d1cb66371`
- **source:** onboarding
- **slug:** `b-b-nannalia-carrara`
- **città:** Carrara
- **indirizzo:** Marina di Carrara, Viale Monzoni, 107/bis, 54033 Carrara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nannalia-carrara
- **sito:** http://www.nannalia.it/
- **Google Maps:** https://maps.google.com/?cid=2992356737055394255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nannalia-carrara.it.html

### 24. B&B Residenza Marina
- **id:** `d741920c-1ad3-47ab-92ca-3c7fb4634a44`
- **source:** onboarding
- **slug:** `b-b-residenza-marina-carrara`
- **città:** Carrara
- **indirizzo:** Via Venezia, 72, 54033 Marina di Carrara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-residenza-marina-carrara
- **sito:** http://www.residenzamarina.it/
- **Google Maps:** https://maps.google.com/?cid=12823650391215234077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-residenza-marina-carrara.it.html

### 25. B&B Rossana
- **id:** `c9ae5f3e-fbda-4750-bbf5-e74645ee3387`
- **source:** onboarding
- **slug:** `b-b-rossana-carrara`
- **città:** Carrara
- **indirizzo:** Viale XX Settembre, 104, 54033 Carrara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rossana-carrara
- **sito:** http://www.bbrossanacarrara.com/
- **Google Maps:** https://maps.google.com/?cid=12892482739316591958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rossana-carrara.it.html

### 26. B&B Villa Belverde
- **id:** `9efb961c-9ec3-449d-aafd-d6f5486299e1`
- **source:** onboarding
- **slug:** `b-b-villa-belverde-carrara`
- **città:** Carrara
- **indirizzo:** Viale XX Settembre, 73, 54033 Carrara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-belverde-carrara
- **sito:** http://www.villabelverde.it/
- **Google Maps:** https://maps.google.com/?cid=11177930391670884522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-belverde-carrara.it.html

### 27. Exclusive - Hotel & Apartments
- **id:** `372f98d4-2a56-4fb1-8ca1-b49c652c66d8`
- **source:** onboarding
- **slug:** `exclusive-hotel-apartments-carrara`
- **città:** Carrara
- **indirizzo:** Viale Cristoforo Colombo, 57/63, 54033 Carrara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/exclusive-hotel-apartments-carrara
- **sito:** http://www.exclusivecarrara.com/
- **Google Maps:** https://maps.google.com/?cid=550470758723872452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/exclusive-hotel-apartments-carrara.it.html

### 28. Fattoria Battilana
- **id:** `f5a532f8-31bc-486c-b8d5-7fa0fc197230`
- **source:** onboarding
- **slug:** `fattoria-battilana-carrara`
- **città:** Carrara
- **indirizzo:** Via Ca' Marchetti, 7A, 54033 Carrara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-battilana-carrara
- **sito:** https://battilana.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=17076706458756394524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-battilana-carrara.it.html

### 29. Hotel Atlantic
- **id:** `130495c0-c0e3-4ac7-981d-8a346e7f3906`
- **source:** onboarding
- **slug:** `hotel-atlantic-carrara`
- **città:** Carrara
- **indirizzo:** Viale Amerigo Vespucci, 36, 54033 Marina di Carrara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-atlantic-carrara
- **sito:** http://www.hotel-atlantic.it/
- **Google Maps:** https://maps.google.com/?cid=13614680296710460841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-atlantic-carrara.it.html

### 30. Hotel Carrara
- **id:** `c312cd5f-4219-4af5-9742-a2d769cd3684`
- **source:** onboarding
- **slug:** `hotel-carrara-carrara`
- **città:** Carrara
- **indirizzo:** Via Enzo Petacchi, 21, 54033 Carrara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-carrara-carrara
- **sito:** http://www.hotelcarrara.com/
- **Google Maps:** https://maps.google.com/?cid=2401172125527779100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-carrara-carrara.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

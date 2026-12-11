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

## Batch 478 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Motta Residence Hotel
- **id:** `150347ff-83b7-4ce4-b8e4-9555e0ae6cd0`
- **source:** onboarding
- **slug:** `motta-residence-hotel-motta-sant-anastasia`
- **città:** Motta Sant'Anastasia
- **indirizzo:** Via Ruggero II, 14, 95040 Motta Sant'Anastasia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motta-residence-hotel-motta-sant-anastasia
- **sito:** http://www.mottaresidencehotel.it/
- **Google Maps:** https://maps.google.com/?cid=405798603491768639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motta-residence-hotel-motta-sant-anastasia.it.html

### 2. Eden Hotel Residence
- **id:** `17a53fda-e817-40c1-bb5d-c9de4e41bb57`
- **source:** onboarding
- **slug:** `eden-hotel-residence-mozzagrogna`
- **città:** Mozzagrogna
- **indirizzo:** Contrada Rosciavizza, 68, 66030 Mozzagrogna CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eden-hotel-residence-mozzagrogna
- **sito:** http://www.residence-eden.it/
- **Google Maps:** https://maps.google.com/?cid=7713009252920876946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eden-hotel-residence-mozzagrogna.it.html

### 3. Hotel Sangro
- **id:** `33690849-24b2-4dba-aab6-5b1693ab5ab9`
- **source:** onboarding
- **slug:** `hotel-sangro-mozzagrogna`
- **città:** Mozzagrogna
- **indirizzo:** V.le Frentano, 97, 66030 Mozzagrogna CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sangro-mozzagrogna
- **sito:** http://www.hotelsangro.it/
- **Google Maps:** https://maps.google.com/?cid=2312916468325252501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sangro-mozzagrogna.it.html

### 4. Locanda del Sole
- **id:** `80aac4c2-7fc9-430c-a213-e8c222f926f8`
- **source:** onboarding
- **slug:** `locanda-del-sole-mozzanica`
- **città:** Mozzanica
- **indirizzo:** Via Santo Stefano, 7, 24050 Mozzanica BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-sole-mozzanica
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9240916715383840279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-sole-mozzanica.it.html

### 5. Hotel delle Fiere
- **id:** `796faf6e-2822-44b0-a16c-cc06b313027b`
- **source:** onboarding
- **slug:** `hotel-delle-fiere-mozzate`
- **città:** Mozzate
- **indirizzo:** Via Trieste, Via Piccinelli, 29, 22076 Mozzate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delle-fiere-mozzate
- **sito:** http://www.hoteldellefiere.com/
- **Google Maps:** https://maps.google.com/?cid=2806453857022722497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delle-fiere-mozzate.it.html

### 6. B&B Il Borghetto
- **id:** `596a537f-0e5a-4597-8ad5-8d7845703863`
- **source:** onboarding
- **slug:** `b-b-il-borghetto-mozzo`
- **città:** Mozzo
- **indirizzo:** Via Monte dei Gobbi, 10, 24030 Mozzo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-borghetto-mozzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2408760219665354017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-borghetto-mozzo.it.html

### 7. Hotel La Quercia
- **id:** `2eac2fd6-50d3-4007-b587-0e4c1e8ecb69`
- **source:** onboarding
- **slug:** `hotel-la-quercia-mozzo`
- **città:** Mozzo
- **indirizzo:** Via Dorotina, 11, 24030 Mozzo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-quercia-mozzo
- **sito:** http://www.hotellaquercia.com/
- **Google Maps:** https://maps.google.com/?cid=9624851126403957140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-quercia-mozzo.it.html

### 8. LVG Hotel Collection - Bergamo West
- **id:** `74553cc6-4a56-4371-879e-4e399d8827d6`
- **source:** onboarding
- **slug:** `lvg-hotel-collection-bergamo-west-mozzo`
- **città:** Mozzo
- **indirizzo:** VIa Fausto Radici, 3, 24030 Mozzo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lvg-hotel-collection-bergamo-west-mozzo
- **sito:** https://www.lvghotelcollection.com/portfolio/hotel-bergamo-west/
- **Google Maps:** https://maps.google.com/?cid=16776594096750628437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lvg-hotel-collection-bergamo-west-mozzo.it.html

### 9. B&B Dolci Sogni - Bed & Breakfast Mugnano del Cardinale
- **id:** `c4b56419-f3b8-4a75-aaba-ddbc5e89b44d`
- **source:** onboarding
- **slug:** `b-b-dolci-sogni-bed-breakfast-mugnano-del-cardin-mugnano-del-cardinale`
- **città:** Mugnano del Cardinale
- **indirizzo:** Via Roma, 33, 83027 Mugnano del Cardinale AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dolci-sogni-bed-breakfast-mugnano-del-cardin-mugnano-del-cardinale
- **sito:** http://www.bebdolcisogni.it/
- **Google Maps:** https://maps.google.com/?cid=18446449410838598904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dolci-sogni-bed-breakfast-mugnano-del-cardin-mugnano-del-cardinale.it.html

### 10. Locanda Il Rustichello
- **id:** `00914530-d781-429a-912d-786a479d5f57`
- **source:** onboarding
- **slug:** `locanda-il-rustichello-mulazzo`
- **città:** Mulazzo
- **indirizzo:** Via Crocetta, 2, 54026 Mulazzo MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-il-rustichello-mulazzo
- **sito:** http://www.locandailrustichello.it/
- **Google Maps:** https://maps.google.com/?cid=8231888514149935825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-il-rustichello-mulazzo.it.html

### 11. Bold Hotel München Zentrum
- **id:** `6eaff9b4-e719-4458-be2e-44c07aa02fe1`
- **source:** onboarding
- **slug:** `bold-hotel-munchen-zentrum-munich`
- **città:** Munich
- **indirizzo:** Lindwurmstraße 70A, 80337 München-Ludwigsvorstadt-Isarvorstadt
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bold-hotel-munchen-zentrum-munich
- **sito:** https://bold-hotels.com/de/hotels/bold-muenchen-zentrum/
- **Google Maps:** https://maps.google.com/?cid=15552760001566898739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bold-hotel-munchen-zentrum-munich.it.html

### 12. Hotel Brack
- **id:** `4b73c8c7-ec39-402a-8de5-8b776c087169`
- **source:** onboarding
- **slug:** `hotel-brack-munich`
- **città:** Munich
- **indirizzo:** Lindwurmstraße 153, 80337 München
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brack-munich
- **sito:** http://www.hotel-brack.de/
- **Google Maps:** https://maps.google.com/?cid=4804499884482713320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brack-munich.it.html

### 13. Hotel Eder
- **id:** `e696a537-1732-4bf9-8ec3-ebac201958ce`
- **source:** onboarding
- **slug:** `hotel-eder-munich`
- **città:** Munich
- **indirizzo:** Zweigstraße 8, 80336 München-Ludwigsvorstadt-Isarvorstadt
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eder-munich
- **sito:** http://www.hotel-eder.de/
- **Google Maps:** https://maps.google.com/?cid=857782088063221985&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eder-munich.it.html

### 14. Hotel Europäischer Hof
- **id:** `54f91dee-a1e5-4b4a-9776-b1912b9a338e`
- **source:** onboarding
- **slug:** `hotel-europaischer-hof-munich`
- **città:** Munich
- **indirizzo:** Bayerstraße 31, 80335 München-Ludwigsvorstadt-Isarvorstadt
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europaischer-hof-munich
- **sito:** https://heh.de/
- **Google Maps:** https://maps.google.com/?cid=5625247301990029681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europaischer-hof-munich.it.html

### 15. Hotel Excelsior Munich
- **id:** `dbbf31ce-2e9e-4853-9b3a-4681944c9f57`
- **source:** onboarding
- **slug:** `hotel-excelsior-munich-munich`
- **città:** Munich
- **indirizzo:** Schützenstr 11, 80335 München-Ludwigsvorstadt-Isarvorstadt
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-excelsior-munich-munich
- **sito:** https://excelsior-hotel.de/
- **Google Maps:** https://maps.google.com/?cid=11235919320428603186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-excelsior-munich-munich.it.html

### 16. Hotel Gio
- **id:** `cb329bf0-5f1b-426c-817c-611d973bf115`
- **source:** onboarding
- **slug:** `hotel-gio-munich`
- **città:** Munich
- **indirizzo:** Häberlstraße 9, 80337 München-Ludwigsvorstadt-Isarvorstadt
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gio-munich
- **sito:** https://www.hotel-gio.de/
- **Google Maps:** https://maps.google.com/?cid=11792062873301589990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gio-munich.it.html

### 17. Hotel Italia
- **id:** `4c2da709-657e-48ae-819c-8383a85e7227`
- **source:** onboarding
- **slug:** `hotel-italia-munich`
- **città:** Munich
- **indirizzo:** Schillerstraße 19, 80336 München
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-munich
- **sito:** http://www.hotelitalia.de/
- **Google Maps:** https://maps.google.com/?cid=17619453122612043396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-munich.it.html

### 18. Hotel Mariandl
- **id:** `942dbf09-cadc-402e-bfe8-a14826299c49`
- **source:** onboarding
- **slug:** `hotel-mariandl-munich`
- **città:** Munich
- **indirizzo:** Goethestraße 51, 80336 München-Ludwigsvorstadt-Isarvorstadt
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mariandl-munich
- **sito:** http://www.mariandl.com/
- **Google Maps:** https://maps.google.com/?cid=6965179314920918377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mariandl-munich.it.html

### 19. Hotel S16
- **id:** `e497f6ff-0a06-4718-84da-bdd0f1fd9a37`
- **source:** onboarding
- **slug:** `hotel-s16-munich`
- **città:** Munich
- **indirizzo:** Schillerstraße 16, 80336 München
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-s16-munich
- **sito:** http://munichhotels16.com/
- **Google Maps:** https://maps.google.com/?cid=6432449151496901225&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-s16-munich.it.html

### 20. Hotel Wallis
- **id:** `df892261-ca1d-461c-ac9e-c75d17a4976e`
- **source:** onboarding
- **slug:** `hotel-wallis-munich`
- **città:** Munich
- **indirizzo:** Schwanthalerstraße 8, 80336 München
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-wallis-munich
- **sito:** http://www.hotel-wallis.de/
- **Google Maps:** https://maps.google.com/?cid=7998280339461831416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-wallis-munich.it.html

### 21. Hotel Westend - München
- **id:** `ba1953c9-7bec-4a3b-9b34-2a04d8069751`
- **source:** onboarding
- **slug:** `hotel-westend-munchen-munich`
- **città:** Munich
- **indirizzo:** Schwanthalerstraße 121, 80339 München
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-westend-munchen-munich
- **sito:** https://www.westend-hotel.de/
- **Google Maps:** https://maps.google.com/?cid=8729397051990375041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-westend-munchen-munich.it.html

### 22. Koenigshof, a Luxury Collection Hotel, Munich
- **id:** `1fa12a3b-3cd9-4058-a2dd-32a65b1f21da`
- **source:** onboarding
- **slug:** `koenigshof-a-luxury-collection-hotel-munich-munich`
- **città:** Munich
- **indirizzo:** Karlsplatz 25, 80335 München
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/koenigshof-a-luxury-collection-hotel-munich-munich
- **sito:** https://www.marriott.com/en-us/hotels/muclk-koenigshof-a-luxury-collection-hotel-munich/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=1070045527517228635&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/koenigshof-a-luxury-collection-hotel-munich-munich.it.html

### 23. Munich Deluxe Hotel
- **id:** `b3ba23d5-5eb7-446a-bdda-23e002c31104`
- **source:** onboarding
- **slug:** `munich-deluxe-hotel-munich`
- **città:** Munich
- **indirizzo:** Schwanthalerstraße 116, 80339 München-Schwanthalerhöhe
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/munich-deluxe-hotel-munich
- **sito:** http://hotelmunichdeluxe.de/
- **Google Maps:** https://maps.google.com/?cid=3659040090073430891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/munich-deluxe-hotel-munich.it.html

### 24. Platzl Hotel
- **id:** `e969a077-3de1-457c-b7b3-37921c8d5447`
- **source:** onboarding
- **slug:** `platzl-hotel-munich`
- **città:** Munich
- **indirizzo:** Sparkassenstraße 10, 80331 München-Altstadt-Lehel
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/platzl-hotel-munich
- **sito:** https://www.platzl.de/
- **Google Maps:** https://maps.google.com/?cid=11269014862190873997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/platzl-hotel-munich.it.html

### 25. Schmellergarten
- **id:** `b170eec5-479d-4d13-ba98-4a5e5b1a40e8`
- **source:** onboarding
- **slug:** `schmellergarten-munich`
- **città:** Munich
- **indirizzo:** Schmellerstraße 20, 80337 München-Ludwigsvorstadt-Isarvorstadt
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/schmellergarten-munich
- **sito:** http://www.schmellergarten.de/
- **Google Maps:** https://maps.google.com/?cid=17454221878454808704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/schmellergarten-munich.it.html

### 26. 4 Mori Family Village
- **id:** `9dc27cfa-8051-4c21-aaa4-359e1afa8356`
- **source:** onboarding
- **slug:** `4-mori-family-village-muravera`
- **città:** Muravera
- **indirizzo:** Località Is Perdigonis, ex S.S. 125, Km. 58, 09043 Muravera CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/4-mori-family-village-muravera
- **sito:** https://www.4mori.it/
- **Google Maps:** https://maps.google.com/?cid=15201064357590466129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/4-mori-family-village-muravera.it.html

### 27. Hotel Club Torre Salinas
- **id:** `87753c2d-c27f-4123-bd33-497c4d7ef25d`
- **source:** onboarding
- **slug:** `hotel-club-torre-salinas-muravera`
- **città:** Muravera
- **indirizzo:** localita torresalinas, 09043 Muravera CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-club-torre-salinas-muravera
- **sito:** https://www.torresalinashotel.com/
- **Google Maps:** https://maps.google.com/?cid=14645642050576483044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-club-torre-salinas-muravera.it.html

### 28. Hotel Il Falconiere
- **id:** `3e5c558b-b740-4d6e-826e-511ac6fb5469`
- **source:** onboarding
- **slug:** `hotel-il-falconiere-muravera`
- **città:** Muravera
- **indirizzo:** Unnamed Road, 09043, 09043 Muravera CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-falconiere-muravera
- **sito:** http://ilfalconiere-hotel.net/
- **Google Maps:** https://maps.google.com/?cid=6543882780171022886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-falconiere-muravera.it.html

### 29. Hotel Rio Molas
- **id:** `2533e233-337d-4f98-8f96-dfa9769778b9`
- **source:** onboarding
- **slug:** `hotel-rio-molas-muravera`
- **città:** Muravera
- **indirizzo:** Localita' Rio Molas, 09043 Muravera CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rio-molas-muravera
- **sito:** http://www.residenzariomolas.com/
- **Google Maps:** https://maps.google.com/?cid=3649052441326736391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rio-molas-muravera.it.html

### 30. La Casa del Cuore
- **id:** `1492c53e-1353-414c-af4a-87a1e12dbd8c`
- **source:** onboarding
- **slug:** `la-casa-del-cuore-muravera`
- **città:** Muravera
- **indirizzo:** Via Ugo Foscolo, n°5, 09043 Muravera CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-cuore-muravera
- **sito:** http://muravera.com.es/
- **Google Maps:** https://maps.google.com/?cid=4952177438367737662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-cuore-muravera.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 378 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Via Romita / Romita House
- **id:** `36dd39ff-1225-4a43-9eff-59dad3597e91`
- **source:** onboarding
- **slug:** `b-b-via-romita-romita-house-domodossola`
- **città:** Domodossola
- **indirizzo:** Via Giuseppe Romita, 18b, 28845 Domodossola VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-via-romita-romita-house-domodossola
- **sito:** http://www.domodossolebeb.com/
- **Google Maps:** https://maps.google.com/?cid=9684133928372907045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-via-romita-romita-house-domodossola.it.html

### 2. Bed & Breakfast Tiffany a Domodossola
- **id:** `1f0f2267-d13c-4739-8333-4f864653f8f0`
- **source:** onboarding
- **slug:** `bed-breakfast-tiffany-a-domodossola-domodossola`
- **città:** Domodossola
- **indirizzo:** Via G. G. Galletti, 72, 28845 Domodossola VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-tiffany-a-domodossola-domodossola
- **sito:** http://www.bbtiffany.it/
- **Google Maps:** https://maps.google.com/?cid=10646594053947140581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-tiffany-a-domodossola-domodossola.it.html

### 3. Cá Bussun
- **id:** `032b659e-7679-4a88-883e-fc16164099fa`
- **source:** onboarding
- **slug:** `ca-bussun-domodossola`
- **città:** Domodossola
- **indirizzo:** via Guelfi, 2, 28845 Domodossola VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-bussun-domodossola
- **sito:** https://cabussun.top/
- **Google Maps:** https://maps.google.com/?cid=9513401684177728384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-bussun-domodossola.it.html

### 4. Dimora Domese
- **id:** `19de2cbe-f662-4732-8241-5a804e2bc079`
- **source:** onboarding
- **slug:** `dimora-domese-domodossola`
- **città:** Domodossola
- **indirizzo:** Via Benedetto del Ponte, 4, 28845 Domodossola VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-domese-domodossola
- **sito:** https://dimoradomese.com/
- **Google Maps:** https://maps.google.com/?cid=743082969311357711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-domese-domodossola.it.html

### 5. Hotel Corona
- **id:** `c0b71a28-2c8e-401c-a1b5-01dbf29d7462`
- **source:** onboarding
- **slug:** `hotel-corona-domodossola`
- **città:** Domodossola
- **indirizzo:** Via Guglielmo Marconi, 8, 28845 Domodossola VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corona-domodossola
- **sito:** http://www.coronahotel.net/
- **Google Maps:** https://maps.google.com/?cid=8965105751367268668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corona-domodossola.it.html

### 6. Hotel Internazionale
- **id:** `a187026e-4961-4791-8ba5-936730e13ff2`
- **source:** onboarding
- **slug:** `hotel-internazionale-domodossola`
- **città:** Domodossola
- **indirizzo:** Regione alle Nosere, 8C, 28845 Domodossola VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-internazionale-domodossola
- **sito:** https://www.internazionale-hotel.com/
- **Google Maps:** https://maps.google.com/?cid=15036059040318496878&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-internazionale-domodossola.it.html

### 7. Motel Europa
- **id:** `fc5b416b-368d-448a-92af-65a0281b3328`
- **source:** onboarding
- **slug:** `motel-europa-domodossola`
- **città:** Domodossola
- **indirizzo:** Via Siberia, 1/a, 28845 Domodossola VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-europa-domodossola
- **sito:** http://www.moteleuropa.net/
- **Google Maps:** https://maps.google.com/?cid=16640798372671961159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-europa-domodossola.it.html

### 8. Palazzo 7
- **id:** `199c739f-fab9-4dbf-b104-933038a9a1ad`
- **source:** onboarding
- **slug:** `palazzo-7-domodossola`
- **città:** Domodossola
- **indirizzo:** Via Filippo Beltrami, 7, 28845 Domodossola VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-7-domodossola
- **sito:** https://www.palazzo7.it/
- **Google Maps:** https://maps.google.com/?cid=17082716336776379552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-7-domodossola.it.html

### 9. La Locanda dei Gatti
- **id:** `d42d2e33-50cb-4b7f-a7cb-474b55be376e`
- **source:** onboarding
- **slug:** `la-locanda-dei-gatti-andrate`
- **città:** Donato
- **indirizzo:** Via Mombarone, 14, 13893 Donato BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-dei-gatti-andrate
- **sito:** https://www.lalocandadeigatti.it/
- **Google Maps:** https://maps.google.com/?cid=2051064656030512055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-dei-gatti-andrate.it.html

### 10. Agriturismo Le Rocher Fleurì
- **id:** `922b3b79-703f-40ee-a8a0-f18c625daf89`
- **source:** onboarding
- **slug:** `agriturismo-le-rocher-fleuri-donnas`
- **città:** Donnas
- **indirizzo:** Frazione Albard 11, 11020 Donnas AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-rocher-fleuri-donnas
- **sito:** http://agriturismolerocherfleurì.com/?utm_source=gmb&utm_medium=referral
- **Google Maps:** https://maps.google.com/?cid=11469823274029118769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-rocher-fleuri-donnas.it.html

### 11. B&B Jasmyn Donnaz
- **id:** `d20ba3c8-cefb-4a22-86ed-443cc3b3f1a0`
- **source:** onboarding
- **slug:** `b-b-jasmyn-donnaz-donnas`
- **città:** Donnas
- **indirizzo:** de-Vaccaz 122, Località Ronc, 11020 Donnas AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-jasmyn-donnaz-donnas
- **sito:** http://jasminbeb.it/
- **Google Maps:** https://maps.google.com/?cid=4446222084774648830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-jasmyn-donnaz-donnas.it.html

### 12. La maison des vignerons b&b chambres d'hôtes
- **id:** `84b8ac86-6d13-4bdb-825f-dea14d8d4c20`
- **source:** onboarding
- **slug:** `la-maison-des-vignerons-b-b-chambres-d-hotes-donnas`
- **città:** Donnas
- **indirizzo:** Via Grand Vert, 224, 11020 Donnas AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-maison-des-vignerons-b-b-chambres-d-hotes-donnas
- **sito:** http://www.lamaisondesvignerons.it/
- **Google Maps:** https://maps.google.com/?cid=9555781912810627549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-maison-des-vignerons-b-b-chambres-d-hotes-donnas.it.html

### 13. Le Cœur du Pont
- **id:** `5dc9d00d-5d31-482d-93e2-1ff2f02303e2`
- **source:** onboarding
- **slug:** `le-c-ur-du-pont-donnas`
- **città:** Donnas
- **indirizzo:** Via Principe Tommaso, 104, 11020 Donnas AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-c-ur-du-pont-donnas
- **sito:** https://www.lecoeurdupont.com/
- **Google Maps:** https://maps.google.com/?cid=15493593701634663792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-c-ur-du-pont-donnas.it.html

### 14. Camping Lago Azzurro
- **id:** `19accfe7-a344-4f47-9442-59a82f9d6334`
- **source:** onboarding
- **slug:** `camping-lago-azzurro-dormelletto`
- **città:** Dormelletto
- **indirizzo:** Via Enrico Fermi, 2, 28040 Dormelletto NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-lago-azzurro-dormelletto
- **sito:** http://www.campinglagoazzurro.it/
- **Google Maps:** https://maps.google.com/?cid=2007406174043438951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-lago-azzurro-dormelletto.it.html

### 15. CRYSTAL b&b
- **id:** `1d35a5d2-c698-4c9e-a941-a214c3ecdfdf`
- **source:** onboarding
- **slug:** `crystal-b-b-dormelletto`
- **città:** Dormelletto
- **indirizzo:** Via Monte Bianco, 1A, 28040 Dormelletto NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/crystal-b-b-dormelletto
- **sito:** https://beb.it/crystal/it/
- **Google Maps:** https://maps.google.com/?cid=18063057840392115874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/crystal-b-b-dormelletto.it.html

### 16. Hotel Italia Dormelletto
- **id:** `fa5da12f-31e1-4ee6-9327-1b66bddad4f4`
- **source:** onboarding
- **slug:** `hotel-italia-dormelletto-dormelletto`
- **città:** Dormelletto
- **indirizzo:** Corso Cavour, 170, 28040 Dormelletto NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-dormelletto-dormelletto
- **sito:** http://hotel-residence-italy.org.es/
- **Google Maps:** https://maps.google.com/?cid=10868901591826851019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-dormelletto-dormelletto.it.html

### 17. Hotel Le Palme
- **id:** `5f55693b-4b5b-4eee-8eb0-f3055419214f`
- **source:** onboarding
- **slug:** `hotel-le-palme-dormelletto`
- **città:** Dormelletto
- **indirizzo:** Corso Cavour, 130, 28040 Dormelletto NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-palme-dormelletto
- **sito:** http://www.lepalmehotel.com/
- **Google Maps:** https://maps.google.com/?cid=13607527367130364868&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-palme-dormelletto.it.html

### 18. Ritratto Sul Lago Bed & Breakfast
- **id:** `fa96f940-bf5e-47ab-b0d0-4276abf0107d`
- **source:** onboarding
- **slug:** `ritratto-sul-lago-bed-breakfast-dormelletto`
- **città:** Dormelletto
- **indirizzo:** Via Leonardo da Vinci, 15, 28040 Dormelletto NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ritratto-sul-lago-bed-breakfast-dormelletto
- **sito:** https://www.ritrattosullago.com/
- **Google Maps:** https://maps.google.com/?cid=7854738381263797461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ritratto-sul-lago-bed-breakfast-dormelletto.it.html

### 19. Room country-lake CIN IT003062C2TWFVPSBF
- **id:** `79a8aae8-5f37-414e-96b1-2af3f9afb294`
- **source:** onboarding
- **slug:** `room-country-lake-cin-it003062c2twfvpsbf-dormelletto`
- **città:** Dormelletto
- **indirizzo:** Via G. Garibaldi, 2, 28040 Dormelletto NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-country-lake-cin-it003062c2twfvpsbf-dormelletto
- **sito:** https://sites.google.com/view/room-country-lake-style/home-page
- **Google Maps:** https://maps.google.com/?cid=17360586547264427018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-country-lake-cin-it003062c2twfvpsbf-dormelletto.it.html

### 20. SIRIO Hotel
- **id:** `b1d78290-1739-4c19-8053-f8dd25982185`
- **source:** onboarding
- **slug:** `sirio-hotel-dormelletto`
- **città:** Dormelletto
- **indirizzo:** Corso Cavour, 188, 28040 Dormelletto NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sirio-hotel-dormelletto
- **sito:** http://www.siriohotel.it/
- **Google Maps:** https://maps.google.com/?cid=7395468250199333529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sirio-hotel-dormelletto.it.html

### 21. Oasilandia
- **id:** `0f1878ed-d389-4f99-8b8c-3b46235b2644`
- **source:** onboarding
- **slug:** `oasilandia-dorno`
- **città:** Dorno
- **indirizzo:** SP19, 27020 Dorno PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasilandia-dorno
- **sito:** http://www.oasilandia.it/
- **Google Maps:** https://maps.google.com/?cid=4477596557803401006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasilandia-dorno.it.html

### 22. Agriturismo Al Sass
- **id:** `13e18138-4971-4e93-9872-d3e57dd6d75c`
- **source:** onboarding
- **slug:** `agriturismo-al-sass-dossena`
- **città:** Dossena
- **indirizzo:** Via Provinciale, 20, 24010 Dossena BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-sass-dossena
- **sito:** https://agriturismoalsass.it/
- **Google Maps:** https://maps.google.com/?cid=5997145438513591653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-sass-dossena.it.html

### 23. Affittacamere Relais de la Grandze
- **id:** `e33831a6-7d86-483b-a4d7-0466b42f8d58`
- **source:** onboarding
- **slug:** `affittacamere-relais-de-la-grandze-doues`
- **città:** Doues
- **indirizzo:** La Cretaz, 27, 11010 Doues AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-relais-de-la-grandze-doues
- **sito:** https://lagrandze.it/
- **Google Maps:** https://maps.google.com/?cid=8635473580897165118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-relais-de-la-grandze-doues.it.html

### 24. La Maison du Bon Megnadzo
- **id:** `2d8bcb45-8f1a-4dcc-8f1e-96b020c3edd9`
- **source:** onboarding
- **slug:** `la-maison-du-bon-megnadzo-doues`
- **città:** Doues
- **indirizzo:** Località Chanet, 11010 Doues AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-maison-du-bon-megnadzo-doues
- **sito:** http://www.maisondubonmegnadzo.com/
- **Google Maps:** https://maps.google.com/?cid=8514710921327033480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-maison-du-bon-megnadzo-doues.it.html

### 25. Maien Piolet Milieu
- **id:** `84ceb659-ebf7-4aaa-ab6d-f44c06749aed`
- **source:** onboarding
- **slug:** `maien-piolet-milieu-doues`
- **città:** Doues
- **indirizzo:** Località Piolet, 11010 Doues AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maien-piolet-milieu-doues
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11071379878895027039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maien-piolet-milieu-doues.it.html

### 26. Il Tiglio B&B
- **id:** `09bdf666-029d-46f4-8780-389194a94848`
- **source:** onboarding
- **slug:** `il-tiglio-b-b-dozza`
- **città:** Dozza
- **indirizzo:** Via Calanco, 76, 40060 Dozza BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tiglio-b-b-dozza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8400992489872288597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tiglio-b-b-dozza.it.html

### 27. Agriturismo San Marco
- **id:** `cdabc3da-10b5-4309-81ee-9e93f3b8d679`
- **source:** onboarding
- **slug:** `agriturismo-san-marco-dragoni`
- **città:** Dragoni
- **indirizzo:** Località, Via S. Ferdinando, 81010 Dragoni CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-marco-dragoni
- **sito:** http://www.sanmarco-agriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=10061712970988130495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-marco-dragoni.it.html

### 28. La Dimora del Viandante
- **id:** `bc6480d1-481a-4e83-8639-297e86c2aac0`
- **source:** onboarding
- **slug:** `la-dimora-del-viandante-dragoni`
- **città:** Dragoni
- **indirizzo:** Via Roma, 495/497, 81010 Dragoni CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-del-viandante-dragoni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12660855408231451962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-del-viandante-dragoni.it.html

### 29. Hotel Nuova Orchidea
- **id:** `3ef2bac0-f742-4431-81f0-27945826b015`
- **source:** onboarding
- **slug:** `hotel-nuova-orchidea-bascap`
- **città:** Dresano
- **indirizzo:** Via Milano, 1, 20070 Dresano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nuova-orchidea-bascap
- **sito:** http://www.hotelnuovaorchidea.com/
- **Google Maps:** https://maps.google.com/?cid=13115158959576827745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nuova-orchidea-bascap.it.html

### 30. Agriturismo Maso Lizzone
- **id:** `55db435d-7fe0-4471-9132-72f456829953`
- **source:** onboarding
- **slug:** `agriturismo-maso-lizzone-dro`
- **città:** Dro
- **indirizzo:** Loc. Lizzone, 3, 38074 Dro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-maso-lizzone-dro
- **sito:** https://www.masolizzone.com/
- **Google Maps:** https://maps.google.com/?cid=17961706296335844493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-maso-lizzone-dro.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

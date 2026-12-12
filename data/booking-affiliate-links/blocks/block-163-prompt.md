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

## Batch 163 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Nikolai Residence
- **id:** `e6bcd008-57bc-40dc-8451-cac9caa82ae5`
- **source:** onboarding
- **slug:** `hotel-nikolai-residence-berlin`
- **città:** Berlin
- **indirizzo:** Am Nußbaum 5, 10178 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nikolai-residence-berlin
- **sito:** http://www.nikolai-residence.com/
- **Google Maps:** https://maps.google.com/?cid=11839147578143566380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nikolai-residence-berlin.it.html

### 2. Maritim proArte Hotel Berlin
- **id:** `e9e20439-0943-4813-a612-aa183cd0450f`
- **source:** onboarding
- **slug:** `maritim-proarte-hotel-berlin-berlin`
- **città:** Berlin
- **indirizzo:** Friedrichstraße 151 Dorotheenstraße 65 (Navigationsadresse, 10117 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maritim-proarte-hotel-berlin-berlin
- **sito:** https://www.maritim.de/de/hotels/deutschland/proarte-hotel-berlin/unser-hotel?utm_campaign=yext&utm_source=bpa&utm_medium=local
- **Google Maps:** https://maps.google.com/?cid=15550641413798334561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maritim-proarte-hotel-berlin-berlin.it.html

### 3. Meliá Berlin
- **id:** `e5d13650-99fe-4604-bd0d-a4ea90bb8202`
- **source:** onboarding
- **slug:** `melia-berlin-berlin`
- **città:** Berlin
- **indirizzo:** Friedrichstraße 103, 10117 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/melia-berlin-berlin
- **sito:** https://www.melia.com/de/hotels/deutschland/berlin/melia-berlin?utm_campaign=google&utm_content=6514&utm_medium=organic&utm_source=directories
- **Google Maps:** https://maps.google.com/?cid=13073681408041872640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/melia-berlin-berlin.it.html

### 4. Monbijou Hotel
- **id:** `47466c6e-839f-48c2-a3da-54419aec15c2`
- **source:** onboarding
- **slug:** `monbijou-hotel-berlin`
- **città:** Berlin
- **indirizzo:** Monbijou Hotel, Monbijoupl. 1, 10178 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monbijou-hotel-berlin
- **sito:** https://monbijouhotel.com/?lang=de/?utm_source=google&utm_medium=organic&utm_campaign=google_business_profile
- **Google Maps:** https://maps.google.com/?cid=8305604833887526952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monbijou-hotel-berlin.it.html

### 5. Steigenberger Hotel am Kanzleramt
- **id:** `a836cbfa-5511-4bce-88e0-7d36a90c2103`
- **source:** onboarding
- **slug:** `steigenberger-hotel-am-kanzleramt-berlin`
- **città:** Berlin
- **indirizzo:** Ella-Trebe-Straße 5, 10557 Berlin
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/steigenberger-hotel-am-kanzleramt-berlin
- **sito:** https://hrewards.com/de/steigenberger-hotel-am-kanzleramt-berlin?wt_mc=seo_listing.shr.yext.berlin_kanzleramt.hotel_link.text_cta
- **Google Maps:** https://maps.google.com/?cid=727649469815875851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/steigenberger-hotel-am-kanzleramt-berlin.it.html

### 6. B&B il melograno
- **id:** `68c52186-5a25-4a1c-a623-28f762e6d76c`
- **source:** onboarding
- **slug:** `b-b-il-melograno-berlingo`
- **città:** Berlingo
- **indirizzo:** Via Guglielmo Marconi, 8C, 25030 Berlingo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-melograno-berlingo
- **sito:** https://www.bebilmelogranoberlingo.it/home
- **Google Maps:** https://maps.google.com/?cid=4480344248734304042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-melograno-berlingo.it.html

### 7. Agriturismo Casa Ricotta
- **id:** `092379ee-4673-480d-a91d-a18c1ad9e9e2`
- **source:** onboarding
- **slug:** `agriturismo-casa-ricotta-bernalda`
- **città:** Bernalda
- **indirizzo:** Strada Casa Ricotta, 1, 75012 Bernalda MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-ricotta-bernalda
- **sito:** https://www.casaricotta.it/
- **Google Maps:** https://maps.google.com/?cid=2598289111818835719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-ricotta-bernalda.it.html

### 8. B&B Casa Venezia
- **id:** `3ce66fc1-4a42-4dea-b21e-245f603052ba`
- **source:** onboarding
- **slug:** `b-b-casa-venezia-bernalda`
- **città:** Bernalda
- **indirizzo:** Via Trieste, 10, 75012 Bernalda MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-venezia-bernalda
- **sito:** https://www.bbcasavenezia.it/
- **Google Maps:** https://maps.google.com/?cid=915276706537710145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-venezia-bernalda.it.html

### 9. B&B Ristorante Pizzeria L'Oasi Metaponto (Matera)
- **id:** `e707d6dc-305a-4473-bd2f-026ec20e452e`
- **source:** onboarding
- **slug:** `b-b-ristorante-pizzeria-l-oasi-metaponto-matera-bernalda`
- **città:** Bernalda
- **indirizzo:** Via del Lido, 47, 75012 Lido di Metaponto MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ristorante-pizzeria-l-oasi-metaponto-matera-bernalda
- **sito:** https://www.oasimetaponto.it/
- **Google Maps:** https://maps.google.com/?cid=9504151509464777081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ristorante-pizzeria-l-oasi-metaponto-matera-bernalda.it.html

### 10. B&B VILLA DEGLI ANGELI
- **id:** `2f318f80-32bd-42b2-94c9-33db71f5bfec`
- **source:** onboarding
- **slug:** `b-b-villa-degli-angeli-bernalda`
- **città:** Bernalda
- **indirizzo:** Via Madonna degli Angeli, 75012 Bernalda MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-degli-angeli-bernalda
- **sito:** http://villa-degli-angeli.org.es/
- **Google Maps:** https://maps.google.com/?cid=7828152369979444774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-degli-angeli-bernalda.it.html

### 11. Blue Iris Home
- **id:** `086e2995-d331-4f3d-84f8-bfc58d12e77f`
- **source:** onboarding
- **slug:** `blue-iris-home-bernalda`
- **città:** Bernalda
- **indirizzo:** Viale delle Sirene, 55, 75012 Lido di Metaponto MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blue-iris-home-bernalda
- **sito:** https://www.booking.com/hotel/it/blue-iris-home.it.html
- **Google Maps:** https://maps.google.com/?cid=3517897776469623303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blue-iris-home-bernalda.it.html

### 12. Borgo San Gaetano
- **id:** `0224642a-3681-4a0b-a754-4e7f139eaef4`
- **source:** onboarding
- **slug:** `borgo-san-gaetano-bernalda`
- **città:** Bernalda
- **indirizzo:** Corso Metaponto, 25, 75012 Bernalda MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-san-gaetano-bernalda
- **sito:** http://www.borgosangaetano.com/
- **Google Maps:** https://maps.google.com/?cid=13953857476462659639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-san-gaetano-bernalda.it.html

### 13. Hotel Forliano - Sala Ricevimenti Minerva
- **id:** `d47d2925-25e2-4983-ade8-a63cbaa605bd`
- **source:** onboarding
- **slug:** `hotel-forliano-sala-ricevimenti-minerva-bernalda`
- **città:** Bernalda
- **indirizzo:** Strada Statale Basentana, Km. 90, 100, 75012 Bernalda MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-forliano-sala-ricevimenti-minerva-bernalda
- **sito:** http://www.hotelforliano.it/
- **Google Maps:** https://maps.google.com/?cid=14889119365019562908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-forliano-sala-ricevimenti-minerva-bernalda.it.html

### 14. Hotel Giardino Giamperduto
- **id:** `fe7f692e-079b-46bc-9b46-a981202617f1`
- **source:** onboarding
- **slug:** `hotel-giardino-giamperduto-bernalda`
- **città:** Bernalda
- **indirizzo:** Via Giamperduto, 37, 75012 Bernalda MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardino-giamperduto-bernalda
- **sito:** http://www.giamperduto.com/
- **Google Maps:** https://maps.google.com/?cid=8957377602356203809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardino-giamperduto-bernalda.it.html

### 15. Hotel Palatinum
- **id:** `9bab1b7a-9558-4a44-8349-9ce4d97ff00f`
- **source:** onboarding
- **slug:** `hotel-palatinum-bernalda`
- **città:** Bernalda
- **indirizzo:** S.da Statale 106 Jonica, 75012 Metaponto MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palatinum-bernalda
- **sito:** http://www.hotelpalatinum.it/
- **Google Maps:** https://maps.google.com/?cid=10199660783427922715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palatinum-bernalda.it.html

### 16. Hotel Sacco
- **id:** `a823e150-a417-4577-82b6-cbb5865c7701`
- **source:** onboarding
- **slug:** `hotel-sacco-bernalda`
- **città:** Bernalda
- **indirizzo:** Via del Lido, 7, 75012 Metaponto MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sacco-bernalda
- **sito:** http://hotelsacco.carrd.co/
- **Google Maps:** https://maps.google.com/?cid=16137016166127583746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sacco-bernalda.it.html

### 17. House Pitagorici Bernalda
- **id:** `afee353c-cbb2-4685-962a-e87e51d269ed`
- **source:** onboarding
- **slug:** `house-pitagorici-bernalda-bernalda`
- **città:** Bernalda
- **indirizzo:** Via Giuseppe Verdi, 36, 75012 Bernalda MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/house-pitagorici-bernalda-bernalda
- **sito:** https://hotelipitagorici-it.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=10300766960644890473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/house-pitagorici-bernalda-bernalda.it.html

### 18. Masseria Scannaturco
- **id:** `1adb40c9-2269-4656-851a-bf9a8bd5f2e7`
- **source:** onboarding
- **slug:** `masseria-scannaturco-bernalda`
- **città:** Bernalda
- **indirizzo:** V. Demetra, 75020 Marina di Pisticci MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-scannaturco-bernalda
- **sito:** https://www.masseriascannaturco.com/
- **Google Maps:** https://maps.google.com/?cid=638247726317427227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-scannaturco-bernalda.it.html

### 19. Pensione Afrodite
- **id:** `76ef639b-3e10-4455-90cd-e1abb70960df`
- **source:** onboarding
- **slug:** `pensione-afrodite-bernalda`
- **città:** Bernalda
- **indirizzo:** Viale Europa, 48, 75012 Metaponto MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-afrodite-bernalda
- **sito:** https://www.booking.com/Share-VBXw0XI
- **Google Maps:** https://maps.google.com/?cid=2046816484729909737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-afrodite-bernalda.it.html

### 20. Tenuta Orsanese
- **id:** `c0bb52cc-96c0-46b5-9fa8-ca6b3efba8b4`
- **source:** onboarding
- **slug:** `tenuta-orsanese-bernalda`
- **città:** Bernalda
- **indirizzo:** Contrada Stornara, 74013 Marina di Ginosa TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-orsanese-bernalda
- **sito:** https://www.tenutaorsanese.it/
- **Google Maps:** https://maps.google.com/?cid=94808034027432767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-orsanese-bernalda.it.html

### 21. "La Terrazza sul Naviglio" B&B
- **id:** `f58cb5f8-fab8-4749-8a9a-30c38d6b92cc`
- **source:** onboarding
- **slug:** `la-terrazza-sul-naviglio-b-b-bernate-ticino`
- **città:** Bernate Ticino
- **indirizzo:** Via Umberto I, 14, 20010 Bernate Ticino MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-sul-naviglio-b-b-bernate-ticino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12553481481969446318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-sul-naviglio-b-b-bernate-ticino.it.html

### 22. B&B Via Roma
- **id:** `cfb33ea7-2a81-49ea-b6fb-2cbb38fe524d`
- **source:** onboarding
- **slug:** `b-b-via-roma-bernate-ticino`
- **città:** Bernate Ticino
- **indirizzo:** Via Roma, 34, 20010 Bernate Ticino MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-via-roma-bernate-ticino
- **sito:** http://www.bedviaroma.it/
- **Google Maps:** https://maps.google.com/?cid=14172258200832746952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-via-roma-bernate-ticino.it.html

### 23. Hotel Malpensafiera
- **id:** `13ba96cf-e7ef-45d8-8943-8585a726a05f`
- **source:** onboarding
- **slug:** `hotel-malpensafiera-bernate-ticino`
- **città:** Bernate Ticino
- **indirizzo:** Via Autostrada, 1, 20010 Bernate Ticino MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-malpensafiera-bernate-ticino
- **sito:** https://www.malpensafiera.it/
- **Google Maps:** https://maps.google.com/?cid=5486607804457366819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-malpensafiera-bernate-ticino.it.html

### 24. Molino Santa Marta
- **id:** `97f5b8c6-5226-4e1d-bd96-a51b9a9a5d95`
- **source:** onboarding
- **slug:** `molino-santa-marta-bernate-ticino`
- **città:** Bernate Ticino
- **indirizzo:** Via della Valle, snc, 20087 Casterno MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/molino-santa-marta-bernate-ticino
- **sito:** http://www.molinosantamarta.it/
- **Google Maps:** https://maps.google.com/?cid=17638157182850639070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/molino-santa-marta-bernate-ticino.it.html

### 25. Az. Agr. Lu Garun Rus Di Tallone Mara
- **id:** `23939a56-3a9a-42fe-9a86-6bc2288986e6`
- **source:** onboarding
- **slug:** `az-agr-lu-garun-rus-di-tallone-mara-bernezzo`
- **città:** Bernezzo
- **indirizzo:** Via Provinciale, 4, 12010 Andonno CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/az-agr-lu-garun-rus-di-tallone-mara-bernezzo
- **sito:** https://lugarunrus.top/
- **Google Maps:** https://maps.google.com/?cid=4085414556863070483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/az-agr-lu-garun-rus-di-tallone-mara-bernezzo.it.html

### 26. B&B Antica Fontana
- **id:** `c351402a-44c0-40cd-84bd-dea63d9a2cdc`
- **source:** onboarding
- **slug:** `b-b-antica-fontana-bernezzo`
- **città:** Bernezzo
- **indirizzo:** Piazzetta Monsignor Giorgis, 3, 12010 Bernezzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antica-fontana-bernezzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15992829121174618108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antica-fontana-bernezzo.it.html

### 27. Bed and breakfast Ma.Gi.A
- **id:** `5e5b6ac6-d12b-4b0a-af0d-995e8a080d89`
- **source:** onboarding
- **slug:** `bed-and-breakfast-ma-gi-a-bernezzo`
- **città:** Bernezzo
- **indirizzo:** Via Cristoforo Colombo, 20 A/Primo piano, 12010 San Rocco CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-ma-gi-a-bernezzo
- **sito:** http://www.bedandbreakfastmagia.it/
- **Google Maps:** https://maps.google.com/?cid=8743452242903833563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-ma-gi-a-bernezzo.it.html

### 28. Ca’ Mea room wellness food
- **id:** `f39110f4-438a-4472-8a9f-28b65e4d1a81`
- **source:** onboarding
- **slug:** `ca-mea-room-wellness-food-bernezzo`
- **città:** Bernezzo
- **indirizzo:** Via Mistral, 34, 12020 Saretto CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-mea-room-wellness-food-bernezzo
- **sito:** http://camea.it/
- **Google Maps:** https://maps.google.com/?cid=5834882786483015425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-mea-room-wellness-food-bernezzo.it.html

### 29. Stare Bene B&B
- **id:** `320f799b-382a-4f78-9731-c30a35e6d690`
- **source:** onboarding
- **slug:** `stare-bene-b-b-bernezzo`
- **città:** Bernezzo
- **indirizzo:** Via Alpi, 24, 12010 Bernezzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stare-bene-b-b-bernezzo
- **sito:** https://g.co/kgs/f8KNEM
- **Google Maps:** https://maps.google.com/?cid=10614877226642773419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stare-bene-b-b-bernezzo.it.html

### 30. Agriturismo 7 Colonne
- **id:** `8a8a3d23-d2ab-4fd3-96e2-07b45dae364f`
- **source:** onboarding
- **slug:** `agriturismo-7-colonne-bertinoro`
- **città:** Bertinoro
- **indirizzo:** Via Cantalupo, 47032 Bertinoro FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-7-colonne-bertinoro
- **sito:** https://agriturismo7colonne.it/
- **Google Maps:** https://maps.google.com/?cid=4718550820620478336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-7-colonne-bertinoro.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

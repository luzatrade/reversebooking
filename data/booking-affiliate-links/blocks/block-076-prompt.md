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

## Batch 076 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Breakfast Corso Roma
- **id:** `3bda87fe-61ed-41ca-838f-0aaa87935676`
- **source:** onboarding
- **slug:** `bed-breakfast-corso-roma-apricena`
- **città:** Apricena
- **indirizzo:** Piazzale Andrea Costa, 2, 71011 Apricena FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-corso-roma-apricena
- **sito:** http://bnbcorsoroma.it/
- **Google Maps:** https://maps.google.com/?cid=6760543139340993257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-corso-roma-apricena.it.html

### 2. Bed & Breakfast Porta del Gargano
- **id:** `c6827014-1f75-4bbb-898c-769b8c7206d0`
- **source:** onboarding
- **slug:** `bed-breakfast-porta-del-gargano-apricena`
- **città:** Apricena
- **indirizzo:** C.da Iancuglia SS 272 Km 12,50, 71014 San Marco in Lamis FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-porta-del-gargano-apricena
- **sito:** http://www.bebportadelgargano.it/
- **Google Maps:** https://maps.google.com/?cid=1670678427510325364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-porta-del-gargano-apricena.it.html

### 3. Grotta degli Ulivi
- **id:** `61a3270a-374d-48ee-8d3d-bd2a02f3fe28`
- **source:** onboarding
- **slug:** `grotta-degli-ulivi-apricena`
- **città:** Apricena
- **indirizzo:** Contrada Dell'Incoronata, 71011 Apricena FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grotta-degli-ulivi-apricena
- **sito:** http://www.grottadegliulivi.it/
- **Google Maps:** https://maps.google.com/?cid=6906085721802065691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grotta-degli-ulivi-apricena.it.html

### 4. Malucri Resort
- **id:** `fdfc99ba-a510-4de0-98eb-ddafca645ce5`
- **source:** onboarding
- **slug:** `malucri-resort-apricena`
- **città:** Apricena
- **indirizzo:** Corso del Popolo, 80, 71014 Borgo Celano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/malucri-resort-apricena
- **sito:** http://www.malucri.it/
- **Google Maps:** https://maps.google.com/?cid=3412425282871130264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/malucri-resort-apricena.it.html

### 5. Agriturismo Il Costrano
- **id:** `db81e808-5ede-48dc-8586-a4d77bfec4b4`
- **source:** onboarding
- **slug:** `agriturismo-il-costrano-aprigliano`
- **città:** Aprigliano
- **indirizzo:** Cnt Costrano, 87051 Aprigliano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-costrano-aprigliano
- **sito:** https://www.agriturismoilcostrano.com/
- **Google Maps:** https://maps.google.com/?cid=11753330795752676806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-costrano-aprigliano.it.html

### 6. Borgo Riolo sas di Bozzo Francesca
- **id:** `0fa177d3-0af0-49f5-bd03-bfe7369bf656`
- **source:** onboarding
- **slug:** `borgo-riolo-sas-di-bozzo-francesca-aprigliano`
- **città:** Aprigliano
- **indirizzo:** 87100 Donnici Inferiore CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-riolo-sas-di-bozzo-francesca-aprigliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11420270166997374076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-riolo-sas-di-bozzo-francesca-aprigliano.it.html

### 7. Le stanzedi Karola&Luigia
- **id:** `65fde9a5-c781-42d3-9501-6889581bc4ee`
- **source:** onboarding
- **slug:** `le-stanzedi-karola-luigia-aprigliano`
- **città:** Aprigliano
- **indirizzo:** Via Duomo, 12, 87059 Spezzano Piccolo CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanzedi-karola-luigia-aprigliano
- **sito:** https://fernandostravelexperience.eu/le-stanzedi-karola-amp-luigia-spezzano-piccolo12-italy
- **Google Maps:** https://maps.google.com/?cid=1652918390746738228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanzedi-karola-luigia-aprigliano.it.html

### 8. VillaFam
- **id:** `66533ee5-3fa6-4db5-9db1-d1b0d9c853af`
- **source:** onboarding
- **slug:** `villafam-aprigliano`
- **città:** Aprigliano
- **indirizzo:** Via Benito Aloisi, 13, 87100 Donnici Superiore CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villafam-aprigliano
- **sito:** https://villafam.it/
- **Google Maps:** https://maps.google.com/?cid=13162559323858874715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villafam-aprigliano.it.html

### 9. Affittacamere casano
- **id:** `92ff1dbc-a460-4209-8656-4ae1dd7c3008`
- **source:** onboarding
- **slug:** `affittacamere-casano-aprilia`
- **città:** Aprilia
- **indirizzo:** Via A. di Crollalanza, 29, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-casano-aprilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2853172435357006381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-casano-aprilia.it.html

### 10. Agriturismo Torre Cristina
- **id:** `fc55bb6d-6a73-4e51-9894-6adfaa4d7b2c`
- **source:** onboarding
- **slug:** `agriturismo-torre-cristina-ardea`
- **città:** Aprilia
- **indirizzo:** Via dei Giardini, 21, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-torre-cristina-ardea
- **sito:** http://www.aziendaperetti.it/
- **Google Maps:** https://maps.google.com/?cid=6285602363554962670&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-torre-cristina-ardea.it.html

### 11. Anna Rooms
- **id:** `9f8ddef2-bf41-4e32-90cc-b66471f13863`
- **source:** onboarding
- **slug:** `anna-rooms-aprilia`
- **città:** Aprilia
- **indirizzo:** Piazza Don Luigi Sturzo, 13, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anna-rooms-aprilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10496879376467333984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anna-rooms-aprilia.it.html

### 12. Appartment Le Mirage 2.0
- **id:** `330626f9-7290-441a-b868-9d6035c91f88`
- **source:** onboarding
- **slug:** `appartment-le-mirage-2-0-aprilia`
- **città:** Aprilia
- **indirizzo:** Via Giuseppe di Vittorio, 6, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartment-le-mirage-2-0-aprilia
- **sito:** http://www.appartmentlemirage2.it/
- **Google Maps:** https://maps.google.com/?cid=6073910057168921434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartment-le-mirage-2-0-aprilia.it.html

### 13. B & B Delle Valli
- **id:** `f6962390-f3bf-4935-8fb2-bd265d9630f1`
- **source:** onboarding
- **slug:** `b-b-delle-valli-aprilia`
- **città:** Aprilia
- **indirizzo:** Via delle Valli, 13, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-delle-valli-aprilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8842276990088959437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-delle-valli-aprilia.it.html

### 14. B&B "Il casale di Giulia"
- **id:** `ff4a81bd-7269-42ec-bf66-e6893ce5dbb3`
- **source:** onboarding
- **slug:** `b-b-il-casale-di-giulia-aprilia`
- **città:** Aprilia
- **indirizzo:** Via Carano, 149/151, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-casale-di-giulia-aprilia
- **sito:** https://vacationrentalinspection.com/il-casale-di-giulia-aprilia-italy
- **Google Maps:** https://maps.google.com/?cid=17458135070030263757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-casale-di-giulia-aprilia.it.html

### 15. B&B Aprilia - Casale del Vento
- **id:** `2b161db3-0fb8-4d51-b55b-bafb78183f4c`
- **source:** onboarding
- **slug:** `b-b-aprilia-casale-del-vento-aprilia`
- **città:** Aprilia
- **indirizzo:** Via Basento, 10, 04011 Fossignano LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aprilia-casale-del-vento-aprilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17051399206763195987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aprilia-casale-del-vento-aprilia.it.html

### 16. B&B La Riserva Nuova
- **id:** `a121fdb2-9094-42a8-b9d8-641f13aa3131`
- **source:** onboarding
- **slug:** `b-b-la-riserva-nuova-aprilia`
- **città:** Aprilia
- **indirizzo:** Via Riserva Nuova, 62, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-riserva-nuova-aprilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16090939029181722745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-riserva-nuova-aprilia.it.html

### 17. Bed & Breakfast Le Mirage
- **id:** `76beab31-a857-4f4a-bec4-8e8c5aed9edf`
- **source:** onboarding
- **slug:** `bed-breakfast-le-mirage-aprilia`
- **città:** Aprilia
- **indirizzo:** Via della Stazione, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-le-mirage-aprilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7978530537002660898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-le-mirage-aprilia.it.html

### 18. COMÓ EXCLUSIVE affittacamere
- **id:** `ef66edcc-6db2-4371-9dd2-4ac1f5dbc798`
- **source:** onboarding
- **slug:** `como-exclusive-affittacamere-aprilia`
- **città:** Aprilia
- **indirizzo:** Via Pontina, 206, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/como-exclusive-affittacamere-aprilia
- **sito:** http://www.comoexclusive.eu/
- **Google Maps:** https://maps.google.com/?cid=898988863418349679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/como-exclusive-affittacamere-aprilia.it.html

### 19. Della Piana Residence Srl
- **id:** `3fab9504-a8c3-4ccc-8df5-4dd8dfd6e471`
- **source:** onboarding
- **slug:** `della-piana-residence-srl-aprilia`
- **città:** Aprilia
- **indirizzo:** Via della Piana, 22, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/della-piana-residence-srl-aprilia
- **sito:** http://www.dellapianaresidence.it/
- **Google Maps:** https://maps.google.com/?cid=9645710929960841773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/della-piana-residence-srl-aprilia.it.html

### 20. Hotel Aquila | Aprilia
- **id:** `de54c261-3171-477a-81ab-8a8f42b44980`
- **source:** onboarding
- **slug:** `hotel-aquila-aprilia-aprilia`
- **città:** Aprilia
- **indirizzo:** Via Alessandro Volta, 6, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aquila-aprilia-aprilia
- **sito:** http://www.hotelaquila-aprilia.it/
- **Google Maps:** https://maps.google.com/?cid=14305518335449931607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aquila-aprilia-aprilia.it.html

### 21. Hotel Enea Aprilia
- **id:** `0aa42bd9-66b1-4259-a129-871c11f0bccd`
- **source:** onboarding
- **slug:** `hotel-enea-aprilia-aprilia`
- **città:** Aprilia
- **indirizzo:** Via del Commercio, 1, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-enea-aprilia-aprilia
- **sito:** https://www.eneahotel.it/
- **Google Maps:** https://maps.google.com/?cid=8397250301377587118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-enea-aprilia-aprilia.it.html

### 22. Hotel San Michele
- **id:** `d6e54e76-d30e-4177-ae86-1322a317a530`
- **source:** onboarding
- **slug:** `hotel-san-michele-aprilia`
- **città:** Aprilia
- **indirizzo:** Via delle Margherite, 23, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-michele-aprilia
- **sito:** https://hotelsanmicheleaprilia.com/
- **Google Maps:** https://maps.google.com/?cid=3963031571359099633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-michele-aprilia.it.html

### 23. Lovelybed
- **id:** `c6b0504f-cbd7-4cf5-86ae-2db140be99b3`
- **source:** onboarding
- **slug:** `lovelybed-anzio`
- **città:** Aprilia
- **indirizzo:** Piazza Don Luigi Sturzo, 24, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lovelybed-anzio
- **sito:** http://lovelybed.italia-centro.it/
- **Google Maps:** https://maps.google.com/?cid=4908892689570635303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lovelybed-anzio.it.html

### 24. Lucaia B&B
- **id:** `625376a7-0be5-474d-9ffd-772e75992811`
- **source:** onboarding
- **slug:** `lucaia-b-b-aprilia`
- **città:** Aprilia
- **indirizzo:** Via delle Due Case, 31, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lucaia-b-b-aprilia
- **sito:** https://lucaia.it/
- **Google Maps:** https://maps.google.com/?cid=10080297201888996127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lucaia-b-b-aprilia.it.html

### 25. Peonia Rooms
- **id:** `2fac90db-c0e5-4bb5-9203-b906592f8d34`
- **source:** onboarding
- **slug:** `peonia-rooms-aprilia`
- **città:** Aprilia
- **indirizzo:** Via Nettunense, 283, 04011 Campo di Carne LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/peonia-rooms-aprilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12225026985289737454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/peonia-rooms-aprilia.it.html

### 26. S'Home - Villa nel Verde fuori Roma - Alloggio Sostenibile
- **id:** `448f4f68-5237-46f9-ae1f-1f2feed40bd8`
- **source:** onboarding
- **slug:** `s-home-villa-nel-verde-fuori-roma-alloggio-soste-aprilia`
- **città:** Aprilia
- **indirizzo:** Via Carano, 50/E, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/s-home-villa-nel-verde-fuori-roma-alloggio-soste-aprilia
- **sito:** http://airbnb.it/h/shome-app
- **Google Maps:** https://maps.google.com/?cid=13810566330740487824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/s-home-villa-nel-verde-fuori-roma-alloggio-soste-aprilia.it.html

### 27. SIMON HOTEL APRILIA
- **id:** `0bc1fcc4-c628-42ae-b58f-c45184def236`
- **source:** onboarding
- **slug:** `simon-hotel-aprilia-aprilia`
- **città:** Aprilia
- **indirizzo:** Via Caracalla, 04011 Aprilia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/simon-hotel-aprilia-aprilia
- **sito:** https://www.simonhotelaprilia.it/
- **Google Maps:** https://maps.google.com/?cid=4786506512110622258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/simon-hotel-aprilia-aprilia.it.html

### 28. Agriturismo Casale Condotti
- **id:** `a732e461-56dc-4331-b01e-b7d7168f3251`
- **source:** onboarding
- **slug:** `agriturismo-casale-condotti-aquara`
- **città:** Aquara
- **indirizzo:** Località Condotti, 84020 Aquara SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casale-condotti-aquara
- **sito:** http://www.casalecondotti.it/
- **Google Maps:** https://maps.google.com/?cid=14856465800688456836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casale-condotti-aquara.it.html

### 29. Agriturismo La Fattoria D'Urso Gennaro
- **id:** `b3d4e46f-a998-4485-a522-019e5a1441f3`
- **source:** onboarding
- **slug:** `agriturismo-la-fattoria-d-urso-gennaro-campora`
- **città:** Aquara
- **indirizzo:** Contrada Casalicchio, 2, 84020 Aquara SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fattoria-d-urso-gennaro-campora
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8816385957321636382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fattoria-d-urso-gennaro-campora.it.html

### 30. Aquamaris Design Suite & Spa
- **id:** `f2967f53-eb37-42f2-a417-e6b2f6aa28c6`
- **source:** onboarding
- **slug:** `aquamaris-design-suite-spa-aquara`
- **città:** Aquara
- **indirizzo:** Via Linora, 28, 84047 Licinella-Torre di Paestum SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aquamaris-design-suite-spa-aquara
- **sito:** https://www.aquamarispaestum.com/
- **Google Maps:** https://maps.google.com/?cid=12280484115736468660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aquamaris-design-suite-spa-aquara.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 580 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Etoile Des Neiges
- **id:** `81a81097-3bf3-4797-8f17-b1b77cdafec1`
- **source:** onboarding
- **slug:** `hotel-etoile-des-neiges-sauze-d-oulx`
- **città:** Sauze d'Oulx
- **indirizzo:** Frazione Jouvenceaux, 24B, 10050 Sauze d'Oulx TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-etoile-des-neiges-sauze-d-oulx
- **sito:** https://www.etoiledesneiges.it/
- **Google Maps:** https://maps.google.com/?cid=13358345563021608936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-etoile-des-neiges-sauze-d-oulx.it.html

### 2. Hotel Gran Baita
- **id:** `846137fb-a7af-463e-aca6-8551b1f6ac78`
- **source:** onboarding
- **slug:** `hotel-gran-baita-sauze-d-oulx`
- **città:** Sauze d'Oulx
- **indirizzo:** Via Villaggio Alpino, 21, 10050 Sauze d'Oulx TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gran-baita-sauze-d-oulx
- **sito:** http://www.granbaitasauze.it/
- **Google Maps:** https://maps.google.com/?cid=7149106652516607555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gran-baita-sauze-d-oulx.it.html

### 3. Hotel K2- Restaurant & Bar
- **id:** `d6b12de8-c513-428a-8c66-d3e079ee67bd`
- **source:** onboarding
- **slug:** `hotel-k2-restaurant-bar-sauze-d-oulx`
- **città:** Sauze d'Oulx
- **indirizzo:** Via Villaggio Alpino, 1, 10050 Sauze d'Oulx TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-k2-restaurant-bar-sauze-d-oulx
- **sito:** https://www.gruppoabc.it/
- **Google Maps:** https://maps.google.com/?cid=14578694411447629190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-k2-restaurant-bar-sauze-d-oulx.it.html

### 4. Hotel Relais des Alpes
- **id:** `7dbb714e-9413-4ac0-af69-d205bd5a8b21`
- **source:** onboarding
- **slug:** `hotel-relais-des-alpes-sauze-d-oulx`
- **città:** Sauze d'Oulx
- **indirizzo:** Piazza III Reggimento Alpini, 24, 10050 Sauze d'Oulx TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-relais-des-alpes-sauze-d-oulx
- **sito:** https://www.gruppoabc.it/
- **Google Maps:** https://maps.google.com/?cid=7366299927819898165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-relais-des-alpes-sauze-d-oulx.it.html

### 5. Borgo Egnazia
- **id:** `df6322bc-55af-4a83-b48a-bd48504b9847`
- **source:** onboarding
- **slug:** `borgo-egnazia-savelletri-di-fasano`
- **città:** Savelletri di Fasano
- **indirizzo:** Strada Comunale Egnazia, 72015 Savelletri di Fasano (BR), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-egnazia-savelletri-di-fasano
- **sito:** https://www.borgoegnazia.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Borgo%20Egnazia%2040.8747%2017.396
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-egnazia-savelletri-di-fasano.it.html

### 6. Masseria San Domenico
- **id:** `fbaec9e5-ee94-49ad-9d74-d8523e4a8c75`
- **source:** onboarding
- **slug:** `masseria-san-domenico-savelletri-di-fasano`
- **città:** Savelletri di Fasano
- **indirizzo:** Strada Provinciale 90, 72015 Savelletri di Fasano (BR), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-san-domenico-savelletri-di-fasano
- **sito:** https://www.masseriasandomenico.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Masseria%20San%20Domenico%2040.875321%2017.387214
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-san-domenico-savelletri-di-fasano.it.html

### 7. Masseria Torre Coccaro
- **id:** `d1627f73-0a67-498d-92f4-a10d19b30da9`
- **source:** onboarding
- **slug:** `masseria-torre-coccaro-savelletri-di-fasano`
- **città:** Savelletri di Fasano
- **indirizzo:** Contrada Coccaro, 8, 72015 Savelletri di Fasano (BR), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-torre-coccaro-savelletri-di-fasano
- **sito:** https://masseriatorrecoccaro.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Masseria%20Torre%20Coccaro%2040.869412%2017.394102
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-torre-coccaro-savelletri-di-fasano.it.html

### 8. X Hotel
- **id:** `278d8769-045e-4521-a0d8-64e37417be9f`
- **source:** onboarding
- **slug:** `x-hotel-avella`
- **città:** Saviano
- **indirizzo:** Via Crocefisso, 25, 80039 Saviano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/x-hotel-avella
- **sito:** https://www.xhotelnapoli.it/
- **Google Maps:** https://maps.google.com/?cid=18291664954384670466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/x-hotel-avella.it.html

### 9. B&B Villa Cardellini - Dimora storica , Struttura di Charme, Oasi di Relax, Vicino alle Langhe
- **id:** `088ef42f-21e2-48bc-a1ee-3c204725422b`
- **source:** onboarding
- **slug:** `b-b-villa-cardellini-dimora-storica-struttura-di-savigliano`
- **città:** Savigliano
- **indirizzo:** Via della Morina, 16, 12038 Savigliano CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-cardellini-dimora-storica-struttura-di-savigliano
- **sito:** http://www.villacardellini.it/
- **Google Maps:** https://maps.google.com/?cid=2539348706300268144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-cardellini-dimora-storica-struttura-di-savigliano.it.html

### 10. Bed & Breakfast Cascina la Barona
- **id:** `db2a0e92-cb28-4224-859b-d1dd2957fbef`
- **source:** onboarding
- **slug:** `bed-breakfast-cascina-la-barona-savigliano`
- **città:** Savigliano
- **indirizzo:** Strada Provinciale Villafalletto, 12038 Savigliano CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-cascina-la-barona-savigliano
- **sito:** https://www.booking.com/hotel/it/cascina-la-barona.en-gb.html?label=gen173nr-1FCAsocUIRY2FzY2luYS1sYS1iYXJvbmFILlgEaHGIAQGYAS7CAQNhYm7IAQ_YAQHoAQH4AQOSAgF5qAIE;sid=063c91b197e74c852e726b5540a529fd;dist=0&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=17951891368921609315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-cascina-la-barona-savigliano.it.html

### 11. B&B dimora Albani
- **id:** `4b484c9c-23ed-4f8d-bc0b-02a61bc72296`
- **source:** onboarding
- **slug:** `b-b-dimora-albani-baselice`
- **città:** Savignano Irpino
- **indirizzo:** Piazza del Castello, 3, 83030 Savignano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-albani-baselice
- **sito:** https://evelynstravelexperience.eu/luxury-b-amp-b-dimora-albani-italy
- **Google Maps:** https://maps.google.com/?cid=12082426878319635032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-albani-baselice.it.html

### 12. Albergo Birra
- **id:** `55dcdbda-9b24-44d4-8aed-4e6e50918a70`
- **source:** onboarding
- **slug:** `albergo-birra-savignone`
- **città:** Savignone
- **indirizzo:** Località Birra, 3, 16010 Savignone GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-birra-savignone
- **sito:** http://www.albergobirra.it/
- **Google Maps:** https://maps.google.com/?cid=18077966771520114255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-birra-savignone.it.html

### 13. B&B A o Soâ
- **id:** `94873ddf-fdcc-48ef-bb5b-61c0c2515fe8`
- **source:** onboarding
- **slug:** `b-b-a-o-soa-savignone`
- **città:** Savignone
- **indirizzo:** Via Broglio, 11, 16010 Savignone GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-o-soa-savignone
- **sito:** http://www.savibed.com/
- **Google Maps:** https://maps.google.com/?cid=4035560029744028664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-o-soa-savignone.it.html

### 14. B&B Il Padrino
- **id:** `c97e3328-d774-4873-83d1-d04137c458d6`
- **source:** onboarding
- **slug:** `b-b-il-padrino-savoca`
- **città:** Savoca
- **indirizzo:** Via Borgo, 3, 98038 Savoca ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-padrino-savoca
- **sito:** https://www.bbilpadrino.com/
- **Google Maps:** https://maps.google.com/?cid=2517847039511703592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-padrino-savoca.it.html

### 15. Dolce Casa n 41
- **id:** `f0351984-9db2-441f-9604-7a0cfee4e48f`
- **source:** onboarding
- **slug:** `dolce-casa-n-41-savoca`
- **città:** Savoca
- **indirizzo:** Contura Inferiore, 41, 98038 Savoca ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolce-casa-n-41-savoca
- **sito:** http://www.dolcecasan41.it/
- **Google Maps:** https://maps.google.com/?cid=12852177372981562419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolce-casa-n-41-savoca.it.html

### 16. Il Belvedere
- **id:** `1aeda673-e726-45c6-ac2d-1ac28bd5a3fe`
- **source:** onboarding
- **slug:** `il-belvedere-savoca`
- **città:** Savoca
- **indirizzo:** Via Botte, 98038 Savoca ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-belvedere-savoca
- **sito:** https://www.ilbelvederevillabnb.it/
- **Google Maps:** https://maps.google.com/?cid=16314962271382109605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-belvedere-savoca.it.html

### 17. VERDELLO HOME SAVOCA
- **id:** `d3a11645-e4d0-4c63-b019-1492cca9219f`
- **source:** onboarding
- **slug:** `verdello-home-savoca-savoca`
- **città:** Savoca
- **indirizzo:** Via Scorsonello, 3, 98038 Savoca ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/verdello-home-savoca-savoca
- **sito:** https://www.verdelloh.it/
- **Google Maps:** https://maps.google.com/?cid=4129663645818345828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/verdello-home-savoca-savoca.it.html

### 18. B&B HOTEL Savona
- **id:** `bf60baf0-1e98-44bd-bedb-016e7ac20126`
- **source:** onboarding
- **slug:** `b-b-hotel-savona-savona`
- **città:** Savona
- **indirizzo:** Via Nizza, 62, 17100 Savona SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-savona-savona
- **sito:** https://www.hotel-bb.com/it/hotel/savona?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=14245383800475410106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-savona-savona.it.html

### 19. Hotel San Marco
- **id:** `d17a2d7f-72eb-4372-bb39-656355c27f22`
- **source:** onboarding
- **slug:** `hotel-san-marco-savona`
- **città:** Savona
- **indirizzo:** Via Ruggero Leoncavallo, 24, 17100 Savona SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-marco-savona
- **sito:** https://www.hotelsmarco.com/
- **Google Maps:** https://maps.google.com/?cid=15351196064848084420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-marco-savona.it.html

### 20. Idea Hotel Savona
- **id:** `a49e7b31-8ab2-451e-954d-96dea6b386fe`
- **source:** onboarding
- **slug:** `idea-hotel-savona-savona`
- **città:** Savona
- **indirizzo:** Piazza Di Vittorio 2 c/o C.Comm. Le Officine, 17100 Savona SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/idea-hotel-savona-savona
- **sito:** https://savona.ideahotel.it/
- **Google Maps:** https://maps.google.com/?cid=17552534081222363021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/idea-hotel-savona-savona.it.html

### 21. Mare Hotel
- **id:** `96f6aa36-0ed4-4784-8b21-f25cc9257ff7`
- **source:** onboarding
- **slug:** `mare-hotel-savona`
- **città:** Savona
- **indirizzo:** Via Nizza, 89r, 17100 Savona SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mare-hotel-savona
- **sito:** http://www.marehotel.it/
- **Google Maps:** https://maps.google.com/?cid=3919082915673933062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mare-hotel-savona.it.html

### 22. Miramare
- **id:** `b3b05c0b-39c8-41e3-9e81-f3b90bcdb62a`
- **source:** onboarding
- **slug:** `miramare-savona`
- **città:** Savona
- **indirizzo:** Via Umberto Giordano, 11r, 17100 Savona SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/miramare-savona
- **sito:** http://www.hotelmiramaresavona.it/
- **Google Maps:** https://maps.google.com/?cid=14816882523824737948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/miramare-savona.it.html

### 23. Nonna Rina b&b
- **id:** `d3ea2ae5-ab71-4afe-b51f-acb9b05301ee`
- **source:** onboarding
- **slug:** `nonna-rina-b-b-savona`
- **città:** Savona
- **indirizzo:** Via degli Orefici, 5, 17100 Savona SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nonna-rina-b-b-savona
- **sito:** http://www.nonnarinabb.it/
- **Google Maps:** https://maps.google.com/?cid=342610303546648089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nonna-rina-b-b-savona.it.html

### 24. B&B Del Corso Scafati
- **id:** `e3c72206-3489-430c-af9e-0a6ae77b33c0`
- **source:** onboarding
- **slug:** `b-b-del-corso-scafati-scafati`
- **città:** Scafati
- **indirizzo:** Cortile Rioles, n° 5, 84018 Scafati SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-corso-scafati-scafati
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16294376617400288044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-corso-scafati-scafati.it.html

### 25. Bed & Breakfast Vesuvio
- **id:** `ba778a32-7659-4b4e-b789-e295b5ce038a`
- **source:** onboarding
- **slug:** `bed-breakfast-vesuvio-scafati`
- **città:** Scafati
- **indirizzo:** Via Della Resistenza, 99, 84018 Scafati SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-vesuvio-scafati
- **sito:** http://www.bbvesuvio.com/bed-and-breakfast-vicino-scavi-di-pompei-e-sorrento/
- **Google Maps:** https://maps.google.com/?cid=7547968016913715393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-vesuvio-scafati.it.html

### 26. Caesar's B&B
- **id:** `044dcc63-59c2-4b16-9490-e0e6ed1341d4`
- **source:** onboarding
- **slug:** `caesar-s-b-b-cesar`
- **città:** Scafati
- **indirizzo:** Via Prima Berardinetti, 33/A, 84018 Scafati SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/caesar-s-b-b-cesar
- **sito:** https://caesars-bb.italyexperience.top/
- **Google Maps:** https://maps.google.com/?cid=996729766434587189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/caesar-s-b-b-cesar.it.html

### 27. Hotel LA DOLCE SIESTA
- **id:** `6c99a6dd-f5d9-4e84-90ae-336a650eb4e4`
- **source:** onboarding
- **slug:** `hotel-la-dolce-siesta-boscoreale`
- **città:** Scafati
- **indirizzo:** Via Michelangelo Nappi, 74, 84018 Scafati SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-dolce-siesta-boscoreale
- **sito:** https://hotelladolcesiesta.com/
- **Google Maps:** https://maps.google.com/?cid=739697110475145723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-dolce-siesta-boscoreale.it.html

### 28. Hotel Villa Clementina
- **id:** `35b6cfdb-49f9-421b-a661-98bca2cbe690`
- **source:** onboarding
- **slug:** `hotel-villa-clementina-scafati`
- **città:** Scafati
- **indirizzo:** Vicinale De Martino, 10, 84018 Scafati SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-clementina-scafati
- **sito:** http://www.hotelvillaclementina.net/index.php/it/
- **Google Maps:** https://maps.google.com/?cid=3762770963268274861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-clementina-scafati.it.html

### 29. Agriturismo LA BOTALLA
- **id:** `fda3a13c-a6a0-41ae-a0af-1e3b479fc7b7`
- **source:** onboarding
- **slug:** `agriturismo-la-botalla-scagnello`
- **città:** Scagnello
- **indirizzo:** Via dei Castagneti, 11, 12070 Scagnello CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-botalla-scagnello
- **sito:** https://labotalla.it/
- **Google Maps:** https://maps.google.com/?cid=11140764171431142267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-botalla-scagnello.it.html

### 30. Residence Borghi - Two-Bedroom Apartment
- **id:** `debec5a0-c0b9-4074-99a4-e0560cbcee77`
- **source:** onboarding
- **slug:** `residence-borghi-two-bedroom-apartment-borghi`
- **città:** Scalea
- **indirizzo:** 87029 Scalea CS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-borghi-two-bedroom-apartment-borghi
- **sito:** https://www.bluepillow.it/search/6335f504314064d8ba358073?dest=bkng&cat=House&lat=39.81237&lng=15.80026&language=it
- **Google Maps:** https://maps.google.com/?cid=15753975210826216217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-borghi-two-bedroom-apartment-borghi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

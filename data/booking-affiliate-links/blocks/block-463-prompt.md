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

## Batch 463 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Villa Belvedere 1849
- **id:** `61ebbce3-9996-493f-819e-e6655fcbaf7b`
- **source:** onboarding
- **slug:** `hotel-villa-belvedere-1849-abbadia-cerreto`
- **città:** Misano di Gera d'Adda
- **indirizzo:** Via Beata Vergine, 1, 24040 Misano di Gera d'Adda (BG)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-belvedere-1849-abbadia-cerreto
- **sito:** http://www.villabelvedere1849.it/
- **Google Maps:** https://maps.google.com/?cid=14762097117749242065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-belvedere-1849-abbadia-cerreto.it.html

### 2. Albergo Miravalle
- **id:** `04b68f19-fa47-4534-bb80-3ce52e72e130`
- **source:** onboarding
- **slug:** `albergo-miravalle-misilmeri`
- **città:** Misilmeri
- **indirizzo:** Contrada Segretaria, 8, 90036 Misilmeri PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-miravalle-misilmeri
- **sito:** https://m.facebook.com/MiravalleHotel/?locale2=it_IT
- **Google Maps:** https://maps.google.com/?cid=16323921114946400839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-miravalle-misilmeri.it.html

### 3. bbbolbrianza
- **id:** `e6e6e008-2a9e-4582-8daa-8ba119fd6383`
- **source:** onboarding
- **slug:** `bbbolbrianza-aicurzio`
- **città:** Missaglia
- **indirizzo:** Molino Cazzaniga, 12, 23873 Missaglia LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bbbolbrianza-aicurzio
- **sito:** http://www.bbbolbrianza.it/
- **Google Maps:** https://maps.google.com/?cid=2991127506715035679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bbbolbrianza-aicurzio.it.html

### 4. B&B SAN MARTINO
- **id:** `f902e3e5-450e-4d49-8613-b539dbf05428`
- **source:** onboarding
- **slug:** `b-b-san-martino-misterbianco`
- **città:** Misterbianco
- **indirizzo:** Via Roma, 356, 95045 Misterbianco CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-martino-misterbianco
- **sito:** https://bbsanmartino.it/
- **Google Maps:** https://maps.google.com/?cid=823209750841677386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-martino-misterbianco.it.html

### 5. Debora Holiday House
- **id:** `eabd8fed-afff-46c1-92ea-6fdf831db44d`
- **source:** onboarding
- **slug:** `debora-holiday-house-misterbianco`
- **città:** Misterbianco
- **indirizzo:** Via dei Vespri, 254, 95045 Misterbianco CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/debora-holiday-house-misterbianco
- **sito:** https://www.deboraholidayhouse.it/
- **Google Maps:** https://maps.google.com/?cid=10209927635050192659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/debora-holiday-house-misterbianco.it.html

### 6. Il Gelso Bianco Hotel
- **id:** `d0da554c-76c3-41be-b72d-04c73cc3b761`
- **source:** onboarding
- **slug:** `il-gelso-bianco-hotel-misterbianco`
- **città:** Misterbianco
- **indirizzo:** Autostrada A19 CT PA Km. 3, 95045 Misterbianco CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-gelso-bianco-hotel-misterbianco
- **sito:** http://www.gelsobianco.it/
- **Google Maps:** https://maps.google.com/?cid=158180671758047731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-gelso-bianco-hotel-misterbianco.it.html

### 7. Exclusive Apartments in center
- **id:** `21073031-883d-47b7-b26b-dbd8da9f275d`
- **source:** onboarding
- **slug:** `exclusive-apartments-in-center-mistretta`
- **città:** Mistretta
- **indirizzo:** Strada Santa Caterina, 3, 98073 Mistretta ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/exclusive-apartments-in-center-mistretta
- **sito:** http://www.heartofsicily.it/exclusive-apartments-in-centre.html
- **Google Maps:** https://maps.google.com/?cid=13430871088951187944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/exclusive-apartments-in-center-mistretta.it.html

### 8. Heart of Sicily
- **id:** `757efed7-a8f2-46c1-841a-1e2559a45d17`
- **source:** onboarding
- **slug:** `heart-of-sicily-mistretta`
- **città:** Mistretta
- **indirizzo:** Via Prillo, 6, 98073 Mistretta ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/heart-of-sicily-mistretta
- **sito:** http://www.heartofsicily.it/
- **Google Maps:** https://maps.google.com/?cid=2750495244719073789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/heart-of-sicily-mistretta.it.html

### 9. Amerio Vincenzo Vini - Agriturismo Ca del Nono
- **id:** `e1f1bf36-a204-4050-85d0-8b7d39138fee`
- **source:** onboarding
- **slug:** `amerio-vincenzo-vini-agriturismo-ca-del-nono-moasca`
- **città:** Moasca
- **indirizzo:** Reg. Slamboira, 5, 14050 Moasca AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amerio-vincenzo-vini-agriturismo-ca-del-nono-moasca
- **sito:** http://www.ameriovincenzo.it/
- **Google Maps:** https://maps.google.com/?cid=12939766418918399662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amerio-vincenzo-vini-agriturismo-ca-del-nono-moasca.it.html

### 10. B&B "Caramelle"
- **id:** `4bab9ffa-aa00-4be8-9392-4215971eadee`
- **source:** onboarding
- **slug:** `b-b-caramelle-modena`
- **città:** Modena
- **indirizzo:** Via Luigi Poletti, 76, 41121 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-caramelle-modena
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16149335917424489111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-caramelle-modena.it.html

### 11. B&B Casagrande CIN IT036023C1YNPPRJLF
- **id:** `b35dac68-89ca-4362-afda-feb5e331e587`
- **source:** onboarding
- **slug:** `b-b-casagrande-cin-it036023c1ynpprjlf-modena`
- **città:** Modena
- **indirizzo:** Str. Sant'Anna, 229, 41122 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casagrande-cin-it036023c1ynpprjlf-modena
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6327625780236116240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casagrande-cin-it036023c1ynpprjlf-modena.it.html

### 12. B&B HOTEL Modena
- **id:** `10fd6e4d-d299-4ed4-af8b-59928ecfc7c4`
- **source:** onboarding
- **slug:** `b-b-hotel-modena-modena`
- **città:** Modena
- **indirizzo:** Via Emilia Est, 441, 41122 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-modena-modena
- **sito:** https://www.hotel-bb.com/it/hotel/modena?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=15909797741819810935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-modena-modena.it.html

### 13. B&B Igea.50
- **id:** `36a59cd0-b7d2-4aa3-b7fc-394743ed4811`
- **source:** onboarding
- **slug:** `b-b-igea-50-modena`
- **città:** Modena
- **indirizzo:** Via Igea, 50, 41126 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-igea-50-modena
- **sito:** http://www.bbigeamodena.it/
- **Google Maps:** https://maps.google.com/?cid=17313758011391323319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-igea-50-modena.it.html

### 14. B&B Le Noci di Feo
- **id:** `53214bcc-c4ec-497e-ae36-5bd656875a07`
- **source:** onboarding
- **slug:** `b-b-le-noci-di-feo-modena`
- **città:** Modena
- **indirizzo:** Strada​ Albareto, 422, 41122 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-noci-di-feo-modena
- **sito:** https://www.lenocidifeo.com/
- **Google Maps:** https://maps.google.com/?cid=6173615120084190242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-noci-di-feo-modena.it.html

### 15. B&B Modena Sant'Eufemia 30
- **id:** `9ea70f6c-ac0a-4c2c-b241-98af41e77903`
- **source:** onboarding
- **slug:** `b-b-modena-sant-eufemia-30-modena`
- **città:** Modena
- **indirizzo:** Largo Sant'eufemia, 41121 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-modena-sant-eufemia-30-modena
- **sito:** https://santeufemia30.com/
- **Google Maps:** https://maps.google.com/?cid=8793957614565938161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-modena-sant-eufemia-30-modena.it.html

### 16. B&B ViaEmilia
- **id:** `e97f64f0-5aba-4397-8fe1-6f486d72b801`
- **source:** onboarding
- **slug:** `b-b-viaemilia-modena`
- **città:** Modena
- **indirizzo:** Via Emilia Est, 1561, 41122 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-viaemilia-modena
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1178735637355787446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-viaemilia-modena.it.html

### 17. B&B Villa Firefly
- **id:** `995e6b47-5a9e-486d-9515-9997575dda32`
- **source:** onboarding
- **slug:** `b-b-villa-firefly-modena`
- **città:** Modena
- **indirizzo:** Stradello Camurri, 11, 41122 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-firefly-modena
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12296670995064769523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-firefly-modena.it.html

### 18. Casa Mappamondo
- **id:** `57a5682a-7446-4d09-9184-0420b3ef89cb`
- **source:** onboarding
- **slug:** `casa-mappamondo-modena`
- **città:** Modena
- **indirizzo:** Via Luigi Albinelli, 7, 41121 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-mappamondo-modena
- **sito:** https://www.hotelsandiamo.com/casa-mappamondo/
- **Google Maps:** https://maps.google.com/?cid=13419418898076651349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-mappamondo-modena.it.html

### 19. Country Resort Modena
- **id:** `629b81e4-6372-460c-b9bc-c0c60dbebe21`
- **source:** onboarding
- **slug:** `country-resort-modena-modena`
- **città:** Modena
- **indirizzo:** Str. Fossa Monda Nord, 163, 41122 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-resort-modena-modena
- **sito:** http://www.countryroomsmodena.com/
- **Google Maps:** https://maps.google.com/?cid=7826926134872635358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-resort-modena-modena.it.html

### 20. EMILIA SUITE PALACE
- **id:** `211badc7-7eee-4c0a-986a-b59dac867887`
- **source:** onboarding
- **slug:** `emilia-suite-palace-modena`
- **città:** Modena
- **indirizzo:** Via Sant'Eufemia, 66, 41121 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/emilia-suite-palace-modena
- **sito:** https://www.emiliasuite.it/appartamento/emilia-suite-palace/
- **Google Maps:** https://maps.google.com/?cid=13684397766068006661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/emilia-suite-palace-modena.it.html

### 21. Hotel Europa
- **id:** `b6b08dbf-70f5-4e34-90d5-736694e1a197`
- **source:** onboarding
- **slug:** `hotel-europa-modena`
- **città:** Modena
- **indirizzo:** Corso Vittorio Emanuele II, 52, 41121 Modena MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-modena
- **sito:** http://www.hoteleuropa.it
- **Google Maps:** https://maps.google.com/?cid=16262453380778332732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-modena.it.html

### 22. Hotel Tiby
- **id:** `400eb51b-9bc8-4241-af47-f9281c8bae7b`
- **source:** onboarding
- **slug:** `hotel-tiby-modena`
- **città:** Modena
- **indirizzo:** Via E. Rainusso, 108, 41124 Modena MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tiby-modena
- **sito:** https://www.hoteltibymodena.it/
- **Google Maps:** https://maps.google.com/?cid=15369031715289759436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tiby-modena.it.html

### 23. Hotel Villino della Flanella
- **id:** `d2a95091-eea9-4529-a89d-af3c1712e841`
- **source:** onboarding
- **slug:** `hotel-villino-della-flanella-modena`
- **città:** Modena
- **indirizzo:** Via Viazza di Ramo, 248, 41123 Modena MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villino-della-flanella-modena
- **sito:** http://www.hotelvillinodellaflanella.it/
- **Google Maps:** https://maps.google.com/?cid=9105197093371548500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villino-della-flanella-modena.it.html

### 24. IL Borgo CAMERE
- **id:** `2eeae19a-b9a4-4155-bd03-84214acee680`
- **source:** onboarding
- **slug:** `il-borgo-camere-modena`
- **città:** Modena
- **indirizzo:** Str. Cave di Ramo, 170, 41123 Modena MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-camere-modena
- **sito:** http://www.bnbdelborgo.it/
- **Google Maps:** https://maps.google.com/?cid=13609001531513454877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-camere-modena.it.html

### 25. La Casa del Viandante
- **id:** `b2378ea9-047e-49fe-8f5c-16b3bb08a71c`
- **source:** onboarding
- **slug:** `la-casa-del-viandante-modena`
- **città:** Modena
- **indirizzo:** Via Emilia Ovest, 500, 41123 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-viandante-modena
- **sito:** http://www.lacasadelviandante.it/
- **Google Maps:** https://maps.google.com/?cid=1486568736250652198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-viandante-modena.it.html

### 26. La Corte Dei Sogni
- **id:** `4d8beb67-b49d-4154-bebd-8e9c952c4af3`
- **source:** onboarding
- **slug:** `la-corte-dei-sogni-modena`
- **città:** Modena
- **indirizzo:** Stradello Romano, 8, 41122 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-dei-sogni-modena
- **sito:** http://www.lacortedeisogni.it/
- **Google Maps:** https://maps.google.com/?cid=3386162993822329467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-dei-sogni-modena.it.html

### 27. Le Cardinal
- **id:** `d350a82f-927a-487b-b7e0-e3b1288be6f0`
- **source:** onboarding
- **slug:** `le-cardinal-modena`
- **città:** Modena
- **indirizzo:** Via Canaletto, 23, 41030 Modena MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-cardinal-modena
- **sito:** http://www.lecardinal.it/
- **Google Maps:** https://maps.google.com/?cid=6251025332435902954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-cardinal-modena.it.html

### 28. Loft Albinelli
- **id:** `33c071c8-0f08-476f-a3e1-261cfca1b837`
- **source:** onboarding
- **slug:** `loft-albinelli-modena`
- **città:** Modena
- **indirizzo:** Via Luigi Albinelli, 40, 41121 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/loft-albinelli-modena
- **sito:** https://protexstay.eu/loft-albinelli-modena
- **Google Maps:** https://maps.google.com/?cid=4915927726025742939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/loft-albinelli-modena.it.html

### 29. LVG Hotel Collection - Principe
- **id:** `69285a3d-d4e0-4332-82f1-bf0091a2536e`
- **source:** onboarding
- **slug:** `lvg-hotel-collection-principe-modena`
- **città:** Modena
- **indirizzo:** Corso Vittorio Emanuele II, 94, 41121 Modena MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lvg-hotel-collection-principe-modena
- **sito:** https://www.lvghotelcollection.com/portfolio/hotel-principe-modena/
- **Google Maps:** https://maps.google.com/?cid=14824343278554839856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lvg-hotel-collection-principe-modena.it.html

### 30. Pisacane61
- **id:** `34a726a0-44a2-4733-9944-2794063640de`
- **source:** onboarding
- **slug:** `pisacane61-modena`
- **città:** Modena
- **indirizzo:** Via Carlo Pisacane, 61, 41122 Modena MO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pisacane61-modena
- **sito:** http://www.pisacane61.it/
- **Google Maps:** https://maps.google.com/?cid=13595091198029159974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pisacane61-modena.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

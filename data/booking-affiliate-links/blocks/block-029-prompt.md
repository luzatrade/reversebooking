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

## Batch 029 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Alba Village Hotel
- **id:** `85a745b2-90cc-4833-8ad0-b20b8c04de10`
- **source:** onboarding
- **slug:** `alba-village-hotel-alba`
- **città:** Alba
- **indirizzo:** Corso Piave, 219, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alba-village-hotel-alba
- **sito:** http://www.albavillagehotel.it/
- **Google Maps:** https://maps.google.com/?cid=12691569614602596886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alba-village-hotel-alba.it.html

### 2. Albergo Majorka
- **id:** `1c3d71a6-914f-4c08-8272-33d2fed185a1`
- **source:** onboarding
- **slug:** `albergo-majorka-canazei`
- **città:** Alba
- **indirizzo:** Via di Soraperra, 67, 38032 Alba TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-majorka-canazei
- **sito:** http://www.albergomajorka.com/
- **Google Maps:** https://maps.google.com/?cid=9405814399123334321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-majorka-canazei.it.html

### 3. Albergo San Lorenzo
- **id:** `23c73ccf-f544-45a5-aeca-f1f59f78bd6b`
- **source:** onboarding
- **slug:** `albergo-san-lorenzo-alba`
- **città:** Alba
- **indirizzo:** P.za Carlo e Franco Miroglio, 6, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-san-lorenzo-alba
- **sito:** http://www.albergo-sanlorenzo.it/
- **Google Maps:** https://maps.google.com/?cid=12424192339783989792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-san-lorenzo-alba.it.html

### 4. ALMA
- **id:** `6ac5efe8-6d49-477b-aa07-23ee2a8032dd`
- **source:** onboarding
- **slug:** `alma-alba`
- **città:** Alba
- **indirizzo:** Via Pietrino Belli, 1, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alma-alba
- **sito:** https://almahospitality.it/
- **Google Maps:** https://maps.google.com/?cid=7199607156917253767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alma-alba.it.html

### 5. Angolo divino CIN IT004003B48USM2QYF
- **id:** `b9731a00-9c2a-47ad-8507-dbe58ed02cca`
- **source:** onboarding
- **slug:** `angolo-divino-cin-it004003b48usm2qyf-alba`
- **città:** Alba
- **indirizzo:** Via ferdinando Bosio, 4, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/angolo-divino-cin-it004003b48usm2qyf-alba
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17444142640950457315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/angolo-divino-cin-it004003b48usm2qyf-alba.it.html

### 6. B&B Alba Centro
- **id:** `7cadfeb3-20d0-46a1-9bfd-1e7f4f5b5495`
- **source:** onboarding
- **slug:** `b-b-alba-centro-alba`
- **città:** Alba
- **indirizzo:** Piazza Garibaldi, 4, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alba-centro-alba
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=969748702631352677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alba-centro-alba.it.html

### 7. B&B HOTEL Alba
- **id:** `8f12e6eb-3895-4dc0-b978-1227f769a145`
- **source:** onboarding
- **slug:** `b-b-hotel-alba-alba`
- **città:** Alba
- **indirizzo:** C.so Asti, 5, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-alba-alba
- **sito:** https://www.hotel-bb.com/it/hotel/alba?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=1473912985940962448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-alba-alba.it.html

### 8. B&B Il nido di Anna Alba CN ITALY
- **id:** `e7948855-19ca-47ec-9e9e-444cf174532c`
- **source:** onboarding
- **slug:** `b-b-il-nido-di-anna-alba-cn-italy-alba`
- **città:** Alba
- **indirizzo:** Piazza Garibaldi, 4, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-nido-di-anna-alba-cn-italy-alba
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9317359274076101889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-nido-di-anna-alba-cn-italy-alba.it.html

### 9. B&B Marzia
- **id:** `591c5175-31d1-40f1-88a5-f9a38a473ad6`
- **source:** onboarding
- **slug:** `b-b-marzia-alba`
- **città:** Alba
- **indirizzo:** Str. Osteria, 9, 12051 Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-marzia-alba
- **sito:** https://bbmarzia.it/
- **Google Maps:** https://maps.google.com/?cid=9295291357945318371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-marzia-alba.it.html

### 10. Casa di Ospitalità Religiosa Seminario Vescovile di Alba
- **id:** `2909078b-7329-4776-9995-fe8dbdf97121`
- **source:** onboarding
- **slug:** `casa-di-ospitalita-religiosa-seminario-vescovile-alba`
- **città:** Alba
- **indirizzo:** Piazza Vittorio Veneto, 1, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-ospitalita-religiosa-seminario-vescovile-alba
- **sito:** http://seminarioalba.it/
- **Google Maps:** https://maps.google.com/?cid=13235023413978367590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-ospitalita-religiosa-seminario-vescovile-alba.it.html

### 11. Casa Soave B&B
- **id:** `1bb0ab40-ce8e-4c53-a0ab-84a4b902f889`
- **source:** onboarding
- **slug:** `casa-soave-b-b-alba`
- **città:** Alba
- **indirizzo:** Via della Liberazione, 19, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-soave-b-b-alba
- **sito:** http://www.casasoave.it/
- **Google Maps:** https://maps.google.com/?cid=10976950223666444781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-soave-b-b-alba.it.html

### 12. Cascina Baresane Da Amabile
- **id:** `67554be3-7352-48a2-9a5c-eac601541791`
- **source:** onboarding
- **slug:** `cascina-baresane-da-amabile-alba`
- **città:** Alba
- **indirizzo:** Str. Baresane, 32, 12051 Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-baresane-da-amabile-alba
- **sito:** http://www.cascinabaresane.it/
- **Google Maps:** https://maps.google.com/?cid=214354156179862447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-baresane-da-amabile-alba.it.html

### 13. Corte Bellora Residence
- **id:** `d839c94f-161b-44a0-acc9-9dda88ed0d22`
- **source:** onboarding
- **slug:** `corte-bellora-residence-alba`
- **città:** Alba
- **indirizzo:** Via San Sudario, 17 12050, 12050 Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-bellora-residence-alba
- **sito:** http://www.cortebellora.it/
- **Google Maps:** https://maps.google.com/?cid=13472774011769785678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-bellora-residence-alba.it.html

### 14. Hotel Calissano
- **id:** `f13bf15e-9812-42ea-bdf7-b9ec1721d801`
- **source:** onboarding
- **slug:** `hotel-calissano-alba`
- **città:** Alba
- **indirizzo:** Via Pola, 8, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-calissano-alba
- **sito:** http://www.hotelcalissano.com/
- **Google Maps:** https://maps.google.com/?cid=902005650672839649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-calissano-alba.it.html

### 15. Hotel Giacomo Morra Alba - Handwritten Collection
- **id:** `0d0e21a3-904b-4df1-a4b8-be5409245c32`
- **source:** onboarding
- **slug:** `hotel-giacomo-morra-alba-handwritten-collection-alba`
- **città:** Alba
- **indirizzo:** Limited Traffic Zone, Via Roma, 1, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giacomo-morra-alba-handwritten-collection-alba
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=C1F5&merchantid=seo-maps-Italy-C1F5&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=14805163387841237829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giacomo-morra-alba-handwritten-collection-alba.it.html

### 16. Hotel Langhe
- **id:** `571c59c4-bff4-4bd1-acec-0025e04ce55e`
- **source:** onboarding
- **slug:** `hotel-langhe-alba`
- **città:** Alba
- **indirizzo:** Str. Profonda, 21, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-langhe-alba
- **sito:** http://www.hotellanghe.it/
- **Google Maps:** https://maps.google.com/?cid=6834778219667617925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-langhe-alba.it.html

### 17. Hotel Medea
- **id:** `9fa1f347-8ef1-4cc1-a8a0-528eb72485b9`
- **source:** onboarding
- **slug:** `hotel-medea-alba`
- **città:** Alba
- **indirizzo:** Corso Unità d'Italia, 64d, 12051 Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-medea-alba
- **sito:** http://www.hotelmedea.com/
- **Google Maps:** https://maps.google.com/?cid=5456039251208686685&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-medea-alba.it.html

### 18. Hotel Ristorante I Castelli
- **id:** `6dceee61-53d4-4c5e-b790-bbe2986aa321`
- **source:** onboarding
- **slug:** `hotel-ristorante-i-castelli-alba`
- **città:** Alba
- **indirizzo:** Viale Torino, 14, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-i-castelli-alba
- **sito:** https://hotel-icastelli.com/
- **Google Maps:** https://maps.google.com/?cid=126277787894387002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-i-castelli-alba.it.html

### 19. Palazzo Finati
- **id:** `46936199-4179-4277-a6f9-d864456eccb2`
- **source:** onboarding
- **slug:** `palazzo-finati-alba`
- **città:** Alba
- **indirizzo:** V. Vernazza, 8, 12051 Alba CN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-finati-alba
- **sito:** https://palazzofinati.it/
- **Google Maps:** https://maps.google.com/?cid=12646591013395813153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-finati-alba.it.html

### 20. Ristorante Con Camere Cortiletto D'Alba
- **id:** `eca4a32f-78b4-4012-bcd8-f9ce35d5a564`
- **source:** onboarding
- **slug:** `ristorante-con-camere-cortiletto-d-alba-alba`
- **città:** Alba
- **indirizzo:** Corso Michele Coppino, 27, 12051 Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-con-camere-cortiletto-d-alba-alba
- **sito:** http://www.cortilettodalba.com/
- **Google Maps:** https://maps.google.com/?cid=14378619187200423564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-con-camere-cortiletto-d-alba-alba.it.html

### 21. Albergo La Pergola
- **id:** `20e129f8-cc79-4934-9f22-523924c2f5fb`
- **source:** onboarding
- **slug:** `albergo-la-pergola-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Via Emilia, 9, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-pergola-alba-adriatica
- **sito:** http://www.hotelpergola.it/
- **Google Maps:** https://maps.google.com/?cid=15195352105406226568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-pergola-alba-adriatica.it.html

### 22. B&B La Vela
- **id:** `12e83c48-36a6-40b1-a19d-3420ea75b159`
- **source:** onboarding
- **slug:** `b-b-la-vela-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Via Risorgimento, 29, 64014 Villa Rosa TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-vela-alba-adriatica
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14516421246318757961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-vela-alba-adriatica.it.html

### 23. B&B Linae
- **id:** `6c7ef9f8-46ca-4d48-aa66-842ba42f5bdf`
- **source:** onboarding
- **slug:** `b-b-linae-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Via Puglie, 12, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-linae-alba-adriatica
- **sito:** https://www.bblinae.com/?utm_source=organic&utm_medium=google%20my%20business&utm_campaign=local
- **Google Maps:** https://maps.google.com/?cid=8027310069445399143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-linae-alba-adriatica.it.html

### 24. Hotel B&B Fattoria Mare
- **id:** `8117f8d7-aee2-4852-bfbd-b9f1d42645e3`
- **source:** onboarding
- **slug:** `hotel-b-b-fattoria-mare-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Via Malta, 5, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-b-b-fattoria-mare-alba-adriatica
- **sito:** http://www.fattoriamare.com/
- **Google Maps:** https://maps.google.com/?cid=1291914191412676745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-b-b-fattoria-mare-alba-adriatica.it.html

### 25. Hotel B&B Villa Cesare
- **id:** `a3e1ce36-ac25-4598-8484-22d1f70f718b`
- **source:** onboarding
- **slug:** `hotel-b-b-villa-cesare-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Via Giulio Cesare, 5, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-b-b-villa-cesare-alba-adriatica
- **sito:** http://www.villacesare.it/
- **Google Maps:** https://maps.google.com/?cid=9785640939465559370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-b-b-villa-cesare-alba-adriatica.it.html

### 26. Hotel Beach
- **id:** `e8d42114-e06c-4214-badf-0cd4e0a11b31`
- **source:** onboarding
- **slug:** `hotel-beach-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Via Dante Alighieri, 6, 64018 Tortoreto Lido TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-beach-alba-adriatica
- **sito:** http://www.hotelbeachtortoreto.com/
- **Google Maps:** https://maps.google.com/?cid=9969442587682476105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-beach-alba-adriatica.it.html

### 27. Hotel Boston
- **id:** `0ee432cf-6b15-4e7f-a6d0-191b1be8f190`
- **source:** onboarding
- **slug:** `hotel-boston-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Lungomare Guglielmo Marconi, 102, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-boston-alba-adriatica
- **sito:** http://www.bostonalba.it/
- **Google Maps:** https://maps.google.com/?cid=8951107628017396221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-boston-alba-adriatica.it.html

### 28. Hotel Doge
- **id:** `ad8da7d4-25de-443d-b95e-7400a8a54b35`
- **source:** onboarding
- **slug:** `hotel-doge-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Via Guglielmo Marconi 292, Via Toscana, 1, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-doge-alba-adriatica
- **sito:** http://www.hoteldoge.it/
- **Google Maps:** https://maps.google.com/?cid=11485062684416542931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-doge-alba-adriatica.it.html

### 29. Hotel Esperia
- **id:** `e0b6366e-f7c0-48e8-875b-51ebbf2f9198`
- **source:** onboarding
- **slug:** `hotel-esperia-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Viale Guglielmo Marconi, 120, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-esperia-alba-adriatica
- **sito:** http://www.hotelesperia.net/
- **Google Maps:** https://maps.google.com/?cid=2152647862857155685&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-esperia-alba-adriatica.it.html

### 30. Hotel Excelsior Alba Adriatica
- **id:** `1ed573f9-99e6-4b67-ac11-e3e345aea1ca`
- **source:** onboarding
- **slug:** `hotel-excelsior-alba-adriatica-alba-adriatica`
- **città:** Alba Adriatica
- **indirizzo:** Viale Guglielmo Marconi, 164, 64011 Alba Adriatica TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-excelsior-alba-adriatica-alba-adriatica
- **sito:** http://www.excelsioralba.com/
- **Google Maps:** https://maps.google.com/?cid=18295025460403999254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-excelsior-alba-adriatica-alba-adriatica.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

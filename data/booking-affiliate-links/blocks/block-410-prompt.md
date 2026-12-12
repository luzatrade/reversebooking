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

## Batch 410 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. St. Martin House
- **id:** `63b2cabc-55e7-40b2-a317-ab454c9fee31`
- **source:** onboarding
- **slug:** `st-martin-house-genova`
- **città:** Genova
- **indirizzo:** C.so Europa, 44/int 1, 16132 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/st-martin-house-genova
- **sito:** https://stmartinhouse.it/
- **Google Maps:** https://maps.google.com/?cid=6062025688213545183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/st-martin-house-genova.it.html

### 2. Albergo Palazzo Sant'Anna
- **id:** `79430d81-a609-46c6-bfaa-8ce7bc39fe78`
- **source:** onboarding
- **slug:** `albergo-palazzo-sant-anna-gerace`
- **città:** Gerace
- **indirizzo:** Via S. Anna, 1, 89040 Gerace RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-palazzo-sant-anna-gerace
- **sito:** https://discovergerace.it/albergo-sant-anna/
- **Google Maps:** https://maps.google.com/?cid=14313812261432308905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-palazzo-sant-anna-gerace.it.html

### 3. B&B Camumidha
- **id:** `d821f0f2-00a5-4afb-9313-b54fe54f6144`
- **source:** onboarding
- **slug:** `b-b-camumidha-gerace`
- **città:** Gerace
- **indirizzo:** Via Fabio Filzi, 12, 89040 Gerace RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-camumidha-gerace
- **sito:** http://camumidha.it/
- **Google Maps:** https://maps.google.com/?cid=8787798245473832753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-camumidha-gerace.it.html

### 4. Barone G. R. Macrì
- **id:** `c99b864b-780b-4db7-b2e0-a940dec4ecde`
- **source:** onboarding
- **slug:** `barone-g-r-macri-gerace`
- **città:** Gerace
- **indirizzo:** Contrada Modi, 89040 Gerace RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/barone-g-r-macri-gerace
- **sito:** http://www.baronemacri.it/
- **Google Maps:** https://maps.google.com/?cid=13823251916007564857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/barone-g-r-macri-gerace.it.html

### 5. Bed And Breakfast Bellavista
- **id:** `5981d239-4b6d-46a4-82a1-2f915d4e0ec2`
- **source:** onboarding
- **slug:** `bed-and-breakfast-bellavista-gerace`
- **città:** Gerace
- **indirizzo:** Contrada Rocca, 6, 89040 Gerace RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-bellavista-gerace
- **sito:** https://www.bellavistagerace.it/
- **Google Maps:** https://maps.google.com/?cid=6576299899642624700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-bellavista-gerace.it.html

### 6. Il Borghetto
- **id:** `2bf2a647-2430-482f-9f42-3534bfc5788b`
- **source:** onboarding
- **slug:** `il-borghetto-gerace`
- **città:** Gerace
- **indirizzo:** Via Roma, 47, 89040 Gerace RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borghetto-gerace
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=663721081909451919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borghetto-gerace.it.html

### 7. La Casetta
- **id:** `bb9a90b6-04ac-43c5-a2f9-4a304a0dba08`
- **source:** onboarding
- **slug:** `la-casetta-gerace`
- **città:** Gerace
- **indirizzo:** Largo Giovanni Battista Chiappe, 89040 Gerace RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-gerace
- **sito:** https://mystayexperience.eu/la-casetta-gerace-italy
- **Google Maps:** https://maps.google.com/?cid=14586400671296208603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-gerace.it.html

### 8. La Rosa Blu Bed & Breakfast
- **id:** `bbbcf260-2c68-4c35-a309-25c7af61e429`
- **source:** onboarding
- **slug:** `la-rosa-blu-bed-breakfast-gerace`
- **città:** Gerace
- **indirizzo:** Via Nazario Sauro, 23, 89040 Gerace RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-blu-bed-breakfast-gerace
- **sito:** https://www.larosablugerace.com/
- **Google Maps:** https://maps.google.com/?cid=15920886063038323496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-blu-bed-breakfast-gerace.it.html

### 9. Lo Sparviero
- **id:** `2784e57b-1f08-4128-9bb8-5603e7b3ccfe`
- **source:** onboarding
- **slug:** `lo-sparviero-gerace`
- **città:** Gerace
- **indirizzo:** Via Nazionale, 15, 89040 Gerace RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-sparviero-gerace
- **sito:** https://recommendedbyali.eu/lo-sparviero-italy
- **Google Maps:** https://maps.google.com/?cid=13271731273467651525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-sparviero-gerace.it.html

### 10. Palazzo Candida B&B
- **id:** `394f1418-7437-42c9-8ef9-3873e27ac2b0`
- **source:** onboarding
- **slug:** `palazzo-candida-b-b-gerace`
- **città:** Gerace
- **indirizzo:** Via Candida, 7, 89040 Gerace RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-candida-b-b-gerace
- **sito:** https://www.palazzocandida.it/
- **Google Maps:** https://maps.google.com/?cid=5715158304019468683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-candida-b-b-gerace.it.html

### 11. Donna Vì Hotel
- **id:** `a1875bd8-478a-4e5f-9c9e-6d0b90e4cb1f`
- **source:** onboarding
- **slug:** `donna-vi-hotel-geraci-siculo`
- **città:** Geraci Siculo
- **indirizzo:** Via della Libertà, 11, 90054 Geraci Siculo PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donna-vi-hotel-geraci-siculo
- **sito:** http://www.donnavi.it/
- **Google Maps:** https://maps.google.com/?cid=3903768881701840618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donna-vi-hotel-geraci-siculo.it.html

### 12. B&B Margherita
- **id:** `07505b7f-89fa-4bfa-9898-69918a301fcc`
- **source:** onboarding
- **slug:** `b-b-margherita-gerano`
- **città:** Gerano
- **indirizzo:** Via Folcara, 16/interno 4, 00025 Gerano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-margherita-gerano
- **sito:** https://www.bedandbreakfastmargherita.com/
- **Google Maps:** https://maps.google.com/?cid=1479273529372893887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-margherita-gerano.it.html

### 13. Is Perdas Agriturismo, Rural Retreat & Spa
- **id:** `5ab4d3b1-e510-436a-816f-14268ff2699b`
- **source:** onboarding
- **slug:** `is-perdas-agriturismo-rural-retreat-spa-gergei`
- **città:** Gergei
- **indirizzo:** Località Motti, 09055 Gergei CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/is-perdas-agriturismo-rural-retreat-spa-gergei
- **sito:** https://www.isperdas.it/
- **Google Maps:** https://maps.google.com/?cid=13542365086193576132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/is-perdas-agriturismo-rural-retreat-spa-gergei.it.html

### 14. Albergo delle Valli
- **id:** `3e337e37-a5e0-45dd-b4e6-105fd1e1b728`
- **source:** onboarding
- **slug:** `albergo-delle-valli-germagnano`
- **città:** Germagnano
- **indirizzo:** Via C. Miglietti, 67, 10070 Germagnano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-delle-valli-germagnano
- **sito:** http://www.hoteldellevalli.it/
- **Google Maps:** https://maps.google.com/?cid=17238020379861633854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-delle-valli-germagnano.it.html

### 15. Ostello di Germagno
- **id:** `39b0fd27-b4ab-4096-be9b-ecb32e579bdd`
- **source:** onboarding
- **slug:** `ostello-di-germagno-germagno`
- **città:** Germagno
- **indirizzo:** Via Piero Sindico, 5, 28887 Germagno VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-di-germagno-germagno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4605830764417585832&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-di-germagno-germagno.it.html

### 16. Agriturismo Pirara
- **id:** `ac162a54-1313-4746-8a9d-02b14c0e97ee`
- **source:** onboarding
- **slug:** `agriturismo-pirara-gerocarne`
- **città:** Gerocarne
- **indirizzo:** Contrada Pirara, 16, 89831 Gerocarne VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pirara-gerocarne
- **sito:** http://www.agriturismopirara.com/
- **Google Maps:** https://maps.google.com/?cid=4745938464999802874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pirara-gerocarne.it.html

### 17. Antica Trattoria Pizzo Tre Signori
- **id:** `2e7efe61-f85c-4d51-b2c3-89b65b9a80c4`
- **source:** onboarding
- **slug:** `antica-trattoria-pizzo-tre-signori-gerola-alta`
- **città:** Gerola Alta
- **indirizzo:** Piazza Pizzo Tre Signori, 2, 23010 Gerola Alta SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-trattoria-pizzo-tre-signori-gerola-alta
- **sito:** http://www.albergopizzotresignori.com/
- **Google Maps:** https://maps.google.com/?cid=2536724050429624174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-trattoria-pizzo-tre-signori-gerola-alta.it.html

### 18. Locanda
- **id:** `39f1f580-129e-47d6-b5e0-5439f9a4e3ca`
- **source:** onboarding
- **slug:** `locanda-arzago-d-adda`
- **città:** Gessate
- **indirizzo:** Via Bergamo, 12, 20060 Gessate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-arzago-d-adda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17183049896739850069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-arzago-d-adda.it.html

### 19. “IL CUCCO” casa vacanza
- **id:** `82fd5da5-aa26-4fc7-aa26-44736eac84dc`
- **source:** onboarding
- **slug:** `il-cucco-casa-vacanza-gessopalena`
- **città:** Gessopalena
- **indirizzo:** Contrada Valloni, 35, 66010 Gessopalena CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cucco-casa-vacanza-gessopalena
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3756384522840612287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cucco-casa-vacanza-gessopalena.it.html

### 20. Agriturismo Torre Gialluise
- **id:** `af38ff27-8172-4cdb-a105-339f55e0ebe8`
- **source:** onboarding
- **slug:** `agriturismo-torre-gialluise-gesualdo`
- **città:** Gesualdo
- **indirizzo:** Via Cupa del Paradiso, SS428, 83040 Gesualdo AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-torre-gialluise-gesualdo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8350048270053143367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-torre-gialluise-gesualdo.it.html

### 21. Il Rifugio del Principe
- **id:** `761c765e-e1a5-49e0-b54d-b24df9e2a09e`
- **source:** onboarding
- **slug:** `il-rifugio-del-principe-gesualdo`
- **città:** Gesualdo
- **indirizzo:** SP36, 83040 Gesualdo AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-rifugio-del-principe-gesualdo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15527891121070324296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-rifugio-del-principe-gesualdo.it.html

### 22. Albergo La Piana
- **id:** `a4f3fe3a-a076-49fa-91ff-ef0a4aa28c79`
- **source:** onboarding
- **slug:** `albergo-la-piana-ghedi`
- **città:** Ghedi
- **indirizzo:** Str. Montichiari, 67, 25016 Ghedi BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-piana-ghedi
- **sito:** http://www.albergolapiana.com/
- **Google Maps:** https://maps.google.com/?cid=6743203371160951302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-piana-ghedi.it.html

### 23. Albergo Odeon
- **id:** `af03ba6d-4990-4ba0-93ab-3dd7dbc08099`
- **source:** onboarding
- **slug:** `albergo-odeon-ghedi`
- **città:** Ghedi
- **indirizzo:** Via G. Matteotti, 6, 25016 Ghedi BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-odeon-ghedi
- **sito:** http://odeonhotelbrena.it/
- **Google Maps:** https://maps.google.com/?cid=10138222336565736343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-odeon-ghedi.it.html

### 24. Casa Antonelli
- **id:** `b7d29740-e045-4998-8adb-327099de8e08`
- **source:** onboarding
- **slug:** `casa-antonelli-ghemme`
- **città:** Ghemme
- **indirizzo:** Via Novara, 45, 28074 Ghemme NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-antonelli-ghemme
- **sito:** https://www.booking.com/Share-ymoUUI
- **Google Maps:** https://maps.google.com/?cid=7958708619365218804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-antonelli-ghemme.it.html

### 25. B&B Villa Arancio
- **id:** `53f14702-cb84-4c51-8b54-0ccb3ae8c9ce`
- **source:** onboarding
- **slug:** `b-b-villa-arancio-ghiffa`
- **città:** Ghiffa
- **indirizzo:** Via Santa Croce, 7, 28823 Ghiffa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-arancio-ghiffa
- **sito:** http://www.villaarancio.com/
- **Google Maps:** https://maps.google.com/?cid=10563458739320668581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-arancio-ghiffa.it.html

### 26. Frankie’s House
- **id:** `eae653fc-8579-4fd2-82b6-e26c3f62b090`
- **source:** onboarding
- **slug:** `frankie-s-house-ghiffa`
- **città:** Ghiffa
- **indirizzo:** Corso Risorgimento, 247, 28823 Ghiffa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/frankie-s-house-ghiffa
- **sito:** https://frankies-house.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=5228278436118061489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/frankie-s-house-ghiffa.it.html

### 27. Holy Lake
- **id:** `bbce709b-f6dc-457e-9160-7e185a5b3406`
- **source:** onboarding
- **slug:** `holy-lake-ghiffa`
- **città:** Ghiffa
- **indirizzo:** Via De Amicis, 4, 28823 Ghiffa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holy-lake-ghiffa
- **sito:** https://francescorecommends.eu/holy-lake-italy
- **Google Maps:** https://maps.google.com/?cid=3702207532836425330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holy-lake-ghiffa.it.html

### 28. Hotel Ghiffa
- **id:** `8e049900-2140-4ac6-a0c1-875147369ca8`
- **source:** onboarding
- **slug:** `hotel-ghiffa-ghiffa`
- **città:** Ghiffa
- **indirizzo:** Corso Belvedere, 88, 28823 Ghiffa VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ghiffa-ghiffa
- **sito:** http://www.hotelghiffa.com/
- **Google Maps:** https://maps.google.com/?cid=8135670751850469882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ghiffa-ghiffa.it.html

### 29. .
- **id:** `521de042-0574-485c-8dcb-8a39c946d2bc`
- **source:** onboarding
- **slug:** `struttura-ghilarza`
- **città:** Ghilarza
- **indirizzo:** Via Monsignor B. Zucca, 27, 09074 Ghilarza OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/struttura-ghilarza
- **sito:** http://www.sarughenoa.jimdo.com/
- **Google Maps:** https://maps.google.com/?cid=9260553893720041026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/struttura-ghilarza.it.html

### 30. B&B Bitulera
- **id:** `e4467b65-6635-4341-b270-bccee95c6710`
- **source:** onboarding
- **slug:** `b-b-bitulera-ghilarza`
- **città:** Ghilarza
- **indirizzo:** Via Valle D'Aosta, 9, 09074 Ghilarza OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bitulera-ghilarza
- **sito:** https://www.bitulera.it/
- **Google Maps:** https://maps.google.com/?cid=10409417620077574489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bitulera-ghilarza.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

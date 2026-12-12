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

## Batch 244 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Antico Borgo Country Hotel
- **id:** `fbd992e2-2d1b-48ff-9562-755bd11da9b3`
- **source:** onboarding
- **slug:** `antico-borgo-country-hotel-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Traversa I Calatabiano Pasteria, 8, 95011 Calatabiano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-borgo-country-hotel-calatabiano
- **sito:** http://www.borgoetneo.com/
- **Google Maps:** https://maps.google.com/?cid=9214351023908949364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-borgo-country-hotel-calatabiano.it.html

### 2. Arcobaleno dell'Etna
- **id:** `5f4e235f-df9b-40bd-8008-77517df181be`
- **source:** onboarding
- **slug:** `arcobaleno-dell-etna-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Contrada, Via S. Giorgio, 95011 Calatabiano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arcobaleno-dell-etna-calatabiano
- **sito:** http://www.arcobalenodelletna.com/
- **Google Maps:** https://maps.google.com/?cid=13622855026579450876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arcobaleno-dell-etna-calatabiano.it.html

### 3. Assinos Palace Hotel
- **id:** `ceae02a8-8964-4378-a567-05802f814009`
- **source:** onboarding
- **slug:** `assinos-palace-hotel-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Via Consolare Valeria, 33, 98035 Giardini Naxos ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/assinos-palace-hotel-calatabiano
- **sito:** http://www.assinospalacehotel.com/
- **Google Maps:** https://maps.google.com/?cid=12988373506028343573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/assinos-palace-hotel-calatabiano.it.html

### 4. B&B Domus Candida
- **id:** `de4fe269-4059-412a-a9a4-38b93ff444cc`
- **source:** onboarding
- **slug:** `b-b-domus-candida-calatabiano`
- **città:** Calatabiano
- **indirizzo:** V. Umberto I, 122, 95011 Calatabiano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-candida-calatabiano
- **sito:** http://www.domuscandida.com/
- **Google Maps:** https://maps.google.com/?cid=10081040869076982123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-candida-calatabiano.it.html

### 5. B&B I Colori Del Sole
- **id:** `43d0c941-6ae8-42f2-a599-75fba590c2a2`
- **source:** onboarding
- **slug:** `b-b-i-colori-del-sole-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Via Giuseppe La Farina, 15, 95013 Fiumefreddo Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-colori-del-sole-calatabiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16181125516253984364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-colori-del-sole-calatabiano.it.html

### 6. B&B Il Siriaco
- **id:** `4d9c8e96-652c-45db-ac2b-ed7582d0d1b0`
- **source:** onboarding
- **slug:** `b-b-il-siriaco-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Via Crujllas, 95011 Calatabiano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-siriaco-calatabiano
- **sito:** http://il-siriaco.com.es/
- **Google Maps:** https://maps.google.com/?cid=17317443877613552785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-siriaco-calatabiano.it.html

### 7. BellaLimone
- **id:** `f681f336-bf40-4538-a70f-2e65b8c176a9`
- **source:** onboarding
- **slug:** `bellalimone-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Strada pegno quaderaro 26, 95011 Calatabiano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellalimone-calatabiano
- **sito:** http://bellalimone.com.es/
- **Google Maps:** https://maps.google.com/?cid=9670436969685669458&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellalimone-calatabiano.it.html

### 8. Castello San Marco charming resort & spa
- **id:** `93eae202-b80b-41a8-9729-61d972cd595d`
- **source:** onboarding
- **slug:** `castello-san-marco-charming-resort-spa-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Via S. Marco, 40, 95011 Calatabiano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-san-marco-charming-resort-spa-calatabiano
- **sito:** http://www.castellosanmarco.it/
- **Google Maps:** https://maps.google.com/?cid=9341289587880637419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-san-marco-charming-resort-spa-calatabiano.it.html

### 9. I TRE CUORI
- **id:** `22fd10f0-d497-404b-a7ce-aa94ee218cab`
- **source:** onboarding
- **slug:** `i-tre-cuori-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Contrada Feo Coniglio, 98039 Trappitello ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-tre-cuori-calatabiano
- **sito:** http://www.itrecuori.netsons.org/
- **Google Maps:** https://maps.google.com/?cid=2474382386052533192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-tre-cuori-calatabiano.it.html

### 10. Il Maniero
- **id:** `11ee79e2-102d-4e10-b57b-8d26b3f3cdee`
- **source:** onboarding
- **slug:** `il-maniero-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Piazza di Gesù e Maria, 2, 95011 Calatabiano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-maniero-calatabiano
- **sito:** http://ilmaniero.com.es/
- **Google Maps:** https://maps.google.com/?cid=15120604815673483910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-maniero-calatabiano.it.html

### 11. La Terra Dei Sogni Country Hotel
- **id:** `e350caf1-74ff-4a8b-a7e3-9b8f0d75e68f`
- **source:** onboarding
- **slug:** `la-terra-dei-sogni-country-hotel-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Via Catania Messina, 14, 95013 Fiumefreddo di Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terra-dei-sogni-country-hotel-calatabiano
- **sito:** https://www.laterradeisogni.com/
- **Google Maps:** https://maps.google.com/?cid=7675174746003114151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terra-dei-sogni-country-hotel-calatabiano.it.html

### 12. Marty Luxury B&B
- **id:** `e7611bcd-b92a-4539-b0ef-3c12509cc233`
- **source:** onboarding
- **slug:** `marty-luxury-b-b-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Via Caduti di Nassiria, 23, 95011 Calatabiano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marty-luxury-b-b-calatabiano
- **sito:** http://www.martyluxurybb.com/
- **Google Maps:** https://maps.google.com/?cid=10095760509243628603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marty-luxury-b-b-calatabiano.it.html

### 13. Minissale Farmhouse
- **id:** `77b263eb-f739-4c4d-8123-acd4f56bc69e`
- **source:** onboarding
- **slug:** `minissale-farmhouse-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Strada Pegno Quaderaro SN, 95011 Calatabiano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/minissale-farmhouse-calatabiano
- **sito:** http://www.minissalefarmhouse.it/
- **Google Maps:** https://maps.google.com/?cid=8009334393230207222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/minissale-farmhouse-calatabiano.it.html

### 14. PARADISE SICILY ROOMS LICENZA:IT087010C25WIUB6FL
- **id:** `fa802a87-51a5-4bcc-a142-c34d5cd56472`
- **source:** onboarding
- **slug:** `paradise-sicily-rooms-licenza-it087010c25wiub6fl-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Via S. Marco, 15, 95011 Calatabiano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paradise-sicily-rooms-licenza-it087010c25wiub6fl-calatabiano
- **sito:** http://www.paradisesicilyrooms.com/
- **Google Maps:** https://maps.google.com/?cid=12362647874066487136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paradise-sicily-rooms-licenza-it087010c25wiub6fl-calatabiano.it.html

### 15. Serra San Biagio
- **id:** `993d0933-e4c6-4c8a-8711-193e8cc60450`
- **source:** onboarding
- **slug:** `serra-san-biagio-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Via Angelo d'Arrigo, 13, 95011 Calatabiano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/serra-san-biagio-calatabiano
- **sito:** http://serra-san-biagio.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=4176715019495422310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/serra-san-biagio-calatabiano.it.html

### 16. Stella & Luna
- **id:** `24dad922-ab15-4053-8746-26c0e6dfd9e0`
- **source:** onboarding
- **slug:** `stella-luna-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Via Garibaldi, 136, 95011 Calatabiano CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-luna-calatabiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=841768534171573167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-luna-calatabiano.it.html

### 17. Villa delle Vacanze
- **id:** `8434f64f-6028-4e99-94a6-7b3d9d382f09`
- **source:** onboarding
- **slug:** `villa-delle-vacanze-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Via Salvatore Calandruccio, 2, 95013 Fiumefreddo Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-delle-vacanze-calatabiano
- **sito:** http://www.villadellevacanze.com/
- **Google Maps:** https://maps.google.com/?cid=14692409193716554750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-delle-vacanze-calatabiano.it.html

### 18. villa liliya
- **id:** `8b9c638a-625e-47b1-8e3c-e9f459dbc8fd`
- **source:** onboarding
- **slug:** `villa-liliya-calatabiano`
- **città:** Calatabiano
- **indirizzo:** Via Ponte Boria, 19/21, 95013 Fiumefreddo Sicilia CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-liliya-calatabiano
- **sito:** https://g.page/r/CXcdx0zky3YLEB0/review
- **Google Maps:** https://maps.google.com/?cid=826071763070164343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-liliya-calatabiano.it.html

### 19. Agriturismo L' Olivo
- **id:** `50127418-46e9-4d68-99eb-aae45b2d14ed`
- **source:** onboarding
- **slug:** `agriturismo-l-olivo-calatafimi-segesta`
- **città:** Calatafimi-Segesta
- **indirizzo:** Contrada Piraino, 91013 Calatafimi-Segesta TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-olivo-calatafimi-segesta
- **sito:** https://www.agriturismololivo.it/
- **Google Maps:** https://maps.google.com/?cid=17936870118129832900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-olivo-calatafimi-segesta.it.html

### 20. Angimbè Relais
- **id:** `0457f6f7-0df3-450f-997c-4468c1e72ca6`
- **source:** onboarding
- **slug:** `angimbe-relais-calatafimi-segesta`
- **città:** Calatafimi-Segesta
- **indirizzo:** S.s. 113 Km 338, 4, 91013 Calatafimi TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/angimbe-relais-calatafimi-segesta
- **sito:** http://www.angimbe.it/
- **Google Maps:** https://maps.google.com/?cid=6680528352865382563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/angimbe-relais-calatafimi-segesta.it.html

### 21. Baglio Segesta
- **id:** `5f97ff8d-31e5-4989-a0d9-ab27b06c211c`
- **source:** onboarding
- **slug:** `baglio-segesta-calatafimi-segesta`
- **città:** Calatafimi-Segesta
- **indirizzo:** Contrada Segesta, 91013 Segesta, Calatafimi Segesta TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baglio-segesta-calatafimi-segesta
- **sito:** http://www.bagliosegesta.com/
- **Google Maps:** https://maps.google.com/?cid=7552154499998402465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baglio-segesta-calatafimi-segesta.it.html

### 22. Hotel MillePini
- **id:** `d086f903-150c-4a21-b8cf-108a3d485958`
- **source:** onboarding
- **slug:** `hotel-millepini-calatafimi-segesta`
- **città:** Calatafimi-Segesta
- **indirizzo:** Belvedere Francesco Vivona, 4, 91013 Calatafimi TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-millepini-calatafimi-segesta
- **sito:** http://www.millepini.com/
- **Google Maps:** https://maps.google.com/?cid=17584616324781942485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-millepini-calatafimi-segesta.it.html

### 23. La Suite di Segesta
- **id:** `215b1bff-e535-411c-ab5b-716a8521b0bf`
- **source:** onboarding
- **slug:** `la-suite-di-segesta-calatafimi-segesta`
- **città:** Calatafimi-Segesta
- **indirizzo:** Contrada Segesta Barbaro snc Strada Provinciale Segesta Tempio, gps: nord.37.943000 est.12.851600, 91013 Calatafimi TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-suite-di-segesta-calatafimi-segesta
- **sito:** https://lasuitedisegesta.com/
- **Google Maps:** https://maps.google.com/?cid=14151607534550666732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-suite-di-segesta-calatafimi-segesta.it.html

### 24. Tenute Margana
- **id:** `1c48a1cf-ea48-4849-b516-fa25db6ff67c`
- **source:** onboarding
- **slug:** `tenute-margana-calatafimi-segesta`
- **città:** Calatafimi-Segesta
- **indirizzo:** Contrada Margana, 91013 Calatafimi TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenute-margana-calatafimi-segesta
- **sito:** http://www.tenutemargana.it/
- **Google Maps:** https://maps.google.com/?cid=4479793794358368448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenute-margana-calatafimi-segesta.it.html

### 25. "in centro"
- **id:** `f94d0629-2342-45b7-9cf4-b628ddb76d4b`
- **source:** onboarding
- **slug:** `in-centro-calcata`
- **città:** Calcata
- **indirizzo:** Corso Vittorio Emanuele, 62, 00063 Campagnano di Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/in-centro-calcata
- **sito:** http://in-centro-campagnano.com.es/
- **Google Maps:** https://maps.google.com/?cid=9542485910907336595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/in-centro-calcata.it.html

### 26. Bnb Sole e Luna
- **id:** `d27a8347-befe-49e9-b9dc-57ccdfcb009e`
- **source:** onboarding
- **slug:** `bnb-sole-e-luna-calcata`
- **città:** Calcata
- **indirizzo:** V. Garibaldi, 21, 01030 Calcata Vecchia VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnb-sole-e-luna-calcata
- **sito:** https://www.facebook.com/CasaAffittoCalcata
- **Google Maps:** https://maps.google.com/?cid=15574230604319012543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnb-sole-e-luna-calcata.it.html

### 27. La Casa sui Tetti
- **id:** `43246b34-8868-46e0-bc39-f86e7b99bc24`
- **source:** onboarding
- **slug:** `la-casa-sui-tetti-calcata`
- **città:** Calcata
- **indirizzo:** V. San Giovanni, 43, 01030 Calcata Vecchia VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-sui-tetti-calcata
- **sito:** https://newstay.eu/la-casa-sui-tetti-calcata/
- **Google Maps:** https://maps.google.com/?cid=4262975955704991228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-sui-tetti-calcata.it.html

### 28. La Dolce Sosta
- **id:** `b415ccc9-a132-4724-bc58-04fb8480b81b`
- **source:** onboarding
- **slug:** `la-dolce-sosta-calcata`
- **città:** Calcata
- **indirizzo:** Via di Baccano, 00063 Poggio Dell'ellera RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dolce-sosta-calcata
- **sito:** http://www.ladolcesosta.eu/
- **Google Maps:** https://maps.google.com/?cid=5084901823446495134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dolce-sosta-calcata.it.html

### 29. MAISONETTE Fata Bislacca
- **id:** `d82f7a23-87a5-404e-9a53-7a329760ff7a`
- **source:** onboarding
- **slug:** `maisonette-fata-bislacca-calcata`
- **città:** Calcata
- **indirizzo:** V. Tripoli, 8, 01030 Calcata Vecchia VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maisonette-fata-bislacca-calcata
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14753970429065235981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maisonette-fata-bislacca-calcata.it.html

### 30. Romea
- **id:** `5fd5a902-0ff5-4b88-a88f-65660c2f4949`
- **source:** onboarding
- **slug:** `romea-calcata`
- **città:** Calcata
- **indirizzo:** Piazza Cesare Leonelli, 3, 00063 Campagnano di Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/romea-calcata
- **sito:** http://romea.com.es/
- **Google Maps:** https://maps.google.com/?cid=6693720584842436814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/romea-calcata.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

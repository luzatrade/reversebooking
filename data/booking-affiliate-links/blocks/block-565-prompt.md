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

## Batch 565 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Leon Bianco
- **id:** `874b2616-019a-47ed-985c-93858a0ff3d2`
- **source:** onboarding
- **slug:** `hotel-leon-bianco-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Piazza Della Cisterna, 13, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-leon-bianco-san-gimignano
- **sito:** https://www.leonbianco.com/it/
- **Google Maps:** https://maps.google.com/?cid=11387137035559736121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-leon-bianco-san-gimignano.it.html

### 2. Hotel San Michele
- **id:** `d1fea5a5-21ae-4965-85e1-b2c4c3936748`
- **source:** onboarding
- **slug:** `hotel-san-michele-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Località Strada, Via Martiri di Citerna, 14, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-michele-san-gimignano
- **sito:** https://www.sanmichelehotel.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=2626385972211453385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-michele-san-gimignano.it.html

### 3. Hotel Villa Belvedere San Gimignano
- **id:** `5676a2b9-63fb-4d11-b550-50efafe075da`
- **source:** onboarding
- **slug:** `hotel-villa-belvedere-san-gimignano-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via Dante, 14, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-belvedere-san-gimignano-san-gimignano
- **sito:** http://www.hotelvillabelvedere.net/
- **Google Maps:** https://maps.google.com/?cid=574586117996835636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-belvedere-san-gimignano-san-gimignano.it.html

### 4. Le Undici Lune
- **id:** `2aa4b31a-78f7-4810-913d-89afa0519701`
- **source:** onboarding
- **slug:** `le-undici-lune-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via Mainardi, 9, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-undici-lune-san-gimignano
- **sito:** http://leundicilunesangimignano.it/
- **Google Maps:** https://maps.google.com/?cid=3466224021330138164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-undici-lune-san-gimignano.it.html

### 5. Palazzo al Torrione Bed & Breakfast
- **id:** `00a9a620-d67c-483f-8f48-83e43e576300`
- **source:** onboarding
- **slug:** `palazzo-al-torrione-bed-breakfast-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via di Berignano, 76, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-al-torrione-bed-breakfast-san-gimignano
- **sito:** http://palazzoaltorrione.com/
- **Google Maps:** https://maps.google.com/?cid=9225182457830566648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-al-torrione-bed-breakfast-san-gimignano.it.html

### 6. Palazzo Buonaccorsi Residenza d'Epoca
- **id:** `1c4839fe-e0af-4fe1-ab58-b19855c6eb20`
- **source:** onboarding
- **slug:** `palazzo-buonaccorsi-residenza-d-epoca-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via S. Matteo, 95, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-buonaccorsi-residenza-d-epoca-san-gimignano
- **sito:** http://www.palazzobuonaccorsi.it/
- **Google Maps:** https://maps.google.com/?cid=3209108253804957857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-buonaccorsi-residenza-d-epoca-san-gimignano.it.html

### 7. Podere Sant'Elena Bed Breakfast San Gimignano
- **id:** `67732bfd-3444-49e9-96f5-28a02c44de4a`
- **source:** onboarding
- **slug:** `podere-sant-elena-bed-breakfast-san-gimignano-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Località Racciano, 42/A, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/podere-sant-elena-bed-breakfast-san-gimignano-san-gimignano
- **sito:** http://www.poderesantelena.com/
- **Google Maps:** https://maps.google.com/?cid=18070188655896728079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/podere-sant-elena-bed-breakfast-san-gimignano-san-gimignano.it.html

### 8. Primetta House
- **id:** `1e27c167-dc78-45b1-a207-05c1746fe4de`
- **source:** onboarding
- **slug:** `primetta-house-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via Giacomo Matteotti, 39, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/primetta-house-san-gimignano
- **sito:** http://www.primettahouse.it/
- **Google Maps:** https://maps.google.com/?cid=13910682453863029550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/primetta-house-san-gimignano.it.html

### 9. Relais Santa Chiara Hotel by Double Hospitality
- **id:** `a2c52371-6301-4f5e-bd56-06f57843cc50`
- **source:** onboarding
- **slug:** `relais-santa-chiara-hotel-by-double-hospitality-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via Giacomo Matteotti, 15, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-santa-chiara-hotel-by-double-hospitality-san-gimignano
- **sito:** https://www.rsc.it/
- **Google Maps:** https://maps.google.com/?cid=13364065819505256333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-santa-chiara-hotel-by-double-hospitality-san-gimignano.it.html

### 10. Terra d Ombra Bed&Breakfast
- **id:** `2ca4b70b-6b97-4707-a261-e76902d86465`
- **source:** onboarding
- **slug:** `terra-d-ombra-bed-breakfast-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via Piandornella, 13, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terra-d-ombra-bed-breakfast-san-gimignano
- **sito:** https://www.terradombra.net/
- **Google Maps:** https://maps.google.com/?cid=3999222810872870215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terra-d-ombra-bed-breakfast-san-gimignano.it.html

### 11. Villa Alba Bed & Breakfast
- **id:** `a716d5d0-7033-46ee-99f3-73b94dc4df7f`
- **source:** onboarding
- **slug:** `villa-alba-bed-breakfast-san-gimignano`
- **città:** San Gimignano
- **indirizzo:** Via Dante, 15, 53037 San Gimignano SI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-alba-bed-breakfast-san-gimignano
- **sito:** http://www.villaalbasangimignano.com/
- **Google Maps:** https://maps.google.com/?cid=15845540816518626342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-alba-bed-breakfast-san-gimignano.it.html

### 12. Agriturismo Il Casolare
- **id:** `940ab3f8-e4bf-435c-805f-50690bb85a5f`
- **source:** onboarding
- **slug:** `agriturismo-il-casolare-san-ginesio`
- **città:** San Ginesio
- **indirizzo:** Contrada Vallimestre, 44, 62026 San Ginesio MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-casolare-san-ginesio
- **sito:** http://agriturismoilcasolare.eu/lagriturismo/
- **Google Maps:** https://maps.google.com/?cid=16260508918932246262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-casolare-san-ginesio.it.html

### 13. Villa Sabrina Country House
- **id:** `b7d3851d-e6df-47c1-b288-7c4b583d38db`
- **source:** onboarding
- **slug:** `villa-sabrina-country-house-san-ginesio`
- **città:** San Ginesio
- **indirizzo:** Contrada Collina, snc, 62026 San Ginesio MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sabrina-country-house-san-ginesio
- **sito:** http://www.bbvillasabrina.com/
- **Google Maps:** https://maps.google.com/?cid=13140553736894898386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sabrina-country-house-san-ginesio.it.html

### 14. Bella di notte
- **id:** `ce882575-a205-4d4c-96d0-6405541d564b`
- **source:** onboarding
- **slug:** `bella-di-notte-san-giorgio-a-liri`
- **città:** San Giorgio a Liri
- **indirizzo:** Corso Achille Spatuzzi, 03047 San Giorgio a Liri FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bella-di-notte-san-giorgio-a-liri
- **sito:** https://samanthastravelexperience.com/bella-di-notte-san-giorgio-a-liri-italy
- **Google Maps:** https://maps.google.com/?cid=5189261479466073686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bella-di-notte-san-giorgio-a-liri.it.html

### 15. Atene del Canavese
- **id:** `f5305fa0-8e57-41c3-91f4-429258fafa59`
- **source:** onboarding
- **slug:** `atene-del-canavese-san-giorgio-canavese`
- **città:** San Giorgio Canavese
- **indirizzo:** Via B. Biandrate, 1, 10090 San Giorgio Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/atene-del-canavese-san-giorgio-canavese
- **sito:** https://atenedelcanavese.com/
- **Google Maps:** https://maps.google.com/?cid=15973888807305745781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/atene-del-canavese-san-giorgio-canavese.it.html

### 16. Hotel Hypnos
- **id:** `cffbd5cb-e39f-4fb9-a068-2cecf9aa431e`
- **source:** onboarding
- **slug:** `hotel-hypnos-altavilla-irpina`
- **città:** San Giorgio del Sannio
- **indirizzo:** Via dei Sanniti, 77, 82018 San Giorgio del Sannio BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-hypnos-altavilla-irpina
- **sito:** https://www.hotelhypnos.it/
- **Google Maps:** https://maps.google.com/?cid=7524587650089248041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-hypnos-altavilla-irpina.it.html

### 17. Il Viaggiatore B&B
- **id:** `19fcc16e-27b9-470c-a1e8-c3671d9c3146`
- **source:** onboarding
- **slug:** `il-viaggiatore-b-b-san-giorgio-delle-pertiche`
- **città:** San Giorgio delle Pertiche
- **indirizzo:** Via Anconetta, 56/A, 35010 San Giorgio delle Pertiche PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-viaggiatore-b-b-san-giorgio-delle-pertiche
- **sito:** http://www.ilviaggiatore.cloud/
- **Google Maps:** https://maps.google.com/?cid=4649609800525807754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-viaggiatore-b-b-san-giorgio-delle-pertiche.it.html

### 18. Domus 0143
- **id:** `826f61e4-b359-4d82-808d-d244803ee10b`
- **source:** onboarding
- **slug:** `domus-0143-san-giorgio-ionico`
- **città:** San Giorgio Ionico
- **indirizzo:** Via Grazia Deledda, 43, 74027 San Giorgio Ionico TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-0143-san-giorgio-ionico
- **sito:** https://www.domus0143.it/
- **Google Maps:** https://maps.google.com/?cid=12907976963293398858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-0143-san-giorgio-ionico.it.html

### 19. LeTagghjate - Exclusive Rooms and Suites
- **id:** `87c8c5c1-c3c1-4b22-9e2d-5862e0113a7c`
- **source:** onboarding
- **slug:** `letagghjate-exclusive-rooms-and-suites-san-giorgio-ionico`
- **città:** San Giorgio Ionico
- **indirizzo:** Via Giovanni Pascoli, 32, 74027 San Giorgio Ionico TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/letagghjate-exclusive-rooms-and-suites-san-giorgio-ionico
- **sito:** https://www.letagghjate.it/
- **Google Maps:** https://maps.google.com/?cid=15414315048360657371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/letagghjate-exclusive-rooms-and-suites-san-giorgio-ionico.it.html

### 20. Relais Medea
- **id:** `61ee2cd3-4862-491e-a132-4a3fa23d2f86`
- **source:** onboarding
- **slug:** `relais-medea-al`
- **città:** San Giorgio Ionico
- **indirizzo:** Via Vincenzo zingaropoli, 74027 San Giorgio Ionico TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-medea-al
- **sito:** https://www.relaismedea.it/
- **Google Maps:** https://maps.google.com/?cid=7688187537811667198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-medea-al.it.html

### 21. Ristorante b&b NONNA LUCIA
- **id:** `449aae0a-4b6d-4ec6-a3ae-140196630073`
- **source:** onboarding
- **slug:** `ristorante-b-b-nonna-lucia-san-giorgio-ionico`
- **città:** San Giorgio Ionico
- **indirizzo:** Via P. G. Zingaropoli, 12, 74027 San Giorgio Ionico TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-b-b-nonna-lucia-san-giorgio-ionico
- **sito:** https://bb-locanda-nonna-lucia.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=7732323027086466060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-b-b-nonna-lucia-san-giorgio-ionico.it.html

### 22. Alma Hotel
- **id:** `e0d4d7b0-8860-4cfa-b3ba-54a8ecc4804f`
- **source:** onboarding
- **slug:** `alma-hotel-canna`
- **città:** San Giorgio Lucano
- **indirizzo:** Via Tripoli, 2, 75027 San Giorgio Lucano MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alma-hotel-canna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2278738383315516825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alma-hotel-canna.it.html

### 23. B&B Dimora Valicenti
- **id:** `50861b7c-b514-408d-a845-0963e1b3e6fd`
- **source:** onboarding
- **slug:** `b-b-dimora-valicenti-canna`
- **città:** San Giorgio Lucano
- **indirizzo:** Corso V. Emanuele, 146, 75027 San Giorgio Lucano MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-valicenti-canna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7842382666281161322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-valicenti-canna.it.html

### 24. Le Nouveau Grand Tour - Dimora del Commendatore B&B
- **id:** `93c8f932-2dc6-4146-97fb-9123ad4bde41`
- **source:** onboarding
- **slug:** `le-nouveau-grand-tour-dimora-del-commendatore-b-san-giorgio-morgeto`
- **città:** San Giorgio Morgeto
- **indirizzo:** Corso Giacomo Oliva, 13, 89017 San Giorgio Morgeto RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-nouveau-grand-tour-dimora-del-commendatore-b-san-giorgio-morgeto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9920877768731237789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-nouveau-grand-tour-dimora-del-commendatore-b-san-giorgio-morgeto.it.html

### 25. Albergo Ristorante la Pergola
- **id:** `9c7c6e3f-dc0b-4e62-9236-ec89464291a4`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-pergola-san-giovanni-a-piro`
- **città:** San Giovanni a Piro
- **indirizzo:** Via Nazionale, 37, 84070 San Giovanni a Piro SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-pergola-san-giovanni-a-piro
- **sito:** https://albergolapergola.it/
- **Google Maps:** https://maps.google.com/?cid=7857360755288234192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-pergola-san-giovanni-a-piro.it.html

### 26. Hotel Caluna Charme
- **id:** `fb8b4908-cf7c-4fbd-ad83-31fb1b025c11`
- **source:** onboarding
- **slug:** `hotel-caluna-charme-san-giovanni-a-piro`
- **città:** San Giovanni a Piro
- **indirizzo:** SP17b, 84070 San Giovanni a Piro SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-caluna-charme-san-giovanni-a-piro
- **sito:** http://www.calunacharme.it/
- **Google Maps:** https://maps.google.com/?cid=9244337711630427120&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-caluna-charme-san-giovanni-a-piro.it.html

### 27. Il Casale del Barone, SA
- **id:** `a250fa62-35c8-4654-9c2d-f58b6c737076`
- **source:** onboarding
- **slug:** `il-casale-del-barone-sa-san-giovanni-a-piro`
- **città:** San Giovanni a Piro
- **indirizzo:** CONTRADA CIORLIA, 84070 San Giovanni a Piro SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-del-barone-sa-san-giovanni-a-piro
- **sito:** https://ilcasaledelbarone.com/
- **Google Maps:** https://maps.google.com/?cid=2124977871926346972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-del-barone-sa-san-giovanni-a-piro.it.html

### 28. Scario Club
- **id:** `736bd4f5-ed31-46f5-a130-88f3398bcdba`
- **source:** onboarding
- **slug:** `scario-club-san-giovanni-a-piro`
- **città:** San Giovanni a Piro
- **indirizzo:** VII, Traversa n°7, Località Marcaneto, SNC, 84070 San Giovanni a Piro SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/scario-club-san-giovanni-a-piro
- **sito:** https://scarioclub.com/
- **Google Maps:** https://maps.google.com/?cid=15654235706081312422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/scario-club-san-giovanni-a-piro.it.html

### 29. Agriturismo Grabbia
- **id:** `5fe1a8da-17fa-46d4-86a7-73139359560a`
- **source:** onboarding
- **slug:** `agriturismo-grabbia-san-giovanni-bianco`
- **città:** San Giovanni Bianco
- **indirizzo:** Via Grabbia, 7, 24015 San Giovanni Bianco BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-grabbia-san-giovanni-bianco
- **sito:** http://www.agriturismograbbia.it/
- **Google Maps:** https://maps.google.com/?cid=4507421712395809226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-grabbia-san-giovanni-bianco.it.html

### 30. Agriturismo I Larici
- **id:** `6cbf8f88-1e66-47fa-ac25-f51e3219d2f8`
- **source:** onboarding
- **slug:** `agriturismo-i-larici-san-giovanni-bianco`
- **città:** San Giovanni Bianco
- **indirizzo:** Via Foppo, 14, 24015 San Giovanni Bianco BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-larici-san-giovanni-bianco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14725655596985003033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-larici-san-giovanni-bianco.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

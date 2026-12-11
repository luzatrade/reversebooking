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

## Batch 124 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Mantova Sud
- **id:** `07091bd6-a8f2-43b5-bd3a-1c42b10aa239`
- **source:** onboarding
- **slug:** `hotel-mantova-sud-bagnolo-san-vito`
- **città:** Bagnolo San Vito
- **indirizzo:** Via Romana Zuccona, 170, 46031 Bagnolo San Vito MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mantova-sud-bagnolo-san-vito
- **sito:** https://hotelmantovasud.com/
- **Google Maps:** https://maps.google.com/?cid=11006254877103297046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mantova-sud-bagnolo-san-vito.it.html

### 2. Hotel Riccò
- **id:** `f0ceedf7-9886-4235-aaec-433f0e8ffaaa`
- **source:** onboarding
- **slug:** `hotel-ricco-bagnolo-san-vito`
- **città:** Bagnolo San Vito
- **indirizzo:** V. Romana Conventino, 1, 46031 Bagnolo San Vito MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ricco-bagnolo-san-vito
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14072718872120716111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ricco-bagnolo-san-vito.it.html

### 3. Ostello Dei Concari
- **id:** `db8337e9-6d19-45ce-b8a0-07a243c0ecfa`
- **source:** onboarding
- **slug:** `ostello-dei-concari-bagnolo-san-vito`
- **città:** Bagnolo San Vito
- **indirizzo:** Via Nino Bixio, 10, 46037 Bagnolo San Vito MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-dei-concari-bagnolo-san-vito
- **sito:** http://www.concari.it/
- **Google Maps:** https://maps.google.com/?cid=5297946252824321656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-dei-concari-bagnolo-san-vito.it.html

### 4. Residenza il Salice
- **id:** `5ca034b9-7d4a-4d37-a16d-fe0f178725dd`
- **source:** onboarding
- **slug:** `residenza-il-salice-bagnolo-san-vito`
- **città:** Bagnolo San Vito
- **indirizzo:** Via Dante Alighieri, 18, 46031 Bagnolo San Vito MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-il-salice-bagnolo-san-vito
- **sito:** https://residenzailsalice.it/
- **Google Maps:** https://maps.google.com/?cid=3434849559580184654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-il-salice-bagnolo-san-vito.it.html

### 5. Agriturismo Giunasco
- **id:** `ac1d84f1-b126-45cd-83e4-75db695ad645`
- **source:** onboarding
- **slug:** `agriturismo-giunasco-bagnone`
- **città:** Bagnone
- **indirizzo:** di Sopra, 54021 Orturano MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-giunasco-bagnone
- **sito:** http://www.giunasco.it/
- **Google Maps:** https://maps.google.com/?cid=1712928614415180260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-giunasco-bagnone.it.html

### 6. B&B Il suono del fiume
- **id:** `4c84e423-9739-4ae3-89b4-f8cb178d709b`
- **source:** onboarding
- **slug:** `b-b-il-suono-del-fiume-bagnone`
- **città:** Bagnone
- **indirizzo:** Via della Repubblica, 12, 54021 Bagnone MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-suono-del-fiume-bagnone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5832992561618824708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-suono-del-fiume-bagnone.it.html

### 7. B&B Poggio delle Rondini
- **id:** `20860410-6b2e-4f57-8650-bd8ac757664b`
- **source:** onboarding
- **slug:** `b-b-poggio-delle-rondini-bagnone`
- **città:** Bagnone
- **indirizzo:** Loc. Mochignano di Sotto, 6, 54021 Bagnone MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-poggio-delle-rondini-bagnone
- **sito:** http://www.poggiodellerondini.it/
- **Google Maps:** https://maps.google.com/?cid=11174577229892216600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-poggio-delle-rondini-bagnone.it.html

### 8. Baglio della Luna Resort
- **id:** `7af111d9-dba7-4134-bb91-4cb1e6ca450e`
- **source:** onboarding
- **slug:** `baglio-della-luna-resort-bagnone`
- **città:** Bagnone
- **indirizzo:** Via La Ghiaia, 7, 54021 Bagnone MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baglio-della-luna-resort-bagnone
- **sito:** https://www.bagliodellalunaresort.com/
- **Google Maps:** https://maps.google.com/?cid=3810016720326292113&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baglio-della-luna-resort-bagnone.it.html

### 9. Castello di Pontebosio Luxury Resort
- **id:** `0c09c629-ece2-4dd5-9e9d-15721579527c`
- **source:** onboarding
- **slug:** `castello-di-pontebosio-luxury-resort-bagnone`
- **città:** Bagnone
- **indirizzo:** Via Pontebosio, 3, 54016 Pontebosio MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-pontebosio-luxury-resort-bagnone
- **sito:** https://www.castellodipontebosio.it/
- **Google Maps:** https://maps.google.com/?cid=4798352495424440138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-pontebosio-luxury-resort-bagnone.it.html

### 10. Da Rita
- **id:** `2d8f1ffb-990d-4ed8-a15d-32dd320d5e72`
- **source:** onboarding
- **slug:** `da-rita-bagnone`
- **città:** Bagnone
- **indirizzo:** Borgo di Mezzo, 1, 43010 Valditacca PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-rita-bagnone
- **sito:** http://www.albergodarita.it/
- **Google Maps:** https://maps.google.com/?cid=2427564991501983379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-rita-bagnone.it.html

### 11. Dimora i Donati -B&B Gredo - Antica Dimora
- **id:** `29714c2e-b26f-4a4f-93a3-6227932a24b7`
- **source:** onboarding
- **slug:** `dimora-i-donati-b-b-gredo-antica-dimora-bagnone`
- **città:** Bagnone
- **indirizzo:** Via Ariberti, 19, 54028 Villafranca in Lunigiana MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-i-donati-b-b-gredo-antica-dimora-bagnone
- **sito:** http://hitvacanze.com/
- **Google Maps:** https://maps.google.com/?cid=17615020365417608518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-i-donati-b-b-gredo-antica-dimora-bagnone.it.html

### 12. Il Mulino Del Tempo Perduto
- **id:** `976d39ed-dfc4-473c-881d-919ae2e037b6`
- **source:** onboarding
- **slug:** `il-mulino-del-tempo-perduto-bagnone`
- **città:** Bagnone
- **indirizzo:** Piazza Roma (Via Francigena) Località Tre Fontane, 54021 Bagnone MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-mulino-del-tempo-perduto-bagnone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9647549382654173098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-mulino-del-tempo-perduto-bagnone.it.html

### 13. La Cascina dei Chicchi
- **id:** `aa3049d6-0ff0-4ccc-8ae8-cfbb24cfbb5a`
- **source:** onboarding
- **slug:** `la-cascina-dei-chicchi-bagnone`
- **città:** Bagnone
- **indirizzo:** LOC, Località Leugio, 8, 54021 Bagnone MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cascina-dei-chicchi-bagnone
- **sito:** https://www.lacascinadeichicchi.it/
- **Google Maps:** https://maps.google.com/?cid=12070069075266360695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cascina-dei-chicchi-bagnone.it.html

### 14. La Pineta Cravilla
- **id:** `886444fd-0faf-4afa-8b72-e05fa88df623`
- **source:** onboarding
- **slug:** `la-pineta-cravilla-bagnone`
- **città:** Bagnone
- **indirizzo:** Via Cravilla, 50, 54026 Arionzo-cravilla MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pineta-cravilla-bagnone
- **sito:** http://www.lapinetacravilla.com/
- **Google Maps:** https://maps.google.com/?cid=14172744505174936521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pineta-cravilla-bagnone.it.html

### 15. Locanda Ristorante Gavarini
- **id:** `4546d5d5-b17f-4fa6-ab7f-e8f0266eaba5`
- **source:** onboarding
- **slug:** `locanda-ristorante-gavarini-bagnone`
- **città:** Bagnone
- **indirizzo:** Via A. Benedicenti, 50, 54028 Mocrone MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-ristorante-gavarini-bagnone
- **sito:** http://locandagavarini.it/
- **Google Maps:** https://maps.google.com/?cid=5280863175687654567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-ristorante-gavarini-bagnone.it.html

### 16. Ristorante Locanda Fermento
- **id:** `f889a2de-3e18-46d6-ad9d-3eb0781b7611`
- **source:** onboarding
- **slug:** `ristorante-locanda-fermento-bagnone`
- **città:** Bagnone
- **indirizzo:** Località Mochignano di Sotto, via Scroce, 1, 54021 Bagnone MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-locanda-fermento-bagnone
- **sito:** https://www.locandafermento.it/
- **Google Maps:** https://maps.google.com/?cid=6181760224562573120&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-locanda-fermento-bagnone.it.html

### 17. Acqua di Civita Beauty & Rooms in Mercatello
- **id:** `274326b3-1ce3-4950-ab6c-1a7da739ee1f`
- **source:** onboarding
- **slug:** `acqua-di-civita-beauty-rooms-in-mercatello-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Via Bonaventura Tecchi, 8, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acqua-di-civita-beauty-rooms-in-mercatello-bagnoregio
- **sito:** https://www.acquadicivitarooms.com/rooms-in-mercatello/
- **Google Maps:** https://maps.google.com/?cid=13578625475963851175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acqua-di-civita-beauty-rooms-in-mercatello-bagnoregio.it.html

### 18. Agriturismo La Peonia
- **id:** `11201c66-9644-4bc5-85b5-966c1f571eac`
- **source:** onboarding
- **slug:** `agriturismo-la-peonia-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Via Roma, 51, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-peonia-bagnoregio
- **sito:** https://purestay.eu/agriturismo-la-peonia-bagnoregio
- **Google Maps:** https://maps.google.com/?cid=16926112173413389536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-peonia-bagnoregio.it.html

### 19. B&B Butterfly
- **id:** `60c0e0cb-0cfb-4923-b6be-408327d7820f`
- **source:** onboarding
- **slug:** `b-b-butterfly-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Via Antonio Diviziani, snc, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-butterfly-bagnoregio
- **sito:** http://butterfly.vt.it/
- **Google Maps:** https://maps.google.com/?cid=1980253066128871453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-butterfly-bagnoregio.it.html

### 20. B&B Civita Nova
- **id:** `84417fb7-68a5-4a1e-9b71-e78509b00a0c`
- **source:** onboarding
- **slug:** `b-b-civita-nova-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Via Don S. Nello Ponziani, 19, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-civita-nova-bagnoregio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6306305110739146478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-civita-nova-bagnoregio.it.html

### 21. B&B Il Soffio di Eolo
- **id:** `ba9d24ed-268a-4467-ae61-85c51a2f06cf`
- **source:** onboarding
- **slug:** `b-b-il-soffio-di-eolo-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Via Ponterado snc, 01022 Loc. Salci, Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-soffio-di-eolo-bagnoregio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14289016654499617381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-soffio-di-eolo-bagnoregio.it.html

### 22. B&B La Polinnia
- **id:** `2fe37143-567b-4d97-978b-e7e8d03e9a0b`
- **source:** onboarding
- **slug:** `b-b-la-polinnia-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** di Paola, Piazza S. Francesco, 7, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-polinnia-bagnoregio
- **sito:** http://bb-la-polinnia.italia-centro.it/
- **Google Maps:** https://maps.google.com/?cid=899945186633718990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-polinnia-bagnoregio.it.html

### 23. B&B Le Camere del Bocconcino
- **id:** `ca9fc922-676e-4010-a450-03a30d7dec9e`
- **source:** onboarding
- **slug:** `b-b-le-camere-del-bocconcino-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Via Giacomo Matteotti, 1, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-camere-del-bocconcino-bagnoregio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14966701721526745947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-camere-del-bocconcino-bagnoregio.it.html

### 24. B&B SAN FRANCESCO
- **id:** `fd41cd19-fafe-40eb-b710-1d1403f7be08`
- **source:** onboarding
- **slug:** `b-b-san-francesco-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Via G.M, Accoglienza ottima, pulito, Via Padre Giuseppe Quintarelli, snc, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-francesco-bagnoregio
- **sito:** https://recommendedbygertrud.com/b-amp-b-san-francesco-bagnoregio-italy
- **Google Maps:** https://maps.google.com/?cid=13809731328214589881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-francesco-bagnoregio.it.html

### 25. Bed and Breakfast del Prato
- **id:** `4984bb50-055b-4c41-b7e8-601a0810f789`
- **source:** onboarding
- **slug:** `bed-and-breakfast-del-prato-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Via della Cassa, 5, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-del-prato-bagnoregio
- **sito:** http://www.bedandbreakfastbagnoregio.it/
- **Google Maps:** https://maps.google.com/?cid=11252776796814964798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-del-prato-bagnoregio.it.html

### 26. Bellavista
- **id:** `7054f7f5-8e06-4cf5-9f4a-2d1d7e18b09c`
- **source:** onboarding
- **slug:** `bellavista-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Via Francalancia, 22, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellavista-bagnoregio
- **sito:** https://bb-bellavista.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=12109876459308434020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellavista-bagnoregio.it.html

### 27. Hotel Divino Amore
- **id:** `73310de3-225b-4241-af19-e24d09fde4fd`
- **source:** onboarding
- **slug:** `hotel-divino-amore-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Via Fidanza, 25, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-divino-amore-bagnoregio
- **sito:** http://www.hoteldivinoamore.com/
- **Google Maps:** https://maps.google.com/?cid=3049436687873606256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-divino-amore-bagnoregio.it.html

### 28. Hotel Ristorante Romantica Pucci
- **id:** `ca3fff87-be56-4209-8c98-dacea5f57775`
- **source:** onboarding
- **slug:** `hotel-ristorante-romantica-pucci-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Piazza Cavour, 1, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-romantica-pucci-bagnoregio
- **sito:** http://www.hotelromanticapucci.it/
- **Google Maps:** https://maps.google.com/?cid=5355112078670768374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-romantica-pucci-bagnoregio.it.html

### 29. Il giardino di Elena
- **id:** `9378039d-df48-422c-a026-93ba87ac3288`
- **source:** onboarding
- **slug:** `il-giardino-di-elena-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Via Cesare Mangioli, 52, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-di-elena-bagnoregio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7185351816770545941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-di-elena-bagnoregio.it.html

### 30. Il Palazzetto Affittacamere
- **id:** `09a309f4-ffd4-4477-9e8f-8ea3409d4e2e`
- **source:** onboarding
- **slug:** `il-palazzetto-affittacamere-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Corso Giuseppe Mazzini, 113, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-palazzetto-affittacamere-bagnoregio
- **sito:** http://il-palazzetto.italia-centro.it/
- **Google Maps:** https://maps.google.com/?cid=4193440295283985386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-palazzetto-affittacamere-bagnoregio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 490 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Focara B&B
- **id:** `42ea8281-e167-4dfe-8e70-def7903c4e53`
- **source:** onboarding
- **slug:** `la-focara-b-b-novoli`
- **città:** Novoli
- **indirizzo:** Via Giotto, 1, 73051 Novoli LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-focara-b-b-novoli
- **sito:** http://www.bblafocara.it/
- **Google Maps:** https://maps.google.com/?cid=12261268206789474555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-focara-b-b-novoli.it.html

### 2. Tenuta San Nicola
- **id:** `c1c17929-3fce-4f5f-8cbd-367a0b690605`
- **source:** onboarding
- **slug:** `tenuta-san-nicola-novoli`
- **città:** Novoli
- **indirizzo:** Veglie, Strada Provinciale, 73051 Novoli LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-san-nicola-novoli
- **sito:** http://www.tenutasannicola.it/
- **Google Maps:** https://maps.google.com/?cid=1170330131502655045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-san-nicola-novoli.it.html

### 3. B&B Tatti
- **id:** `4affe4de-a8be-4254-8f6a-593cbdf73e44`
- **source:** onboarding
- **slug:** `b-b-tatti-nughedu-santa-vittoria`
- **città:** Nughedu Santa Vittoria
- **indirizzo:** Via Regina Elena, 17, 09080 Nughedu Santa Vittoria OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tatti-nughedu-santa-vittoria
- **sito:** https://www.booking.com/Share-kM4oyd
- **Google Maps:** https://maps.google.com/?cid=7776944855436644366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tatti-nughedu-santa-vittoria.it.html

### 4. Carrales Guest•House
- **id:** `e55cf684-6fd2-4270-a246-613c4e641e54`
- **source:** onboarding
- **slug:** `carrales-guest-house-benetutti`
- **città:** Nuoro
- **indirizzo:** Via Giampiero Chironi, 84, 08100 Nuoro NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carrales-guest-house-benetutti
- **sito:** http://www.carrales.it/
- **Google Maps:** https://maps.google.com/?cid=3244978760786166599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carrales-guest-house-benetutti.it.html

### 5. Casa Solotti
- **id:** `b67cf45c-fbf9-4fa8-89f8-59f7a6e9a924`
- **source:** onboarding
- **slug:** `casa-solotti-nuoro`
- **città:** Nuoro
- **indirizzo:** Localita'Solotti Monte Ortobene, Nuoro, 08100 Nuoro NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-solotti-nuoro
- **sito:** http://www.casasolotti.it/
- **Google Maps:** https://maps.google.com/?cid=16825960182038212937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-solotti-nuoro.it.html

### 6. Domo de Logu SOS TRES RES
- **id:** `95dbb11a-1058-4bc8-8702-66ea690683a9`
- **source:** onboarding
- **slug:** `domo-de-logu-sos-tres-res-bultei`
- **città:** Nuoro
- **indirizzo:** Via Lombardia, 50, 08100 Nuoro NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domo-de-logu-sos-tres-res-bultei
- **sito:** http://www.airbnb.it/h/sostresres
- **Google Maps:** https://maps.google.com/?cid=9354842670033762960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domo-de-logu-sos-tres-res-bultei.it.html

### 7. Domo Peonia Bianca
- **id:** `53f62551-4b59-4a44-9f68-b1cf4c16a1e3`
- **source:** onboarding
- **slug:** `domo-peonia-bianca-benetutti`
- **città:** Nuoro
- **indirizzo:** Via Roma, 4, 08100 Nuoro NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domo-peonia-bianca-benetutti
- **sito:** https://www.peoniabianca.it/
- **Google Maps:** https://maps.google.com/?cid=6450740937365960863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domo-peonia-bianca-benetutti.it.html

### 8. DOMO Silvia e Paolo
- **id:** `b9eb75ea-01dc-487e-be44-89e6f4a861d2`
- **source:** onboarding
- **slug:** `domo-silvia-e-paolo-benetutti`
- **città:** Nuoro
- **indirizzo:** Corso Giuseppe Garibaldi, 58, 08100 Nuoro NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domo-silvia-e-paolo-benetutti
- **sito:** http://www.silviaepaolo.it/
- **Google Maps:** https://maps.google.com/?cid=7080720497719674253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domo-silvia-e-paolo-benetutti.it.html

### 9. EuroHotel
- **id:** `6bdc953c-2ada-46a0-a4c8-215f20c413ef`
- **source:** onboarding
- **slug:** `eurohotel-benetutti`
- **città:** Nuoro
- **indirizzo:** Via Trieste, 62, 08100 Nuoro NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eurohotel-benetutti
- **sito:** http://www.eurohotelnuoro.it/
- **Google Maps:** https://maps.google.com/?cid=14369795515206519113&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eurohotel-benetutti.it.html

### 10. Felix Hotels – Residence Hotel Grandi Magazzini
- **id:** `0fcb7952-77f3-4218-93f3-2b8b5738c6e7`
- **source:** onboarding
- **slug:** `felix-hotels-residence-hotel-grandi-magazzini-benetutti`
- **città:** Nuoro
- **indirizzo:** Via Dalmazia, 5, 08100 Nuoro NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/felix-hotels-residence-hotel-grandi-magazzini-benetutti
- **sito:** https://www.felixhotels.it/residence-grandi-magazzini-nuoro/
- **Google Maps:** https://maps.google.com/?cid=15069290615314176450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/felix-hotels-residence-hotel-grandi-magazzini-benetutti.it.html

### 11. Hotel Ristorante Grillo
- **id:** `12fda830-c265-42c2-9a52-d34eb993c69c`
- **source:** onboarding
- **slug:** `hotel-ristorante-grillo-benetutti`
- **città:** Nuoro
- **indirizzo:** Via Monsignor Giuseppe Melas, 14, 08100 Nuoro NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-grillo-benetutti
- **sito:** http://www.grillohotel.it/
- **Google Maps:** https://maps.google.com/?cid=9961392860787892839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-grillo-benetutti.it.html

### 12. Hotel Sandalia
- **id:** `a2c375e4-7456-4ae5-abe9-916a4dcabe12`
- **source:** onboarding
- **slug:** `hotel-sandalia-benetutti`
- **città:** Nuoro
- **indirizzo:** Via Luigi Einaudi, 12/14, 08100 Nuoro NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sandalia-benetutti
- **sito:** http://www.hotelsandalia.com/
- **Google Maps:** https://maps.google.com/?cid=4162443127018697570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sandalia-benetutti.it.html

### 13. Mary House
- **id:** `c211c702-400e-4e2f-a7d7-c19ce18e3e61`
- **source:** onboarding
- **slug:** `mary-house-nuoro`
- **città:** Nuoro
- **indirizzo:** Via Berbera, 2, 08100 Nuoro NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mary-house-nuoro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2773369331147243989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mary-house-nuoro.it.html

### 14. Nughe 'e' Oro Guesthouse Homestay
- **id:** `90aaf3e7-8bc3-4bf9-a962-e99252918d40`
- **source:** onboarding
- **slug:** `nughe-e-oro-guesthouse-homestay-nuoro`
- **città:** Nuoro
- **indirizzo:** Via Giacomo Matteotti, 14, 08100 Nuoro NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nughe-e-oro-guesthouse-homestay-nuoro
- **sito:** http://www.nugheoroguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=886354959362687710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nughe-e-oro-guesthouse-homestay-nuoro.it.html

### 15. Agriturismo Furfullanu
- **id:** `332c8ca7-dc19-4db0-a931-453512c828e4`
- **source:** onboarding
- **slug:** `agriturismo-furfullanu-allai`
- **città:** Nurallao
- **indirizzo:** Via case sparse, 58, 09058 Nurallao CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-furfullanu-allai
- **sito:** http://www.agriturismofurfullanu.net/
- **Google Maps:** https://maps.google.com/?cid=3935419144278266784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-furfullanu-allai.it.html

### 16. Garden Hotel
- **id:** `83ee1876-2c9c-47ac-ab38-c17d75744ba1`
- **source:** onboarding
- **slug:** `garden-hotel-nuraminis`
- **città:** Nuraminis
- **indirizzo:** strada provinciale 33 km 2 Strada provinciale Nuraminis /Samatzai, 09024 Nuraminis CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-hotel-nuraminis
- **sito:** http://www.gardenhotelnuraminis.it/
- **Google Maps:** https://maps.google.com/?cid=6624069468775225034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-hotel-nuraminis.it.html

### 17. B&B S'Omu Antiga
- **id:** `54e24eec-6d35-4866-a821-9a9460e1c944`
- **source:** onboarding
- **slug:** `b-b-s-omu-antiga-nureci`
- **città:** Nureci
- **indirizzo:** Via Conte Toufani, 1, 09080 Nureci OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-s-omu-antiga-nureci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3945320127171541780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-s-omu-antiga-nureci.it.html

### 18. Hotel Colucci
- **id:** `3e42b656-be22-47ad-a8f7-44c8217a0489`
- **source:** onboarding
- **slug:** `hotel-colucci-nusco`
- **città:** Nusco
- **indirizzo:** Via Giuseppe Passaro, 11, 83051 Nusco AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-colucci-nusco
- **sito:** http://www.hotelcolucci.it/
- **Google Maps:** https://maps.google.com/?cid=16416913153794274905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-colucci-nusco.it.html

### 19. B&B Luna di Miele
- **id:** `dd9246f8-3a17-42a6-ae3f-3434d8d9bbd8`
- **source:** onboarding
- **slug:** `b-b-luna-di-miele-nuvolento`
- **città:** Nuvolento
- **indirizzo:** Viale V. Emanuele, 27, 25080 Nuvolento BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-luna-di-miele-nuvolento
- **sito:** https://www.bblunadimiele.it/
- **Google Maps:** https://maps.google.com/?cid=7292156860298315373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-luna-di-miele-nuvolento.it.html

### 20. Albergo Ristorante La Scaiola
- **id:** `5ff2da9a-be82-4ccd-92c1-0bb0e757de1e`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-scaiola-nuvolera`
- **città:** Nuvolera
- **indirizzo:** Via Gardesana, 15, 25080 Nuvolera BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-scaiola-nuvolera
- **sito:** http://www.lascaiola.it/
- **Google Maps:** https://maps.google.com/?cid=10814805886559555509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-scaiola-nuvolera.it.html

### 21. B&B Villa Maria
- **id:** `0d9b7c2c-8fb3-4e0b-b565-bc985799bd73`
- **source:** onboarding
- **slug:** `b-b-villa-maria-occhieppo-inferiore`
- **città:** Occhieppo Inferiore
- **indirizzo:** Via Martiri Libertà, 150, 13897 Occhieppo Inferiore BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-maria-occhieppo-inferiore
- **sito:** https://www.bebvillamaria.it/
- **Google Maps:** https://maps.google.com/?cid=18192984285062075668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-maria-occhieppo-inferiore.it.html

### 22. Hotel Italia
- **id:** `69ac170b-2f0b-43ed-8ce5-fc11299dc362`
- **source:** onboarding
- **slug:** `hotel-italia-occhiobello`
- **città:** Occhiobello
- **indirizzo:** Via Eridania, 115, 45030 Occhiobello RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-occhiobello
- **sito:** http://www.hotelitaliaocchiobello.it/
- **Google Maps:** https://maps.google.com/?cid=8652347116397333324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-occhiobello.it.html

### 23. Bricco Bed&bike
- **id:** `f352279d-99d9-4572-bfde-89ec213ea1e0`
- **source:** onboarding
- **slug:** `bricco-bed-bike-odalengo-grande`
- **città:** Odalengo Grande
- **indirizzo:** Via Bricco, 10, 15020 Odalengo Grande AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bricco-bed-bike-odalengo-grande
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4382791273132966039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bricco-bed-bike-odalengo-grande.it.html

### 24. Agriturismo El Sesterzio
- **id:** `9ea4144e-1cb4-4e60-8114-8f90edfa023a`
- **source:** onboarding
- **slug:** `agriturismo-el-sesterzio-brugnera`
- **città:** Oderzo
- **indirizzo:** Via Masotti, 21/C, 31046 Oderzo TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-el-sesterzio-brugnera
- **sito:** https://facebook.com/sesterzio/
- **Google Maps:** https://maps.google.com/?cid=5647281152542370778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-el-sesterzio-brugnera.it.html

### 25. Agriturismo Nonno Pio
- **id:** `e24bb58a-b203-4619-ba50-808a601d8ef2`
- **source:** onboarding
- **slug:** `agriturismo-nonno-pio-offida`
- **città:** Offida
- **indirizzo:** Contrada Tesino, 58, 63073 Offida AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-nonno-pio-offida
- **sito:** http://www.nonnopio.it/
- **Google Maps:** https://maps.google.com/?cid=4505033151650641019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-nonno-pio-offida.it.html

### 26. Country House Andromeda
- **id:** `e831ec87-35dd-49e6-a7db-b886e959b2c2`
- **source:** onboarding
- **slug:** `country-house-andromeda-ancarano`
- **città:** Offida
- **indirizzo:** Contrada Ciafone, n.50, 63073 Offida AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-andromeda-ancarano
- **sito:** https://www.countryhouseandromeda.it/
- **Google Maps:** https://maps.google.com/?cid=8208571174494515680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-andromeda-ancarano.it.html

### 27. Dimora nel borgo
- **id:** `86d5dcfb-98b2-4d07-b5ec-99df050d0808`
- **source:** onboarding
- **slug:** `dimora-nel-borgo-offida`
- **città:** Offida
- **indirizzo:** Corso Serpente Aureo, 27, 63073 Offida AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-nel-borgo-offida
- **sito:** http://www.bbdimoranelborgo.it/
- **Google Maps:** https://maps.google.com/?cid=18446193883016228167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-nel-borgo-offida.it.html

### 28. La Neviera Nel Pozzo
- **id:** `07db351a-163f-4882-8dc5-2284dba589cd`
- **source:** onboarding
- **slug:** `la-neviera-nel-pozzo-offida`
- **città:** Offida
- **indirizzo:** Via San Martino, 33, 63073 Offida AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-neviera-nel-pozzo-offida
- **sito:** https://lanevieranelpozzo.top/
- **Google Maps:** https://maps.google.com/?cid=3117169572345464758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-neviera-nel-pozzo-offida.it.html

### 29. Relais Cocci Grifoni - Panoramic Wine Resort
- **id:** `8235fc14-b5dc-4328-b317-e10e943ca2d5`
- **source:** onboarding
- **slug:** `relais-cocci-grifoni-panoramic-wine-resort-offida`
- **città:** Offida
- **indirizzo:** Contrada Ciafone, 120, 63073 Offida AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-cocci-grifoni-panoramic-wine-resort-offida
- **sito:** https://relaiscoccigrifoni.it/
- **Google Maps:** https://maps.google.com/?cid=12811069462162759367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-cocci-grifoni-panoramic-wine-resort-offida.it.html

### 30. Albergo Il Vapore
- **id:** `3e113388-f618-4763-bf9f-5308fadf3160`
- **source:** onboarding
- **slug:** `albergo-il-vapore-oggebbio`
- **città:** Oggebbio
- **indirizzo:** Via Nazionale, 90, 28824 Oggebbio VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-il-vapore-oggebbio
- **sito:** http://albergo-il-vapore.org.es/
- **Google Maps:** https://maps.google.com/?cid=9225250060449572039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-il-vapore-oggebbio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

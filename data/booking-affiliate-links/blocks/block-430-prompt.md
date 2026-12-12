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

## Batch 430 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Rosa Del Lago
- **id:** `36c64a9c-0b40-41c3-a97b-a0b358818725`
- **source:** onboarding
- **slug:** `la-rosa-del-lago-leggiuno`
- **città:** Leggiuno
- **indirizzo:** Via Como, 2, 21038 Leggiuno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-del-lago-leggiuno
- **sito:** http://www.bblarosadellago.com/
- **Google Maps:** https://maps.google.com/?cid=13161888994999654263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-del-lago-leggiuno.it.html

### 2. Bed & Breakfast AL 16
- **id:** `00cfeb0d-e584-4131-b7ca-20dd63d653c9`
- **source:** onboarding
- **slug:** `bed-breakfast-al-16-legnago`
- **città:** Legnago
- **indirizzo:** Lungadige Scrami, 16, 37045 Legnago VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-al-16-legnago
- **sito:** https://bed-breakfast-al-16.vederelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=13144272249993437617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-al-16-legnago.it.html

### 3. Corte brolo
- **id:** `be993d56-8dfe-46ac-9095-adf04986effa`
- **source:** onboarding
- **slug:** `corte-brolo-legnago`
- **città:** Legnago
- **indirizzo:** Via Brolo, 13, 37045 Legnago VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-brolo-legnago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9591931465340986261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-brolo-legnago.it.html

### 4. Hotel Ristorante Pergola
- **id:** `82c8e5c8-3605-4ba2-8729-cfcbc49279ce`
- **source:** onboarding
- **slug:** `hotel-ristorante-pergola-legnago`
- **città:** Legnago
- **indirizzo:** Via Verona, 140, 37045 Legnago VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pergola-legnago
- **sito:** http://www.hotelpergola.com/
- **Google Maps:** https://maps.google.com/?cid=5338063310527448680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pergola-legnago.it.html

### 5. Hotel Salieri SRL
- **id:** `0c72d832-8467-44d2-a870-d4a98500fe1b`
- **source:** onboarding
- **slug:** `hotel-salieri-srl-legnago`
- **città:** Legnago
- **indirizzo:** Viale dei Caduti, 64, 37045 Legnago VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-salieri-srl-legnago
- **sito:** http://www.hotelsalieri.it/
- **Google Maps:** https://maps.google.com/?cid=1052357576482450965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-salieri-srl-legnago.it.html

### 6. Villa Brama
- **id:** `5580c938-539b-4371-b35a-b49b6e149ae3`
- **source:** onboarding
- **slug:** `villa-brama-legnago`
- **città:** Legnago
- **indirizzo:** Via Santa Eurosia, 21, 37045 Legnago VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-brama-legnago
- **sito:** http://www.bramaverona.it/
- **Google Maps:** https://maps.google.com/?cid=18302153607717329886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-brama-legnago.it.html

### 7. Albergo Al Corso
- **id:** `9ebb48aa-98c2-40a9-96a2-5aca1a724110`
- **source:** onboarding
- **slug:** `albergo-al-corso-legnano`
- **città:** Legnano
- **indirizzo:** Corso Magenta, 137, 20025 Legnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-corso-legnano
- **sito:** https://www.albergoalcorso.it/
- **Google Maps:** https://maps.google.com/?cid=5766252604429226657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-corso-legnano.it.html

### 8. Antico Albergo Madonna
- **id:** `dd6efaa5-aa4c-4e62-a9c9-60cd2b969f5a`
- **source:** onboarding
- **slug:** `antico-albergo-madonna-legnano`
- **città:** Legnano
- **indirizzo:** C.so Sempione, 125, 20025 Legnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-albergo-madonna-legnano
- **sito:** http://www.albergomadonna.it/
- **Google Maps:** https://maps.google.com/?cid=2774480563091443830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-albergo-madonna-legnano.it.html

### 9. B&B Corte dei Fratus
- **id:** `de0036b0-010b-4e17-9535-55cf2e73f2ed`
- **source:** onboarding
- **slug:** `b-b-corte-dei-fratus-legnano`
- **città:** Legnano
- **indirizzo:** Via S. Gaetano, 3, 20025 Legnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-dei-fratus-legnano
- **sito:** http://www.cortedeifratus.it/
- **Google Maps:** https://maps.google.com/?cid=3745378733230113812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-dei-fratus-legnano.it.html

### 10. Hotel 2C
- **id:** `c5f7b7f1-445f-4386-84c5-a11facc12993`
- **source:** onboarding
- **slug:** `hotel-2c-legnano`
- **città:** Legnano
- **indirizzo:** Via Colli di S. Erasmo, 51, 20025 Legnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-2c-legnano
- **sito:** https://www.hotel2c.it/
- **Google Maps:** https://maps.google.com/?cid=6158871942266937314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-2c-legnano.it.html

### 11. Hotel Legnano
- **id:** `cb813a1b-b335-4cc8-8cc5-ee710b6da8da`
- **source:** onboarding
- **slug:** `hotel-legnano-legnano`
- **città:** Legnano
- **indirizzo:** Via Luigi Galvani, 15, 20025 Legnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-legnano-legnano
- **sito:** http://www.legnanohotel.com/
- **Google Maps:** https://maps.google.com/?cid=2584677233283439389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-legnano-legnano.it.html

### 12. Hotel Motel City
- **id:** `6ed3b514-c7e2-436a-86dd-c06236389ad3`
- **source:** onboarding
- **slug:** `hotel-motel-city-legnano`
- **città:** Legnano
- **indirizzo:** Via Papa Giovanni XXIII, 1, 20023 Legnano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-city-legnano
- **sito:** http://www.motelcity.it/
- **Google Maps:** https://maps.google.com/?cid=8630839592971341186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-city-legnano.it.html

### 13. Agriturismo I Marzemini
- **id:** `3a2dcb9e-da6e-4758-8421-2d64cca456f3`
- **source:** onboarding
- **slug:** `agriturismo-i-marzemini-legnaro`
- **città:** Legnaro
- **indirizzo:** Via 2 Giugno, 68, 35020 Legnaro PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-marzemini-legnaro
- **sito:** https://www.imarzemini.it/
- **Google Maps:** https://maps.google.com/?cid=8179407926381714831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-marzemini-legnaro.it.html

### 14. B&B Il Centralino
- **id:** `f5f89a04-ded9-4405-a32e-c75453831855`
- **source:** onboarding
- **slug:** `b-b-il-centralino-legnaro`
- **città:** Legnaro
- **indirizzo:** Via Gioacchino Rossini, 39, 35020 Legnaro PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-centralino-legnaro
- **sito:** https://www.ilcentralino.com/
- **Google Maps:** https://maps.google.com/?cid=8674352020823815637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-centralino-legnaro.it.html

### 15. Hotel Diana
- **id:** `757d4ad1-7cf6-4282-bafb-010b3896ac73`
- **source:** onboarding
- **slug:** `hotel-diana-legnaro`
- **città:** Legnaro
- **indirizzo:** Via Romea, 136, 35020 Legnaro PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diana-legnaro
- **sito:** https://www.hoteldianalegnaro.it/
- **Google Maps:** https://maps.google.com/?cid=10432599812835596522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diana-legnaro.it.html

### 16. Agriturismo Cascina Del Peso
- **id:** `6e462a1a-15ae-46e4-bad8-93aa3b25bb22`
- **source:** onboarding
- **slug:** `agriturismo-cascina-del-peso-leini`
- **città:** Leini
- **indirizzo:** Via Lombardore, 306, 10040 Leini TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-del-peso-leini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4526493072304037293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-del-peso-leini.it.html

### 17. Agriturismo I Camini
- **id:** `81f3c9fa-4d8e-4060-96e2-a98dd3aab9ed`
- **source:** onboarding
- **slug:** `agriturismo-i-camini-leini`
- **città:** Leini
- **indirizzo:** Str. Fornacino, 95, 10040 Leini TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-camini-leini
- **sito:** http://www.agriturismoicamini.com/
- **Google Maps:** https://maps.google.com/?cid=6687271893027003084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-camini-leini.it.html

### 18. Agriturismo OlivArancio
- **id:** `b31eafec-9033-4246-b68b-90c3b0d92635`
- **source:** onboarding
- **slug:** `agriturismo-olivarancio-leivi`
- **città:** Leivi
- **indirizzo:** Via degli Ulivi, 39, 16040 Leivi GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-olivarancio-leivi
- **sito:** https://olivarancio.com/
- **Google Maps:** https://maps.google.com/?cid=3363348508946259576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-olivarancio-leivi.it.html

### 19. Il Giglio Veneziano
- **id:** `439c9b7a-46b1-47d1-96bb-fe0d3c51912d`
- **source:** onboarding
- **slug:** `il-giglio-veneziano-boara-pisani`
- **città:** Lendinara
- **indirizzo:** Via A. Rossi, 29, 45026 Lendinara RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giglio-veneziano-boara-pisani
- **sito:** https://www.ilgiglioveneziano.it/
- **Google Maps:** https://maps.google.com/?cid=4495322619828383969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giglio-veneziano-boara-pisani.it.html

### 20. Santa Sofia Suite Lendinara Hotel
- **id:** `d83e8073-9153-4818-a1b2-94f2f2c2670d`
- **source:** onboarding
- **slug:** `santa-sofia-suite-lendinara-hotel-lendinara`
- **città:** Lendinara
- **indirizzo:** Via Baccari, 1, 45026 Lendinara RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santa-sofia-suite-lendinara-hotel-lendinara
- **sito:** https://www.santasofiasuite.it/
- **Google Maps:** https://maps.google.com/?cid=6498036558293770680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santa-sofia-suite-lendinara-hotel-lendinara.it.html

### 21. Albergo Civico 7
- **id:** `4dc1ad62-85c6-4b41-b891-10e999b61285`
- **source:** onboarding
- **slug:** `albergo-civico-7-leno`
- **città:** Leno
- **indirizzo:** Viale Michelangelo, 25024 Leno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-civico-7-leno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18390321719256813780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-civico-7-leno.it.html

### 22. Hotel Trotter
- **id:** `444ed5ad-509f-4b66-a0cb-a2b193b6b1e6`
- **source:** onboarding
- **slug:** `hotel-trotter-leno`
- **città:** Leno
- **indirizzo:** Via Brescia, 35, 25024 Leno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-trotter-leno
- **sito:** http://www.hoteltrotter.net/
- **Google Maps:** https://maps.google.com/?cid=15189799661076796334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-trotter-leno.it.html

### 23. IL COLIBRÌ B&B
- **id:** `45621c90-ec95-4c2f-8469-bbac980f2815`
- **source:** onboarding
- **slug:** `il-colibri-b-b-leno`
- **città:** Leno
- **indirizzo:** Via Matteotti G., 3, 25024 Leno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-colibri-b-b-leno
- **sito:** http://www.ilcolibrileno.it/
- **Google Maps:** https://maps.google.com/?cid=17446185721085485106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-colibri-b-b-leno.it.html

### 24. Lenotel
- **id:** `81ef7906-a036-4ab7-a70f-a5f182505db5`
- **source:** onboarding
- **slug:** `lenotel-leno`
- **città:** Leno
- **indirizzo:** Via Amerigo Vespucci, 10, 25024 Leno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lenotel-leno
- **sito:** http://www.lenotel.it/
- **Google Maps:** https://maps.google.com/?cid=5165194850037516457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lenotel-leno.it.html

### 25. B&B La Casa Di Nonna Tella CIN: IT059012C1D4NCDPEV
- **id:** `37c13276-e788-4e7e-a679-9c8173e016b0`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-nonna-tella-cin-it059012c1d4ncdpe-amaseno`
- **città:** Lenola
- **indirizzo:** Via Valle Bernardo, 49, 04025 Lenola LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-nonna-tella-cin-it059012c1d4ncdpe-amaseno
- **sito:** https://www.lacasadinonnatella.it/
- **Google Maps:** https://maps.google.com/?cid=10543147055121774058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-nonna-tella-cin-it059012c1d4ncdpe-amaseno.it.html

### 26. B&B Solerosa
- **id:** `d5d3e102-a9ab-467d-8f12-22ee2ca1b97a`
- **source:** onboarding
- **slug:** `b-b-solerosa-amaseno`
- **città:** Lenola
- **indirizzo:** Via Chiavino, 14, 04025 Lenola LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-solerosa-amaseno
- **sito:** http://www.solerosa.it/
- **Google Maps:** https://maps.google.com/?cid=7400193037397363956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-solerosa-amaseno.it.html

### 27. Petalo Rosso
- **id:** `1df2ed3a-3d11-463f-8951-443d27a899e3`
- **source:** onboarding
- **slug:** `petalo-rosso-amaseno`
- **città:** Lenola
- **indirizzo:** Via Pozzavegli, 22, 04025 Lenola LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/petalo-rosso-amaseno
- **sito:** http://www.petalorosso.it/
- **Google Maps:** https://maps.google.com/?cid=7406344045437009429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/petalo-rosso-amaseno.it.html

### 28. Albergo Nardini s.a.s.
- **id:** `f4921993-2e4c-435f-8176-091e53413317`
- **source:** onboarding
- **slug:** `albergo-nardini-s-a-s-carugo`
- **città:** Lentate sul Seveso
- **indirizzo:** Via Nazionale dei Giovi, 202, 20823 Lentate sul Seveso MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-nardini-s-a-s-carugo
- **sito:** http://www.hotelnardini.com/
- **Google Maps:** https://maps.google.com/?cid=16337759430621208260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-nardini-s-a-s-carugo.it.html

### 29. Albergo Ristorante Giudici Sas
- **id:** `cb1996ba-456d-4ac3-a21d-9a1404fd55b4`
- **source:** onboarding
- **slug:** `albergo-ristorante-giudici-sas-carugo`
- **città:** Lentate sul Seveso
- **indirizzo:** Via Liberta', 7, 20823 Lentate sul Seveso MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-giudici-sas-carugo
- **sito:** https://www.giudicicamere.it/
- **Google Maps:** https://maps.google.com/?cid=13153635114740535538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-giudici-sas-carugo.it.html

### 30. Serenity Suite
- **id:** `4a37b775-508f-474e-9503-babf403f808b`
- **source:** onboarding
- **slug:** `serenity-suite-lentini`
- **città:** Lentini
- **indirizzo:** Via dei Vespri, 1, 96016 Lentini SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/serenity-suite-lentini
- **sito:** https://wanderlust-ways.eu/da-daniela-lentini-italy
- **Google Maps:** https://maps.google.com/?cid=10909833161867381918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/serenity-suite-lentini.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

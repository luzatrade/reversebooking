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

## Batch 250 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Breakfast Palazzo Zampaglione
- **id:** `75834979-a224-44b2-bd42-77489af3552d`
- **source:** onboarding
- **slug:** `bed-breakfast-palazzo-zampaglione-calitri`
- **città:** Calitri
- **indirizzo:** Via Pasquale Berrilli, 10, 83045 Calitri AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-palazzo-zampaglione-calitri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15330891727088398055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-palazzo-zampaglione-calitri.it.html

### 2. Casa Vacanze Magnolia 42 Calitri
- **id:** `5bc0edae-e080-4ac7-a69d-c960093d7913`
- **source:** onboarding
- **slug:** `casa-vacanze-magnolia-42-calitri-calitri`
- **città:** Calitri
- **indirizzo:** Via Immacolata Concezione, 42, 83045 Calitri AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-magnolia-42-calitri-calitri
- **sito:** https://linktr.ee/casavacanzemagnolia42
- **Google Maps:** https://maps.google.com/?cid=17737172961977507738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-magnolia-42-calitri-calitri.it.html

### 3. Country House Le Strettole
- **id:** `3a3f2103-bcd1-47fd-88f5-890b7ed9cabe`
- **source:** onboarding
- **slug:** `country-house-le-strettole-calitri`
- **città:** Calitri
- **indirizzo:** Via Giacomo Puccini Località Strettole, Calitri AV, 83045 Calitri AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-le-strettole-calitri
- **sito:** http://lestrettole.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=2475996162294267396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-le-strettole-calitri.it.html

### 4. Hotel Ambasciatori
- **id:** `f46f8cbf-44d2-4d83-9f85-4cb0702a3b39`
- **source:** onboarding
- **slug:** `hotel-ambasciatori-calitri`
- **città:** Calitri
- **indirizzo:** Via E. Pitoli,, 83045 Calitri AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ambasciatori-calitri
- **sito:** http://www.ambasciatorihotel-av.it/
- **Google Maps:** https://maps.google.com/?cid=2811050060351485234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ambasciatori-calitri.it.html

### 5. Il Melograno Country House
- **id:** `3f16dcb0-1c4a-4ff3-9622-730c434bd460`
- **source:** onboarding
- **slug:** `il-melograno-country-house-calitri`
- **città:** Calitri
- **indirizzo:** Via delle Nazioni Unite, snc, 83045 Calitri AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-melograno-country-house-calitri
- **sito:** http://www.countryhouseilmelograno.it/
- **Google Maps:** https://maps.google.com/?cid=11313488825686186310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-melograno-country-house-calitri.it.html

### 6. La Meridiana Country House
- **id:** `a8d566c5-1a5d-4a37-b543-15508f61b2f4`
- **source:** onboarding
- **slug:** `la-meridiana-country-house-calitri`
- **città:** Calitri
- **indirizzo:** SP199, 83045 Calitri AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-meridiana-country-house-calitri
- **sito:** https://sophierecommends.eu/la-meridiana-calitri-italy
- **Google Maps:** https://maps.google.com/?cid=9902880793640631595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-meridiana-country-house-calitri.it.html

### 7. La Vista B&B
- **id:** `9950b90c-c0a8-4269-9777-7c36334d6d55`
- **source:** onboarding
- **slug:** `la-vista-b-b-calitri`
- **città:** Calitri
- **indirizzo:** La Vista B&B, Via Stanco, 83045 Calitri AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vista-b-b-calitri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15089714179903047677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vista-b-b-calitri.it.html

### 8. Vicolo72
- **id:** `5a18bbc0-383e-4245-932e-6bd13229c81b`
- **source:** onboarding
- **slug:** `vicolo72-calitri`
- **città:** Calitri
- **indirizzo:** Via Cipresso, 4-6, 83045 Calitri AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vicolo72-calitri
- **sito:** http://www.vicolo72.it/
- **Google Maps:** https://maps.google.com/?cid=1152788177274481353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vicolo72-calitri.it.html

### 9. Ca di Voi
- **id:** `f98e90f1-ea4e-48b1-b491-8a51733c9f26`
- **source:** onboarding
- **slug:** `ca-di-voi-calizzano`
- **città:** Calizzano
- **indirizzo:** Frazione Caragna, 17020 Calizzano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-di-voi-calizzano
- **sito:** http://www.agriturismocadivoi.com/
- **Google Maps:** https://maps.google.com/?cid=15349797648152833592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-di-voi-calizzano.it.html

### 10. Da Dodo'
- **id:** `f8f632a2-9839-488c-8c25-1005762c9627`
- **source:** onboarding
- **slug:** `da-dodo-bagnasco`
- **città:** Calizzano
- **indirizzo:** SP490, 18, 17020 Calizzano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-dodo-bagnasco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17755870692311295960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-dodo-bagnasco.it.html

### 11. hotel ristorante eden
- **id:** `e067b845-acdd-4197-a2f9-b06224f188cc`
- **source:** onboarding
- **slug:** `hotel-ristorante-eden-calizzano`
- **città:** Calizzano
- **indirizzo:** Via Filippo Leale, 7, 17020 Calizzano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-eden-calizzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7120586748329484710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-eden-calizzano.it.html

### 12. La Brinetta - Agriturismo
- **id:** `dd3bfaaf-2c55-4ee2-9f82-17455935884a`
- **source:** onboarding
- **slug:** `la-brinetta-agriturismo-calizzano`
- **città:** Calizzano
- **indirizzo:** Regione Frassino, 84, 17020 Calizzano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-brinetta-agriturismo-calizzano
- **sito:** https://www.labrinetta.it/
- **Google Maps:** https://maps.google.com/?cid=7969052779548987722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-brinetta-agriturismo-calizzano.it.html

### 13. Miramonti
- **id:** `cd24955a-150c-4596-9032-1d98e6e67ccd`
- **source:** onboarding
- **slug:** `miramonti-bagnasco`
- **città:** Calizzano
- **indirizzo:** Via 5 Martiri, 6, 17020 Calizzano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/miramonti-bagnasco
- **sito:** https://www.miramonticalizzano.it/
- **Google Maps:** https://maps.google.com/?cid=5272696507339118461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/miramonti-bagnasco.it.html

### 14. Pensione Eden Ristorante
- **id:** `4858e78f-e0cf-4e9d-99b0-9b3dbcbff138`
- **source:** onboarding
- **slug:** `pensione-eden-ristorante-calizzano`
- **città:** Calizzano
- **indirizzo:** Via Filippo Leale, 7, 17020 Calizzano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-eden-ristorante-calizzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5927307980832558632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-eden-ristorante-calizzano.it.html

### 15. Un Coccodrillo a Frassino
- **id:** `43b308d9-4936-4fde-be4b-fff2f3101a00`
- **source:** onboarding
- **slug:** `un-coccodrillo-a-frassino-calizzano`
- **città:** Calizzano
- **indirizzo:** Via frassino, 22, 17020 Calizzano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/un-coccodrillo-a-frassino-calizzano
- **sito:** https://un-coccodrillo-a-frassino.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=12403493410026790716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/un-coccodrillo-a-frassino-calizzano.it.html

### 16. Villa Èlia
- **id:** `96ed6809-d4aa-4dc9-8b9f-93ca3e41dd44`
- **source:** onboarding
- **slug:** `villa-elia-bagnasco`
- **città:** Calizzano
- **indirizzo:** Via Valle, 26, 17020 Calizzano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-elia-bagnasco
- **sito:** https://hotelvillaelia.it/
- **Google Maps:** https://maps.google.com/?cid=8620043191679234297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-elia-bagnasco.it.html

### 17. Locanda l'Erbavoglio
- **id:** `f8fd8c70-e059-4d83-9e80-46600fd54cbc`
- **source:** onboarding
- **slug:** `locanda-l-erbavoglio-callabiana`
- **città:** Callabiana
- **indirizzo:** Frazione Fusero, 9, 13821 Callabiana BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-l-erbavoglio-callabiana
- **sito:** http://www.locandaerbavoglio.it/
- **Google Maps:** https://maps.google.com/?cid=6343968361224415266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-l-erbavoglio-callabiana.it.html

### 18. Agriturismo Salizzoni
- **id:** `d8f0f558-7183-47f2-9989-b1a449f656bd`
- **source:** onboarding
- **slug:** `agriturismo-salizzoni-calliano`
- **città:** Calliano
- **indirizzo:** Via Valentini, 31, 38060 Calliano TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-salizzoni-calliano
- **sito:** http://www.salizzoni.info
- **Google Maps:** https://maps.google.com/?cid=8957648536874034782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-salizzoni-calliano.it.html

### 19. B&B CA' DEI NONNI DI BARBERO CHIARA
- **id:** `135c7f28-6637-4cf6-9ba5-95069df80f47`
- **source:** onboarding
- **slug:** `b-b-ca-dei-nonni-di-barbero-chiara-calliano`
- **città:** Calliano
- **indirizzo:** Via Asti, 124, 14031 Calliano Monferrato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-dei-nonni-di-barbero-chiara-calliano
- **sito:** https://www.cadeinonni.com/
- **Google Maps:** https://maps.google.com/?cid=16192548109981872328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-dei-nonni-di-barbero-chiara-calliano.it.html

### 20. B&B CHIARA
- **id:** `2ae10661-690c-469e-a050-86f9ca23baf7`
- **source:** onboarding
- **slug:** `b-b-chiara-calliano`
- **città:** Calliano
- **indirizzo:** Via al Camp del Rosari, 4, 38076 Calavino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-chiara-calliano
- **sito:** https://www.gardatrentino.it/bb_chiara
- **Google Maps:** https://maps.google.com/?cid=13522107723315256371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-chiara-calliano.it.html

### 21. Bed and breakfast Nido di Rondine
- **id:** `6c0d0274-ae0f-4642-b7cd-0d9b8f1a2dcd`
- **source:** onboarding
- **slug:** `bed-and-breakfast-nido-di-rondine-calliano`
- **città:** Calliano
- **indirizzo:** 4, Fraz, 38077 Lundo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-nido-di-rondine-calliano
- **sito:** https://beb.it/nidodirondine
- **Google Maps:** https://maps.google.com/?cid=10815076852584935350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-nido-di-rondine-calliano.it.html

### 22. La Lesivèra bed and breakfast
- **id:** `b420449b-8dd4-40cd-93e1-92f931241606`
- **source:** onboarding
- **slug:** `la-lesivera-bed-and-breakfast-calliano`
- **città:** Calliano
- **indirizzo:** Via Italo Balbo, 14, 38079 Saone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-lesivera-bed-and-breakfast-calliano
- **sito:** http://www.lalesivera.it/
- **Google Maps:** https://maps.google.com/?cid=8031590551945888135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-lesivera-bed-and-breakfast-calliano.it.html

### 23. Villaggio Hotel Aquila
- **id:** `2c9ad9ba-1fd8-475e-9237-f9f6883812b7`
- **source:** onboarding
- **slug:** `villaggio-hotel-aquila-calliano`
- **città:** Calliano
- **indirizzo:** Via III Novembre, 11, 38060 Calliano TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-hotel-aquila-calliano
- **sito:** https://www.villaggiohotelaquila.com/
- **Google Maps:** https://maps.google.com/?cid=12078200916333354634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-hotel-aquila-calliano.it.html

### 24. Castello di Calliano Monferrato
- **id:** `551d18ad-8914-4fd9-aa46-47deba1dee3b`
- **source:** onboarding
- **slug:** `castello-di-calliano-monferrato-calliano-monferrato`
- **città:** Calliano Monferrato
- **indirizzo:** Via Galliano, 21, 14031 Calliano Monferrato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-calliano-monferrato-calliano-monferrato
- **sito:** http://www.castellodicalliano.com/
- **Google Maps:** https://maps.google.com/?cid=12130423013916669321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-calliano-monferrato-calliano-monferrato.it.html

### 25. Relais San Desiderio
- **id:** `acc8f02a-55fe-4157-b8f9-b92ae7622861`
- **source:** onboarding
- **slug:** `relais-san-desiderio-calliano-monferrato`
- **città:** Calliano Monferrato
- **indirizzo:** Via Bricco, 5, 14031 San Desiderio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-san-desiderio-calliano-monferrato
- **sito:** http://www.relaissandesiderio.com/
- **Google Maps:** https://maps.google.com/?cid=11701732660788874673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-san-desiderio-calliano-monferrato.it.html

### 26. Relais Sant'Uffizio
- **id:** `b3a716dc-3819-4061-bd48-788bfbd2db54`
- **source:** onboarding
- **slug:** `relais-sant-uffizio-calliano-monferrato`
- **città:** Calliano Monferrato
- **indirizzo:** Strada Sant'Uffizio, 1, 14030 Cioccaro, Penango AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-sant-uffizio-calliano-monferrato
- **sito:** http://www.relaissantuffizio.com/
- **Google Maps:** https://maps.google.com/?cid=13292109530053954386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-sant-uffizio-calliano-monferrato.it.html

### 27. B&B Casa de Flumeri
- **id:** `db578ebe-feaf-4c1a-a738-1eb63c7953b0`
- **source:** onboarding
- **slug:** `b-b-casa-de-flumeri-calolziocorte`
- **città:** Calolziocorte
- **indirizzo:** Via Innominato, 10/E, 23801 Calolziocorte LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-de-flumeri-calolziocorte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17014508506492239870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-de-flumeri-calolziocorte.it.html

### 28. Hotel Locanda del Mel
- **id:** `b5565459-ae4d-4edd-8c03-8e8b5e7c6aab`
- **source:** onboarding
- **slug:** `hotel-locanda-del-mel-calolziocorte`
- **città:** Calolziocorte
- **indirizzo:** Piazza Vittorio Veneto, 2, 23801 Calolziocorte LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-locanda-del-mel-calolziocorte
- **sito:** http://www.locandamel.com/
- **Google Maps:** https://maps.google.com/?cid=10542571544808238188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-locanda-del-mel-calolziocorte.it.html

### 29. Hotel Locanda Leonardo
- **id:** `7d6c42a9-5a3e-4b18-8747-991137cf7133`
- **source:** onboarding
- **slug:** `hotel-locanda-leonardo-calolziocorte`
- **città:** Calolziocorte
- **indirizzo:** Via Padri Serviti, 1, 23801 Calolziocorte LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-locanda-leonardo-calolziocorte
- **sito:** http://www.locandaleonardo.it/
- **Google Maps:** https://maps.google.com/?cid=1922535402085120397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-locanda-leonardo-calolziocorte.it.html

### 30. la dimora dei due laghi
- **id:** `bb9801a2-3c1c-45b8-bbdb-3150695aaf61`
- **source:** onboarding
- **slug:** `la-dimora-dei-due-laghi-calolziocorte`
- **città:** Calolziocorte
- **indirizzo:** Via Portichetti, snc, 23801 Calolziocorte LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-dei-due-laghi-calolziocorte
- **sito:** http://www.dimora2laghi.it/
- **Google Maps:** https://maps.google.com/?cid=6730131940385154991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-dei-due-laghi-calolziocorte.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 295 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Luna sul Collio
- **id:** `58ef3625-c09f-4e84-8711-7363d68f7d6b`
- **source:** onboarding
- **slug:** `b-b-luna-sul-collio-capriva-del-friuli`
- **città:** Capriva del Friuli
- **indirizzo:** Via Lauterbach, 25, 34070 Capriva del Friuli GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-luna-sul-collio-capriva-del-friuli
- **sito:** https://www.lunasulcollio.it/
- **Google Maps:** https://maps.google.com/?cid=2117032361727514662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-luna-sul-collio-capriva-del-friuli.it.html

### 2. Castello di Spessa Golf Wine Resort & Spa
- **id:** `fd36bbd9-09bf-4e0a-a7ea-2f384501ed07`
- **source:** onboarding
- **slug:** `castello-di-spessa-golf-wine-resort-spa-capriva-del-friuli`
- **città:** Capriva del Friuli
- **indirizzo:** Via Spessa, 1, 34070 Capriva del Friuli GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-spessa-golf-wine-resort-spa-capriva-del-friuli
- **sito:** http://www.castellodispessa.it/
- **Google Maps:** https://maps.google.com/?cid=12890144590233631813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-spessa-golf-wine-resort-spa-capriva-del-friuli.it.html

### 3. Giardini di Eva B&B
- **id:** `6db06281-f46f-4a5c-9b5c-007a7ec49a2e`
- **source:** onboarding
- **slug:** `giardini-di-eva-b-b-capriva-del-friuli`
- **città:** Capriva del Friuli
- **indirizzo:** Località Bucuie, 6/A, 34070 San Floriano del Collio GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardini-di-eva-b-b-capriva-del-friuli
- **sito:** https://www.giardinidieva.com/
- **Google Maps:** https://maps.google.com/?cid=983709226317404982&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardini-di-eva-b-b-capriva-del-friuli.it.html

### 4. Hotel Conti Formentini
- **id:** `674457a2-4e05-4334-ae92-b0800452dd8c`
- **source:** onboarding
- **slug:** `hotel-conti-formentini-capriva-del-friuli`
- **città:** Capriva del Friuli
- **indirizzo:** Via Oslavia, 2, 34070 San Floriano del Collio GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-conti-formentini-capriva-del-friuli
- **sito:** http://www.castelloformentini.com/
- **Google Maps:** https://maps.google.com/?cid=5596918801191427317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-conti-formentini-capriva-del-friuli.it.html

### 5. La Casa Griunit
- **id:** `d8f7f55f-8b7f-4118-8bcf-6499ea286398`
- **source:** onboarding
- **slug:** `la-casa-griunit-capriva-del-friuli`
- **città:** Capriva del Friuli
- **indirizzo:** Via Giuseppe Mazzini, 26, 34070 Capriva del Friuli GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-griunit-capriva-del-friuli
- **sito:** https://casagriunit.com/
- **Google Maps:** https://maps.google.com/?cid=18321512837223818580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-griunit-capriva-del-friuli.it.html

### 6. Relais Russiz Superiore
- **id:** `85a27421-d526-45b6-87a7-52e59d985965`
- **source:** onboarding
- **slug:** `relais-russiz-superiore-capriva-del-friuli`
- **città:** Capriva del Friuli
- **indirizzo:** Via Russiz, 7, 34070 Capriva del Friuli GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-russiz-superiore-capriva-del-friuli
- **sito:** https://www.marcofelluga.com/relais-russiz-superiore/
- **Google Maps:** https://maps.google.com/?cid=15663142897048847366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-russiz-superiore-capriva-del-friuli.it.html

### 7. Sot Dal Tor
- **id:** `d2fa7a67-0c9a-404a-a3d0-3fb49ea2be47`
- **source:** onboarding
- **slug:** `sot-dal-tor-capriva-del-friuli`
- **città:** Capriva del Friuli
- **indirizzo:** Piazza Vittoria, 10, 34070 Capriva del Friuli GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sot-dal-tor-capriva-del-friuli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3191658047658915136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sot-dal-tor-capriva-del-friuli.it.html

### 8. Tavernetta Al Castello
- **id:** `1fd8196a-891c-400a-ab51-57442384e4a4`
- **source:** onboarding
- **slug:** `tavernetta-al-castello-capriva-del-friuli`
- **città:** Capriva del Friuli
- **indirizzo:** Via Spessa, 7, 34070 Capriva del Friuli GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tavernetta-al-castello-capriva-del-friuli
- **sito:** https://www.castellodispessa.it/ristoranti/la-tavernetta/
- **Google Maps:** https://maps.google.com/?cid=4749845934983987615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tavernetta-al-castello-capriva-del-friuli.it.html

### 9. A casa di Agata
- **id:** `7203325b-13f2-42fd-9da4-8d8c773422cb`
- **source:** onboarding
- **slug:** `a-casa-di-agata-capua`
- **città:** Capua
- **indirizzo:** Viale Ferrovia, 28, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-agata-capua
- **sito:** https://acasadiagata.my.canva.site/
- **Google Maps:** https://maps.google.com/?cid=8259880009978156581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-agata-capua.it.html

### 10. A Casa di Marco
- **id:** `a239822e-d622-4b7b-9b30-1e269b920cd4`
- **source:** onboarding
- **slug:** `a-casa-di-marco-capua`
- **città:** Capua
- **indirizzo:** Vico Riccardo, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-marco-capua
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4930825575617018891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-marco-capua.it.html

### 11. B&B a Capua - Carlo V House Hotel
- **id:** `dac36305-80ff-4668-b49d-8f3db19cf49f`
- **source:** onboarding
- **slug:** `b-b-a-capua-carlo-v-house-hotel-capua`
- **città:** Capua
- **indirizzo:** Via Alessio Mazzocchi, 38, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-capua-carlo-v-house-hotel-capua
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2777085922491174339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-capua-carlo-v-house-hotel-capua.it.html

### 12. B&B a Capua - I PORTICI del centro
- **id:** `c9ff5760-a0a0-4f4b-bd1b-cc1088958d39`
- **source:** onboarding
- **slug:** `b-b-a-capua-i-portici-del-centro-capua`
- **città:** Capua
- **indirizzo:** Vico Paolo Bottoni, 15, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-capua-i-portici-del-centro-capua
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4259814343791458698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-capua-i-portici-del-centro-capua.it.html

### 13. B&B A CASA DEI NONNI
- **id:** `f2a612f3-b04c-4317-a36b-234026f005d1`
- **source:** onboarding
- **slug:** `b-b-a-casa-dei-nonni-capua`
- **città:** Capua
- **indirizzo:** Via Fuori Porta Roma, 66, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-dei-nonni-capua
- **sito:** https://www.booking.com/Share-hCuAj1
- **Google Maps:** https://maps.google.com/?cid=11396064962053173845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-dei-nonni-capua.it.html

### 14. B&B Grazia Bed and Breakfast a Capua
- **id:** `303c7d24-c525-4f35-91a9-d966732fd411`
- **source:** onboarding
- **slug:** `b-b-grazia-bed-and-breakfast-a-capua-capua`
- **città:** Capua
- **indirizzo:** Via Falliti, Traversa Privata, 9, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-grazia-bed-and-breakfast-a-capua-capua
- **sito:** https://www.bbcasadigraziaacapua.com/
- **Google Maps:** https://maps.google.com/?cid=1043975137533877801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-grazia-bed-and-breakfast-a-capua-capua.it.html

### 15. B&B L'AURORA CAPUA
- **id:** `c87f9d8d-4dd6-446b-9486-5d243dbd1563`
- **source:** onboarding
- **slug:** `b-b-l-aurora-capua-capua`
- **città:** Capua
- **indirizzo:** Via Fuori Porta Roma, 111, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-aurora-capua-capua
- **sito:** https://hotelstays.eu/b-amp-b-l-39-aurora-capua-italy
- **Google Maps:** https://maps.google.com/?cid=11374226105913056733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-aurora-capua-capua.it.html

### 16. B&B SAN BENEDETTO
- **id:** `106da530-b19b-4fd8-945c-7f8425d4a718`
- **source:** onboarding
- **slug:** `b-b-san-benedetto-capua`
- **città:** Capua
- **indirizzo:** Vico S. Benedetto, 16, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-benedetto-capua
- **sito:** https://joshuarecommends.com/b-amp-b-san-benedetto-capua-italy
- **Google Maps:** https://maps.google.com/?cid=7358039462189549045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-benedetto-capua.it.html

### 17. beb porta roma
- **id:** `0631767f-e346-4c54-96b2-a226721788a1`
- **source:** onboarding
- **slug:** `beb-porta-roma-capua`
- **città:** Capua
- **indirizzo:** Via Fuori Porta Roma, 207, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-porta-roma-capua
- **sito:** http://www.bebportaroma.it/
- **Google Maps:** https://maps.google.com/?cid=1595902824546552694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-porta-roma-capua.it.html

### 18. Carioca Aparthotel
- **id:** `b2c84ad0-a03e-450c-b2b1-7b94e186e79a`
- **source:** onboarding
- **slug:** `carioca-aparthotel-capua`
- **città:** Capua
- **indirizzo:** Via Martiri di Nassirya, 100, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carioca-aparthotel-capua
- **sito:** http://sambasstays.com/
- **Google Maps:** https://maps.google.com/?cid=393427167747525258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carioca-aparthotel-capua.it.html

### 19. Casa aragona b&b
- **id:** `ff019f05-0370-48dd-9c6a-cca91834ece9`
- **source:** onboarding
- **slug:** `casa-aragona-b-b-capua`
- **città:** Capua
- **indirizzo:** Viale Ferrovia, 2, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-aragona-b-b-capua
- **sito:** http://www.casaaragona.it/
- **Google Maps:** https://maps.google.com/?cid=10874108666013976595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-aragona-b-b-capua.it.html

### 20. Garden Inn
- **id:** `76e1a6c8-fb5f-42b3-b4ae-65f86bfbc0b8`
- **source:** onboarding
- **slug:** `garden-inn-capua`
- **città:** Capua
- **indirizzo:** Via Brezza, 57, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-inn-capua
- **sito:** http://www.garden-inn.it/
- **Google Maps:** https://maps.google.com/?cid=11730958310205437929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-inn-capua.it.html

### 21. Hotel Capys S. R. L.
- **id:** `3a682a7a-3eaa-478c-ba8f-497c44427039`
- **source:** onboarding
- **slug:** `hotel-capys-s-r-l-capua`
- **città:** Capua
- **indirizzo:** Via Santa Maria la Fossa, 24, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-capys-s-r-l-capua
- **sito:** http://www.hotelcapys.com/
- **Google Maps:** https://maps.google.com/?cid=6259133267478128937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-capys-s-r-l-capua.it.html

### 22. Ilse B&B
- **id:** `a2c1b7d9-99a9-456d-8519-9b2895f17a13`
- **source:** onboarding
- **slug:** `ilse-b-b-capua`
- **città:** Capua
- **indirizzo:** Via Gelso Boscariello, 4, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ilse-b-b-capua
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16498116636707955245&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ilse-b-b-capua.it.html

### 23. La Colombaia
- **id:** `9d7dada1-b89d-4860-b615-4c279113952c`
- **source:** onboarding
- **slug:** `la-colombaia-calvizzano`
- **città:** Capua
- **indirizzo:** Via Grotte S. Lazzaro, 9, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-colombaia-calvizzano
- **sito:** https://www.lacolombaia.it/
- **Google Maps:** https://maps.google.com/?cid=18156751716613766995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-colombaia-calvizzano.it.html

### 24. Nenna Country Rooms
- **id:** `ebc56352-5996-4e4a-b7e5-3f1e6773aba6`
- **source:** onboarding
- **slug:** `nenna-country-rooms-capua`
- **città:** Capua
- **indirizzo:** Via Scarano, 4, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nenna-country-rooms-capua
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8674752356561755284&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nenna-country-rooms-capua.it.html

### 25. Sotto le stelle di capua B&B
- **id:** `f031c838-aa33-4280-b048-32aa7cfdbce9`
- **source:** onboarding
- **slug:** `sotto-le-stelle-di-capua-b-b-capua`
- **città:** Capua
- **indirizzo:** Via Duomo, 14/Terzo Piano, Int.1, 81043 Capua CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sotto-le-stelle-di-capua-b-b-capua
- **sito:** https://www.sottolestelledicapua.it/
- **Google Maps:** https://maps.google.com/?cid=13767918065010987865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sotto-le-stelle-di-capua-b-b-capua.it.html

### 26. 50m2 Suite & Apartment
- **id:** `4f462e75-b0ba-4f28-a92f-dcebdf2978be`
- **source:** onboarding
- **slug:** `50m2-suite-apartment-capurso`
- **città:** Capurso
- **indirizzo:** Via S. Giuseppe, 4, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/50m2-suite-apartment-capurso
- **sito:** https://www.instagram.com/50m2.suite?igsh=MWUzcTBmN3M2eGlyMQ==
- **Google Maps:** https://maps.google.com/?cid=11515743658384647861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/50m2-suite-apartment-capurso.it.html

### 27. A Casa di Fede
- **id:** `2049444a-8c42-4c6e-ab5d-ada9075c6eb0`
- **source:** onboarding
- **slug:** `a-casa-di-fede-capurso`
- **città:** Capurso
- **indirizzo:** Via Noicattaro, 12, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-fede-capurso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17791422558389459191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-fede-capurso.it.html

### 28. Airam Room’s
- **id:** `0719be86-d825-45a4-96ca-d712001cf70f`
- **source:** onboarding
- **slug:** `airam-room-s-capurso`
- **città:** Capurso
- **indirizzo:** Via Ara Coeli, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/airam-room-s-capurso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13813721040216362025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/airam-room-s-capurso.it.html

### 29. AriaRoom219
- **id:** `2abad180-fc8e-445e-a111-3a84881e3681`
- **source:** onboarding
- **slug:** `ariaroom219-capurso`
- **città:** Capurso
- **indirizzo:** Via Epifania Federico, 219, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ariaroom219-capurso
- **sito:** https://ariaroom219.it/
- **Google Maps:** https://maps.google.com/?cid=586661749692189633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ariaroom219-capurso.it.html

### 30. B&B Cose Belle
- **id:** `c8533ef5-437f-4e10-a614-28b80d91189b`
- **source:** onboarding
- **slug:** `b-b-cose-belle-capurso`
- **città:** Capurso
- **indirizzo:** Via Francesco Lattanzio, 6, 70010 Capurso BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cose-belle-capurso
- **sito:** https://www.cosebellecapurso.com/
- **Google Maps:** https://maps.google.com/?cid=2156039861691749041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cose-belle-capurso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

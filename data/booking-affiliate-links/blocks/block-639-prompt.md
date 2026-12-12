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

## Batch 639 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Blue Ribbon Hotel, Ristorante e Pizzeria
- **id:** `0270be02-7276-4b3e-9015-245c10d112bd`
- **source:** onboarding
- **slug:** `blue-ribbon-hotel-ristorante-e-pizzeria-vercelli`
- **città:** Vercelli
- **indirizzo:** Corso Novara, 67, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blue-ribbon-hotel-ristorante-e-pizzeria-vercelli
- **sito:** https://blueribbonhotel.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=15470775183970186759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blue-ribbon-hotel-ristorante-e-pizzeria-vercelli.it.html

### 2. bnb il bicciolano 2
- **id:** `b20bdea0-fa7a-4010-8396-0597a6fd77ba`
- **source:** onboarding
- **slug:** `bnb-il-bicciolano-2-vercelli`
- **città:** Vercelli
- **indirizzo:** Corso Mario Abbiate, 110, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnb-il-bicciolano-2-vercelli
- **sito:** https://www.booking.com/hotel/it/bnb-il-bicciolano-2-bilocale-fronte-ospedale.it.html
- **Google Maps:** https://maps.google.com/?cid=14099918763004262596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnb-il-bicciolano-2-vercelli.it.html

### 3. Cerruti Hotel
- **id:** `458d5b40-4d44-4962-97ec-4c777c7db53d`
- **source:** onboarding
- **slug:** `cerruti-hotel-vercelli`
- **città:** Vercelli
- **indirizzo:** Corso Novara, 71, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cerruti-hotel-vercelli
- **sito:** http://www.cerrutihotel.it/
- **Google Maps:** https://maps.google.com/?cid=4518894784477484994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cerruti-hotel-vercelli.it.html

### 4. Guest House Nonna Rosa
- **id:** `a5f23333-5a08-42b5-9f6d-2fdf733aaf82`
- **source:** onboarding
- **slug:** `guest-house-nonna-rosa-vercelli`
- **città:** Vercelli
- **indirizzo:** Via Francesco Petrarca, 9, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-nonna-rosa-vercelli
- **sito:** https://www.nonnarosa.it/
- **Google Maps:** https://maps.google.com/?cid=15509456736406047468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-nonna-rosa-vercelli.it.html

### 5. Hotel Garibaldi Vercelli
- **id:** `fcebea5e-024a-46a9-bfa5-8a16b1ee0fe9`
- **source:** onboarding
- **slug:** `hotel-garibaldi-vercelli-vercelli`
- **città:** Vercelli
- **indirizzo:** Via Thaon de Revel, 87, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garibaldi-vercelli-vercelli
- **sito:** http://www.hotelristorantegaribaldi.it/
- **Google Maps:** https://maps.google.com/?cid=13640257840109520415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garibaldi-vercelli-vercelli.it.html

### 6. Hotel Matteotti Vercelli
- **id:** `13d9b076-befc-4331-83c5-d3b73e21ff83`
- **source:** onboarding
- **slug:** `hotel-matteotti-vercelli-vercelli`
- **città:** Vercelli
- **indirizzo:** Corso Giacomo Matteotti, 35, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-matteotti-vercelli-vercelli
- **sito:** https://www.hotelmatteotti.com/
- **Google Maps:** https://maps.google.com/?cid=2495743315992348898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-matteotti-vercelli-vercelli.it.html

### 7. Hotel Ristorante Il Giardinetto
- **id:** `2f52929f-0bdb-46a8-acf2-057dbfea332c`
- **source:** onboarding
- **slug:** `hotel-ristorante-il-giardinetto-vercelli`
- **città:** Vercelli
- **indirizzo:** Via Luigi Sereno, 3, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-il-giardinetto-vercelli
- **sito:** http://www.hrgiardinetto.com/
- **Google Maps:** https://maps.google.com/?cid=5867827488130042725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-il-giardinetto-vercelli.it.html

### 8. La casa di Edoardo
- **id:** `72227381-9729-4609-aa6c-9d677fe87f58`
- **source:** onboarding
- **slug:** `la-casa-di-edoardo-vercelli`
- **città:** Vercelli
- **indirizzo:** Via Brighinzio, 7, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-edoardo-vercelli
- **sito:** http://vercelli.com.es/
- **Google Maps:** https://maps.google.com/?cid=9448045908506296732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-edoardo-vercelli.it.html

### 9. LA CITTA' DEL RISO
- **id:** `5ace1b40-ea4e-4f11-bce3-57283774d051`
- **source:** onboarding
- **slug:** `la-citta-del-riso-vercelli`
- **città:** Vercelli
- **indirizzo:** Corso Mario Abbiate, 50, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-citta-del-riso-vercelli
- **sito:** http://www.lacittadelriso.it/
- **Google Maps:** https://maps.google.com/?cid=7665025717088484466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-citta-del-riso-vercelli.it.html

### 10. Modo Hotel
- **id:** `f6176b3b-3efe-43d2-b1cf-183c055ccdd2`
- **source:** onboarding
- **slug:** `modo-hotel-vercelli`
- **città:** Vercelli
- **indirizzo:** Piazza Medaglie D'Oro, 21, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/modo-hotel-vercelli
- **sito:** https://www.modohotel.it/
- **Google Maps:** https://maps.google.com/?cid=8414181086819570548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/modo-hotel-vercelli.it.html

### 11. Palazzo Cusani Charming Rooms
- **id:** `e25dc661-328f-466d-b38e-e0f5b29c0a03`
- **source:** onboarding
- **slug:** `palazzo-cusani-charming-rooms-vercelli`
- **città:** Vercelli
- **indirizzo:** Via San Michele, 7, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-cusani-charming-rooms-vercelli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=794903266383229933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-cusani-charming-rooms-vercelli.it.html

### 12. Vercelli Palace Hotel
- **id:** `78f3fc69-a86b-4548-ae46-d17577ed1aaf`
- **source:** onboarding
- **slug:** `vercelli-palace-hotel-vercelli`
- **città:** Vercelli
- **indirizzo:** Via Giovanni Tavallini, 29, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vercelli-palace-hotel-vercelli
- **sito:** https://www.vercellipalacehotel.it/
- **Google Maps:** https://maps.google.com/?cid=8185898290337093342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vercelli-palace-hotel-vercelli.it.html

### 13. Vicino a tutto
- **id:** `e02daa50-b737-4671-9bb2-abcc48e7272e`
- **source:** onboarding
- **slug:** `vicino-a-tutto-vercelli`
- **città:** Vercelli
- **indirizzo:** Via Chivasso, 27/c, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vicino-a-tutto-vercelli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2860901935031721255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vicino-a-tutto-vercelli.it.html

### 14. Hotel San Gerolamo
- **id:** `c0504c83-80d7-4202-a1b0-45561c85e990`
- **source:** onboarding
- **slug:** `hotel-san-gerolamo-vercurago`
- **città:** Vercurago
- **indirizzo:** Via S. Gerolamo, 56, 23808 Vercurago LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-gerolamo-vercurago
- **sito:** http://www.hotelsangerolamo.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=6534457456009881009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-gerolamo-vercurago.it.html

### 15. Albergo Piccadilly
- **id:** `9f2f9aa6-b5a0-4cab-9734-a0ca19d4ce7f`
- **source:** onboarding
- **slug:** `albergo-piccadilly-verdellino`
- **città:** Verdellino
- **indirizzo:** Piazza Affari, 44, 24040 Verdellino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-piccadilly-verdellino
- **sito:** https://albergo-piccadilly.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=10910120339910745202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-piccadilly-verdellino.it.html

### 16. Palace Hotel
- **id:** `50a5a7fa-6116-4c44-bdc0-560b228fd7b5`
- **source:** onboarding
- **slug:** `palace-hotel-verdellino`
- **città:** Verdellino
- **indirizzo:** Corso Europa, 2, 24040 Verdellino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palace-hotel-verdellino
- **sito:** http://www.palacehotelbg.it/
- **Google Maps:** https://maps.google.com/?cid=11517527271579074852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palace-hotel-verdellino.it.html

### 17. Quattro Gatti | Ristorante e Rooms&Suites
- **id:** `8089b6e1-7661-42ad-93aa-655f941783fc`
- **source:** onboarding
- **slug:** `quattro-gatti-ristorante-e-rooms-suites-verdello`
- **città:** Verdello
- **indirizzo:** Via Don Giavazzi, 13, 24049 Verdello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/quattro-gatti-ristorante-e-rooms-suites-verdello
- **sito:** https://www.quattrogatti.co/
- **Google Maps:** https://maps.google.com/?cid=8243253180857549791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/quattro-gatti-ristorante-e-rooms-suites-verdello.it.html

### 18. Sweet Motel
- **id:** `20ce8427-b1d9-418a-949f-3977e6c43ab2`
- **source:** onboarding
- **slug:** `sweet-motel-verdello`
- **città:** Verdello
- **indirizzo:** Strada Provinciale Francesca Km 6, 24049 Verdello BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sweet-motel-verdello
- **sito:** https://www.sweetmotel.it/
- **Google Maps:** https://maps.google.com/?cid=4671394842289467018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sweet-motel-verdello.it.html

### 19. B&B HOTEL Malpensa Lago Maggiore
- **id:** `1a652926-c8c3-4f71-bb2f-378c6dba7c0d`
- **source:** onboarding
- **slug:** `b-b-hotel-malpensa-lago-maggiore-vergiate`
- **città:** Vergiate
- **indirizzo:** Via Milano, 23, 21029 Vergiate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-malpensa-lago-maggiore-vergiate
- **sito:** https://www.hotel-bb.com/it/hotel/malpensa-lago-maggiore?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=14572654161309077675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-malpensa-lago-maggiore-vergiate.it.html

### 20. Garzonera Agriturismo e Scuderia
- **id:** `1967b6d7-1135-43c8-b871-10e4de09e0b0`
- **source:** onboarding
- **slug:** `garzonera-agriturismo-e-scuderia-vergiate`
- **città:** Vergiate
- **indirizzo:** Via Garzonera, 1, 21029 Vergiate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garzonera-agriturismo-e-scuderia-vergiate
- **sito:** http://www.garzonera.it/
- **Google Maps:** https://maps.google.com/?cid=7204174084336818322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garzonera-agriturismo-e-scuderia-vergiate.it.html

### 21. Hotel Italia
- **id:** `4874e49e-805f-4bcb-ba6b-4bc489aa7dd7`
- **source:** onboarding
- **slug:** `hotel-italia-vergiate`
- **città:** Vergiate
- **indirizzo:** Via Corgeno, 42, 21029 Vergiate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-vergiate
- **sito:** http://italiaalbergo.it/
- **Google Maps:** https://maps.google.com/?cid=10764237188112948105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-vergiate.it.html

### 22. Orange Motel
- **id:** `40232911-667f-4ff6-b38f-4b5f46071745`
- **source:** onboarding
- **slug:** `orange-motel-vergiate`
- **città:** Vergiate
- **indirizzo:** Via Corgeno, 46, 21029 Vergiate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/orange-motel-vergiate
- **sito:** http://www.orangemotel.it/
- **Google Maps:** https://maps.google.com/?cid=16901613513418469946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/orange-motel-vergiate.it.html

### 23. Hotel Motel Regal
- **id:** `7156d4e0-cdd4-469c-870e-3d53264211f3`
- **source:** onboarding
- **slug:** `hotel-motel-regal-vermezzo-con-zelo`
- **città:** Vermezzo con Zelo
- **indirizzo:** Via G. Verdi, 10, 20071 Vermezzo con Zelo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-regal-vermezzo-con-zelo
- **sito:** https://hotelmotelregal.wbzak.net/it/
- **Google Maps:** https://maps.google.com/?cid=13369080431693797690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-regal-vermezzo-con-zelo.it.html

### 24. Mahthildis Agriturismo B&B
- **id:** `cca4f892-ef0e-4a95-835e-cb800cd4fa3e`
- **source:** onboarding
- **slug:** `mahthildis-agriturismo-b-b-vermezzo-con-zelo`
- **città:** Vermezzo con Zelo
- **indirizzo:** Cascina Grande, 1, 20080 Vermezzo con Zelo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mahthildis-agriturismo-b-b-vermezzo-con-zelo
- **sito:** http://www.mahthildis.net/
- **Google Maps:** https://maps.google.com/?cid=10449078353488319192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mahthildis-agriturismo-b-b-vermezzo-con-zelo.it.html

### 25. Agriturismo "La Sarmassa"
- **id:** `a09fa36d-eb7c-44e6-beb2-fd67955a7638`
- **source:** onboarding
- **slug:** `agriturismo-la-sarmassa-vernasca`
- **città:** Vernasca
- **indirizzo:** Loc. Sarmassa, 146, 29010 Vernasca PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-sarmassa-vernasca
- **sito:** https://www.poderelelame.it/
- **Google Maps:** https://maps.google.com/?cid=4236937866094199932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-sarmassa-vernasca.it.html

### 26. Agriturismo Cergallina
- **id:** `41d3c39d-ee00-4351-9318-0db33f04cd86`
- **source:** onboarding
- **slug:** `agriturismo-cergallina-bardi`
- **città:** Vernasca
- **indirizzo:** Località Cergallina, 1, 29010 Vernasca PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cergallina-bardi
- **sito:** https://www.cergallina.it/
- **Google Maps:** https://maps.google.com/?cid=17039084567894013053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cergallina-bardi.it.html

### 27. Albergo Del Turista srl
- **id:** `6fe42caa-f5e1-4faf-a8e1-f8d30002ef39`
- **source:** onboarding
- **slug:** `albergo-del-turista-srl-vernasca`
- **città:** Vernasca
- **indirizzo:** Via Guglielmo Marconi, 35, 29010 Vernasca PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-del-turista-srl-vernasca
- **sito:** https://www.hotelspretorian.com/albergo-del-turista-srl/
- **Google Maps:** https://maps.google.com/?cid=14466230977018628102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-del-turista-srl-vernasca.it.html

### 28. La Locanda dei 2
- **id:** `07c95998-d4a2-4f62-9d37-2449c2e3dfe0`
- **source:** onboarding
- **slug:** `la-locanda-dei-2-bardi`
- **città:** Vernasca
- **indirizzo:** Via Pione, 2, 29010 Vernasca PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-dei-2-bardi
- **sito:** http://www.lalocandadei2.it/
- **Google Maps:** https://maps.google.com/?cid=11555895899045976582&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-dei-2-bardi.it.html

### 29. Società Agricola Visconti Massimo & C.
- **id:** `ec351a8b-ca7b-43df-ad71-e357d2f29b4f`
- **source:** onboarding
- **slug:** `societa-agricola-visconti-massimo-c-bore`
- **città:** Vernasca
- **indirizzo:** Località Pollorsi, 1, 29010 Vernasca PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/societa-agricola-visconti-massimo-c-bore
- **sito:** http://www.cantinaviscontivigoleno.com/
- **Google Maps:** https://maps.google.com/?cid=14775561687367287119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/societa-agricola-visconti-massimo-c-bore.it.html

### 30. Affittacamere PZ
- **id:** `64c4b644-2de2-446f-a5f5-0b6807c32e31`
- **source:** onboarding
- **slug:** `affittacamere-pz-vernazza`
- **città:** Vernazza
- **indirizzo:** Via Foce, 2, 19018 Vernazza SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-pz-vernazza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10558495189571072878&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-pz-vernazza.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

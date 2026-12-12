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

## Batch 263 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Grecale - Venturina Terme
- **id:** `e3ea70b2-0e3d-4e80-a3c1-be3c6b7b2e5f`
- **source:** onboarding
- **slug:** `hotel-grecale-venturina-terme-campiglia-marittima`
- **città:** Campiglia Marittima
- **indirizzo:** Via della Comunità Europea, 22, 57021 Venturina Terme LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-grecale-venturina-terme-campiglia-marittima
- **sito:** https://www.pfahotel.it/hotel-grecale/
- **Google Maps:** https://maps.google.com/?cid=4130814668968225665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-grecale-venturina-terme-campiglia-marittima.it.html

### 2. Hotel The Flash - Venturina Terme
- **id:** `5265ec2f-4afb-426e-bbee-4504cda07eff`
- **source:** onboarding
- **slug:** `hotel-the-flash-venturina-terme-campiglia-marittima`
- **città:** Campiglia Marittima
- **indirizzo:** Via della Stazione, 30, 57021 Campiglia Marittima LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-the-flash-venturina-terme-campiglia-marittima
- **sito:** https://www.theflashhotel.it/
- **Google Maps:** https://maps.google.com/?cid=5505063080675811111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-the-flash-venturina-terme-campiglia-marittima.it.html

### 3. IL PIEVANO B&B
- **id:** `ae1dde96-6be6-4472-b493-2899c8554f83`
- **source:** onboarding
- **slug:** `il-pievano-b-b-campiglia-marittima`
- **città:** Campiglia Marittima
- **indirizzo:** Via delle Mimosa, 9, 57021 Cafaggio LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-pievano-b-b-campiglia-marittima
- **sito:** http://www.ilpievano.it/
- **Google Maps:** https://maps.google.com/?cid=12287163779321433010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-pievano-b-b-campiglia-marittima.it.html

### 4. Residence le Corti del Sole
- **id:** `7d63a6b5-8462-47bb-9b6f-3241670ed878`
- **source:** onboarding
- **slug:** `residence-le-corti-del-sole-campiglia-marittima`
- **città:** Campiglia Marittima
- **indirizzo:** Viale delle Terme, 32 e 34, 57021 Venturina Terme LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-le-corti-del-sole-campiglia-marittima
- **sito:** https://www.lecortidelsole.it/
- **Google Maps:** https://maps.google.com/?cid=465443422586430913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-le-corti-del-sole-campiglia-marittima.it.html

### 5. Terme di Venturina
- **id:** `1509082b-2fb4-4d8d-81a5-9d7d51b1f434`
- **source:** onboarding
- **slug:** `terme-di-venturina-campiglia-marittima`
- **città:** Campiglia Marittima
- **indirizzo:** Viale delle Terme, 36/40, 57021 Venturina Terme LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terme-di-venturina-campiglia-marittima
- **sito:** https://www.termediventurina.it/
- **Google Maps:** https://maps.google.com/?cid=13197645827416565763&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terme-di-venturina-campiglia-marittima.it.html

### 6. Villa Terme di Caldana B&B
- **id:** `95e519e6-4aa5-4172-af42-56a1f0c7a48a`
- **source:** onboarding
- **slug:** `villa-terme-di-caldana-b-b-campiglia-marittima`
- **città:** Campiglia Marittima
- **indirizzo:** Via del Parco Termale, 33, 57021 Venturina Terme LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-terme-di-caldana-b-b-campiglia-marittima
- **sito:** http://www.villaterme.it/
- **Google Maps:** https://maps.google.com/?cid=11292667896859022389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-terme-di-caldana-b-b-campiglia-marittima.it.html

### 7. Amaranto B&B
- **id:** `dfce526c-21fa-4c8c-97a1-fe0878815376`
- **source:** onboarding
- **slug:** `amaranto-b-b-campiglione-fenile`
- **città:** Campiglione Fenile
- **indirizzo:** Via Cavour, 51, 10060 Campiglione Fenile TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amaranto-b-b-campiglione-fenile
- **sito:** http://www.amarantobeb.it/
- **Google Maps:** https://maps.google.com/?cid=11309507475398111060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amaranto-b-b-campiglione-fenile.it.html

### 8. Le 5 Frecce
- **id:** `4841ab2f-0e2f-4a11-9f93-ba8c330114eb`
- **source:** onboarding
- **slug:** `le-5-frecce-campiglione-fenile`
- **città:** Campiglione Fenile
- **indirizzo:** Strada Vecchia di Pinerolo, 6, 10060 Campiglione Fenile TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-5-frecce-campiglione-fenile
- **sito:** http://www.5frecce.com/
- **Google Maps:** https://maps.google.com/?cid=17040349777600753419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-5-frecce-campiglione-fenile.it.html

### 9. Agriturismo "Pri Cirili"
- **id:** `e8581dc9-c331-4cc5-ac0f-666f635bbe2e`
- **source:** onboarding
- **slug:** `agriturismo-pri-cirili-campione-d-italia`
- **città:** Campione d'Italia
- **indirizzo:** Via L. Bratuz, 6, 34070 Doberdò del Lago GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pri-cirili-campione-d-italia
- **sito:** http://www.matej.it/
- **Google Maps:** https://maps.google.com/?cid=463520792336052898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pri-cirili-campione-d-italia.it.html

### 10. Agriturismo Casa Campione
- **id:** `2f4f574a-cf1c-4330-ac93-f26d93961a2b`
- **source:** onboarding
- **slug:** `agriturismo-casa-campione-campione-d-italia`
- **città:** Campione d'Italia
- **indirizzo:** Località Il Paduletto Frazione, Vicino Vivaio Forestale Le Venaie, 58036 Sticciano Scalo GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-campione-campione-d-italia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2810679503458894895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-campione-campione-d-italia.it.html

### 11. Casa sul lago
- **id:** `79f3fdb3-7e72-474a-9226-655c683839d8`
- **source:** onboarding
- **slug:** `casa-sul-lago-campione-d-italia`
- **città:** Campione d'Italia
- **indirizzo:** Via Campione 65, 6816 Bissone, Svizzera
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-sul-lago-campione-d-italia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=55196447140419410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-sul-lago-campione-d-italia.it.html

### 12. Corte Colombarola
- **id:** `88ba2f56-bef1-4935-a10a-4dce332328ae`
- **source:** onboarding
- **slug:** `corte-colombarola-campione-d-italia`
- **città:** Campione d'Italia
- **indirizzo:** Via Campione, 12, 46031 Campione MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-colombarola-campione-d-italia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14834383501794531467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-colombarola-campione-d-italia.it.html

### 13. Grand Hotel Campione
- **id:** `65da031c-c03e-4780-9fd7-696a2ac74e2c`
- **source:** onboarding
- **slug:** `grand-hotel-campione-campione-d-italia`
- **città:** Campione d'Italia
- **indirizzo:** Via Matteo da Campione, 2, 22061 Campione d'Italia CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-campione-campione-d-italia
- **sito:** https://www.ghcampione.com/
- **Google Maps:** https://maps.google.com/?cid=1581416412042838526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-campione-campione-d-italia.it.html

### 14. Hotel Campione
- **id:** `2d2ea157-b6a0-44cb-9eb2-7f93b7fed9c0`
- **source:** onboarding
- **slug:** `hotel-campione-campione-d-italia`
- **città:** Campione d'Italia
- **indirizzo:** Via Campione 62, 6816 Bissone, Svizzera
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-campione-campione-d-italia
- **sito:** http://www.hotel-campione.ch/
- **Google Maps:** https://maps.google.com/?cid=9896431974015548493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-campione-campione-d-italia.it.html

### 15. Residenza Lago di Lugano - Appartamenti in affitto a Bissone
- **id:** `f816c535-d9a6-4f7b-8d84-ad775384772a`
- **source:** onboarding
- **slug:** `residenza-lago-di-lugano-appartamenti-in-affitto-campione-d-italia`
- **città:** Campione d'Italia
- **indirizzo:** Via Campione 65, 6816 Bissone, Svizzera
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-lago-di-lugano-appartamenti-in-affitto-campione-d-italia
- **sito:** https://www.homyrent.ch/
- **Google Maps:** https://maps.google.com/?cid=4272197723783545941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-lago-di-lugano-appartamenti-in-affitto-campione-d-italia.it.html

### 16. Suite Lago & Relax
- **id:** `d4b8dd71-a3fc-4cf2-a117-631c6832f9c3`
- **source:** onboarding
- **slug:** `suite-lago-relax-campione-d-italia`
- **città:** Campione d'Italia
- **indirizzo:** Via Totone, 36, 22061 Campione d'Italia CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-lago-relax-campione-d-italia
- **sito:** https://www.booking.com/hotel/it/appartamento-con-bellissima-vista-campione-d-italia.it.html?aid=2311236&label=it-ch-booking-mobile-jekxHuzPJFYnKsmD*ijogQSM652828999630:pl:ta:p1:p2:ac:ap:neg:fi:tikwd-65526620:lp1003174:li:dem:dm&sid=adb5d29a4f7819304dffdc45519df8ec&all_sr_blocks=534012401_188961563_3_0_0&checkin=2026-07-06&checkout=2026-07-11&dest_id=-112780&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=5&highlighted_blocks=534012401_188961563_3_0_0&hpos=5&matching_block_id=534012401_188961563_3_0_0&no_rooms=1&req_adults=2&req_children=0&room1=A,A&sb_price_type=total&sr_order=popularity&sr_pri_blocks=534012401_188961563_3_0_0__103500&srepoch=1779609333&srpvid=3fbf37b80d950437&type=total&ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=12179606107448216178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-lago-relax-campione-d-italia.it.html

### 17. Albergo Verda Val
- **id:** `478c775e-9730-4dd7-97b9-45f9b08dc172`
- **source:** onboarding
- **slug:** `albergo-verda-val-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Strada, Strèda de Greva, 37, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-verda-val-campitello-di-fassa
- **sito:** http://www.albergoverdaval.it/
- **Google Maps:** https://maps.google.com/?cid=15143263020916591582&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-verda-val-campitello-di-fassa.it.html

### 18. Alpenhotel Panorama
- **id:** `ca34d428-4487-441c-983f-8f99e9180392`
- **source:** onboarding
- **slug:** `alpenhotel-panorama-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Str. Ciadenac, 7, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alpenhotel-panorama-campitello-di-fassa
- **sito:** http://www.alpenhotelpanorama.com/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=1194369999814185447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alpenhotel-panorama-campitello-di-fassa.it.html

### 19. Aritz Garni B&B
- **id:** `787c0104-77b7-472f-8592-33dfcadbb30d`
- **source:** onboarding
- **slug:** `aritz-garni-b-b-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Strèda sot Ciapiaa, 6, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aritz-garni-b-b-campitello-di-fassa
- **sito:** https://www.residencehotels.com/aritz/
- **Google Maps:** https://maps.google.com/?cid=15391928297616196200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aritz-garni-b-b-campitello-di-fassa.it.html

### 20. B&B Garnì Villa Campitello
- **id:** `38bd672c-1513-4d2a-9427-a93ab98be056`
- **source:** onboarding
- **slug:** `b-b-garni-villa-campitello-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Strèda Roma, 2, 38032 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-garni-villa-campitello-campitello-di-fassa
- **sito:** https://www.villacampitello.com/
- **Google Maps:** https://maps.google.com/?cid=9672375033948466369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-garni-villa-campitello-campitello-di-fassa.it.html

### 21. Chalet MARCORA
- **id:** `36457c7c-0833-4a2b-a4a7-ae44419aef75`
- **source:** onboarding
- **slug:** `chalet-marcora-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Streda Dolomites, 99/101, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-marcora-campitello-di-fassa
- **sito:** http://www.chalet-marcora.com/
- **Google Maps:** https://maps.google.com/?cid=13741160102293401908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-marcora-campitello-di-fassa.it.html

### 22. Golden Park Resort
- **id:** `3c8fbe30-5052-466c-94b2-8eb6ac1350e9`
- **source:** onboarding
- **slug:** `golden-park-resort-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Strèda del Mèsc de Novacela, 341, 38030 Fontanazzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/golden-park-resort-campitello-di-fassa
- **sito:** https://www.goldenparkresort.com/
- **Google Maps:** https://maps.google.com/?cid=4506537859255503891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/golden-park-resort-campitello-di-fassa.it.html

### 23. Hotel Alpi
- **id:** `2022732b-b49c-40f4-afbe-bf804f31540f`
- **source:** onboarding
- **slug:** `hotel-alpi-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Dolomites, 24, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alpi-campitello-di-fassa
- **sito:** https://www.hotelalpi.it/
- **Google Maps:** https://maps.google.com/?cid=17390157969108518846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alpi-campitello-di-fassa.it.html

### 24. Hotel Crepes De Sela
- **id:** `d30e2f48-6dca-4c30-aa0e-d0236eb6228f`
- **source:** onboarding
- **slug:** `hotel-crepes-de-sela-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Dolomites, 22, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-crepes-de-sela-campitello-di-fassa
- **sito:** http://www.crepesdesela.it/
- **Google Maps:** https://maps.google.com/?cid=13916678575899999602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-crepes-de-sela-campitello-di-fassa.it.html

### 25. Hotel Diamant Campitello
- **id:** `d26adb62-e6fd-4a7a-8563-7fe24d3c004b`
- **source:** onboarding
- **slug:** `hotel-diamant-campitello-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Strèda sot Ciapiaa, 5, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diamant-campitello-campitello-di-fassa
- **sito:** https://hoteldiamantcampitellodifassa.it/
- **Google Maps:** https://maps.google.com/?cid=695385558965676362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diamant-campitello-campitello-di-fassa.it.html

### 26. Hotel Flora Alpina
- **id:** `01f0ca99-4ab4-48c4-af72-fdcd4fc70759`
- **source:** onboarding
- **slug:** `hotel-flora-alpina-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Streda Dolomites, 8, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-flora-alpina-campitello-di-fassa
- **sito:** http://www.hotelfloraalpina.it/
- **Google Maps:** https://maps.google.com/?cid=17519416018690990600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-flora-alpina-campitello-di-fassa.it.html

### 27. Hotel Gran Chalet Soreghes
- **id:** `869c62f2-0ace-4c64-9387-60fc2358fdcf`
- **source:** onboarding
- **slug:** `hotel-gran-chalet-soreghes-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Strada De, Via Pent de Sera, 18, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gran-chalet-soreghes-campitello-di-fassa
- **sito:** http://www.hotelsoreghes.com/
- **Google Maps:** https://maps.google.com/?cid=7116712168814302457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gran-chalet-soreghes-campitello-di-fassa.it.html

### 28. Hotel Gran Paradis
- **id:** `d23cfb3e-36e7-49d1-9401-e1e9152e2a51`
- **source:** onboarding
- **slug:** `hotel-gran-paradis-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Streda Dolomites, 6, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gran-paradis-campitello-di-fassa
- **sito:** http://www.granparadis.com/
- **Google Maps:** https://maps.google.com/?cid=11956884470520290687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gran-paradis-campitello-di-fassa.it.html

### 29. Hotel LADINA HOLIDAY
- **id:** `b8369765-e757-4759-8815-bd4d1a1674c3`
- **source:** onboarding
- **slug:** `hotel-ladina-holiday-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Strèda de Pecei, 3, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ladina-holiday-campitello-di-fassa
- **sito:** http://www.hotelladina.it/
- **Google Maps:** https://maps.google.com/?cid=14755640282853835713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ladina-holiday-campitello-di-fassa.it.html

### 30. Hotel Medil
- **id:** `19f8a400-f182-4b5d-b637-d49492815828`
- **source:** onboarding
- **slug:** `hotel-medil-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Via Pent de Sera, 16, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-medil-campitello-di-fassa
- **sito:** http://www.hotelmedil.it/
- **Google Maps:** https://maps.google.com/?cid=3237656273555003295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-medil-campitello-di-fassa.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

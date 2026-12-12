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

## Batch 405 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Majestic - Galzignano Resort Terme & Golf
- **id:** `6d74dfcd-5aa2-40cb-98e6-2e2f90c09050`
- **source:** onboarding
- **slug:** `hotel-majestic-galzignano-resort-terme-golf-galzignano-terme`
- **città:** Galzignano Terme
- **indirizzo:** Viale delle Terme, 84, 35030 Galzignano Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-majestic-galzignano-resort-terme-golf-galzignano-terme
- **sito:** http://www.galzignano.it/
- **Google Maps:** https://maps.google.com/?cid=13553368551134887995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-majestic-galzignano-resort-terme-golf-galzignano-terme.it.html

### 2. Hotel Splendid - Galzignano Resort Terme & Golf
- **id:** `8205ff8f-09ad-405d-8ff1-f95ef94fca4c`
- **source:** onboarding
- **slug:** `hotel-splendid-galzignano-resort-terme-golf-galzignano-terme`
- **città:** Galzignano Terme
- **indirizzo:** Viale delle Terme, 84, 35030 Galzignano Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-splendid-galzignano-resort-terme-golf-galzignano-terme
- **sito:** https://www.galzignano.it/
- **Google Maps:** https://maps.google.com/?cid=9574402886042741730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-splendid-galzignano-resort-terme-golf-galzignano-terme.it.html

### 3. L’incontro Bar & Hotel
- **id:** `282c1d5a-1942-457a-bb32-d3f4b8dee0a7`
- **source:** onboarding
- **slug:** `l-incontro-bar-hotel-galzignano-terme`
- **città:** Galzignano Terme
- **indirizzo:** Via Roma, 11, 35030 Galzignano Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-incontro-bar-hotel-galzignano-terme
- **sito:** http://www.hotellincontro.it/
- **Google Maps:** https://maps.google.com/?cid=2126006052061764011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-incontro-bar-hotel-galzignano-terme.it.html

### 4. Radisson Blu Resort, Terme di Galzignano
- **id:** `2d929481-4ad5-42af-9879-682721f8c387`
- **source:** onboarding
- **slug:** `radisson-blu-resort-terme-di-galzignano-galzignano-terme`
- **città:** Galzignano Terme
- **indirizzo:** Viale delle Terme, 84, 35030 Galzignano Terme PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/radisson-blu-resort-terme-di-galzignano-galzignano-terme
- **sito:** https://www.radissonblu.com/en/resort-termedigalzignano?facilitatorId=CSOSEO&csref=org_gmb_sk_en_sn_ho_QPAZR
- **Google Maps:** https://maps.google.com/?cid=9992660222337054067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/radisson-blu-resort-terme-di-galzignano-galzignano-terme.it.html

### 5. La Residenza Del Vescovo
- **id:** `15a4a495-35d8-4a50-9c70-45edfa6d1377`
- **source:** onboarding
- **slug:** `la-residenza-del-vescovo-alluvioni-piovera`
- **città:** Gambarana
- **indirizzo:** Via M. A. Corti, 79, 27030 Gambarana PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-residenza-del-vescovo-alluvioni-piovera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2277308870109131327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-residenza-del-vescovo-alluvioni-piovera.it.html

### 6. Villa Le Meridiane - short term rental apartments
- **id:** `f484765a-df67-40ea-b758-4fee517e5119`
- **source:** onboarding
- **slug:** `villa-le-meridiane-short-term-rental-apartments-gambellara`
- **città:** Gambellara
- **indirizzo:** Via Giuseppe Mazzini, 12, 36053 Gambellara VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-le-meridiane-short-term-rental-apartments-gambellara
- **sito:** https://www.airbnb.it/rooms/1394250802414211758?viralityEntryPoint=1&s=76
- **Google Maps:** https://maps.google.com/?cid=4546592212400294068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-le-meridiane-short-term-rental-apartments-gambellara.it.html

### 7. Hotel Villa Danilo
- **id:** `0b2b646d-4133-4051-9bcd-9b3b2f3547a8`
- **source:** onboarding
- **slug:** `hotel-villa-danilo-ateleta`
- **città:** Gamberale
- **indirizzo:** Contrada Stazione, 1, 66040 Gamberale CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-danilo-ateleta
- **sito:** http://www.villadanilo.it/
- **Google Maps:** https://maps.google.com/?cid=12619769025193135287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-danilo-ateleta.it.html

### 8. Relais Valcalepio
- **id:** `28f866c8-8118-4565-b514-dab6f455f135`
- **source:** onboarding
- **slug:** `relais-valcalepio-gandosso`
- **città:** Gandosso
- **indirizzo:** Via Fontanile, 7, 24060 Gandosso BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-valcalepio-gandosso
- **sito:** https://relaisvalcalepio.com/
- **Google Maps:** https://maps.google.com/?cid=7330852767559014596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-valcalepio-gandosso.it.html

### 9. A-MURI b&b
- **id:** `f66a9990-6d09-48e9-8cee-ebcec6b24485`
- **source:** onboarding
- **slug:** `a-muri-b-b-gangi`
- **città:** Gangi
- **indirizzo:** Via Termini F. Paolo, 23, 90024 Gangi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-muri-b-b-gangi
- **sito:** http://www.a-muri.com/
- **Google Maps:** https://maps.google.com/?cid=16708878780374127569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-muri-b-b-gangi.it.html

### 10. Agriturismo Capuano
- **id:** `73e0df00-b6d3-4273-8170-470f860987b6`
- **source:** onboarding
- **slug:** `agriturismo-capuano-gangi`
- **città:** Gangi
- **indirizzo:** Ctr. Capuano, 90024 Gangi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-capuano-gangi
- **sito:** http://www.agriturismocapuano.com/
- **Google Maps:** https://maps.google.com/?cid=17740120003005944864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-capuano-gangi.it.html

### 11. B&B il Galletto r…
- **id:** `bacca9b8-72cf-4630-a4b7-345fa4c7fc20`
- **source:** onboarding
- **slug:** `b-b-il-galletto-r-gangi`
- **città:** Gangi
- **indirizzo:** Via Rocca Castello, 13, 90024 Gangi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-galletto-r-gangi
- **sito:** https://il-galletto-r.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=16707980064213227233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-galletto-r-gangi.it.html

### 12. Bed and Breakfast "Del corso"
- **id:** `2c7d1f1f-2eba-4b32-aca7-5f8842435ec6`
- **source:** onboarding
- **slug:** `bed-and-breakfast-del-corso-gangi`
- **città:** Gangi
- **indirizzo:** C.so Umberto Ⅰ, 1, 90024 Gangi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-del-corso-gangi
- **sito:** http://www.bebdelcorsogangi.it/
- **Google Maps:** https://maps.google.com/?cid=13765914853936566843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-del-corso-gangi.it.html

### 13. Casale Villa Rainò
- **id:** `ad9ff2d0-f721-49ac-adf6-819a11f193ab`
- **source:** onboarding
- **slug:** `casale-villa-raino-gangi`
- **città:** Gangi
- **indirizzo:** Contrada, SC Rainò, 90024 Gangi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-villa-raino-gangi
- **sito:** http://www.villaraino.it/
- **Google Maps:** https://maps.google.com/?cid=14179718546656483565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-villa-raino-gangi.it.html

### 14. Hotel Miramonti
- **id:** `bf631755-5699-4cd5-ba23-7083ed8aca23`
- **source:** onboarding
- **slug:** `hotel-miramonti-gangi`
- **città:** Gangi
- **indirizzo:** Via Nazionale, 19, 90024 Gangi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-gangi
- **sito:** http://www.hotelmiramontisicily.com/
- **Google Maps:** https://maps.google.com/?cid=1524653187661587129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-gangi.it.html

### 15. Santa Lucia B&B
- **id:** `557b28e8-d08b-4b11-9806-145838c96ec3`
- **source:** onboarding
- **slug:** `santa-lucia-b-b-gangi`
- **città:** Gangi
- **indirizzo:** Via S. Lucia, 5, 90024 Gangi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santa-lucia-b-b-gangi
- **sito:** http://www.bebsantaluciagangi.it/
- **Google Maps:** https://maps.google.com/?cid=16785873854576651566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santa-lucia-b-b-gangi.it.html

### 16. Agriturismo Casa Castellini
- **id:** `c2c21cd5-3b82-4ef1-83a0-28384b485a90`
- **source:** onboarding
- **slug:** `agriturismo-casa-castellini-garbagna`
- **città:** Garbagna
- **indirizzo:** Frazione Ca' dei, Frazione Cà Castellini, 2, 15050 Garbagna AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-castellini-garbagna
- **sito:** http://www.casacastellini.it/
- **Google Maps:** https://maps.google.com/?cid=10328491462360967850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-castellini-garbagna.it.html

### 17. B&B Il Podestà
- **id:** `794abe11-73b3-4fe4-a622-3333794ef0d9`
- **source:** onboarding
- **slug:** `b-b-il-podesta-garbagna`
- **città:** Garbagna
- **indirizzo:** Via Gatti, 16, Via Gatti, 14, 15050 Garbagna AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-podesta-garbagna
- **sito:** http://ilpodestà.it/
- **Google Maps:** https://maps.google.com/?cid=16659878757306189505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-podesta-garbagna.it.html

### 18. B&B La Casa dei Mimirs
- **id:** `82cefbb0-1a30-44c9-a1c1-4f32a2fbdfa0`
- **source:** onboarding
- **slug:** `b-b-la-casa-dei-mimirs-garbagna`
- **città:** Garbagna
- **indirizzo:** Frazione San Vito 3, 15050 Garbagna AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-dei-mimirs-garbagna
- **sito:** http://www.lacasadeimimirs.com/
- **Google Maps:** https://maps.google.com/?cid=16896791045787445798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-dei-mimirs-garbagna.it.html

### 19. B&B Ponte del Tonno
- **id:** `eab38d5d-f3d5-4c18-949c-f81fca9bc4a5`
- **source:** onboarding
- **slug:** `b-b-ponte-del-tonno-garbagna`
- **città:** Garbagna
- **indirizzo:** Via 14 Marzo, 70, 15050 Garbagna AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ponte-del-tonno-garbagna
- **sito:** http://www.pontedeltonno.it/
- **Google Maps:** https://maps.google.com/?cid=2567211946045265266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ponte-del-tonno-garbagna.it.html

### 20. Casagialla89
- **id:** `2a26123c-244a-41f8-8122-22911fa6f39a`
- **source:** onboarding
- **slug:** `casagialla89-garbagnate-milanese`
- **città:** Garbagnate Milanese
- **indirizzo:** Via Peloritana, 93, 20024 Garbagnate Milanese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casagialla89-garbagnate-milanese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10897089332528004152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casagialla89-garbagnate-milanese.it.html

### 21. Pensione Paradiso
- **id:** `071a437f-d900-4d97-bae6-48e0ef870628`
- **source:** onboarding
- **slug:** `pensione-paradiso-bovisio-masciago`
- **città:** Garbagnate Milanese
- **indirizzo:** Via Magenta, 13, 20024 Garbagnate Milanese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-paradiso-bovisio-masciago
- **sito:** http://www.pensioneparadiso.com/
- **Google Maps:** https://maps.google.com/?cid=2440101944004419248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-paradiso-bovisio-masciago.it.html

### 22. Virginia Palace Hotel
- **id:** `e22d53f8-9f5f-4fcf-97e2-56d4e8c0ba54`
- **source:** onboarding
- **slug:** `virginia-palace-hotel-caronno-pertusella`
- **città:** Garbagnate Milanese
- **indirizzo:** Via Monte Nero, 127, 20024 Garbagnate Milanese MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/virginia-palace-hotel-caronno-pertusella
- **sito:** http://www.virginiapalace.it/
- **Google Maps:** https://maps.google.com/?cid=1272536654414021342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/virginia-palace-hotel-caronno-pertusella.it.html

### 23. HSM - Hotel San Martino
- **id:** `42491b33-8140-470c-b41a-3c4d4bdb6f7c`
- **source:** onboarding
- **slug:** `hsm-hotel-san-martino-garbagnate-monastero`
- **città:** Garbagnate Monastero
- **indirizzo:** Via Europa, 4, 23846 Garbagnate Monastero LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hsm-hotel-san-martino-garbagnate-monastero
- **sito:** https://www.hotelsmartino.it/
- **Google Maps:** https://maps.google.com/?cid=5147281015113881023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hsm-hotel-san-martino-garbagnate-monastero.it.html

### 24. Amaris Hotel - feeling Lake Garda
- **id:** `f4ca368d-db96-4d35-b10f-99490b0bc767`
- **source:** onboarding
- **slug:** `amaris-hotel-feeling-lake-garda-garda`
- **città:** Garda
- **indirizzo:** Via della Pace, 18, 37016 Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amaris-hotel-feeling-lake-garda-garda
- **sito:** http://www.amarishotel.it/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=5226443563195463312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amaris-hotel-feeling-lake-garda-garda.it.html

### 25. Hotel Gabbiano by Double Hospitality
- **id:** `bf4b7064-d5e9-42b8-9f40-4b6125abe5b3`
- **source:** onboarding
- **slug:** `hotel-gabbiano-by-double-hospitality-garda`
- **città:** Garda
- **indirizzo:** Via dei Cipressi, 24, 37016 Garda VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gabbiano-by-double-hospitality-garda
- **sito:** https://www.gabbianohotelgarda.com/
- **Google Maps:** https://maps.google.com/?cid=377536335175733897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gabbiano-by-double-hospitality-garda.it.html

### 26. Hotel Atelier Gardone Riviera & Beach
- **id:** `c9209985-85a3-4909-ae48-ed03d86886bb`
- **source:** onboarding
- **slug:** `hotel-atelier-gardone-riviera-beach-gardone-riviera`
- **città:** Gardone Riviera
- **indirizzo:** Corso Giuseppe Zanardelli, 28, 25083 Gardone Riviera BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-atelier-gardone-riviera-beach-gardone-riviera
- **sito:** https://www.hotelateliergardoneriviera.it/
- **Google Maps:** https://maps.google.com/?cid=10114140572357605933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-atelier-gardone-riviera-beach-gardone-riviera.it.html

### 27. hotel colomber
- **id:** `7d88339a-75c2-4b12-a17f-840cbfb20e5d`
- **source:** onboarding
- **slug:** `hotel-colomber-gardone-riviera`
- **città:** Gardone Riviera
- **indirizzo:** Via Val di Sur, 111, 25083 Gardone Riviera BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-colomber-gardone-riviera
- **sito:** http://www.colomber.com/
- **Google Maps:** https://maps.google.com/?cid=5040999643121082466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-colomber-gardone-riviera.it.html

### 28. Albergo Milena
- **id:** `08682d3b-181e-44f8-8b72-63acc6ee877d`
- **source:** onboarding
- **slug:** `albergo-milena-gardone-val-trompia`
- **città:** Gardone Val Trompia
- **indirizzo:** Via S. Giovanni Bosco, 14, 25063 Gardone Val Trompia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-milena-gardone-val-trompia
- **sito:** http://www.albergomilena.net/
- **Google Maps:** https://maps.google.com/?cid=12581422595750392977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-milena-gardone-val-trompia.it.html

### 29. Antico Convento
- **id:** `e4a34dfb-e4da-48db-aa0f-ea0d26324070`
- **source:** onboarding
- **slug:** `antico-convento-garessio`
- **città:** Garessio
- **indirizzo:** Frazione Mindino, 4, 12075 Garessio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-convento-garessio
- **sito:** http://www.antico-convento.it/
- **Google Maps:** https://maps.google.com/?cid=4754739445063616577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-convento-garessio.it.html

### 30. Ca-Jo Bed and Breakfast
- **id:** `96b4427d-0d28-4204-8907-66cb442fbf3f`
- **source:** onboarding
- **slug:** `ca-jo-bed-and-breakfast-garessio`
- **città:** Garessio
- **indirizzo:** Sarezzo frazione Cappello, 23, 12075 Garessio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-jo-bed-and-breakfast-garessio
- **sito:** https://ca-jo-bed-and-breakfast.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=13015880246541007600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-jo-bed-and-breakfast-garessio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

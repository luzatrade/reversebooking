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

## Batch 555 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel California
- **id:** `b3b7b68c-3ad7-45f7-806d-6dbf5dc4d4d5`
- **source:** onboarding
- **slug:** `hotel-california-roma`
- **città:** Roma
- **indirizzo:** V. Principe Amedeo, 39, 00185 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-california-roma
- **sito:** https://www.hotelcaliforniaroma.it/
- **Google Maps:** https://maps.google.com/?cid=15336446896964476088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-california-roma.it.html

### 2. Hotel Camelia Roma
- **id:** `0bb3db70-c67b-4fc8-898e-ead46442e447`
- **source:** onboarding
- **slug:** `hotel-camelia-roma-roma`
- **città:** Roma
- **indirizzo:** Via Goito, 36, 00185 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-camelia-roma-roma
- **sito:** http://www.hotelcameliaroma.com/
- **Google Maps:** https://maps.google.com/?cid=16122088925548787385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-camelia-roma-roma.it.html

### 3. Hotel Caravaggio
- **id:** `6c5c20af-b17e-4e0c-9048-90a1d2f63b70`
- **source:** onboarding
- **slug:** `hotel-caravaggio-caravaggio`
- **città:** Roma
- **indirizzo:** Via Palermo, 75, 00184 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-caravaggio-caravaggio
- **sito:** http://www.hotelcaravaggiorome.com/
- **Google Maps:** https://maps.google.com/?cid=5460064731470868533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-caravaggio-caravaggio.it.html

### 4. Hotel Cassia
- **id:** `90122638-7190-4df4-999e-55421885232e`
- **source:** onboarding
- **slug:** `hotel-cassia-roma`
- **città:** Roma
- **indirizzo:** Via Cassia, 1736, 00123 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cassia-roma
- **sito:** https://www.hotelcassia.com/
- **Google Maps:** https://maps.google.com/?cid=14884384541899601420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cassia-roma.it.html

### 5. Hotel Centro Cavour Roma
- **id:** `d3561eaf-55e1-4db9-9c0f-e747c74b0c77`
- **source:** onboarding
- **slug:** `hotel-centro-cavour-roma-roma`
- **città:** Roma
- **indirizzo:** Via Cavour, 237, 00184 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centro-cavour-roma-roma
- **sito:** http://www.hotelcentrocavour.it/
- **Google Maps:** https://maps.google.com/?cid=9827067233218246933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centro-cavour-roma-roma.it.html

### 6. Hotel Colosseum
- **id:** `04a90186-5b86-4db7-86f0-e0a1c3b3ea46`
- **source:** onboarding
- **slug:** `hotel-colosseum-roma`
- **città:** Roma
- **indirizzo:** Via Sforza, 10, 00184 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-colosseum-roma
- **sito:** https://www.hotelcolosseum.com/
- **Google Maps:** https://maps.google.com/?cid=14154616045760959396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-colosseum-roma.it.html

### 7. Hotel de Russie
- **id:** `12060dd7-3997-49c8-adcd-20b45c9c71ca`
- **source:** onboarding
- **slug:** `hotel-de-russie-rome`
- **città:** Roma
- **indirizzo:** Via del Babuino, 9, 00187 Roma (RM), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-de-russie-rome
- **sito:** https://www.roccofortehotels.com/hotels-and-resorts/hotel-de-russie/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Hotel%20de%20Russie%2041.909722%2012.477222
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-de-russie-rome.it.html

### 8. Hotel Eden
- **id:** `c387bb54-8750-46fd-8bd3-8f27e8dcfc4c`
- **source:** onboarding
- **slug:** `hotel-eden-rome`
- **città:** Roma
- **indirizzo:** Via Ludovisi, 49, 00187 Roma (RM), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-rome
- **sito:** https://www.dorchestercollection.com/rome/hotel-eden
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Hotel%20Eden%2041.906944%2012.487778
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-rome.it.html

### 9. Hotel Giolli Nazionale
- **id:** `a62abb9c-b016-47d0-8ba7-6972fd5ad65c`
- **source:** onboarding
- **slug:** `hotel-giolli-nazionale-roma`
- **città:** Roma
- **indirizzo:** Via Nazionale, 69, 00184 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giolli-nazionale-roma
- **sito:** https://www.hotelgiolli.it/?utm_source=google&utm_medium=organic&utm_campaign=gmb
- **Google Maps:** https://maps.google.com/?cid=3258749144078491821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giolli-nazionale-roma.it.html

### 10. Hotel Hassler Roma
- **id:** `3723aabc-2c47-49cb-bdf4-a8e7fee53328`
- **source:** onboarding
- **slug:** `hotel-hassler-roma`
- **città:** Roma
- **indirizzo:** Piazza Trinità dei Monti 6, 00187 Roma (RM), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-hassler-roma
- **sito:** https://www.hotelhassler.com
- **Google Maps:** https://www.google.com/maps/place/?q=place_id:ChIJ1-O7oN5gLxMR2-L_3e5h7iM
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-hassler-roma.it.html

### 11. Hotel Impero
- **id:** `72f22e8b-8a60-46e8-aaef-e5fcb2218fd9`
- **source:** onboarding
- **slug:** `hotel-impero-roma`
- **città:** Roma
- **indirizzo:** Via del Viminale, 19, 00184 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-impero-roma
- **sito:** https://www.hotelimperorome.com/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=8141271411821328030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-impero-roma.it.html

### 12. Hotel Nord Nuova Roma
- **id:** `64e1ba7c-1490-4b21-a2dc-1d9e6b274828`
- **source:** onboarding
- **slug:** `hotel-nord-nuova-roma-roma`
- **città:** Roma
- **indirizzo:** Via Giovanni Amendola, 3, 00185 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nord-nuova-roma-roma
- **sito:** https://www.hotelnordnuovaroma.it/
- **Google Maps:** https://maps.google.com/?cid=5784492951822236023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nord-nuova-roma-roma.it.html

### 13. Hotel Riesco
- **id:** `430a569f-71fe-44b2-9231-1d077e1901bf`
- **source:** onboarding
- **slug:** `hotel-riesco-roma`
- **città:** Roma
- **indirizzo:** Via della Stazione di Cesano, 340, 00123 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riesco-roma
- **sito:** https://www.hotelriesco.it/
- **Google Maps:** https://maps.google.com/?cid=4033349315489213866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riesco-roma.it.html

### 14. Hotel Star
- **id:** `92342957-4100-4488-9a3f-b292487debaf`
- **source:** onboarding
- **slug:** `hotel-star-roma`
- **città:** Roma
- **indirizzo:** Via Salaria, 2165, 00138 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-star-roma
- **sito:** https://www.hotelstarroma.it/
- **Google Maps:** https://maps.google.com/?cid=4189632414233324825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-star-roma.it.html

### 15. Hotel Viminale Roma | BZAR hotels
- **id:** `2d419590-f6a0-499c-8e11-774931d85381`
- **source:** onboarding
- **slug:** `hotel-viminale-roma-bzar-hotels-roma`
- **città:** Roma
- **indirizzo:** Via Cesare Balbo, 31, 00184 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-viminale-roma-bzar-hotels-roma
- **sito:** https://www.hotelviminalerome.com/
- **Google Maps:** https://maps.google.com/?cid=15622906212994451215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-viminale-roma-bzar-hotels-roma.it.html

### 16. Il Corso Comfort Rooms
- **id:** `da16c4ac-d754-420f-a68c-cf5832cdba70`
- **source:** onboarding
- **slug:** `il-corso-comfort-rooms-roma`
- **città:** Roma
- **indirizzo:** Via della Fontanella, 4, 00187 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-corso-comfort-rooms-roma
- **sito:** http://www.ilcorsobedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=13686256244677685376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-corso-comfort-rooms-roma.it.html

### 17. Inn Rome Rooms & Suites
- **id:** `00e66a4d-1b82-44dc-87e2-db51d5050280`
- **source:** onboarding
- **slug:** `inn-rome-rooms-suites-roma`
- **città:** Roma
- **indirizzo:** Corso Vittorio Emanuele II, 251, 00186 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/inn-rome-rooms-suites-roma
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15081872580327154727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/inn-rome-rooms-suites-roma.it.html

### 18. iQ Hotel Roma
- **id:** `698d2b31-131f-4a66-89dc-423566977135`
- **source:** onboarding
- **slug:** `iq-hotel-roma-roma`
- **città:** Roma
- **indirizzo:** Via Firenze, 8, 00184 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/iq-hotel-roma-roma
- **sito:** https://www.iqhotelroma.it/it?utm_source=google&utm_medium=organic&utm_campaign=gmb_profile
- **Google Maps:** https://maps.google.com/?cid=14181336936910865905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/iq-hotel-roma-roma.it.html

### 19. PALMA RESIDENCE, Budget hotel in Heart of Rome, Italy
- **id:** `d99af805-233f-4177-ad64-2d35d451e09d`
- **source:** onboarding
- **slug:** `palma-residence-budget-hotel-in-heart-of-rome-it-roma`
- **città:** Roma
- **indirizzo:** Via Varese, 5, 00185 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palma-residence-budget-hotel-in-heart-of-rome-it-roma
- **sito:** https://www.booking.com/hotel/it/palma-residence.it.html?aid=376372;label=bdot-8zM%2A1UYzp214U4LNHF72dwS267778030954%3Apl%3Ata%3Ap1%3Ap22.563.000%3Aac%3Aap%3Aneg%3Afi%3Atikwd-334108349%3Alp1008736%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YVcLb15uXY9drDRMbmnr9EE;sid=9cf62ee9a4417a58fc39d13d44941fa2;all_sr_blocks=1428506_95138839_0_0_0;checkin=2022-01-13;checkout=2022-01-16;dest_id=14285;dest_type=hotel;dist=0;group_adults=2;group_children=0;hapos=1;highlighted_blocks=1428506_95138839_0_0_0;hpos=1;matching_block_id=1428506_95138839_0_0_0;no_rooms=1;req_adults=2;req_children=0;room1=A%2CA;sb_price_type=total;sr_order=popularity;sr_pri_blocks=1428506_95138839_0_0_0__11306;srepoch=1641657413;srpvid=055b701fdfe70146;type=total;ucfs=1&#hotelTmpl
- **Google Maps:** https://maps.google.com/?cid=16977181794231634961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palma-residence-budget-hotel-in-heart-of-rome-it-roma.it.html

### 20. Residenza Pantaleo Bed & Breakfast Roma
- **id:** `8d859996-9548-4d86-bf15-570cad2c6d5a`
- **source:** onboarding
- **slug:** `residenza-pantaleo-bed-breakfast-roma-roma`
- **città:** Roma
- **indirizzo:** Piazza di S. Pantaleo, 3, 00186 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-pantaleo-bed-breakfast-roma-roma
- **sito:** https://www.residenzapantaleo.com/
- **Google Maps:** https://maps.google.com/?cid=2396035849793990109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-pantaleo-bed-breakfast-roma-roma.it.html

### 21. River Palace Hotel
- **id:** `0461a2a4-6551-4dac-8268-fba5a0708618`
- **source:** onboarding
- **slug:** `river-palace-hotel-roma`
- **città:** Roma
- **indirizzo:** Via Flaminia, 33, 00196 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/river-palace-hotel-roma
- **sito:** https://www.riverpalacehotel.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=7639458433277697077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/river-palace-hotel-roma.it.html

### 22. Rome Cavalieri, A Waldorf Astoria Hotel
- **id:** `a28a10c4-7a08-431e-a3a2-2259bf3932c3`
- **source:** onboarding
- **slug:** `rome-cavalieri-a-waldorf-astoria-hotel-roma`
- **città:** Roma
- **indirizzo:** Via Alberto Cadlolo 101, 00136 Roma (RM), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rome-cavalieri-a-waldorf-astoria-hotel-roma
- **sito:** https://www.hilton.com/en/hotels/romhiwa-rome-cavalieri/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Rome%20Cavalieri%2C%20A%20Waldorf%20Astoria%20Hotel%20Via%20Alberto%20Cadlolo%20101%2C%2000136%20Roma%20(RM)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rome-cavalieri-a-waldorf-astoria-hotel-roma.it.html

### 23. Soggiorno Angelus
- **id:** `da8bd55b-3de1-4d62-a897-5cca9d3c855f`
- **source:** onboarding
- **slug:** `soggiorno-angelus-roma`
- **città:** Roma
- **indirizzo:** Via del Boschetto, 13, 00184 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/soggiorno-angelus-roma
- **sito:** http://www.angelusbb.com/italiano/
- **Google Maps:** https://maps.google.com/?cid=144764111632233584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/soggiorno-angelus-roma.it.html

### 24. Sole
- **id:** `74386886-886e-4ccb-aaa7-6f5dcfab8ad8`
- **source:** onboarding
- **slug:** `sole-roma`
- **città:** Roma
- **indirizzo:** Via dell'Alloro, 9/15, 00172 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sole-roma
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17307803008448435330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sole-roma.it.html

### 25. Sole e Luna
- **id:** `162e73dc-0800-4100-bd35-4b1dcb8a5559`
- **source:** onboarding
- **slug:** `sole-e-luna-roma`
- **città:** Roma
- **indirizzo:** Via Merulana, 117, 00185 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sole-e-luna-roma
- **sito:** https://www.soleelunaroma.com/
- **Google Maps:** https://maps.google.com/?cid=2540280352670875973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sole-e-luna-roma.it.html

### 26. Sophie Terrace Hotel
- **id:** `6a92fae5-a047-4762-9988-9e4d38deb176`
- **source:** onboarding
- **slug:** `sophie-terrace-hotel-roma`
- **città:** Roma
- **indirizzo:** V. Principe Amedeo, 6, 00185 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sophie-terrace-hotel-roma
- **sito:** https://www.sophieterracehotel.com/
- **Google Maps:** https://maps.google.com/?cid=4769206802552324843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sophie-terrace-hotel-roma.it.html

### 27. Sweet Home Hotel
- **id:** `26cbc8d8-0a8e-4ce9-93db-75414d56c33a`
- **source:** onboarding
- **slug:** `sweet-home-hotel-roma`
- **città:** Roma
- **indirizzo:** V. Principe Amedeo, 47, 00185 Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sweet-home-hotel-roma
- **sito:** https://www.hotelsweethome.website/
- **Google Maps:** https://maps.google.com/?cid=13040777860920953412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sweet-home-hotel-roma.it.html

### 28. The Center of Rome Bed and Breakfast
- **id:** `44da802b-2e4b-47fd-8c69-74c75bf1baf8`
- **source:** onboarding
- **slug:** `the-center-of-rome-bed-and-breakfast-roma`
- **città:** Roma
- **indirizzo:** Via Cola di Rienzo, 212, 00192 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-center-of-rome-bed-and-breakfast-roma
- **sito:** http://www.thecenterofromebeb.it/
- **Google Maps:** https://maps.google.com/?cid=3166890917435012107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-center-of-rome-bed-and-breakfast-roma.it.html

### 29. The St. Regis Rome
- **id:** `4477438e-40e4-4016-b3b5-583ae9eb6350`
- **source:** onboarding
- **slug:** `the-st-regis-rome`
- **città:** Roma
- **indirizzo:** Via Vittorio Emanuele Orlando, 3, 00185 Roma (RM), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-st-regis-rome
- **sito:** https://www.marriott.com/en-us/hotels/romxr-the-st-regis-rome/overview/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=The%20St.%20Regis%20Rome%2041.903333%2012.494444
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-st-regis-rome.it.html

### 30. Via Del Corso Home Roma - Boutique Guest House
- **id:** `20935cd3-a86e-4efa-9cef-b3925069dfaa`
- **source:** onboarding
- **slug:** `via-del-corso-home-roma-boutique-guest-house-roma`
- **città:** Roma
- **indirizzo:** Via del Corso, 277, 00187 Roma RM, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-del-corso-home-roma-boutique-guest-house-roma
- **sito:** http://www.viadelcorsohomeroma.com/
- **Google Maps:** https://maps.google.com/?cid=4515551495725313517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-del-corso-home-roma-boutique-guest-house-roma.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

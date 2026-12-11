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

## Batch 652 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel des Roses
- **id:** `9c9af381-6efa-46c5-b751-75172b82f4b4`
- **source:** onboarding
- **slug:** `hotel-des-roses-villeneuve`
- **città:** Villeneuve
- **indirizzo:** Frazione Trepont, 10, 11018 Villeneuve AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-des-roses-villeneuve
- **sito:** http://www.hoteldesroses.it/
- **Google Maps:** https://maps.google.com/?cid=17611381247104104846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-des-roses-villeneuve.it.html

### 2. Hotel Restaurant Valdotain
- **id:** `9a5c3c18-d732-42b2-9341-9678deed1338`
- **source:** onboarding
- **slug:** `hotel-restaurant-valdotain-villeneuve`
- **città:** Villeneuve
- **indirizzo:** Piazza Assunzione, 6/7, 11018 Villeneuve AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-restaurant-valdotain-villeneuve
- **sito:** http://www.valdotain.it/
- **Google Maps:** https://maps.google.com/?cid=8902313448404806195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-restaurant-valdotain-villeneuve.it.html

### 3. Albergo del Lago
- **id:** `60afd387-b10c-4bb8-b74e-dbf1e661e736`
- **source:** onboarding
- **slug:** `albergo-del-lago-villetta-barrea`
- **città:** Villetta Barrea
- **indirizzo:** Via Del Lago, 16, 67030 Villetta Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-del-lago-villetta-barrea
- **sito:** http://www.albergodellago.com/
- **Google Maps:** https://maps.google.com/?cid=9096620970948629108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-del-lago-villetta-barrea.it.html

### 4. Albergo Ristorante Il Pescatore
- **id:** `95b4ac13-c5d9-4b44-8383-02ce2f776a81`
- **source:** onboarding
- **slug:** `albergo-ristorante-il-pescatore-villetta-barrea`
- **città:** Villetta Barrea
- **indirizzo:** Via Roma, 80, 67030 Villetta Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-il-pescatore-villetta-barrea
- **sito:** http://www.albergoilpescatore.it/
- **Google Maps:** https://maps.google.com/?cid=137979939909523765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-il-pescatore-villetta-barrea.it.html

### 5. Art Hotel Villetta Barrea
- **id:** `05c8e8ba-e958-4516-90d9-38a65d14e435`
- **source:** onboarding
- **slug:** `art-hotel-villetta-barrea-villetta-barrea`
- **città:** Villetta Barrea
- **indirizzo:** Via Scanno, 13, 67030 Villetta Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/art-hotel-villetta-barrea-villetta-barrea
- **sito:** http://www.arthotelvillettabarrea.it/
- **Google Maps:** https://maps.google.com/?cid=14399809752392878681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/art-hotel-villetta-barrea-villetta-barrea.it.html

### 6. B&B Il Rifugio Nel Parco
- **id:** `c8559c3a-5564-4c63-9e97-4b6e8e631630`
- **source:** onboarding
- **slug:** `b-b-il-rifugio-nel-parco-villetta-barrea`
- **città:** Villetta Barrea
- **indirizzo:** Via Benedetto Virgilio, 67030 Villetta Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-rifugio-nel-parco-villetta-barrea
- **sito:** https://www.ilrifugionelparco.it/
- **Google Maps:** https://maps.google.com/?cid=7760307256361270178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-rifugio-nel-parco-villetta-barrea.it.html

### 7. Bed & Breakfast "De Contra"
- **id:** `25e7186f-37e4-4deb-aaf3-e94e76ed46fd`
- **source:** onboarding
- **slug:** `bed-breakfast-de-contra-villetta-barrea`
- **città:** Villetta Barrea
- **indirizzo:** Via Benedetto Virgilio, 21, 67030 Villetta Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-de-contra-villetta-barrea
- **sito:** http://www.bbdecontra.com/
- **Google Maps:** https://maps.google.com/?cid=3549656962352008430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-de-contra-villetta-barrea.it.html

### 8. Da Nonna Li bed & breakfast
- **id:** `4e6a49c6-0e54-4d22-b681-db50ce180851`
- **source:** onboarding
- **slug:** `da-nonna-li-bed-breakfast-villetta-barrea`
- **città:** Villetta Barrea
- **indirizzo:** Via Valle Sant'Angelo, 66, 67030 Villetta Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-nonna-li-bed-breakfast-villetta-barrea
- **sito:** http://www.danonnali.com/
- **Google Maps:** https://maps.google.com/?cid=908629108420451022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-nonna-li-bed-breakfast-villetta-barrea.it.html

### 9. Hotel degli Olmi
- **id:** `5aecc493-958a-4b95-b753-62983682eecd`
- **source:** onboarding
- **slug:** `hotel-degli-olmi-villetta-barrea`
- **città:** Villetta Barrea
- **indirizzo:** Via Fossato, 33, 67030 Villetta Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-degli-olmi-villetta-barrea
- **sito:** http://www.hotel-olmi.it/
- **Google Maps:** https://maps.google.com/?cid=2961546151648779163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-degli-olmi-villetta-barrea.it.html

### 10. Vecchio Pescatore
- **id:** `4b726660-ea3c-4556-b693-0dc6576322ca`
- **source:** onboarding
- **slug:** `vecchio-pescatore-villetta-barrea`
- **città:** Villetta Barrea
- **indirizzo:** Via Benedetto Virgilio, 187, 67030 Villetta Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vecchio-pescatore-villetta-barrea
- **sito:** http://www.ilvecchiopescatore.net/
- **Google Maps:** https://maps.google.com/?cid=12125791600324951650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vecchio-pescatore-villetta-barrea.it.html

### 11. B&B La Fenice sul Lago
- **id:** `f0fa8a8a-6819-4b29-a036-2c37f02c6720`
- **source:** onboarding
- **slug:** `b-b-la-fenice-sul-lago-villongo`
- **città:** Villongo
- **indirizzo:** Via Gaetano Donizetti, 21, 24060 Villongo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-fenice-sul-lago-villongo
- **sito:** http://www.lafenicesullago.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=17905306325980046591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-fenice-sul-lago-villongo.it.html

### 12. B&B Margherita
- **id:** `34df9d54-592c-46a6-a8c1-7961b46dba30`
- **source:** onboarding
- **slug:** `b-b-margherita-villongo`
- **città:** Villongo
- **indirizzo:** Via Marcello Candia, 6, 24060 Villongo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-margherita-villongo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1748467500105924700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-margherita-villongo.it.html

### 13. B&B Videtti
- **id:** `ebf950e7-f4f8-4dd3-a781-b4d011d5a8b1`
- **source:** onboarding
- **slug:** `b-b-videtti-villongo`
- **città:** Villongo
- **indirizzo:** Via Tasso T., 11, 24060 Villongo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-videtti-villongo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5627989978583592222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-videtti-villongo.it.html

### 14. Hotel Piccolo Principe
- **id:** `62154cca-1b24-499e-badf-ff211f86e459`
- **source:** onboarding
- **slug:** `hotel-piccolo-principe-villongo`
- **città:** Villongo
- **indirizzo:** Via Gennaro Sora, 2, 24060 Villongo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-piccolo-principe-villongo
- **sito:** https://www.hotelpiccoloprincipe.it/
- **Google Maps:** https://maps.google.com/?cid=701496241345293132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-piccolo-principe-villongo.it.html

### 15. Resort Podere Castel Merlo
- **id:** `809e3464-15f3-4d53-b107-7eeac2eb11c6`
- **source:** onboarding
- **slug:** `resort-podere-castel-merlo-villongo`
- **città:** Villongo
- **indirizzo:** Via G. Verdi, 6, 24060 Villongo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-podere-castel-merlo-villongo
- **sito:** http://www.poderecastelmerlo.com/
- **Google Maps:** https://maps.google.com/?cid=8214557807101405007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-podere-castel-merlo-villongo.it.html

### 16. Hotel Due Ragni & Ristorante
- **id:** `e8e333ea-ab9a-4073-8f82-cacae7adaa54`
- **source:** onboarding
- **slug:** `hotel-due-ragni-ristorante-villorba`
- **città:** Villorba
- **indirizzo:** Viale G. G. Felissent, 9, 31020 Villorba TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-due-ragni-ristorante-villorba
- **sito:** https://www.dueragni.it/
- **Google Maps:** https://maps.google.com/?cid=14493426175217433391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-due-ragni-ristorante-villorba.it.html

### 17. UNA Hotels Le Terrazze Treviso · Hotel & Residence
- **id:** `36d01d8e-c9bd-4e3e-add3-ec41c0153737`
- **source:** onboarding
- **slug:** `una-hotels-le-terrazze-treviso-hotel-residence-villorba`
- **città:** Villorba
- **indirizzo:** V. Roma, 72/A-B, 31020 Villorba TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/una-hotels-le-terrazze-treviso-hotel-residence-villorba
- **sito:** http://leterrazzehr.it/
- **Google Maps:** https://maps.google.com/?cid=10264626767004492099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/una-hotels-le-terrazze-treviso-hotel-residence-villorba.it.html

### 18. Cosmo Hotel Torri
- **id:** `c116b129-f2da-4a3e-87e0-5aabd69ddac8`
- **source:** onboarding
- **slug:** `cosmo-hotel-torri-vimercate`
- **città:** Vimercate
- **indirizzo:** Via Torri Bianche, 4, 20871 Vimercate MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cosmo-hotel-torri-vimercate
- **sito:** https://www.cosmohoteltorri.it/
- **Google Maps:** https://maps.google.com/?cid=12313654536617200151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cosmo-hotel-torri-vimercate.it.html

### 19. Energy Park Hotel
- **id:** `c5d8e5fd-5283-4c50-80df-eccd6f0d8789`
- **source:** onboarding
- **slug:** `energy-park-hotel-vimercate`
- **città:** Vimercate
- **indirizzo:** Via Trento, 32, 20871 Vimercate MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/energy-park-hotel-vimercate
- **sito:** https://www.energyparkhotel.it/
- **Google Maps:** https://maps.google.com/?cid=14330111614508335867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/energy-park-hotel-vimercate.it.html

### 20. La Casa di Arianna B&B
- **id:** `e66b6dda-9a89-4f58-8775-59d5561109bd`
- **source:** onboarding
- **slug:** `la-casa-di-arianna-b-b-vimercate`
- **città:** Vimercate
- **indirizzo:** Via Burago, 25, 20871 Vimercate MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-arianna-b-b-vimercate
- **sito:** https://soggiornoavimercate.it/
- **Google Maps:** https://maps.google.com/?cid=14544356276260181329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-arianna-b-b-vimercate.it.html

### 21. OverMotel
- **id:** `04317780-3b78-49fd-a5e0-246baab58697`
- **source:** onboarding
- **slug:** `overmotel-vimercate`
- **città:** Vimercate
- **indirizzo:** Via Rossino, 3, 20871 Vimercate MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/overmotel-vimercate
- **sito:** http://www.overmotel.com/
- **Google Maps:** https://maps.google.com/?cid=2362297370607956170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/overmotel-vimercate.it.html

### 22. Privilege Apartments
- **id:** `3490de2a-50b7-4ca7-8716-bdea29d18190`
- **source:** onboarding
- **slug:** `privilege-apartments-vimercate`
- **città:** Vimercate
- **indirizzo:** Via Rossino, 3, 20871 Vimercate MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/privilege-apartments-vimercate
- **sito:** https://www.privilegeapartments.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=8812992116602743674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/privilege-apartments-vimercate.it.html

### 23. B&B IL GUFO 42
- **id:** `79327599-0e7c-4556-8717-23787041c887`
- **source:** onboarding
- **slug:** `b-b-il-gufo-42-caponago`
- **città:** Vimodrone
- **indirizzo:** Via Giacomo Leopardi, 42, 20055 Vimodrone MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-gufo-42-caponago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11142140362960000882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-gufo-42-caponago.it.html

### 24. Hotel Arcobaleno
- **id:** `ea4fdb90-0834-4d35-bb5d-b4e76803bda7`
- **source:** onboarding
- **slug:** `hotel-arcobaleno-vimodrone`
- **città:** Vimodrone
- **indirizzo:** Via Giuseppe di Vittorio, 5, 20055 Vimodrone MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-arcobaleno-vimodrone
- **sito:** http://hotel-arcobaleno.it/
- **Google Maps:** https://maps.google.com/?cid=17857046444827248267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-arcobaleno-vimodrone.it.html

### 25. Albergo Nasi
- **id:** `c4120f5f-a639-4918-bb3a-3fc3a7430dac`
- **source:** onboarding
- **slug:** `albergo-nasi-vinadio`
- **città:** Vinadio
- **indirizzo:** Via Maestra, 35, 12010 Vinadio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-nasi-vinadio
- **sito:** https://albergo-nasi.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=7483571660959255332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-nasi-vinadio.it.html

### 26. Albergo Ristorante Ligure Di Soldà Debora e Soldà Barbara sas
- **id:** `2d26e978-10a5-4bba-a14b-f24d20283f24`
- **source:** onboarding
- **slug:** `albergo-ristorante-ligure-di-solda-debora-e-sold-vinadio`
- **città:** Vinadio
- **indirizzo:** Via Vittorio Emanuele III, 3, 12010 Vinadio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-ligure-di-solda-debora-e-sold-vinadio
- **sito:** https://www.hotelligurevinadio.eu/
- **Google Maps:** https://maps.google.com/?cid=5262632138264702307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-ligure-di-solda-debora-e-sold-vinadio.it.html

### 27. Albergo Ristorante Strepeis
- **id:** `9d32b6f6-6db1-4aa1-99a5-382026c2e7fa`
- **source:** onboarding
- **slug:** `albergo-ristorante-strepeis-vinadio`
- **città:** Vinadio
- **indirizzo:** Frazione Strepeis, 16, 12010 Vinadio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-strepeis-vinadio
- **sito:** https://albergo-strepeis.italiavacanzeindimenticabili.top/
- **Google Maps:** https://maps.google.com/?cid=10742767386140087759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-strepeis-vinadio.it.html

### 28. Hotel Corborant
- **id:** `bdbb5220-6b59-4124-86a7-53f38be83897`
- **source:** onboarding
- **slug:** `hotel-corborant-vinadio`
- **città:** Vinadio
- **indirizzo:** Frazione Bagni di Vinadio, 1, Bagni di Vinadio, 1, 12010 Vinadio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corborant-vinadio
- **sito:** http://www.hotelcorborant.com/
- **Google Maps:** https://maps.google.com/?cid=18401013186337712075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corborant-vinadio.it.html

### 29. Lou Loop
- **id:** `6d5934fa-5669-4491-ad5d-41011eeb02c5`
- **source:** onboarding
- **slug:** `lou-loop-vinadio`
- **città:** Vinadio
- **indirizzo:** Frazione Bagni , 59, 12010 Vinadio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lou-loop-vinadio
- **sito:** http://www.louloop.it/
- **Google Maps:** https://maps.google.com/?cid=4280492187622655788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lou-loop-vinadio.it.html

### 30. Residenza Tre Corone
- **id:** `80b15814-c9ea-4d59-9b1c-deb043e54ba1`
- **source:** onboarding
- **slug:** `residenza-tre-corone-vinadio`
- **città:** Vinadio
- **indirizzo:** Via Vittorio Emanuele III, 10, 12010 Vinadio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-tre-corone-vinadio
- **sito:** https://www.booking.com/hotel/it/residenza-tre-corone.it.html
- **Google Maps:** https://maps.google.com/?cid=2965181142729609991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-tre-corone-vinadio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

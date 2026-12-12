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

## Batch 286 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Il Castello di San Ruffino
- **id:** `a66c6577-e61d-49d9-9974-17250a7e5fb4`
- **source:** onboarding
- **slug:** `il-castello-di-san-ruffino-capannoli`
- **città:** Capannoli
- **indirizzo:** Via S. Lorenzo, 6, 56035 San Ruffino PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-castello-di-san-ruffino-capannoli
- **sito:** https://www.ilcastellodisanruffino.com/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=9421895164805207924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-castello-di-san-ruffino-capannoli.it.html

### 2. La Fanciullaccia | Guesthouse Toscana
- **id:** `2f72a21e-c20b-4d2b-a11a-45090ebb7a2f`
- **source:** onboarding
- **slug:** `la-fanciullaccia-guesthouse-toscana-capannoli`
- **città:** Capannoli
- **indirizzo:** Località Fonte a Valle, 64/1, 56033 San Pietro Belvedere PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fanciullaccia-guesthouse-toscana-capannoli
- **sito:** http://www.lafanciullaccia.it/
- **Google Maps:** https://maps.google.com/?cid=12927529972949458630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fanciullaccia-guesthouse-toscana-capannoli.it.html

### 3. La Sorgente Ristorante
- **id:** `2cd5b1e1-be14-4f7f-89d4-2d019cf0c6fd`
- **source:** onboarding
- **slug:** `la-sorgente-ristorante-capannoli`
- **città:** Capannoli
- **indirizzo:** Via Volterrana, 56033 Loc. Bosco PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sorgente-ristorante-capannoli
- **sito:** http://www.lasorgentesrl.it/
- **Google Maps:** https://maps.google.com/?cid=13134350627620783018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sorgente-ristorante-capannoli.it.html

### 4. Tenuta Quarrata in Villa San Giorgio
- **id:** `05642fa9-fff7-40c8-be2c-4db322ccb9f6`
- **source:** onboarding
- **slug:** `tenuta-quarrata-in-villa-san-giorgio-capannoli`
- **città:** Capannoli
- **indirizzo:** Via di San Pietro Belvedere, 1, 56033 Capannoli PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-quarrata-in-villa-san-giorgio-capannoli
- **sito:** http://www.tenutaquarrata.it/
- **Google Maps:** https://maps.google.com/?cid=17265769019159870200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-quarrata-in-villa-san-giorgio-capannoli.it.html

### 5. Villa Europa Meuble'Di Panicucci Graziella
- **id:** `4ddfe84a-9896-4adc-93e3-0460b6676b16`
- **source:** onboarding
- **slug:** `villa-europa-meuble-di-panicucci-graziella-capannoli`
- **città:** Capannoli
- **indirizzo:** Via Volterrana, 326, 56033 Capannoli PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-europa-meuble-di-panicucci-graziella-capannoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4472693425396001577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-europa-meuble-di-panicucci-graziella-capannoli.it.html

### 6. B&B Giardino delle Camelie
- **id:** `9a571e69-0b5e-4db8-a95f-4163363b69ba`
- **source:** onboarding
- **slug:** `b-b-giardino-delle-camelie-capannori`
- **città:** Capannori
- **indirizzo:** Via di S. Pieretto, 73, 55060 Capannori LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giardino-delle-camelie-capannori
- **sito:** http://www.giardinodellecameliebnb.it/
- **Google Maps:** https://maps.google.com/?cid=18327180273394758648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giardino-delle-camelie-capannori.it.html

### 7. B&B Toringo Country Home
- **id:** `4dbc26a7-e5fa-453b-b256-9573172a540d`
- **source:** onboarding
- **slug:** `b-b-toringo-country-home-capannori`
- **città:** Capannori
- **indirizzo:** Via Carraia, 36, 55012 Capannori LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-toringo-country-home-capannori
- **sito:** https://www.bbtoringo.it/
- **Google Maps:** https://maps.google.com/?cid=10513422851645671924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-toringo-country-home-capannori.it.html

### 8. Corte Capitani B&B
- **id:** `ddeb0b51-421d-4e7c-8bb6-35f711590948`
- **source:** onboarding
- **slug:** `corte-capitani-b-b-capannori`
- **città:** Capannori
- **indirizzo:** Via Romana, 172, 55012 Capannori LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-capitani-b-b-capannori
- **sito:** https://www.cortecapitanilucca.it/
- **Google Maps:** https://maps.google.com/?cid=10102125407099104716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-capitani-b-b-capannori.it.html

### 9. Damilù
- **id:** `3cece439-309f-46bb-9a6f-85bb9cc44ded`
- **source:** onboarding
- **slug:** `damilu-buti`
- **città:** Capannori
- **indirizzo:** Via Vecchia di Ruota, 13 b, 55012 Capannori LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/damilu-buti
- **sito:** https://www.airbnb.it/rooms/979859528637065594?check_in=2023-11-01&check_out=2023-11-05&guests=1&adults=8&s=67&unique_share_id=320298be-1405-40d9-bc26-49156c913263
- **Google Maps:** https://maps.google.com/?cid=2740677030516826655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/damilu-buti.it.html

### 10. HOTEL COUNTRY CLUB
- **id:** `848c03e0-d881-4230-b391-de0a6624350b`
- **source:** onboarding
- **slug:** `hotel-country-club-capannori`
- **città:** Capannori
- **indirizzo:** Via Pesciatina, 874/a, 55012 Capannori LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-country-club-capannori
- **sito:** https://hotelcountryclubcapannori.top/
- **Google Maps:** https://maps.google.com/?cid=12295619555290413235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-country-club-capannori.it.html

### 11. Hotel Hambros
- **id:** `007bdb87-e981-42be-9433-593d24e91ac0`
- **source:** onboarding
- **slug:** `hotel-hambros-capannori`
- **città:** Capannori
- **indirizzo:** Via Pesciatina, 197, 55012 Capannori LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-hambros-capannori
- **sito:** http://www.hotelhambros.com/
- **Google Maps:** https://maps.google.com/?cid=12493683791622119783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-hambros-capannori.it.html

### 12. Hotel Le Ville
- **id:** `f5af32dc-e50a-4fdc-ae95-9266ea049e15`
- **source:** onboarding
- **slug:** `hotel-le-ville-capannori`
- **città:** Capannori
- **indirizzo:** Viale Europa, 154, 55012 Capannori LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-ville-capannori
- **sito:** https://www.hotellevillelucca.it/
- **Google Maps:** https://maps.google.com/?cid=6255534887338202774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-ville-capannori.it.html

### 13. Locanda San Ginese
- **id:** `fc7535b7-9e3e-4556-bb8f-02e36a922399`
- **source:** onboarding
- **slug:** `locanda-san-ginese-capannori`
- **città:** Capannori
- **indirizzo:** Via di S. Ginese, 266, 55012 Capannori LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-san-ginese-capannori
- **sito:** http://www.locandasanginese.it/
- **Google Maps:** https://maps.google.com/?cid=16475330022094304266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-san-ginese-capannori.it.html

### 14. Relais del lago
- **id:** `b4788557-d5d0-480f-b01b-54fa9dca0c51`
- **source:** onboarding
- **slug:** `relais-del-lago-capannori`
- **città:** Capannori
- **indirizzo:** Via della Chiesa di Gragnano, 36, 55010 Capannori LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-del-lago-capannori
- **sito:** http://www.relaisdellago.com/
- **Google Maps:** https://maps.google.com/?cid=11907059230476280441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-del-lago-capannori.it.html

### 15. San Gennaro Castello
- **id:** `e04efc50-b0f4-4b46-b56f-be4ba8e18587`
- **source:** onboarding
- **slug:** `san-gennaro-castello-capannori`
- **città:** Capannori
- **indirizzo:** Via di Castello, 40, 55010 San Gennaro LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-gennaro-castello-capannori
- **sito:** http://www.sangennarocastello.com/
- **Google Maps:** https://maps.google.com/?cid=1548639094933149196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-gennaro-castello-capannori.it.html

### 16. Jerry & Titty Charming House Capena
- **id:** `2a5a89da-a4fb-40c2-b85c-63f59793a322`
- **source:** onboarding
- **slug:** `jerry-titty-charming-house-capena-capena`
- **città:** Capena
- **indirizzo:** Via S. Luca, 17, 00060 Capena RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jerry-titty-charming-house-capena-capena
- **sito:** https://jerryetittyhouse.it/
- **Google Maps:** https://maps.google.com/?cid=2821527671866602390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jerry-titty-charming-house-capena-capena.it.html

### 17. Ristorante "Le Colline"
- **id:** `60fa5b90-3ad8-49f5-824a-1a9768835aa3`
- **source:** onboarding
- **slug:** `ristorante-le-colline-capena`
- **città:** Capena
- **indirizzo:** Via Rosetole, 15, 00060 Rosetoli-maleranca RM, 00060 Capena RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-le-colline-capena
- **sito:** https://travellingmark.com/agriturismo-le-colline-capena-italy
- **Google Maps:** https://maps.google.com/?cid=18335615270389649519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-le-colline-capena.it.html

### 18. AgriRelais San Giovanni
- **id:** `6aace6c9-75d4-446a-9865-4cf1fc63e108`
- **source:** onboarding
- **slug:** `agrirelais-san-giovanni-brittoli`
- **città:** Capestrano
- **indirizzo:** NUCLEO CAPODACQUA, 36, 67022 Capestrano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrirelais-san-giovanni-brittoli
- **sito:** https://www.agrirelaisangiovanni.com/
- **Google Maps:** https://maps.google.com/?cid=9870727845444628089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrirelais-san-giovanni-brittoli.it.html

### 19. Azienda Agrituristica Capo d'Acqua di Ursini Alfredo
- **id:** `ce9e793f-1c01-4169-b7ab-5f88e7b93ede`
- **source:** onboarding
- **slug:** `azienda-agrituristica-capo-d-acqua-di-ursini-alf-brittoli`
- **città:** Capestrano
- **indirizzo:** nucleo Capodacqua, 37, 67022 Capestrano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-capo-d-acqua-di-ursini-alf-brittoli
- **sito:** https://azienda-agrituristica-capo-dacqua-di-ursini-alfredo.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=6514125106901069701&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-capo-d-acqua-di-ursini-alf-brittoli.it.html

### 20. Azienda Agrituristica Il Fortino
- **id:** `c111acff-1002-4619-8a3b-96b1f37d6552`
- **source:** onboarding
- **slug:** `azienda-agrituristica-il-fortino-bussi-sul-tirino`
- **città:** Capestrano
- **indirizzo:** 1 Localita' Forca Di Penne, Capestrano, AQ 67022, 67022 Capestrano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-il-fortino-bussi-sul-tirino
- **sito:** http://www.agriturismoilfortino.it/
- **Google Maps:** https://maps.google.com/?cid=17109690292797838874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-il-fortino-bussi-sul-tirino.it.html

### 21. Casa Senatore
- **id:** `82292d28-d730-4b9d-aad5-e4b66abf1708`
- **source:** onboarding
- **slug:** `casa-senatore-capestrano`
- **città:** Capestrano
- **indirizzo:** 67022 Capestrano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-senatore-capestrano
- **sito:** http://www.casasenatore.com/
- **Google Maps:** https://maps.google.com/?cid=15889019848776635138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-senatore-capestrano.it.html

### 22. Federico Bed and Wellness
- **id:** `db089204-0b50-4f5a-a7cd-84ba42d3818b`
- **source:** onboarding
- **slug:** `federico-bed-and-wellness-capestrano`
- **città:** Capestrano
- **indirizzo:** Via Navelli, 67022 Capestrano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/federico-bed-and-wellness-capestrano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3452646890975499503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/federico-bed-and-wellness-capestrano.it.html

### 23. Fisolare Suite romantica per due
- **id:** `7e382d2f-3453-4591-8cd9-4c6bd91f7e74`
- **source:** onboarding
- **slug:** `fisolare-suite-romantica-per-due-capestrano`
- **città:** Capestrano
- **indirizzo:** Via Lago quartiere, Via Vallone, 3, 67022 Capestrano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fisolare-suite-romantica-per-due-capestrano
- **sito:** https://fisolare.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=16318938636994697381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fisolare-suite-romantica-per-due-capestrano.it.html

### 24. La Casa Di Fedora
- **id:** `1bfe9c98-0e8f-4c6c-b367-4b6daa650f4f`
- **source:** onboarding
- **slug:** `la-casa-di-fedora-capestrano`
- **città:** Capestrano
- **indirizzo:** Via Vallone, 67022 Capestrano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-fedora-capestrano
- **sito:** https://la-casa-di-fedora.guideinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=236294534319437257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-fedora-capestrano.it.html

### 25. Tenuta Il Guerriero - Agricampeggio Capestrano
- **id:** `8ba1151a-2713-47dc-af70-a6ffb19c633c`
- **source:** onboarding
- **slug:** `tenuta-il-guerriero-agricampeggio-capestrano-capestrano`
- **città:** Capestrano
- **indirizzo:** Contrada Cesa snc, 67022 Capestrano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-il-guerriero-agricampeggio-capestrano-capestrano
- **sito:** http://www.tenutailguerriero.it/
- **Google Maps:** https://maps.google.com/?cid=12016041865189069662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-il-guerriero-agricampeggio-capestrano-capestrano.it.html

### 26. Bed & Breakfast Villa Vicini
- **id:** `782a3b0c-4094-409b-b378-cf031e5dc626`
- **source:** onboarding
- **slug:** `bed-breakfast-villa-vicini-capiago-intimiano`
- **città:** Capiago Intimiano
- **indirizzo:** Via Brugnago, 32, 22070 Capiago Intimiano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-villa-vicini-capiago-intimiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7345269143361632313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-villa-vicini-capiago-intimiano.it.html

### 27. Brusco Bar & Rooms
- **id:** `43453f9b-3415-4bca-b03a-2b72004cfd99`
- **source:** onboarding
- **slug:** `brusco-bar-rooms-capiago-intimiano`
- **città:** Capiago Intimiano
- **indirizzo:** Via Chigollo, 7, 22070 Capiago Intimiano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brusco-bar-rooms-capiago-intimiano
- **sito:** https://www.bruscobarandrooms.it/
- **Google Maps:** https://maps.google.com/?cid=1005148738630251401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brusco-bar-rooms-capiago-intimiano.it.html

### 28. La Villa Bianca guest house
- **id:** `cf9660c5-60ca-4535-bfd3-41c577f3eaed`
- **source:** onboarding
- **slug:** `la-villa-bianca-guest-house-capiago-intimiano`
- **città:** Capiago Intimiano
- **indirizzo:** Via Canturina, 1, 22070 Capiago Intimiano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villa-bianca-guest-house-capiago-intimiano
- **sito:** https://www.villabiancagh.it/
- **Google Maps:** https://maps.google.com/?cid=8797483473097476393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villa-bianca-guest-house-capiago-intimiano.it.html

### 29. Locanda cascina Chigollo
- **id:** `d87a878b-d7b8-4049-ad48-ed166ac7c19f`
- **source:** onboarding
- **slug:** `locanda-cascina-chigollo-capiago-intimiano`
- **città:** Capiago Intimiano
- **indirizzo:** Via Chigollo, 7, 22070 Capiago Intimiano CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-cascina-chigollo-capiago-intimiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14374334633075603996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-cascina-chigollo-capiago-intimiano.it.html

### 30. Agriturismo Sant'Elia
- **id:** `4c4ffaa4-4a09-4028-b5e0-0b884b71d007`
- **source:** onboarding
- **slug:** `agriturismo-sant-elia-capistrano`
- **città:** Capistrano
- **indirizzo:** Località Sant'Elia, 89818 Capistrano VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sant-elia-capistrano
- **sito:** https://www.agriturismosantelia.com/
- **Google Maps:** https://maps.google.com/?cid=18305439146875552760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sant-elia-capistrano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

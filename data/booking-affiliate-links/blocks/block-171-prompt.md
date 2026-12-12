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

## Batch 171 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. ALBERGO CARRARO
- **id:** `b4980d51-8bad-4b2c-88e2-3e2a873b0083`
- **source:** onboarding
- **slug:** `albergo-carraro-bieno`
- **città:** Bieno
- **indirizzo:** Via Ammiraglio Giovanni Bettolo, 8, 38050 Bieno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-carraro-bieno
- **sito:** http://www.albergocarraro.com/
- **Google Maps:** https://maps.google.com/?cid=17122232342691581934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-carraro-bieno.it.html

### 2. Albergo Villa Flora
- **id:** `b7d44dd6-deda-4239-b1bc-2443f65e90f3`
- **source:** onboarding
- **slug:** `albergo-villa-flora-bieno`
- **città:** Bieno
- **indirizzo:** Piazza Achille de Giovanni, 5, 38050 Roncegno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-villa-flora-bieno
- **sito:** https://roncegnohotels.it/
- **Google Maps:** https://maps.google.com/?cid=5416814497149693431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-villa-flora-bieno.it.html

### 3. Alla Stazione - Hotel & Ristorante
- **id:** `b2116468-6ad3-4692-a2b4-ca50ec1311e2`
- **source:** onboarding
- **slug:** `alla-stazione-hotel-ristorante-bieno`
- **città:** Bieno
- **indirizzo:** Via Nazionale, 20, 38050 Marter TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-stazione-hotel-ristorante-bieno
- **sito:** http://www.allastazione.net/
- **Google Maps:** https://maps.google.com/?cid=16081325052473283835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-stazione-hotel-ristorante-bieno.it.html

### 4. B&B Il Piccolo Principe
- **id:** `d01e732c-060c-45f7-bd1d-14f2650840e4`
- **source:** onboarding
- **slug:** `b-b-il-piccolo-principe-bieno`
- **città:** Bieno
- **indirizzo:** Vicolo Busarello, 10, 38050 Bieno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-piccolo-principe-bieno
- **sito:** https://piccoloprincipebieno.wixsite.com/website
- **Google Maps:** https://maps.google.com/?cid=14440833693683141913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-piccolo-principe-bieno.it.html

### 5. Hotel Spera - Ristorante e Bar
- **id:** `6aacc77e-dfa9-407a-a8d1-0faea347cc53`
- **source:** onboarding
- **slug:** `hotel-spera-ristorante-e-bar-bieno`
- **città:** Bieno
- **indirizzo:** Via Carzano, 7, 38059 Spera TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-spera-ristorante-e-bar-bieno
- **sito:** http://www.hotelspera.it/
- **Google Maps:** https://maps.google.com/?cid=13986427579481760552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-spera-ristorante-e-bar-bieno.it.html

### 6. Maso Weiss
- **id:** `4af17218-04bd-4917-af0b-88e5bb51d99f`
- **source:** onboarding
- **slug:** `maso-weiss-bieno`
- **città:** Bieno
- **indirizzo:** Localita' alle Zunaghe, 1, 38050 Bieno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maso-weiss-bieno
- **sito:** https://www.novasol.it/?gclid=EAIaIQobChMI7oDUpN7z8QIVgs53Ch2PuAL3EAAYASAAEgJG_fD_BwE
- **Google Maps:** https://maps.google.com/?cid=11341810732292426023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maso-weiss-bieno.it.html

### 7. Stella Al Pina
- **id:** `e20a3403-a807-4031-94fa-0d401968d397`
- **source:** onboarding
- **slug:** `stella-al-pina-bieno`
- **città:** Bieno
- **indirizzo:** Via Don Angelo Gonzo, 7, 38055 Tezze TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-al-pina-bieno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3180035512218395927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-al-pina-bieno.it.html

### 8. "Da Dani"
- **id:** `99cc41f2-c559-438d-ae60-e3bc3b9e4821`
- **source:** onboarding
- **slug:** `da-dani-bientina`
- **città:** Bientina
- **indirizzo:** Via Marchetti, 1, 56029 Staffoli PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-dani-bientina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3962423170863674145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-dani-bientina.it.html

### 9. Albergo Ristorante Il Patino
- **id:** `2169b53e-375b-40c9-a36d-d1e0acf14bec`
- **source:** onboarding
- **slug:** `albergo-ristorante-il-patino-bientina`
- **città:** Bientina
- **indirizzo:** Via della Vecchia Stazione, 50/E-F, 56031 Bientina PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-il-patino-bientina
- **sito:** http://www.ilpatinosrl.it/
- **Google Maps:** https://maps.google.com/?cid=6621925748344839412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-il-patino-bientina.it.html

### 10. B&B ALVINO
- **id:** `4f6b0daf-7d34-4440-81d1-ef5fad8b34ab`
- **source:** onboarding
- **slug:** `b-b-alvino-bientina`
- **città:** Bientina
- **indirizzo:** Piazza Vittorio Emanuele II, 27, 56031 Bientina PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alvino-bientina
- **sito:** http://www.bbalvino.it/
- **Google Maps:** https://maps.google.com/?cid=210285105030873189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alvino-bientina.it.html

### 11. B&B Il Giardino di Ortensia
- **id:** `cc26050b-5ef6-426b-bf70-e13088a7d6c2`
- **source:** onboarding
- **slug:** `b-b-il-giardino-di-ortensia-bientina`
- **città:** Bientina
- **indirizzo:** Via A. Pacini, 16, 56031 Bientina PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-di-ortensia-bientina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11845082291166583262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-di-ortensia-bientina.it.html

### 12. HOTEL PISA VALDERA
- **id:** `8e8a557f-ffb5-46d0-abfc-eb4973ce6e4e`
- **source:** onboarding
- **slug:** `hotel-pisa-valdera-bientina`
- **città:** Bientina
- **indirizzo:** Via dei Panieracci FI-PI-LI PONSACCO PI IT, 56025 Gello FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pisa-valdera-bientina
- **sito:** https://www.hotelpisavaldera.com/
- **Google Maps:** https://maps.google.com/?cid=17314953972470370864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pisa-valdera-bientina.it.html

### 13. Hotel Residence Easy Space
- **id:** `ed0dab3b-56a1-445c-aa49-135be88a99cd`
- **source:** onboarding
- **slug:** `hotel-residence-easy-space-bientina`
- **città:** Bientina
- **indirizzo:** Via A. Meucci, 18, 56031 Bientina PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-easy-space-bientina
- **sito:** http://www.easy-space.it/
- **Google Maps:** https://maps.google.com/?cid=16448758911625946229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-easy-space-bientina.it.html

### 14. Hotel Sextum
- **id:** `068a5f6c-1b5f-45a4-bdba-98f076fc8f08`
- **source:** onboarding
- **slug:** `hotel-sextum-bientina`
- **città:** Bientina
- **indirizzo:** Via Jacopo del Polta, 51, 56031 Bientina PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sextum-bientina
- **sito:** http://www.hotelsextum.it/
- **Google Maps:** https://maps.google.com/?cid=12533927197805740944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sextum-bientina.it.html

### 15. Albergo della Corona
- **id:** `767b9ca0-ea34-4b16-9f8b-37a60d2b449c`
- **source:** onboarding
- **slug:** `albergo-della-corona-battuda`
- **città:** Binasco
- **indirizzo:** Via G. Matteotti, 20, 20082 Binasco MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-della-corona-battuda
- **sito:** http://www.hoteldellacorona.it/
- **Google Maps:** https://maps.google.com/?cid=3473801574277102295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-della-corona-battuda.it.html

### 16. Fiorenza
- **id:** `2598b6c2-658d-49df-bcbb-8bf11959627b`
- **source:** onboarding
- **slug:** `fiorenza-binasco`
- **città:** Binasco
- **indirizzo:** Via F. Turati, 27, 20082 Binasco MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fiorenza-binasco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12692592711613895274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fiorenza-binasco.it.html

### 17. Hotel Ascot
- **id:** `1ce25dbd-5313-4a4b-9441-aaa1b91aaf0a`
- **source:** onboarding
- **slug:** `hotel-ascot-binasco`
- **città:** Binasco
- **indirizzo:** Strada Provinciale 35, SPexSS35, 12, 20082 Binasco MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ascot-binasco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=111108217540037564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ascot-binasco.it.html

### 18. Hotel Comtur
- **id:** `60b7647e-c857-47e9-b6a4-41a6565e6c7e`
- **source:** onboarding
- **slug:** `hotel-comtur-binasco`
- **città:** Binasco
- **indirizzo:** Via Europa, 11, 20082 Binasco MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-comtur-binasco
- **sito:** http://www.hotelcomtur.com/
- **Google Maps:** https://maps.google.com/?cid=3593416001617388098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-comtur-binasco.it.html

### 19. Hotel la Goletta
- **id:** `0cda58f1-3cd2-467a-a704-1a263ac82041`
- **source:** onboarding
- **slug:** `hotel-la-goletta-battuda`
- **città:** Binasco
- **indirizzo:** Strada Provinciale ex SS 35 dei Giovi, 37, 20082 Binasco MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-goletta-battuda
- **sito:** https://www.lagolettahotel.com/
- **Google Maps:** https://maps.google.com/?cid=2147237390380211446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-goletta-battuda.it.html

### 20. Hotel Motel Visconteo
- **id:** `13a92725-f400-4491-a152-a2b858e5b794`
- **source:** onboarding
- **slug:** `hotel-motel-visconteo-binasco`
- **città:** Binasco
- **indirizzo:** Str. Cerca, 130, 20082 Binasco MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-visconteo-binasco
- **sito:** https://www.hotelmotelvisconteo.it/
- **Google Maps:** https://maps.google.com/?cid=724764902514204346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-visconteo-binasco.it.html

### 21. Matteotti 46 - Bed & Breakfast
- **id:** `81f19dbd-82a5-48c3-a6e6-611f2c3c3c52`
- **source:** onboarding
- **slug:** `matteotti-46-bed-breakfast-binasco`
- **città:** Binasco
- **indirizzo:** Via G. Matteotti, 46, 20082 Binasco MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/matteotti-46-bed-breakfast-binasco
- **sito:** https://www.airbnb.it/rooms/1012169875342703942?search_mode=regular_search&adults=1&check_in=2025-05-15&check_out=2025-05-20&children=0&infants=0&pets=0&source_impression_id=p3_1745583040_P3MagFbFbxA9hjz9&previous_page_section_name=1000&federated_search_id=0a83e072-db74-4364-b12b-2ebba97578ba
- **Google Maps:** https://maps.google.com/?cid=4027224135723914809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/matteotti-46-bed-breakfast-binasco.it.html

### 22. Dimora Nina
- **id:** `247fadf6-099a-4de8-88a6-871eeefdd3de`
- **source:** onboarding
- **slug:** `dimora-nina-binetto`
- **città:** Binetto
- **indirizzo:** Via Torre, 36, 70028 Sannicandro di Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-nina-binetto
- **sito:** https://danielstravelexperience.eu/dimora-nina-sannicandro-di-bari12-italy
- **Google Maps:** https://maps.google.com/?cid=8334054267083406021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-nina-binetto.it.html

### 23. Tenuta Giannini Piscine
- **id:** `9518a437-5de2-41c5-b80f-44cb1834087b`
- **source:** onboarding
- **slug:** `tenuta-giannini-piscine-binetto`
- **città:** Binetto
- **indirizzo:** SP17, km 5, 70020 Binetto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-giannini-piscine-binetto
- **sito:** https://www.agriturismotenutagiannini.it/
- **Google Maps:** https://maps.google.com/?cid=13563182850680321775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-giannini-piscine-binetto.it.html

### 24. Agriturismo Borgo Cà del Becca
- **id:** `b52fccdc-3c2c-4175-9b03-7b4b454e61d1`
- **source:** onboarding
- **slug:** `agriturismo-borgo-ca-del-becca-bioglio`
- **città:** Bioglio
- **indirizzo:** VIA AMBA ALAGI, 11, 13841 Bioglio BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-ca-del-becca-bioglio
- **sito:** http://www.borgocadelbecca.it/
- **Google Maps:** https://maps.google.com/?cid=17782999627273546989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-ca-del-becca-bioglio.it.html

### 25. Casa Borio bed and breakfast e noleggio ebike
- **id:** `4324aa53-9540-4d89-919d-0b857a898816`
- **source:** onboarding
- **slug:** `casa-borio-bed-and-breakfast-e-noleggio-ebike-bioglio`
- **città:** Bioglio
- **indirizzo:** Via Capitano Fiorio Belletti, 73, 13841 Mornengo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-borio-bed-and-breakfast-e-noleggio-ebike-bioglio
- **sito:** http://www.casaboriobioglio.com/
- **Google Maps:** https://maps.google.com/?cid=2163600964997863317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-borio-bed-and-breakfast-e-noleggio-ebike-bioglio.it.html

### 26. Albergo Ristorante Valentino
- **id:** `825675c9-55f4-4af4-ba39-e604fbe8b5e8`
- **source:** onboarding
- **slug:** `albergo-ristorante-valentino-bionaz`
- **città:** Bionaz
- **indirizzo:** Frazione Lexert, 5, 11010 Bionaz AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-valentino-bionaz
- **sito:** http://www.hotelvalentinobionaz.com/
- **Google Maps:** https://maps.google.com/?cid=15030358542153552483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-valentino-bionaz.it.html

### 27. Appartamenti Vacanze Luseney
- **id:** `44aeeee7-0fd5-4e3d-8c25-0d4f28c5c745`
- **source:** onboarding
- **slug:** `appartamenti-vacanze-luseney-bionaz`
- **città:** Bionaz
- **indirizzo:** Frazione Plan de Veyne Chef Lieu, 13, 11010 Bionaz AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-vacanze-luseney-bionaz
- **sito:** http://www.luseney.com/
- **Google Maps:** https://maps.google.com/?cid=13865491017838149437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-vacanze-luseney-bionaz.it.html

### 28. B&B Clé du Paradis
- **id:** `5becb090-0b54-4a8a-a98f-c09272bfff1e`
- **source:** onboarding
- **slug:** `b-b-cle-du-paradis-bionaz`
- **città:** Bionaz
- **indirizzo:** 11010 Bionaz AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cle-du-paradis-bionaz
- **sito:** http://cleduparadis.it/
- **Google Maps:** https://maps.google.com/?cid=14655676130557797764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cle-du-paradis-bionaz.it.html

### 29. B&B La Maison d'Antan
- **id:** `50df47cc-c65b-4077-b1d7-e47744e24baa`
- **source:** onboarding
- **slug:** `b-b-la-maison-d-antan-bionaz`
- **città:** Bionaz
- **indirizzo:** Fraz, Balmes, 11010 Bionaz AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-maison-d-antan-bionaz
- **sito:** http://www.valdaostabedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=3044362971703625828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-maison-d-antan-bionaz.it.html

### 30. Camping Bar Ristorante Lac Lexert
- **id:** `f378522c-f3c6-4636-97f1-f827447e8095`
- **source:** onboarding
- **slug:** `camping-bar-ristorante-lac-lexert-bionaz`
- **città:** Bionaz
- **indirizzo:** Frazione Lexert, 14, 11010 Bionaz AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-bar-ristorante-lac-lexert-bionaz
- **sito:** http://www.campinglaclexert.it/
- **Google Maps:** https://maps.google.com/?cid=11003747209578114460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-bar-ristorante-lac-lexert-bionaz.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

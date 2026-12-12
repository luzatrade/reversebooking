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

## Batch 623 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Casale Pietrantica Tropea
- **id:** `6f7faf2a-5c4e-4b45-8e9b-803f73cec6e6`
- **source:** onboarding
- **slug:** `b-b-casale-pietrantica-tropea-tropea`
- **città:** Tropea
- **indirizzo:** Contrada Manna, 89866 Ciaramiti VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casale-pietrantica-tropea-tropea
- **sito:** https://www.casalepietrantica.it/?utm_source=google&utm_medium=mybusiness
- **Google Maps:** https://maps.google.com/?cid=11398770405734999761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casale-pietrantica-tropea-tropea.it.html

### 2. B&B Donna Rosa Accommodation
- **id:** `c2b5be28-6965-4743-a48b-dbe638d456bd`
- **source:** onboarding
- **slug:** `b-b-donna-rosa-accommodation-tropea`
- **città:** Tropea
- **indirizzo:** Via Carmine, 42, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-donna-rosa-accommodation-tropea
- **sito:** http://donnarosa-accommodation.com.es/
- **Google Maps:** https://maps.google.com/?cid=11641891860288835976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-donna-rosa-accommodation-tropea.it.html

### 3. B&B ILary Tropea
- **id:** `38d44498-0edc-408a-8f82-4eee0b0c9210`
- **source:** onboarding
- **slug:** `b-b-ilary-tropea-tropea`
- **città:** Tropea
- **indirizzo:** Via dei Bizantini, 16, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ilary-tropea-tropea
- **sito:** https://linktr.ee/bbilarytropea
- **Google Maps:** https://maps.google.com/?cid=491204166343388229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ilary-tropea-tropea.it.html

### 4. B&B Sunset Tropea
- **id:** `45358ead-799b-426e-be6c-70577bd0976a`
- **source:** onboarding
- **slug:** `b-b-sunset-tropea-tropea`
- **città:** Tropea
- **indirizzo:** Via Indipendenza, 54, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sunset-tropea-tropea
- **sito:** https://www.sunset-tropea.com/
- **Google Maps:** https://maps.google.com/?cid=3379995240082567974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sunset-tropea-tropea.it.html

### 5. Bella Tropea Accommodation
- **id:** `3a215995-cdb0-47f3-a6f1-e52ee6df9d4c`
- **source:** onboarding
- **slug:** `bella-tropea-accommodation-tropea`
- **città:** Tropea
- **indirizzo:** Via Libertà, 162, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bella-tropea-accommodation-tropea
- **sito:** https://www.bellatropeaaccommodation.com/
- **Google Maps:** https://maps.google.com/?cid=2100005388430382117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bella-tropea-accommodation-tropea.it.html

### 6. Donnaciccina Accomodation
- **id:** `b0d160b6-8b39-41fe-af97-e3d498a35886`
- **source:** onboarding
- **slug:** `donnaciccina-accomodation-tropea`
- **città:** Tropea
- **indirizzo:** Via Pelliccia, 9, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donnaciccina-accomodation-tropea
- **sito:** http://www.donnaciccina.com/
- **Google Maps:** https://maps.google.com/?cid=11552242048458741386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donnaciccina-accomodation-tropea.it.html

### 7. Hotel Villa Italia Tropea
- **id:** `9778aafc-9607-4ade-8aa0-6ca76a3bb5c2`
- **source:** onboarding
- **slug:** `hotel-villa-italia-tropea-tropea`
- **città:** Tropea
- **indirizzo:** Via della Vittoria, 9, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-italia-tropea-tropea
- **sito:** http://www.bbvillaitalia.it/
- **Google Maps:** https://maps.google.com/?cid=15667320843771586853&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-italia-tropea-tropea.it.html

### 8. Imperium
- **id:** `ebb327aa-ca09-4edb-bfa3-41bf56aa0783`
- **source:** onboarding
- **slug:** `imperium-tropea`
- **città:** Tropea
- **indirizzo:** Via Indipendenza, 54, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/imperium-tropea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16842388880780004135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/imperium-tropea.it.html

### 9. Korello - B&B Tropea
- **id:** `be3eea2d-c73b-48ef-8a2c-ad2d421f230a`
- **source:** onboarding
- **slug:** `korello-b-b-tropea-tropea`
- **città:** Tropea
- **indirizzo:** Via Che Guevara, 15, 89862 Gasponi VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/korello-b-b-tropea-tropea
- **sito:** http://www.korellobb.it/
- **Google Maps:** https://maps.google.com/?cid=13843622963899477591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/korello-b-b-tropea-tropea.it.html

### 10. L'Orchidea
- **id:** `98d56850-fda7-4cbd-b048-ff70d02626fa`
- **source:** onboarding
- **slug:** `l-orchidea-tropea`
- **città:** Tropea
- **indirizzo:** Viale Tondo, TRAVERSA IX N, 24, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-orchidea-tropea
- **sito:** https://www.lorchideatropea.com/
- **Google Maps:** https://maps.google.com/?cid=4746044620540198629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-orchidea-tropea.it.html

### 11. Le Terrazze Tropea
- **id:** `73391af2-f257-4401-bd14-6db5f4eb0ac8`
- **source:** onboarding
- **slug:** `le-terrazze-tropea-tropea`
- **città:** Tropea
- **indirizzo:** Via Aragona, 9, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-terrazze-tropea-tropea
- **sito:** http://www.leterrazzetropea.it/
- **Google Maps:** https://maps.google.com/?cid=10459465701465083548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-terrazze-tropea-tropea.it.html

### 12. Le Twins -Bed and Breakfast
- **id:** `258a8fb9-5a4c-42e1-9c9e-4e4575cc2050`
- **source:** onboarding
- **slug:** `le-twins-bed-and-breakfast-tropea`
- **città:** Tropea
- **indirizzo:** Via Leonida Repaci, 90 90, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-twins-bed-and-breakfast-tropea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14811025688579271707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-twins-bed-and-breakfast-tropea.it.html

### 13. Residenza Arena
- **id:** `5569423c-c6c5-420f-bc3e-86bcac8e6ac9`
- **source:** onboarding
- **slug:** `residenza-arena-tropea`
- **città:** Tropea
- **indirizzo:** Contrada Paola, 89861 Tropea VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-arena-tropea
- **sito:** https://guestarea.eu/residenza-arena-tropea
- **Google Maps:** https://maps.google.com/?cid=3507541550061181881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-arena-tropea.it.html

### 14. Solmaris Tropea - Rooms & Suites
- **id:** `21996380-a683-4ef5-aeb6-9d4b6df708c6`
- **source:** onboarding
- **slug:** `solmaris-tropea-rooms-suites-tropea`
- **città:** Tropea
- **indirizzo:** Via Piave, 5, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/solmaris-tropea-rooms-suites-tropea
- **sito:** http://www.solmaristropea.com/
- **Google Maps:** https://maps.google.com/?cid=10775978585820960611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/solmaris-tropea-rooms-suites-tropea.it.html

### 15. Tropea Boutique Hotel
- **id:** `dc84aac0-a3d2-4e86-83d9-402a9c9daa1a`
- **source:** onboarding
- **slug:** `tropea-boutique-hotel-tropea`
- **città:** Tropea
- **indirizzo:** Via Libertà, 52, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tropea-boutique-hotel-tropea
- **sito:** https://www.tropeaboutiquehotel.com/
- **Google Maps:** https://maps.google.com/?cid=8194809936400651071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tropea-boutique-hotel-tropea.it.html

### 16. Tropea Casa Scirocco CIN IT102044B4EECW6KF8
- **id:** `e1c9ad49-e713-4209-acc0-7dbce3f1ee9f`
- **source:** onboarding
- **slug:** `tropea-casa-scirocco-cin-it102044b4eecw6kf8-tropea`
- **città:** Tropea
- **indirizzo:** contrada barricello snc, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tropea-casa-scirocco-cin-it102044b4eecw6kf8-tropea
- **sito:** http://tropeacasascirocco.it/
- **Google Maps:** https://maps.google.com/?cid=7109088255567812912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tropea-casa-scirocco-cin-it102044b4eecw6kf8-tropea.it.html

### 17. Villa Antica Tropea
- **id:** `9ae47b4a-a75a-435d-9b28-78535c6cb89e`
- **source:** onboarding
- **slug:** `villa-antica-tropea-tropea`
- **città:** Tropea
- **indirizzo:** Via Pietro Ruffo di Calabria, 37, 89861 Tropea VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-antica-tropea-tropea
- **sito:** http://www.villaanticatropea.it/
- **Google Maps:** https://maps.google.com/?cid=17243335653746446067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-antica-tropea-tropea.it.html

### 18. Villa Garden Tropea
- **id:** `6a85b917-47ea-4327-821c-e791fb4f8807`
- **source:** onboarding
- **slug:** `villa-garden-tropea-tropea`
- **città:** Tropea
- **indirizzo:** Via Cesare Battisti, 110, 89862 Gasponi VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-garden-tropea-tropea
- **sito:** http://www.villagarden.eu/
- **Google Maps:** https://maps.google.com/?cid=7401702999919855417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-garden-tropea-tropea.it.html

### 19. Hotel Nola Maddaloni 4 stelle
- **id:** `76bf9503-55a3-49ee-a5f8-9e16a7057081`
- **source:** onboarding
- **slug:** `hotel-nola-maddaloni-4-stelle-arpaia`
- **città:** Tufino
- **indirizzo:** Via Nazionale delle Puglie km 55, 900, 80030 Tufino NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nola-maddaloni-4-stelle-arpaia
- **sito:** http://www.hotelmaddaloninola.it/
- **Google Maps:** https://maps.google.com/?cid=35424941200676286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nola-maddaloni-4-stelle-arpaia.it.html

### 20. "LE RIVE"
- **id:** `47df918f-c223-40ef-bba6-33f125084e97`
- **source:** onboarding
- **slug:** `le-rive-tufo`
- **città:** Tufo
- **indirizzo:** Unnamed Road,83010, 83010 Tufo AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-rive-tufo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7171814796473015135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-rive-tufo.it.html

### 21. B&B Il Sogno nel Vento
- **id:** `45756e26-bb56-4312-9354-5764d4e4bd5f`
- **source:** onboarding
- **slug:** `b-b-il-sogno-nel-vento-arsoli`
- **città:** Tufo
- **indirizzo:** Via Dritta, 28, 67061 Tufo, AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-sogno-nel-vento-arsoli
- **sito:** http://fb.me/ilsognonelvento
- **Google Maps:** https://maps.google.com/?cid=16350139348246932117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-sogno-nel-vento-arsoli.it.html

### 22. Coccinella B&B
- **id:** `b6724813-3823-41c2-b3af-4f93d134ed2b`
- **source:** onboarding
- **slug:** `coccinella-b-b-tufo`
- **città:** Tufo
- **indirizzo:** Via Angelo l', 29, 83010 Tufo AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/coccinella-b-b-tufo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15732282051700254477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/coccinella-b-b-tufo.it.html

### 23. Casale Donna Rosa
- **id:** `ef37750e-3953-4ed2-be71-e88648def3a4`
- **source:** onboarding
- **slug:** `casale-donna-rosa-tuglie`
- **città:** Tuglie
- **indirizzo:** Via, 73017 Tuglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-donna-rosa-tuglie
- **sito:** http://www.casaledonnarosa.it/?cs=Google
- **Google Maps:** https://maps.google.com/?cid=7308281656235542572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-donna-rosa-tuglie.it.html

### 24. Tenuta La Baronessa - Masseria & Country Resort
- **id:** `dec5d8bd-5ec3-4afb-b319-ade95b23e9d6`
- **source:** onboarding
- **slug:** `tenuta-la-baronessa-masseria-country-resort-tuglie`
- **città:** Tuglie
- **indirizzo:** Strada Provinciale Alezio / Tuglie, km 1, 73058 Tuglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-la-baronessa-masseria-country-resort-tuglie
- **sito:** https://www.masserialabaronessa.com/
- **Google Maps:** https://maps.google.com/?cid=4291222762573330919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-la-baronessa-masseria-country-resort-tuglie.it.html

### 25. "Il borgo dell'Arcangelo"
- **id:** `e64f6b48-8ac5-42fd-818e-93a51345a631`
- **source:** onboarding
- **slug:** `il-borgo-dell-arcangelo-baradili`
- **città:** Tuili
- **indirizzo:** Via Amsicora, 10, 09029 Tuili VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-dell-arcangelo-baradili
- **sito:** http://ilborgodellarcangelo.com/
- **Google Maps:** https://maps.google.com/?cid=15656797427756581768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-dell-arcangelo-baradili.it.html

### 26. B&B il Giardino da Pina
- **id:** `b2f63690-e184-4cdf-80ee-f62e1833ac11`
- **source:** onboarding
- **slug:** `b-b-il-giardino-da-pina-albagiara`
- **città:** Tuili
- **indirizzo:** Via A. Moro, 7, 09029 Tuili VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-giardino-da-pina-albagiara
- **sito:** https://directy.eu/bnb-il-giardino-la-pina-tuili
- **Google Maps:** https://maps.google.com/?cid=10718223400138904107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-giardino-da-pina-albagiara.it.html

### 27. B&B Su Strintu
- **id:** `6356a864-9316-45df-8999-ef0978dfa4be`
- **source:** onboarding
- **slug:** `b-b-su-strintu-tuili`
- **città:** Tuili
- **indirizzo:** Via Sa Giara, 1, 09029 Tuili VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-su-strintu-tuili
- **sito:** https://www.bnbtuilisustrintu.it/
- **Google Maps:** https://maps.google.com/?cid=15945401047730739384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-su-strintu-tuili.it.html

### 28. Bisus De Jara
- **id:** `e718dd3f-0309-4b13-955a-b005d5985af1`
- **source:** onboarding
- **slug:** `bisus-de-jara-tuili`
- **città:** Tuili
- **indirizzo:** 09029 Tuili VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bisus-de-jara-tuili
- **sito:** https://aipuratools.com/bisus-de-jara-tuili-italy
- **Google Maps:** https://maps.google.com/?cid=2344014028335809697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bisus-de-jara-tuili.it.html

### 29. Agriturismo Pedru Caddu
- **id:** `a0e60e20-c5d2-4960-9c30-0534dd1d27aa`
- **source:** onboarding
- **slug:** `agriturismo-pedru-caddu-tula`
- **città:** Tula
- **indirizzo:** SP2, 07010 Tula SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pedru-caddu-tula
- **sito:** http://www.agripedrucaddu.com/
- **Google Maps:** https://maps.google.com/?cid=52071533696957733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pedru-caddu-tula.it.html

### 30. Agriturismo Sa Pigalva
- **id:** `64395181-d75a-45bc-8e57-220ceb79df61`
- **source:** onboarding
- **slug:** `agriturismo-sa-pigalva-bolotana`
- **città:** Tula
- **indirizzo:** Loc. Sa Pigalva, 07010 Tula SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sa-pigalva-bolotana
- **sito:** http://www.agriturismosapigalva.com/
- **Google Maps:** https://maps.google.com/?cid=8235865156377619967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sa-pigalva-bolotana.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

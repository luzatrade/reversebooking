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

## Batch 372 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel 4 Lampioni
- **id:** `c5b85411-67b1-4221-98be-35675d8095d2`
- **source:** onboarding
- **slug:** `hotel-4-lampioni-cropani`
- **città:** Cropani
- **indirizzo:** Via Nazionale, 91, 88051 Cropani CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-4-lampioni-cropani
- **sito:** https://www.hotelscheck-in.com/hotel4lampioni/it/
- **Google Maps:** https://maps.google.com/?cid=4393765187718324940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-4-lampioni-cropani.it.html

### 2. La collina dolce
- **id:** `c2be0372-3daf-445a-9f46-2b7e63abb9c4`
- **source:** onboarding
- **slug:** `la-collina-dolce-cropani`
- **città:** Cropani
- **indirizzo:** Strada Statale 180, 88051 Cropani CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-collina-dolce-cropani
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16841548439189897350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-collina-dolce-cropani.it.html

### 3. Ci Thorno Hotel
- **id:** `0600f35b-91c2-47b1-bc87-ed312a935ba2`
- **source:** onboarding
- **slug:** `ci-thorno-hotel-crosia`
- **città:** Crosia
- **indirizzo:** Via Piave, 26, 87060 Crosia CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ci-thorno-hotel-crosia
- **sito:** https://www.cithornohotel.com/
- **Google Maps:** https://maps.google.com/?cid=7355603400858983933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ci-thorno-hotel-crosia.it.html

### 4. Hotel Al Rustico
- **id:** `902afc14-a64d-47c9-9bba-f61932113ec2`
- **source:** onboarding
- **slug:** `hotel-al-rustico-crosia`
- **città:** Crosia
- **indirizzo:** CORSO FIUMARELLA, S.da Statale 106 Jonica, 16, 87060 Crosia CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-rustico-crosia
- **sito:** http://www.alrusticoristorante.it/
- **Google Maps:** https://maps.google.com/?cid=7536863930835159386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-rustico-crosia.it.html

### 5. Almaré B&B
- **id:** `1ada58e2-1a69-47fd-bc72-6725172bf214`
- **source:** onboarding
- **slug:** `almare-b-b-crotone`
- **città:** Crotone
- **indirizzo:** Via Taras, 7, 88900 Crotone KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/almare-b-b-crotone
- **sito:** https://app.squaddcrm.com/v2/preview/MZuzv5KeR2KGYEZIdyJY?notrack=true
- **Google Maps:** https://maps.google.com/?cid=4705338139589344720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/almare-b-b-crotone.it.html

### 6. B&B Carlo V
- **id:** `6818fb6e-5898-43e5-9434-971c4303fffa`
- **source:** onboarding
- **slug:** `b-b-carlo-v-crotone`
- **città:** Crotone
- **indirizzo:** Via Garibaldi, 25, 88900 Crotone KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-carlo-v-crotone
- **sito:** https://bb-carlo-v.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=8287849439701102913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-carlo-v-crotone.it.html

### 7. B&B la casa di Bianca Luxury
- **id:** `8b5bf1a4-f3d8-436b-b37f-a774f333e5c9`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-bianca-luxury-crotone`
- **città:** Crotone
- **indirizzo:** Via Don Minzoni, 19, 88900 Crotone KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-bianca-luxury-crotone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17473195307690969301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-bianca-luxury-crotone.it.html

### 8. B&b Marrelli Crotone
- **id:** `d3bbe876-dab8-4dd0-938f-d522f7a195db`
- **source:** onboarding
- **slug:** `b-b-marrelli-crotone-crotone`
- **città:** Crotone
- **indirizzo:** Via dei Iapigi, 6/O, 88900 Crotone KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-marrelli-crotone-crotone
- **sito:** https://bb-il-cuore-di-kroton.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=15015614253372376072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-marrelli-crotone-crotone.it.html

### 9. Bed & Breakfast Pitagora
- **id:** `b2c7a6e9-bb47-42c4-a1f4-a5ef8b393e58`
- **source:** onboarding
- **slug:** `bed-breakfast-pitagora-crotone`
- **città:** Crotone
- **indirizzo:** Via Matteotti, 70, 88900 Crotone KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-pitagora-crotone
- **sito:** http://www.pitagoracrotone.com/
- **Google Maps:** https://maps.google.com/?cid=9450823719277801183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-pitagora-crotone.it.html

### 10. Bed and Breakfast "Castello"
- **id:** `e7661493-2ada-4787-a39e-e108bb3400da`
- **source:** onboarding
- **slug:** `bed-and-breakfast-castello-crotone`
- **città:** Crotone
- **indirizzo:** Via Francesco le Rose, 40, 88900 Crotone KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-castello-crotone
- **sito:** http://www.bbcastellokr.it/
- **Google Maps:** https://maps.google.com/?cid=12734076205493840382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-castello-crotone.it.html

### 11. Bed and Breakfast "Magna Grecia" - Crotone
- **id:** `f2819a6f-924e-4880-855c-9f3195d78234`
- **source:** onboarding
- **slug:** `bed-and-breakfast-magna-grecia-crotone-crotone`
- **città:** Crotone
- **indirizzo:** Via Terina, 4, 88900 Crotone KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-magna-grecia-crotone-crotone
- **sito:** http://www.bebmagnagrecia.it/
- **Google Maps:** https://maps.google.com/?cid=10740654768100641379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-magna-grecia-crotone-crotone.it.html

### 12. CENTRAL APARTMENTS
- **id:** `b3fb7097-697e-4120-ad09-82c555745cde`
- **source:** onboarding
- **slug:** `central-apartments-crotone`
- **città:** Crotone
- **indirizzo:** Via Torino, 63, 88900 Crotone KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/central-apartments-crotone
- **sito:** https://centralapartmentscrotone.it/
- **Google Maps:** https://maps.google.com/?cid=8778684896166335191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/central-apartments-crotone.it.html

### 13. Hotel San Giorgio
- **id:** `b75bc62f-49ff-4b88-9564-666040e9f500`
- **source:** onboarding
- **slug:** `hotel-san-giorgio-crotone`
- **città:** Crotone
- **indirizzo:** S.da Statale 106 Jonica, 88900 Crotone KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giorgio-crotone
- **sito:** http://www.hotelsangiorgiocrotone.it/
- **Google Maps:** https://maps.google.com/?cid=8050167311456774512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giorgio-crotone.it.html

### 14. L'Oasi del Poeta
- **id:** `f2dac2b2-aee0-4571-85a4-cbd07e63197e`
- **source:** onboarding
- **slug:** `l-oasi-del-poeta-crotone`
- **città:** Crotone
- **indirizzo:** Via XXV Aprile, 55, 88900 Crotone KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-oasi-del-poeta-crotone
- **sito:** https://beb.it/oasi_del_poeta/it/
- **Google Maps:** https://maps.google.com/?cid=10657507240176674134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-oasi-del-poeta-crotone.it.html

### 15. Le stanze di Dalia
- **id:** `23293f5b-0f3d-4333-bca0-48206f68630c`
- **source:** onboarding
- **slug:** `le-stanze-di-dalia-crotone`
- **città:** Crotone
- **indirizzo:** Via I Maggio, 34, 88900 Crotone KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanze-di-dalia-crotone
- **sito:** https://recommendedbydavid.eu/le-stanze-di-dalia-italy
- **Google Maps:** https://maps.google.com/?cid=1699208464363574434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanze-di-dalia-crotone.it.html

### 16. FORESTERIA LOMBARDA BED and BIKE CREMONA
- **id:** `7ac56595-0688-4477-b23f-0a2a9bc1f0cb`
- **source:** onboarding
- **slug:** `foresteria-lombarda-bed-and-bike-cremona-crotta-d-adda`
- **città:** Crotta d'Adda
- **indirizzo:** Via Roma, 90, 26020 Crotta d'Adda CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-lombarda-bed-and-bike-cremona-crotta-d-adda
- **sito:** https://www.bedandbikecremona.it/
- **Google Maps:** https://maps.google.com/?cid=7530762425537000420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-lombarda-bed-and-bike-cremona-crotta-d-adda.it.html

### 17. Le Ali del Falco
- **id:** `4f7b5297-b436-41b3-ba12-1133b0b45598`
- **source:** onboarding
- **slug:** `le-ali-del-falco-cuceglio`
- **città:** Cuceglio
- **indirizzo:** Via Morozzo, 13, 10090 Cuceglio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-ali-del-falco-cuceglio
- **sito:** http://www.alidelfalco.com/
- **Google Maps:** https://maps.google.com/?cid=13092881296384198102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-ali-del-falco-cuceglio.it.html

### 18. Tenuta Roletto
- **id:** `4c5256d8-3d82-4d92-b863-abe0d38c0298`
- **source:** onboarding
- **slug:** `tenuta-roletto-cuceglio`
- **città:** Cuceglio
- **indirizzo:** Via Porta Pia, 69/71, 10090 Cuceglio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-roletto-cuceglio
- **sito:** http://www.tenutaroletto.it/
- **Google Maps:** https://maps.google.com/?cid=11636667905992695233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-roletto-cuceglio.it.html

### 19. Agriturismo la galizia
- **id:** `3264e7e2-22e2-4e82-99b0-e74dc1b60cf2`
- **source:** onboarding
- **slug:** `agriturismo-la-galizia-cuggiono`
- **città:** Cuggiono
- **indirizzo:** Cascina Galizia Accesso dalla SP. 127 Km.2+0.250, 20012 Cuggiono MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-galizia-cuggiono
- **sito:** http://www.agriturismolagalizia.it/
- **Google Maps:** https://maps.google.com/?cid=15530947508986573088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-galizia-cuggiono.it.html

### 20. Agriturismo "Il Carpio"
- **id:** `4d19f080-2326-4652-b18d-8125a80bda87`
- **source:** onboarding
- **slug:** `agriturismo-il-carpio-cugliate-fabiasco`
- **città:** Cugliate-Fabiasco
- **indirizzo:** Via Carpio, 21030 Cugliate-Fabiasco VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-carpio-cugliate-fabiasco
- **sito:** https://www.ilcarpio.it/
- **Google Maps:** https://maps.google.com/?cid=4487720960658023595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-carpio-cugliate-fabiasco.it.html

### 21. Agriturismo S'ispiga
- **id:** `fe6e3aae-d851-490a-953e-4771b97f40d0`
- **source:** onboarding
- **slug:** `agriturismo-s-ispiga-cuglieri`
- **città:** Cuglieri
- **indirizzo:** Località Tega, 09073 Cuglieri OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-s-ispiga-cuglieri
- **sito:** https://www.agriturismosispiga.com/
- **Google Maps:** https://maps.google.com/?cid=7001195153761073979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-s-ispiga-cuglieri.it.html

### 22. Agriturismo Su Francadu
- **id:** `c2cb923e-9e2e-4bcf-b639-77fca286b546`
- **source:** onboarding
- **slug:** `agriturismo-su-francadu-bolotana`
- **città:** Cuglieri
- **indirizzo:** SP19, 09073 Cuglieri OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-su-francadu-bolotana
- **sito:** http://www.agriturismofrancadu.it/
- **Google Maps:** https://maps.google.com/?cid=11093705781609418705&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-su-francadu-bolotana.it.html

### 23. Agriturismo La Fattoria Di Maria Donata
- **id:** `5bd2904d-90f6-4b73-96ac-acd6639985f9`
- **source:** onboarding
- **slug:** `agriturismo-la-fattoria-di-maria-donata-cugnoli`
- **città:** Cugnoli
- **indirizzo:** Contrada Cesura, 65020 Cugnoli PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fattoria-di-maria-donata-cugnoli
- **sito:** https://agriturismolafattoriadimariadonata.com/
- **Google Maps:** https://maps.google.com/?cid=7190595728399594010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fattoria-di-maria-donata-cugnoli.it.html

### 24. Osteria il Becco Fine Affittacamere
- **id:** `0b2630d6-a0ce-47e9-be55-a086399c87e3`
- **source:** onboarding
- **slug:** `osteria-il-becco-fine-affittacamere-cumignano-sul-naviglio`
- **città:** Cumignano sul Naviglio
- **indirizzo:** Via Roma, 12, 26020 Cumignano sul Naviglio CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/osteria-il-becco-fine-affittacamere-cumignano-sul-naviglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8212746237640992507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/osteria-il-becco-fine-affittacamere-cumignano-sul-naviglio.it.html

### 25. Al Picchio Verde A.P.S
- **id:** `d1b401d5-8ae8-41e3-bbb5-a9f89b52872d`
- **source:** onboarding
- **slug:** `al-picchio-verde-a-p-s-cunardo`
- **città:** Cunardo
- **indirizzo:** Via Luinese, 37, 21035 Cunardo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-picchio-verde-a-p-s-cunardo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17275848594343524711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-picchio-verde-a-p-s-cunardo.it.html

### 26. B&B Dolci Ricordi Cunardo
- **id:** `3f0af509-21ff-4687-bc6d-85ef445339ae`
- **source:** onboarding
- **slug:** `b-b-dolci-ricordi-cunardo-cunardo`
- **città:** Cunardo
- **indirizzo:** Via del Filatoio, 2, 21035 Cunardo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dolci-ricordi-cunardo-cunardo
- **sito:** http://www.bebdolciricordi.it/
- **Google Maps:** https://maps.google.com/?cid=13046224444166640479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dolci-ricordi-cunardo-cunardo.it.html

### 27. Casa Tilde Guest House
- **id:** `8a5d2109-b4a1-4fb8-9954-42a2e4600119`
- **source:** onboarding
- **slug:** `casa-tilde-guest-house-cunardo`
- **città:** Cunardo
- **indirizzo:** Via Sabotino, 5, 21035 Cunardo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-tilde-guest-house-cunardo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15216440942295076188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-tilde-guest-house-cunardo.it.html

### 28. B&B Il Rosso e Il Blu
- **id:** `3bdd7674-9fe0-414c-8142-3c2395831248`
- **source:** onboarding
- **slug:** `b-b-il-rosso-e-il-blu-cuneo`
- **città:** Cuneo
- **indirizzo:** Corso Antonio Gramsci, 26, 12100 Cuneo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-rosso-e-il-blu-cuneo
- **sito:** http://www.bedandbreakfastcuneoilrossoeilblu.it/
- **Google Maps:** https://maps.google.com/?cid=12721854346288323317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-rosso-e-il-blu-cuneo.it.html

### 29. B&B Milú
- **id:** `e4eaf445-b82e-4d69-b4f1-2debd745eed1`
- **source:** onboarding
- **slug:** `b-b-milu-cuneo`
- **città:** Cuneo
- **indirizzo:** Via Panin, 18, 12010 Cuneo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-milu-cuneo
- **sito:** http://www.milucuneo.it/
- **Google Maps:** https://maps.google.com/?cid=15525655971723186807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-milu-cuneo.it.html

### 30. B&B SanRock
- **id:** `d28367e5-e4f3-461a-92e9-ea50b73c7f1f`
- **source:** onboarding
- **slug:** `b-b-sanrock-cuneo`
- **città:** Cuneo
- **indirizzo:** Piazzale della Repubblica, 6, 12100 Cuneo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sanrock-cuneo
- **sito:** http://www.bedandbreakfastcuneosanrock.it/
- **Google Maps:** https://maps.google.com/?cid=8336671976634548814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sanrock-cuneo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

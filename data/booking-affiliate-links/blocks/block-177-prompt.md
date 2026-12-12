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

## Batch 177 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&b La Terrazza sulle Madonie di Daniela Russo
- **id:** `83be65f0-f501-43b0-8054-56c5a17c9464`
- **source:** onboarding
- **slug:** `b-b-la-terrazza-sulle-madonie-di-daniela-russo-blufi`
- **città:** Blufi
- **indirizzo:** Via Arno, 2-1, 90020 Nociazzi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terrazza-sulle-madonie-di-daniela-russo-blufi
- **sito:** https://laterrazzasullemadonie.it/
- **Google Maps:** https://maps.google.com/?cid=7851090883400404594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terrazza-sulle-madonie-di-daniela-russo-blufi.it.html

### 2. Borgo i Stritti
- **id:** `1f65c5b2-25f3-466e-bacd-ee18900c0091`
- **source:** onboarding
- **slug:** `borgo-i-stritti-blufi`
- **città:** Blufi
- **indirizzo:** Via Attilio Regolo, 9, 90026 Fasanò-Ss.trinità-pianello PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-i-stritti-blufi
- **sito:** http://www.borgoistritti.com/
- **Google Maps:** https://maps.google.com/?cid=5376904866483360381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-i-stritti-blufi.it.html

### 3. PAESE ALBERGO ALBANESE
- **id:** `ca54ae66-7327-4538-810d-13f3418deb20`
- **source:** onboarding
- **slug:** `paese-albergo-albanese-blufi`
- **città:** Blufi
- **indirizzo:** C.DA GIAIA SNC, 90020 Blufi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paese-albergo-albanese-blufi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8440562177024001718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paese-albergo-albanese-blufi.it.html

### 4. Albergo Ristorante Adige Padova
- **id:** `8c8ce2ac-bca6-425c-b857-0e3fa3d6a6be`
- **source:** onboarding
- **slug:** `albergo-ristorante-adige-padova-boara-pisani`
- **città:** Boara Pisani
- **indirizzo:** Via Barchessa, 2, 35040 Boara Pisani PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-adige-padova-boara-pisani
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17998002875556621161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-adige-padova-boara-pisani.it.html

### 5. Hotel Petrarca
- **id:** `27858b76-7926-48b7-825d-83fef8f3d3c8`
- **source:** onboarding
- **slug:** `hotel-petrarca-boara-pisani`
- **città:** Boara Pisani
- **indirizzo:** Via Roma, 90, 35040 Boara Pisani PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-petrarca-boara-pisani
- **sito:** http://www.ristorantehotelpetrarca.it/
- **Google Maps:** https://maps.google.com/?cid=10405442775743636696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-petrarca-boara-pisani.it.html

### 6. Affittacamere Il Barone da Mauro
- **id:** `7f770b95-ba01-4519-aed1-128ea0176843`
- **source:** onboarding
- **slug:** `affittacamere-il-barone-da-mauro-bobbio`
- **città:** Bobbio
- **indirizzo:** Contrada di Porta Nova, 11, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-il-barone-da-mauro-bobbio
- **sito:** https://amandastraveltips.com/affittacamere-mauro-e-sylvie-italy
- **Google Maps:** https://maps.google.com/?cid=17211776509497686738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-il-barone-da-mauro-bobbio.it.html

### 7. Agriturismo Campi Dei Sogni
- **id:** `c09abac0-c6c6-4855-a407-d208c5861464`
- **source:** onboarding
- **slug:** `agriturismo-campi-dei-sogni-bobbio`
- **città:** Bobbio
- **indirizzo:** Pegni superiore, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-campi-dei-sogni-bobbio
- **sito:** https://campideisogni.it/
- **Google Maps:** https://maps.google.com/?cid=15789867977854118454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-campi-dei-sogni-bobbio.it.html

### 8. Agriturismo Il Torrione del Trebbia
- **id:** `023ed245-a1bf-4865-b42c-7728695c0ca4`
- **source:** onboarding
- **slug:** `agriturismo-il-torrione-del-trebbia-bobbio`
- **città:** Bobbio
- **indirizzo:** Località Morina, 1, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-torrione-del-trebbia-bobbio
- **sito:** http://www.iltorrionedeltrebbia.com/
- **Google Maps:** https://maps.google.com/?cid=17213805407315729595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-torrione-del-trebbia-bobbio.it.html

### 9. Albergo Bar Ristorante "Vecchio Mulino"
- **id:** `44e0f2ab-51a9-47a3-8074-11007062b4a7`
- **source:** onboarding
- **slug:** `albergo-bar-ristorante-vecchio-mulino-bobbio`
- **città:** Bobbio
- **indirizzo:** Bar - Ristorante - Locanda, Via Genova, 32, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bar-ristorante-vecchio-mulino-bobbio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12234928340448905405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bar-ristorante-vecchio-mulino-bobbio.it.html

### 10. Albergo Ristorante Filietto
- **id:** `8e141c86-2c09-4eaa-a050-ff85e8854540`
- **source:** onboarding
- **slug:** `albergo-ristorante-filietto-bobbio`
- **città:** Bobbio
- **indirizzo:** Località Costa Tamborlani, 1, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-filietto-bobbio
- **sito:** http://www.filietto.it/
- **Google Maps:** https://maps.google.com/?cid=4179194801150659320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-filietto-bobbio.it.html

### 11. Albergo Ristorante Piacentino
- **id:** `72d7aa12-f3eb-4105-97cf-5ac92317c972`
- **source:** onboarding
- **slug:** `albergo-ristorante-piacentino-bobbio`
- **città:** Bobbio
- **indirizzo:** Piazza S. Francesco, 19, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-piacentino-bobbio
- **sito:** http://www.hotelpiacentino.it/
- **Google Maps:** https://maps.google.com/?cid=8389532463222487053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-piacentino-bobbio.it.html

### 12. Albergo Ristorante Poggiolo
- **id:** `c9192f4d-d62a-4067-a528-2af741f8349d`
- **source:** onboarding
- **slug:** `albergo-ristorante-poggiolo-bobbio`
- **città:** Bobbio
- **indirizzo:** Località Poggiolo, 118, 29020 Poggiolo PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-poggiolo-bobbio
- **sito:** http://www.albergopoggiolo.it/
- **Google Maps:** https://maps.google.com/?cid=1297605844743114856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-poggiolo-bobbio.it.html

### 13. Altarelli B&B
- **id:** `d89f6668-7a36-4d63-bd4c-81dd06b7c3f1`
- **source:** onboarding
- **slug:** `altarelli-b-b-brallo-di-pregola`
- **città:** Bobbio
- **indirizzo:** Località Altarelli, 9, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/altarelli-b-b-brallo-di-pregola
- **sito:** https://www.altarellibeb.it/it/
- **Google Maps:** https://maps.google.com/?cid=1628953850784628238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/altarelli-b-b-brallo-di-pregola.it.html

### 14. Antico Casale di Bobbio B&B
- **id:** `d95c9c91-386f-4d07-a77f-e8ee6b253ed9`
- **source:** onboarding
- **slug:** `antico-casale-di-bobbio-b-b-bobbio`
- **città:** Bobbio
- **indirizzo:** Piancasale, Vicolo Buelli, 8, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-casale-di-bobbio-b-b-bobbio
- **sito:** https://www.anticocasaledibobbio.it/
- **Google Maps:** https://maps.google.com/?cid=16848563265421208271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-casale-di-bobbio-b-b-bobbio.it.html

### 15. B & B Bobbio Buongiorno Notte
- **id:** `ff0da158-9460-4b9c-8e07-3445a15e2627`
- **source:** onboarding
- **slug:** `b-b-bobbio-buongiorno-notte-bobbio`
- **città:** Bobbio
- **indirizzo:** Piazza S. Francesco, 20, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bobbio-buongiorno-notte-bobbio
- **sito:** http://www.buongiornonotte.it/
- **Google Maps:** https://maps.google.com/?cid=7789913148352495403&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bobbio-buongiorno-notte-bobbio.it.html

### 16. B&B a Casa di Ele
- **id:** `1bda219d-0c1b-44f3-97a7-fc09de3ec52a`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-ele-bobbio`
- **città:** Bobbio
- **indirizzo:** Contrada dei Donati, 3, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-ele-bobbio
- **sito:** https://visitpiacenza.it/en/accomodation/bb-a-casa-di-ele/
- **Google Maps:** https://maps.google.com/?cid=9098141659038075670&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-ele-bobbio.it.html

### 17. B&B Il Cappon Magro Bobbio
- **id:** `fcaf3df9-d968-4f72-bc97-5dfe0ca74226`
- **source:** onboarding
- **slug:** `b-b-il-cappon-magro-bobbio-brallo-di-pregola`
- **città:** Bobbio
- **indirizzo:** Via G. Mazzini, 33, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cappon-magro-bobbio-brallo-di-pregola
- **sito:** https://bnbilcapponmagro.it/
- **Google Maps:** https://maps.google.com/?cid=11034340244652852842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cappon-magro-bobbio-brallo-di-pregola.it.html

### 18. B&B Villa Costanza Bobbio (PC)
- **id:** `11956eca-b0d9-4fee-be87-339e238287b8`
- **source:** onboarding
- **slug:** `b-b-villa-costanza-bobbio-pc-bobbio`
- **città:** Bobbio
- **indirizzo:** Via G. Mazzini, 9, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-costanza-bobbio-pc-bobbio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11663277267122041541&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-costanza-bobbio-pc-bobbio.it.html

### 19. Park Hotel Olimpia
- **id:** `ec1ece64-a8d4-4efb-8d38-2bf93b82c75c`
- **source:** onboarding
- **slug:** `park-hotel-olimpia-bobbio`
- **città:** Bobbio
- **indirizzo:** Località Pregola 58, 27050 Brallo di Pregola PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-olimpia-bobbio
- **sito:** http://www.parkhotelolimpia.it/
- **Google Maps:** https://maps.google.com/?cid=10663918170380969056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-olimpia-bobbio.it.html

### 20. Relais Sant'Ambrogio Agriturismo
- **id:** `05d36e69-444b-4671-b8ff-b6b72fdfcff4`
- **source:** onboarding
- **slug:** `relais-sant-ambrogio-agriturismo-bobbio`
- **città:** Bobbio
- **indirizzo:** loc. Sant'Ambrogio snc, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-sant-ambrogio-agriturismo-bobbio
- **sito:** http://www.santambrogiobobbio.it/
- **Google Maps:** https://maps.google.com/?cid=8753292511457275419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-sant-ambrogio-agriturismo-bobbio.it.html

### 21. Suites Bobbio
- **id:** `22839dfb-b268-4c25-ba96-820eed6df27b`
- **source:** onboarding
- **slug:** `suites-bobbio-bobbio`
- **città:** Bobbio
- **indirizzo:** Short Lets Apartments - Suite della Contrada - Suite Trebbia, Contrada di Porta Nova, 30, 29022 Bobbio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suites-bobbio-bobbio
- **sito:** https://www.suitesbobbio.com/
- **Google Maps:** https://maps.google.com/?cid=10229589368733277248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suites-bobbio-bobbio.it.html

### 22. Albergo Club Alpino
- **id:** `0d287b3f-8cd2-4692-b88a-4bcbc8ed13ce`
- **source:** onboarding
- **slug:** `albergo-club-alpino-bobbio-pellice`
- **città:** Bobbio Pellice
- **indirizzo:** Via Provinciale, 32, 12030 Villa CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-club-alpino-bobbio-pellice
- **sito:** https://www.clubalpino.it/
- **Google Maps:** https://maps.google.com/?cid=17987686390956567553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-club-alpino-bobbio-pellice.it.html

### 23. La Canàoula B&B
- **id:** `761d8995-f030-48aa-9f7c-63df5a1fd13a`
- **source:** onboarding
- **slug:** `la-canaoula-b-b-bobbio-pellice`
- **città:** Bobbio Pellice
- **indirizzo:** Borgata Pidone, 3, 10060 Bobbio Pellice TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-canaoula-b-b-bobbio-pellice
- **sito:** http://facebook.com/canaoula/
- **Google Maps:** https://maps.google.com/?cid=3007920960825618840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-canaoula-b-b-bobbio-pellice.it.html

### 24. Agriturismo L'Antico Sapore
- **id:** `0c24cf7b-6901-47ae-84a3-28a21423bb90`
- **source:** onboarding
- **slug:** `agriturismo-l-antico-sapore-boca`
- **città:** Boca
- **indirizzo:** CODICE CIN IT003019B5NLXE3BNY/ Codice CIR 003019-AGR-00002, Str. vicinale Bellaria, 3, 28010 Boca NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-antico-sapore-boca
- **sito:** http://www.agriturismolanticosapore.it/
- **Google Maps:** https://maps.google.com/?cid=5059278780886040317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-antico-sapore-boca.it.html

### 25. B&B Casa Federico
- **id:** `ccc832bd-cef2-4a86-8421-6c063af92072`
- **source:** onboarding
- **slug:** `b-b-casa-federico-bocchigliero`
- **città:** Bocchigliero
- **indirizzo:** Via Calvario, 34, 87055 San Giovanni in Fiore CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-federico-bocchigliero
- **sito:** https://www.casafederico.it/
- **Google Maps:** https://maps.google.com/?cid=16426402046193640820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-federico-bocchigliero.it.html

### 26. B&B DON EMILIO
- **id:** `ce57a4de-2e22-46f2-aee9-fb1531d8f5e5`
- **source:** onboarding
- **slug:** `b-b-don-emilio-bocchigliero`
- **città:** Bocchigliero
- **indirizzo:** Via Antonio Gramsci, 87052 Moccone CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-don-emilio-bocchigliero
- **sito:** http://donemiliobeb.it/
- **Google Maps:** https://maps.google.com/?cid=4101049390750072264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-don-emilio-bocchigliero.it.html

### 27. B&B La Casa di Gioacchino
- **id:** `5324d7f0-7cb3-4105-a670-048dc082d7c4`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-gioacchino-bocchigliero`
- **città:** Bocchigliero
- **indirizzo:** Via G. B. Falcone, 4, 87055 San Giovanni in Fiore CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-gioacchino-bocchigliero
- **sito:** http://www.lacasadigioacchino.it/
- **Google Maps:** https://maps.google.com/?cid=11325223490069303592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-gioacchino-bocchigliero.it.html

### 28. B&B Loricaly
- **id:** `c06884ac-1321-47eb-8534-48b7f0598032`
- **source:** onboarding
- **slug:** `b-b-loricaly-bocchigliero`
- **città:** Bocchigliero
- **indirizzo:** Via Michele de Marco, 87055 Lorica CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-loricaly-bocchigliero
- **sito:** http://www.loricaly.it/alloggi
- **Google Maps:** https://maps.google.com/?cid=11407715316130184536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-loricaly-bocchigliero.it.html

### 29. B&B Mastro Giò
- **id:** `43dcbb1d-fc11-465d-b99d-cb31499d5799`
- **source:** onboarding
- **slug:** `b-b-mastro-gio-bocchigliero`
- **città:** Bocchigliero
- **indirizzo:** Via Marco Polo, 22, 87055 San Giovanni in Fiore CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mastro-gio-bocchigliero
- **sito:** https://bebmastrogio.it/
- **Google Maps:** https://maps.google.com/?cid=1506308227423627611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mastro-gio-bocchigliero.it.html

### 30. B&b Risveglio nel Borgo
- **id:** `c6316fb1-8905-4029-8503-1ed47e096645`
- **source:** onboarding
- **slug:** `b-b-risveglio-nel-borgo-bocchigliero`
- **città:** Bocchigliero
- **indirizzo:** Via Vincenzo Monaco, 55, 87010 San Donato di Ninea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-risveglio-nel-borgo-bocchigliero
- **sito:** https://risveglio-nel-borgo.italyfun.top/
- **Google Maps:** https://maps.google.com/?cid=15475438215755464914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-risveglio-nel-borgo-bocchigliero.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

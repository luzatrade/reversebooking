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

## Batch 454 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Tenuta Aquasole, Hotel e Ristorante nella natura, Sale Meeting e Centro Congressi Aziendali a Mercallo
- **id:** `dfd5738e-aa49-4e74-831a-8bccb5ef42d1`
- **source:** onboarding
- **slug:** `tenuta-aquasole-hotel-e-ristorante-nella-natura-mercallo`
- **città:** Mercallo
- **indirizzo:** V. Fornace, 498/1, 21020 Mercallo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-aquasole-hotel-e-ristorante-nella-natura-mercallo
- **sito:** https://aquasole.it/
- **Google Maps:** https://maps.google.com/?cid=11187508917868639078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-aquasole-hotel-e-ristorante-nella-natura-mercallo.it.html

### 2. Agriturismo Ca'Betania
- **id:** `01c078c4-8de5-4c03-b7bc-cd92bbfc88b0`
- **source:** onboarding
- **slug:** `agriturismo-ca-betania-mercatello-sul-metauro`
- **città:** Mercatello sul Metauro
- **indirizzo:** Localita Betania, 34, 61040 Mercatello sul Metauro PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-betania-mercatello-sul-metauro
- **sito:** http://www.cabetania.nl/
- **Google Maps:** https://maps.google.com/?cid=1925491459893545523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-betania-mercatello-sul-metauro.it.html

### 3. La Grotta dei Folletti
- **id:** `4060d7ee-0a5a-4795-8bc9-2b9fb32d923b`
- **source:** onboarding
- **slug:** `la-grotta-dei-folletti-mercatello-sul-metauro`
- **città:** Mercatello sul Metauro
- **indirizzo:** Località Bruciata, 29/a, 61040 Mercatello sul Metauro PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-grotta-dei-folletti-mercatello-sul-metauro
- **sito:** http://www.lagrottadeifolletti.it/
- **Google Maps:** https://maps.google.com/?cid=4643800016698302299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-grotta-dei-folletti-mercatello-sul-metauro.it.html

### 4. Palazzo Donati
- **id:** `c3af687f-a3cd-469b-b1b1-b27dfaca0e01`
- **source:** onboarding
- **slug:** `palazzo-donati-mercatello-sul-metauro`
- **città:** Mercatello sul Metauro
- **indirizzo:** Corso Bencivenni, 29, 61040 Mercatello sul Metauro PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-donati-mercatello-sul-metauro
- **sito:** http://www.palazzodonati.it/
- **Google Maps:** https://maps.google.com/?cid=504252587727685381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-donati-mercatello-sul-metauro.it.html

### 5. B&B Casa Balducci
- **id:** `706e853a-d6ab-47d4-b00b-1065d1262971`
- **source:** onboarding
- **slug:** `b-b-casa-balducci-mercatello-sul-metauro`
- **città:** Mercatello Sul Metauro
- **indirizzo:** Via Don Luigi Sturzo, 7, 61040 Mercatello Sul Metauro PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-balducci-mercatello-sul-metauro
- **sito:** https://samanthastraveltips.com/casa-balducci-bed-amp-breakfast-italy
- **Google Maps:** https://maps.google.com/?cid=4663421382282614218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-balducci-mercatello-sul-metauro.it.html

### 6. B&B dei Rota affittacamere Mercato San Severino Salerno
- **id:** `b1ae54cd-8cfb-4865-b520-be62b331f8de`
- **source:** onboarding
- **slug:** `b-b-dei-rota-affittacamere-mercato-san-severino-mercato-san-severino`
- **città:** Mercato San Severino
- **indirizzo:** Via Tommaso Sanseverino, n 12, 84085 Mercato San Severino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dei-rota-affittacamere-mercato-san-severino-mercato-san-severino
- **sito:** http://bnbdeirota.it/
- **Google Maps:** https://maps.google.com/?cid=11518138986106269294&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dei-rota-affittacamere-mercato-san-severino-mercato-san-severino.it.html

### 7. B&B IL PICCOLO PRINCIPE
- **id:** `536798f9-a776-4145-bfca-3b0a36c1cdd6`
- **source:** onboarding
- **slug:** `b-b-il-piccolo-principe-mercato-san-severino`
- **città:** Mercato San Severino
- **indirizzo:** Via Giovanni Amendola, 12, 84085 Mercato San Severino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-piccolo-principe-mercato-san-severino
- **sito:** https://www.salernobb.com/
- **Google Maps:** https://maps.google.com/?cid=4181077732050594052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-piccolo-principe-mercato-san-severino.it.html

### 8. Casa Francesca-Affittacamere
- **id:** `91b02801-8829-4ed3-af3e-4848ffa009f9`
- **source:** onboarding
- **slug:** `casa-francesca-affittacamere-mercato-san-severino`
- **città:** Mercato San Severino
- **indirizzo:** Via Pendino, 31/1, 84085 Mercato San Severino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-francesca-affittacamere-mercato-san-severino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=953180469361156988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-francesca-affittacamere-mercato-san-severino.it.html

### 9. Il Vicoletto room
- **id:** `ff58de38-5ee5-4cd1-b4d4-600668011388`
- **source:** onboarding
- **slug:** `il-vicoletto-room-mercato-san-severino`
- **città:** Mercato San Severino
- **indirizzo:** Vico Demanio Piazza, 23, 84085 Mercato San Severino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vicoletto-room-mercato-san-severino
- **sito:** https://www.facebook.com/share/16NxUPq7h2/
- **Google Maps:** https://maps.google.com/?cid=13555262482559003359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vicoletto-room-mercato-san-severino.it.html

### 10. San Severino Park Hotel & Spa
- **id:** `e92d235c-c495-4f9b-a2fa-e87dca4c169c`
- **source:** onboarding
- **slug:** `san-severino-park-hotel-spa-mercato-san-severino`
- **città:** Mercato San Severino
- **indirizzo:** Via Bagnara, 10, 84010 Mercato San Severino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-severino-park-hotel-spa-mercato-san-severino
- **sito:** http://www.sanseverinoparkhotel.com/
- **Google Maps:** https://maps.google.com/?cid=12915348675243627534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-severino-park-hotel-spa-mercato-san-severino.it.html

### 11. B&B Torrette
- **id:** `2a0b89d6-4382-4b10-a60f-00946aff549f`
- **source:** onboarding
- **slug:** `b-b-torrette-mercogliano`
- **città:** Mercogliano
- **indirizzo:** Via Nazionale, 148, 83013 Mercogliano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-torrette-mercogliano
- **sito:** https://www.lacontessahotel.com/
- **Google Maps:** https://maps.google.com/?cid=7760282982843850336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-torrette-mercogliano.it.html

### 12. Country House Hotel
- **id:** `9c16e077-1228-4514-9178-32dec62c3c75`
- **source:** onboarding
- **slug:** `country-house-hotel-mercogliano`
- **città:** Mercogliano
- **indirizzo:** S.Provinciale 70 AV (AVELLINO OVEST, 83013 Mercogliano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-hotel-mercogliano
- **sito:** https://hotel-country-house.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=9597666936618662187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-hotel-mercogliano.it.html

### 13. Grand Hotel Irpinia, Acquafidia Family SPA & Meeting
- **id:** `37a4a111-61c8-426f-b77f-06122b12a85e`
- **source:** onboarding
- **slug:** `grand-hotel-irpinia-acquafidia-family-spa-meetin-mercogliano`
- **città:** Mercogliano
- **indirizzo:** Via Rivarano, 83013 Mercogliano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-irpinia-acquafidia-family-spa-meetin-mercogliano
- **sito:** http://www.grandhotelirpinia.it/
- **Google Maps:** https://maps.google.com/?cid=5757843044334883611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-irpinia-acquafidia-family-spa-meetin-mercogliano.it.html

### 14. Green Park Hotel
- **id:** `75f8a39a-b735-41d7-9300-f44fe9e691fe`
- **source:** onboarding
- **slug:** `green-park-hotel-mercogliano`
- **città:** Mercogliano
- **indirizzo:** Via Domenico Antonio Vaccaro, 0, 83013 Mercogliano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-park-hotel-mercogliano
- **sito:** http://www.greenpark-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=341402656674892412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-park-hotel-mercogliano.it.html

### 15. Casa della Capra
- **id:** `fe607abf-c514-4c55-8ddc-9a79a2149cab`
- **source:** onboarding
- **slug:** `casa-della-capra-mergozzo`
- **città:** Mergozzo
- **indirizzo:** Via Pallanza, 25, 28802 Mergozzo VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-della-capra-mergozzo
- **sito:** http://www.casadellacapra.com/
- **Google Maps:** https://maps.google.com/?cid=10780057398877729805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-della-capra-mergozzo.it.html

### 16. Hotel Bettina
- **id:** `ed8bed6c-52de-4186-be74-11a9fd880f88`
- **source:** onboarding
- **slug:** `hotel-bettina-mergozzo`
- **città:** Mergozzo
- **indirizzo:** Via Saglio Mauro, 4, 28802 Mergozzo VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bettina-mergozzo
- **sito:** http://www.hotelduepalme.it/
- **Google Maps:** https://maps.google.com/?cid=8928963098151251767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bettina-mergozzo.it.html

### 17. Hotel Due Palme
- **id:** `b753e8d7-55db-4588-b5e5-69b2b3da4505`
- **source:** onboarding
- **slug:** `hotel-due-palme-mergozzo`
- **città:** Mergozzo
- **indirizzo:** Via Pallanza, 1, 28802 Mergozzo VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-due-palme-mergozzo
- **sito:** https://www.hotelduepalme.it/
- **Google Maps:** https://maps.google.com/?cid=7825511859164232228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-due-palme-mergozzo.it.html

### 18. Ristorante Albergo La Quartina
- **id:** `5444a6f5-4479-49c6-aa3a-6c2549cfcbb2`
- **source:** onboarding
- **slug:** `ristorante-albergo-la-quartina-mergozzo`
- **città:** Mergozzo
- **indirizzo:** Via Pallanza, 20, 28802 Mergozzo VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-la-quartina-mergozzo
- **sito:** http://www.laquartina.com/
- **Google Maps:** https://maps.google.com/?cid=694906859385181781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-la-quartina-mergozzo.it.html

### 19. Az. Agr. Ponte al Masero
- **id:** `45b5a0f9-4732-4ca0-ab32-2c9874f315d9`
- **source:** onboarding
- **slug:** `az-agr-ponte-al-masero-merlara`
- **città:** Merlara
- **indirizzo:** Via Malmercato, 67, 35040 Merlara PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/az-agr-ponte-al-masero-merlara
- **sito:** http://www.pontealmasero.it/
- **Google Maps:** https://maps.google.com/?cid=8787207904148369020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/az-agr-ponte-al-masero-merlara.it.html

### 20. Hotel Pontenuovo
- **id:** `8d53be90-0265-4763-98f8-e24d8d69da73`
- **source:** onboarding
- **slug:** `hotel-pontenuovo-merone`
- **città:** Merone
- **indirizzo:** Via Roma, 12A, 22046 Merone CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pontenuovo-merone
- **sito:** http://hotelpontenuovo.com/
- **Google Maps:** https://maps.google.com/?cid=1727031411646001278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pontenuovo-merone.it.html

### 21. Garibaldi R&B Messina
- **id:** `9dc9973f-6fa4-45ee-83b3-e29dd29b32a7`
- **source:** onboarding
- **slug:** `garibaldi-r-b-messina-messina`
- **città:** Messina
- **indirizzo:** Via G. Garibaldi, 108, 98122 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garibaldi-r-b-messina-messina
- **sito:** http://www.garibaldimessina.it/
- **Google Maps:** https://maps.google.com/?cid=756618191538471173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garibaldi-r-b-messina-messina.it.html

### 22. Hotel La Residenza
- **id:** `5d55da9c-ee2d-4953-8592-615cf798fb5f`
- **source:** onboarding
- **slug:** `hotel-la-residenza-messina`
- **città:** Messina
- **indirizzo:** Via XXVII Luglio, 115, 98123 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-residenza-messina
- **sito:** http://www.laresidenzahotel.net/
- **Google Maps:** https://maps.google.com/?cid=1272989382546149669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-residenza-messina.it.html

### 23. Hotel Messenion
- **id:** `62623184-0f15-4181-9448-36752fd85180`
- **source:** onboarding
- **slug:** `hotel-messenion-messina`
- **città:** Messina
- **indirizzo:** Via Francesco Faranda, 7, 98123 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-messenion-messina
- **sito:** https://www.hotelscheck-in.com/hotelmessenionmessina/it/
- **Google Maps:** https://maps.google.com/?cid=10789723621631481131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-messenion-messina.it.html

### 24. Hotel Residence CineApollo
- **id:** `b6ca9dd0-701a-436f-8f80-a76afa5df150`
- **source:** onboarding
- **slug:** `hotel-residence-cineapollo-messina`
- **città:** Messina
- **indirizzo:** Via S. Filippo Bianchi, 23, 98121 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-cineapollo-messina
- **sito:** https://www.hotelapollomessina.com/
- **Google Maps:** https://maps.google.com/?cid=11794879906103242852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-cineapollo-messina.it.html

### 25. Hotel Sant'Elia
- **id:** `c8d7e1b2-5fc8-4957-b157-6a4296f6cf3e`
- **source:** onboarding
- **slug:** `hotel-sant-elia-messina`
- **città:** Messina
- **indirizzo:** Via I Settembre, 67, 98122 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sant-elia-messina
- **sito:** http://www.hotelsantelia.com/
- **Google Maps:** https://maps.google.com/?cid=1738593306189712689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sant-elia-messina.it.html

### 26. Hotel Touring
- **id:** `8d60da02-cbb0-4f1a-86a4-76d018cb8f7b`
- **source:** onboarding
- **slug:** `hotel-touring-messina`
- **città:** Messina
- **indirizzo:** Via Nicola Scotto, 17, 98122 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-touring-messina
- **sito:** http://www.hoteltouring-me.it/
- **Google Maps:** https://maps.google.com/?cid=17826363980672097699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-touring-messina.it.html

### 27. ISOLA - Smart Accomodation
- **id:** `1e71c190-c84d-4df8-be5f-9dd5f72d9be7`
- **source:** onboarding
- **slug:** `isola-smart-accomodation-messina`
- **città:** Messina
- **indirizzo:** Via Cesare Battisti, 155, 98122 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/isola-smart-accomodation-messina
- **sito:** https://isolamessina.com/
- **Google Maps:** https://maps.google.com/?cid=17257010786960643206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/isola-smart-accomodation-messina.it.html

### 28. Jolly Charme Suite
- **id:** `9345f252-a4e5-48a6-a41d-2e436573fed9`
- **source:** onboarding
- **slug:** `jolly-charme-suite-messina`
- **città:** Messina
- **indirizzo:** Via G. Garibaldi, 126, 98122 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jolly-charme-suite-messina
- **sito:** http://www.jollymessina.it/
- **Google Maps:** https://maps.google.com/?cid=887798104034156201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jolly-charme-suite-messina.it.html

### 29. Messina 41 CondHotel
- **id:** `f15fa11c-4b51-4335-b95e-6763d760a42d`
- **source:** onboarding
- **slug:** `messina-41-condhotel-messina`
- **città:** Messina
- **indirizzo:** Viale Boccetta, 24, 98122 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/messina-41-condhotel-messina
- **sito:** http://www.messina41.it/
- **Google Maps:** https://maps.google.com/?cid=7790108194983668495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/messina-41-condhotel-messina.it.html

### 30. Opera Relais 85
- **id:** `67e4b913-938e-48b1-ade9-0e4e69e63130`
- **source:** onboarding
- **slug:** `opera-relais-85-messina`
- **città:** Messina
- **indirizzo:** Via I Settembre, 85, 98122 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/opera-relais-85-messina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11822763921542288815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/opera-relais-85-messina.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

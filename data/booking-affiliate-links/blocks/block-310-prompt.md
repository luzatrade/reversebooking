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

## Batch 310 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Eco del Mare
- **id:** `d2a0ef89-4c6b-4263-a01f-267f72ac9209`
- **source:** onboarding
- **slug:** `hotel-eco-del-mare-carrara`
- **città:** Carrara
- **indirizzo:** Via Verona, 1, 54100 Marina di Massa MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eco-del-mare-carrara
- **sito:** https://www.hotelecodelmaremarinadimassa.com/
- **Google Maps:** https://maps.google.com/?cid=2528190468730571126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eco-del-mare-carrara.it.html

### 2. Hotel Eura
- **id:** `adb47326-622c-49f7-a5d8-1043494d8c41`
- **source:** onboarding
- **slug:** `hotel-eura-carrara`
- **città:** Carrara
- **indirizzo:** Via delle Pinete, 1, 54100 Marina di Massa MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eura-carrara
- **sito:** http://www.hoteleura.com/
- **Google Maps:** https://maps.google.com/?cid=12666209337668269699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eura-carrara.it.html

### 3. Hotel Gabrini
- **id:** `b4ba47ce-5d5c-4bfc-a037-98eff0260c3c`
- **source:** onboarding
- **slug:** `hotel-gabrini-carrara`
- **città:** Carrara
- **indirizzo:** Via Don Luigi Sturzo, 19, 54100 Marina di Massa MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gabrini-carrara
- **sito:** http://www.hotelgabrini.it/
- **Google Maps:** https://maps.google.com/?cid=1254768136667061278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gabrini-carrara.it.html

### 4. Hotel La Pineta
- **id:** `ea3204ef-4753-4e38-be33-ac3ecbc92f92`
- **source:** onboarding
- **slug:** `hotel-la-pineta-carrara`
- **città:** Carrara
- **indirizzo:** Viale Cristoforo Colombo, 119 bis, 54033 Marina di Carrara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-pineta-carrara
- **sito:** https://www.lapinetahotelmarinadicarrara.it/
- **Google Maps:** https://maps.google.com/?cid=12840286502858321497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-pineta-carrara.it.html

### 5. Hotel Luna
- **id:** `bbcad116-d007-4a94-84a7-18f384acaa59`
- **source:** onboarding
- **slug:** `hotel-luna-carrara`
- **città:** Carrara
- **indirizzo:** Via Tornaboni, 17, 54100 Marina di Massa MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-luna-carrara
- **sito:** http://www.lunahotel.net/
- **Google Maps:** https://maps.google.com/?cid=8935875150921286631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-luna-carrara.it.html

### 6. Hotel Roma
- **id:** `6505904f-a3e2-4c3c-af08-7f5049db4cb5`
- **source:** onboarding
- **slug:** `hotel-roma-carrara`
- **città:** Carrara
- **indirizzo:** Piazza Giovanni Pellerano, 16, 54100 Marina di Massa MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roma-carrara
- **sito:** https://www.hotelroma.ac/
- **Google Maps:** https://maps.google.com/?cid=6904416248462225372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roma-carrara.it.html

### 7. Hotel Villa Tiziana
- **id:** `5cdb9b33-4c62-4ca4-9755-b750cbabc3cf`
- **source:** onboarding
- **slug:** `hotel-villa-tiziana-carrara`
- **città:** Carrara
- **indirizzo:** Via delle Pinete, 266/A, 54100 Marina di Massa MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-tiziana-carrara
- **sito:** http://www.tizianahotel.com/
- **Google Maps:** https://maps.google.com/?cid=11003521658327403809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-tiziana-carrara.it.html

### 8. Sally's B&B
- **id:** `1738f24e-9577-4a8f-8f96-1d7d2bbd47a8`
- **source:** onboarding
- **slug:** `sally-s-b-b-carrara`
- **città:** Carrara
- **indirizzo:** Via Casalina, 18A, 54033 Carrara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sally-s-b-b-carrara
- **sito:** https://sallysbnb.com/
- **Google Maps:** https://maps.google.com/?cid=9788260866209868780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sally-s-b-b-carrara.it.html

### 9. Art Bed & Breakfast
- **id:** `3604724d-476f-491a-9bd6-c27af5d38156`
- **source:** onboarding
- **slug:** `art-bed-breakfast-carrega-ligure`
- **città:** Carrega Ligure
- **indirizzo:** Località Croso, 26, 15060 Carrega Ligure AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/art-bed-breakfast-carrega-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5599038989280908490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/art-bed-breakfast-carrega-ligure.it.html

### 10. Agriturismo Giandriale
- **id:** `d7532bc9-c5d2-40a6-b7e6-340e1ac34a3c`
- **source:** onboarding
- **slug:** `agriturismo-giandriale-carro`
- **città:** Carro
- **indirizzo:** Via Giandriali, 5, 19010 Tavarone SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-giandriale-carro
- **sito:** https://giandriale.it/
- **Google Maps:** https://maps.google.com/?cid=3167298256824194362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-giandriale-carro.it.html

### 11. Agriturismo Il Filo di Paglia
- **id:** `7dd5be94-6dc2-4f9b-a861-0e32c1a46eb9`
- **source:** onboarding
- **slug:** `agriturismo-il-filo-di-paglia-carro`
- **città:** Carro
- **indirizzo:** Via S. Nicolò, 11, 19012 Pavareto SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-filo-di-paglia-carro
- **sito:** http://www.agriturismoilfilodipaglia.it/
- **Google Maps:** https://maps.google.com/?cid=11169895681825113645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-filo-di-paglia-carro.it.html

### 12. Cinque Terre Nel Sole
- **id:** `c44d4a13-8e7c-473f-a368-d09a889a84fb`
- **source:** onboarding
- **slug:** `cinque-terre-nel-sole-carro`
- **città:** Carro
- **indirizzo:** 19013 Foce SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cinque-terre-nel-sole-carro
- **sito:** http://www.cinqueterrenelsole.com/
- **Google Maps:** https://maps.google.com/?cid=7359180528795672163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cinque-terre-nel-sole-carro.it.html

### 13. Maison44 Guesthouse Bar Bistrot
- **id:** `a9f83c9c-d20d-44cb-9279-e5f779a182e8`
- **source:** onboarding
- **slug:** `maison44-guesthouse-bar-bistrot-carro`
- **città:** Carro
- **indirizzo:** SS 1, 44, 19020 Carrodano Inferiore SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison44-guesthouse-bar-bistrot-carro
- **sito:** http://www.maison44.it/
- **Google Maps:** https://maps.google.com/?cid=2496978185860825001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison44-guesthouse-bar-bistrot-carro.it.html

### 14. Affittacamere Cinque Terre Route 66
- **id:** `35bbd293-224d-4a37-89a9-09a884b56aa9`
- **source:** onboarding
- **slug:** `affittacamere-cinque-terre-route-66-carrodano`
- **città:** Carrodano
- **indirizzo:** SS 1, 66, 19020 Carrodano Inferiore SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-cinque-terre-route-66-carrodano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6851086919840581624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-cinque-terre-route-66-carrodano.it.html

### 15. Agriturismo Ghirlanda Norma Rita
- **id:** `224721ed-329b-4a93-81dc-1dcb97e6711c`
- **source:** onboarding
- **slug:** `agriturismo-ghirlanda-norma-rita-carrodano`
- **città:** Carrodano
- **indirizzo:** Piazza Giacomo Matteotti, 13, 19020 Carrodano Inferiore SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ghirlanda-norma-rita-carrodano
- **sito:** http://www.cadarina.it/
- **Google Maps:** https://maps.google.com/?cid=9641377940519250725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ghirlanda-norma-rita-carrodano.it.html

### 16. Badwatercreek
- **id:** `fc9f2fe5-d8eb-43ef-a180-5502d7acc871`
- **source:** onboarding
- **slug:** `badwatercreek-carrodano`
- **città:** Carrodano
- **indirizzo:** SS 1, 82, 19020 Carrodano Inferiore SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/badwatercreek-carrodano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11433647128895696985&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/badwatercreek-carrodano.it.html

### 17. CasafioRita
- **id:** `4d68d9de-a445-44ef-8d26-512ae41333d7`
- **source:** onboarding
- **slug:** `casafiorita-carrodano`
- **città:** Carrodano
- **indirizzo:** Vicolo del Portico, 3, 19020 Mattarana SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casafiorita-carrodano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18302441217733147339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casafiorita-carrodano.it.html

### 18. La Fogona
- **id:** `fea352be-bcb6-4c7c-b771-e90534692e79`
- **source:** onboarding
- **slug:** `la-fogona-carrodano`
- **città:** Carrodano
- **indirizzo:** 7J3M+P7, 19020 Carrodano SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fogona-carrodano
- **sito:** https://agriturismo-la-fogona.goitalytravel.top/
- **Google Maps:** https://maps.google.com/?cid=17561389597246465138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fogona-carrodano.it.html

### 19. Albergo Il Portico Ristorante Pizzeria
- **id:** `58a84d0a-c2cd-4f1a-82c7-1d4196464e84`
- **source:** onboarding
- **slug:** `albergo-il-portico-ristorante-pizzeria-carrosio`
- **città:** Carrosio
- **indirizzo:** Via Giancarlo Odino, 83, 15060 Carrosio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-il-portico-ristorante-pizzeria-carrosio
- **sito:** https://www.ilporticohotel.it/
- **Google Maps:** https://maps.google.com/?cid=2435383860941623639&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-il-portico-ristorante-pizzeria-carrosio.it.html

### 20. Duo Rooms
- **id:** `f055fdb0-f960-4b63-8010-f09a3358dbee`
- **source:** onboarding
- **slug:** `duo-rooms-carr`
- **città:** Carrù
- **indirizzo:** Piazza Roma, 5, 12084 Mondovì CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/duo-rooms-carr
- **sito:** https://www.mondoviridente.it/
- **Google Maps:** https://maps.google.com/?cid=16316775328287548418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/duo-rooms-carr.it.html

### 21. Palazzo Fauzone
- **id:** `e422e81b-d5f3-4269-96d6-67b523ea2a91`
- **source:** onboarding
- **slug:** `palazzo-fauzone-carr`
- **città:** Carrù
- **indirizzo:** Via Vico, 8, 12084 Mondovì CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-fauzone-carr
- **sito:** http://www.palazzofauzone.com/
- **Google Maps:** https://maps.google.com/?cid=12875998879412620678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-fauzone-carr.it.html

### 22. Azienda Agrituristica Setteponti
- **id:** `412caea1-bce4-4f52-9645-bb9ac0827e20`
- **source:** onboarding
- **slug:** `azienda-agrituristica-setteponti-carsoli`
- **città:** Carsoli
- **indirizzo:** Km. 74.200 Via Tiburtina Valeria, Carsoli, AQ 67061, 67061 Carsoli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-setteponti-carsoli
- **sito:** http://www.agriturismosetteponti.it/
- **Google Maps:** https://maps.google.com/?cid=1028560828640502107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-setteponti-carsoli.it.html

### 23. B&B Sogno e Realtà
- **id:** `d5f99320-91ff-4bca-9872-10d7e777c140`
- **source:** onboarding
- **slug:** `b-b-sogno-e-realta-arsoli`
- **città:** Carsoli
- **indirizzo:** Via Goffredo Mameli, 20, 67061 Carsoli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sogno-e-realta-arsoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2206243784059788936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sogno-e-realta-arsoli.it.html

### 24. Hotel Ristorante e centro sportivo Le Sequoie
- **id:** `7333ba9a-d258-42c8-861e-6f408f990db2`
- **source:** onboarding
- **slug:** `hotel-ristorante-e-centro-sportivo-le-sequoie-anticoli-corrado`
- **città:** Carsoli
- **indirizzo:** Via Tiburtina Valeria, 67061 Carsoli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-e-centro-sportivo-le-sequoie-anticoli-corrado
- **sito:** http://lesequoie.it/
- **Google Maps:** https://maps.google.com/?cid=13479306985589198806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-e-centro-sportivo-le-sequoie-anticoli-corrado.it.html

### 25. La Nuova Fattoria Ristorante Hotel
- **id:** `0da93f7c-104c-4f19-aded-cd328439ab02`
- **source:** onboarding
- **slug:** `la-nuova-fattoria-ristorante-hotel-agosta`
- **città:** Carsoli
- **indirizzo:** Via Tiburtina Valeria, km 68/300, 67061 Carsoli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-nuova-fattoria-ristorante-hotel-agosta
- **sito:** http://www.lanuovafattoria.it/
- **Google Maps:** https://maps.google.com/?cid=7660842701509907476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-nuova-fattoria-ristorante-hotel-agosta.it.html

### 26. B&B Brenta
- **id:** `25d5f534-ebc5-4255-ae2c-5b77c965c67f`
- **source:** onboarding
- **slug:** `b-b-brenta-cartigliano`
- **città:** Cartigliano
- **indirizzo:** Via del Carmine, 26, 36050 Cartigliano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-brenta-cartigliano
- **sito:** http://www.beb-brenta.it/
- **Google Maps:** https://maps.google.com/?cid=6058070862825281259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-brenta-cartigliano.it.html

### 27. Affittacamere "Del Ponte" di Paola Brunoni CIN:IT004044B45GIZDQRH
- **id:** `4e466e9a-ab45-4838-bb1b-f5674c4d9ab6`
- **source:** onboarding
- **slug:** `affittacamere-del-ponte-di-paola-brunoni-cin-it0-cartignano`
- **città:** Cartignano
- **indirizzo:** Piazzetta 30 luglio, 12020 Cartignano CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-del-ponte-di-paola-brunoni-cin-it0-cartignano
- **sito:** https://affittacamere-del-ponte-in-valle-maira.business.site/?utm_source=gmb&utm_medium=referral
- **Google Maps:** https://maps.google.com/?cid=17462759614453611355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-del-ponte-di-paola-brunoni-cin-it0-cartignano.it.html

### 28. Agriturismo La Meridiana
- **id:** `75ffdefb-1ea9-4623-a091-2bcbf4e23785`
- **source:** onboarding
- **slug:** `agriturismo-la-meridiana-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via Bargni, 16, 61036 Serrungarina PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-meridiana-cartoceto
- **sito:** http://www.agriturismolameridiana.com/
- **Google Maps:** https://maps.google.com/?cid=9674697731170457288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-meridiana-cartoceto.it.html

### 29. Agriturismo La rosa
- **id:** `9050bb11-3fec-43f2-a777-342f64af7e17`
- **source:** onboarding
- **slug:** `agriturismo-la-rosa-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via Morola 21, 61030 Cartoceto PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-rosa-cartoceto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3962650860642047735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-rosa-cartoceto.it.html

### 30. Agriturismo Pozzuolo
- **id:** `8a366e00-3c41-4191-9373-b0277746f068`
- **source:** onboarding
- **slug:** `agriturismo-pozzuolo-cartoceto`
- **città:** Cartoceto
- **indirizzo:** Via di Mezzo, n. 31, 61036 Pozzuolo PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pozzuolo-cartoceto
- **sito:** http://www.agriturismopozzuolo.com/
- **Google Maps:** https://maps.google.com/?cid=11437117271420551140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pozzuolo-cartoceto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

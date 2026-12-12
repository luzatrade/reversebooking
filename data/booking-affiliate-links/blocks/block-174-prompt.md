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

## Batch 174 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Antico Monastero
- **id:** `c3a356a8-2071-4ba5-b3ad-2702bae33ebf`
- **source:** onboarding
- **slug:** `antico-monastero-bitonto`
- **città:** Bitonto
- **indirizzo:** Via delle Marteri, 35, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-monastero-bitonto
- **sito:** http://bitonto.com.es/
- **Google Maps:** https://maps.google.com/?cid=11784326327541097161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-monastero-bitonto.it.html

### 2. Arca Pinta
- **id:** `62b8a107-f497-4a8e-9ea3-18c04b291c89`
- **source:** onboarding
- **slug:** `arca-pinta-bitonto`
- **città:** Bitonto
- **indirizzo:** Via Arco Pinto, 23, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arca-pinta-bitonto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10272006407759818008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arca-pinta-bitonto.it.html

### 3. B&b Corte Trento - Suite & Exclusive Rooms
- **id:** `86d60581-cca1-410d-95eb-f93dd5d50b63`
- **source:** onboarding
- **slug:** `b-b-corte-trento-suite-exclusive-rooms-bitonto`
- **città:** Bitonto
- **indirizzo:** Corte Trento, 8, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-trento-suite-exclusive-rooms-bitonto
- **sito:** http://www.cortetrento.it/
- **Google Maps:** https://maps.google.com/?cid=13945293355173301506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-trento-suite-exclusive-rooms-bitonto.it.html

### 4. B&B Dimora Bellavista | Sauna e Colazione Italiana
- **id:** `d52e0687-db4e-45ce-83fa-1e4c0a3c8361`
- **source:** onboarding
- **slug:** `b-b-dimora-bellavista-sauna-e-colazione-italiana-bitonto`
- **città:** Bitonto
- **indirizzo:** Corte Dei Guardia, 2, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-bellavista-sauna-e-colazione-italiana-bitonto
- **sito:** https://www.booking.com/hotel/it/dimora-bellavista-bitonto.it.html
- **Google Maps:** https://maps.google.com/?cid=11675850927065529173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-bellavista-sauna-e-colazione-italiana-bitonto.it.html

### 5. B&B Il Solito Posto
- **id:** `db5148aa-1c6f-41b1-b0be-75d967d1dd33`
- **source:** onboarding
- **slug:** `b-b-il-solito-posto-bitonto`
- **città:** Bitonto
- **indirizzo:** Via Vincenzo Rogadeo, 28, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-solito-posto-bitonto
- **sito:** http://bnbilsolitoposto.com.es/
- **Google Maps:** https://maps.google.com/?cid=16015708631314585138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-solito-posto-bitonto.it.html

### 6. Beb lungo tiflis
- **id:** `9e5e6596-4e48-4046-af8f-80b82ecea772`
- **source:** onboarding
- **slug:** `beb-lungo-tiflis-bitonto`
- **città:** Bitonto
- **indirizzo:** Via Solferino, 27 70032, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-lungo-tiflis-bitonto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2616916824112873870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-lungo-tiflis-bitonto.it.html

### 7. bed and breakfast il Bosco
- **id:** `40ff13d8-2cce-48b2-9d47-b9d68ea3d9d8`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-bosco-bitonto`
- **città:** Bitonto
- **indirizzo:** Via Magenta, 30, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-bosco-bitonto
- **sito:** http://ilbosco.it/
- **Google Maps:** https://maps.google.com/?cid=13475604967212959858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-bosco-bitonto.it.html

### 8. Bed and Breakfast: Nonna Rosa
- **id:** `77bcb59c-f1e0-4b8d-8d3f-8e20b9342927`
- **source:** onboarding
- **slug:** `bed-and-breakfast-nonna-rosa-bitonto`
- **città:** Bitonto
- **indirizzo:** Via Pietro Colletta, 6, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-nonna-rosa-bitonto
- **sito:** https://amandastraveltips.com/bed-and-breakfast-nonna-rosa-italy
- **Google Maps:** https://maps.google.com/?cid=16630272787058353312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-nonna-rosa-bitonto.it.html

### 9. Casa Apuliae B&b
- **id:** `e964f4eb-638e-4111-8c39-d6e33c0bf35c`
- **source:** onboarding
- **slug:** `casa-apuliae-b-b-bitonto`
- **città:** Bitonto
- **indirizzo:** Piazza Cattedrale, 23, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-apuliae-b-b-bitonto
- **sito:** http://www.casapuliae.it/
- **Google Maps:** https://maps.google.com/?cid=10706198059013473852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-apuliae-b-b-bitonto.it.html

### 10. Città Vecchia
- **id:** `e49e03df-f4f0-47eb-8667-3e3855e9d20d`
- **source:** onboarding
- **slug:** `citta-vecchia-bitonto`
- **città:** Bitonto
- **indirizzo:** Arco la Rocca, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/citta-vecchia-bitonto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10601223916531616101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/citta-vecchia-bitonto.it.html

### 11. Dimora Amelia
- **id:** `03809026-1f1d-479d-bdac-e77742c952ae`
- **source:** onboarding
- **slug:** `dimora-amelia-bitonto`
- **città:** Bitonto
- **indirizzo:** Via Vitale Giordano, 5, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-amelia-bitonto
- **sito:** https://dimoraamelia.it/
- **Google Maps:** https://maps.google.com/?cid=7878559845929166833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-amelia-bitonto.it.html

### 12. La Maddalena Suite & Rooms
- **id:** `526254b4-7974-4b66-933b-7430eefd745f`
- **source:** onboarding
- **slug:** `la-maddalena-suite-rooms-bitonto`
- **città:** Bitonto
- **indirizzo:** Vico Galliani, 16, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-maddalena-suite-rooms-bitonto
- **sito:** https://www.lamaddalenasuite.it/
- **Google Maps:** https://maps.google.com/?cid=14014766091298279170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-maddalena-suite-rooms-bitonto.it.html

### 13. Palazzo Antica Via Appia
- **id:** `0ab9506e-d5a3-43b0-bdd3-b2bb27757905`
- **source:** onboarding
- **slug:** `palazzo-antica-via-appia-bitonto`
- **città:** Bitonto
- **indirizzo:** Via Porta Robustina, 34, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-antica-via-appia-bitonto
- **sito:** http://www.palazzoanticaviappia.it/
- **Google Maps:** https://maps.google.com/?cid=17191515592525545493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-antica-via-appia-bitonto.it.html

### 14. San Marco Antico Relais
- **id:** `8ae2364a-6ab1-4a1e-a402-9e3478a42c44`
- **source:** onboarding
- **slug:** `san-marco-antico-relais-bitonto`
- **città:** Bitonto
- **indirizzo:** Via Altone, S.N, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-marco-antico-relais-bitonto
- **sito:** http://www.sanmarcoanticorelais.it/
- **Google Maps:** https://maps.google.com/?cid=2666775602885407514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-marco-antico-relais-bitonto.it.html

### 15. Santalò Bed & Breakfast
- **id:** `f3a090ed-f19f-4b26-b9af-93b2a913161f`
- **source:** onboarding
- **slug:** `santalo-bed-breakfast-bitonto`
- **città:** Bitonto
- **indirizzo:** Corte San Eligio, Vico Storto Sant'Eligio, 9/10, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santalo-bed-breakfast-bitonto
- **sito:** https://santalobeb.kross.travel/
- **Google Maps:** https://maps.google.com/?cid=13585501839583827985&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santalo-bed-breakfast-bitonto.it.html

### 16. Suite Spa Of Dreams
- **id:** `e46e8afc-38ab-42b4-8eab-1f7b08957a96`
- **source:** onboarding
- **slug:** `suite-spa-of-dreams-bitonto`
- **città:** Bitonto
- **indirizzo:** Corte S. Domenico, 6, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-spa-of-dreams-bitonto
- **sito:** https://amandastraveltips.com/suite-spa-of-dreams-italy
- **Google Maps:** https://maps.google.com/?cid=18355233143022736304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-spa-of-dreams-bitonto.it.html

### 17. Tenuta Gurgo
- **id:** `bcb893d7-0e07-4618-bbe2-094d94907bc5`
- **source:** onboarding
- **slug:** `tenuta-gurgo-bitonto`
- **città:** Bitonto
- **indirizzo:** Via Patierno, 70032 C.da Santa Susanna, Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-gurgo-bitonto
- **sito:** http://www.tenutagurgo.it/
- **Google Maps:** https://maps.google.com/?cid=18165206368110127435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-gurgo-bitonto.it.html

### 18. Terrazza Romanelli Suites
- **id:** `368204e4-8d2a-4304-8c48-aa900e720a08`
- **source:** onboarding
- **slug:** `terrazza-romanelli-suites-bitonto`
- **città:** Bitonto
- **indirizzo:** Corte Romanelli, 7, 70032 Bitonto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazza-romanelli-suites-bitonto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1360964990853851749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazza-romanelli-suites-bitonto.it.html

### 19. B&B Alta Dimora
- **id:** `c0375c65-5b7c-4f8c-81f9-a311ff35d890`
- **source:** onboarding
- **slug:** `b-b-alta-dimora-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Filippo Turati, 2, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alta-dimora-bitritto
- **sito:** http://www.altadimora.it/
- **Google Maps:** https://maps.google.com/?cid=11528553846499394166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alta-dimora-bitritto.it.html

### 20. B&B Butterfly Suite
- **id:** `151298d3-16f7-411a-890a-080a1af9659c`
- **source:** onboarding
- **slug:** `b-b-butterfly-suite-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Alcide De Gasperi, 8A, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-butterfly-suite-bitritto
- **sito:** https://relait.cyou/butterfly-suite-4oou4a
- **Google Maps:** https://maps.google.com/?cid=17275467626914957264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-butterfly-suite-bitritto.it.html

### 21. B&B Casa di Illy
- **id:** `526442d8-29cd-4cfb-a78b-e29b1899b1c4`
- **source:** onboarding
- **slug:** `b-b-casa-di-illy-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Luigi Settembrini, 29, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-di-illy-bitritto
- **sito:** https://www.facebook.com/share/ihFbcpztwZhdZPQA/
- **Google Maps:** https://maps.google.com/?cid=13574863098055123726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-di-illy-bitritto.it.html

### 22. B&B Dormireabari
- **id:** `ea58aaa6-b6b6-4f3a-a76d-08a68f5c9705`
- **source:** onboarding
- **slug:** `b-b-dormireabari-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Giuseppe Mazzini, 20, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dormireabari-bitritto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17770244159852195673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dormireabari-bitritto.it.html

### 23. B&B La Dimora del Re
- **id:** `ee177336-c6bf-4c1b-85ae-d135e9c9e79f`
- **source:** onboarding
- **slug:** `b-b-la-dimora-del-re-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Don Lorenzo Milani, 18/20, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-dimora-del-re-bitritto
- **sito:** http://www.ladimoradelre.it/
- **Google Maps:** https://maps.google.com/?cid=9186688075693588849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-dimora-del-re-bitritto.it.html

### 24. B&B La Torretta
- **id:** `b34d85f7-1797-46af-95f0-3cd38acbb70a`
- **source:** onboarding
- **slug:** `b-b-la-torretta-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Cairoli, 6, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-torretta-bitritto
- **sito:** https://www.booking.com/hotel/it/b-amp-b-la-torretta-bitritto.it.html
- **Google Maps:** https://maps.google.com/?cid=17404021191742682480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-torretta-bitritto.it.html

### 25. Camere Ad Ore
- **id:** `f1b2eae6-bfe8-45bd-9452-71fdb8819554`
- **source:** onboarding
- **slug:** `camere-ad-ore-bitritto`
- **città:** Bitritto
- **indirizzo:** Via F.lli Bandiera, 13, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-ad-ore-bitritto
- **sito:** https://www.facebook.com/camereadore
- **Google Maps:** https://maps.google.com/?cid=12728142853674534519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-ad-ore-bitritto.it.html

### 26. Dimora Odigitria B&B
- **id:** `6ea0ee97-865d-4aaf-8a89-1a97fc0ccdee`
- **source:** onboarding
- **slug:** `dimora-odigitria-b-b-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Fascilla, 1, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-odigitria-b-b-bitritto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17057468218289787268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-odigitria-b-b-bitritto.it.html

### 27. Hotel New Bari
- **id:** `547670e2-ce84-41cc-95ce-786fc17e3aa4`
- **source:** onboarding
- **slug:** `hotel-new-bari-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Giuseppe Mazzini, 34, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-new-bari-bitritto
- **sito:** https://www.hotelnewbari.it/
- **Google Maps:** https://maps.google.com/?cid=691662904705844287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-new-bari-bitritto.it.html

### 28. Hotel Olivò
- **id:** `d6a348fa-7149-4e9b-91a9-6f641c861493`
- **source:** onboarding
- **slug:** `hotel-olivo-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Carlo Levi, 12, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-olivo-bitritto
- **sito:** https://www.olivohotel.it/
- **Google Maps:** https://maps.google.com/?cid=257374227701365107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-olivo-bitritto.it.html

### 29. Hotel Paradise Rooms
- **id:** `f7ecb2ed-3d1b-4d7e-b212-8ae442eb14e8`
- **source:** onboarding
- **slug:** `hotel-paradise-rooms-bitritto`
- **città:** Bitritto
- **indirizzo:** Largo Vincenzo Carone, 4, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paradise-rooms-bitritto
- **sito:** https://www.paradise-rooms.it/
- **Google Maps:** https://maps.google.com/?cid=1101191683430269369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paradise-rooms-bitritto.it.html

### 30. Il Bergamotto • Affittacamere • Guesthouse • B&B
- **id:** `582983c5-1964-422d-b958-7695a0821e15`
- **source:** onboarding
- **slug:** `il-bergamotto-affittacamere-guesthouse-b-b-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Monsignor Enrico Nicodemo, 16, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-bergamotto-affittacamere-guesthouse-b-b-bitritto
- **sito:** https://www.ilbergamottohome.com/
- **Google Maps:** https://maps.google.com/?cid=13279756544900356822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-bergamotto-affittacamere-guesthouse-b-b-bitritto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

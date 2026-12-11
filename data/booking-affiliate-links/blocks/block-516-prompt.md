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

## Batch 516 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Colle degli Ulivi
- **id:** `165ac9d0-90a6-4ef9-93c6-22b036b1f1df`
- **source:** onboarding
- **slug:** `colle-degli-ulivi-petacciato`
- **città:** Petacciato
- **indirizzo:** Strada Comunale del Bagni, 86038 Petacciato CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colle-degli-ulivi-petacciato
- **sito:** http://agricolledegliulivi.com/
- **Google Maps:** https://maps.google.com/?cid=12397640568498867203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colle-degli-ulivi-petacciato.it.html

### 2. Hotel Di Nardo
- **id:** `999482cc-f761-47a7-a44e-9e3974b353d1`
- **source:** onboarding
- **slug:** `hotel-di-nardo-petacciato`
- **città:** Petacciato
- **indirizzo:** Via Pier Paolo Pasolini, 7, 86038 Petacciato CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-di-nardo-petacciato
- **sito:** http://www.hoteldinardo.com/
- **Google Maps:** https://maps.google.com/?cid=10194122473564504758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-di-nardo-petacciato.it.html

### 3. Residenza B&B Vistamare
- **id:** `5f22cc51-4bf2-4f3c-8933-c94928dde436`
- **source:** onboarding
- **slug:** `residenza-b-b-vistamare-petacciato`
- **città:** Petacciato
- **indirizzo:** Piazza Belvedere, 24, 86038 Petacciato CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-b-b-vistamare-petacciato
- **sito:** http://bb-vistamare.it/
- **Google Maps:** https://maps.google.com/?cid=11213103598534826135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-b-b-vistamare-petacciato.it.html

### 4. B&B MADONIE Guest House
- **id:** `1b247eb8-6ce4-4fee-b087-e2a3cd4dfccd`
- **source:** onboarding
- **slug:** `b-b-madonie-guest-house-petralia-soprana`
- **città:** Petralia Soprana
- **indirizzo:** MADONIE Guest House, 90026 Petralia Soprana PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-madonie-guest-house-petralia-soprana
- **sito:** https://www.airbnb.it/rooms/52102004?preview_for_ml=true&source_impression_id=p3_1678385002_b6fsb8XMD8X%2BwZGF
- **Google Maps:** https://maps.google.com/?cid=2934137055320504147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-madonie-guest-house-petralia-soprana.it.html

### 5. Hotel Residenza Petra
- **id:** `2a363949-b899-46a4-a9cd-d95051ac0718`
- **source:** onboarding
- **slug:** `hotel-residenza-petra-petralia-soprana`
- **città:** Petralia Soprana
- **indirizzo:** Via Errante, 5, 90026 Petralia Soprana PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residenza-petra-petralia-soprana
- **sito:** http://www.residenzapetra.it/
- **Google Maps:** https://maps.google.com/?cid=10665963606725995619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residenza-petra-petralia-soprana.it.html

### 6. LA CASA DEL BORGO
- **id:** `ec162df2-e5d9-4def-b147-3ccd7dbcb892`
- **source:** onboarding
- **slug:** `la-casa-del-borgo-petralia-soprana`
- **città:** Petralia Soprana
- **indirizzo:** Via Nazionale, 27, 90026 Petralia Soprana PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-borgo-petralia-soprana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6560339171823443814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-borgo-petralia-soprana.it.html

### 7. La Casa del Pittore di Petralia
- **id:** `d5b216ee-2d40-48d0-a5d5-05fbff5027a6`
- **source:** onboarding
- **slug:** `la-casa-del-pittore-di-petralia-petralia-soprana`
- **città:** Petralia Soprana
- **indirizzo:** C.so Umberto I, 127, 90026 Petralia Soprana PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-pittore-di-petralia-petralia-soprana
- **sito:** http://www.lacasadelpittorepetralia.it/
- **Google Maps:** https://maps.google.com/?cid=8917085379732386741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-pittore-di-petralia-petralia-soprana.it.html

### 8. Locanda di Cadì
- **id:** `1d265248-12b4-47bc-b511-3688aa4b48d9`
- **source:** onboarding
- **slug:** `locanda-di-cadi-petralia-soprana`
- **città:** Petralia Soprana
- **indirizzo:** Borgo Cipampini, 90026 Petralia Soprana PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-di-cadi-petralia-soprana
- **sito:** http://www.lalocandadicadi.it/
- **Google Maps:** https://maps.google.com/?cid=3202091605031385717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-di-cadi-petralia-soprana.it.html

### 9. Agriturismo Monaco di Mezzo
- **id:** `ea973522-a582-4130-900f-bfe34b2f55c8`
- **source:** onboarding
- **slug:** `agriturismo-monaco-di-mezzo-petralia-sottana`
- **città:** Petralia Sottana
- **indirizzo:** Contrada Monaco di Mezzo, 90027 Petralia Sottana PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-monaco-di-mezzo-petralia-sottana
- **sito:** http://www.monacodimezzo.com/
- **Google Maps:** https://maps.google.com/?cid=4411511526358052252&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-monaco-di-mezzo-petralia-sottana.it.html

### 10. Bed and Breakfast ”Polizzi House”
- **id:** `d22d9e45-2b31-437f-92fc-65e5fff2f907`
- **source:** onboarding
- **slug:** `bed-and-breakfast-polizzi-house-petralia-sottana`
- **città:** Petralia Sottana
- **indirizzo:** Via S. Giuliano, 18-22, 90027 Petralia Sottana PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-polizzi-house-petralia-sottana
- **sito:** https://sites.google.com/view/bed-and-breakfast-polizzihouse?usp=sharing
- **Google Maps:** https://maps.google.com/?cid=17178088787252251030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-polizzi-house-petralia-sottana.it.html

### 11. Casa Lo Iacono
- **id:** `155ed53a-e7d5-43f5-bde8-2e5b6fef9251`
- **source:** onboarding
- **slug:** `casa-lo-iacono-petralia-sottana`
- **città:** Petralia Sottana
- **indirizzo:** SS121, 90027 Petralia Sottana PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-lo-iacono-petralia-sottana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13770063878071340552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-lo-iacono-petralia-sottana.it.html

### 12. Il Castello Ristorante - Pizzeria - Albergo
- **id:** `a69106e2-d65f-46a2-a201-15a003b1448e`
- **source:** onboarding
- **slug:** `il-castello-ristorante-pizzeria-albergo-petralia-sottana`
- **città:** Petralia Sottana
- **indirizzo:** Via Generale di Maria, 27, 90027 Petralia Sottana PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-castello-ristorante-pizzeria-albergo-petralia-sottana
- **sito:** http://www.il-castello.net/
- **Google Maps:** https://maps.google.com/?cid=4273395251146775003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-castello-ristorante-pizzeria-albergo-petralia-sottana.it.html

### 13. La Torre tra terra e cielo
- **id:** `b8514a52-c674-4503-a0b9-470d1e373d1b`
- **source:** onboarding
- **slug:** `la-torre-tra-terra-e-cielo-carassai`
- **città:** Petritoli
- **indirizzo:** Piazza Rocca, 10, 63848 Petritoli FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torre-tra-terra-e-cielo-carassai
- **sito:** https://www.instagram.com/la_torre_tra_terra_e_cielo_?igsh=eHF3ZDh3bHo3MDVn&utm_source=qr
- **Google Maps:** https://maps.google.com/?cid=16760817458661912568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torre-tra-terra-e-cielo-carassai.it.html

### 14. Agriturismo Podere Pansera
- **id:** `2fa5bbd2-3d30-4b54-838e-2a3c60abc540`
- **source:** onboarding
- **slug:** `agriturismo-podere-pansera-petrizzi`
- **città:** Petrizzi
- **indirizzo:** SP118, 88060 Petrizzi CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-pansera-petrizzi
- **sito:** http://www.poderepansera.com/
- **Google Maps:** https://maps.google.com/?cid=16780413176941905528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-pansera-petrizzi.it.html

### 15. B&B Bellavista
- **id:** `08239b82-1322-4c74-a7ee-4b13bfdb9161`
- **source:** onboarding
- **slug:** `b-b-bellavista-pettenasco`
- **città:** Pettenasco
- **indirizzo:** Via Pratolungo, 20, 28028 Pettenasco NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bellavista-pettenasco
- **sito:** https://beb.it/bellavistapettenasco
- **Google Maps:** https://maps.google.com/?cid=3808310676193938879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bellavista-pettenasco.it.html

### 16. B&B Il Barsot
- **id:** `a14bac9e-b1f8-44ff-9396-e5c14ec6aa41`
- **source:** onboarding
- **slug:** `b-b-il-barsot-boccioleto`
- **città:** Pettenasco
- **indirizzo:** Via Pela, 7, 28028 Pettenasco NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-barsot-boccioleto
- **sito:** http://www.ilbarsot.com/
- **Google Maps:** https://maps.google.com/?cid=3701360542105003434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-barsot-boccioleto.it.html

### 17. Campeggio Punta di Crabbia
- **id:** `76132c69-dcff-4641-86c3-dd62243bf5d9`
- **source:** onboarding
- **slug:** `campeggio-punta-di-crabbia-pettenasco`
- **città:** Pettenasco
- **indirizzo:** Via Crabbia, 2/A, 28028 Pettenasco NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campeggio-punta-di-crabbia-pettenasco
- **sito:** http://www.campingpuntacrabbia.it/
- **Google Maps:** https://maps.google.com/?cid=16978325454396497966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campeggio-punta-di-crabbia-pettenasco.it.html

### 18. Hotel Ristorante Giardinetto
- **id:** `5d337ec0-f71e-4c12-ab3a-f7871997f045`
- **source:** onboarding
- **slug:** `hotel-ristorante-giardinetto-pettenasco`
- **città:** Pettenasco
- **indirizzo:** Via Provinciale, 1, 28028 Pettenasco NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-giardinetto-pettenasco
- **sito:** http://www.giardinettohotel.com/
- **Google Maps:** https://maps.google.com/?cid=6843985346002291990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-giardinetto-pettenasco.it.html

### 19. L'Approdo
- **id:** `4d0599c2-c2bd-4a84-b624-c1d69c1f8c74`
- **source:** onboarding
- **slug:** `l-approdo-pettenasco`
- **città:** Pettenasco
- **indirizzo:** Corso Roma, 80, 28028 Pettenasco NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-approdo-pettenasco
- **sito:** http://www.approdohotelorta.com/
- **Google Maps:** https://maps.google.com/?cid=6341288541411799416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-approdo-pettenasco.it.html

### 20. La Sibilla Cusiana Hotel & Residence
- **id:** `042c6cff-ae7d-480f-b2dd-85a493d011ce`
- **source:** onboarding
- **slug:** `la-sibilla-cusiana-hotel-residence-pettenasco`
- **città:** Pettenasco
- **indirizzo:** Via Provinciale, 48, 28028 Pettenasco NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sibilla-cusiana-hotel-residence-pettenasco
- **sito:** http://www.lasibillacusiana.com/
- **Google Maps:** https://maps.google.com/?cid=14298064263877772865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sibilla-cusiana-hotel-residence-pettenasco.it.html

### 21. Ristorante Madonna Della Neve
- **id:** `976af318-ab88-40d3-8aa6-38ae35e8af21`
- **source:** onboarding
- **slug:** `ristorante-madonna-della-neve-pettenasco`
- **città:** Pettenasco
- **indirizzo:** Via Principale, 1, 28028 Pettenasco NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-madonna-della-neve-pettenasco
- **sito:** http://www.madonnadellaneve.net/
- **Google Maps:** https://maps.google.com/?cid=2555035887908953140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-madonna-della-neve-pettenasco.it.html

### 22. B&B Balcone del Biellese Pettinengo
- **id:** `8378abf3-37a6-4dca-8052-fc728184a5d3`
- **source:** onboarding
- **slug:** `b-b-balcone-del-biellese-pettinengo-pettinengo`
- **città:** Pettinengo
- **indirizzo:** Via Ennio Carando, 16, 13843 Pettinengo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-balcone-del-biellese-pettinengo-pettinengo
- **sito:** http://www.balconedelbiellese.com/
- **Google Maps:** https://maps.google.com/?cid=4938239335281515374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-balcone-del-biellese-pettinengo-pettinengo.it.html

### 23. Il Poggio dei Pettirossi
- **id:** `be4711ca-cce7-40f2-9e41-8e9b5329f01a`
- **source:** onboarding
- **slug:** `il-poggio-dei-pettirossi-pettorano-sul-gizio`
- **città:** Pettorano sul Gizio
- **indirizzo:** Via Vallelarga, 29, 67034 Pettorano sul Gizio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-poggio-dei-pettirossi-pettorano-sul-gizio
- **sito:** http://www.poggiodeipettirossi.it/
- **Google Maps:** https://maps.google.com/?cid=3141671525791476053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-poggio-dei-pettirossi-pettorano-sul-gizio.it.html

### 24. Affittacamere Santino's house - CIN: IT004163B4IOUF7XOX
- **id:** `b98028f5-eed4-4524-81cb-11651c6d5448`
- **source:** onboarding
- **slug:** `affittacamere-santino-s-house-cin-it004163b4iouf-peveragno`
- **città:** Peveragno
- **indirizzo:** Via del Lazzaretto, 14, 12016 Peveragno CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-santino-s-house-cin-it004163b4iouf-peveragno
- **sito:** https://www.santinoshouse.it/
- **Google Maps:** https://maps.google.com/?cid=1133516353323757384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-santino-s-house-cin-it004163b4iouf-peveragno.it.html

### 25. Agriturismo B&B Ciabot Besimauda
- **id:** `9fbe7c5f-5bd5-4228-8b8f-fe3c43a6a36f`
- **source:** onboarding
- **slug:** `agriturismo-b-b-ciabot-besimauda-peveragno`
- **città:** Peveragno
- **indirizzo:** Via Brard 58 fraz.San Giovenale - Peveragno (CN), 12016 Peveragno CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-b-b-ciabot-besimauda-peveragno
- **sito:** http://www.ciabotbesimauda.it/
- **Google Maps:** https://maps.google.com/?cid=11088825264417719010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-b-b-ciabot-besimauda-peveragno.it.html

### 26. Alpuntogiusto
- **id:** `ba02b49d-4b1f-4b4e-8e7d-3af5bf3b59a1`
- **source:** onboarding
- **slug:** `alpuntogiusto-peveragno`
- **città:** Peveragno
- **indirizzo:** Via Colletto, 9, 12016 Peveragno CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alpuntogiusto-peveragno
- **sito:** https://www.alpuntogiusto.eu/
- **Google Maps:** https://maps.google.com/?cid=307961872310222542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alpuntogiusto-peveragno.it.html

### 27. A Casa di Anna
- **id:** `0e8d94ce-2075-4495-8753-09a37ff10137`
- **source:** onboarding
- **slug:** `a-casa-di-anna-pezzolo-valle-uzzone`
- **città:** Pezzolo Valle Uzzone
- **indirizzo:** Via Roma, 3, 12070 Pezzolo Valle Uzzone CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-anna-pezzolo-valle-uzzone
- **sito:** https://hotel-stay.eu/a-casa-di-anna-pezzolo-valle-uzzone-italy
- **Google Maps:** https://maps.google.com/?cid=6673732887008512632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-anna-pezzolo-valle-uzzone.it.html

### 28. B&B POGGIO DELLE GINESTRE
- **id:** `ecad16c9-e1d7-4750-8ee7-c1c1bc232bee`
- **source:** onboarding
- **slug:** `b-b-poggio-delle-ginestre-pezzolo-valle-uzzone`
- **città:** Pezzolo Valle Uzzone
- **indirizzo:** Frazione Gorrino 29, 12070 Pezzolo Valle Uzzone CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-poggio-delle-ginestre-pezzolo-valle-uzzone
- **sito:** http://www.poggiodelleginestre.com/
- **Google Maps:** https://maps.google.com/?cid=16552341497206777124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-poggio-delle-ginestre-pezzolo-valle-uzzone.it.html

### 29. Arizona Biltmore, LXR Hotels & Resorts
- **id:** `14638af3-4566-4435-a1bc-a8a8524d9953`
- **source:** onboarding
- **slug:** `arizona-biltmore-lxr-hotels-resorts-phoenix-2`
- **città:** Phoenix
- **indirizzo:** 2400 E Missouri Ave, Phoenix, AZ 85016
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arizona-biltmore-lxr-hotels-resorts-phoenix-2
- **sito:** https://www.hilton.com/en/hotels/phxbmol-arizona-biltmore/?SEO_id=GMB-AMER-OL-PHXBMOL
- **Google Maps:** https://maps.google.com/?cid=9326599692241325041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arizona-biltmore-lxr-hotels-resorts-phoenix-2.it.html

### 30. FOUND:RE Phoenix Hotel
- **id:** `2b9e5909-9ef7-4974-91ab-547084488856`
- **source:** onboarding
- **slug:** `found-re-phoenix-hotel-phoenix-2`
- **città:** Phoenix
- **indirizzo:** 1100 N Central Ave, Phoenix, AZ 85004
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/found-re-phoenix-hotel-phoenix-2
- **sito:** https://www.foundrehotels.com/
- **Google Maps:** https://maps.google.com/?cid=4516524320387997258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/found-re-phoenix-hotel-phoenix-2.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

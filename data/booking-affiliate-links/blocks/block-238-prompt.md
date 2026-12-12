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

## Batch 238 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ristorante La Locanda
- **id:** `45adcb11-3816-4166-ac3c-55140049d075`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-locanda-cadrezzate-con-osmate`
- **città:** Cadrezzate con Osmate
- **indirizzo:** Piazza Garibaldi, 61, 21062 Cadrezzate con Osmate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-locanda-cadrezzate-con-osmate
- **sito:** https://hotellocanda.it/
- **Google Maps:** https://maps.google.com/?cid=17972297342183323495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-locanda-cadrezzate-con-osmate.it.html

### 2. Agriturismo alle Rive
- **id:** `0263bbe5-e9ef-42eb-8c06-97c415f059fe`
- **source:** onboarding
- **slug:** `agriturismo-alle-rive-caerano-di-san-marco`
- **città:** Caerano di San Marco
- **indirizzo:** Via Mercato Vecchio, 39, 31031 Caerano di San Marco TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alle-rive-caerano-di-san-marco
- **sito:** https://airbb.cyou/agriturismo-alle-rive-tantjg
- **Google Maps:** https://maps.google.com/?cid=6008881615435439811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alle-rive-caerano-di-san-marco.it.html

### 3. B&B all'Attico
- **id:** `bbbf6431-fdf0-49b7-adc6-589930652a20`
- **source:** onboarding
- **slug:** `b-b-all-attico-caerano-di-san-marco`
- **città:** Caerano di San Marco
- **indirizzo:** P.za Martiri della Libertà, 11, 31031 Caerano di San Marco TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-all-attico-caerano-di-san-marco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16827091803766488423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-all-attico-caerano-di-san-marco.it.html

### 4. Bed & Breakfast Millennio
- **id:** `8628c3f2-2bc2-4967-8baa-094f5b4efc39`
- **source:** onboarding
- **slug:** `bed-breakfast-millennio-caerano-di-san-marco`
- **città:** Caerano di San Marco
- **indirizzo:** Via S. Francesco, 44, 31031 Caerano di San Marco TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-millennio-caerano-di-san-marco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8262023669854353553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-millennio-caerano-di-san-marco.it.html

### 5. Casale dei Pra' Affittacamere
- **id:** `4c76092f-67ee-436a-a227-faedd8fe5c90`
- **source:** onboarding
- **slug:** `casale-dei-pra-affittacamere-caerano-di-san-marco`
- **città:** Caerano di San Marco
- **indirizzo:** Via Pra de Roda, 10-10/A, 31031 Caerano di San Marco TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-dei-pra-affittacamere-caerano-di-san-marco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14300683511807226083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-dei-pra-affittacamere-caerano-di-san-marco.it.html

### 6. La Vispa Teresa B&B
- **id:** `b5c454ac-61c8-4f97-b285-9a5aa99980e7`
- **source:** onboarding
- **slug:** `la-vispa-teresa-b-b-cafasse`
- **città:** Cafasse
- **indirizzo:** via case Togliatti 5 - località, 10070 Plassa-togliatti TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vispa-teresa-b-b-cafasse
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9051664175644488338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vispa-teresa-b-b-cafasse.it.html

### 7. Le Finestre sui Canali
- **id:** `a7d09b6b-937a-40c7-8c25-32f23af8de54`
- **source:** onboarding
- **slug:** `le-finestre-sui-canali-cafasse`
- **città:** Cafasse
- **indirizzo:** Vicolo Cubito, 18, 10070 Cafasse TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-finestre-sui-canali-cafasse
- **sito:** https://lefinestresuicanali.com/
- **Google Maps:** https://maps.google.com/?cid=16176531552703671766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-finestre-sui-canali-cafasse.it.html

### 8. Agriturismo Il Capitano
- **id:** `0223b58d-f6e8-4dda-a2ee-3b90b391b470`
- **source:** onboarding
- **slug:** `agriturismo-il-capitano-caggiano`
- **città:** Caggiano
- **indirizzo:** Località Mozzone, 84030 Caggiano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-capitano-caggiano
- **sito:** https://farmhouse-il-capitano.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=226712073815723243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-capitano-caggiano.it.html

### 9. Hotel Pino
- **id:** `dd5f9520-f69e-41ca-b00d-d959685ff996`
- **source:** onboarding
- **slug:** `hotel-pino-caggiano`
- **città:** Caggiano
- **indirizzo:** Via Principessa Elena, 24, 84030 Caggiano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pino-caggiano
- **sito:** http://www.hotelpino.eu/
- **Google Maps:** https://maps.google.com/?cid=2709212084668283131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pino-caggiano.it.html

### 10. Locanda Severino
- **id:** `f2c15396-c019-494b-8795-a520043aa49f`
- **source:** onboarding
- **slug:** `locanda-severino-caggiano`
- **città:** Caggiano
- **indirizzo:** Largo Re Galantuomo, 11, 84030 Caggiano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-severino-caggiano
- **sito:** http://locandaseverino.com/
- **Google Maps:** https://maps.google.com/?cid=15056314555691346940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-severino-caggiano.it.html

### 11. B&B La Corte di Nonna Quercia
- **id:** `eba7c874-e21f-4696-8c01-74ecb31dc491`
- **source:** onboarding
- **slug:** `b-b-la-corte-di-nonna-quercia-cagli`
- **città:** Cagli
- **indirizzo:** SP111, 2, 61043 Cagli PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-di-nonna-quercia-cagli
- **sito:** https://www.facebook.com/NonnaQuerciaFurlo/
- **Google Maps:** https://maps.google.com/?cid=12978274980578460481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-di-nonna-quercia-cagli.it.html

### 12. B&B Relais Druda
- **id:** `21af3d49-b3fb-4637-ae83-88576fc0be72`
- **source:** onboarding
- **slug:** `b-b-relais-druda-cagli`
- **città:** Cagli
- **indirizzo:** Via Atanagi, 38, 61043 Cagli PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-relais-druda-cagli
- **sito:** https://druda.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=400987734204241800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-relais-druda-cagli.it.html

### 13. Bed & Breakfast del Teatro
- **id:** `ef2c1017-7958-4473-861a-2e31c811e6f9`
- **source:** onboarding
- **slug:** `bed-breakfast-del-teatro-cagli`
- **città:** Cagli
- **indirizzo:** Via Giacomo Leopardi, 28, 61043 Cagli PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-del-teatro-cagli
- **sito:** http://www.bbdelteatro.it/
- **Google Maps:** https://maps.google.com/?cid=15346830288836300171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-del-teatro-cagli.it.html

### 14. Cielo e Nuvole
- **id:** `e6351f40-d928-4d60-85b0-88a9283fbea7`
- **source:** onboarding
- **slug:** `cielo-e-nuvole-cagli`
- **città:** Cagli
- **indirizzo:** V. Piero Gobetti, 15, 61043 Cagli PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cielo-e-nuvole-cagli
- **sito:** https://www.cieloenuvole.it/
- **Google Maps:** https://maps.google.com/?cid=14594806865879233726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cielo-e-nuvole-cagli.it.html

### 15. Hotel Pineta Snc
- **id:** `05a0c19d-37a9-41ab-bd7c-1298244f7d5b`
- **source:** onboarding
- **slug:** `hotel-pineta-snc-cagli`
- **città:** Cagli
- **indirizzo:** Viale della Vittoria, 15, 61043 Cagli PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pineta-snc-cagli
- **sito:** http://www.hpineta.com/
- **Google Maps:** https://maps.google.com/?cid=12032609940246421340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pineta-snc-cagli.it.html

### 16. La Rosa Rossa
- **id:** `148cf6f0-f4b6-470e-a27b-7aac4534a62a`
- **source:** onboarding
- **slug:** `la-rosa-rossa-cagli`
- **città:** Cagli
- **indirizzo:** Via del Burano, 1, 61043 Cagli PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-rossa-cagli
- **sito:** https://rosarossa.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=7500454681615395718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-rossa-cagli.it.html

### 17. La Tana del Furlo B&B
- **id:** `ec8b070b-9eef-48a4-a97f-c4d064a5a6bd`
- **source:** onboarding
- **slug:** `la-tana-del-furlo-b-b-cagli`
- **città:** Cagli
- **indirizzo:** STRADA MONTE PAGANUCCIO, 14, 61043 Cagli PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tana-del-furlo-b-b-cagli
- **sito:** https://www.latanadelfurlo.it/it/
- **Google Maps:** https://maps.google.com/?cid=8087610250757600615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tana-del-furlo-b-b-cagli.it.html

### 18. Residence La Collinetta - Hotel
- **id:** `15287914-7d20-427a-8676-ae187b461f01`
- **source:** onboarding
- **slug:** `residence-la-collinetta-hotel-cagli`
- **città:** Cagli
- **indirizzo:** Via Cà Lupo, 27, 61043 Cagli PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-la-collinetta-hotel-cagli
- **sito:** http://www.residencelacollinetta.com/
- **Google Maps:** https://maps.google.com/?cid=14972334319047715829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-la-collinetta-hotel-cagli.it.html

### 19. San Pietro Fuori le Mura B&B
- **id:** `399f1870-0722-41a8-8b2a-a9b9f7c87c7f`
- **source:** onboarding
- **slug:** `san-pietro-fuori-le-mura-b-b-cagli`
- **città:** Cagli
- **indirizzo:** Via Corvalan, 61043 Cagli PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-pietro-fuori-le-mura-b-b-cagli
- **sito:** https://www.bebsanpietrofuorilemuracagli.it/
- **Google Maps:** https://maps.google.com/?cid=10377710390926874703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-pietro-fuori-le-mura-b-b-cagli.it.html

### 20. A View On Cagliari | Bed&Breakfast Centro Cagliari
- **id:** `79af99df-e654-47fa-ab9e-b51d1e0282cb`
- **source:** onboarding
- **slug:** `a-view-on-cagliari-bed-breakfast-centro-cagliari-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Sant'Alenixedda, 15, 09128 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-view-on-cagliari-bed-breakfast-centro-cagliari-cagliari
- **sito:** http://www.aviewoncagliari.com/
- **Google Maps:** https://maps.google.com/?cid=3875329975342397209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-view-on-cagliari-bed-breakfast-centro-cagliari-cagliari.it.html

### 21. Affittacamere B&B Sardinia Domus
- **id:** `09a93f39-fd5a-4c0d-997b-ac90bcf7b6bb`
- **source:** onboarding
- **slug:** `affittacamere-b-b-sardinia-domus-cagliari`
- **città:** Cagliari
- **indirizzo:** Largo Carlo Felice, 26, 09124 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-b-b-sardinia-domus-cagliari
- **sito:** https://www.sardiniadomus.it/
- **Google Maps:** https://maps.google.com/?cid=6146178080249601951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-b-b-sardinia-domus-cagliari.it.html

### 22. Albergo Diffuso Birkin Castello
- **id:** `0ce9c5f7-84bc-458c-a617-c12b7df54bdb`
- **source:** onboarding
- **slug:** `albergo-diffuso-birkin-castello-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Alberto Lamarmora, 116, 09124 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-birkin-castello-cagliari
- **sito:** https://birkinhotel.com/birkin-castello/
- **Google Maps:** https://maps.google.com/?cid=7191439839840656064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-birkin-castello-cagliari.it.html

### 23. Albergo La Perla
- **id:** `c9aa7811-e343-4d2c-87ee-d52454ac6c34`
- **source:** onboarding
- **slug:** `albergo-la-perla-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Sardegna, 18, 09124 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-perla-cagliari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7397535288744266773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-perla-cagliari.it.html

### 24. Almarì Bed and Breakfast
- **id:** `bd729961-0904-4257-9eee-13021648a8e7`
- **source:** onboarding
- **slug:** `almari-bed-and-breakfast-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Lepanto, 78, 09124 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/almari-bed-and-breakfast-cagliari
- **sito:** https://almaribb.it/
- **Google Maps:** https://maps.google.com/?cid=9496484382630108295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/almari-bed-and-breakfast-cagliari.it.html

### 25. B&B La Plaia - Bed and breakfast
- **id:** `7b0f7837-3373-474b-9beb-1ea8d007edfe`
- **source:** onboarding
- **slug:** `b-b-la-plaia-bed-and-breakfast-cagliari`
- **città:** Cagliari
- **indirizzo:** Viale la Plaia, 26, 09123 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-plaia-bed-and-breakfast-cagliari
- **sito:** https://beb.it/laplaiacagliari
- **Google Maps:** https://maps.google.com/?cid=3583235873260749506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-plaia-bed-and-breakfast-cagliari.it.html

### 26. Bed & Breakfast Il Carignano
- **id:** `c0577e44-3211-4131-90d8-a3445895af1f`
- **source:** onboarding
- **slug:** `bed-breakfast-il-carignano-carignano`
- **città:** Cagliari
- **indirizzo:** Vico I Principe di Carignano, 11, 09134 Cagliari CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-il-carignano-carignano
- **sito:** https://www.ilcarignano.com/
- **Google Maps:** https://maps.google.com/?cid=13117158284713827710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-il-carignano-carignano.it.html

### 27. Bed & Breakfast Mareya
- **id:** `f2cd4df7-ccbe-4998-9bdb-56c678189231`
- **source:** onboarding
- **slug:** `bed-breakfast-mareya-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Francesco Alziator, 4, 09126 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-mareya-cagliari
- **sito:** http://www.bbcagliarimareya.com/
- **Google Maps:** https://maps.google.com/?cid=8477549180872483528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-mareya-cagliari.it.html

### 28. Bed and Breakfast Al Solemar Cagliari centro
- **id:** `1c8146ac-af5a-4ded-bd5e-0de9cdbd9d78`
- **source:** onboarding
- **slug:** `bed-and-breakfast-al-solemar-cagliari-centro-cagliari`
- **città:** Cagliari
- **indirizzo:** Viale Armando Diaz, 150, 09125 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-al-solemar-cagliari-centro-cagliari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12864649918654444200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-al-solemar-cagliari-centro-cagliari.it.html

### 29. Bed and Breakfast CAGLIARI CITY
- **id:** `789393bf-099c-4a6e-8a49-c5e6e7a86526`
- **source:** onboarding
- **slug:** `bed-and-breakfast-cagliari-city-cagliari`
- **città:** Cagliari
- **indirizzo:** Via Giovanni Carbonazzi, 10, 09123 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-cagliari-city-cagliari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15146989598904261521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-cagliari-city-cagliari.it.html

### 30. Bed and Breakfast Qaral (CIN: IT092009C1000E4300)
- **id:** `1a7a578b-ab70-46f7-b0c4-006c061ad284`
- **source:** onboarding
- **slug:** `bed-and-breakfast-qaral-cin-it092009c1000e4300-cagliari`
- **città:** Cagliari
- **indirizzo:** Vico II S. Giovanni, 1, 09124 Cagliari CA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-qaral-cin-it092009c1000e4300-cagliari
- **sito:** http://www.qaral.it/
- **Google Maps:** https://maps.google.com/?cid=563708873609089209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-qaral-cin-it092009c1000e4300-cagliari.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

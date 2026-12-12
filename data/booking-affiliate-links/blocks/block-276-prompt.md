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

## Batch 276 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. RistoMuseo l'Orecchietta B&b da Ercole all'Orecchietta
- **id:** `e18e3feb-9bd5-4239-a506-9eebf0043d0b`
- **source:** onboarding
- **slug:** `ristomuseo-l-orecchietta-b-b-da-ercole-all-orecc-candela`
- **città:** Candela
- **indirizzo:** Localita casone la pescara, snc, 71024 Candela FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristomuseo-l-orecchietta-b-b-da-ercole-all-orecc-candela
- **sito:** https://www.ristomuseolorecchietta-bb.it/
- **Google Maps:** https://maps.google.com/?cid=4333958528359088249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristomuseo-l-orecchietta-b-b-da-ercole-all-orecc-candela.it.html

### 2. Villa Di Miscio
- **id:** `f6dc7397-4b84-449b-aa62-14098f7bb411`
- **source:** onboarding
- **slug:** `villa-di-miscio-candela`
- **città:** Candela
- **indirizzo:** Viale S. Rocco, 2, 71028 Sant'Agata di Puglia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-di-miscio-candela
- **sito:** https://www.hotelsandiamo.com/villa-di-miscio/
- **Google Maps:** https://maps.google.com/?cid=3523510260663944188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-di-miscio-candela.it.html

### 3. Villa Genny
- **id:** `53a68057-e7f5-4bbc-bb34-67e75abe7dec`
- **source:** onboarding
- **slug:** `villa-genny-candela`
- **città:** Candela
- **indirizzo:** Viale Regina Margherita, 5, 71024 Candela FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-genny-candela
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4809258938950422427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-genny-candela.it.html

### 4. Affittacamere Piazza Castello
- **id:** `b7baaffa-5cb2-4646-bed1-63e8e161967c`
- **source:** onboarding
- **slug:** `affittacamere-piazza-castello-candelo`
- **città:** Candelo
- **indirizzo:** Piazza Castello, 20, 13878 Candelo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-piazza-castello-candelo
- **sito:** https://dineit.cyou/affittacamere-piazza-castello-rajw3m
- **Google Maps:** https://maps.google.com/?cid=4456566207013138340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-piazza-castello-candelo.it.html

### 5. Agriturismo "Casa di Piero e Marilena"
- **id:** `ae79d976-fa90-49da-85e1-b61c3ef38121`
- **source:** onboarding
- **slug:** `agriturismo-casa-di-piero-e-marilena-candelo`
- **città:** Candelo
- **indirizzo:** Via Mulini, 64, 13878 Candelo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-di-piero-e-marilena-candelo
- **sito:** https://www.aziendaagricolatibaldi.com/agriturismo
- **Google Maps:** https://maps.google.com/?cid=11190439292823634894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-di-piero-e-marilena-candelo.it.html

### 6. B&B Casa Dolce Casa
- **id:** `811a06e2-70f2-4d63-a279-503602af6fe9`
- **source:** onboarding
- **slug:** `b-b-casa-dolce-casa-candelo`
- **città:** Candelo
- **indirizzo:** Via Sandigliano, 89, 13878 Candelo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-dolce-casa-candelo
- **sito:** http://www.casadolcecasacandelo.com/
- **Google Maps:** https://maps.google.com/?cid=6620711985832064859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-dolce-casa-candelo.it.html

### 7. B&B Il Cortiletto
- **id:** `b01e6b9a-8d88-45ff-b63b-bbabbab1eaa4`
- **source:** onboarding
- **slug:** `b-b-il-cortiletto-candelo`
- **città:** Candelo
- **indirizzo:** Via Carmine, 5, 13878 Candelo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cortiletto-candelo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12394682544131440473&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cortiletto-candelo.it.html

### 8. B&B Villa Luisa
- **id:** `49cb058a-0180-45cb-a8bc-15b550792ce8`
- **source:** onboarding
- **slug:** `b-b-villa-luisa-candelo`
- **città:** Candelo
- **indirizzo:** Via Pietro Micca, 40, 13878 Candelo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-luisa-candelo
- **sito:** https://www.villaluisabb.it/
- **Google Maps:** https://maps.google.com/?cid=5006979731127367238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-luisa-candelo.it.html

### 9. BB • Borgo Biella - Candelo
- **id:** `b226bddf-0d24-43f4-b429-68a51ac5b7c2`
- **source:** onboarding
- **slug:** `bb-borgo-biella-candelo-candelo`
- **città:** Candelo
- **indirizzo:** Via Pietro Micca, n° 1, 13878 Candelo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-borgo-biella-candelo-candelo
- **sito:** http://www.borgobiella.com/
- **Google Maps:** https://maps.google.com/?cid=6823230255844538918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-borgo-biella-candelo-candelo.it.html

### 10. BB • Borgo Biella Bis - Soggiorni turistici
- **id:** `18228ab6-e447-4c1b-9fea-4ff8c6cda295`
- **source:** onboarding
- **slug:** `bb-borgo-biella-bis-soggiorni-turistici-candelo`
- **città:** Candelo
- **indirizzo:** Via Moglia, 2, 13878 Candelo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-borgo-biella-bis-soggiorni-turistici-candelo
- **sito:** http://borgobiella.com/
- **Google Maps:** https://maps.google.com/?cid=3945973152744964870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-borgo-biella-bis-soggiorni-turistici-candelo.it.html

### 11. BB • Borgo Biella Tree
- **id:** `ec7bb6d1-9c1c-4357-97ce-2242fb083eb6`
- **source:** onboarding
- **slug:** `bb-borgo-biella-tree-candelo`
- **città:** Candelo
- **indirizzo:** Via Moglia, 2, 13878 Candelo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-borgo-biella-tree-candelo
- **sito:** https://www.borgobiella.com/
- **Google Maps:** https://maps.google.com/?cid=8439262935447063626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-borgo-biella-tree-candelo.it.html

### 12. La terrazza sul Ricetto GuestHouse
- **id:** `e3333676-d612-40f7-83b0-9d9438ce9b9e`
- **source:** onboarding
- **slug:** `la-terrazza-sul-ricetto-guesthouse-candelo`
- **città:** Candelo
- **indirizzo:** Via Roma, 13, 13878 Candelo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-sul-ricetto-guesthouse-candelo
- **sito:** http://www.laterrazzasulricetto.it/
- **Google Maps:** https://maps.google.com/?cid=1833745399556915219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-sul-ricetto-guesthouse-candelo.it.html

### 13. Antharesworld
- **id:** `dc44468a-10a2-4e35-8c65-80f310710d91`
- **source:** onboarding
- **slug:** `antharesworld-candia-canavese`
- **città:** Candia Canavese
- **indirizzo:** Via Lido, 33, 10010 Candia Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antharesworld-candia-canavese
- **sito:** http://www.antharesworld.com/
- **Google Maps:** https://maps.google.com/?cid=7763010793064378642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antharesworld-candia-canavese.it.html

### 14. B&B Lacasagialladiluca di Fabio Comazzi
- **id:** `0e0e3084-00c7-442a-95d0-828e69215575`
- **source:** onboarding
- **slug:** `b-b-lacasagialladiluca-di-fabio-comazzi-candia-canavese`
- **città:** Candia Canavese
- **indirizzo:** Via Cairelli, 2, 10035 Mazzè TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lacasagialladiluca-di-fabio-comazzi-candia-canavese
- **sito:** http://www.lacasagialladiluca.it/
- **Google Maps:** https://maps.google.com/?cid=11071060801429913155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lacasagialladiluca-di-fabio-comazzi-candia-canavese.it.html

### 15. B&B Poesie di Viaggio
- **id:** `8f24b8f5-d7f3-47d4-8475-c4bbaa405639`
- **source:** onboarding
- **slug:** `b-b-poesie-di-viaggio-candia-canavese`
- **città:** Candia Canavese
- **indirizzo:** Via Stazione, 29, 10010 Candia Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-poesie-di-viaggio-candia-canavese
- **sito:** http://www.poesiediviaggio.it/
- **Google Maps:** https://maps.google.com/?cid=1454085840646763204&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-poesie-di-viaggio-candia-canavese.it.html

### 16. DE SANTI B&B
- **id:** `a9784cef-0fce-421e-9975-74d9bbed12cc`
- **source:** onboarding
- **slug:** `de-santi-b-b-candia-canavese`
- **città:** Candia Canavese
- **indirizzo:** Via Roma, 79, 10010 Candia Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/de-santi-b-b-candia-canavese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2984244117111843718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/de-santi-b-b-candia-canavese.it.html

### 17. Residenza del Lago
- **id:** `8c8f1304-d1d7-4d1d-abe4-294cf1f82f07`
- **source:** onboarding
- **slug:** `residenza-del-lago-candia-canavese`
- **città:** Candia Canavese
- **indirizzo:** Via Roma, 48Bis, 10010 Candia Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-del-lago-candia-canavese
- **sito:** http://www.residenzadelago.it/
- **Google Maps:** https://maps.google.com/?cid=9693814122423292565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-del-lago-candia-canavese.it.html

### 18. Stella Bianca
- **id:** `75b10738-abf4-4acd-a0cf-dde95ed8ba09`
- **source:** onboarding
- **slug:** `stella-bianca-candia-canavese`
- **città:** Candia Canavese
- **indirizzo:** Via Scarmagno, 7, 10010 Bessolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-bianca-candia-canavese
- **sito:** https://hotel-stella-bianca.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=13439177232084901323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-bianca-candia-canavese.it.html

### 19. FLU Bed & Breakfast
- **id:** `af74755c-ac0e-4f53-a525-57be2b6fe30d`
- **source:** onboarding
- **slug:** `flu-bed-breakfast-candia-lomellina`
- **città:** Candia Lomellina
- **indirizzo:** Via Roma, 27, 27020 San Giorgio di Lomellina PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/flu-bed-breakfast-candia-lomellina
- **sito:** https://www.bedandbreakfastlomellina.it/
- **Google Maps:** https://maps.google.com/?cid=1631845672682370066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/flu-bed-breakfast-candia-lomellina.it.html

### 20. Locanda Ca' Novelli
- **id:** `3459af28-5466-4ddc-b21d-07dba5f78bf7`
- **source:** onboarding
- **slug:** `locanda-ca-novelli-candia-lomellina`
- **città:** Candia Lomellina
- **indirizzo:** Via Cesare Balbo, 14, 15040 Frassineto Po AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-ca-novelli-candia-lomellina
- **sito:** http://www.locandacanovelli.com/
- **Google Maps:** https://maps.google.com/?cid=7280386083339797530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-ca-novelli-candia-lomellina.it.html

### 21. Green Resort De Marco
- **id:** `6319bca5-45bc-4698-9065-9d70822c5a46`
- **source:** onboarding
- **slug:** `green-resort-de-marco-candida`
- **città:** Candida
- **indirizzo:** contrada campore, 83040 Chiusano di San Domenico AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-resort-de-marco-candida
- **sito:** http://www.greenresortdemarco.it/
- **Google Maps:** https://maps.google.com/?cid=8349219701958691838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-resort-de-marco-candida.it.html

### 22. B&B Il Girasole
- **id:** `b169b4a3-3000-4477-b617-5dc6ed734d8f`
- **source:** onboarding
- **slug:** `b-b-il-girasole-candidoni`
- **città:** Candidoni
- **indirizzo:** Via Firenze, 89023 Laureana di Borrello RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-girasole-candidoni
- **sito:** https://www.facebook.com/girasole.beb/
- **Google Maps:** https://maps.google.com/?cid=9171012842358556598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-girasole-candidoni.it.html

### 23. I due Leoni bed and breakfast
- **id:** `ae412f61-af44-493a-b5b6-d0a95efb21c4`
- **source:** onboarding
- **slug:** `i-due-leoni-bed-and-breakfast-candidoni`
- **città:** Candidoni
- **indirizzo:** Via Prazza, 6, 89023 Laureana di Borrello RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-due-leoni-bed-and-breakfast-candidoni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7346642150788972095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-due-leoni-bed-and-breakfast-candidoni.it.html

### 24. Sopra le Laure B&B
- **id:** `071960ab-662c-40f5-a363-8141b7f87b37`
- **source:** onboarding
- **slug:** `sopra-le-laure-b-b-candidoni`
- **città:** Candidoni
- **indirizzo:** Via Sant'Anna, 116, 89023 Laureana di Borrello RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sopra-le-laure-b-b-candidoni
- **sito:** http://www.sopralelaure.it/
- **Google Maps:** https://maps.google.com/?cid=4136886500386740565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sopra-le-laure-b-b-candidoni.it.html

### 25. B&B La Corte
- **id:** `00d7baba-8234-479b-ab25-47e1faa516db`
- **source:** onboarding
- **slug:** `b-b-la-corte-candiolo`
- **città:** Candiolo
- **indirizzo:** Via Roma, 5, 10060 Candiolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-candiolo
- **sito:** http://www.lacortecandiolo.com/
- **Google Maps:** https://maps.google.com/?cid=17279914619050956319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-candiolo.it.html

### 26. Bed And Breakfast La Dama
- **id:** `69252d17-4888-4acf-a379-7844d8928ebb`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-dama-candiolo`
- **città:** Candiolo
- **indirizzo:** Via Torino, 13, 10060 Candiolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-dama-candiolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17508880943020352652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-dama-candiolo.it.html

### 27. Green Class Hotel Candiolo
- **id:** `4088456b-f0ac-4c8f-9e9c-b2e906ee20df`
- **source:** onboarding
- **slug:** `green-class-hotel-candiolo-candiolo`
- **città:** Candiolo
- **indirizzo:** Via Sestriere, 12, 10060 Candiolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-class-hotel-candiolo-candiolo
- **sito:** https://www.candiolohotel.it/
- **Google Maps:** https://maps.google.com/?cid=8445153917622793465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-class-hotel-candiolo-candiolo.it.html

### 28. B&B Ca' dell'Angelo
- **id:** `7cf90794-9dff-4d58-963d-d50cfc9458c7`
- **source:** onboarding
- **slug:** `b-b-ca-dell-angelo-canegrate`
- **città:** Canegrate
- **indirizzo:** Largo S. Angelo, 9, 20039 Canegrate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-dell-angelo-canegrate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13598886661291232608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-dell-angelo-canegrate.it.html

### 29. B&B Corte Cercle
- **id:** `6ed1e364-d147-4845-958d-f0bc323e0365`
- **source:** onboarding
- **slug:** `b-b-corte-cercle-canegrate`
- **città:** Canegrate
- **indirizzo:** Via Como, 22, 20010 Canegrate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-cercle-canegrate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7631232177297684298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-cercle-canegrate.it.html

### 30. B&B Stazione
- **id:** `9ee0f251-cec0-49fb-bdfa-d515fff1b433`
- **source:** onboarding
- **slug:** `b-b-stazione-canegrate`
- **città:** Canegrate
- **indirizzo:** Via Magenta, 1, 20010 Canegrate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stazione-canegrate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13396608162301785800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stazione-canegrate.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

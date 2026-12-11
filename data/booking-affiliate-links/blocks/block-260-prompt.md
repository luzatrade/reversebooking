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

## Batch 260 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Cenobio dei Dogi
- **id:** `f8aaefbe-c370-4c94-b744-3c594bc44731`
- **source:** onboarding
- **slug:** `hotel-cenobio-dei-dogi-avegno`
- **città:** Camogli
- **indirizzo:** Via Nicolò Cuneo, 34, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cenobio-dei-dogi-avegno
- **sito:** https://www.cenobio.it/it/home?utm_source=google&utm_medium=organic&utm_campaign=googlemybusiness
- **Google Maps:** https://maps.google.com/?cid=4776395098921143936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cenobio-dei-dogi-avegno.it.html

### 2. Hotel La Camogliese
- **id:** `dc0dcd39-f89d-4d40-8cbc-ff26a438dea4`
- **source:** onboarding
- **slug:** `hotel-la-camogliese-camogli`
- **città:** Camogli
- **indirizzo:** Via Giuseppe Garibaldi, 55, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-camogliese-camogli
- **sito:** http://www.lacamogliese.it/
- **Google Maps:** https://maps.google.com/?cid=5728240957706243635&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-camogliese-camogli.it.html

### 3. La Casa di Alessia
- **id:** `c5ba3eb7-47fa-4a1c-a860-824a76977587`
- **source:** onboarding
- **slug:** `la-casa-di-alessia-camogli`
- **città:** Camogli
- **indirizzo:** Salita Giacomo Favale, 5, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-alessia-camogli
- **sito:** https://lacasadialessia.top/
- **Google Maps:** https://maps.google.com/?cid=15986375032327552488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-alessia-camogli.it.html

### 4. La CONCHIGLIA - Bed & Breakfast
- **id:** `69ed1c48-ad11-4492-a4dc-b0a4f6add711`
- **source:** onboarding
- **slug:** `la-conchiglia-bed-breakfast-camogli`
- **città:** Camogli
- **indirizzo:** Via Romana, 5, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-conchiglia-bed-breakfast-camogli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5057239616270128143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-conchiglia-bed-breakfast-camogli.it.html

### 5. La Priaguea - House Beach
- **id:** `d4823787-4b81-4024-8bc9-3bf834c68f59`
- **source:** onboarding
- **slug:** `la-priaguea-house-beach-camogli`
- **città:** Camogli
- **indirizzo:** Via Giuseppe Garibaldi, 89, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-priaguea-house-beach-camogli
- **sito:** https://www.lapriaguea.it/it/
- **Google Maps:** https://maps.google.com/?cid=14367913487607901244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-priaguea-house-beach-camogli.it.html

### 6. Locanda I Tre Merli
- **id:** `6656a9a9-9c75-4c8e-bc82-1269f877d160`
- **source:** onboarding
- **slug:** `locanda-i-tre-merli-camogli`
- **città:** Camogli
- **indirizzo:** Via dello Scalo, 5, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-i-tre-merli-camogli
- **sito:** https://www.locandaitremerli.com/it/Home?utm_source=google&utm_medium=organic&utm_campaign=googlemybusiness
- **Google Maps:** https://maps.google.com/?cid=16785358629454718851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-i-tre-merli-camogli.it.html

### 7. Porta del Parco
- **id:** `e917d5ba-cd07-4d40-9369-a32601093ca6`
- **source:** onboarding
- **slug:** `porta-del-parco-camogli`
- **città:** Camogli
- **indirizzo:** SS 1, 249, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/porta-del-parco-camogli
- **sito:** http://www.portadelparco.it/
- **Google Maps:** https://maps.google.com/?cid=3319581995722409073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/porta-del-parco-camogli.it.html

### 8. Soffio di Mare - Camogli
- **id:** `afcd7f63-4260-4431-b1c7-2636c75c40ae`
- **source:** onboarding
- **slug:** `soffio-di-mare-camogli-avegno`
- **città:** Camogli
- **indirizzo:** Scalinata Martiri delle Foibe, 21/1, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/soffio-di-mare-camogli-avegno
- **sito:** https://www.soffiodimare.it/
- **Google Maps:** https://maps.google.com/?cid=16851110437748123614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/soffio-di-mare-camogli-avegno.it.html

### 9. Stella Marina
- **id:** `43762545-a259-4bac-97ac-827b7a25b3a1`
- **source:** onboarding
- **slug:** `stella-marina-avegno`
- **città:** Camogli
- **indirizzo:** Via Gio Bono Ferrari, 16, 16033 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-marina-avegno
- **sito:** http://www.stellamarinacamogli.com/
- **Google Maps:** https://maps.google.com/?cid=997861419328802508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-marina-avegno.it.html

### 10. Sublimis Boutique Hotel
- **id:** `618a688d-c30c-4b6f-aa57-fcc741a64f21`
- **source:** onboarding
- **slug:** `sublimis-boutique-hotel-camogli`
- **città:** Camogli
- **indirizzo:** Salita Pinetto, 13, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sublimis-boutique-hotel-camogli
- **sito:** https://www.hotelsublimiscamogli.it/
- **Google Maps:** https://maps.google.com/?cid=10884008732818627325&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sublimis-boutique-hotel-camogli.it.html

### 11. Villa Rosmarino
- **id:** `085d379a-b898-4c00-949e-c0655b64fb15`
- **source:** onboarding
- **slug:** `villa-rosmarino-camogli`
- **città:** Camogli
- **indirizzo:** Via Enrico Figari, 38, 16032 Camogli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-rosmarino-camogli
- **sito:** http://www.villarosmarino.com/
- **Google Maps:** https://maps.google.com/?cid=9591622356384688196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-rosmarino-camogli.it.html

### 12. Agriturismo L'Antico Casale di Matteo Pollice
- **id:** `67d57b3c-d2b3-4b3c-ab84-dc47bcf6b9eb`
- **source:** onboarding
- **slug:** `agriturismo-l-antico-casale-di-matteo-pollice-campagna`
- **città:** Campagna
- **indirizzo:** Via Madonna D'Avigliano, 84022 Campagna SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-antico-casale-di-matteo-pollice-campagna
- **sito:** https://farmhouse-lantico-casale-di-matteo-pollice.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=12803885178282809411&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-antico-casale-di-matteo-pollice-campagna.it.html

### 13. Agriturismo Sant'Angelo
- **id:** `4808a51f-e3e2-4de0-8f91-a9cac29a71b9`
- **source:** onboarding
- **slug:** `agriturismo-sant-angelo-campagna`
- **città:** Campagna
- **indirizzo:** STRADA PRIVATA SANT'ANGELO, 7, 84022 Campagna SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sant-angelo-campagna
- **sito:** https://agriturismosangelo.it/
- **Google Maps:** https://maps.google.com/?cid=13834978853444896581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sant-angelo-campagna.it.html

### 14. ARIA - Villa di Campagna
- **id:** `ca7a927d-f680-48b6-b667-f0089c848dc7`
- **source:** onboarding
- **slug:** `aria-villa-di-campagna-campagna`
- **città:** Campagna
- **indirizzo:** Via Contrada Serroni, 3B, 84096 Montecorvino Rovella (SA)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aria-villa-di-campagna-campagna
- **sito:** https://www.ariavilladicampagna.it/
- **Google Maps:** https://maps.google.com/?cid=14513849416621971082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aria-villa-di-campagna-campagna.it.html

### 15. B&B Clio
- **id:** `2c6218e4-44b4-49e7-b06a-ab03d23037c9`
- **source:** onboarding
- **slug:** `b-b-clio-campagna`
- **città:** Campagna
- **indirizzo:** via S. NICOLA, 72, 84022 Campagna SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-clio-campagna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12889940519472881234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-clio-campagna.it.html

### 16. B&B La Magnolia
- **id:** `5912c5f5-86c0-4aa3-b49b-0b391beeb3a5`
- **source:** onboarding
- **slug:** `b-b-la-magnolia-campagna`
- **città:** Campagna
- **indirizzo:** Via Calli, 106, 84022 Campagna SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-magnolia-campagna
- **sito:** http://www.magnolia-bb.it/
- **Google Maps:** https://maps.google.com/?cid=10954529637335194246&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-magnolia-campagna.it.html

### 17. B&B Normanni 28
- **id:** `ab014918-e35e-4630-8bf1-e5ea97ce8e37`
- **source:** onboarding
- **slug:** `b-b-normanni-28-campagna`
- **città:** Campagna
- **indirizzo:** Via Normanni, 28, 84022 Campagna SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-normanni-28-campagna
- **sito:** http://campagna.com.es/
- **Google Maps:** https://maps.google.com/?cid=5574212839654412962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-normanni-28-campagna.it.html

### 18. DIMORA STORICA MACCARUNERA
- **id:** `47a1ec6c-e5e5-41d0-8306-b8b8d4550fe0`
- **source:** onboarding
- **slug:** `dimora-storica-maccarunera-campagna`
- **città:** Campagna
- **indirizzo:** Piazza Melchiorre Guerriero, 17, 84022 Campagna SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-storica-maccarunera-campagna
- **sito:** http://www.maccarunera.com/
- **Google Maps:** https://maps.google.com/?cid=7863729919841051842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-storica-maccarunera-campagna.it.html

### 19. FABROS B&B
- **id:** `be7bf9a9-7ae3-48b7-bef8-23817fa4661d`
- **source:** onboarding
- **slug:** `fabros-b-b-campagna`
- **città:** Campagna
- **indirizzo:** Corso Umberto I, 80, 84022 Campagna SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fabros-b-b-campagna
- **sito:** https://www.bbfabros.it/
- **Google Maps:** https://maps.google.com/?cid=3064641423331150907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fabros-b-b-campagna.it.html

### 20. Hotel Capital
- **id:** `948255d2-ff16-40f4-8703-d8048e536737`
- **source:** onboarding
- **slug:** `hotel-capital-campagna`
- **città:** Campagna
- **indirizzo:** Via Nelson Mandela, 27, 84022 Quadrivio SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-capital-campagna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16544611902028099828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-capital-campagna.it.html

### 21. Ristorante Il Castagneto
- **id:** `47283ae2-8e4a-4718-9877-6accc41f0ab3`
- **source:** onboarding
- **slug:** `ristorante-il-castagneto-campagna`
- **città:** Campagna
- **indirizzo:** SS91, 84022 Campagna SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-il-castagneto-campagna
- **sito:** http://www.ristoranteilcastagneto.it/
- **Google Maps:** https://maps.google.com/?cid=13848308718339699729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-il-castagneto-campagna.it.html

### 22. Tenuta San Felice B&B
- **id:** `123ee20f-71b0-4108-aee7-f0b5715ed5d8`
- **source:** onboarding
- **slug:** `tenuta-san-felice-b-b-calabritto`
- **città:** Campagna
- **indirizzo:** via S. FELICE, 84022 Campagna SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-san-felice-b-b-calabritto
- **sito:** http://www.tenutasanfelice.it/
- **Google Maps:** https://maps.google.com/?cid=3805695070645145067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-san-felice-b-b-calabritto.it.html

### 23. The Stars Miaj
- **id:** `c5fc8b74-b8ec-4878-872e-4fe2db72821c`
- **source:** onboarding
- **slug:** `the-stars-miaj-campagna`
- **città:** Campagna
- **indirizzo:** via Antonio Vincenzo RIVELLI, 7, 84022 Campagna SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-stars-miaj-campagna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9820746453993985050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-stars-miaj-campagna.it.html

### 24. Villa Alessandra
- **id:** `1fe5f90c-ce74-448c-b214-0393eb2dfbbc`
- **source:** onboarding
- **slug:** `villa-alessandra-campagna`
- **città:** Campagna
- **indirizzo:** Via Piantito, 43, 84022 Campagna SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-alessandra-campagna
- **sito:** https://www.villa-alessandra.it/
- **Google Maps:** https://maps.google.com/?cid=14406228814111551376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-alessandra-campagna.it.html

### 25. Hotel Angi
- **id:** `ae7e69fc-8ff5-46e8-b17a-cc51f6e51369`
- **source:** onboarding
- **slug:** `hotel-angi-campagna-lupia`
- **città:** Campagna Lupia
- **indirizzo:** Via Artigianato, 1, 30030 Fossò VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-angi-campagna-lupia
- **sito:** http://www.angihotel.it/
- **Google Maps:** https://maps.google.com/?cid=10697009852909752576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-angi-campagna-lupia.it.html

### 26. Hotel Antica Corte Marchesini
- **id:** `e9663224-3219-4642-8948-9507d7c58180`
- **source:** onboarding
- **slug:** `hotel-antica-corte-marchesini-campagna-lupia`
- **città:** Campagna Lupia
- **indirizzo:** Via Fratelli Cervi, 1, 30010 Campagna Lupia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antica-corte-marchesini-campagna-lupia
- **sito:** http://www.hotelcortemarchesini.it/
- **Google Maps:** https://maps.google.com/?cid=7449249682627907940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antica-corte-marchesini-campagna-lupia.it.html

### 27. Agriturismo - Podere Scopicci
- **id:** `b403d69d-4255-4749-aabb-46cca00f07b7`
- **source:** onboarding
- **slug:** `agriturismo-podere-scopicci-campagnatico`
- **città:** Campagnatico
- **indirizzo:** Via Fontemarina, località Scopicci, frazione 52, 58042 Campagnatico GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-scopicci-campagnatico
- **sito:** https://www.podere-scopicci.com/
- **Google Maps:** https://maps.google.com/?cid=16107628966657057917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-scopicci-campagnatico.it.html

### 28. Agriturismo Casa Olivo
- **id:** `d752aa36-f7a7-4072-acee-5bb54c284f75`
- **source:** onboarding
- **slug:** `agriturismo-casa-olivo-campagnatico`
- **città:** Campagnatico
- **indirizzo:** SP44 delle Via delle Conce, 35, 58042 Campagnatico GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-olivo-campagnatico
- **sito:** https://www.casaolivo.com/
- **Google Maps:** https://maps.google.com/?cid=15048321551874725122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-olivo-campagnatico.it.html

### 29. AGRITURISMO FONTE DI BRACA
- **id:** `4a08e427-ea51-4e52-b5cb-8fdf5ee007fa`
- **source:** onboarding
- **slug:** `agriturismo-fonte-di-braca-campagnatico`
- **città:** Campagnatico
- **indirizzo:** LOCALITA POGGIO CAIANO76, 58042 Campagnatico GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fonte-di-braca-campagnatico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13302006847790534154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fonte-di-braca-campagnatico.it.html

### 30. Agriturismo in Toscana con Piscina - Fonte Marina Alta
- **id:** `25cfe804-6c9b-4c45-9c5d-088f1fcf3fda`
- **source:** onboarding
- **slug:** `agriturismo-in-toscana-con-piscina-fonte-marina-campagnatico`
- **città:** Campagnatico
- **indirizzo:** Unnamed Road, 58042, 58042, 58042 Campagnatico GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-in-toscana-con-piscina-fonte-marina-campagnatico
- **sito:** http://www.fontemarinaalta.it/
- **Google Maps:** https://maps.google.com/?cid=16626202944902726959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-in-toscana-con-piscina-fonte-marina-campagnatico.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

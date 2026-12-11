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

## Batch 406 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Fornace di Garessio
- **id:** `d4ad94e1-e9c1-4c62-b854-c5230100e30f`
- **source:** onboarding
- **slug:** `la-fornace-di-garessio-garessio`
- **città:** Garessio
- **indirizzo:** Via Armando Diaz 74, Via Dott. Professor Attilio Odasso, 35, 12075 Garessio CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fornace-di-garessio-garessio
- **sito:** http://www.lafornace-garessio.it/
- **Google Maps:** https://maps.google.com/?cid=3701284253870994301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fornace-di-garessio-garessio.it.html

### 2. Ca' del Ri
- **id:** `339ef9b0-c75d-4ba5-b32f-a76a3829f297`
- **source:** onboarding
- **slug:** `ca-del-ri-gargnano`
- **città:** Gargnano
- **indirizzo:** Via Costa, 97/99, 25084 Gargnano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-del-ri-gargnano
- **sito:** http://ca-del-ri.org.es/
- **Google Maps:** https://maps.google.com/?cid=15825437553974586667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-del-ri-gargnano.it.html

### 3. Hotel Lido
- **id:** `fd084496-568d-4145-a244-b53fe2e4fd46`
- **source:** onboarding
- **slug:** `hotel-lido-gargnano`
- **città:** Gargnano
- **indirizzo:** Via Colletta, 64, 25084 Gargnano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lido-gargnano
- **sito:** http://www.hotellidogargnano.com/
- **Google Maps:** https://maps.google.com/?cid=5108412181030559280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lido-gargnano.it.html

### 4. Hotel Mariano
- **id:** `88ae52b2-20d9-4328-bd20-b241c333603a`
- **source:** onboarding
- **slug:** `hotel-mariano-gargnano`
- **città:** Gargnano
- **indirizzo:** Via Sasso, 8, 25084 Gargnano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mariano-gargnano
- **sito:** http://www.hotelmariano.it/
- **Google Maps:** https://maps.google.com/?cid=9939879571295996523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mariano-gargnano.it.html

### 5. Hotel Tiziana Garnì
- **id:** `0a2aa269-6bd5-409a-9c8e-299946917e3a`
- **source:** onboarding
- **slug:** `hotel-tiziana-garni-gargnano`
- **città:** Gargnano
- **indirizzo:** Via Dosso, 51, 25084 Gargnano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tiziana-garni-gargnano
- **sito:** http://www.albergotiziana.com/
- **Google Maps:** https://maps.google.com/?cid=10020558934882687318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tiziana-garni-gargnano.it.html

### 6. Villa delle Palme
- **id:** `c997c08d-390a-45f2-8339-1fca87a0c4e7`
- **source:** onboarding
- **slug:** `villa-delle-palme-gargnano`
- **città:** Gargnano
- **indirizzo:** Via Ponte, 3, 25084 Gargnano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-delle-palme-gargnano
- **sito:** https://www.villapalme.it/it/villa-delle-palme-gargnano/
- **Google Maps:** https://maps.google.com/?cid=878346818879750490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-delle-palme-gargnano.it.html

### 7. bed and breakfast la casa dei frutti di bosco
- **id:** `add984c7-eaba-4140-ae7e-06dcf3d158f2`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-casa-dei-frutti-di-bosco-garlasco`
- **città:** Garlasco
- **indirizzo:** Via Palestro, 20, 27026 Garlasco PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-casa-dei-frutti-di-bosco-garlasco
- **sito:** http://www.lacasadeifruttidibosco.com/
- **Google Maps:** https://maps.google.com/?cid=1139750930564906823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-casa-dei-frutti-di-bosco-garlasco.it.html

### 8. Hotel Il Pino Ristorante Bar
- **id:** `f8c8157c-3714-4e5c-910e-8ed262cf891b`
- **source:** onboarding
- **slug:** `hotel-il-pino-ristorante-bar-garlasco`
- **città:** Garlasco
- **indirizzo:** Corso Cavour, 1, 27026 Garlasco PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-pino-ristorante-bar-garlasco
- **sito:** https://hotel-il-pino.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=6500623282174185739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-pino-ristorante-bar-garlasco.it.html

### 9. I Diamanti Hotel
- **id:** `4378f5d3-5707-4957-871d-7900efc1fe23`
- **source:** onboarding
- **slug:** `i-diamanti-hotel-garlasco`
- **città:** Garlasco
- **indirizzo:** Via Leonardo Da Vinci, 59, 27026 Garlasco PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-diamanti-hotel-garlasco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=365859634521262153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-diamanti-hotel-garlasco.it.html

### 10. Red House
- **id:** `f4f874e5-620d-4bd0-b817-f68e6c5f1aa1`
- **source:** onboarding
- **slug:** `red-house-garlate`
- **città:** Garlate
- **indirizzo:** via antonio stoppani, 592, 23852 Garlate LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/red-house-garlate
- **sito:** https://www.bebredhouse.it/
- **Google Maps:** https://maps.google.com/?cid=18074318784043805963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/red-house-garlate.it.html

### 11. Agriturismo A Veggia Vigna
- **id:** `a25993af-0fe1-48c6-8ad1-cd6f66917eab`
- **source:** onboarding
- **slug:** `agriturismo-a-veggia-vigna-garlenda`
- **città:** Garlenda
- **indirizzo:** Borgata Villa, 36, 17033 Garlenda SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-a-veggia-vigna-garlenda
- **sito:** http://aveggiavigna.it/
- **Google Maps:** https://maps.google.com/?cid=9479707233041151278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-a-veggia-vigna-garlenda.it.html

### 12. Agriturismo Il Mulino del Castello
- **id:** `8713fd97-fd0f-482a-8484-1f73ecbb63db`
- **source:** onboarding
- **slug:** `agriturismo-il-mulino-del-castello-garlenda`
- **città:** Garlenda
- **indirizzo:** SP6, 67, 17033 Garlenda SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-mulino-del-castello-garlenda
- **sito:** http://www.agriturismomulinodelcastello.it/
- **Google Maps:** https://maps.google.com/?cid=11479127644662135896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-mulino-del-castello-garlenda.it.html

### 13. Agriturismo Le 3 Case
- **id:** `c78a4108-5882-439d-b08c-1bfe97a01bdf`
- **source:** onboarding
- **slug:** `agriturismo-le-3-case-garlenda`
- **città:** Garlenda
- **indirizzo:** Frazione Paravenna, 15, 17033 Garlenda SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-3-case-garlenda
- **sito:** http://www.agriturismole3case.com/
- **Google Maps:** https://maps.google.com/?cid=15903858850928814902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-3-case-garlenda.it.html

### 14. Agriturismo U' Spigu Paravenna - Garlenda
- **id:** `8996a6ee-b27b-482c-9cc5-48460fbeb1e0`
- **source:** onboarding
- **slug:** `agriturismo-u-spigu-paravenna-garlenda-garlenda`
- **città:** Garlenda
- **indirizzo:** Frazione Paravenna, 14, 17033 Garlenda SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-u-spigu-paravenna-garlenda-garlenda
- **sito:** http://www.agriturismouspigu.it/
- **Google Maps:** https://maps.google.com/?cid=7326144434301279687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-u-spigu-paravenna-garlenda-garlenda.it.html

### 15. Borgata Cantone Country House B&B
- **id:** `b77a4878-5567-4932-ac6c-972fe9d099b7`
- **source:** onboarding
- **slug:** `borgata-cantone-country-house-b-b-garlenda`
- **città:** Garlenda
- **indirizzo:** Borgata Cantone, 15, 17033 Garlenda SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgata-cantone-country-house-b-b-garlenda
- **sito:** http://www.borgatacantone.it/
- **Google Maps:** https://maps.google.com/?cid=3636347650635073159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgata-cantone-country-house-b-b-garlenda.it.html

### 16. Albergo Laghetto
- **id:** `4f41118d-c07f-40d5-b88e-071fdd9191f2`
- **source:** onboarding
- **slug:** `albergo-laghetto-garniga-terme`
- **città:** Garniga Terme
- **indirizzo:** Via Del Bagni di Fieno, 19, 38060 Garniga Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-laghetto-garniga-terme
- **sito:** https://hotel-laghetto.bellaitaliatrips.top/
- **Google Maps:** https://maps.google.com/?cid=2653623501406519064&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-laghetto-garniga-terme.it.html

### 17. Hotel Miramonti
- **id:** `d50e5ff8-92f6-49b2-acb2-8eb4232b569c`
- **source:** onboarding
- **slug:** `hotel-miramonti-garniga-terme`
- **città:** Garniga Terme
- **indirizzo:** Via Del Bagni di Fieno, 20, 38060 Garniga Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-garniga-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12869303219782359488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-garniga-terme.it.html

### 18. Mirabeau Park Hotel - Calabria
- **id:** `4177f9ac-e167-460a-96b1-f49cd279c579`
- **source:** onboarding
- **slug:** `mirabeau-park-hotel-calabria-gasperina`
- **città:** Gasperina
- **indirizzo:** Contrada Pilinga, 1, 88060 Gasperina CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mirabeau-park-hotel-calabria-gasperina
- **sito:** http://www.parkhotelmirabeau.it/
- **Google Maps:** https://maps.google.com/?cid=15535013333435506523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mirabeau-park-hotel-calabria-gasperina.it.html

### 19. Agriturismo Cascina Domina
- **id:** `ba32e441-9192-4519-81fe-61e1a71d0853`
- **source:** onboarding
- **slug:** `agriturismo-cascina-domina-gassino-torinese`
- **città:** Gassino Torinese
- **indirizzo:** Str. della Trinita', 42, 10090 Gassino Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-domina-gassino-torinese
- **sito:** http://www.cascinadomina.com/
- **Google Maps:** https://maps.google.com/?cid=7360795699330339960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-domina-gassino-torinese.it.html

### 20. Bed & Breakfast “Bed & Box”
- **id:** `0ff0751b-bd7d-458e-9e99-3b710a09b875`
- **source:** onboarding
- **slug:** `bed-breakfast-bed-box-albugnano`
- **città:** Gassino Torinese
- **indirizzo:** Str. Foratella, 74, 10090 Gassino Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-bed-box-albugnano
- **sito:** https://beb.it/gassino
- **Google Maps:** https://maps.google.com/?cid=8070023777931631904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-bed-box-albugnano.it.html

### 21. Agriturismo La Brezza
- **id:** `25c2f841-b781-419e-a6bf-1e16a85272bc`
- **source:** onboarding
- **slug:** `agriturismo-la-brezza-gattatico`
- **città:** Gattatico
- **indirizzo:** Via Francesco Crispi, 7, 42043 Gattatico RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-brezza-gattatico
- **sito:** http://www.agriturismolabrezza.it/
- **Google Maps:** https://maps.google.com/?cid=12016110800594446713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-brezza-gattatico.it.html

### 22. Agriturismo San Giuseppe
- **id:** `d4599aab-51b3-47e5-8f11-3acf0d16be9b`
- **source:** onboarding
- **slug:** `agriturismo-san-giuseppe-gattatico`
- **città:** Gattatico
- **indirizzo:** Via L. Bertozzi, 24, 42043 Gattatico RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-giuseppe-gattatico
- **sito:** http://www.agriturismosangiuseppe.com/
- **Google Maps:** https://maps.google.com/?cid=808767606016506158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-giuseppe-gattatico.it.html

### 23. Antico Casale Caroli
- **id:** `2880a82a-cd14-4ba8-9bd2-3a24b19fbe11`
- **source:** onboarding
- **slug:** `antico-casale-caroli-gattatico`
- **città:** Gattatico
- **indirizzo:** Via Canalino, 1, 42043 Gattatico RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-casale-caroli-gattatico
- **sito:** http://www.anticocasalecaroli.it/
- **Google Maps:** https://maps.google.com/?cid=7293529585845150169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-casale-caroli-gattatico.it.html

### 24. Az.Ag. e Agriturismo L'Arco Antico di Rota Tullio
- **id:** `1189de46-0003-4544-9ae1-e5c8a287dfa3`
- **source:** onboarding
- **slug:** `az-ag-e-agriturismo-l-arco-antico-di-rota-tullio-gattatico`
- **città:** Gattatico
- **indirizzo:** Via M. Tonelli, 32, 42043 Gattatico RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/az-ag-e-agriturismo-l-arco-antico-di-rota-tullio-gattatico
- **sito:** http://www.agriturismoarcoantico.com/
- **Google Maps:** https://maps.google.com/?cid=10804099325555536678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/az-ag-e-agriturismo-l-arco-antico-di-rota-tullio-gattatico.it.html

### 25. "la locanda" di Perico Paola
- **id:** `c1645aed-ff89-4d3f-83f3-37b4b5286a55`
- **source:** onboarding
- **slug:** `la-locanda-di-perico-paola-gattico-veruno`
- **città:** Gattico-Veruno
- **indirizzo:** Via Revislate, 4/1° piano, 28013 Gattico-Veruno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-di-perico-paola-gattico-veruno
- **sito:** http://www.lalocanda-veruno.eu/
- **Google Maps:** https://maps.google.com/?cid=12158919900914469650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-di-perico-paola-gattico-veruno.it.html

### 26. Agriturismo - Altana del Motto Rosso
- **id:** `bb2d01f2-4759-4017-9dee-f58284eeca5b`
- **source:** onboarding
- **slug:** `agriturismo-altana-del-motto-rosso-bernate-ticino`
- **città:** Gattico-Veruno
- **indirizzo:** Loc. Motto Rosso, 8, 28013 Gattico-Veruno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-altana-del-motto-rosso-bernate-ticino
- **sito:** http://www.altanadelmottorosso.it/
- **Google Maps:** https://maps.google.com/?cid=254389083354288920&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-altana-del-motto-rosso-bernate-ticino.it.html

### 27. B&B Villa Giardini Susanna
- **id:** `9c19f607-8c41-4f6a-b65b-56fddd78198b`
- **source:** onboarding
- **slug:** `b-b-villa-giardini-susanna-gattico-veruno`
- **città:** Gattico-Veruno
- **indirizzo:** Via Bogogno, 6/Veurno, 28013 Gattico-Veruno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-giardini-susanna-gattico-veruno
- **sito:** http://www.villagiardinisusanna.it/
- **Google Maps:** https://maps.google.com/?cid=17887997448472214792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-giardini-susanna-gattico-veruno.it.html

### 28. Sole
- **id:** `3911a93d-8d75-4ddd-855b-661b2fe87a3c`
- **source:** onboarding
- **slug:** `sole-gattinara`
- **città:** Gattinara
- **indirizzo:** Via Borgosesia, 13045 Gattinara VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sole-gattinara
- **sito:** https://sole.italiatips.top/
- **Google Maps:** https://maps.google.com/?cid=2824103584124049403&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sole-gattinara.it.html

### 29. Agriturismo Nonna Du
- **id:** `6730e039-d3d2-4b1f-a9c0-03b49ee91a1c`
- **source:** onboarding
- **slug:** `agriturismo-nonna-du-gavi`
- **città:** Gavi
- **indirizzo:** Loc. Vallemme Zamblea, 14, 15066 Gavi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-nonna-du-gavi
- **sito:** http://www.nonnadu.com/?utm_source=google&utm_medium=wix_google_business_profile&utm_campaign=6779070749766108340
- **Google Maps:** https://maps.google.com/?cid=6864932774784139376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-nonna-du-gavi.it.html

### 30. B&B - La Fortezza di Gavi
- **id:** `f0c14d5d-5fb4-45ce-87cf-173af64486e4`
- **source:** onboarding
- **slug:** `b-b-la-fortezza-di-gavi-gavi`
- **città:** Gavi
- **indirizzo:** Via Giuseppe Garibaldi, 52, 15066 Gavi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-fortezza-di-gavi-gavi
- **sito:** https://lafortezzadigavi.wixsite.com/la-fortezza-di-gavi
- **Google Maps:** https://maps.google.com/?cid=2868153640985114517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-fortezza-di-gavi-gavi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

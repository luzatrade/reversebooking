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

## Batch 020 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed and Breakfast Sól Fiorì
- **id:** `9f63edb2-3a5d-44c7-bee0-80da5d08537e`
- **source:** onboarding
- **slug:** `bed-and-breakfast-sol-fiori-agordo`
- **città:** Agordo
- **indirizzo:** Via Campo dei Fiori, 11, 32021 Agordo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-sol-fiori-agordo
- **sito:** http://www.bbdolomiti.it/
- **Google Maps:** https://maps.google.com/?cid=11938115573386477122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-sol-fiori-agordo.it.html

### 2. Hotel Erice Agordo
- **id:** `319f2374-968a-47df-88a4-2a71e295e0cd`
- **source:** onboarding
- **slug:** `hotel-erice-agordo-agordo`
- **città:** Agordo
- **indirizzo:** Via IV Novembre, 13, 32021 Agordo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-erice-agordo-agordo
- **sito:** https://www.hotelerice.it/
- **Google Maps:** https://maps.google.com/?cid=18065132090470102320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-erice-agordo-agordo.it.html

### 3. Hotel Pineta
- **id:** `9f4a5d85-11ce-47bf-9b26-5a86179ad21f`
- **source:** onboarding
- **slug:** `hotel-pineta-agordo`
- **città:** Agordo
- **indirizzo:** Via Salpian, 18, 32020 Piè Falcade BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pineta-agordo
- **sito:** http://www.hotelpinetafalcade.it/
- **Google Maps:** https://maps.google.com/?cid=15178004335007355357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pineta-agordo.it.html

### 4. Hotel Ristorante Pasticceria Stella Alpina
- **id:** `3948558f-1adb-4369-a42d-7e89ee2e840c`
- **source:** onboarding
- **slug:** `hotel-ristorante-pasticceria-stella-alpina-agordo`
- **città:** Agordo
- **indirizzo:** Piazza Municipio, 7, 32020 Piè Falcade BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pasticceria-stella-alpina-agordo
- **sito:** http://www.hotelstellalpina.com/
- **Google Maps:** https://maps.google.com/?cid=539353540506306756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pasticceria-stella-alpina-agordo.it.html

### 5. Hotel Sporting
- **id:** `c7da5187-25c7-411a-8470-bfe55d3eda80`
- **source:** onboarding
- **slug:** `hotel-sporting-agordo`
- **città:** Agordo
- **indirizzo:** Via Pecol, 7, 32012 Val di Zoldo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sporting-agordo
- **sito:** http://www.hotelsporting.net/
- **Google Maps:** https://maps.google.com/?cid=16163546257070836405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sporting-agordo.it.html

### 6. Hotel Villa Imperina
- **id:** `63d91309-4647-4063-9831-6cb4d6c8855d`
- **source:** onboarding
- **slug:** `hotel-villa-imperina-agordo`
- **città:** Agordo
- **indirizzo:** Via Pragrande, 5, 32021 Agordo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-imperina-agordo
- **sito:** http://villaimperina.it/
- **Google Maps:** https://maps.google.com/?cid=11602062239963311799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-imperina-agordo.it.html

### 7. Le Calecatine
- **id:** `02102650-6713-457a-9e28-0f809b7f5ca1`
- **source:** onboarding
- **slug:** `le-calecatine-agosta`
- **città:** Agosta
- **indirizzo:** Via Valle della Pastorella, 1, 67066 Rocca di Botte AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-calecatine-agosta
- **sito:** http://le-calecatine.org.es/
- **Google Maps:** https://maps.google.com/?cid=8330406490870404241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-calecatine-agosta.it.html

### 8. Locanda dell'Orso
- **id:** `17d3ecfc-03a3-440e-a0bb-aef89bdbb246`
- **source:** onboarding
- **slug:** `locanda-dell-orso-agosta`
- **città:** Agosta
- **indirizzo:** 00020 Cervara di Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-dell-orso-agosta
- **sito:** https://romeit.cyou/locanda-dell-orso-0ksl4q
- **Google Maps:** https://maps.google.com/?cid=6585181434512867940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-dell-orso-agosta.it.html

### 9. Al Rost B&B
- **id:** `81d6c344-70e7-4684-bd49-a6e1ccd38952`
- **source:** onboarding
- **slug:** `al-rost-b-b-agra`
- **città:** Agra
- **indirizzo:** Via Dumenza, 64, 21016 Poppino VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-rost-b-b-agra
- **sito:** http://www.alrost.com/
- **Google Maps:** https://maps.google.com/?cid=14936844179736988938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-rost-b-b-agra.it.html

### 10. B&B Villa Viola
- **id:** `009fa40b-fa69-434c-b435-5c62f25d3885`
- **source:** onboarding
- **slug:** `b-b-villa-viola-agra`
- **città:** Agra
- **indirizzo:** Via Carlo Viola, 1, 21010 Curiglia VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-viola-agra
- **sito:** http://www.villaviola.it/
- **Google Maps:** https://maps.google.com/?cid=17988226589990166477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-viola-agra.it.html

### 11. Garni Viggiona
- **id:** `6d0fa3c1-65ed-44e3-8bf1-f361daaa040c`
- **source:** onboarding
- **slug:** `garni-viggiona-agra`
- **città:** Agra
- **indirizzo:** Via Verbano, 3, 28826 Viggiona VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-viggiona-agra
- **sito:** https://directy.eu/garni-viggiona
- **Google Maps:** https://maps.google.com/?cid=1359889663727389894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-viggiona-agra.it.html

### 12. Il Giardino Segreto
- **id:** `5ce58517-618d-40a5-b20d-0a7cfc301eaa`
- **source:** onboarding
- **slug:** `il-giardino-segreto-agra`
- **città:** Agra
- **indirizzo:** CIR 012092-CNI-00001, Via Felice Cavallotti, 34, 21016 Luino VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-segreto-agra
- **sito:** https://www.ilgiardinosegretoluino.it/
- **Google Maps:** https://maps.google.com/?cid=18409922865599754204&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-segreto-agra.it.html

### 13. Residence Eden Rock Cannobio
- **id:** `554530b2-becb-4e44-a100-7889592dcdce`
- **source:** onboarding
- **slug:** `residence-eden-rock-cannobio-agra`
- **città:** Agra
- **indirizzo:** 28822 Sant'Agata VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-eden-rock-cannobio-agra
- **sito:** https://www.booking.com/hotel/it/eden-rock-cannobio.de.html?aid=356980;label=gog235jc-1DCAsocUISZWRlbi1yb2NrLWNhbm5vYmlvSDNYA2g9iAEBmAEHuAEXyAEM2AED6AEBiAIBqAIDuAKNge7kBcACAQ;sid=55c55e6b926a52fe128598fa92559af8;dist=0&keep_landing=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=6464395342325814171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-eden-rock-cannobio-agra.it.html

### 14. Agriturismo Cascina Magana
- **id:** `a68304b4-7a97-484e-a702-7f34b29017ac`
- **source:** onboarding
- **slug:** `agriturismo-cascina-magana-agrate-brianza`
- **città:** Agrate Brianza
- **indirizzo:** Cascina Magana, 2, 20875 Burago di Molgora MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-magana-agrate-brianza
- **sito:** http://www.cascinamagana.it/
- **Google Maps:** https://maps.google.com/?cid=6884760840204375349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-magana-agrate-brianza.it.html

### 15. Azienda Agricola Bio e Agriturismo Brusignone
- **id:** `90476dfb-19e1-449d-9eaf-cd36ee0e31ad`
- **source:** onboarding
- **slug:** `azienda-agricola-bio-e-agriturismo-brusignone-agrate-brianza`
- **città:** Agrate Brianza
- **indirizzo:** Via Alcide De Gasperi, 31 20842, 20842 Montesiro MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-bio-e-agriturismo-brusignone-agrate-brianza
- **sito:** https://agricolabrusignone.com/
- **Google Maps:** https://maps.google.com/?cid=3359697872637922947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-bio-e-agriturismo-brusignone-agrate-brianza.it.html

### 16. B&B Irene ( affittacamere )
- **id:** `fe2f7390-053d-4f9d-a8d8-e01d9b08445e`
- **source:** onboarding
- **slug:** `b-b-irene-affittacamere-agrate-brianza`
- **città:** Agrate Brianza
- **indirizzo:** Via Rodolfo Morandi, n°25, 20864 Agrate Brianza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-irene-affittacamere-agrate-brianza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2324475745071389506&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-irene-affittacamere-agrate-brianza.it.html

### 17. beat house&apartments
- **id:** `23928df2-ec17-4b67-8751-c2361c783f89`
- **source:** onboarding
- **slug:** `beat-house-apartments-agrate-brianza`
- **città:** Agrate Brianza
- **indirizzo:** Via G. Matteotti, 70, 20864 Agrate Brianza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beat-house-apartments-agrate-brianza
- **sito:** https://airbnb.com/h/beathouse
- **Google Maps:** https://maps.google.com/?cid=7645052059250691879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beat-house-apartments-agrate-brianza.it.html

### 18. Bervius
- **id:** `1a78051a-f6f0-4ae1-8c92-9eacd6444b90`
- **source:** onboarding
- **slug:** `bervius-agrate-brianza`
- **città:** Agrate Brianza
- **indirizzo:** Via Paracelso, 26, 20864 Agrate Brianza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bervius-agrate-brianza
- **sito:** https://www.bervius.com/
- **Google Maps:** https://maps.google.com/?cid=15800071620637693416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bervius-agrate-brianza.it.html

### 19. Cascina Bressanella | Agriturismo | Ortofrutta Km0
- **id:** `60e40779-e973-4ba7-9afb-8aea1aede18e`
- **source:** onboarding
- **slug:** `cascina-bressanella-agriturismo-ortofrutta-km0-agrate-brianza`
- **città:** Agrate Brianza
- **indirizzo:** Via della Cascina Selva, 11, 20842 Besana in Brianza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-bressanella-agriturismo-ortofrutta-km0-agrate-brianza
- **sito:** http://www.cascinabressanella.it/
- **Google Maps:** https://maps.google.com/?cid=18235188553901194706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-bressanella-agriturismo-ortofrutta-km0-agrate-brianza.it.html

### 20. Mercure Milano Agrate Brianza
- **id:** `55413cb2-08ed-4250-be0c-a7ca89f020ce`
- **source:** onboarding
- **slug:** `mercure-milano-agrate-brianza-agrate-brianza`
- **città:** Agrate Brianza
- **indirizzo:** Via Cardano, 2, 20864 Agrate Brianza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mercure-milano-agrate-brianza-agrate-brianza
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=8301&merchantid=seo-maps-IT-8301&sourceid=aw-cen&utm_medium=seo+maps&utm_source=google+Maps&utm_campaign=seo+maps&y_source=1_MTUzNTgxMzItNzE1LWxvY2F0aW9uLndlYnNpdGU%3D
- **Google Maps:** https://maps.google.com/?cid=8312071811917824456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mercure-milano-agrate-brianza-agrate-brianza.it.html

### 21. Casa Violetta B&B
- **id:** `56021e51-0df8-41e3-a2da-09135c096be2`
- **source:** onboarding
- **slug:** `casa-violetta-b-b-agrate-conturbia`
- **città:** Agrate Conturbia
- **indirizzo:** Via Roma, 60 b, 28010 Agrate Conturbia NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-violetta-b-b-agrate-conturbia
- **sito:** http://www.casavioletta.it/
- **Google Maps:** https://maps.google.com/?cid=10174218056180778644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-violetta-b-b-agrate-conturbia.it.html

### 22. Golf Hotel Castelconturbia
- **id:** `50604af8-c57b-484e-976f-c12067ea2684`
- **source:** onboarding
- **slug:** `golf-hotel-castelconturbia-agrate-conturbia`
- **città:** Agrate Conturbia
- **indirizzo:** Via Castelconturbia, 10, 28010 Localita' Bindellina NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/golf-hotel-castelconturbia-agrate-conturbia
- **sito:** https://www.golfhotelcastelconturbia.it/
- **Google Maps:** https://maps.google.com/?cid=14327901637941006056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/golf-hotel-castelconturbia-agrate-conturbia.it.html

### 23. Hotel Residence Isotta
- **id:** `c63175cd-ca76-4c6f-99d9-d6db21f86dff`
- **source:** onboarding
- **slug:** `hotel-residence-isotta-agrate-conturbia`
- **città:** Agrate Conturbia
- **indirizzo:** Via Pozzarino, 1, 28013 Veruno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-isotta-agrate-conturbia
- **sito:** http://hotel-residence-isotta.org.es/
- **Google Maps:** https://maps.google.com/?cid=11739622580728674800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-isotta-agrate-conturbia.it.html

### 24. Il Salice B&B
- **id:** `68334ee4-1d9f-418a-9d84-554363b6b6c6`
- **source:** onboarding
- **slug:** `il-salice-b-b-agrate-conturbia`
- **città:** Agrate Conturbia
- **indirizzo:** Via delle Venezie, 3, 28013 Veruno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-salice-b-b-agrate-conturbia
- **sito:** https://www.ilsalicebb.com/
- **Google Maps:** https://maps.google.com/?cid=16985389238300969138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-salice-b-b-agrate-conturbia.it.html

### 25. Les Arcs
- **id:** `e3d86673-902d-45ca-a9a0-8268b4548952`
- **source:** onboarding
- **slug:** `les-arcs-agrate-conturbia`
- **città:** Agrate Conturbia
- **indirizzo:** Via Motto, 11, 28010 Conturbia NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/les-arcs-agrate-conturbia
- **sito:** https://www.lesarcscountryhouse.com/
- **Google Maps:** https://maps.google.com/?cid=560025960729605369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/les-arcs-agrate-conturbia.it.html

### 26. Villa Letizia
- **id:** `a3927b1f-c5b9-4136-99ea-8161ad119953`
- **source:** onboarding
- **slug:** `villa-letizia-agrate-conturbia`
- **città:** Agrate Conturbia
- **indirizzo:** Via Papa Giovanni XXIII, 14g, 28010 Conturbia NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-letizia-agrate-conturbia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15410064311774391035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-letizia-agrate-conturbia.it.html

### 27. A Due Passi Dal Centro Sweet rooms
- **id:** `fadd482c-26fa-4309-8755-b0f4f4ebf42e`
- **source:** onboarding
- **slug:** `a-due-passi-dal-centro-sweet-rooms-agrigento`
- **città:** Agrigento
- **indirizzo:** Via II Ortolani, 4, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-due-passi-dal-centro-sweet-rooms-agrigento
- **sito:** http://a-due-passi-dal-centro.com.es/
- **Google Maps:** https://maps.google.com/?cid=16900437357812443883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-due-passi-dal-centro-sweet-rooms-agrigento.it.html

### 28. Agrigento Bed
- **id:** `a9869ae8-59e9-4835-91af-575c5fbb5380`
- **source:** onboarding
- **slug:** `agrigento-bed-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Atenea, 321, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrigento-bed-agrigento
- **sito:** http://www.gctravel.it/agrigentobed
- **Google Maps:** https://maps.google.com/?cid=17083625311057371210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrigento-bed-agrigento.it.html

### 29. Alcova Camere
- **id:** `df75b2e4-7130-4743-9e09-91302ca334d6`
- **source:** onboarding
- **slug:** `alcova-camere-agrigento`
- **città:** Agrigento
- **indirizzo:** Via San Francesco d'Assisi, 45, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alcova-camere-agrigento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8871215958423764565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alcova-camere-agrigento.it.html

### 30. Alloggio Della Posta Vecchia
- **id:** `a24d2699-c683-409a-8c1c-e784a85b76e6`
- **source:** onboarding
- **slug:** `alloggio-della-posta-vecchia-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Giambertoni, 19, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-della-posta-vecchia-agrigento
- **sito:** https://www.agrigento-templi.it/
- **Google Maps:** https://maps.google.com/?cid=5954021775655106093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-della-posta-vecchia-agrigento.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

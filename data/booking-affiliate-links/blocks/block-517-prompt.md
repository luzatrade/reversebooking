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

## Batch 517 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Arco Hotel Phuket Town
- **id:** `bb9e269b-0e15-4b2d-a2d1-ab6bdc508e8e`
- **source:** onboarding
- **slug:** `arco-hotel-phuket-town-phuket`
- **città:** Phuket
- **indirizzo:** 3, 51 Soi Talingchan, Tambon Talat Yai, Amphoe Mueang Phuket, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arco-hotel-phuket-town-phuket
- **sito:** http://www.arcophukettown.com/
- **Google Maps:** https://maps.google.com/?cid=9627490431202566082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arco-hotel-phuket-town-phuket.it.html

### 2. B2 Phuket Boutique & Budget Hotel
- **id:** `44c1f5dd-3db9-45fe-91ed-f23dd7ecd390`
- **source:** onboarding
- **slug:** `b2-phuket-boutique-budget-hotel-phuket`
- **città:** Phuket
- **indirizzo:** 9, 45 Thep Krasattri Rd, Tambon Ratsada, Amphoe Mueang Phuket, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b2-phuket-boutique-budget-hotel-phuket
- **sito:** http://www.b2hotel.com/phuket/b2-phuket-boutique-budget-hotel/
- **Google Maps:** https://maps.google.com/?cid=11404533233962197764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b2-phuket-boutique-budget-hotel-phuket.it.html

### 3. Courtyard by Marriott Phuket Town
- **id:** `684b88eb-0fd6-4bba-93c8-465312c0b931`
- **source:** onboarding
- **slug:** `courtyard-by-marriott-phuket-town-phuket`
- **città:** Phuket
- **indirizzo:** 1 Soi Surin, Tambon Talat Yai, Amphoe Mueang Phuket, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/courtyard-by-marriott-phuket-town-phuket
- **sito:** https://www.marriott.com/en-us/hotels/hktct-courtyard-phuket-town/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=9058992367261945804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/courtyard-by-marriott-phuket-town-phuket.it.html

### 4. Dara Hotel
- **id:** `4ff6a8ce-fbcf-4c09-b517-536d62f3643f`
- **source:** onboarding
- **slug:** `dara-hotel-phuket`
- **città:** Phuket
- **indirizzo:** 14/18,14/21 ถนน เจ้าฟ้าตะวันออก Tambon Wichit, Amphoe Mueang Phuket, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dara-hotel-phuket
- **sito:** http://www.daraphuket.com/
- **Google Maps:** https://maps.google.com/?cid=1680600730205769007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dara-hotel-phuket.it.html

### 5. Horange Phuket Town
- **id:** `710ce5a5-fe92-4872-8f50-481f1154fee1`
- **source:** onboarding
- **slug:** `horange-phuket-town-phuket`
- **città:** Phuket
- **indirizzo:** 57/3-9, Phuket Rd, Tambon Talat Yai, Amphoe Mueang Phuket, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/horange-phuket-town-phuket
- **sito:** http://horange.getguest.co/
- **Google Maps:** https://maps.google.com/?cid=18096381843524572124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/horange-phuket-town-phuket.it.html

### 6. Hotel Midtown Ratsada
- **id:** `33434303-db41-4309-b048-e3c09009d153`
- **source:** onboarding
- **slug:** `hotel-midtown-ratsada-phuket`
- **città:** Phuket
- **indirizzo:** 62/9-20 Thanon Ratsada, Tambon Talat Yai, Amphoe Mueang Phuket, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-midtown-ratsada-phuket
- **sito:** https://midtownratsada.com/
- **Google Maps:** https://maps.google.com/?cid=7682063527622388247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-midtown-ratsada-phuket.it.html

### 7. Ibis Styles Phuket City
- **id:** `74c9cac7-90b2-40d6-abc1-6689620068a4`
- **source:** onboarding
- **slug:** `ibis-styles-phuket-city-phuket`
- **città:** Phuket
- **indirizzo:** 23 Thavornwogwong Road, Tambon Talat Yai, Amphoe Mueang Phuket, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ibis-styles-phuket-city-phuket
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=9929&merchantid=seo-maps-TH-9929&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=1400311905972666975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ibis-styles-phuket-city-phuket.it.html

### 8. Isara Boutique Hotel and Café
- **id:** `4f091098-9200-4062-9705-e02e7910fe1d`
- **source:** onboarding
- **slug:** `isara-boutique-hotel-and-cafe-phuket`
- **città:** Phuket
- **indirizzo:** 72 Krabi, Tambon Talat Nuea, Amphoe Mueang Phuket, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/isara-boutique-hotel-and-cafe-phuket
- **sito:** http://isaraboutiquehotelandcafe.zoombookdirect.com/?utm_source=googlemybusiness&utm_medium=organic&utm_campaign=google_my_business
- **Google Maps:** https://maps.google.com/?cid=12869258146901357189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/isara-boutique-hotel-and-cafe-phuket.it.html

### 9. Novotel Phuket City Phokeethra
- **id:** `80f06024-1158-4f39-8b46-bbf16aadf7cd`
- **source:** onboarding
- **slug:** `novotel-phuket-city-phokeethra-phuket`
- **città:** Phuket
- **indirizzo:** 40, 5 Chanajaroen Road, Tambon Talat Yai, Amphur Muang, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/novotel-phuket-city-phokeethra-phuket
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=9932&merchantid=seo-maps-TH-9932&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=315677848787753616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/novotel-phuket-city-phokeethra-phuket.it.html

### 10. Pearl Hotel Phuket
- **id:** `7dfac621-be67-4ba0-b647-b24277096e5e`
- **source:** onboarding
- **slug:** `pearl-hotel-phuket-phuket`
- **città:** Phuket
- **indirizzo:** 42 Montri Rd, Tambon Talat Yai, Amphoe Mueang Phuket, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pearl-hotel-phuket-phuket
- **sito:** https://www.pearlhotelphuket.com/?utm_source=instagram&utm_medium=organic_social
- **Google Maps:** https://maps.google.com/?cid=2242716757624489352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pearl-hotel-phuket-phuket.it.html

### 11. Royal Phuket City Hotel
- **id:** `0df91618-424c-4a57-985e-42454fa5b3ae`
- **source:** onboarding
- **slug:** `royal-phuket-city-hotel-phuket`
- **città:** Phuket
- **indirizzo:** 154 Phangnga Rd, Tambon Talat Yai, Amphoe Mueang Phuket, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/royal-phuket-city-hotel-phuket
- **sito:** https://www.royalphuketcity.com/
- **Google Maps:** https://maps.google.com/?cid=9054569734171934035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/royal-phuket-city-hotel-phuket.it.html

### 12. Sino House Phuket Hotel
- **id:** `0c4f6123-9649-479a-995f-2d76df4d8661`
- **source:** onboarding
- **slug:** `sino-house-phuket-hotel-phuket`
- **città:** Phuket
- **indirizzo:** 1 Montri Rd, Tambon Talat Yai, Amphoe Mueang Phuket, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sino-house-phuket-hotel-phuket
- **sito:** https://sinohousephuket.com/
- **Google Maps:** https://maps.google.com/?cid=14511154458376194154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sino-house-phuket-hotel-phuket.it.html

### 13. Sound Gallery House
- **id:** `6ddff8a4-4938-407e-8c97-950e72e3ac48`
- **source:** onboarding
- **slug:** `sound-gallery-house-phuket`
- **città:** Phuket
- **indirizzo:** 33/6 Vichitsongkram Rd, Tambon Talat Nuea, Amphoe Mueang Phuket, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sound-gallery-house-phuket
- **sito:** https://www.soundgalleryhouse.com/
- **Google Maps:** https://maps.google.com/?cid=4992120879554837057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sound-gallery-house-phuket.it.html

### 14. The Blanket Hotel @phuket town
- **id:** `1fe8c306-eeaa-49cb-b78a-41b7f8bbf471`
- **source:** onboarding
- **slug:** `the-blanket-hotel-phuket-town-phuket`
- **città:** Phuket
- **indirizzo:** 95 15-21 Montri Rd, Talad Yhai District Amphoe Mueang Phuket, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-blanket-hotel-phuket-town-phuket
- **sito:** http://www.theblankethotels.com/
- **Google Maps:** https://maps.google.com/?cid=14466588677740155179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-blanket-hotel-phuket-town-phuket.it.html

### 15. The Tint At Phuket Town
- **id:** `82648e90-bf18-451d-a975-0d76070bf31e`
- **source:** onboarding
- **slug:** `the-tint-at-phuket-town-phuket`
- **città:** Phuket
- **indirizzo:** 2, 11 Thanon Dibuk, Tambon Talat Yai, Maung, Chang Wat Phuket 83000
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-tint-at-phuket-town-phuket
- **sito:** http://www.thetintphuket.com/
- **Google Maps:** https://maps.google.com/?cid=3437001471828832611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-tint-at-phuket-town-phuket.it.html

### 16. AFFITTACAMERE CITY LOFT
- **id:** `36f0f6c0-daa3-4088-8bc3-1abb2976e738`
- **source:** onboarding
- **slug:** `affittacamere-city-loft-piacenza`
- **città:** Piacenza
- **indirizzo:** 2PX3+9G, Via Roma, 267, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-city-loft-piacenza
- **sito:** https://www.booking.com/hotel/it/city-loft-piacenza.it.html?aid=356980&label=gog235jc-10CAsocUISY2l0eS1sb2Z0LXBpYWNlbnphSDNYA2hxiAEBmAEzuAEXyAEM2AED6AEB-AEBiAIBqAIBuAKnpvfIBsACAdICJDI0MWY1NDY0LWNjODAtNGNkNC1iYTFhLTE3NDY1M2NkNTFmONgCAeACAQ&sid=5cae57d167a97ca7cfe634a1ef35f0cc&dist=0&keep_landing=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=2642501474417903785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-city-loft-piacenza.it.html

### 17. Affittacamere La Meridiana di Francesco Casali
- **id:** `6f2d324c-a7db-43b5-9044-84c7acbb6e5f`
- **source:** onboarding
- **slug:** `affittacamere-la-meridiana-di-francesco-casali-borghetto-lodigiano`
- **città:** Piacenza
- **indirizzo:** Via Roma, 64, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-meridiana-di-francesco-casali-borghetto-lodigiano
- **sito:** https://www.bb-lameridianapiacenza.it/
- **Google Maps:** https://maps.google.com/?cid=5429228135789100420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-meridiana-di-francesco-casali-borghetto-lodigiano.it.html

### 18. B&B Antica Piacenza
- **id:** `2f83d7e0-5906-4f14-aa64-a8c8224858ac`
- **source:** onboarding
- **slug:** `b-b-antica-piacenza-casalpusterlengo`
- **città:** Piacenza
- **indirizzo:** Via Pantalini, 7, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antica-piacenza-casalpusterlengo
- **sito:** https://www.bbpiacenza.com/
- **Google Maps:** https://maps.google.com/?cid=6782163845590111603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antica-piacenza-casalpusterlengo.it.html

### 19. b&b Calvino
- **id:** `cdb65af8-591d-4681-851d-8f7da6c80ff6`
- **source:** onboarding
- **slug:** `b-b-calvino-piacenza`
- **città:** Piacenza
- **indirizzo:** Via Giuseppe Sidoli, 40, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-calvino-piacenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11486156418340903777&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-calvino-piacenza.it.html

### 20. B&B Casa del Profumo
- **id:** `1dabb0c6-d6d9-4daa-b930-1e11de9c443b`
- **source:** onboarding
- **slug:** `b-b-casa-del-profumo-acquanegra-cremonese`
- **città:** Piacenza
- **indirizzo:** Via Scalabrini, 42, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-del-profumo-acquanegra-cremonese
- **sito:** https://www.bbcasadelprofumo.com/
- **Google Maps:** https://maps.google.com/?cid=6552416339381910854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-del-profumo-acquanegra-cremonese.it.html

### 21. B&B HOTEL Piacenza
- **id:** `8755042d-6dad-439e-8d56-9a76efdae523`
- **source:** onboarding
- **slug:** `b-b-hotel-piacenza-acquanegra-cremonese`
- **città:** Piacenza
- **indirizzo:** Via Alessandro Bolzoni, 1, 29122 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-piacenza-acquanegra-cremonese
- **sito:** https://www.hotel-bb.com/it/hotel/piacenza?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=518989310021177664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-piacenza-acquanegra-cremonese.it.html

### 22. B&B Il Piccolo
- **id:** `18b05735-6f25-4110-b023-9227d3d5bea9`
- **source:** onboarding
- **slug:** `b-b-il-piccolo-borghetto-lodigiano`
- **città:** Piacenza
- **indirizzo:** Via Paolo Bozzini, 2, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-piccolo-borghetto-lodigiano
- **sito:** http://www.bbpiacenza.it/
- **Google Maps:** https://maps.google.com/?cid=11623029274712131744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-piccolo-borghetto-lodigiano.it.html

### 23. B&B La Villetta
- **id:** `616af877-0de6-4972-9ff4-c7a04c754733`
- **source:** onboarding
- **slug:** `b-b-la-villetta-piacenza`
- **città:** Piacenza
- **indirizzo:** Via Marco Boscarelli, 16, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-villetta-piacenza
- **sito:** https://www.hotelspretorian.com/villetta-belvedere/
- **Google Maps:** https://maps.google.com/?cid=8335004897693533440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-villetta-piacenza.it.html

### 24. B&B Molinetto
- **id:** `d8bc56b5-9a90-4077-9a23-616c9dd34357`
- **source:** onboarding
- **slug:** `b-b-molinetto-piacenza`
- **città:** Piacenza
- **indirizzo:** Str. Al Molinetto, 100, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-molinetto-piacenza
- **sito:** https://bbmolinetto.it/
- **Google Maps:** https://maps.google.com/?cid=799112418350258762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-molinetto-piacenza.it.html

### 25. B&B Palazzo Malaspina
- **id:** `b0f2c346-f71a-4457-8f4b-d4aa1d182879`
- **source:** onboarding
- **slug:** `b-b-palazzo-malaspina-borghetto-lodigiano`
- **città:** Piacenza
- **indirizzo:** Via Borghetto, 7, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-malaspina-borghetto-lodigiano
- **sito:** https://www.hotelspretorian.com/bb-palazzo-malaspina/
- **Google Maps:** https://maps.google.com/?cid=601424534027532893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-malaspina-borghetto-lodigiano.it.html

### 26. Best Western Park Hotel
- **id:** `2ea037cf-88b8-4f46-8226-343beb5e2c79`
- **source:** onboarding
- **slug:** `best-western-park-hotel-piacenza`
- **città:** Piacenza
- **indirizzo:** Str. Val Nure, 7, 29122 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-park-hotel-piacenza
- **sito:** http://www.parkhotelpiacenza.it/
- **Google Maps:** https://maps.google.com/?cid=825592779291156882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-park-hotel-piacenza.it.html

### 27. Cristal
- **id:** `bb5b0167-32a0-4c61-991a-7bdddacc8678`
- **source:** onboarding
- **slug:** `cristal-piacenza`
- **città:** Piacenza
- **indirizzo:** Via Cristoforo Colombo, 126, 29122 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cristal-piacenza
- **sito:** https://www.cristalpiacenza.it/
- **Google Maps:** https://maps.google.com/?cid=9294033292896294995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cristal-piacenza.it.html

### 28. Grande Albergo Roma
- **id:** `6dbc2e2f-af2f-45dc-a476-2c64bce2ad26`
- **source:** onboarding
- **slug:** `grande-albergo-roma-brembio`
- **città:** Piacenza
- **indirizzo:** Via Cittadella, 14, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grande-albergo-roma-brembio
- **sito:** http://www.grandealbergoroma.it/
- **Google Maps:** https://maps.google.com/?cid=501178003259369079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grande-albergo-roma-brembio.it.html

### 29. HOTEL 5 RESIDENCE
- **id:** `7e47e1e6-a1a1-4c9c-b350-8a3f68f77898`
- **source:** onboarding
- **slug:** `hotel-5-residence-piacenza`
- **città:** Piacenza
- **indirizzo:** Via Luigi Pennazzi, 9, 29122 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-5-residence-piacenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17446807690323077057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-5-residence-piacenza.it.html

### 30. Hotel Astor
- **id:** `8dea7754-8bdf-45b5-8333-5807447f69f0`
- **source:** onboarding
- **slug:** `hotel-astor-borghetto-lodigiano`
- **città:** Piacenza
- **indirizzo:** Via Tibini, 29, 29121 Piacenza PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-astor-borghetto-lodigiano
- **sito:** https://www.astorhotelpc.it/
- **Google Maps:** https://maps.google.com/?cid=3650785931238636731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-astor-borghetto-lodigiano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

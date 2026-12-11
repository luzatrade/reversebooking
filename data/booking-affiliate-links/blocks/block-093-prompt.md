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

## Batch 093 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Càdor Hotel
- **id:** `e2dc682b-3a6f-4261-bf8e-afbe4bde5278`
- **source:** onboarding
- **slug:** `cador-hotel-arsi`
- **città:** Arsiè
- **indirizzo:** Via XX Settembre, 42, 32040 Valle di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cador-hotel-arsi
- **sito:** http://www.cadorhotel.it/
- **Google Maps:** https://maps.google.com/?cid=13885070830449851309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cador-hotel-arsi.it.html

### 2. Hotel Kreuzberg
- **id:** `a37448ad-da0f-4f2d-a145-6d1b7fef5192`
- **source:** onboarding
- **slug:** `hotel-kreuzberg-arsi`
- **città:** Arsiè
- **indirizzo:** Kreuzbergpass, 39030 Sesto BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kreuzberg-arsi
- **sito:** https://www.kreuzbergpass.com/
- **Google Maps:** https://maps.google.com/?cid=14380570066806728949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kreuzberg-arsi.it.html

### 3. Hotel Posta Zoldo
- **id:** `0cf9b62f-a80c-48c7-b60c-fd1dffd64e59`
- **source:** onboarding
- **slug:** `hotel-posta-zoldo-arsi`
- **città:** Arsiè
- **indirizzo:** Via Roma, 13, 32012 Forno di Zoldo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-posta-zoldo-arsi
- **sito:** https://hotelgarniposta.com/
- **Google Maps:** https://maps.google.com/?cid=17750895476999712859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-posta-zoldo-arsi.it.html

### 4. Olympic Spa Hotel
- **id:** `f2105252-1b42-468f-bc78-97bddc5e5214`
- **source:** onboarding
- **slug:** `olympic-spa-hotel-arsi`
- **città:** Arsiè
- **indirizzo:** S.da de Ciarlonch, 5, 38036 San Giovanni di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/olympic-spa-hotel-arsi
- **sito:** http://www.olympicspahotel.it/
- **Google Maps:** https://maps.google.com/?cid=6821436628445765472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/olympic-spa-hotel-arsi.it.html

### 5. Sporthotel Arabba
- **id:** `038b2420-9f5f-4d0c-ac21-079783c79a6a`
- **source:** onboarding
- **slug:** `sporthotel-arabba-arsi`
- **città:** Arsiè
- **indirizzo:** Via Mesdi Arabba, 76, 32020 Arabba BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sporthotel-arabba-arsi
- **sito:** http://www.sporthotelarabba.com/
- **Google Maps:** https://maps.google.com/?cid=17390118961114568354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sporthotel-arabba-arsi.it.html

### 6. TH Borca di Cadore - Park Hotel Des Dolomites
- **id:** `41ace736-c639-4bff-970d-0693b8449396`
- **source:** onboarding
- **slug:** `th-borca-di-cadore-park-hotel-des-dolomites-arsi`
- **città:** Arsiè
- **indirizzo:** V. Roma, 81, 32040 Borca di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/th-borca-di-cadore-park-hotel-des-dolomites-arsi
- **sito:** https://www.thborca.it/
- **Google Maps:** https://maps.google.com/?cid=11615238955801842310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/th-borca-di-cadore-park-hotel-des-dolomites-arsi.it.html

### 7. TH Cadore - Hotel Antelao
- **id:** `a314667f-afd4-4f0e-acb8-534a1a4062b2`
- **source:** onboarding
- **slug:** `th-cadore-hotel-antelao-arsi`
- **città:** Arsiè
- **indirizzo:** V. Roma, 11, 32040 Borca di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/th-cadore-hotel-antelao-arsi
- **sito:** https://www.th-resorts.com/thcadore/
- **Google Maps:** https://maps.google.com/?cid=16605574348121606265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/th-cadore-hotel-antelao-arsi.it.html

### 8. Albergo - Ristorante Italia Risorta
- **id:** `a3bbe6a1-bc08-4797-b18d-a24eae40897d`
- **source:** onboarding
- **slug:** `albergo-ristorante-italia-risorta-arsiero`
- **città:** Arsiero
- **indirizzo:** Piazza F. Rossi, 33, 36011 Arsiero VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-italia-risorta-arsiero
- **sito:** http://www.italiarisorta.it/
- **Google Maps:** https://maps.google.com/?cid=3469388635152212615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-italia-risorta-arsiero.it.html

### 9. La Vigneta
- **id:** `31a4c0c6-60d9-4f5a-9e8b-3c9ee330bfc6`
- **source:** onboarding
- **slug:** `la-vigneta-arsiero`
- **città:** Arsiero
- **indirizzo:** Via dei Longhi, 17, 36011 Arsiero VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vigneta-arsiero
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5268823618663886133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vigneta-arsiero.it.html

### 10. Agriturismo Bellavista
- **id:** `74ed88a4-b546-45de-a517-264e6e9637cd`
- **source:** onboarding
- **slug:** `agriturismo-bellavista-arsita`
- **città:** Arsita
- **indirizzo:** Contrada San Vito, 3, 64031 Arsita TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bellavista-arsita
- **sito:** http://agriturismo-bellavista.org.es/
- **Google Maps:** https://maps.google.com/?cid=9099584942969584954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bellavista-arsita.it.html

### 11. Agriturismo La Vecchia Fontana
- **id:** `191f9121-92f5-42ed-ad9d-6e4ada8618e0`
- **source:** onboarding
- **slug:** `agriturismo-la-vecchia-fontana-arsita`
- **città:** Arsita
- **indirizzo:** C. da Flagnano, 1, 65017 Roccafinadamo PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-vecchia-fontana-arsita
- **sito:** http://www.agriturismolavecchiafontana.it/
- **Google Maps:** https://maps.google.com/?cid=8837257331761458437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-vecchia-fontana-arsita.it.html

### 12. Albergo Ristorante Bar San Lorenzo
- **id:** `de0fb569-08f4-4c15-bc5a-4e287ab66ade`
- **source:** onboarding
- **slug:** `albergo-ristorante-bar-san-lorenzo-arsita`
- **città:** Arsita
- **indirizzo:** Via Nazionale, 27, 64039 Val Vomano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-bar-san-lorenzo-arsita
- **sito:** https://www.albergosanlorenzo.net/
- **Google Maps:** https://maps.google.com/?cid=14687154179657891730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-bar-san-lorenzo-arsita.it.html

### 13. Alloggio Agrituristico Bellavista
- **id:** `d5fde3e4-c309-406d-bce4-86e116fd832b`
- **source:** onboarding
- **slug:** `alloggio-agrituristico-bellavista-arsita`
- **città:** Arsita
- **indirizzo:** Via degli Angeli, 64030 Ronzano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-agrituristico-bellavista-arsita
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1783340208655003156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-agrituristico-bellavista-arsita.it.html

### 14. alloggio agrituristico le ginestre
- **id:** `2b6b76d6-b1a6-4c4c-8916-058a4b5880d2`
- **source:** onboarding
- **slug:** `alloggio-agrituristico-le-ginestre-arsita`
- **città:** Arsita
- **indirizzo:** 64031 Colle dei Cerri TE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-agrituristico-le-ginestre-arsita
- **sito:** http://www.agrileginestre.com/
- **Google Maps:** https://maps.google.com/?cid=1498750997441954165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-agrituristico-le-ginestre-arsita.it.html

### 15. B&B il Ghiro e la Luna
- **id:** `957ace43-8ef6-4a03-98eb-3d52b9d186b8`
- **source:** onboarding
- **slug:** `b-b-il-ghiro-e-la-luna-arsita`
- **città:** Arsita
- **indirizzo:** Contrada Valle Iannina, 64031 Arsita TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-ghiro-e-la-luna-arsita
- **sito:** http://ilghiroelaluna.com/?utm_source=gmb&utm_medium=referral
- **Google Maps:** https://maps.google.com/?cid=9757426413153384715&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-ghiro-e-la-luna-arsita.it.html

### 16. Colle Dei Venti
- **id:** `1d8980d5-79c9-4480-8279-1cdbb7d6105f`
- **source:** onboarding
- **slug:** `colle-dei-venti-arsita`
- **città:** Arsita
- **indirizzo:** Contrada S. Vito, 7, 64031 Arsita TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colle-dei-venti-arsita
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6878237122818680444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colle-dei-venti-arsita.it.html

### 17. Hotel Vomano
- **id:** `4e34e512-4243-4c89-9a23-1b4cf8c49d6c`
- **source:** onboarding
- **slug:** `hotel-vomano-arsita`
- **città:** Arsita
- **indirizzo:** Viale Risorgimento, 113, 64046 Montorio al Vomano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vomano-arsita
- **sito:** http://www.hotelvomano.it/
- **Google Maps:** https://maps.google.com/?cid=10280664872549232654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vomano-arsita.it.html

### 18. Il Giardino Di Maria - Pizzeria - Piadineria - Bed and Breakfast
- **id:** `2e84c3bc-7d27-494d-9197-ded86574927e`
- **source:** onboarding
- **slug:** `il-giardino-di-maria-pizzeria-piadineria-bed-and-arsita`
- **città:** Arsita
- **indirizzo:** SP37a, 6, 64041 Colledoro TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-di-maria-pizzeria-piadineria-bed-and-arsita
- **sito:** https://www.ilgiardinodimaria.it/
- **Google Maps:** https://maps.google.com/?cid=9745838537661572155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-di-maria-pizzeria-piadineria-bed-and-arsita.it.html

### 19. Il Parco dei Poeti Bed & Breakfast
- **id:** `9844395d-a42e-454f-be76-0a072df374bf`
- **source:** onboarding
- **slug:** `il-parco-dei-poeti-bed-breakfast-arsita`
- **città:** Arsita
- **indirizzo:** Contrada, SP23a, 64036 Stampalone TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-parco-dei-poeti-bed-breakfast-arsita
- **sito:** https://www.bbilparcodeipoeti.it/
- **Google Maps:** https://maps.google.com/?cid=1164523147374537789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-parco-dei-poeti-bed-breakfast-arsita.it.html

### 20. La loggia antica
- **id:** `3b299f80-f117-4c30-a78f-bf2caa47f4d7`
- **source:** onboarding
- **slug:** `la-loggia-antica-arsita`
- **città:** Arsita
- **indirizzo:** Contrada Carbonesca, 64033 Arsita TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-loggia-antica-arsita
- **sito:** http://www.facebook.com/laloggia.antica
- **Google Maps:** https://maps.google.com/?cid=7128726231738347627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-loggia-antica-arsita.it.html

### 21. La Via del Parco
- **id:** `8480d889-6a21-4a10-87bc-3edcfe253ba1`
- **source:** onboarding
- **slug:** `la-via-del-parco-arsita`
- **città:** Arsita
- **indirizzo:** Contrada Collemesolo, 16, 64031 Arsita TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-via-del-parco-arsita
- **sito:** https://la-via-del-parco.viaggiareconstile.top/
- **Google Maps:** https://maps.google.com/?cid=4136174716676910901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-via-del-parco-arsita.it.html

### 22. A casa dei Miei
- **id:** `dcc750d3-68b5-425a-8f45-6249a456a05e`
- **source:** onboarding
- **slug:** `a-casa-dei-miei-arsoli`
- **città:** Arsoli
- **indirizzo:** SP26/a, 33, 02024 Castelluccio RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-dei-miei-arsoli
- **sito:** https://www.facebook.com/ACasadeiMiei
- **Google Maps:** https://maps.google.com/?cid=1508949290118897899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-dei-miei-arsoli.it.html

### 23. B&B Ad Un Passo Dal Cielo
- **id:** `a74f7386-e7cd-4e50-8e2d-fcf893a47ad1`
- **source:** onboarding
- **slug:** `b-b-ad-un-passo-dal-cielo-arsoli`
- **città:** Arsoli
- **indirizzo:** Via Palazzo, 3, 67065 Pietrasecca AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ad-un-passo-dal-cielo-arsoli
- **sito:** https://directy.eu/bnb-ad-un-passo-dal-cielo-pietrasecca
- **Google Maps:** https://maps.google.com/?cid=12802801053742914952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ad-un-passo-dal-cielo-arsoli.it.html

### 24. B&B Fiume
- **id:** `593df1a0-1a79-4d78-8a90-69a37e1f2a5e`
- **source:** onboarding
- **slug:** `b-b-fiume-arsoli`
- **città:** Arsoli
- **indirizzo:** Via Camillo Benso Conte di Cavour, 149B, 67050 La Grancia AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fiume-arsoli
- **sito:** https://www.bedandbreakfastfiume.it/
- **Google Maps:** https://maps.google.com/?cid=17962881360143725467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fiume-arsoli.it.html

### 25. Le Macchie
- **id:** `f9c749c1-de41-4eb6-a619-7e0db0b85ac2`
- **source:** onboarding
- **slug:** `le-macchie-arsoli`
- **città:** Arsoli
- **indirizzo:** Località Colle del Prete, 00023 Arsoli RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-macchie-arsoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17559874488581283844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-macchie-arsoli.it.html

### 26. RG Maison
- **id:** `d45ccd16-722b-4dab-aad4-2b3333e92022`
- **source:** onboarding
- **slug:** `rg-maison-arsoli`
- **città:** Arsoli
- **indirizzo:** Via della Vittoria, 67050 La Grancia AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rg-maison-arsoli
- **sito:** https://www.rgmaison.it/
- **Google Maps:** https://maps.google.com/?cid=2235496868860648237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rg-maison-arsoli.it.html

### 27. Albergo Hotel Park Oasi
- **id:** `35411800-d7bf-49fa-aa5d-a6f7c9eab227`
- **source:** onboarding
- **slug:** `albergo-hotel-park-oasi-arta-terme`
- **città:** Arta Terme
- **indirizzo:** Viale delle Terme, 15, 33022 Piano D'arta UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-park-oasi-arta-terme
- **sito:** http://www.hotelparkoasi.it/
- **Google Maps:** https://maps.google.com/?cid=649938247528954538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-park-oasi-arta-terme.it.html

### 28. Albergo Miramonti
- **id:** `22015c8f-03e5-4cff-817a-92090eb36b4c`
- **source:** onboarding
- **slug:** `albergo-miramonti-arta-terme`
- **città:** Arta Terme
- **indirizzo:** Via Umberto I, 22, 33022 Arta Terme UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-miramonti-arta-terme
- **sito:** http://www.albergo-miramonti.it/
- **Google Maps:** https://maps.google.com/?cid=7412802669005802545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-miramonti-arta-terme.it.html

### 29. Casa Zarabara
- **id:** `df15c88e-0f90-40b9-9d9e-fca49ea94d3c`
- **source:** onboarding
- **slug:** `casa-zarabara-arta-terme`
- **città:** Arta Terme
- **indirizzo:** Via Chiusini, 2, 33022 Arta Terme UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-zarabara-arta-terme
- **sito:** https://www.casazarabara.it/
- **Google Maps:** https://maps.google.com/?cid=3531896775254066997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-zarabara-arta-terme.it.html

### 30. Comune Rustico Sport Hotel
- **id:** `5602f175-dfc4-4c71-8ba7-77747365f4fd`
- **source:** onboarding
- **slug:** `comune-rustico-sport-hotel-arta-terme`
- **città:** Arta Terme
- **indirizzo:** Via Fontana, 14, 33022 Arta Terme UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/comune-rustico-sport-hotel-arta-terme
- **sito:** http://www.comunerustico.it/
- **Google Maps:** https://maps.google.com/?cid=14207826359561919707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/comune-rustico-sport-hotel-arta-terme.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 522 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Villa Shiverty
- **id:** `28677790-71f9-4608-8cc6-8d765e70f946`
- **source:** onboarding
- **slug:** `b-b-villa-shiverty-pieve-ligure`
- **città:** Pieve Ligure
- **indirizzo:** Via XXV Aprile, 19, 16030 Pieve Ligure GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-shiverty-pieve-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12990670722885350799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-shiverty-pieve-ligure.it.html

### 2. Locanda Göghin
- **id:** `9e73c6a6-f8fd-4f48-8b0c-d3f7a876106b`
- **source:** onboarding
- **slug:** `locanda-goghin-pieve-ligure`
- **città:** Pieve Ligure
- **indirizzo:** Via Michele Massone, 1, 16030 Pieve Ligure GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-goghin-pieve-ligure
- **sito:** https://www.locandagoghin.com/
- **Google Maps:** https://maps.google.com/?cid=15795251567652189347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-goghin-pieve-ligure.it.html

### 3. B&B Miele Millefiori
- **id:** `87424e82-fff2-4ee9-accd-6eef788d054a`
- **source:** onboarding
- **slug:** `b-b-miele-millefiori-pieve-porto-morone`
- **città:** Pieve Porto Morone
- **indirizzo:** località Schiaffinata 26, 27017 Pieve Porto Morone PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-miele-millefiori-pieve-porto-morone
- **sito:** http://www.instagram.com/bbmielemillefiori
- **Google Maps:** https://maps.google.com/?cid=3244422902367449243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-miele-millefiori-pieve-porto-morone.it.html

### 4. Agriturismo Le Ceregne Bio
- **id:** `f6f7ff2c-676c-4ab8-af2a-631904139a41`
- **source:** onboarding
- **slug:** `agriturismo-le-ceregne-bio-pieve-santo-stefano`
- **città:** Pieve Santo Stefano
- **indirizzo:** Località le ceregne, 76, 52036 Pieve Santo Stefano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-ceregne-bio-pieve-santo-stefano
- **sito:** http://www.leceregne.com/
- **Google Maps:** https://maps.google.com/?cid=13695488183456286760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-ceregne-bio-pieve-santo-stefano.it.html

### 5. Agriturismo Segalare
- **id:** `a606b0cb-467b-407f-98f9-224a28f6e1de`
- **source:** onboarding
- **slug:** `agriturismo-segalare-pieve-santo-stefano`
- **città:** Pieve Santo Stefano
- **indirizzo:** Unnamed Road 52036, 52036 Pieve Santo Stefano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-segalare-pieve-santo-stefano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10570245365530670771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-segalare-pieve-santo-stefano.it.html

### 6. Agriturismo Villaggio Eden
- **id:** `41f09d0e-d773-4621-96c7-14f54cfa2e90`
- **source:** onboarding
- **slug:** `agriturismo-villaggio-eden-pieve-santo-stefano`
- **città:** Pieve Santo Stefano
- **indirizzo:** Località Sant'Apollinare, 17, 52036 Pieve Santo Stefano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villaggio-eden-pieve-santo-stefano
- **sito:** https://www.villaggioeden.eu/
- **Google Maps:** https://maps.google.com/?cid=2674077350585510597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villaggio-eden-pieve-santo-stefano.it.html

### 7. Euro hotel
- **id:** `af583e0a-02fa-4140-9880-8c845ddf4c84`
- **source:** onboarding
- **slug:** `euro-hotel-pieve-santo-stefano`
- **città:** Pieve Santo Stefano
- **indirizzo:** SS3bis Area di Servizio Tevere Ovest, 52036, 52036 Pieve Santo Stefano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/euro-hotel-pieve-santo-stefano
- **sito:** https://www.hotel-euro.it/
- **Google Maps:** https://maps.google.com/?cid=17776819165438788907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/euro-hotel-pieve-santo-stefano.it.html

### 8. Hotel Santo Stefano
- **id:** `e6e63241-9044-417f-b016-1db56361abeb`
- **source:** onboarding
- **slug:** `hotel-santo-stefano-pieve-santo-stefano`
- **città:** Pieve Santo Stefano
- **indirizzo:** Via Tiberina, 95, 52036 Pieve Santo Stefano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santo-stefano-pieve-santo-stefano
- **sito:** https://www.hotelsantostefanoarezzo.it/
- **Google Maps:** https://maps.google.com/?cid=9669811945530664900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santo-stefano-pieve-santo-stefano.it.html

### 9. Hotel Cima D'Asta - Ristorante Pizzeria
- **id:** `4c415978-9f0d-4563-b5b0-be8a47528b53`
- **source:** onboarding
- **slug:** `hotel-cima-d-asta-ristorante-pizzeria-pieve-tesino`
- **città:** Pieve Tesino
- **indirizzo:** Via Brigata Abruzzi, 2, 38050 Pieve Tesino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cima-d-asta-ristorante-pizzeria-pieve-tesino
- **sito:** http://www.hotelcimadasta.it/
- **Google Maps:** https://maps.google.com/?cid=485325615936716108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cima-d-asta-ristorante-pizzeria-pieve-tesino.it.html

### 10. Taxus Hostel
- **id:** `199bc764-cd4e-440b-8283-0eb7932b41fd`
- **source:** onboarding
- **slug:** `taxus-hostel-pieve-tesino`
- **città:** Pieve Tesino
- **indirizzo:** Via Brigata Abruzzi, 1, 38050 Pieve Tesino TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/taxus-hostel-pieve-tesino
- **sito:** http://www.altopianotesino.it/
- **Google Maps:** https://maps.google.com/?cid=2551629678576258298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/taxus-hostel-pieve-tesino.it.html

### 11. Hotel La Pieve
- **id:** `cf713ef1-d2c3-4ee9-9057-6b7964ef7f6d`
- **source:** onboarding
- **slug:** `hotel-la-pieve-pieve-vergonte`
- **città:** Pieve Vergonte
- **indirizzo:** Via Mario Massari, 23, 28886 Pieve Vergonte VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-pieve-pieve-vergonte
- **sito:** https://www.facebook.com/pg/hotellapieve/about/?ref=page_internal
- **Google Maps:** https://maps.google.com/?cid=1330342848174874566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-pieve-pieve-vergonte.it.html

### 12. Albergo Valle Verde
- **id:** `e21afe02-f225-42e3-818b-b10a62972d0e`
- **source:** onboarding
- **slug:** `albergo-valle-verde-abetone-cutigliano`
- **città:** Pievepelago
- **indirizzo:** Via Giardini Sud, 18, 41027 Pievepelago MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-valle-verde-abetone-cutigliano
- **sito:** http://www.hotelvalleverde.net/
- **Google Maps:** https://maps.google.com/?cid=11769028479134236612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-valle-verde-abetone-cutigliano.it.html

### 13. Casale VerdeLuna Wine Resort
- **id:** `862a895a-f21c-432a-b4bf-430ecda7e933`
- **source:** onboarding
- **slug:** `casale-verdeluna-wine-resort-arcinazzo-romano`
- **città:** Piglio
- **indirizzo:** Località Civitella, 3, 03010 Piglio FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-verdeluna-wine-resort-arcinazzo-romano
- **sito:** http://www.casaleverdeluna.it/
- **Google Maps:** https://maps.google.com/?cid=11871376452291112580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-verdeluna-wine-resort-arcinazzo-romano.it.html

### 14. B&B La Casa Rosa
- **id:** `8bcbf3a6-e4d5-4e15-82a0-54cb8469ac65`
- **source:** onboarding
- **slug:** `b-b-la-casa-rosa-pigna`
- **città:** Pigna
- **indirizzo:** Corso de Sonnaz, 35, 18037 Pigna IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-rosa-pigna
- **sito:** https://www.bebcasarosa.com/
- **Google Maps:** https://maps.google.com/?cid=15653206239927916099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-rosa-pigna.it.html

### 15. La Paramira
- **id:** `7eebe411-bc35-4ee6-8f80-0465eab05e16`
- **source:** onboarding
- **slug:** `la-paramira-pigna`
- **città:** Pigna
- **indirizzo:** Via Casai, 7, 18037 Pigna IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-paramira-pigna
- **sito:** https://yusufrecommends.com/la-paramira-italy
- **Google Maps:** https://maps.google.com/?cid=4296479143948803577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-paramira-pigna.it.html

### 16. Sul Ponte
- **id:** `357b1ec0-0c2c-4f22-aeb5-08f3244aa347`
- **source:** onboarding
- **slug:** `sul-ponte-pigna`
- **città:** Pigna
- **indirizzo:** Via S. Rocco, 18037 Pigna IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sul-ponte-pigna
- **sito:** https://sul-ponte.glide.page/dl/a400f7
- **Google Maps:** https://maps.google.com/?cid=10436931086136453489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sul-ponte-pigna.it.html

### 17. B&B Dimora dei Colli
- **id:** `e73c2952-3f67-4629-b066-73a593e130fc`
- **source:** onboarding
- **slug:** `b-b-dimora-dei-colli-pignataro-maggiore`
- **città:** Pignataro Maggiore
- **indirizzo:** Via Contrada del Vecchio, 28, 81052 Pignataro Maggiore CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-dei-colli-pignataro-maggiore
- **sito:** https://www.booking.com/hotel/it/dimora-dei-colli-pignataro-maggiore.it.html?label=gen173nr-1BCAEoggI46AdIM1gEaHGIAQGYASO4ARjIAQzYAQHoAQGIAgGoAgS4Aoe9oLgGwAIB0gIkZjU4OWEwOGYtZGQ4ZC00ODVkLTkzYTYtZjI1NWViNGU5ZDVm2AIF4AIB&sid=ee01906a7169f039db99f38d2f72f2c4&aid=304142&ucfs=1&arphpl=1&checkin=2025-03-01&checkout=2025-03-02&dest_id=-124836&dest_type=city&group_adults=2&req_adults=2&no_rooms=1&group_children=1&req_children=1&age=8&req_age=8&hpos=1&hapos=1&sr_order=popularity&srpvid=9a3a4cb11300039e&srepoch=1728730467&all_sr_blocks=1285531801_401491216_2_0_0&highlighted_blocks=1285531801_401491216_2_0_0&matching_block_id=1285531801_401491216_2_0_0&sr_pri_blocks=1285531801_401491216_2_0_0__9818&from=searchresults
- **Google Maps:** https://maps.google.com/?cid=15656034404450717290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-dei-colli-pignataro-maggiore.it.html

### 18. Dimora storica Giorni resort & spa
- **id:** `50a28802-eb46-4615-b5ce-8daa26bbb015`
- **source:** onboarding
- **slug:** `dimora-storica-giorni-resort-spa-pignola`
- **città:** Pignola
- **indirizzo:** Via Umberto I, 85010 Pignola PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-storica-giorni-resort-spa-pignola
- **sito:** http://www.dimorastoricagiorni.com/
- **Google Maps:** https://maps.google.com/?cid=13400811081086390990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-storica-giorni-resort-spa-pignola.it.html

### 19. La Fattoria Sotto il Cielo
- **id:** `442975ac-e6f7-4336-b816-0e1aec7bae9b`
- **source:** onboarding
- **slug:** `la-fattoria-sotto-il-cielo-pignola`
- **città:** Pignola
- **indirizzo:** Contrada Petrucco, 9A, 85010 Pignola PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fattoria-sotto-il-cielo-pignola
- **sito:** http://www.sottoilcielo.it/
- **Google Maps:** https://maps.google.com/?cid=2742159457801746937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fattoria-sotto-il-cielo-pignola.it.html

### 20. La Villa Resort.
- **id:** `574bc258-b9fb-452e-abbe-876f5e3dafae`
- **source:** onboarding
- **slug:** `la-villa-resort-pignola`
- **città:** Pignola
- **indirizzo:** Via Europa, 10/A, 85010 Pignola PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villa-resort-pignola
- **sito:** https://itahotel.top/
- **Google Maps:** https://maps.google.com/?cid=7540591663522359094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villa-resort-pignola.it.html

### 21. Ostello Villafranca
- **id:** `dcef62b4-3cd0-4141-8866-9a09de833dbc`
- **source:** onboarding
- **slug:** `ostello-villafranca-pignola`
- **città:** Pignola
- **indirizzo:** Via Neviera, 8, 85010 Pignola PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-villafranca-pignola
- **sito:** http://www.ostellovillafranca.com/
- **Google Maps:** https://maps.google.com/?cid=12803202719522422673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-villafranca-pignola.it.html

### 22. Affittacamere La Valle Fiorita
- **id:** `f9f3c0ff-ef5f-4003-81de-654956fe92d9`
- **source:** onboarding
- **slug:** `affittacamere-la-valle-fiorita-pignone`
- **città:** Pignone
- **indirizzo:** Via Gaggiola, 518/B, 19020 Pignone SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-valle-fiorita-pignone
- **sito:** https://la-valle-fiorita.italiatravelandtours.top/
- **Google Maps:** https://maps.google.com/?cid=5998703390312049572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-valle-fiorita-pignone.it.html

### 23. La Casa Torre
- **id:** `cd030459-2ac6-4255-8ff7-a6d30c909056`
- **source:** onboarding
- **slug:** `la-casa-torre-pignone`
- **città:** Pignone
- **indirizzo:** Via Piaggio S, n.c, 19020 Pignone SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-torre-pignone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14537167198118822244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-torre-pignone.it.html

### 24. Locanda da Marco
- **id:** `bd9c7084-d86a-4d7d-b4da-936fff43a3a8`
- **source:** onboarding
- **slug:** `locanda-da-marco-pignone`
- **città:** Pignone
- **indirizzo:** Via Levanto, 376, 19020 Pignone SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-da-marco-pignone
- **sito:** http://www.locandadamarco.it/
- **Google Maps:** https://maps.google.com/?cid=6656350112394566012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-da-marco-pignone.it.html

### 25. Hotel della Nouva
- **id:** `cd2065d9-dc0b-4d05-abc6-98dd9c601b8e`
- **source:** onboarding
- **slug:** `hotel-della-nouva-aymavilles`
- **città:** Pila
- **indirizzo:** Frazione Pila, 75, 11020 Pila AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-della-nouva-aymavilles
- **sito:** http://www.hoteldellanouva.it/
- **Google Maps:** https://maps.google.com/?cid=4790540871997025484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-della-nouva-aymavilles.it.html

### 26. LE MIE RADICI
- **id:** `f8de3b67-2469-4748-b386-6a741fc70e3b`
- **source:** onboarding
- **slug:** `le-mie-radici-alagna`
- **città:** Pila
- **indirizzo:** Frazione Failungo, 45, 13020 Pila VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-mie-radici-alagna
- **sito:** https://www.affittacamerepila.it/
- **Google Maps:** https://maps.google.com/?cid=575626189127315216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-mie-radici-alagna.it.html

### 27. La Ghirielle
- **id:** `05fa1411-760e-4aa0-9da2-5cb58ed814a4`
- **source:** onboarding
- **slug:** `la-ghirielle-pimentel`
- **città:** Pimentel
- **indirizzo:** Via Caduti di Nassirya, 24, 09020 Pimentel CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ghirielle-pimentel
- **sito:** http://airbnb.com/h/ghirielle
- **Google Maps:** https://maps.google.com/?cid=16829853987216442607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ghirielle-pimentel.it.html

### 28. Agriturismo Fiorendo
- **id:** `8e2d18fe-efde-49c5-af15-de3b0fedc770`
- **source:** onboarding
- **slug:** `agriturismo-fiorendo-pinerolo`
- **città:** Pinerolo
- **indirizzo:** Via Talucco Alto, 65, 10064 Pinerolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fiorendo-pinerolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15217893262547183149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fiorendo-pinerolo.it.html

### 29. Agriturismo Il Torrione
- **id:** `a9451658-1fe9-4114-a5cc-1e8566d15ddb`
- **source:** onboarding
- **slug:** `agriturismo-il-torrione-pinerolo`
- **città:** Pinerolo
- **indirizzo:** Strada del, Strada Galoppatoio, 20, 10064 Pinerolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-torrione-pinerolo
- **sito:** http://www.iltorrione.com/
- **Google Maps:** https://maps.google.com/?cid=14807347599293367520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-torrione-pinerolo.it.html

### 30. Albergo Regina
- **id:** `2edc2505-6d07-4bb5-b7e3-56db2e0cf2f8`
- **source:** onboarding
- **slug:** `albergo-regina-pinerolo`
- **città:** Pinerolo
- **indirizzo:** Piazza Luigi Barbieri, 22, 10064 Pinerolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-regina-pinerolo
- **sito:** http://www.albergoregina.net/
- **Google Maps:** https://maps.google.com/?cid=11138191612379731445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-regina-pinerolo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

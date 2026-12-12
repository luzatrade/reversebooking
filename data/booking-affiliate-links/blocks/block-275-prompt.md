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

## Batch 275 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Croce Bianca Leisure & Spa
- **id:** `3fc6cb64-011e-4181-8677-a3be81c797a4`
- **source:** onboarding
- **slug:** `croce-bianca-leisure-spa-canazei`
- **città:** Canazei
- **indirizzo:** Via Roma, 3, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/croce-bianca-leisure-spa-canazei
- **sito:** https://www.hotelcrocebianca.com/
- **Google Maps:** https://maps.google.com/?cid=6107760573602784618&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/croce-bianca-leisure-spa-canazei.it.html

### 2. Hotel Bellavista
- **id:** `ab0efda5-88f9-4b49-92c3-d321599a77bd`
- **source:** onboarding
- **slug:** `hotel-bellavista-canazei`
- **città:** Canazei
- **indirizzo:** Str. Pordoi, 12, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bellavista-canazei
- **sito:** http://www.bellavistahotel.it/
- **Google Maps:** https://maps.google.com/?cid=9629178833941227935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bellavista-canazei.it.html

### 3. Hotel Cesa Tyrol
- **id:** `3b8c90fd-65e7-4666-a705-01e072bee4be`
- **source:** onboarding
- **slug:** `hotel-cesa-tyrol-canazei`
- **città:** Canazei
- **indirizzo:** strada de la via della cascata, 2, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cesa-tyrol-canazei
- **sito:** https://www.hotelcesatyrol.com/
- **Google Maps:** https://maps.google.com/?cid=11700463597046721844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cesa-tyrol-canazei.it.html

### 4. Hotel Cirelle
- **id:** `5e418253-9da8-48ac-b5af-93539e62f5a1`
- **source:** onboarding
- **slug:** `hotel-cirelle-canazei`
- **città:** Canazei
- **indirizzo:** Via Costa, 129, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cirelle-canazei
- **sito:** http://www.cirelle.it/
- **Google Maps:** https://maps.google.com/?cid=7602354476447466124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cirelle-canazei.it.html

### 5. Hotel Dolomiti Canazei
- **id:** `364091ad-66ce-4f69-8069-be5514b5521e`
- **source:** onboarding
- **slug:** `hotel-dolomiti-canazei-canazei`
- **città:** Canazei
- **indirizzo:** Strada Dolomites, 80, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dolomiti-canazei-canazei
- **sito:** https://hoteldolomiticanazei.it/
- **Google Maps:** https://maps.google.com/?cid=445444768217560795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dolomiti-canazei-canazei.it.html

### 6. Hotel El Ciasel
- **id:** `4872ed65-5e53-4bcd-88d3-bdce6b82b7e0`
- **source:** onboarding
- **slug:** `hotel-el-ciasel-canazei`
- **città:** Canazei
- **indirizzo:** Streda de Col de Pin, 2/4, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-el-ciasel-canazei
- **sito:** http://www.hotelelciasel.it/
- **Google Maps:** https://maps.google.com/?cid=10079470068668188164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-el-ciasel-canazei.it.html

### 7. Hotel Gries
- **id:** `90705cb0-6c25-4d8c-9e34-5efc00c6a392`
- **source:** onboarding
- **slug:** `hotel-gries-canazei`
- **città:** Canazei
- **indirizzo:** Strèda dò Ruf de Soracrepa, 24, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gries-canazei
- **sito:** http://www.hotelgries.it/
- **Google Maps:** https://maps.google.com/?cid=17467016876981019131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gries-canazei.it.html

### 8. Hotel Il Caminetto Canazei
- **id:** `cf8ec17a-6199-410d-8656-ceb00fd74b1a`
- **source:** onboarding
- **slug:** `hotel-il-caminetto-canazei-canazei`
- **città:** Canazei
- **indirizzo:** Strada Dolomites, 3, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-caminetto-canazei-canazei
- **sito:** https://hotelcaminettocanazei.it/
- **Google Maps:** https://maps.google.com/?cid=5205290760747663293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-caminetto-canazei-canazei.it.html

### 9. Hotel Italia
- **id:** `c0354311-b51f-4f86-8476-7b9f86ec5de6`
- **source:** onboarding
- **slug:** `hotel-italia-canazei`
- **città:** Canazei
- **indirizzo:** Via Dolomites, 120, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-canazei
- **sito:** https://www.hotelitalia.eu/
- **Google Maps:** https://maps.google.com/?cid=3621273652861789819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-canazei.it.html

### 10. Hotel La Perla Wellness & Beauty
- **id:** `1fd94769-bec2-48c5-b79d-fb9f5cee3b73`
- **source:** onboarding
- **slug:** `hotel-la-perla-wellness-beauty-canazei`
- **città:** Canazei
- **indirizzo:** Strèda de, Via di Parèda, 22, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-perla-wellness-beauty-canazei
- **sito:** https://hotellaperla.net/
- **Google Maps:** https://maps.google.com/?cid=1119673633193313765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-perla-wellness-beauty-canazei.it.html

### 11. Hotel Lupo Bianco
- **id:** `c38b0e04-9c2d-468c-9731-0dcfaea5d81f`
- **source:** onboarding
- **slug:** `hotel-lupo-bianco-canazei`
- **città:** Canazei
- **indirizzo:** Strada Dolomites, 5, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lupo-bianco-canazei
- **sito:** https://www.hotellupobianco.it/
- **Google Maps:** https://maps.google.com/?cid=14232876383299778515&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lupo-bianco-canazei.it.html

### 12. Hotel Pordoi
- **id:** `69d4d718-4065-4bf6-9671-2d9ae153f69c`
- **source:** onboarding
- **slug:** `hotel-pordoi-canazei`
- **città:** Canazei
- **indirizzo:** Passo Pordoi, 1, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pordoi-canazei
- **sito:** http://www.pordoi.com/
- **Google Maps:** https://maps.google.com/?cid=4636250163893430593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pordoi-canazei.it.html

### 13. Hotel Villa Rosella
- **id:** `9e1707d6-d6fd-40d2-bdfc-9ca691798706`
- **source:** onboarding
- **slug:** `hotel-villa-rosella-canazei`
- **città:** Canazei
- **indirizzo:** Str. Pian Trevisan, 6, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-rosella-canazei
- **sito:** http://www.hotelvillarosella.it/
- **Google Maps:** https://maps.google.com/?cid=3856264668546621146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-rosella-canazei.it.html

### 14. Hotel Villetta Maria Canazei
- **id:** `716c75d1-1e1f-4adf-b57d-710ab608ba7e`
- **source:** onboarding
- **slug:** `hotel-villetta-maria-canazei-canazei`
- **città:** Canazei
- **indirizzo:** Loc, Str. Pian Trevisan, 44, 38032 Penia TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villetta-maria-canazei-canazei
- **sito:** https://hotelvillettamariacanazei.it/
- **Google Maps:** https://maps.google.com/?cid=1679705589961100843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villetta-maria-canazei-canazei.it.html

### 15. Locanda degli Artisti Art Hotel Canazei
- **id:** `c71bc00c-8979-446f-91dd-5c30996fcee2`
- **source:** onboarding
- **slug:** `locanda-degli-artisti-art-hotel-canazei-canazei`
- **città:** Canazei
- **indirizzo:** Via Roma, 23, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-degli-artisti-art-hotel-canazei-canazei
- **sito:** https://www.locandadegliartisti.art/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=17518863930491520843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-degli-artisti-art-hotel-canazei-canazei.it.html

### 16. Stella Alpina
- **id:** `244035e8-5fc6-43b1-af4a-9c539ea8d0f9`
- **source:** onboarding
- **slug:** `stella-alpina-canazei`
- **città:** Canazei
- **indirizzo:** Lungo Rio di Antermont, 6, 38032 Canazei TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-alpina-canazei
- **sito:** http://www.stella-alpina.net/
- **Google Maps:** https://maps.google.com/?cid=4804069978662725106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-alpina-canazei.it.html

### 17. Il Casale del Borgo
- **id:** `2273db38-3331-4c3c-834d-cc9cd66b0293`
- **source:** onboarding
- **slug:** `il-casale-del-borgo-cancellara`
- **città:** Cancellara
- **indirizzo:** Via Vittorio Emanuele III, 92, 85010 Cancellara PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-del-borgo-cancellara
- **sito:** https://www.ilcasaledelborgo.it/
- **Google Maps:** https://maps.google.com/?cid=1249176967813718272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-del-borgo-cancellara.it.html

### 18. LA ROSA DEL BARONE
- **id:** `cd71017b-fe98-4845-8b8b-ddf9b2d434fb`
- **source:** onboarding
- **slug:** `la-rosa-del-barone-cancellara`
- **città:** Cancellara
- **indirizzo:** Via Vittorio Emanuele III, 29, 85010 Cancellara PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-del-barone-cancellara
- **sito:** https://rosabarone.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=15928616795077685556&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-del-barone-cancellara.it.html

### 19. HOTEL 2000
- **id:** `78dfc2c7-b75c-4e0e-933c-a1907228e9b4`
- **source:** onboarding
- **slug:** `hotel-2000-cancello-ed-arnone`
- **città:** Cancello ed Arnone
- **indirizzo:** Via, SP1, 384, 80014 Giugliano in Campania NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-2000-cancello-ed-arnone
- **sito:** https://www.hotelsitaloweb.com/hotel-2000/
- **Google Maps:** https://maps.google.com/?cid=6677394982868273375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-2000-cancello-ed-arnone.it.html

### 20. Hotel Marcantonio
- **id:** `da5f480f-3ffc-4420-b0e3-a1e43f1f1987`
- **source:** onboarding
- **slug:** `hotel-marcantonio-cancello-ed-arnone`
- **città:** Cancello ed Arnone
- **indirizzo:** Via Madonna del Pantano Nord, 11/1, 80014 Cavone NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marcantonio-cancello-ed-arnone
- **sito:** http://www.hotelmarcantonio.it/
- **Google Maps:** https://maps.google.com/?cid=869020582702772530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marcantonio-cancello-ed-arnone.it.html

### 21. Hotel Mediterraneo
- **id:** `9f9de2df-9f9d-4c4b-8c0a-edf3c39ccf35`
- **source:** onboarding
- **slug:** `hotel-mediterraneo-cancello-ed-arnone`
- **città:** Cancello ed Arnone
- **indirizzo:** Via S.Francesco a patria, loc. ponte riccio, 80014 Giugliano in Campania NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mediterraneo-cancello-ed-arnone
- **sito:** http://www.hotel-mediterraneo.it/
- **Google Maps:** https://maps.google.com/?cid=18306629037816251980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mediterraneo-cancello-ed-arnone.it.html

### 22. Hotel Piè D'or
- **id:** `8785fefa-521c-4fd7-a71a-adc6106682fa`
- **source:** onboarding
- **slug:** `hotel-pie-d-or-cancello-ed-arnone`
- **città:** Cancello ed Arnone
- **indirizzo:** 80014 Giugliano in Campania NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pie-d-or-cancello-ed-arnone
- **sito:** https://hotelpiedor.top/
- **Google Maps:** https://maps.google.com/?cid=5776191655912407812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pie-d-or-cancello-ed-arnone.it.html

### 23. Masai Bed and Breakfast
- **id:** `8fd700f7-d074-437e-8ec1-3e6d61042494`
- **source:** onboarding
- **slug:** `masai-bed-and-breakfast-cancello-ed-arnone`
- **città:** Cancello ed Arnone
- **indirizzo:** VIA CAPPELLA REALE, N.9, 81030 Cancello ed Arnone CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masai-bed-and-breakfast-cancello-ed-arnone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2870468515344101882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masai-bed-and-breakfast-cancello-ed-arnone.it.html

### 24. A Casa Nostra
- **id:** `30ecbdd0-e38f-4951-8404-d8ed30df3e32`
- **source:** onboarding
- **slug:** `a-casa-nostra-candela`
- **città:** Candela
- **indirizzo:** Viale Antonino Ripandelli, 87, 71024 Candela FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-nostra-candela
- **sito:** http://www.acasanostracandela.it/
- **Google Maps:** https://maps.google.com/?cid=5872513806513721951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-nostra-candela.it.html

### 25. Albergo Ristorante La Rosa Dei Venti
- **id:** `8bec1185-f440-4911-9861-fba41e1ff450`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-rosa-dei-venti-candela`
- **città:** Candela
- **indirizzo:** Via Santa Maria delle Grazie, 15, 71024 Candela FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-rosa-dei-venti-candela
- **sito:** https://albergo-ristorante-la-rosa-dei-venti.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=6806854510873132852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-rosa-dei-venti-candela.it.html

### 26. Antica masseria “Il Casone” - Candela
- **id:** `fd7624a6-ccd6-4410-ab4c-319453493162`
- **source:** onboarding
- **slug:** `antica-masseria-il-casone-candela-candela`
- **città:** Candela
- **indirizzo:** Il Casone, 71024 Candela FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-masseria-il-casone-candela-candela
- **sito:** http://www.anticamasseriailcasone.it/
- **Google Maps:** https://maps.google.com/?cid=2547546521005228877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-masseria-il-casone-candela-candela.it.html

### 27. B&B Colli Ameni
- **id:** `b0aee2bf-5212-4203-a327-d4d774286ca2`
- **source:** onboarding
- **slug:** `b-b-colli-ameni-candela`
- **città:** Candela
- **indirizzo:** Strada Provinciale Ferrovia, 71024 Candela FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-colli-ameni-candela
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14239955965950700038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-colli-ameni-candela.it.html

### 28. La Candela Affittacamere
- **id:** `55a1ea53-4847-4425-8349-af866fa88b3a`
- **source:** onboarding
- **slug:** `la-candela-affittacamere-candela`
- **città:** Candela
- **indirizzo:** viale REGINA ELENA,36, Viale Regina Elena, 48/E, 71024 Candela FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-candela-affittacamere-candela
- **sito:** https://www.lacandelaffittacamere.it/
- **Google Maps:** https://maps.google.com/?cid=14648413206338566783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-candela-affittacamere-candela.it.html

### 29. La Piazzetta
- **id:** `d376cec4-6648-4bd4-a5d3-8c9ac221e6cf`
- **source:** onboarding
- **slug:** `la-piazzetta-candela`
- **città:** Candela
- **indirizzo:** Piazza Giacomo Matteotti, 34, 71024 Candela FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-piazzetta-candela
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=28743070200942299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-piazzetta-candela.it.html

### 30. La Stazione Affittacamere
- **id:** `ea7d1cdf-b708-4c38-9384-bca93ed05ce7`
- **source:** onboarding
- **slug:** `la-stazione-affittacamere-aquilonia`
- **città:** Candela
- **indirizzo:** Contrada Lama Guarnieri, 1, 71024 Candela FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stazione-affittacamere-aquilonia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14795963510744358012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stazione-affittacamere-aquilonia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

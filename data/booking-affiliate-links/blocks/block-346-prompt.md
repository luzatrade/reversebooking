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

## Batch 346 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Ca' del Monte Resort
- **id:** `968d84b4-9251-431b-8a15-7aae718facc4`
- **source:** onboarding
- **slug:** `ca-del-monte-resort-cecima`
- **città:** Cecima
- **indirizzo:** Str. del Monte, 1, 27050 Cecima PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-del-monte-resort-cecima
- **sito:** https://www.cadelmonte.com/
- **Google Maps:** https://maps.google.com/?cid=7717524466399288875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-del-monte-resort-cecima.it.html

### 2. Relais San Baio - No Kids
- **id:** `dbb36292-f5ee-4d30-9296-aad833c48993`
- **source:** onboarding
- **slug:** `relais-san-baio-no-kids-casale-marittimo`
- **città:** Cecina
- **indirizzo:** Via della Macchia, 5, 57023 Cecina LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-san-baio-no-kids-casale-marittimo
- **sito:** https://sanbaiorelais.it/
- **Google Maps:** https://maps.google.com/?cid=16849806956540716560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-san-baio-no-kids-casale-marittimo.it.html

### 3. Foresteria Antica Farmacia
- **id:** `2fcd5751-1c18-491b-8928-4dfd13a89202`
- **source:** onboarding
- **slug:** `foresteria-antica-farmacia-cedegolo`
- **città:** Cedegolo
- **indirizzo:** Via Nazionale, n° 4, 25051 Cedegolo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-antica-farmacia-cedegolo
- **sito:** http://www.foresteriaanticafarmacia.it/
- **Google Maps:** https://maps.google.com/?cid=17480620212917126792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-antica-farmacia-cedegolo.it.html

### 4. Al Pescatore Hotel - 3 Stelle
- **id:** `351df97e-2236-4956-afea-7bae73d702a7`
- **source:** onboarding
- **slug:** `al-pescatore-hotel-3-stelle-cefalu`
- **città:** Cefalù
- **indirizzo:** Via Dietro Castello, 6, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-pescatore-hotel-3-stelle-cefalu
- **sito:** https://www.alpescatorecefalu.it/
- **Google Maps:** https://maps.google.com/?cid=102701240534866249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-pescatore-hotel-3-stelle-cefalu.it.html

### 5. Artemis Hotel Cefalù
- **id:** `ea740fc7-fea1-4aa0-8dbb-7d4028237180`
- **source:** onboarding
- **slug:** `artemis-hotel-cefalu-cefalu`
- **città:** Cefalù
- **indirizzo:** Via Roma, 101, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/artemis-hotel-cefalu-cefalu
- **sito:** https://www.artemiscefalu.it/it/artemis-hotel/
- **Google Maps:** https://maps.google.com/?cid=5676245174135447177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/artemis-hotel-cefalu-cefalu.it.html

### 6. Astro Suite Hotel RTA 4 stelle
- **id:** `0886c5da-5c73-435e-868a-d06606051c89`
- **source:** onboarding
- **slug:** `astro-suite-hotel-rta-4-stelle-cefalu`
- **città:** Cefalù
- **indirizzo:** Lungomare Giuseppe Giardina, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/astro-suite-hotel-rta-4-stelle-cefalu
- **sito:** https://www.astrohotel.it/
- **Google Maps:** https://maps.google.com/?cid=4740647455442012140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/astro-suite-hotel-rta-4-stelle-cefalu.it.html

### 7. Bed & Breakfast Arcobaleno Cefalù
- **id:** `3efed05a-be6f-46e4-801d-060af0709f19`
- **source:** onboarding
- **slug:** `bed-breakfast-arcobaleno-cefalu-cefalu`
- **città:** Cefalù
- **indirizzo:** Via dei Francescani, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-arcobaleno-cefalu-cefalu
- **sito:** https://www.arcobalenocefalu.it/
- **Google Maps:** https://maps.google.com/?cid=6024152383701410928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-arcobaleno-cefalu-cefalu.it.html

### 8. Blue Bay
- **id:** `0d9d594f-b52c-45e3-9a6c-895f1cc1e537`
- **source:** onboarding
- **slug:** `blue-bay-cefalu`
- **città:** Cefalù
- **indirizzo:** Via Cavallaro, 18, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blue-bay-cefalu
- **sito:** http://www.bluebaycefalu.it/
- **Google Maps:** https://maps.google.com/?cid=16631797200701046758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blue-bay-cefalu.it.html

### 9. Carlton Hotel Riviera - Cefalù
- **id:** `44b6d932-7a67-4299-bbe7-9985eb82983f`
- **source:** onboarding
- **slug:** `carlton-hotel-riviera-cefalu-cefalu`
- **città:** Cefalù
- **indirizzo:** Contrada Capo Plaia, snc, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carlton-hotel-riviera-cefalu-cefalu
- **sito:** https://carltonhotelriviera.it/
- **Google Maps:** https://maps.google.com/?cid=3201522256999695319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carlton-hotel-riviera-cefalu-cefalu.it.html

### 10. Cefalù Sea Palace
- **id:** `c9857c73-9171-4be2-ba61-6bf9c2ef4f84`
- **source:** onboarding
- **slug:** `cefalu-sea-palace-cefalu`
- **città:** Cefalù
- **indirizzo:** Lungomare Giuseppe Giardina, snc, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cefalu-sea-palace-cefalu
- **sito:** http://www.cefaluseapalace.it/
- **Google Maps:** https://maps.google.com/?cid=3575463427886249689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cefalu-sea-palace-cefalu.it.html

### 11. Emerald Hotel Residence Cefalu
- **id:** `98db48de-e79c-4ff1-83e8-a62f0e8bdc52`
- **source:** onboarding
- **slug:** `emerald-hotel-residence-cefalu-cefal`
- **città:** Cefalù
- **indirizzo:** Via Cefalù, 90015 Sant'Ambrogio PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/emerald-hotel-residence-cefalu-cefal
- **sito:** https://www.emeraldcefalu.com/
- **Google Maps:** https://maps.google.com/?cid=11151912474768161841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/emerald-hotel-residence-cefalu-cefal.it.html

### 12. Hotel - Residence Calanica
- **id:** `2987b61e-d494-4545-9395-48ba47833b14`
- **source:** onboarding
- **slug:** `hotel-residence-calanica-cefalu`
- **città:** Cefalù
- **indirizzo:** Via della, Via della Calagrande, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-calanica-cefalu
- **sito:** http://www.calanica.it/
- **Google Maps:** https://maps.google.com/?cid=13071288060738770958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-calanica-cefalu.it.html

### 13. Hotel Alberi del Paradiso - Cefalù
- **id:** `8d183a39-4bfe-4985-8ac3-9f68ea82dc6b`
- **source:** onboarding
- **slug:** `hotel-alberi-del-paradiso-cefalu-cefalu`
- **città:** Cefalù
- **indirizzo:** Via dei Mulini, 18/20, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alberi-del-paradiso-cefalu-cefalu
- **sito:** http://www.alberidelparadiso.it/
- **Google Maps:** https://maps.google.com/?cid=2766356935870556727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alberi-del-paradiso-cefalu-cefalu.it.html

### 14. Hotel Costa Verde
- **id:** `a4ab4ddf-c85b-4a1a-82bb-086aa3223926`
- **source:** onboarding
- **slug:** `hotel-costa-verde-cefalu`
- **città:** Cefalù
- **indirizzo:** Via dell'Imprenditoria, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-costa-verde-cefalu
- **sito:** http://www.hotel-costaverde.it/
- **Google Maps:** https://maps.google.com/?cid=14630377014952421381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-costa-verde-cefalu.it.html

### 15. Hotel Kalura
- **id:** `67121f96-4ec3-49b6-bda3-db30a5aba883`
- **source:** onboarding
- **slug:** `hotel-kalura-cefalu`
- **città:** Cefalù
- **indirizzo:** Via Cavallaro, 13, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kalura-cefalu
- **sito:** http://www.hotelkalura.com/
- **Google Maps:** https://maps.google.com/?cid=740883746534333591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kalura-cefalu.it.html

### 16. Hotel La Giara
- **id:** `40484723-e675-4286-a05e-2706ce3de0d4`
- **source:** onboarding
- **slug:** `hotel-la-giara-cefalu`
- **città:** Cefalù
- **indirizzo:** Via Veterani, 40, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-giara-cefalu
- **sito:** http://www.hotel-lagiara.it/
- **Google Maps:** https://maps.google.com/?cid=12423685626369923060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-giara-cefalu.it.html

### 17. Hotel Le Calette
- **id:** `6c10bf50-8dcd-4a9c-a4a9-7205bd799944`
- **source:** onboarding
- **slug:** `hotel-le-calette-cefalu`
- **città:** Cefalù
- **indirizzo:** V. Angela di Francesca, 1, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-calette-cefalu
- **sito:** https://www.lecalette.it/
- **Google Maps:** https://maps.google.com/?cid=1715463138028746635&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-calette-cefalu.it.html

### 18. Hotel Mediterraneo
- **id:** `9b47a5f5-f6dd-466a-8b0a-8e1ff102ef55`
- **source:** onboarding
- **slug:** `hotel-mediterraneo-cefalu`
- **città:** Cefalù
- **indirizzo:** Via Antonio Gramsci, 2, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mediterraneo-cefalu
- **sito:** https://htlmediterraneo.it/it/
- **Google Maps:** https://maps.google.com/?cid=13138503333963467151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mediterraneo-cefalu.it.html

### 19. HOTEL RIVA DEL SOLE CEFALU'
- **id:** `0d215679-b816-4457-a0d8-3f210ebc6bb9`
- **source:** onboarding
- **slug:** `hotel-riva-del-sole-cefalu-cefalu`
- **città:** Cefalù
- **indirizzo:** Viale, Lungomare Giuseppe Giardina, n.25, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riva-del-sole-cefalu-cefalu
- **sito:** http://www.rivadelsole.com/
- **Google Maps:** https://maps.google.com/?cid=4224368070290131263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riva-del-sole-cefalu-cefalu.it.html

### 20. Hotel Santa Lucia Le Sabbie D'Oro
- **id:** `53a1f76b-2af7-42f2-8be4-26595cd0e65d`
- **source:** onboarding
- **slug:** `hotel-santa-lucia-le-sabbie-d-oro-cefalu`
- **città:** Cefalù
- **indirizzo:** Contrada Santa Lucia, SS 113 Settentrionale Sicula, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-lucia-le-sabbie-d-oro-cefalu
- **sito:** http://lesabbiedoro.it/
- **Google Maps:** https://maps.google.com/?cid=10493629216377127692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-lucia-le-sabbie-d-oro-cefalu.it.html

### 21. Hotel Tourist
- **id:** `d2566679-559f-4e76-9e93-6befc30281de`
- **source:** onboarding
- **slug:** `hotel-tourist-cefalu`
- **città:** Cefalù
- **indirizzo:** Lungomare Giuseppe Giardina, 145, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tourist-cefalu
- **sito:** https://www.touristhotel.it/
- **Google Maps:** https://maps.google.com/?cid=15805669749182169899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tourist-cefalu.it.html

### 22. Hotel Vallegrande Nature Resort Cefalù by Geocharme - CIN IT082027A1N5RHY3WD
- **id:** `06bccd8b-6ec1-48a3-8f6e-2cba11ceb8bf`
- **source:** onboarding
- **slug:** `hotel-vallegrande-nature-resort-cefalu-by-geocha-cefalu`
- **città:** Cefalù
- **indirizzo:** Contrada Vallegrande, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vallegrande-nature-resort-cefalu-by-geocha-cefalu
- **sito:** http://www.vallegrande.it/
- **Google Maps:** https://maps.google.com/?cid=7280366884213825070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vallegrande-nature-resort-cefalu-by-geocha-cefalu.it.html

### 23. Insulae Resort
- **id:** `eeb1e30c-fd36-43ff-bce9-cf2d421dffdb`
- **source:** onboarding
- **slug:** `insulae-resort-cefalu`
- **città:** Cefalù
- **indirizzo:** Via Samotracia, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/insulae-resort-cefalu
- **sito:** http://www.insulaecefalu.it/
- **Google Maps:** https://maps.google.com/?cid=11088230616772930088&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/insulae-resort-cefalu.it.html

### 24. La Plumeria Hotel Restaurant
- **id:** `9be2542e-0686-42f8-b200-d496849e1196`
- **source:** onboarding
- **slug:** `la-plumeria-hotel-restaurant-cefalu`
- **città:** Cefalù
- **indirizzo:** Corso Ruggero, 185, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-plumeria-hotel-restaurant-cefalu
- **sito:** https://viaggiesapori.com/laplumeriahotel
- **Google Maps:** https://maps.google.com/?cid=6110563585158415123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-plumeria-hotel-restaurant-cefalu.it.html

### 25. Resort Hotel Baia del Capitano
- **id:** `026969cc-0538-4077-920d-5683280ed504`
- **source:** onboarding
- **slug:** `resort-hotel-baia-del-capitano-cefal`
- **città:** Cefalù
- **indirizzo:** Contrada Mazzaforno, 90015 Mazzaforno PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-hotel-baia-del-capitano-cefal
- **sito:** http://www.baiadelcapitano.it/
- **Google Maps:** https://maps.google.com/?cid=8047805411602332450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-hotel-baia-del-capitano-cefal.it.html

### 26. Salemare Rooms & Suites
- **id:** `e7873e3e-beab-4699-a38c-991e5993419c`
- **source:** onboarding
- **slug:** `salemare-rooms-suites-cefalu`
- **città:** Cefalù
- **indirizzo:** Cortile Cristoforo Colombo, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salemare-rooms-suites-cefalu
- **sito:** http://www.salemare.it/
- **Google Maps:** https://maps.google.com/?cid=3967682116400209449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salemare-rooms-suites-cefalu.it.html

### 27. Sunset Hotel
- **id:** `188ed9b1-0bdb-4747-8be1-7ba17796f3e5`
- **source:** onboarding
- **slug:** `sunset-hotel-cefalu`
- **città:** Cefalù
- **indirizzo:** Lungomare Giuseppe Giardina, 119, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sunset-hotel-cefalu
- **sito:** http://www.sunsetcefalu.com/
- **Google Maps:** https://maps.google.com/?cid=2914989822980829114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sunset-hotel-cefalu.it.html

### 28. Victoria Palace Hotel
- **id:** `af72b3cf-3fc7-495e-b136-8a72fa4ebb43`
- **source:** onboarding
- **slug:** `victoria-palace-hotel-cefalu`
- **città:** Cefalù
- **indirizzo:** Lungomare Giuseppe Giardina, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/victoria-palace-hotel-cefalu
- **sito:** http://www.cefaluvictoriapalace.it/
- **Google Maps:** https://maps.google.com/?cid=14867679991663402629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/victoria-palace-hotel-cefalu.it.html

### 29. Villa La Plaja
- **id:** `5c82c2e7-e952-4469-ba9f-79ec2d9a3d49`
- **source:** onboarding
- **slug:** `villa-la-plaja-cefalu`
- **città:** Cefalù
- **indirizzo:** Contrada Plaia degli Uccelli, 90015 Cefalù PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-la-plaja-cefalu
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17902227478137543770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-la-plaja-cefalu.it.html

### 30. Masseria Camarda
- **id:** `9087657c-f373-4e70-8105-85b7cc86230c`
- **source:** onboarding
- **slug:** `masseria-camarda-campione-d-italia`
- **città:** Ceglie Messapica
- **indirizzo:** Via Turco Camarda, 31, 72013 Ceglie Messapica BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-camarda-campione-d-italia
- **sito:** http://www.masseriacamarda.it/
- **Google Maps:** https://maps.google.com/?cid=5139789231731482710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-camarda-campione-d-italia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

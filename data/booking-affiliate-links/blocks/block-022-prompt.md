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

## Batch 022 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. KALGHEROS
- **id:** `78302a2d-64d9-4e26-bb52-06493eac7ce4`
- **source:** onboarding
- **slug:** `kalgheros-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Atenea, 305, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kalgheros-agrigento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10223998018539472574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kalgheros-agrigento.it.html

### 2. La Nuit
- **id:** `37538296-65ff-475d-94a3-722fed29e206`
- **source:** onboarding
- **slug:** `la-nuit-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Gioeni, 153, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-nuit-agrigento
- **sito:** https://www.booking.com/hotel/it/b-amp-b-la-nuit-agrigento.it.html?label=gen173nr-1FCAEoggI46AdIM1gEaHGIAQGYARS4AQbIAQzYAQHoAQH4AQuIAgGoAgO4AvHi4I8GwAIB0gIkMTU5ZDIwN2QtZGU3OC00ZWFmLTlmZTYtMGEzYjExMGRiM2Fl2AIG4AIB&sid=bcd8e4b25e5e30ad44e1c152d10f32f2&aid=304142&ucfs=1&arphpl=1&checkin=2022-01-31&checkout=2022-02-02&dest_id=8160115&dest_type=hotel&group_adults=2&req_adults=2&no_rooms=1&group_children=0&req_children=0&hpos=1&hapos=1&sr_order=popularity&srpvid=d78b8589272701d6&srepoch=1643655573&all_sr_blocks=816011501_344066888_2_1_0&highlighted_blocks=816011501_344066888_2_1_0&matching_block_id=816011501_344066888_2_1_0&sr_pri_blocks=816011501_344066888_2_1_0__11800&from=searchresults#hotelTmpl
- **Google Maps:** https://maps.google.com/?cid=4706534007776149647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-nuit-agrigento.it.html

### 3. La Terrazza di Athena sweetrooms
- **id:** `6f1a7792-aaf6-4ccf-a222-89e9fec8fe2d`
- **source:** onboarding
- **slug:** `la-terrazza-di-athena-sweetrooms-agrigento`
- **città:** Agrigento
- **indirizzo:** Cortile Stivala, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-di-athena-sweetrooms-agrigento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8230850585744039634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-di-athena-sweetrooms-agrigento.it.html

### 4. La Terrazza di Carolina
- **id:** `37992add-d5e0-4af3-b8b4-242aafc67bdf`
- **source:** onboarding
- **slug:** `la-terrazza-di-carolina-agrigento`
- **città:** Agrigento
- **indirizzo:** Cortile Modica I, 1, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-di-carolina-agrigento
- **sito:** https://www.bblaterrazzadicarolina.it/
- **Google Maps:** https://maps.google.com/?cid=4406987270990745230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-di-carolina-agrigento.it.html

### 5. La Terrazza di Empedocle
- **id:** `f7349a0d-e02f-4618-ab30-328b24c40398`
- **source:** onboarding
- **slug:** `la-terrazza-di-empedocle-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Empedocle, 73, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-di-empedocle-agrigento
- **sito:** https://laterrazzadiempedocle.it/
- **Google Maps:** https://maps.google.com/?cid=13918157675448086300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-di-empedocle-agrigento.it.html

### 6. Marchese Sala B&B Agrigento
- **id:** `4c197459-f470-4a75-bf4a-f77cf79a972c`
- **source:** onboarding
- **slug:** `marchese-sala-b-b-agrigento-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Atenea, 45, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marchese-sala-b-b-agrigento-agrigento
- **sito:** https://www.paginemail.it/turismo/alberghi-strutture-extra-alberghiere/bed-breakfast/sicilia/agrigento/agrigento/200327472/bed-and-breakfast-agrigento-marchese-sala.html
- **Google Maps:** https://maps.google.com/?cid=227581616606884753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marchese-sala-b-b-agrigento-agrigento.it.html

### 7. Terrazza sul Rabato
- **id:** `7063d364-832a-420a-ade2-b98435b9c147`
- **source:** onboarding
- **slug:** `terrazza-sul-rabato-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Giuseppe Garibaldi, 142, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazza-sul-rabato-agrigento
- **sito:** https://www.hotelscheck-in.com/terrazza-sul-rabato-agrigento/it/
- **Google Maps:** https://maps.google.com/?cid=7095187193320340215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazza-sul-rabato-agrigento.it.html

### 8. Terreforti Luxury Village
- **id:** `357b1509-bc7a-4dab-82a2-ca27802c67de`
- **source:** onboarding
- **slug:** `terreforti-luxury-village-agrigento`
- **città:** Agrigento
- **indirizzo:** contrada Burraiti 21, Favara, SS 115 Km 196, 300, 92026 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terreforti-luxury-village-agrigento
- **sito:** http://terrefortiluxuryvillage.it/
- **Google Maps:** https://maps.google.com/?cid=727796613253305416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terreforti-luxury-village-agrigento.it.html

### 9. Villa Maryam
- **id:** `22043425-895b-4288-95a8-8254efab8e3f`
- **source:** onboarding
- **slug:** `villa-maryam-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Navarro della Miraglia, 3, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maryam-agrigento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4305716994036360150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maryam-agrigento.it.html

### 10. A TRE PASSI DAL MARE
- **id:** `28823ba2-64e1-4a1f-92aa-320421229e62`
- **source:** onboarding
- **slug:** `a-tre-passi-dal-mare-agropoli`
- **città:** Agropoli
- **indirizzo:** Via Caravaggio, 57, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-tre-passi-dal-mare-agropoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1904546652401274057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-tre-passi-dal-mare-agropoli.it.html

### 11. B & Beach
- **id:** `094d26fd-cb34-4a0a-a065-bc2da3150065`
- **source:** onboarding
- **slug:** `b-beach-agropoli`
- **città:** Agropoli
- **indirizzo:** Via S. Marco, 204, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-beach-agropoli
- **sito:** http://www.bedandbeach.com/
- **Google Maps:** https://maps.google.com/?cid=8353326700692101178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-beach-agropoli.it.html

### 12. B&B Casa Vacanze Il Girasole
- **id:** `8008200c-db09-45d6-b7d9-9ecb76fdd695`
- **source:** onboarding
- **slug:** `b-b-casa-vacanze-il-girasole-agropoli`
- **città:** Agropoli
- **indirizzo:** Via Vincenzo Gregori Agropoli, 55, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-vacanze-il-girasole-agropoli
- **sito:** https://www.bebilgirasole.it/
- **Google Maps:** https://maps.google.com/?cid=3391728396445020369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-vacanze-il-girasole-agropoli.it.html

### 13. B&B Costa Blu
- **id:** `ff5a91be-2c75-4c20-97ac-3d34606d8f8e`
- **source:** onboarding
- **slug:** `b-b-costa-blu-agropoli`
- **città:** Agropoli
- **indirizzo:** Via Palmiro Togliatti, 33, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-costa-blu-agropoli
- **sito:** http://bebcostablu.it/
- **Google Maps:** https://maps.google.com/?cid=17816048322632375190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-costa-blu-agropoli.it.html

### 14. B&B La Roccia
- **id:** `83d71c4b-ed7b-4d30-89ce-09fd326f1c0b`
- **source:** onboarding
- **slug:** `b-b-la-roccia-agropoli`
- **città:** Agropoli
- **indirizzo:** Via Antonio De Curtis snc, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-roccia-agropoli
- **sito:** http://www.la-roccia.it/home.htm
- **Google Maps:** https://maps.google.com/?cid=16547872612462732453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-roccia-agropoli.it.html

### 15. B&B Stella Marina Agropoli
- **id:** `22d407d9-d312-4b9b-89a5-f4a900583e7e`
- **source:** onboarding
- **slug:** `b-b-stella-marina-agropoli-agropoli`
- **città:** Agropoli
- **indirizzo:** Via Difesa, 96, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stella-marina-agropoli-agropoli
- **sito:** https://www.bebstellamarinaagropoli.com/
- **Google Maps:** https://maps.google.com/?cid=379185527615686332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stella-marina-agropoli-agropoli.it.html

### 16. B&B Una terrazza sul mare
- **id:** `bce97460-a15b-4168-afa3-9af78edf389b`
- **source:** onboarding
- **slug:** `b-b-una-terrazza-sul-mare-agropoli`
- **città:** Agropoli
- **indirizzo:** Pirandello Luigi, Via Pirandello, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-una-terrazza-sul-mare-agropoli
- **sito:** https://b-b-una-terrazza-sul-mare.iltuositopiuprenotazioni.it/
- **Google Maps:** https://maps.google.com/?cid=1383116501276055428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-una-terrazza-sul-mare-agropoli.it.html

### 17. B&B Zeropensieri
- **id:** `4d3bcec3-9890-4f96-9319-2950943553e6`
- **source:** onboarding
- **slug:** `b-b-zeropensieri-agropoli`
- **città:** Agropoli
- **indirizzo:** Viale Risorgimento, 83, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-zeropensieri-agropoli
- **sito:** http://www.zeropensieribeb.it/
- **Google Maps:** https://maps.google.com/?cid=1455119938802290396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-zeropensieri-agropoli.it.html

### 18. Bed & Breakfast Villa Flora
- **id:** `697a69cf-db8a-46c3-be8c-c32b1f9323f3`
- **source:** onboarding
- **slug:** `bed-breakfast-villa-flora-capaccio-paestum`
- **città:** Agropoli
- **indirizzo:** Contrada Celso SS. 18 Tirrenia Inferiore, Km. 102+400, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-villa-flora-capaccio-paestum
- **sito:** http://www.bb-villaflora.it/
- **Google Maps:** https://maps.google.com/?cid=18031260203576962273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-villa-flora-capaccio-paestum.it.html

### 19. Cilento d'aMare Bed and Breakfast
- **id:** `1021387e-f326-4c6e-a6b5-e5d6f328efba`
- **source:** onboarding
- **slug:** `cilento-d-amare-bed-and-breakfast-agropoli`
- **città:** Agropoli
- **indirizzo:** Via Vicinale S. Marco, 31, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cilento-d-amare-bed-and-breakfast-agropoli
- **sito:** https://www.cilentodamarebeb.it/
- **Google Maps:** https://maps.google.com/?cid=763482026909019288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cilento-d-amare-bed-and-breakfast-agropoli.it.html

### 20. Hotel Residence la Darsena
- **id:** `1e0ef13d-f522-4f39-aeb5-f2a7bc2a095a`
- **source:** onboarding
- **slug:** `hotel-residence-la-darsena-agropoli`
- **città:** Agropoli
- **indirizzo:** Lungomare San Marco, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-la-darsena-agropoli
- **sito:** http://www.ladarsenahotel.com/
- **Google Maps:** https://maps.google.com/?cid=12598517174240734754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-la-darsena-agropoli.it.html

### 21. I DELFINI | Bed and Breakfast
- **id:** `5c9bd6a9-5bce-4101-9350-99e4be909c61`
- **source:** onboarding
- **slug:** `i-delfini-bed-and-breakfast-agropoli`
- **città:** Agropoli
- **indirizzo:** Via Toscanini, 9, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-delfini-bed-and-breakfast-agropoli
- **sito:** https://cilentodream.it/i-delfini-bed-and-breakfast/
- **Google Maps:** https://maps.google.com/?cid=6379299546314370508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-delfini-bed-and-breakfast-agropoli.it.html

### 22. Il Rifugio d'aMare
- **id:** `0efa9964-ce95-453c-8a8d-a4eaadac0f69`
- **source:** onboarding
- **slug:** `il-rifugio-d-amare-agropoli`
- **città:** Agropoli
- **indirizzo:** Via Moio, 42, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-rifugio-d-amare-agropoli
- **sito:** https://www.ilrifugiodamare.it/
- **Google Maps:** https://maps.google.com/?cid=18321584266258539366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-rifugio-d-amare-agropoli.it.html

### 23. Le Querce Farmhouse
- **id:** `2f3c5c7b-7b3a-42b4-b250-ad590571075b`
- **source:** onboarding
- **slug:** `le-querce-farmhouse-campora`
- **città:** Agropoli
- **indirizzo:** Via Crocicchie, 9, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-querce-farmhouse-campora
- **sito:** https://www.lequercefarmhouse.it/
- **Google Maps:** https://maps.google.com/?cid=5447784001911112627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-querce-farmhouse-campora.it.html

### 24. Le Terrazze
- **id:** `9f465ea5-ec8d-402e-9aea-6f64e6b41de7`
- **source:** onboarding
- **slug:** `le-terrazze-agropoli`
- **città:** Agropoli
- **indirizzo:** Via A. de Curtis, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-terrazze-agropoli
- **sito:** http://www.terrazzeresort.it/
- **Google Maps:** https://maps.google.com/?cid=8397445712733303238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-terrazze-agropoli.it.html

### 25. M & M
- **id:** `92cb4241-38c7-4bd3-bc59-1135557ee82c`
- **source:** onboarding
- **slug:** `m-m-agropoli`
- **città:** Agropoli
- **indirizzo:** Via dei Mille, 23, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/m-m-agropoli
- **sito:** https://guestarea.eu/mnm-agropoli
- **Google Maps:** https://maps.google.com/?cid=2873296670582112430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/m-m-agropoli.it.html

### 26. Marlè Rooms
- **id:** `4b052376-3cd9-4fb8-aecb-c91d75823640`
- **source:** onboarding
- **slug:** `marle-rooms-agropoli`
- **città:** Agropoli
- **indirizzo:** Via Severino Capo, 13, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marle-rooms-agropoli
- **sito:** http://www.bbmarle.it/
- **Google Maps:** https://maps.google.com/?cid=5935143860363100154&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marle-rooms-agropoli.it.html

### 27. Noi 2 nel Cilento
- **id:** `ed82ec2c-447b-4199-ab26-ccf8d0557df5`
- **source:** onboarding
- **slug:** `noi-2-nel-cilento-agropoli`
- **città:** Agropoli
- **indirizzo:** Via Taverne, 51, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/noi-2-nel-cilento-agropoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3648663309625732637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/noi-2-nel-cilento-agropoli.it.html

### 28. Quasi In Porto
- **id:** `5a940ecf-9cfa-463f-8d18-d6963bee0f3c`
- **source:** onboarding
- **slug:** `quasi-in-porto-agropoli`
- **città:** Agropoli
- **indirizzo:** Via Giacomo Puccini, 18, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/quasi-in-porto-agropoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=116826928262505601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/quasi-in-porto-agropoli.it.html

### 29. Qvattro Stagioni panoramic suites
- **id:** `68d833f6-0b07-4646-8c42-379d5eddf0da`
- **source:** onboarding
- **slug:** `qvattro-stagioni-panoramic-suites-agropoli`
- **città:** Agropoli
- **indirizzo:** Via delle Quattro Stagioni, 10, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/qvattro-stagioni-panoramic-suites-agropoli
- **sito:** http://www.qvattrostagioni.it/
- **Google Maps:** https://maps.google.com/?cid=3157976556599997622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/qvattro-stagioni-panoramic-suites-agropoli.it.html

### 30. Villa Lery - Azzurra Home
- **id:** `07ff62a8-5ef1-410f-9d94-2fefb6a7aaa8`
- **source:** onboarding
- **slug:** `villa-lery-azzurra-home-agropoli`
- **città:** Agropoli
- **indirizzo:** Via Giuseppe Mazzini, 51, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lery-azzurra-home-agropoli
- **sito:** http://www.vedereimmobiliare.it/
- **Google Maps:** https://maps.google.com/?cid=3064307972575607117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lery-azzurra-home-agropoli.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

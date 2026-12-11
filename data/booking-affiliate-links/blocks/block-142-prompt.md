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

## Batch 142 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Salerno B&B
- **id:** `d3a2c949-a245-42c2-afbc-b869380f06b0`
- **source:** onboarding
- **slug:** `salerno-b-b-baronissi`
- **città:** Baronissi
- **indirizzo:** Via D. Cirillo, 71, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salerno-b-b-baronissi
- **sito:** https://salernobb.com/
- **Google Maps:** https://maps.google.com/?cid=9558558242276850312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salerno-b-b-baronissi.it.html

### 2. Setteabbracci Suite & Apartments
- **id:** `5babd286-28dc-4baf-8124-985943f88c17`
- **source:** onboarding
- **slug:** `setteabbracci-suite-apartments-baronissi`
- **città:** Baronissi
- **indirizzo:** Via dei Due Principati, 84081 Antessano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/setteabbracci-suite-apartments-baronissi
- **sito:** https://ricardostravelexperience.eu/setteabbracci-suite-amp-apartments-italy
- **Google Maps:** https://maps.google.com/?cid=7018720085746118833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/setteabbracci-suite-apartments-baronissi.it.html

### 3. TerrAmare Suites
- **id:** `ea38221a-8ceb-4817-a8e2-f9e4b56b9cda`
- **source:** onboarding
- **slug:** `terramare-suites-baronissi`
- **città:** Baronissi
- **indirizzo:** Via Carpineto, 1a, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terramare-suites-baronissi
- **sito:** https://www.terramaresuites.it/
- **Google Maps:** https://maps.google.com/?cid=13830173337833201646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terramare-suites-baronissi.it.html

### 4. Tree Luxury
- **id:** `753bc736-3cd1-4474-a93c-0b6151d4ccde`
- **source:** onboarding
- **slug:** `tree-luxury-baronissi`
- **città:** Baronissi
- **indirizzo:** Via Don Minzoni, 29, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tree-luxury-baronissi
- **sito:** https://stayo.eu/tree-luxury-baronissi/
- **Google Maps:** https://maps.google.com/?cid=9073057388932557921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tree-luxury-baronissi.it.html

### 5. Villitaly suite & coffee
- **id:** `89e6ca77-5899-45a6-a75a-6d3c5b29482d`
- **source:** onboarding
- **slug:** `villitaly-suite-coffee-baronissi`
- **città:** Baronissi
- **indirizzo:** Via dei Due Principati, 93, 84081 Baronissi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villitaly-suite-coffee-baronissi
- **sito:** https://villitaly-suite-salerno.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=7614278767130979630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villitaly-suite-coffee-baronissi.it.html

### 6. B&B Dante
- **id:** `3cf11d45-cb00-405f-a03b-e5f898689732`
- **source:** onboarding
- **slug:** `b-b-dante-barrafranca`
- **città:** Barrafranca
- **indirizzo:** Via Dante, 7, 94012 Barrafranca EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dante-barrafranca
- **sito:** http://www.bbdantebarrafranca.it/
- **Google Maps:** https://maps.google.com/?cid=14096357191336221097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dante-barrafranca.it.html

### 7. B&B Martina Senorbì
- **id:** `fe9f9ab1-8b43-4eb0-a24b-c6853d852687`
- **source:** onboarding
- **slug:** `b-b-martina-senorbi-barrali`
- **città:** Barrali
- **indirizzo:** Via Brigata Sassari, 51, 09040 Senorbì CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-martina-senorbi-barrali
- **sito:** http://www.bbmartinasenorbi.com/
- **Google Maps:** https://maps.google.com/?cid=17940582541856829658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-martina-senorbi-barrali.it.html

### 8. Hammam
- **id:** `26a540c1-c38f-49c0-8be4-c21252f4fc9d`
- **source:** onboarding
- **slug:** `hammam-barrali`
- **città:** Barrali
- **indirizzo:** Via Giuseppe Atzeni, 25, 09040 Senorbì CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hammam-barrali
- **sito:** http://www.hammamrooms.com/
- **Google Maps:** https://maps.google.com/?cid=9456695622750857539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hammam-barrali.it.html

### 9. 4Flats in Orto Di Venanzio
- **id:** `26830fe0-9e79-45eb-9cd3-fcbabe079095`
- **source:** onboarding
- **slug:** `4flats-in-orto-di-venanzio-barrea`
- **città:** Barrea
- **indirizzo:** Via Sarentina, 126, 67030 Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/4flats-in-orto-di-venanzio-barrea
- **sito:** https://booking.inreception.com/4flats_in_orto_di_venanzio
- **Google Maps:** https://maps.google.com/?cid=9211167212271406988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/4flats-in-orto-di-venanzio-barrea.it.html

### 10. Affittacamere il Bucaneve
- **id:** `579523e5-8e4c-4193-8f1c-b2e8aafb1eb6`
- **source:** onboarding
- **slug:** `affittacamere-il-bucaneve-barrea`
- **città:** Barrea
- **indirizzo:** Via Rione Orientale, 48, 67030 Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-il-bucaneve-barrea
- **sito:** https://www.facebook.com/affittacamereIlBucaneve
- **Google Maps:** https://maps.google.com/?cid=13603892802426379573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-il-bucaneve-barrea.it.html

### 11. Albergo Ostello dagli Elfi
- **id:** `6ff040e1-f139-414a-bedc-e73d7a1f774e`
- **source:** onboarding
- **slug:** `albergo-ostello-dagli-elfi-barrea`
- **città:** Barrea
- **indirizzo:** Via Leonardo di Loreto, 54, 67030 Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ostello-dagli-elfi-barrea
- **sito:** http://www.ostelloelfi.eu/
- **Google Maps:** https://maps.google.com/?cid=12159721080903145398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ostello-dagli-elfi-barrea.it.html

### 12. Albergo Ristorante La Poiana
- **id:** `324db71a-dedf-4352-b545-86b158472257`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-poiana-barrea`
- **città:** Barrea
- **indirizzo:** Localita' Masseria, 67030 Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-poiana-barrea
- **sito:** http://www.albergolapoiana.it/
- **Google Maps:** https://maps.google.com/?cid=1745736972333923989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-poiana-barrea.it.html

### 13. Hotel Holidays
- **id:** `7008df75-8b17-4de0-b89b-6803fc73874f`
- **source:** onboarding
- **slug:** `hotel-holidays-barrea`
- **città:** Barrea
- **indirizzo:** Via Palombara, 3, 67030 Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-holidays-barrea
- **sito:** http://www.hotel-holidays.it/
- **Google Maps:** https://maps.google.com/?cid=11600811428523143124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-holidays-barrea.it.html

### 14. La scarpetta di Venere B&B
- **id:** `9c8b61cc-f916-4f36-ba15-b724587942b0`
- **source:** onboarding
- **slug:** `la-scarpetta-di-venere-b-b-barrea`
- **città:** Barrea
- **indirizzo:** Via Fontana Nuova, 17, 67030 Barrea AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-scarpetta-di-venere-b-b-barrea
- **sito:** http://www.lascarpettadivenere.it/
- **Google Maps:** https://maps.google.com/?cid=5919816976114923155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-scarpetta-di-venere-b-b-barrea.it.html

### 15. B&B Casa Piras
- **id:** `f7540c56-bc71-4fbb-81b4-b403004ff24f`
- **source:** onboarding
- **slug:** `b-b-casa-piras-assolo`
- **città:** Barumini
- **indirizzo:** Traversa II Principessa Maria, 13, 09021 Barumini VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-piras-assolo
- **sito:** http://web.tiscali.it/casapiras/
- **Google Maps:** https://maps.google.com/?cid=18189539919568398190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-piras-assolo.it.html

### 16. B&B Ventuno
- **id:** `34b7d0a5-f87b-4690-8ec1-4bfd007bafa3`
- **source:** onboarding
- **slug:** `b-b-ventuno-assolo`
- **città:** Barumini
- **indirizzo:** Via Cagliari, 21, 09021 Barumini VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ventuno-assolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1001025751392956130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ventuno-assolo.it.html

### 17. Diecizero Inn Guesthouse
- **id:** `a3ed3d25-7dad-427a-99c5-e7ca765a30be`
- **source:** onboarding
- **slug:** `diecizero-inn-guesthouse-barumini`
- **città:** Barumini
- **indirizzo:** Viale Umberto I, n°36, 09021 Barumini VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/diecizero-inn-guesthouse-barumini
- **sito:** http://www.diecizero.com/
- **Google Maps:** https://maps.google.com/?cid=11342212566883051957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/diecizero-inn-guesthouse-barumini.it.html

### 18. Sa Lolla Hotel Barumini
- **id:** `cd3d7f78-8a65-4f28-a5b6-fe34887b60a3`
- **source:** onboarding
- **slug:** `sa-lolla-hotel-barumini-barumini`
- **città:** Barumini
- **indirizzo:** V Cavour, 49, 09021 Barumini VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-lolla-hotel-barumini-barumini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16376128733853038347&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-lolla-hotel-barumini-barumini.it.html

### 19. Su Nuraxi Agriturismo-Hotel
- **id:** `899a676f-7488-43a9-9835-526ad66a903e`
- **source:** onboarding
- **slug:** `su-nuraxi-agriturismo-hotel-barumini`
- **città:** Barumini
- **indirizzo:** Viale Su Nuraxi, 6, 09021 Barumini VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/su-nuraxi-agriturismo-hotel-barumini
- **sito:** http://www.sunuraxi.it/
- **Google Maps:** https://maps.google.com/?cid=450427666546239272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/su-nuraxi-agriturismo-hotel-barumini.it.html

### 20. daMan - rooms&breakfast
- **id:** `1ee170fb-f6b8-41af-b89e-dfaece069ae9`
- **source:** onboarding
- **slug:** `daman-rooms-breakfast-barzago`
- **città:** Barzago
- **indirizzo:** Via Forte, 3, 23890 Barzago LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/daman-rooms-breakfast-barzago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6313973050913550637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/daman-rooms-breakfast-barzago.it.html

### 21. Casa ATENA
- **id:** `203483c8-0d16-4abc-a4fb-fc6e430e7acc`
- **source:** onboarding
- **slug:** `casa-atena-barzana`
- **città:** Barzana
- **indirizzo:** Via Sigismondi, 40B, 24018 Villa d'Almè BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-atena-barzana
- **sito:** https://www.casaatena.it/
- **Google Maps:** https://maps.google.com/?cid=7909179316505879595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-atena-barzana.it.html

### 22. Residenza del Golf
- **id:** `d915db57-0286-4951-9942-258442688c30`
- **source:** onboarding
- **slug:** `residenza-del-golf-barzana`
- **città:** Barzana
- **indirizzo:** Via Alessandro Manzoni, 28, 24030 Barzana BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-del-golf-barzana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14562408076661738596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-del-golf-barzana.it.html

### 23. Agriturismo La Bannera
- **id:** `79681a60-0050-4f2e-8e52-f5f48bdf4c78`
- **source:** onboarding
- **slug:** `agriturismo-la-bannera-barzan`
- **città:** Barzanò
- **indirizzo:** Contrada la Bannera, 71020 Celle di San Vito FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-bannera-barzan
- **sito:** https://www.facebook.com/profile.php?id=100054457720901
- **Google Maps:** https://maps.google.com/?cid=15478554662609789319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-bannera-barzan.it.html

### 24. Agriturismo La Fornace di Ilenia Giovanna Perego Castello di Brianza(LC)
- **id:** `ffdfa304-b467-4393-8f50-95eb844e23f0`
- **source:** onboarding
- **slug:** `agriturismo-la-fornace-di-ilenia-giovanna-perego-barzan`
- **città:** Barzanò
- **indirizzo:** Via del Molino, 9, 23884 Castello di Brianza LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fornace-di-ilenia-giovanna-perego-barzan
- **sito:** https://www.agriturismolafornace.com/
- **Google Maps:** https://maps.google.com/?cid=7096933680640296427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fornace-di-ilenia-giovanna-perego-barzan.it.html

### 25. Agriturismo La Possa
- **id:** `acc2f5e7-605b-41f0-965f-e39b24cef291`
- **source:** onboarding
- **slug:** `agriturismo-la-possa-barzan`
- **città:** Barzanò
- **indirizzo:** Via Privata Combi, 2, 23816 Concenedo LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-possa-barzan
- **sito:** http://www.agriturismolapossa.it/
- **Google Maps:** https://maps.google.com/?cid=16437758110062764528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-possa-barzan.it.html

### 26. B&B da Marianna
- **id:** `8d623c7c-2a40-4891-9078-a4916c1c92d0`
- **source:** onboarding
- **slug:** `b-b-da-marianna-barzan`
- **città:** Barzanò
- **indirizzo:** Via Luigi Cadorna, 1, 23891 Barzanò LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-marianna-barzan
- **sito:** https://recommendedbyali.com/gastkhaus-italy
- **Google Maps:** https://maps.google.com/?cid=9645139999121098700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-marianna-barzan.it.html

### 27. Hotel Barzano
- **id:** `5de17e3c-2390-45a1-a0c6-c5c07333c86f`
- **source:** onboarding
- **slug:** `hotel-barzano-barzan`
- **città:** Barzanò
- **indirizzo:** Via Pirovano, 4, 23891 Barzanò LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-barzano-barzan
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6302668595787412609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-barzano-barzan.it.html

### 28. Albergo Ristorante Esposito
- **id:** `0505a12a-58f0-4243-a806-43524b6df15f`
- **source:** onboarding
- **slug:** `albergo-ristorante-esposito-barzio`
- **città:** Barzio
- **indirizzo:** Via Francesca Manzoni, 33, 23816 Barzio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-esposito-barzio
- **sito:** http://www.hotel-esposito.it/
- **Google Maps:** https://maps.google.com/?cid=13512174821721983028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-esposito-barzio.it.html

### 29. B&B Villa Cavallier
- **id:** `9b32fcde-7137-49a4-aa15-33dbe2014deb`
- **source:** onboarding
- **slug:** `b-b-villa-cavallier-barzio`
- **città:** Barzio
- **indirizzo:** Via Arola, 1, 23816 Barzio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-cavallier-barzio
- **sito:** https://villacavallier.it/
- **Google Maps:** https://maps.google.com/?cid=7882058506141632509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-cavallier-barzio.it.html

### 30. Foresteria Lombarda
- **id:** `a68b5dd6-a7a2-4f5d-a76a-3a44f9890411`
- **source:** onboarding
- **slug:** `foresteria-lombarda-barzio`
- **città:** Barzio
- **indirizzo:** Via Francesca Manzoni, 13, 23816 Barzio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-lombarda-barzio
- **sito:** https://foresteria-lombarda.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=8009875014060884030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-lombarda-barzio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

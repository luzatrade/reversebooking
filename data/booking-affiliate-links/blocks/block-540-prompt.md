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

## Batch 540 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Troisi
- **id:** `dabc4fd7-28e6-4f02-bbca-c2d58dd01a8b`
- **source:** onboarding
- **slug:** `b-b-troisi-acquaviva-platani`
- **città:** Racalmuto
- **indirizzo:** Contrada Casalvecchio, snc, 92020 Racalmuto AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-troisi-acquaviva-platani
- **sito:** http://bebtroisi.com/
- **Google Maps:** https://maps.google.com/?cid=15641090443227539807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-troisi-acquaviva-platani.it.html

### 2. Regalpetra Hotel
- **id:** `ba64dc92-c52c-43d0-a4be-e24a5f61ff27`
- **source:** onboarding
- **slug:** `regalpetra-hotel-acquaviva-platani`
- **città:** Racalmuto
- **indirizzo:** Via Garibaldi, 208, 92020 Racalmuto AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/regalpetra-hotel-acquaviva-platani
- **sito:** https://www.regalpetrahotel.it/
- **Google Maps:** https://maps.google.com/?cid=16448466905910258913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/regalpetra-hotel-acquaviva-platani.it.html

### 3. Villa Rahal
- **id:** `0da4ed44-18ae-4f91-8734-dbe927134b98`
- **source:** onboarding
- **slug:** `villa-rahal-campofranco`
- **città:** Racalmuto
- **indirizzo:** Via Picone Chiodo, 3, 92020 Racalmuto AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-rahal-campofranco
- **sito:** https://www.villarahal.com/
- **Google Maps:** https://maps.google.com/?cid=3109789814729746995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-rahal-campofranco.it.html

### 4. Affittacamere Famiglia Do
- **id:** `8e9e27ed-0e21-4951-a974-8030ad004d07`
- **source:** onboarding
- **slug:** `affittacamere-famiglia-do-racconigi`
- **città:** Racconigi
- **indirizzo:** Via Umberto I, 10, 12035 Racconigi CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-famiglia-do-racconigi
- **sito:** https://www.affittacamerefamigliado.it/
- **Google Maps:** https://maps.google.com/?cid=2868810952080859720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-famiglia-do-racconigi.it.html

### 5. Agriturismo Ponte Due Archi
- **id:** `9d59fc54-dc5e-4bea-9429-b2a7774ac02b`
- **source:** onboarding
- **slug:** `agriturismo-ponte-due-archi-raccuja`
- **città:** Raccuja
- **indirizzo:** c/da Gridà, 98067 Raccuja ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ponte-due-archi-raccuja
- **sito:** http://www.ponteduearchi.it/
- **Google Maps:** https://maps.google.com/?cid=11098312002329008280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ponte-due-archi-raccuja.it.html

### 6. B&B Casa degli Ulivi Etna
- **id:** `525038da-c4bf-4fa4-9d99-e579de701e4d`
- **source:** onboarding
- **slug:** `b-b-casa-degli-ulivi-etna-ragalna`
- **città:** Ragalna
- **indirizzo:** Via Madonna del Carmelo, 21C, 95030 Ragalna CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-degli-ulivi-etna-ragalna
- **sito:** http://www.casadegliulivietna.com/
- **Google Maps:** https://maps.google.com/?cid=12526264663971315277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-degli-ulivi-etna-ragalna.it.html

### 7. Beb stanza sole
- **id:** `87120ad7-b2bc-4b94-a065-2a885bdfa0e7`
- **source:** onboarding
- **slug:** `beb-stanza-sole-ragalna`
- **città:** Ragalna
- **indirizzo:** Via Villaggio San Francesco, 16, 95030 Ragalna CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-stanza-sole-ragalna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=811546959539661438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-stanza-sole-ragalna.it.html

### 8. Boscoscuro
- **id:** `eeea2b22-d1a9-4b41-a064-017dd7de7101`
- **source:** onboarding
- **slug:** `boscoscuro-ragalna`
- **città:** Ragalna
- **indirizzo:** Via Monte Arso, 95030 Ragalna CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boscoscuro-ragalna
- **sito:** http://www.boscoscuroetna.com/
- **Google Maps:** https://maps.google.com/?cid=17059529029680120900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boscoscuro-ragalna.it.html

### 9. Residence Serra La Nave
- **id:** `c35cdc93-b432-4cdb-898e-6c5d2d1639b4`
- **source:** onboarding
- **slug:** `residence-serra-la-nave-ragalna`
- **città:** Ragalna
- **indirizzo:** contrada Serra La Nave, Piano Vetore, 95030 Ragalna CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-serra-la-nave-ragalna
- **sito:** http://www.residenceserralanave.com/
- **Google Maps:** https://maps.google.com/?cid=13122881075338357384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-serra-la-nave-ragalna.it.html

### 10. Rifugio Ariel
- **id:** `ee1ebd56-ac25-4d69-aa6f-8650c94b0e26`
- **source:** onboarding
- **slug:** `rifugio-ariel-ragalna`
- **città:** Ragalna
- **indirizzo:** C.da Serra la Nave, 95030 Ragalna CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-ariel-ragalna
- **sito:** http://www.rifugioariel.it/
- **Google Maps:** https://maps.google.com/?cid=6731672636838268616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-ariel-ragalna.it.html

### 11. CASA ROSSA AI COLLI - alloggio
- **id:** `c3719637-d4eb-4a4d-90b5-5482c4396b58`
- **source:** onboarding
- **slug:** `casa-rossa-ai-colli-alloggio-arba`
- **città:** Ragogna
- **indirizzo:** Via ai Colli, 2/1, 33030 Ragogna UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-rossa-ai-colli-alloggio-arba
- **sito:** http://www.casarossaaicolli.com/
- **Google Maps:** https://maps.google.com/?cid=4808989745745810116&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-rossa-ai-colli-alloggio-arba.it.html

### 12. Artemisia Resort, Hotel Ragusa
- **id:** `52727942-6f76-4373-99b2-19bddbb0c20b`
- **source:** onboarding
- **slug:** `artemisia-resort-hotel-ragusa-ragusa`
- **città:** Ragusa
- **indirizzo:** Via Enrico Caruso, 13, 97100 Ragusa RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/artemisia-resort-hotel-ragusa-ragusa
- **sito:** https://artemisiaresort.com/
- **Google Maps:** https://maps.google.com/?cid=8375196497446970709&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/artemisia-resort-hotel-ragusa-ragusa.it.html

### 13. AURIENZIA ROOMS
- **id:** `8228ed1a-5b35-405c-a10e-ea66eb120239`
- **source:** onboarding
- **slug:** `aurienzia-rooms-buscemi`
- **città:** Ragusa
- **indirizzo:** Via Aldo Moro, 78, 97100 Ragusa RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aurienzia-rooms-buscemi
- **sito:** https://aurienzia-rooms.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=5843359396317040992&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aurienzia-rooms-buscemi.it.html

### 14. B&B Terrazzo su Ibla
- **id:** `86d45a44-55e2-4475-9d4d-64d8d14b7d74`
- **source:** onboarding
- **slug:** `b-b-terrazzo-su-ibla-buscemi`
- **città:** Ragusa
- **indirizzo:** via Giuseppe, Via Tenente Giuseppe Schembari, 2, 97100 Ragusa RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-terrazzo-su-ibla-buscemi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5661329667738726807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-terrazzo-su-ibla-buscemi.it.html

### 15. Casavacanze Cappuccini
- **id:** `581d0e8b-d61c-49cc-9fd5-a3a99aebd5df`
- **source:** onboarding
- **slug:** `casavacanze-cappuccini-ragusa`
- **città:** Ragusa
- **indirizzo:** Via Vincenzo Picardi, 7, 97100 Ragusa RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casavacanze-cappuccini-ragusa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3414275302671028333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casavacanze-cappuccini-ragusa.it.html

### 16. De Stefano Palace Luxury Hotel
- **id:** `b1eb94f7-06e8-48c6-a8d1-4f4ab2bb73e9`
- **source:** onboarding
- **slug:** `de-stefano-palace-luxury-hotel-ragusa`
- **città:** Ragusa
- **indirizzo:** Via Cavalier Francesco Destefano, 15, 97100 Ragusa RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/de-stefano-palace-luxury-hotel-ragusa
- **sito:** http://www.destefanopalace.com/
- **Google Maps:** https://maps.google.com/?cid=10135216532316397761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/de-stefano-palace-luxury-hotel-ragusa.it.html

### 17. Hotel - Agriturismo: Relais Chiaramonte
- **id:** `568e66e5-a4ee-4531-aa13-76a11656df77`
- **source:** onboarding
- **slug:** `hotel-agriturismo-relais-chiaramonte-ragusa`
- **città:** Ragusa
- **indirizzo:** Contrada Gisolfo, SP81, Km 7, 97100 Ragusa RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-agriturismo-relais-chiaramonte-ragusa
- **sito:** https://www.relaischiaramonte.com/
- **Google Maps:** https://maps.google.com/?cid=1331821513862917679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-agriturismo-relais-chiaramonte-ragusa.it.html

### 18. Hotel Poggio Del Sole
- **id:** `c39cf7f4-b5be-443b-9fc0-a5f0a691c5b9`
- **source:** onboarding
- **slug:** `hotel-poggio-del-sole-ragusa`
- **città:** Ragusa
- **indirizzo:** SP25, Km 5,7, 97100 Ragusa RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-poggio-del-sole-ragusa
- **sito:** http://www.poggiodelsolehotel.it/
- **Google Maps:** https://maps.google.com/?cid=15243242101784628938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-poggio-del-sole-ragusa.it.html

### 19. Lues Rooms
- **id:** `ff66173c-89b9-465b-9ad2-e8c29c694e48`
- **source:** onboarding
- **slug:** `lues-rooms-buscemi`
- **città:** Ragusa
- **indirizzo:** Via dei Sospiri, 6, 97100 Ragusa RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lues-rooms-buscemi
- **sito:** http://www.luestay.com/
- **Google Maps:** https://maps.google.com/?cid=15196554589566495929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lues-rooms-buscemi.it.html

### 20. New Villa Carlotta
- **id:** `e209daaf-79fe-4935-a49b-f4d1ed5d354b`
- **source:** onboarding
- **slug:** `new-villa-carlotta-buscemi`
- **città:** Ragusa
- **indirizzo:** Via Gandhi, 3, 97100 Ragusa RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/new-villa-carlotta-buscemi
- **sito:** https://www.newvillacarlotta.it/
- **Google Maps:** https://maps.google.com/?cid=3125858319756280606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/new-villa-carlotta-buscemi.it.html

### 21. Oasi Iblea Affittacamere Bed and Breakfast Casa Vacanze Hotel Ragusa
- **id:** `edda122d-221e-47cb-a5b1-526642254356`
- **source:** onboarding
- **slug:** `oasi-iblea-affittacamere-bed-and-breakfast-casa-buscemi`
- **città:** Ragusa
- **indirizzo:** Corso Italia, 380, 97100 Ragusa RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-iblea-affittacamere-bed-and-breakfast-casa-buscemi
- **sito:** http://www.oasiibleainn.it/
- **Google Maps:** https://maps.google.com/?cid=4602403158317965274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-iblea-affittacamere-bed-and-breakfast-casa-buscemi.it.html

### 22. only for two giumbabulla home and spa
- **id:** `b75b59ce-ef4f-4e8c-8084-8dcca26f2e5b`
- **source:** onboarding
- **slug:** `only-for-two-giumbabulla-home-and-spa-ragusa`
- **città:** Ragusa
- **indirizzo:** Via Sant'Alberto, 1, 97100 Ragusa RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/only-for-two-giumbabulla-home-and-spa-ragusa
- **sito:** http://www.onlyfortwogiumbabulla.it/
- **Google Maps:** https://maps.google.com/?cid=17639321658623121806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/only-for-two-giumbabulla-home-and-spa-ragusa.it.html

### 23. Il Sole di Ranco
- **id:** `099a4b90-573a-462b-8d57-50885e9711e9`
- **source:** onboarding
- **slug:** `il-sole-di-ranco-ranco`
- **città:** Ranco
- **indirizzo:** Indirizzo Commerciale:, Piazza Venezia, 5, 21020 Ranco VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sole-di-ranco-ranco
- **sito:** http://www.ilsolediranco.it/
- **Google Maps:** https://maps.google.com/?cid=13251716848854853483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sole-di-ranco-ranco.it.html

### 24. Agriturismo SOLE DI SICILIA
- **id:** `c0d82674-af78-47a7-ab4c-0b27cbda7399`
- **source:** onboarding
- **slug:** `agriturismo-sole-di-sicilia-randazzo`
- **città:** Randazzo
- **indirizzo:** C.da Calderara, s.n, 95036 Randazzo CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sole-di-sicilia-randazzo
- **sito:** http://www.soledisicilia.info/
- **Google Maps:** https://maps.google.com/?cid=1624681209530389068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sole-di-sicilia-randazzo.it.html

### 25. B&b Vista Etna
- **id:** `084704f3-8af5-4b82-8cb5-7ed2ede8140e`
- **source:** onboarding
- **slug:** `b-b-vista-etna-randazzo`
- **città:** Randazzo
- **indirizzo:** Via Galliano, 58, 95036 Randazzo CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vista-etna-randazzo
- **sito:** https://www.facebook.com/bebvistaetna
- **Google Maps:** https://maps.google.com/?cid=3155463675402345059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vista-etna-randazzo.it.html

### 26. Agriturismo La soglia del parco
- **id:** `6dc7a674-4dee-4be5-9f8b-a5ea05041467`
- **source:** onboarding
- **slug:** `agriturismo-la-soglia-del-parco-ranica`
- **città:** Ranica
- **indirizzo:** Via Zanino Colle, 17, 24020 Ranica BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-soglia-del-parco-ranica
- **sito:** https://www.agriturismolasogliadelparco.com/
- **Google Maps:** https://maps.google.com/?cid=15099807133908078470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-soglia-del-parco-ranica.it.html

### 27. Agriturismo "Il glicine e la lucerna"
- **id:** `d93829dd-29a7-4a0b-bb0d-8361669b0104`
- **source:** onboarding
- **slug:** `agriturismo-il-glicine-e-la-lucerna-ranzo`
- **città:** Ranzo
- **indirizzo:** Via Principale, 4, 18028 Ranzo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-glicine-e-la-lucerna-ranzo
- **sito:** https://oliorudasso.it/
- **Google Maps:** https://maps.google.com/?cid=15871220816787154082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-glicine-e-la-lucerna-ranzo.it.html

### 28. aMaccia
- **id:** `69d5a4be-a9ce-49c1-a8e4-940d35470364`
- **source:** onboarding
- **slug:** `amaccia-ranzo`
- **città:** Ranzo
- **indirizzo:** Via Umberto I, n 54, 18028 Ranzo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amaccia-ranzo
- **sito:** https://www.amaccia.it/
- **Google Maps:** https://maps.google.com/?cid=9647599624090793382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amaccia-ranzo.it.html

### 29. Casa del Pellegrino
- **id:** `1193a4b5-3d58-4ad8-bac8-b154e6ff0f2e`
- **source:** onboarding
- **slug:** `casa-del-pellegrino-rapallo`
- **città:** Rapallo
- **indirizzo:** Località Montallegro Salita Al Santuario, 15, 16035 Rapallo GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-pellegrino-rapallo
- **sito:** https://www.casapellegrino.com/
- **Google Maps:** https://maps.google.com/?cid=12848499578600051615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-pellegrino-rapallo.it.html

### 30. Casa Florinda
- **id:** `e526b352-3c15-4301-aa0e-320a317fc72b`
- **source:** onboarding
- **slug:** `casa-florinda-rapallo`
- **città:** Rapallo
- **indirizzo:** Via Fiordalisi, 2, 16035 Rapallo GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-florinda-rapallo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=818552050971557131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-florinda-rapallo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

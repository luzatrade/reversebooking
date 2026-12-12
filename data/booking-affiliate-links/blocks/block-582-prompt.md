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

## Batch 582 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Pineta
- **id:** `37863fde-32dd-45f1-af9d-0224d503c55a`
- **source:** onboarding
- **slug:** `albergo-pineta-schilpario`
- **città:** Schilpario
- **indirizzo:** Via della Clusa, 15, 24020 Schilpario BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-pineta-schilpario
- **sito:** https://hotelpinetaschilpario.com/
- **Google Maps:** https://maps.google.com/?cid=10745396804808046800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-pineta-schilpario.it.html

### 2. Albergo Pizzo Camino
- **id:** `249dbb30-c5ff-40a1-bf47-f524c5beb1d1`
- **source:** onboarding
- **slug:** `albergo-pizzo-camino-schilpario`
- **città:** Schilpario
- **indirizzo:** Via Padre Maj, 27, 24020 Schilpario BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-pizzo-camino-schilpario
- **sito:** https://albergo-pizzo-camino.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=4904840296351267960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-pizzo-camino-schilpario.it.html

### 3. Albergo Ristorante Edelweiss
- **id:** `8dc42e22-be42-4098-8402-d684751664d0`
- **source:** onboarding
- **slug:** `albergo-ristorante-edelweiss-schilpario`
- **città:** Schilpario
- **indirizzo:** Via Padre Maj, 43, 24020 Schilpario BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-edelweiss-schilpario
- **sito:** http://www.albergoedelweiss-schilpario.it/
- **Google Maps:** https://maps.google.com/?cid=9993916242152686467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-edelweiss-schilpario.it.html

### 4. Alpen Chalet - Charme Mountain Hotel & Private Spa
- **id:** `a0025449-c2a6-4fe4-8031-47e1507f1d33`
- **source:** onboarding
- **slug:** `alpen-chalet-charme-mountain-hotel-private-spa-schilpario`
- **città:** Schilpario
- **indirizzo:** Via Serta, 1, 24020 Schilpario BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alpen-chalet-charme-mountain-hotel-private-spa-schilpario
- **sito:** https://alpenchaletschilpario.it/
- **Google Maps:** https://maps.google.com/?cid=3486118141552734820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alpen-chalet-charme-mountain-hotel-private-spa-schilpario.it.html

### 5. Hotel Ristorante "San Marco"
- **id:** `25732716-8e3f-4fee-9f52-425499e2399f`
- **source:** onboarding
- **slug:** `hotel-ristorante-san-marco-schilpario`
- **città:** Schilpario
- **indirizzo:** Frazione Pradella, 3, 24020 Schilpario BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-san-marco-schilpario
- **sito:** https://www.hotelristorantesanmarco.com/
- **Google Maps:** https://maps.google.com/?cid=7897351408060239967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-san-marco-schilpario.it.html

### 6. Olimpic Hostel
- **id:** `312bc679-f4b2-44a3-9230-4186be76caa6`
- **source:** onboarding
- **slug:** `olimpic-hostel-schilpario`
- **città:** Schilpario
- **indirizzo:** Via della Costa, 14, 24020 Schilpario BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/olimpic-hostel-schilpario
- **sito:** https://olimpic-hostel.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=3167854933081601068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/olimpic-hostel-schilpario.it.html

### 7. Albergo Ristorante Da Marco al Cerbaro
- **id:** `919aecc8-f024-4961-9cf4-c1a6f50b1d3a`
- **source:** onboarding
- **slug:** `albergo-ristorante-da-marco-al-cerbaro-schio`
- **città:** Schio
- **indirizzo:** Contrà Cerbaro, 1, 36015 Schio VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-da-marco-al-cerbaro-schio
- **sito:** http://www.damarco.net/
- **Google Maps:** https://maps.google.com/?cid=11995752404516131577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-da-marco-al-cerbaro-schio.it.html

### 8. B&B Cappuccini
- **id:** `ce04383d-1bad-4959-8251-ee84c067bd56`
- **source:** onboarding
- **slug:** `b-b-cappuccini-schio`
- **città:** Schio
- **indirizzo:** Via Cappuccini, 23, 36015 Schio VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cappuccini-schio
- **sito:** http://bb-cappuccini.com.es/
- **Google Maps:** https://maps.google.com/?cid=11545445811606131118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cappuccini-schio.it.html

### 9. Hotel Miramonti
- **id:** `4543c74d-967c-4f8a-a991-15af9c507f01`
- **source:** onboarding
- **slug:** `hotel-miramonti-schio`
- **città:** Schio
- **indirizzo:** Via Guglielmo Marconi, 3, 36015 Schio VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-schio
- **sito:** https://www.hotelmiramonti.com/
- **Google Maps:** https://maps.google.com/?cid=11565205027209874696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-schio.it.html

### 10. Il Giglio Alloggio
- **id:** `ed00af64-508a-481e-bbb5-ba7d744fb358`
- **source:** onboarding
- **slug:** `il-giglio-alloggio-schio`
- **città:** Schio
- **indirizzo:** Via G. Snichelotto, 18, 36015 Schio VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giglio-alloggio-schio
- **sito:** https://www.instagram.com/invites/contact/?i=13zh8i4bw7fwt&utm_content=be0w3x1
- **Google Maps:** https://maps.google.com/?cid=1320158126200755897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giglio-alloggio-schio.it.html

### 11. Schio Hotel
- **id:** `d1d4d8f2-6dd0-4b17-b770-6bbe13491eb2`
- **source:** onboarding
- **slug:** `schio-hotel-schio`
- **città:** Schio
- **indirizzo:** Via Campagnola, 21/A, 36015 Schio VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/schio-hotel-schio
- **sito:** http://www.schiohotel.it/
- **Google Maps:** https://maps.google.com/?cid=16680679332807563039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/schio-hotel-schio.it.html

### 12. Agriturismo Torre Tabia
- **id:** `db25d8e3-841f-42a4-bf68-e58c967204ff`
- **source:** onboarding
- **slug:** `agriturismo-torre-tabia-bisacquino`
- **città:** Sciacca
- **indirizzo:** Contrada San Marco - Ragana, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-torre-tabia-bisacquino
- **sito:** http://www.agriturismotorretabia.it/
- **Google Maps:** https://maps.google.com/?cid=15237449889713229998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-torre-tabia-bisacquino.it.html

### 13. B&B Colibrì
- **id:** `441f6806-f10a-4682-a9af-3e669a714c64`
- **source:** onboarding
- **slug:** `b-b-colibri-sciacca`
- **città:** Sciacca
- **indirizzo:** Via Olivella, 113, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-colibri-sciacca
- **sito:** http://www.colibribeb.com/
- **Google Maps:** https://maps.google.com/?cid=14975058264800319804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-colibri-sciacca.it.html

### 14. B&B Il Campanile
- **id:** `016531ae-7414-4a6c-988e-35cc59793b31`
- **source:** onboarding
- **slug:** `b-b-il-campanile-sciacca`
- **città:** Sciacca
- **indirizzo:** Piazza Inveges, 15, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-campanile-sciacca
- **sito:** http://www.bebilcampanile.it/
- **Google Maps:** https://maps.google.com/?cid=13349604505087836100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-campanile-sciacca.it.html

### 15. B&B Porta di Mare
- **id:** `97d92453-7184-4096-950d-3935c2aa82bd`
- **source:** onboarding
- **slug:** `b-b-porta-di-mare-sciacca`
- **città:** Sciacca
- **indirizzo:** Vicolo I, Via Porta di Mare, 10, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-porta-di-mare-sciacca
- **sito:** http://re.com/
- **Google Maps:** https://maps.google.com/?cid=11525174486923559745&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-porta-di-mare-sciacca.it.html

### 16. Casa di Angela
- **id:** `c57b67d0-d5ff-4dd1-b0ae-f26096c610cf`
- **source:** onboarding
- **slug:** `casa-di-angela-sciacca`
- **città:** Sciacca
- **indirizzo:** Rione Fratelli Bandiera, 14, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-angela-sciacca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14166440287572535093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-angela-sciacca.it.html

### 17. Casa Sunrise - The Guest House
- **id:** `09792721-6dc8-421c-8ed8-70afe5380bb4`
- **source:** onboarding
- **slug:** `casa-sunrise-the-guest-house-sciacca`
- **città:** Sciacca
- **indirizzo:** Via Modigliani, 32, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-sunrise-the-guest-house-sciacca
- **sito:** https://www.casasunrisesciacca.it/
- **Google Maps:** https://maps.google.com/?cid=16850307602744081835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-sunrise-the-guest-house-sciacca.it.html

### 18. Costa Makauda Residence
- **id:** `f6062979-1b1c-48dd-8f4c-bb5b46967dee`
- **source:** onboarding
- **slug:** `costa-makauda-residence-sciacca`
- **città:** Sciacca
- **indirizzo:** Contrada Macauda, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/costa-makauda-residence-sciacca
- **sito:** http://www.costamakauda.it/
- **Google Maps:** https://maps.google.com/?cid=5508927849585750727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/costa-makauda-residence-sciacca.it.html

### 19. Hibrido Boutique Hotel & Spa
- **id:** `fbd9b729-4a9d-4862-89cf-1bf8b3011382`
- **source:** onboarding
- **slug:** `hibrido-boutique-hotel-spa-sciacca`
- **città:** Sciacca
- **indirizzo:** Via Caricatore, 35, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hibrido-boutique-hotel-spa-sciacca
- **sito:** https://www.hibridoboutiquehotel.com/
- **Google Maps:** https://maps.google.com/?cid=10851891452067102804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hibrido-boutique-hotel-spa-sciacca.it.html

### 20. Hotel Melqart
- **id:** `59776b7c-c121-467f-bc6e-9f544db91674`
- **source:** onboarding
- **slug:** `hotel-melqart-sciacca`
- **città:** Sciacca
- **indirizzo:** Via Mulini, 11/12/14, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-melqart-sciacca
- **sito:** http://www.melqarthotel.it/
- **Google Maps:** https://maps.google.com/?cid=10758687478399262588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-melqart-sciacca.it.html

### 21. La Finestra sul Cortile CIN IT084041C1KQOWMJBT
- **id:** `ed8949be-96a8-412a-a27b-a8c85440dd25`
- **source:** onboarding
- **slug:** `la-finestra-sul-cortile-cin-it084041c1kqowmjbt-sciacca`
- **città:** Sciacca
- **indirizzo:** Via Quartararo, 12, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-finestra-sul-cortile-cin-it084041c1kqowmjbt-sciacca
- **sito:** http://www.lafinestrasulcortilebb.it/
- **Google Maps:** https://maps.google.com/?cid=16381908272100411276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-finestra-sul-cortile-cin-it084041c1kqowmjbt-sciacca.it.html

### 22. La Paloma Blanca Hotel
- **id:** `ee4a96c9-d310-4ea4-85f4-6024e1a3e6ae`
- **source:** onboarding
- **slug:** `la-paloma-blanca-hotel-sciacca`
- **città:** Sciacca
- **indirizzo:** Via Figuli, 5, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-paloma-blanca-hotel-sciacca
- **sito:** http://www.lapalomablancahotel.it/
- **Google Maps:** https://maps.google.com/?cid=18127518937400544763&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-paloma-blanca-hotel-sciacca.it.html

### 23. Le Casette del Porto
- **id:** `e1195fd8-c47d-4b7c-9117-29089206e7e3`
- **source:** onboarding
- **slug:** `le-casette-del-porto-sciacca`
- **città:** Sciacca
- **indirizzo:** Lungomare Cristoforo Colombo, 23, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-casette-del-porto-sciacca
- **sito:** https://www.casettedelporto.com/
- **Google Maps:** https://maps.google.com/?cid=9102212298733002625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-casette-del-porto-sciacca.it.html

### 24. Macramè Fazello
- **id:** `ddc69b29-e0fb-4e36-9eef-bbf44d3224be`
- **source:** onboarding
- **slug:** `macrame-fazello-sciacca`
- **città:** Sciacca
- **indirizzo:** Corso Tommaso Fazello, 97, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/macrame-fazello-sciacca
- **sito:** http://www.macramerelais.it/
- **Google Maps:** https://maps.google.com/?cid=10771218007922901465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/macrame-fazello-sciacca.it.html

### 25. NottInCentro Guest House
- **id:** `a8a7966d-e42d-4a56-b38f-b13f8db6e2bb`
- **source:** onboarding
- **slug:** `nottincentro-guest-house-sciacca`
- **città:** Sciacca
- **indirizzo:** Via Conzo, 45, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nottincentro-guest-house-sciacca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7494905475427766356&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nottincentro-guest-house-sciacca.it.html

### 26. RoccaRegina Hotel
- **id:** `959daf25-f867-4856-ade2-9122ab0db340`
- **source:** onboarding
- **slug:** `roccaregina-hotel-sciacca`
- **città:** Sciacca
- **indirizzo:** Lungomare Cristoforo Colombo, 13, 92019 Sciacca AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/roccaregina-hotel-sciacca
- **sito:** https://roccareginahotel.it/
- **Google Maps:** https://maps.google.com/?cid=17055634179667724388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/roccaregina-hotel-sciacca.it.html

### 27. Bed and Breakfast Agrifoglio
- **id:** `def4bdc9-8fd2-4f17-a406-c963b6799c3d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-agrifoglio-scigliano`
- **città:** Scigliano
- **indirizzo:** Via Porticelle, 19, 87057 Scigliano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-agrifoglio-scigliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6536953854438659684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-agrifoglio-scigliano.it.html

### 28. B&B Al Vicoletto
- **id:** `1728a6a4-49fe-4d4f-a63a-b5f08b38ff3c`
- **source:** onboarding
- **slug:** `b-b-al-vicoletto-scilla`
- **città:** Scilla
- **indirizzo:** Via Raffaele Piria V vico, 11, 89058 Scilla RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-vicoletto-scilla
- **sito:** http://www.bbalvicoletto.it/
- **Google Maps:** https://maps.google.com/?cid=11275798128560199105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-vicoletto-scilla.it.html

### 29. B&B Da zio Totò
- **id:** `c6196e45-5c7b-4d0b-992d-84b3b8ebe255`
- **source:** onboarding
- **slug:** `b-b-da-zio-toto-scilla`
- **città:** Scilla
- **indirizzo:** Via Piano, 12, 89058 Scilla RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-zio-toto-scilla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11801003198564406235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-zio-toto-scilla.it.html

### 30. Hotel Le Sirene - Scilla (RC)
- **id:** `42ed9708-e751-489d-9923-3f7b42dfd42a`
- **source:** onboarding
- **slug:** `hotel-le-sirene-scilla-rc-scilla`
- **città:** Scilla
- **indirizzo:** Via Nazionale, 57, 89058 Scilla RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-sirene-scilla-rc-scilla
- **sito:** http://www.hotellesirenescilla.com/
- **Google Maps:** https://maps.google.com/?cid=9267038302327734208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-sirene-scilla-rc-scilla.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

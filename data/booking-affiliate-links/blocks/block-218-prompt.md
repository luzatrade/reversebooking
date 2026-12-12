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

## Batch 218 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Il Glomere Camping – quiet campsite in the Alps
- **id:** `aa665e4c-7597-411e-b0ef-08cbfb8faa86`
- **source:** onboarding
- **slug:** `il-glomere-camping-quiet-campsite-in-the-alps-bricherasio`
- **città:** Bricherasio
- **indirizzo:** Via Fornaci, 25, 10060 Rorà TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-glomere-camping-quiet-campsite-in-the-alps-bricherasio
- **sito:** http://www.ilglomere.it/
- **Google Maps:** https://maps.google.com/?cid=12913661886510394646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-glomere-camping-quiet-campsite-in-the-alps-bricherasio.it.html

### 2. casa tarcisio
- **id:** `651fb3a6-203c-414c-8253-5e0e43d339f2`
- **source:** onboarding
- **slug:** `casa-tarcisio-brienno`
- **città:** Brienno
- **indirizzo:** Via Stretta, 14, 22020 Palanzo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-tarcisio-brienno
- **sito:** https://elistravelexperience.eu/casa-tarcisio-italy
- **Google Maps:** https://maps.google.com/?cid=9621944018461373169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-tarcisio-brienno.it.html

### 3. Chalet Lilia
- **id:** `4fe2650f-1b67-4a84-9ace-fffc681716cb`
- **source:** onboarding
- **slug:** `chalet-lilia-brienno`
- **città:** Brienno
- **indirizzo:** Via della Brugascia, 1, 22010 Brienno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-lilia-brienno
- **sito:** https://recommendedbyeli.com/chalet-lilia-italy
- **Google Maps:** https://maps.google.com/?cid=219162597087215426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-lilia-brienno.it.html

### 4. LG LAKE - boutique apartments and rooms
- **id:** `ccb08162-5f30-4a7a-a7c0-a2db4b184295`
- **source:** onboarding
- **slug:** `lg-lake-boutique-apartments-and-rooms-brienno`
- **città:** Brienno
- **indirizzo:** Via del Biello, 22010 Brienno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lg-lake-boutique-apartments-and-rooms-brienno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1351474341046924208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lg-lake-boutique-apartments-and-rooms-brienno.it.html

### 5. "HOTEL EDEN" RISTORANTE
- **id:** `e8a67c5a-ec7f-42f5-abc8-74045bf2d847`
- **source:** onboarding
- **slug:** `hotel-eden-ristorante-brienza`
- **città:** Brienza
- **indirizzo:** SS 598 di Fondo Valle d'Agri, 85050 Brienza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-ristorante-brienza
- **sito:** http://www.edenhotelbrienza.it/
- **Google Maps:** https://maps.google.com/?cid=3402592155688826286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-ristorante-brienza.it.html

### 6. Hotel Imperial
- **id:** `32ed9675-2aea-4232-971b-d86c5781a66a`
- **source:** onboarding
- **slug:** `hotel-imperial-brienza`
- **città:** Brienza
- **indirizzo:** Terza Traversa Via Nazionale, 1, 85050 Brienza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-imperial-brienza
- **sito:** http://www.hotelimperial.net/
- **Google Maps:** https://maps.google.com/?cid=10342792551146865398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-imperial-brienza.it.html

### 7. La Casa Del Borgo
- **id:** `f7c54b89-0651-49e8-8618-219c79c023ba`
- **source:** onboarding
- **slug:** `la-casa-del-borgo-brienza`
- **città:** Brienza
- **indirizzo:** Corso Umberto I, 35, 85050 Brienza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-borgo-brienza
- **sito:** https://rate-hotel-stay.eu/la-casa-del-borgo-brienza-italy
- **Google Maps:** https://maps.google.com/?cid=5704326888260177299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-borgo-brienza.it.html

### 8. La Giara Bed & Breakfast
- **id:** `7fa5b9fc-3d17-4893-823c-89227d9aec8e`
- **source:** onboarding
- **slug:** `la-giara-bed-breakfast-brienza`
- **città:** Brienza
- **indirizzo:** Via Pagano Mario, 29, 85050 Brienza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-giara-bed-breakfast-brienza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9291731021305552253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-giara-bed-breakfast-brienza.it.html

### 9. La Voce del Fiume | B&B a Brienza
- **id:** `de89208b-3155-4b34-9f7f-021bf2c145a0`
- **source:** onboarding
- **slug:** `la-voce-del-fiume-b-b-a-brienza-brienza`
- **città:** Brienza
- **indirizzo:** Vico del Carmine, 5, 85050 Brienza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-voce-del-fiume-b-b-a-brienza-brienza
- **sito:** http://www.lavocedelfiume.it/
- **Google Maps:** https://maps.google.com/?cid=13939653005029355424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-voce-del-fiume-b-b-a-brienza-brienza.it.html

### 10. dolce...Mente
- **id:** `22ae2070-48cf-4272-bac2-4b30a998de4c`
- **source:** onboarding
- **slug:** `dolce-mente-briga-alta`
- **città:** Briga Alta
- **indirizzo:** Via Tanarello, 4, 18025 Piaggia CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolce-mente-briga-alta
- **sito:** https://dolce-mente.viaggiareconstile.top/
- **Google Maps:** https://maps.google.com/?cid=11413482986998354560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolce-mente-briga-alta.it.html

### 11. Hôtel le Mirval
- **id:** `fb6b15d5-338b-4250-8de5-3081606c84f2`
- **source:** onboarding
- **slug:** `hotel-le-mirval-briga-alta`
- **città:** Briga Alta
- **indirizzo:** Hôtel, 3 Rue Saint-Vincent Ferrier, 06430 La Brigue, Francia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-mirval-briga-alta
- **sito:** https://lemirval.com/
- **Google Maps:** https://maps.google.com/?cid=13040905335054663099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-mirval-briga-alta.it.html

### 12. La Briga
- **id:** `be39297b-f8da-49e4-b18e-907a49affbd9`
- **source:** onboarding
- **slug:** `la-briga-briga-alta`
- **città:** Briga Alta
- **indirizzo:** Piazza A. Pastorelli, 1, 18025 Briga Alta CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-briga-briga-alta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1885833518621868495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-briga-briga-alta.it.html

### 13. Patatouc
- **id:** `61fbc4d9-56b0-4195-a334-fdf42b052919`
- **source:** onboarding
- **slug:** `patatouc-briga-alta`
- **città:** Briga Alta
- **indirizzo:** Tetti Matlas, 9, 12015 Limonetto CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/patatouc-briga-alta
- **sito:** https://www.patatouc.it/
- **Google Maps:** https://maps.google.com/?cid=6315726590492104387&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/patatouc-briga-alta.it.html

### 14. I Route Matt
- **id:** `274dbb2c-02c5-49f9-9063-043e0affd00b`
- **source:** onboarding
- **slug:** `i-route-matt-briga-novarese`
- **città:** Briga Novarese
- **indirizzo:** Vicolo Cantonetto, 8, 28024 Auzate NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-route-matt-briga-novarese
- **sito:** https://routematt.com/
- **Google Maps:** https://maps.google.com/?cid=6588105350574197976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-route-matt-briga-novarese.it.html

### 15. Villa Jasmine Bed & Breakfast
- **id:** `6ceb9a79-defd-4c7c-92ec-02b132b2ccfd`
- **source:** onboarding
- **slug:** `villa-jasmine-bed-breakfast-briga-novarese`
- **città:** Briga Novarese
- **indirizzo:** Viale del Borgarino, 2, 28013 Gattico NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-jasmine-bed-breakfast-briga-novarese
- **sito:** https://villa-jasmine.it/
- **Google Maps:** https://maps.google.com/?cid=15207479176701211401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-jasmine-bed-breakfast-briga-novarese.it.html

### 16. BV Hotel
- **id:** `0594ddee-7820-4383-9f6d-13fd177f28e5`
- **source:** onboarding
- **slug:** `bv-hotel-brignano-gera-d-adda`
- **città:** Brignano Gera d'Adda
- **indirizzo:** Via Provinciale per Verdello, 11, 24053 Brignano Gera d'Adda BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bv-hotel-brignano-gera-d-adda
- **sito:** http://www.bvrooftop.com/
- **Google Maps:** https://maps.google.com/?cid=16057361653760258244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bv-hotel-brignano-gera-d-adda.it.html

### 17. Capetone
- **id:** `d2dde8ae-a1db-4db4-a37a-c99beeec9f6b`
- **source:** onboarding
- **slug:** `capetone-brignano-gera-d-adda`
- **città:** Brignano Gera d'Adda
- **indirizzo:** Via Castel Rozzone, 36, 24053 Brignano Gera d'Adda BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capetone-brignano-gera-d-adda
- **sito:** https://www.capetone.it/
- **Google Maps:** https://maps.google.com/?cid=13121779498668198515&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capetone-brignano-gera-d-adda.it.html

### 18. Al centro - exclusive apartment
- **id:** `cd9cd799-e948-4f02-831e-fa565d3e6ab7`
- **source:** onboarding
- **slug:** `al-centro-exclusive-apartment-brindisi`
- **città:** Brindisi
- **indirizzo:** Via Saponea, 66, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-centro-exclusive-apartment-brindisi
- **sito:** http://alcentrobrindisi.it/
- **Google Maps:** https://maps.google.com/?cid=13434204805932553459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-centro-exclusive-apartment-brindisi.it.html

### 19. B&B Annunziata
- **id:** `4cb4d304-4a21-411d-bad8-e0a9002731b8`
- **source:** onboarding
- **slug:** `b-b-annunziata-brindisi`
- **città:** Brindisi
- **indirizzo:** Via Annunziata, 19, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-annunziata-brindisi
- **sito:** https://francescastraveltips.com/b-amp-b-annunziata-brindisi-italy
- **Google Maps:** https://maps.google.com/?cid=12807571909385181839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-annunziata-brindisi.it.html

### 20. B&B Porta del Salento
- **id:** `e77b9b83-01a7-4266-818f-9e783a8c13c5`
- **source:** onboarding
- **slug:** `b-b-porta-del-salento-brindisi`
- **città:** Brindisi
- **indirizzo:** Via Bastioni S. Giorgio, 18, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-porta-del-salento-brindisi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10137783612639639968&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-porta-del-salento-brindisi.it.html

### 21. Best Western Hotel Nettuno
- **id:** `214308b1-6b08-4c27-b471-70f929ccf240`
- **source:** onboarding
- **slug:** `best-western-hotel-nettuno-brindisi`
- **città:** Brindisi
- **indirizzo:** Via Angelo Titi, 41, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-nettuno-brindisi
- **sito:** http://www.nettunohotel.it/
- **Google Maps:** https://maps.google.com/?cid=4019892620733307456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-nettuno-brindisi.it.html

### 22. Boutique Hotel Executive Inn
- **id:** `2af2d358-cf5d-42ca-be42-eda8ad890b35`
- **source:** onboarding
- **slug:** `boutique-hotel-executive-inn-brindisi`
- **città:** Brindisi
- **indirizzo:** Via Pozzo Traiano, 24, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-executive-inn-brindisi
- **sito:** http://www.hotelexecutiveinn.it/
- **Google Maps:** https://maps.google.com/?cid=5113930542730160845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-executive-inn-brindisi.it.html

### 23. Filia Solis - Old Town SUITEs & SPA
- **id:** `28a5b751-5ce1-4c15-820d-80ca433fc722`
- **source:** onboarding
- **slug:** `filia-solis-old-town-suites-spa-brindisi`
- **città:** Brindisi
- **indirizzo:** Via Bernardo de Royas, 17, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/filia-solis-old-town-suites-spa-brindisi
- **sito:** https://www.filiasolisbrindisi.it/
- **Google Maps:** https://maps.google.com/?cid=12247511456568783681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/filia-solis-old-town-suites-spa-brindisi.it.html

### 24. GRAN DUCA SAN RICCARDO LUXURY HOUSE & SUITE SPA -CHECK IN H24 - AFFITTACAMERE - HOTEL VICINO AEROPORTO - AIRPORT BRINDISI
- **id:** `e9dc2fee-c154-4a4c-8530-911e307f20ef`
- **source:** onboarding
- **slug:** `gran-duca-san-riccardo-luxury-house-suite-spa-ch-brindisi`
- **città:** Brindisi
- **indirizzo:** Viale Duca degli Abruzzi, 26, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gran-duca-san-riccardo-luxury-house-suite-spa-ch-brindisi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13749765265343272279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gran-duca-san-riccardo-luxury-house-suite-spa-ch-brindisi.it.html

### 25. Grande Albergo Internazionale
- **id:** `8e8c6e3c-3d10-4b24-87db-78704f00c61e`
- **source:** onboarding
- **slug:** `grande-albergo-internazionale-brindisi`
- **città:** Brindisi
- **indirizzo:** Viale Regina Margherita, 23, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grande-albergo-internazionale-brindisi
- **sito:** https://www.albergointernazionale.it/
- **Google Maps:** https://maps.google.com/?cid=16631737731517811142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grande-albergo-internazionale-brindisi.it.html

### 26. Hotel & Residence Nemo - area portuale e industriale di Brindisi - STRUTTURA APERTA
- **id:** `c8d255f3-c4b4-4817-84a7-15c96a40c0a6`
- **source:** onboarding
- **slug:** `hotel-residence-nemo-area-portuale-e-industriale-brindisi`
- **città:** Brindisi
- **indirizzo:** Via Riccardo Moretti, 3, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-nemo-area-portuale-e-industriale-brindisi
- **sito:** https://www.hotelnemo.it/
- **Google Maps:** https://maps.google.com/?cid=12316411385571238442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-nemo-area-portuale-e-industriale-brindisi.it.html

### 27. Hotel Barsotti
- **id:** `faa8ce1f-8459-491b-8755-f1e8cf1423e6`
- **source:** onboarding
- **slug:** `hotel-barsotti-basic`
- **città:** Brindisi
- **indirizzo:** Via Camillo Benso Conte di Cavour, 1, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-barsotti-basic
- **sito:** https://barsotti.donhotel.net/
- **Google Maps:** https://maps.google.com/?cid=2987724094620779702&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-barsotti-basic.it.html

### 28. Hotel Bastione
- **id:** `64ab73e5-6881-4c87-b713-1881ae503218`
- **source:** onboarding
- **slug:** `hotel-bastione-brindisi`
- **città:** Brindisi
- **indirizzo:** Via Bastioni Carlo V, 50, Strada per Patri, snc, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bastione-brindisi
- **sito:** http://www.hotelbastione.it/
- **Google Maps:** https://maps.google.com/?cid=6059889701434297408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bastione-brindisi.it.html

### 29. HOTEL L`APPRODO
- **id:** `b8173eed-debf-4ac6-8d05-5f0b4e58d84d`
- **source:** onboarding
- **slug:** `hotel-l-approdo-brindisi`
- **città:** Brindisi
- **indirizzo:** Vle Domenico Mennitti, 32, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-l-approdo-brindisi
- **sito:** http://hotellapprodobrindisi.com.es/
- **Google Maps:** https://maps.google.com/?cid=14721548218136826794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-l-approdo-brindisi.it.html

### 30. Hotel Minerva
- **id:** `7fe61b79-c93a-4788-ba4e-0bf7e78d20bf`
- **source:** onboarding
- **slug:** `hotel-minerva-brindisi`
- **città:** Brindisi
- **indirizzo:** S.S 16 per S.Vito km 908, 72100 Brindisi BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-minerva-brindisi
- **sito:** http://www.tariffehm.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=5279229566777064073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-minerva-brindisi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

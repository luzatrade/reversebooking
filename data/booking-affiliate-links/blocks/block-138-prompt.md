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

## Batch 138 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Costa
- **id:** `455860a9-f824-4bec-b639-604163624ec6`
- **source:** onboarding
- **slug:** `hotel-costa-bari`
- **città:** Bari
- **indirizzo:** Via Scipione Crisanzio, 12, 70122 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-costa-bari
- **sito:** http://www.hotelcostabari.com/
- **Google Maps:** https://maps.google.com/?cid=2522921647090486069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-costa-bari.it.html

### 2. Hotel Excelsior Bari
- **id:** `e225b2b8-d2ae-408b-a326-230426ae9879`
- **source:** onboarding
- **slug:** `hotel-excelsior-bari-bari`
- **città:** Bari
- **indirizzo:** Via G. Petroni, 15, 70124 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-excelsior-bari-bari
- **sito:** https://excelsiorbari.it/
- **Google Maps:** https://maps.google.com/?cid=17076697171512024587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-excelsior-bari-bari.it.html

### 3. Hotel Executive Business
- **id:** `890bd65f-ce16-489b-8cf6-5b5c12aac18b`
- **source:** onboarding
- **slug:** `hotel-executive-business-bari`
- **città:** Bari
- **indirizzo:** Corso Vittorio Emanuele II, 201, 70122 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-executive-business-bari
- **sito:** https://www.executivebusinesshotel.it/
- **Google Maps:** https://maps.google.com/?cid=14030368866369503489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-executive-business-bari.it.html

### 4. Il Palazzetto - Bari Sparano
- **id:** `4ba80fd8-8e13-41eb-bffe-4f3589f14e1f`
- **source:** onboarding
- **slug:** `il-palazzetto-bari-sparano-bari`
- **città:** Bari
- **indirizzo:** Via Sparano da Bari, 95, 70121 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-palazzetto-bari-sparano-bari
- **sito:** https://micaccomodation.it/
- **Google Maps:** https://maps.google.com/?cid=432500565022067311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-palazzetto-bari-sparano-bari.it.html

### 5. JR Hotels Grande Albergo delle Nazioni Bari
- **id:** `ef1c8cdd-6225-4cc8-ad35-a10e247d966d`
- **source:** onboarding
- **slug:** `jr-hotels-grande-albergo-delle-nazioni-bari-bari`
- **città:** Bari
- **indirizzo:** Lungomare Nazario Sauro, 7, 70121 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jr-hotels-grande-albergo-delle-nazioni-bari-bari
- **sito:** https://www.jr-hotels.com/it/collection/jr-hotels-grande-albergo-delle-nazioni-bari
- **Google Maps:** https://maps.google.com/?cid=7347531188727868365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jr-hotels-grande-albergo-delle-nazioni-bari-bari.it.html

### 6. JR Hotels Oriente Bari
- **id:** `4c2e70c0-fef9-4e4c-af8a-5d5fb345a1a7`
- **source:** onboarding
- **slug:** `jr-hotels-oriente-bari-bari`
- **città:** Bari
- **indirizzo:** Corso Cavour, 32, 70122 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jr-hotels-oriente-bari-bari
- **sito:** https://www.jr-hotels.com/it/collection/jr-hotels-oriente-bari
- **Google Maps:** https://maps.google.com/?cid=10332174269755386699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jr-hotels-oriente-bari-bari.it.html

### 7. KiBari b&b
- **id:** `24a29a5b-e8a5-4c46-828c-2669de37774e`
- **source:** onboarding
- **slug:** `kibari-b-b-bari`
- **città:** Bari
- **indirizzo:** Via Michele Garruba, 118, 70122 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kibari-b-b-bari
- **sito:** http://www.kibari.it/
- **Google Maps:** https://maps.google.com/?cid=17232763830420677470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kibari-b-b-bari.it.html

### 8. La Titina Home
- **id:** `a0e91b11-ee3d-4b47-8971-eeaa1abcebad`
- **source:** onboarding
- **slug:** `la-titina-home-bari`
- **città:** Bari
- **indirizzo:** Via di Tullio Vito Nicola, 23, 70124 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-titina-home-bari
- **sito:** https://www.facebook.com/La-Titina-Home-104622258585825
- **Google Maps:** https://maps.google.com/?cid=7117383496164373091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-titina-home-bari.it.html

### 9. Mercure Villa Romanazzi Carducci
- **id:** `2a81633c-37c0-4ff9-a113-302f2f61b65b`
- **source:** onboarding
- **slug:** `mercure-villa-romanazzi-carducci-bari`
- **città:** Bari
- **indirizzo:** Via Giuseppe Capruzzi, 326, 70124 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mercure-villa-romanazzi-carducci-bari
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=1971&merchantid=seo-maps-IT-1971&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=11821926755108741979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mercure-villa-romanazzi-carducci-bari.it.html

### 10. MORRIS ROOMS
- **id:** `d00d6197-016c-4d35-a0c2-07628c0941b2`
- **source:** onboarding
- **slug:** `morris-rooms-bari`
- **città:** Bari
- **indirizzo:** Viale Unità d'Italia, 10, 70125 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/morris-rooms-bari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10722902306404307176&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/morris-rooms-bari.it.html

### 11. Orchidea
- **id:** `8dfde054-2f7a-40bc-ba57-0d5c8ab8f598`
- **source:** onboarding
- **slug:** `orchidea-bari`
- **città:** Bari
- **indirizzo:** Via Giuseppe Lembo, 13, 70127 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/orchidea-bari
- **sito:** https://www.booking.com/Share-5NCIAb
- **Google Maps:** https://maps.google.com/?cid=17626455137196998570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/orchidea-bari.it.html

### 12. Ritratto Sul Mare Suite
- **id:** `51ae6aec-e029-4234-89af-dccda01184b0`
- **source:** onboarding
- **slug:** `ritratto-sul-mare-suite-bari`
- **città:** Bari
- **indirizzo:** Via Gian Domenico Petroni, 55, 70121 Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ritratto-sul-mare-suite-bari
- **sito:** https://www.ritrattosulmare.it/it
- **Google Maps:** https://maps.google.com/?cid=12643791331506141078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ritratto-sul-mare-suite-bari.it.html

### 13. Villa Grace Luxury Apartaments
- **id:** `6cf2aca5-51b5-4f0d-b6ad-c40c3039a748`
- **source:** onboarding
- **slug:** `villa-grace-luxury-apartaments-bari`
- **città:** Bari
- **indirizzo:** Via Vittorio Veneto, 70, 70128 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-grace-luxury-apartaments-bari
- **sito:** https://villagracepalese.it/
- **Google Maps:** https://maps.google.com/?cid=2043581617531302636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-grace-luxury-apartaments-bari.it.html

### 14. Villa Nicolaus Bed & Breakfast
- **id:** `5ab52586-4b5c-414d-ab12-a979a51a8924`
- **source:** onboarding
- **slug:** `villa-nicolaus-bed-breakfast-bari`
- **città:** Bari
- **indirizzo:** Viale Gabriele d'Annunzio, 2, 70128 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-nicolaus-bed-breakfast-bari
- **sito:** http://www.bbnicolaus.it/
- **Google Maps:** https://maps.google.com/?cid=15448082815768700603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-nicolaus-bed-breakfast-bari.it.html

### 15. Viva' bed & breakfast
- **id:** `e0f731c7-dc1e-4205-8e50-bd36e5247759`
- **source:** onboarding
- **slug:** `viva-bed-breakfast-bari`
- **città:** Bari
- **indirizzo:** Corso Sidney Sonnino, 34, 70121 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/viva-bed-breakfast-bari
- **sito:** http://www.vivabaribb.com/
- **Google Maps:** https://maps.google.com/?cid=12048977838948841850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/viva-bed-breakfast-bari.it.html

### 16. Yali Suites Bed and Breakfast
- **id:** `8f9703e5-8ede-4de8-9fa9-8419bd394f93`
- **source:** onboarding
- **slug:** `yali-suites-bed-and-breakfast-bari`
- **città:** Bari
- **indirizzo:** Lungomare Cristoforo Colombo, 22, 70127 Bari BA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/yali-suites-bed-and-breakfast-bari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9614535159773254640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/yali-suites-bed-and-breakfast-bari.it.html

### 17. Affittacamere B&B Sotto le Stelle
- **id:** `840f319e-d4f6-4261-9079-7d40f125844b`
- **source:** onboarding
- **slug:** `affittacamere-b-b-sotto-le-stelle-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Via Alessandro Manzoni, 5, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-b-b-sotto-le-stelle-bari-sardo
- **sito:** http://www.sottolestellevacanze.com/
- **Google Maps:** https://maps.google.com/?cid=4112547908658612118&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-b-b-sotto-le-stelle-bari-sardo.it.html

### 18. Agriturismo Chiai Francesco
- **id:** `68ad1cea-05b7-4a0f-ac82-c5f5342abb09`
- **source:** onboarding
- **slug:** `agriturismo-chiai-francesco-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Località Circillai, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-chiai-francesco-bari-sardo
- **sito:** https://www.agriturismochiaifrancesco.com/
- **Google Maps:** https://maps.google.com/?cid=3622928479738108854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-chiai-francesco-bari-sardo.it.html

### 19. Agriturismo Su Solianu
- **id:** `52f36485-5426-48c6-88be-a46815a303f1`
- **source:** onboarding
- **slug:** `agriturismo-su-solianu-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Strada Comunale sa Mardona, Località, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-su-solianu-bari-sardo
- **sito:** http://www.susolianu.it/
- **Google Maps:** https://maps.google.com/?cid=16354945583226344707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-su-solianu-bari-sardo.it.html

### 20. B&B Campu Moru
- **id:** `94f462a2-8ed9-4c7c-8695-ac1587d1dc20`
- **source:** onboarding
- **slug:** `b-b-campu-moru-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Località Campu Moru, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-campu-moru-bari-sardo
- **sito:** http://www.campumoru.it/
- **Google Maps:** https://maps.google.com/?cid=16107143543263546952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-campu-moru-bari-sardo.it.html

### 21. B&B Is Callelleddus
- **id:** `57fbd6ff-1dfe-4264-b728-bbd25d9d37fb`
- **source:** onboarding
- **slug:** `b-b-is-callelleddus-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Via Galileo Galilei, 30, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-is-callelleddus-bari-sardo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2402640983287372778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-is-callelleddus-bari-sardo.it.html

### 22. B&B Passiflora
- **id:** `83281230-096b-433b-a812-0de0206d1417`
- **source:** onboarding
- **slug:** `b-b-passiflora-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Via Maria Farina Poetessa, 2, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-passiflora-bari-sardo
- **sito:** https://www.passifloraogliastra.it/
- **Google Maps:** https://maps.google.com/?cid=12892137569139620740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-passiflora-bari-sardo.it.html

### 23. Camping La Pineta
- **id:** `cc01390c-41d9-4e73-8d29-318ecef133df`
- **source:** onboarding
- **slug:** `camping-la-pineta-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** località Planargia, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-la-pineta-bari-sardo
- **sito:** http://www.campingbungalowlapineta.it/
- **Google Maps:** https://maps.google.com/?cid=12504958887544877022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-la-pineta-bari-sardo.it.html

### 24. Camping Marina
- **id:** `7aef9478-ca39-4863-bc6e-fd3699671dd8`
- **source:** onboarding
- **slug:** `camping-marina-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Viale della Pineta, 29, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-marina-bari-sardo
- **sito:** http://www.campingmarina.it/
- **Google Maps:** https://maps.google.com/?cid=13603713406885650570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-marina-bari-sardo.it.html

### 25. Domus de Janas Beach Resort
- **id:** `d7ca4ea7-4236-4581-9b7c-04b8fe91d2d6`
- **source:** onboarding
- **slug:** `domus-de-janas-beach-resort-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Via della Torre, 24, 08042 Torre di Bari OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-de-janas-beach-resort-bari-sardo
- **sito:** http://www.domusdejanas.com/
- **Google Maps:** https://maps.google.com/?cid=17253470305299927544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-de-janas-beach-resort-bari-sardo.it.html

### 26. Felix Hotels – Galanias Hotel & Retreat
- **id:** `e7854f68-c5c2-4905-9bfb-4ceb79c6aef3`
- **source:** onboarding
- **slug:** `felix-hotels-galanias-hotel-retreat-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Via Belvedere, 2, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/felix-hotels-galanias-hotel-retreat-bari-sardo
- **sito:** https://www.felixhotels.it/galanias-hotel-retreat-bari-sardo/
- **Google Maps:** https://maps.google.com/?cid=14366957681450127367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/felix-hotels-galanias-hotel-retreat-bari-sardo.it.html

### 27. Hotel Baja Azzurra
- **id:** `b67b1cef-173f-427d-9614-9a63f97589fa`
- **source:** onboarding
- **slug:** `hotel-baja-azzurra-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Via della Torre, 10, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-baja-azzurra-bari-sardo
- **sito:** http://www.hotelbajazzurra.com/
- **Google Maps:** https://maps.google.com/?cid=4369178292520312427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-baja-azzurra-bari-sardo.it.html

### 28. La Torre, Hotel Ristorante Bar
- **id:** `73f389a0-27d5-47d7-a4d7-42a45f5831b5`
- **source:** onboarding
- **slug:** `la-torre-hotel-ristorante-bar-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Via della Torre, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torre-hotel-ristorante-bar-bari-sardo
- **sito:** http://www.hotellatorresardegna.com/
- **Google Maps:** https://maps.google.com/?cid=18146699112713342393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torre-hotel-ristorante-bar-bari-sardo.it.html

### 29. Le Corti Sarde - Apart Hotel
- **id:** `1904296e-c63d-4d1b-9988-b93fe7fefdc5`
- **source:** onboarding
- **slug:** `le-corti-sarde-apart-hotel-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Via Trento, 13, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-corti-sarde-apart-hotel-bari-sardo
- **sito:** http://orizzonteogliastra.com/
- **Google Maps:** https://maps.google.com/?cid=15394119528128580278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-corti-sarde-apart-hotel-bari-sardo.it.html

### 30. Prima Luna
- **id:** `eb8e8378-ffb5-4e37-8de4-99c4d312a12c`
- **source:** onboarding
- **slug:** `prima-luna-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Via Pietro Micca, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/prima-luna-bari-sardo
- **sito:** https://www.primalunarooms.com/
- **Google Maps:** https://maps.google.com/?cid=3780732470703366882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/prima-luna-bari-sardo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 251 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Osteria Marascia
- **id:** `49f100db-088b-4f74-acad-64700c78c072`
- **source:** onboarding
- **slug:** `osteria-marascia-calolziocorte`
- **città:** Calolziocorte
- **indirizzo:** Via Padri Serviti, 2, 23801 Calolziocorte LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/osteria-marascia-calolziocorte
- **sito:** http://www.osteriamarascia.it/
- **Google Maps:** https://maps.google.com/?cid=5787990270885205273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/osteria-marascia-calolziocorte.it.html

### 2. Picobello Zimmer e Atelier - Foresteria
- **id:** `528e3d35-54c9-4445-8765-99fc7d67100f`
- **source:** onboarding
- **slug:** `picobello-zimmer-e-atelier-foresteria-calolziocorte`
- **città:** Calolziocorte
- **indirizzo:** Via Don Achille Bolis, 4, 23801 Calolziocorte LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/picobello-zimmer-e-atelier-foresteria-calolziocorte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16581768697379752307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/picobello-zimmer-e-atelier-foresteria-calolziocorte.it.html

### 3. b&b Gattopardo
- **id:** `5c1dae50-b854-4d6e-b368-ba79f4df192c`
- **source:** onboarding
- **slug:** `b-b-gattopardo-calopezzati`
- **città:** Calopezzati
- **indirizzo:** Via Cristoforo Colombo, 168, 87062 Cariati Marina CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gattopardo-calopezzati
- **sito:** https://www.hotelscheck-in.com/hotel-gattopardo/it/
- **Google Maps:** https://maps.google.com/?cid=13764058540602356784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gattopardo-calopezzati.it.html

### 4. Convento dei Riformati
- **id:** `bc7d649a-a9f8-4df0-9134-7749f48fbf1f`
- **source:** onboarding
- **slug:** `convento-dei-riformati-calopezzati`
- **città:** Calopezzati
- **indirizzo:** via san Marco, contrada sant'Isidoro, 1, 87060 Calopezzati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/convento-dei-riformati-calopezzati
- **sito:** http://www.conventodeiriformati.com/
- **Google Maps:** https://maps.google.com/?cid=11144912807203988519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/convento-dei-riformati-calopezzati.it.html

### 5. Hostels Euro Mediterraneo
- **id:** `5c8f3109-ab47-4252-9464-256881293700`
- **source:** onboarding
- **slug:** `hostels-euro-mediterraneo-calopezzati`
- **città:** Calopezzati
- **indirizzo:** Via Luigi Minnicelli, 16, 87064 Rossano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hostels-euro-mediterraneo-calopezzati
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11644861722663991772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hostels-euro-mediterraneo-calopezzati.it.html

### 6. Hotel Maria Grazia
- **id:** `8ceee504-4114-414c-b77b-ce6f5cbb0078`
- **source:** onboarding
- **slug:** `hotel-maria-grazia-calopezzati`
- **città:** Calopezzati
- **indirizzo:** Viale della Libertà, 16, 87060 Calopezzati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-maria-grazia-calopezzati
- **sito:** https://hotelmariagrazia.it/
- **Google Maps:** https://maps.google.com/?cid=1329565386705918037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-maria-grazia-calopezzati.it.html

### 7. Hotel Playa
- **id:** `d70be0ea-5688-4cf8-af87-df0e01350013`
- **source:** onboarding
- **slug:** `hotel-playa-calopezzati`
- **città:** Calopezzati
- **indirizzo:** Via Venezia, 87060 Marina di Mandatoriccio CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-playa-calopezzati
- **sito:** https://www.playamandatoricciohotel.com/
- **Google Maps:** https://maps.google.com/?cid=18293008512605755075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-playa-calopezzati.it.html

### 8. Hotel San Nilo
- **id:** `ed352270-d5cb-4bf7-b03f-14d1b36a14a9`
- **source:** onboarding
- **slug:** `hotel-san-nilo-calopezzati`
- **città:** Calopezzati
- **indirizzo:** Dichiesa, Via S. Nilo, 8, 87064 Rossano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-nilo-calopezzati
- **sito:** https://stayit.cyou/san-nilo-8zgqm1
- **Google Maps:** https://maps.google.com/?cid=1177221553309314059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-nilo-calopezzati.it.html

### 9. Kala Kretosa Hotel
- **id:** `4a3d4a25-9750-4b65-9d9f-ef68ee214733`
- **source:** onboarding
- **slug:** `kala-kretosa-hotel-calopezzati`
- **città:** Calopezzati
- **indirizzo:** Viale Antonio Gramsci, 102, 87060 Calopezzati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kala-kretosa-hotel-calopezzati
- **sito:** https://www.kalakretosa.com/
- **Google Maps:** https://maps.google.com/?cid=4913168559433135557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kala-kretosa-hotel-calopezzati.it.html

### 10. La Siesta Hotel
- **id:** `a0da4720-6d15-4b86-8b71-cf5aec7e9f70`
- **source:** onboarding
- **slug:** `la-siesta-hotel-calopezzati`
- **città:** Calopezzati
- **indirizzo:** Via Firenze, 1, 87060 Marina di Pietrapaola CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-siesta-hotel-calopezzati
- **sito:** https://www.hotelscheck-in.com/lasiestahotel/it/
- **Google Maps:** https://maps.google.com/?cid=2743779604517241173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-siesta-hotel-calopezzati.it.html

### 11. accogliente casa in collina
- **id:** `4b1bda85-5619-409d-840a-6a467601d87f`
- **source:** onboarding
- **slug:** `accogliente-casa-in-collina-calosso`
- **città:** Calosso
- **indirizzo:** Via XX Settembre, 5, 14052 Calosso AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/accogliente-casa-in-collina-calosso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7260042641009124202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/accogliente-casa-in-collina-calosso.it.html

### 12. Agriturismo Il Volo
- **id:** `a6467fb5-119f-4513-8232-0740f96a30d8`
- **source:** onboarding
- **slug:** `agriturismo-il-volo-calosso`
- **città:** Calosso
- **indirizzo:** via stazione, 6, 14052 Calosso AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-volo-calosso
- **sito:** http://www.agriturismoilvolo.com/it-it/
- **Google Maps:** https://maps.google.com/?cid=15999771253338985844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-volo-calosso.it.html

### 13. B&B La casa del Prof CIN IT005015C1UUGF65TT- CIR 005015-BEB-00003
- **id:** `222f292f-a13b-4d2b-8434-e865c82f7724`
- **source:** onboarding
- **slug:** `b-b-la-casa-del-prof-cin-it005015c1uugf65tt-cir-calosso`
- **città:** Calosso
- **indirizzo:** Strada Crevacuore, 20, 14052 Calosso AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-del-prof-cin-it005015c1uugf65tt-cir-calosso
- **sito:** https://www.lacasadelprof.com/
- **Google Maps:** https://maps.google.com/?cid=17892968519546795633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-del-prof-cin-it005015c1uugf65tt-cir-calosso.it.html

### 14. B&B La Creusa
- **id:** `ad8e0818-fea6-4a96-86ed-ae5b0a74c7f9`
- **source:** onboarding
- **slug:** `b-b-la-creusa-calosso`
- **città:** Calosso
- **indirizzo:** Str. Sant'Anna, 28, 14052 Calosso AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-creusa-calosso
- **sito:** https://beb.it/lacreusacalossoasti/it/
- **Google Maps:** https://maps.google.com/?cid=5534946171900062005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-creusa-calosso.it.html

### 15. Bed and Breakfast L'Antico Fienile
- **id:** `5dabcce1-1d4d-49ac-9980-3042ccfb60d3`
- **source:** onboarding
- **slug:** `bed-and-breakfast-l-antico-fienile-calosso`
- **città:** Calosso
- **indirizzo:** Str. S. Siro, 32, 14052 Calosso AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-l-antico-fienile-calosso
- **sito:** http://www.anticofienile.com/
- **Google Maps:** https://maps.google.com/?cid=10746564724143622465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-l-antico-fienile-calosso.it.html

### 16. Bed and Breakfast Villa Giara
- **id:** `fa01b70c-4fde-4d77-abf5-4b015491ce96`
- **source:** onboarding
- **slug:** `bed-and-breakfast-villa-giara-calosso`
- **città:** Calosso
- **indirizzo:** Via Ripe, 5, 14052 Calosso AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-villa-giara-calosso
- **sito:** http://www.villagiara.com/
- **Google Maps:** https://maps.google.com/?cid=10497026867604257978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-villa-giara-calosso.it.html

### 17. Ca' Boscodonne
- **id:** `aa8efd24-fb93-41d5-8256-92e4943970b4`
- **source:** onboarding
- **slug:** `ca-boscodonne-calosso`
- **città:** Calosso
- **indirizzo:** Via Boscodonne, 1, 14052 Calosso AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-boscodonne-calosso
- **sito:** https://www.caboscodonne.it/?utm_source=google&utm_medium=wix_google_business_profile&utm_campaign=12347768869231120351
- **Google Maps:** https://maps.google.com/?cid=10016946323280318048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-boscodonne-calosso.it.html

### 18. Ca' Rapulin
- **id:** `e0f98692-3bf0-4518-96ec-92f860cbb5f1`
- **source:** onboarding
- **slug:** `ca-rapulin-calosso`
- **città:** Calosso
- **indirizzo:** Str. Bionzo, 13/14, 14052 Calosso AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-rapulin-calosso
- **sito:** https://mymenuweb.com/it/restaurants/944935/?utm_source=google_profile&utm_medium=google_profile&utm_campaign=admin
- **Google Maps:** https://maps.google.com/?cid=13814035404255334870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-rapulin-calosso.it.html

### 19. La Casa nel Verde
- **id:** `56042621-b658-4e38-9292-f5f04b5a78c1`
- **source:** onboarding
- **slug:** `la-casa-nel-verde-calosso`
- **città:** Calosso
- **indirizzo:** Via XX Settembre, 5, 14052 Calosso AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-nel-verde-calosso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15064983838967156051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-nel-verde-calosso.it.html

### 20. Tenuta Le More
- **id:** `ebcd6863-ed82-41f0-9ee0-28f6714f861f`
- **source:** onboarding
- **slug:** `tenuta-le-more-calosso`
- **città:** Calosso
- **indirizzo:** Str. Sant'Anna, 42, 14052 Calosso AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-le-more-calosso
- **sito:** http://www.tenutalemore.com/
- **Google Maps:** https://maps.google.com/?cid=5034046871602235702&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-le-more-calosso.it.html

### 21. B&B La Piana degli Ulivi
- **id:** `7e485d97-7fe0-4a04-9796-7e142cba9452`
- **source:** onboarding
- **slug:** `b-b-la-piana-degli-ulivi-caloveto`
- **città:** Caloveto
- **indirizzo:** C.da Amica snc - Loc, area urbana, Str. Trapesimi, 87064 Corigliano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-piana-degli-ulivi-caloveto
- **sito:** http://www.lapianadegliulivi.it/
- **Google Maps:** https://maps.google.com/?cid=4978514829103558158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-piana-degli-ulivi-caloveto.it.html

### 22. EGO’ Marine
- **id:** `5675f7d9-a48e-430b-a6de-d54715b587a4`
- **source:** onboarding
- **slug:** `ego-marine-caloveto`
- **città:** Caloveto
- **indirizzo:** Via Colorado, 3, 87060 Marina di Mandatoriccio CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ego-marine-caloveto
- **sito:** http://egomarine.it/
- **Google Maps:** https://maps.google.com/?cid=10925146850003934580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ego-marine-caloveto.it.html

### 23. Hotel Murano
- **id:** `0754fb56-a90a-4ec7-bdf9-1505b851a431`
- **source:** onboarding
- **slug:** `hotel-murano-caloveto`
- **città:** Caloveto
- **indirizzo:** Viale Mediterraneo, 2, 87064 Rossano Stazione CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-murano-caloveto
- **sito:** http://www.hotelmurano.it/
- **Google Maps:** https://maps.google.com/?cid=13392707382261131273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-murano-caloveto.it.html

### 24. Hotel San Luca
- **id:** `beb667d6-d4cc-45d0-858c-7bcd265e6d92`
- **source:** onboarding
- **slug:** `hotel-san-luca-caloveto`
- **città:** Caloveto
- **indirizzo:** C.da Frasso, Snc, 87064 Rossano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-luca-caloveto
- **sito:** https://hotelsanlucarossano.it/
- **Google Maps:** https://maps.google.com/?cid=12448746746786370625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-luca-caloveto.it.html

### 25. AFFITTACAMERE LA MANDORLA
- **id:** `7cb9d922-058b-431a-b177-21044616dce9`
- **source:** onboarding
- **slug:** `affittacamere-la-mandorla-caltabellotta`
- **città:** Caltabellotta
- **indirizzo:** Via Monte Cassino, 2, 92010 Caltabellotta AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-mandorla-caltabellotta
- **sito:** http://www.oliocaruso.it/
- **Google Maps:** https://maps.google.com/?cid=18212661515415960034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-mandorla-caltabellotta.it.html

### 26. Agriturismo Le Zarafe
- **id:** `5a205369-0467-4d48-9b09-838f69a95609`
- **source:** onboarding
- **slug:** `agriturismo-le-zarafe-caltabellotta`
- **città:** Caltabellotta
- **indirizzo:** Contrada Giraffe, 92010 Caltabellotta AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-zarafe-caltabellotta
- **sito:** http://www.lezarafe.com/
- **Google Maps:** https://maps.google.com/?cid=18293563464291716068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-zarafe-caltabellotta.it.html

### 27. Bed and Breakfast Sotto le Stelle
- **id:** `9fc9c1ce-f8a8-47ce-9588-c6f9bd3bfa94`
- **source:** onboarding
- **slug:** `bed-and-breakfast-sotto-le-stelle-bisacquino`
- **città:** Caltabellotta
- **indirizzo:** Via S. Paolo, 35, 92010 Caltabellotta AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-sotto-le-stelle-bisacquino
- **sito:** http://www.bbsottolestelle.it/
- **Google Maps:** https://maps.google.com/?cid=14259806489548599781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-sotto-le-stelle-bisacquino.it.html

### 28. Casa del Sole - Antica Masseria Mizzaro
- **id:** `a65314ca-4871-427a-b06b-699254f9034d`
- **source:** onboarding
- **slug:** `casa-del-sole-antica-masseria-mizzaro-caltabellotta`
- **città:** Caltabellotta
- **indirizzo:** Unnamed Road, 92010 Caltabellotta AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-sole-antica-masseria-mizzaro-caltabellotta
- **sito:** https://casadelsole.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=1356304241488837701&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-sole-antica-masseria-mizzaro-caltabellotta.it.html

### 29. Casa Puccio
- **id:** `296e958a-c539-437e-8319-3d610ff0b41d`
- **source:** onboarding
- **slug:** `casa-puccio-caltabellotta`
- **città:** Caltabellotta
- **indirizzo:** 92010 Caltabellotta AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-puccio-caltabellotta
- **sito:** https://recommendedbygeorge.eu/casa-puccio-b-amp-b-italy
- **Google Maps:** https://maps.google.com/?cid=147346705066095885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-puccio-caltabellotta.it.html

### 30. Jenka
- **id:** `0d4f19a7-89fa-4d67-9d9b-0556975065bc`
- **source:** hotel
- **slug:** `jenka-caltabellotta`
- **città:** Caltabellotta
- **indirizzo:** Via della Regione, 1D, 92010 Caltabellotta AG, Italy
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jenka-caltabellotta
- **sito:** —
- **Google Maps:** https://www.google.com/maps/place/Jenka/@37.5761539,13.2110879,93m/data=!3m1!1e3!4m9!3m8!1s0x131a15d1190dee01:0x308b9e161978e0a2!5m2!4m1!1i2!8m2!3d37.57607!4d13.2112205!16s%2Fg%2F11w479vr_d?entry=ttu&g_ep=EgoyMDI2MDgyNi4wIKXMDSoASAFQAw%3D%3D
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jenka-caltabellotta.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

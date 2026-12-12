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

## Batch 021 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B A Robba de Pupi
- **id:** `d52eefac-8d33-4e5e-90e3-dafb1aef7abb`
- **source:** onboarding
- **slug:** `b-b-a-robba-de-pupi-agrigento`
- **città:** Agrigento
- **indirizzo:** CDA Inficherna, 2, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-robba-de-pupi-agrigento
- **sito:** https://arobbadepupi.it/
- **Google Maps:** https://maps.google.com/?cid=6850555829898535884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-robba-de-pupi-agrigento.it.html

### 2. B&B Agrigento
- **id:** `ab4ad309-38e1-4b9b-9f19-8bbf81b7cbf5`
- **source:** onboarding
- **slug:** `b-b-agrigento-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Regione Siciliana, 109, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-agrigento-agrigento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5019742148088346900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-agrigento-agrigento.it.html

### 3. B&B Agrigento GioeniVentidue
- **id:** `6408bad6-12c1-420b-a728-76b74baa7e68`
- **source:** onboarding
- **slug:** `b-b-agrigento-gioeniventidue-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Gioeni, 22, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-agrigento-gioeniventidue-agrigento
- **sito:** http://www.gioeniventidue.it/
- **Google Maps:** https://maps.google.com/?cid=11931823416024599527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-agrigento-gioeniventidue-agrigento.it.html

### 4. B&B Al Dammuso
- **id:** `e3b02bce-8c8a-46ce-84c0-8638394bc932`
- **source:** onboarding
- **slug:** `b-b-al-dammuso-agrigento`
- **città:** Agrigento
- **indirizzo:** Cortile Coniglio, 5, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-dammuso-agrigento
- **sito:** http://al-dammuso.com.es/
- **Google Maps:** https://maps.google.com/?cid=7327236681282982652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-dammuso-agrigento.it.html

### 5. B&B DIMORA DI GIRGENTI
- **id:** `3b07aeed-d625-42be-980b-ca8a647c2977`
- **source:** onboarding
- **slug:** `b-b-dimora-di-girgenti-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Vela, 6, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-di-girgenti-agrigento
- **sito:** https://directy.eu/bnb-dimora-di-grigenti-agrigento
- **Google Maps:** https://maps.google.com/?cid=11909332468596975961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-di-girgenti-agrigento.it.html

### 6. B&B Ercole
- **id:** `4fb4c72a-4e94-4933-b82e-0c942f8528ac`
- **source:** onboarding
- **slug:** `b-b-ercole-agrigento`
- **città:** Agrigento
- **indirizzo:** Viale Cannatello, 50, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ercole-agrigento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15455720523164178847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ercole-agrigento.it.html

### 7. B&B Eyexei Domus
- **id:** `aa287ad9-79d8-41f9-823c-e75edaf61880`
- **source:** onboarding
- **slug:** `b-b-eyexei-domus-bompensiere`
- **città:** Agrigento
- **indirizzo:** Via Monsignor Costantino de Simone, 22, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-eyexei-domus-bompensiere
- **sito:** https://www.bebeyexeidomus.it/
- **Google Maps:** https://maps.google.com/?cid=12979227484663700059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-eyexei-domus-bompensiere.it.html

### 8. B&B IL CONTE
- **id:** `dc508ebf-bcb7-42ce-99c2-d7aa79b30b36`
- **source:** onboarding
- **slug:** `b-b-il-conte-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Atenea, 45, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-conte-agrigento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12623742767876894408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-conte-agrigento.it.html

### 9. B&B La casa di nonna
- **id:** `9540b79a-6713-4a20-bb3f-b2002df3b191`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-nonna-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Esseneto, 28, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-nonna-agrigento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6768242192707000953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-nonna-agrigento.it.html

### 10. B&B LA CITTA' DEGLI DEI
- **id:** `478298f1-80f6-4b6c-a442-306402922bf4`
- **source:** onboarding
- **slug:** `b-b-la-citta-degli-dei-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Gioeni, 150, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-citta-degli-dei-agrigento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=490914947540921923&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-citta-degli-dei-agrigento.it.html

### 11. B&B Le vie d'arte
- **id:** `636c97c7-ca2d-432f-b6a1-8a2535964dd1`
- **source:** onboarding
- **slug:** `b-b-le-vie-d-arte-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Neve, 2, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-vie-d-arte-agrigento
- **sito:** http://www.leviedarte.it/
- **Google Maps:** https://maps.google.com/?cid=2249136604442351929&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-vie-d-arte-agrigento.it.html

### 12. B&B MONTEMARE
- **id:** `e9671b74-331a-48f0-8a81-208e4cad13b6`
- **source:** onboarding
- **slug:** `b-b-montemare-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Pola, 92, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-montemare-agrigento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1229575660410694848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-montemare-agrigento.it.html

### 13. B&B My Home
- **id:** `386641d5-8fb8-46ac-aeb7-960d6dd0b7d8`
- **source:** onboarding
- **slug:** `b-b-my-home-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Imera, 280, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-my-home-agrigento
- **sito:** https://timothylovestotravel.com/b-amp-b-my-home-agrigento-italy
- **Google Maps:** https://maps.google.com/?cid=15734219703687344340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-my-home-agrigento.it.html

### 14. B&B VENTODITRAMONTANA
- **id:** `4f87f128-799b-4828-a6d4-f1e9bc8bbd36`
- **source:** onboarding
- **slug:** `b-b-ventoditramontana-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Acrone, 85, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ventoditramontana-agrigento
- **sito:** http://www.ventoditramontana.com/
- **Google Maps:** https://maps.google.com/?cid=5045094246863444810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ventoditramontana-agrigento.it.html

### 15. Bed & Breakfast Il Mandorlo - CIN IT084001C1FGZQDGCS
- **id:** `81c320bf-d0e7-4043-8de4-34a56219b554`
- **source:** onboarding
- **slug:** `bed-breakfast-il-mandorlo-cin-it084001c1fgzqdgcs-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Imera, 138, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-il-mandorlo-cin-it084001c1fgzqdgcs-agrigento
- **sito:** http://www.ilmandorlo.eu/
- **Google Maps:** https://maps.google.com/?cid=6767373043762122120&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-il-mandorlo-cin-it084001c1fgzqdgcs-agrigento.it.html

### 16. Bed and Breakfast Le Casette di Lù CIN IT084001C1DOWHC9PB
- **id:** `704ffc69-7e78-4df2-85b5-c4ffbe9204b9`
- **source:** onboarding
- **slug:** `bed-and-breakfast-le-casette-di-lu-cin-it084001c-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Neve, 12, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-le-casette-di-lu-cin-it084001c-agrigento
- **sito:** http://www.lecasettedilu.it/
- **Google Maps:** https://maps.google.com/?cid=6667615100745540152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-le-casette-di-lu-cin-it084001c-agrigento.it.html

### 17. Bed and Breakfast MieleZenzero
- **id:** `3a36b1f9-4bbb-4d83-835d-93aff1205d43`
- **source:** onboarding
- **slug:** `bed-and-breakfast-mielezenzero-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Carcino, 22, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-mielezenzero-agrigento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18234838937936423166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-mielezenzero-agrigento.it.html

### 18. BedBreakfast Portadimare Agrigento
- **id:** `035a0cf0-1568-4210-8e19-df1774f05cbd`
- **source:** onboarding
- **slug:** `bedbreakfast-portadimare-agrigento-agrigento`
- **città:** Agrigento
- **indirizzo:** Viale Pietro Nenni, 85/4°piano, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bedbreakfast-portadimare-agrigento-agrigento
- **sito:** https://mareeit.cyou/bedbreakfast-portadimare-agrig-80grdf
- **Google Maps:** https://maps.google.com/?cid=18277221828036230077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bedbreakfast-portadimare-agrigento-agrigento.it.html

### 19. Camere a sud
- **id:** `16af46e5-de1a-4cab-90d4-e95c2305088e`
- **source:** onboarding
- **slug:** `camere-a-sud-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Ficani, 6, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-a-sud-agrigento
- **sito:** http://www.camereasud.it/
- **Google Maps:** https://maps.google.com/?cid=18013319876382641281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-a-sud-agrigento.it.html

### 20. Casa di Luca
- **id:** `8cfdda5b-11dd-4d9f-a7fc-f93851509136`
- **source:** onboarding
- **slug:** `casa-di-luca-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Barone Lamberto Montaperto, 3, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-luca-agrigento
- **sito:** https://www.booking.com/hotel/it/casa-di-luca-agrigento.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=9847294650162163757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-luca-agrigento.it.html

### 21. Casa Vella Aprtament
- **id:** `02573272-f28d-45fa-8d6a-77794ee66d4c`
- **source:** onboarding
- **slug:** `casa-vella-aprtament-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Callicratide, 36, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vella-aprtament-agrigento
- **sito:** http://www.casavella.it/
- **Google Maps:** https://maps.google.com/?cid=8301705192795840181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vella-aprtament-agrigento.it.html

### 22. Corte Della Jbsa
- **id:** `e9af7ef9-9748-4b1c-8716-5225609d6dad`
- **source:** onboarding
- **slug:** `corte-della-jbsa-agrigento`
- **città:** Agrigento
- **indirizzo:** Contrada Ciavolotta, 7, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-della-jbsa-agrigento
- **sito:** http://corte-della-jbsa.com.es/
- **Google Maps:** https://maps.google.com/?cid=15017895600519406467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-della-jbsa-agrigento.it.html

### 23. Cortile Baronello
- **id:** `d2583442-61e5-4ee6-982e-01b4dd5247ca`
- **source:** onboarding
- **slug:** `cortile-baronello-agrigento`
- **città:** Agrigento
- **indirizzo:** Cortile Baronello, 15, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cortile-baronello-agrigento
- **sito:** https://www.bella-sicilia.it/cortile-baronello/
- **Google Maps:** https://maps.google.com/?cid=17294686713020106354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cortile-baronello-agrigento.it.html

### 24. Dimora Fraula Casa Vacanze
- **id:** `a09a89e6-6cfe-46ea-b598-4339ac4d724f`
- **source:** onboarding
- **slug:** `dimora-fraula-casa-vacanze-agrigento`
- **città:** Agrigento
- **indirizzo:** Via S. Leonardo, 8, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-fraula-casa-vacanze-agrigento
- **sito:** https://www.booking.com/hotel/it/dimora-fraula-guest-house.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=11889145842107608906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-fraula-casa-vacanze-agrigento.it.html

### 25. Guest House Artemide
- **id:** `9980a1ed-0d61-4b80-803b-c3b8ddbe92e7`
- **source:** onboarding
- **slug:** `guest-house-artemide-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Gioeni, 57, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-artemide-agrigento
- **sito:** http://guest-house-artemide.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=1874005966542812107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-artemide-agrigento.it.html

### 26. Hotel Akrabello
- **id:** `4197f3d6-3c42-4ebd-9f4e-922d0317413c`
- **source:** onboarding
- **slug:** `hotel-akrabello-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Parco degli Angeli, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-akrabello-agrigento
- **sito:** http://www.akrabello.com/
- **Google Maps:** https://maps.google.com/?cid=2448742314768196760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-akrabello-agrigento.it.html

### 27. Hotel del Viale
- **id:** `50f264f6-e044-47fc-9cd8-45cab7c81a0b`
- **source:** onboarding
- **slug:** `hotel-del-viale-agrigento`
- **città:** Agrigento
- **indirizzo:** Via del Piave, 19, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-viale-agrigento
- **sito:** https://hoteldelviale.it/
- **Google Maps:** https://maps.google.com/?cid=8388031086721373076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-viale-agrigento.it.html

### 28. Hotel Exclusive ****
- **id:** `309752b2-b9aa-4dab-96d3-710175637b83`
- **source:** onboarding
- **slug:** `hotel-exclusive-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Acrone, 15, 92100 Agrigento AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-exclusive-agrigento
- **sito:** http://www.hotelexclusive.it/
- **Google Maps:** https://maps.google.com/?cid=2981420401562904271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-exclusive-agrigento.it.html

### 29. Hotel Kore
- **id:** `74885154-4bcf-4967-812a-ef78eea903e8`
- **source:** onboarding
- **slug:** `hotel-kore-agrigento`
- **città:** Agrigento
- **indirizzo:** Viale Leonardo Sciascia, 210, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-kore-agrigento
- **sito:** https://www.hotelkore.it/
- **Google Maps:** https://maps.google.com/?cid=10528254510246103134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-kore-agrigento.it.html

### 30. Il Giardino Dei Templi
- **id:** `6d31e945-4666-4d86-8298-0ae0c7503130`
- **source:** onboarding
- **slug:** `il-giardino-dei-templi-agrigento`
- **città:** Agrigento
- **indirizzo:** Via Panoramica Valle dei Templi, 5, 92100 Agrigento AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-dei-templi-agrigento
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4480488960209335930&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-dei-templi-agrigento.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

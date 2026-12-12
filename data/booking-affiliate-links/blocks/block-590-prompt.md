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

## Batch 590 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bed & Breakfast Dolce Sorriso
- **id:** `1fb527d9-3909-4452-8693-f93d04202727`
- **source:** onboarding
- **slug:** `bed-breakfast-dolce-sorriso-siracusa`
- **città:** Siracusa
- **indirizzo:** Viale Tica, 185, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-dolce-sorriso-siracusa
- **sito:** https://beb.it/dolcesorriso
- **Google Maps:** https://maps.google.com/?cid=755654795721358549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-dolce-sorriso-siracusa.it.html

### 2. Bed & Breakfast Kosmos
- **id:** `c35dbb59-a908-4a5f-b1e3-6ef84069b0a6`
- **source:** onboarding
- **slug:** `bed-breakfast-kosmos-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Monte Cervino, 21, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-kosmos-siracusa
- **sito:** http://www.bbkosmos.it/
- **Google Maps:** https://maps.google.com/?cid=3659595450132349884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-kosmos-siracusa.it.html

### 3. Bed & Breakfast La Fonte Siracusa - B&B Siracusa
- **id:** `aa44cd0f-c0a7-4eff-86f7-2ca3d6ae0c47`
- **source:** onboarding
- **slug:** `bed-breakfast-la-fonte-siracusa-b-b-siracusa-siracusa`
- **città:** Siracusa
- **indirizzo:** Corso Gelone, 148, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-fonte-siracusa-b-b-siracusa-siracusa
- **sito:** http://www.lafontesiracusa.com/en-us
- **Google Maps:** https://maps.google.com/?cid=13257440155283872585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-fonte-siracusa-b-b-siracusa-siracusa.it.html

### 4. Bed & Rooms Il Tempio di Athena - Cultura e Relax a Siracusa - CIN: IT089017B4GWSQTDRZ
- **id:** `f4e47ebc-3024-4eab-b38c-9246d2e6a3a7`
- **source:** onboarding
- **slug:** `bed-rooms-il-tempio-di-athena-cultura-e-relax-a-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Pausania, 8/piano 3, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-rooms-il-tempio-di-athena-cultura-e-relax-a-siracusa
- **sito:** https://www.iltempiodiathena.it/
- **Google Maps:** https://maps.google.com/?cid=14722042285915113061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-rooms-il-tempio-di-athena-cultura-e-relax-a-siracusa.it.html

### 5. Casa di Anna - Bed and Breakfast
- **id:** `8edd7308-70f1-435a-a1fb-77c8c0b22841`
- **source:** onboarding
- **slug:** `casa-di-anna-bed-and-breakfast-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Unione Sovietica, 6c, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-anna-bed-and-breakfast-siracusa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18244909548675523553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-anna-bed-and-breakfast-siracusa.it.html

### 6. Casa Epicarmo
- **id:** `e8e21d90-e251-4797-b498-e62c7b541c55`
- **source:** onboarding
- **slug:** `casa-epicarmo-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Epicarmo, 27, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-epicarmo-siracusa
- **sito:** https://www.casaepicarmo.it/
- **Google Maps:** https://maps.google.com/?cid=1167223649639030330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-epicarmo-siracusa.it.html

### 7. CHARME HOTEL VILLA | Principe di Fitalia
- **id:** `5db86e63-0a58-4d6f-a3e2-781c5187ade0`
- **source:** onboarding
- **slug:** `charme-hotel-villa-principe-di-fitalia-siracusa`
- **città:** Siracusa
- **indirizzo:** Traversa Tonnara Terrauzza, 38, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/charme-hotel-villa-principe-di-fitalia-siracusa
- **sito:** http://www.fitalia-charme-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=10530321620063117503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/charme-hotel-villa-principe-di-fitalia-siracusa.it.html

### 8. Ciclamino Siracusa（仙客来华夏旅馆）
- **id:** `c7cb1f81-b640-4198-aa64-2bc6565aaf8e`
- **source:** onboarding
- **slug:** `ciclamino-siracusa-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Tagliamento, 7/Scala C FLOOR A, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ciclamino-siracusa-siracusa
- **sito:** http://www.ciclaminosiracusa.it/?utm_source=gmb
- **Google Maps:** https://maps.google.com/?cid=18319850852663799964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ciclamino-siracusa-siracusa.it.html

### 9. Dolce by Wyndham Siracusa I Monasteri Golf & Spa
- **id:** `5651c019-a599-4c2d-a0d2-bbcf79575983`
- **source:** onboarding
- **slug:** `dolce-by-wyndham-siracusa-i-monasteri-golf-spa-siracusa`
- **città:** Siracusa
- **indirizzo:** Traversa Monasteri di Sotto, 3, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolce-by-wyndham-siracusa-i-monasteri-golf-spa-siracusa
- **sito:** https://www.wyndhamhotels.com/dolce/siracusa-italy/dolce-siracusa-i-monasteri-golf-and-spa/overview?CID=LC:28s11hhj2m7631x:60186&iata=00093796
- **Google Maps:** https://maps.google.com/?cid=4585460820960732617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolce-by-wyndham-siracusa-i-monasteri-golf-spa-siracusa.it.html

### 10. Dolci Agrumi
- **id:** `2b0167e7-7e66-4db9-93dc-b39cfff6bff5`
- **source:** onboarding
- **slug:** `dolci-agrumi-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Giuseppe Testaferrata, 34, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolci-agrumi-siracusa
- **sito:** https://danielstravelexperience.eu/dolci-agrumi-italy
- **Google Maps:** https://maps.google.com/?cid=9322286714018379558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolci-agrumi-siracusa.it.html

### 11. Eureka Palace Hotel Spa Resort
- **id:** `939cd4eb-a48a-4900-b1ef-063b42614a4b`
- **source:** onboarding
- **slug:** `eureka-palace-hotel-spa-resort-siracusa`
- **città:** Siracusa
- **indirizzo:** Str. Spinagallo, 50, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eureka-palace-hotel-spa-resort-siracusa
- **sito:** http://www.eurekapalace.it/
- **Google Maps:** https://maps.google.com/?cid=14702125066399802853&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eureka-palace-hotel-spa-resort-siracusa.it.html

### 12. FICOPALA SUITES
- **id:** `299b96c1-030d-4a00-9f6f-46ff249ee049`
- **source:** onboarding
- **slug:** `ficopala-suites-siracusa`
- **città:** Siracusa
- **indirizzo:** Viale Luigi Cadorna, 12, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ficopala-suites-siracusa
- **sito:** https://it.ficopalasuites.it/
- **Google Maps:** https://maps.google.com/?cid=365706234695964165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ficopala-suites-siracusa.it.html

### 13. Grand Hotel Villa Politi
- **id:** `02a0e29f-0ae8-43f5-bce7-3693506c74ca`
- **source:** onboarding
- **slug:** `grand-hotel-villa-politi-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Maria Politi Laudien, 2, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-villa-politi-siracusa
- **sito:** http://www.villapoliti.com/
- **Google Maps:** https://maps.google.com/?cid=16724629093776803684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-villa-politi-siracusa.it.html

### 14. Grande Albergo Alfeo
- **id:** `f6ed70f7-f34f-4ff1-a09e-8b6e95683730`
- **source:** onboarding
- **slug:** `grande-albergo-alfeo-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Nino Bixio, 5, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grande-albergo-alfeo-siracusa
- **sito:** http://www.alfeo.it/
- **Google Maps:** https://maps.google.com/?cid=10569960193269679089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grande-albergo-alfeo-siracusa.it.html

### 15. Guest House Elettra "service B&B"
- **id:** `1a825334-bc5d-4693-a789-c6fbb078fcf3`
- **source:** onboarding
- **slug:** `guest-house-elettra-service-b-b-siracusa`
- **città:** Siracusa
- **indirizzo:** Viale Teocrito, 139, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-elettra-service-b-b-siracusa
- **sito:** http://www.guesthouse-elettra.com/
- **Google Maps:** https://maps.google.com/?cid=3234133117910692093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-elettra-service-b-b-siracusa.it.html

### 16. Hotel Casale Milocca
- **id:** `263dbe45-464f-435d-87a5-b16548a7c925`
- **source:** onboarding
- **slug:** `hotel-casale-milocca-siracusa`
- **città:** Siracusa
- **indirizzo:** Traversa Case Troia, 13, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casale-milocca-siracusa
- **sito:** http://www.casalemilocca.it/
- **Google Maps:** https://maps.google.com/?cid=4942496661664063316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casale-milocca-siracusa.it.html

### 17. Hotel Como Siracusa
- **id:** `e39e512e-d038-446c-87be-1e02fe1ada07`
- **source:** onboarding
- **slug:** `hotel-como-siracusa-siracusa`
- **città:** Siracusa
- **indirizzo:** Piazzale della Stazione Centrale, 12, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-como-siracusa-siracusa
- **sito:** https://www.hotelcomosiracusa.com/
- **Google Maps:** https://maps.google.com/?cid=3458941019585849582&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-como-siracusa-siracusa.it.html

### 18. Hotel Dei Coloniali - Siracusa
- **id:** `ffd8f5a8-b03d-4434-bcb2-2923f3b83bd5`
- **source:** onboarding
- **slug:** `hotel-dei-coloniali-siracusa-siracusa`
- **città:** Siracusa
- **indirizzo:** Via del Porto Grande, 46, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-coloniali-siracusa-siracusa
- **sito:** http://www.hoteldeicoloniali.com/
- **Google Maps:** https://maps.google.com/?cid=3427545340305621153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-coloniali-siracusa-siracusa.it.html

### 19. Hotel Il Podere - Siracusa
- **id:** `3578140e-1357-4c54-b9fa-1e81ace87272`
- **source:** onboarding
- **slug:** `hotel-il-podere-siracusa-siracusa`
- **città:** Siracusa
- **indirizzo:** Traversa Torre Landolina, 11, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-podere-siracusa-siracusa
- **sito:** https://hotel-il-podere-siracusa.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=14136548355797643607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-podere-siracusa-siracusa.it.html

### 20. Hotel Lady Lusya
- **id:** `d2f48843-f346-4201-ba04-78646b4e69f3`
- **source:** onboarding
- **slug:** `hotel-lady-lusya-siracusa`
- **città:** Siracusa
- **indirizzo:** Str. Spinagallo, 16, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lady-lusya-siracusa
- **sito:** http://www.hotelladylusya.it/
- **Google Maps:** https://maps.google.com/?cid=1855223160651303312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lady-lusya-siracusa.it.html

### 21. Hotel Palazzo Cavalieri
- **id:** `1f1daec9-3d0a-41d1-83e3-4b4c8b87e2b6`
- **source:** onboarding
- **slug:** `hotel-palazzo-cavalieri-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Malta, 42, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-cavalieri-siracusa
- **sito:** https://www.hotelpalazzocavalieri.com/
- **Google Maps:** https://maps.google.com/?cid=15340358494947051564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-cavalieri-siracusa.it.html

### 22. Italiana Resort Maniace
- **id:** `246986d8-e63d-403f-9008-48154858c6ce`
- **source:** onboarding
- **slug:** `italiana-resort-maniace-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Castello Maniace, 71, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/italiana-resort-maniace-siracusa
- **sito:** https://www.italianaresort.it/it/content/italiana-resort-maniace
- **Google Maps:** https://maps.google.com/?cid=7072424564464284675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/italiana-resort-maniace-siracusa.it.html

### 23. L'Attico di Matilde
- **id:** `f39484f1-8084-4cfe-9e91-03a69d4c46de`
- **source:** onboarding
- **slug:** `l-attico-di-matilde-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Reno, 9, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-attico-di-matilde-siracusa
- **sito:** https://www.latticodimatilde.it/
- **Google Maps:** https://maps.google.com/?cid=4071474475320271874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-attico-di-matilde-siracusa.it.html

### 24. Lumìa bed and Breakfast
- **id:** `a0a15763-2391-45e7-8e0c-22885c7379b7`
- **source:** onboarding
- **slug:** `lumia-bed-and-breakfast-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Giuseppe di Natale, 7 C, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lumia-bed-and-breakfast-siracusa
- **sito:** https://bb-lumia.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=2924551072955082039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lumia-bed-and-breakfast-siracusa.it.html

### 25. Maryam23
- **id:** `62b68e50-475f-4ff1-8a2f-bde6831cf3ac`
- **source:** onboarding
- **slug:** `maryam23-siracusa`
- **città:** Siracusa
- **indirizzo:** Viale Teocrito, 71, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maryam23-siracusa
- **sito:** https://maryam23.com/it
- **Google Maps:** https://maps.google.com/?cid=10638360391411337186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maryam23-siracusa.it.html

### 26. MIRA Borgo di Luce I Monasteri
- **id:** `25dc73c0-45fe-4313-9cc1-27ccd89303a8`
- **source:** onboarding
- **slug:** `mira-borgo-di-luce-i-monasteri-siracusa`
- **città:** Siracusa
- **indirizzo:** Traversa Monasteri di Sotto, 3, 96100 Siracusa SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mira-borgo-di-luce-i-monasteri-siracusa
- **sito:** https://miraborgodiluceimonasteri.top/
- **Google Maps:** https://maps.google.com/?cid=4482867374576696820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mira-borgo-di-luce-i-monasteri-siracusa.it.html

### 27. San Nicola Rooms Siracusa
- **id:** `bd395946-42ba-4033-afd6-73a76342c905`
- **source:** onboarding
- **slug:** `san-nicola-rooms-siracusa-siracusa`
- **città:** Siracusa
- **indirizzo:** Viale Armando Diaz, 49, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-nicola-rooms-siracusa-siracusa
- **sito:** https://www.sannicolasiracusa.com/
- **Google Maps:** https://maps.google.com/?cid=12256621325572951196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-nicola-rooms-siracusa-siracusa.it.html

### 28. Siracusa breakfast & rooms
- **id:** `51f6de40-e551-4845-a4cf-c1b67ac1a62e`
- **source:** onboarding
- **slug:** `siracusa-breakfast-rooms-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Adria, 7, 96100 piano terra SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/siracusa-breakfast-rooms-siracusa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6326107403796475110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/siracusa-breakfast-rooms-siracusa.it.html

### 29. Siracusa Ortigia by Duomo
- **id:** `8ef8e2dd-0937-434f-8722-3b2c8871e14e`
- **source:** onboarding
- **slug:** `siracusa-ortigia-by-duomo-siracusa`
- **città:** Siracusa
- **indirizzo:** Ronco I Bottai, 16, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/siracusa-ortigia-by-duomo-siracusa
- **sito:** https://beb.it/siracusaortigiabyduomo
- **Google Maps:** https://maps.google.com/?cid=16418732860078334867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/siracusa-ortigia-by-duomo-siracusa.it.html

### 30. varcOrtigia Bed and Breakfast
- **id:** `17a51373-870a-4137-9823-896cb5955f60`
- **source:** onboarding
- **slug:** `varcortigia-bed-and-breakfast-siracusa`
- **città:** Siracusa
- **indirizzo:** Via Salvatore Chindemi, 17, 96100 Siracusa SR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/varcortigia-bed-and-breakfast-siracusa
- **sito:** https://www.hotelsitaloweb.com/varcortigia-bed-and-breakfast/
- **Google Maps:** https://maps.google.com/?cid=16815554691506181465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/varcortigia-bed-and-breakfast-siracusa.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 109 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Viva! Hotel Avellino
- **id:** `daa2dbf7-b2a4-49a2-b55a-6004d0f2ca63`
- **source:** onboarding
- **slug:** `viva-hotel-avellino-avellino`
- **città:** Avellino
- **indirizzo:** Via Circumvallazione, 123, 83100 Avellino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/viva-hotel-avellino-avellino
- **sito:** http://www.vivahotel.it/
- **Google Maps:** https://maps.google.com/?cid=6254904063670240253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/viva-hotel-avellino-avellino.it.html

### 2. Albergo Ristorante Coira
- **id:** `f9c3f3ef-5431-4bfc-a90a-36cac6daa864`
- **source:** onboarding
- **slug:** `albergo-ristorante-coira-averara`
- **città:** Averara
- **indirizzo:** Via Muggiasca, 9, 24010 Colla-muggiasca BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-coira-averara
- **sito:** http://www.albergocoira.com/
- **Google Maps:** https://maps.google.com/?cid=8515385098506155329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-coira-averara.it.html

### 3. Bed and Breakfast - Santa Brigida
- **id:** `481a83c9-9d07-4659-b812-db4e93369734`
- **source:** onboarding
- **slug:** `bed-and-breakfast-santa-brigida-averara`
- **città:** Averara
- **indirizzo:** Via Monticello, 4, 24010 Colla-muggiasca BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-santa-brigida-averara
- **sito:** http://www.bed-santabrigida.it/
- **Google Maps:** https://maps.google.com/?cid=2197365850133077069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-santa-brigida-averara.it.html

### 4. Romantiche Orobie B&B
- **id:** `7b540759-80a3-413a-bda0-680e7e7c0090`
- **source:** onboarding
- **slug:** `romantiche-orobie-b-b-averara`
- **città:** Averara
- **indirizzo:** Via Oro, 24, 24010 Baresi BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/romantiche-orobie-b-b-averara
- **sito:** http://www.romanticheorobie.it/
- **Google Maps:** https://maps.google.com/?cid=1133437617164673811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/romantiche-orobie-b-b-averara.it.html

### 5. B&B Dimora Normanna
- **id:** `de9b099a-f576-412d-a0fe-452579fdf595`
- **source:** onboarding
- **slug:** `b-b-dimora-normanna-aversa`
- **città:** Aversa
- **indirizzo:** Via Isonzo, 42, 81031 Aversa CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-normanna-aversa
- **sito:** https://bbdimoranormanna.it/
- **Google Maps:** https://maps.google.com/?cid=706768110703893892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-normanna-aversa.it.html

### 6. B&B Sognando Vietri e Spa esclusiva
- **id:** `6cc8313d-e4fd-43c9-8274-dfaef0ac1882`
- **source:** onboarding
- **slug:** `b-b-sognando-vietri-e-spa-esclusiva-aversa`
- **città:** Aversa
- **indirizzo:** Via Isonzo, 81, 81031 Aversa CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sognando-vietri-e-spa-esclusiva-aversa
- **sito:** https://rigeneraspa.com/
- **Google Maps:** https://maps.google.com/?cid=11040526325089668552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sognando-vietri-e-spa-esclusiva-aversa.it.html

### 7. GiardiniNormanni
- **id:** `3f4dc75b-1517-4650-afa1-5fd36a1535a7`
- **source:** onboarding
- **slug:** `giardininormanni-aversa`
- **città:** Aversa
- **indirizzo:** Via Pietro Pirolo, 4, 81031 Aversa CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardininormanni-aversa
- **sito:** https://www.instagram.com/giardini_normanni?igsh=MXBzZnA4Nzdzc3F2bg%3D%3D&utm_source=qr
- **Google Maps:** https://maps.google.com/?cid=9512434444553153369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardininormanni-aversa.it.html

### 8. Harmonia
- **id:** `f4db8fcc-bde6-4f98-ae75-55a7779b090c`
- **source:** onboarding
- **slug:** `harmonia-aversa`
- **città:** Aversa
- **indirizzo:** Via Arturo Garofano, 97, 81031 Aversa CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/harmonia-aversa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=444259180312837855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/harmonia-aversa.it.html

### 9. Hoa Suites
- **id:** `abcf8a19-a717-4cd2-89f3-20be3ee114c4`
- **source:** onboarding
- **slug:** `hoa-suites-aversa`
- **città:** Aversa
- **indirizzo:** Via Roberto Vitale, 3, 81031 Aversa CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hoa-suites-aversa
- **sito:** http://www.hoasuites.com/
- **Google Maps:** https://maps.google.com/?cid=15521560040683344716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hoa-suites-aversa.it.html

### 10. Hotel Artemide
- **id:** `e0ce7e28-bb2a-4545-9f71-f59befa614ce`
- **source:** onboarding
- **slug:** `hotel-artemide-aversa`
- **città:** Aversa
- **indirizzo:** Piazza Antonio Ruberti, 81031 Aversa CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-artemide-aversa
- **sito:** https://www.hotelartemideaversa.it/
- **Google Maps:** https://maps.google.com/?cid=15990394764210673091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-artemide-aversa.it.html

### 11. Hotel Chic
- **id:** `f5d7babe-72b0-4200-9445-96bd8b5d77b2`
- **source:** onboarding
- **slug:** `hotel-chic-aversa`
- **città:** Aversa
- **indirizzo:** Km. 18.700, SS7bis, 80014 Giugliano in Campania NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-chic-aversa
- **sito:** https://www.hotelchicgiugliano.it/
- **Google Maps:** https://maps.google.com/?cid=4379106567868116348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-chic-aversa.it.html

### 12. Hotel del Sole
- **id:** `9e177112-3ae1-4e30-956d-a8f9f1c5037e`
- **source:** onboarding
- **slug:** `hotel-del-sole-aversa`
- **città:** Aversa
- **indirizzo:** Piazza Giuseppe Mazzini, 27, 81031 Aversa CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-sole-aversa
- **sito:** http://www.hoteldelsole-aversa.com/
- **Google Maps:** https://maps.google.com/?cid=6558455650991041479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-sole-aversa.it.html

### 13. HOTEL FUTURO
- **id:** `79411e12-c020-4f90-b19c-9fc4bc8008df`
- **source:** onboarding
- **slug:** `hotel-futuro-aversa`
- **città:** Aversa
- **indirizzo:** Via Alfredo Nobel, 5, 81031 Aversa CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-futuro-aversa
- **sito:** https://www.hotelfuturo.it/
- **Google Maps:** https://maps.google.com/?cid=17432000170700692896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-futuro-aversa.it.html

### 14. Hotel Max
- **id:** `9560188b-f7fe-46c1-85a2-df183c292926`
- **source:** onboarding
- **slug:** `hotel-max-aversa`
- **città:** Aversa
- **indirizzo:** Viale John Fitzgerald Kennedy, 155, 81031 Aversa CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-max-aversa
- **sito:** https://hotelmax.it/
- **Google Maps:** https://maps.google.com/?cid=4047837057632968127&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-max-aversa.it.html

### 15. Hotel Stefany
- **id:** `169cd02d-bbdd-4a30-9a77-be43efd8afd1`
- **source:** onboarding
- **slug:** `hotel-stefany-aversa`
- **città:** Aversa
- **indirizzo:** Giugliano NA IT, Via Lago Patria, 287, 80014 Lago Patria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stefany-aversa
- **sito:** https://www.hotelsitaloweb.com/hotel-stefany/
- **Google Maps:** https://maps.google.com/?cid=3499755778492380711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stefany-aversa.it.html

### 16. Hotel Vogue
- **id:** `f6e38789-cd94-47c7-a139-a38fd1ae99d1`
- **source:** onboarding
- **slug:** `hotel-vogue-aversa`
- **città:** Aversa
- **indirizzo:** Via Masseria Vecchia, 79, 80014 Giugliano in Campania NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vogue-aversa
- **sito:** http://www.hotelvogue.it/
- **Google Maps:** https://maps.google.com/?cid=2354679465595702044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vogue-aversa.it.html

### 17. IL GIRAMONDO
- **id:** `cf7829df-9726-464d-a38a-3634f87719d8`
- **source:** onboarding
- **slug:** `il-giramondo-aversa`
- **città:** Aversa
- **indirizzo:** Via Armando Diaz, 52, 81031 Aversa CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giramondo-aversa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14354201622253910542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giramondo-aversa.it.html

### 18. le chiavi di polidoro
- **id:** `724e1772-9e7e-44e3-81a9-3633f082b12a`
- **source:** onboarding
- **slug:** `le-chiavi-di-polidoro-aversa`
- **città:** Aversa
- **indirizzo:** Via Magenta, 51, 81031 Aversa CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-chiavi-di-polidoro-aversa
- **sito:** https://www.lechiavidipolidoro.it/
- **Google Maps:** https://maps.google.com/?cid=6310306267097708680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-chiavi-di-polidoro-aversa.it.html

### 19. Le Pinede Hotel Relax
- **id:** `7d8c19bc-62b8-48fa-bbb2-e2346ce8c17b`
- **source:** onboarding
- **slug:** `le-pinede-hotel-relax-aversa`
- **città:** Aversa
- **indirizzo:** Via Stella Maris, 10, 80014 Giugliano in Campania NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-pinede-hotel-relax-aversa
- **sito:** https://lepinedehotel.it/
- **Google Maps:** https://maps.google.com/?cid=10112165368060518746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-pinede-hotel-relax-aversa.it.html

### 20. Suite al Borgo
- **id:** `5549398d-3b6a-42a9-8324-c941eebd4a17`
- **source:** onboarding
- **slug:** `suite-al-borgo-aversa`
- **città:** Aversa
- **indirizzo:** Via Alessandro Bisceglia, 23, 81031 Aversa CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-al-borgo-aversa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1823235201544365912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-al-borgo-aversa.it.html

### 21. B&B Cala del Conte
- **id:** `b8aa0ca0-298c-4531-9afe-9abd6cfc5447`
- **source:** onboarding
- **slug:** `b-b-cala-del-conte-avetrana`
- **città:** Avetrana
- **indirizzo:** Via Monte Grappa, 26, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cala-del-conte-avetrana
- **sito:** https://roomreserve.eu/cala-del-conte-bnb-avetrana
- **Google Maps:** https://maps.google.com/?cid=1476424867177033202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cala-del-conte-avetrana.it.html

### 22. B&b Giadà
- **id:** `56a3d7d9-41d6-4a4c-84b8-d3349c64cec4`
- **source:** onboarding
- **slug:** `b-b-giada-avetrana`
- **città:** Avetrana
- **indirizzo:** Via Goffredo Mameli, 46, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-giada-avetrana
- **sito:** https://bb-giad.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=13673557379592282462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-giada-avetrana.it.html

### 23. B&B La Rosa Antica Avetrana
- **id:** `af2a1cbc-332d-4e53-8672-5d48f350a9e6`
- **source:** onboarding
- **slug:** `b-b-la-rosa-antica-avetrana-avetrana`
- **città:** Avetrana
- **indirizzo:** Via Martiri D'Ungheria, 52, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-rosa-antica-avetrana-avetrana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2122577751252430190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-rosa-antica-avetrana-avetrana.it.html

### 24. B&B Tenuta Canneddi
- **id:** `bc4ce93a-f6a6-4152-9b9d-242b2cd54ba2`
- **source:** onboarding
- **slug:** `b-b-tenuta-canneddi-avetrana`
- **città:** Avetrana
- **indirizzo:** Via Guglielmo Marconi, 25, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tenuta-canneddi-avetrana
- **sito:** http://www.tenutacanneddi.it/
- **Google Maps:** https://maps.google.com/?cid=14533869032718616164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tenuta-canneddi-avetrana.it.html

### 25. B&B Vento del Mare
- **id:** `4662c63b-4ecd-4c5e-9ea3-0a460fb25895`
- **source:** onboarding
- **slug:** `b-b-vento-del-mare-avetrana`
- **città:** Avetrana
- **indirizzo:** Via Bouganvillea, 74024 San Pietro In Bevagna TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vento-del-mare-avetrana
- **sito:** http://www.ventodelmare.com/
- **Google Maps:** https://maps.google.com/?cid=6440165155175501626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vento-del-mare-avetrana.it.html

### 26. Bed&Breakfast Largo Imperiali
- **id:** `3523b0e9-914b-4f1f-8808-7373de19b24d`
- **source:** onboarding
- **slug:** `bed-breakfast-largo-imperiali-avetrana`
- **città:** Avetrana
- **indirizzo:** Largo Imperiale M, 19, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-largo-imperiali-avetrana
- **sito:** http://www.bedlargoimperiali.it/
- **Google Maps:** https://maps.google.com/?cid=2636128972166211734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-largo-imperiali-avetrana.it.html

### 27. Bed&Breakfast Le 5 Volte
- **id:** `6685295e-95c0-49f6-acb7-0d55ed276bc8`
- **source:** onboarding
- **slug:** `bed-breakfast-le-5-volte-avetrana`
- **città:** Avetrana
- **indirizzo:** Via J. F. Kennedy, 13, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-le-5-volte-avetrana
- **sito:** http://www.bble5volte.it/
- **Google Maps:** https://maps.google.com/?cid=5581167942583820015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-le-5-volte-avetrana.it.html

### 28. Casa Del Sol
- **id:** `54916b72-437f-40d7-b572-c18aa3a84f0d`
- **source:** onboarding
- **slug:** `casa-del-sol-avetrana`
- **città:** Avetrana
- **indirizzo:** Via XX Settembre, 2, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-sol-avetrana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8222072395719141796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-sol-avetrana.it.html

### 29. Hotel Belsito
- **id:** `fb761f59-d012-4a9f-85b6-368e216b68b2`
- **source:** onboarding
- **slug:** `hotel-belsito-avetrana`
- **città:** Avetrana
- **indirizzo:** Via dei Tigli Urmo Belsito, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belsito-avetrana
- **sito:** http://www.hotelbelsitosalento.com/
- **Google Maps:** https://maps.google.com/?cid=17609813839208346540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belsito-avetrana.it.html

### 30. HOTEL CARAIBISIACO PUGLIA SUL MARE IONIO
- **id:** `00597944-b6f8-45a0-b85c-0fab24f8ddb7`
- **source:** onboarding
- **slug:** `hotel-caraibisiaco-puglia-sul-mare-ionio-avetrana`
- **città:** Avetrana
- **indirizzo:** Via dei Pittospori, 74024 San Pietro In Bevagna TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-caraibisiaco-puglia-sul-mare-ionio-avetrana
- **sito:** http://www.caraibisiaco.com/
- **Google Maps:** https://maps.google.com/?cid=17091285215145242336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-caraibisiaco-puglia-sul-mare-ionio-avetrana.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

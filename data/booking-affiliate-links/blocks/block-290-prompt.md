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

## Batch 290 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Casa Delfina
- **id:** `1d4a8b9b-2089-4f74-911d-c0d702d2224d`
- **source:** onboarding
- **slug:** `b-b-casa-delfina-capoterra`
- **città:** Capoterra
- **indirizzo:** Via Trento, 45, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-delfina-capoterra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15056551872923748660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-delfina-capoterra.it.html

### 2. B&B Il Fenicottero
- **id:** `732150eb-88ab-4648-b268-d5a8697a5477`
- **source:** onboarding
- **slug:** `b-b-il-fenicottero-capoterra`
- **città:** Capoterra
- **indirizzo:** Via Lombardia, 71, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-fenicottero-capoterra
- **sito:** http://bnb-il-fenicottero-cagliari.com.es/
- **Google Maps:** https://maps.google.com/?cid=4692672008956705626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-fenicottero-capoterra.it.html

### 3. B&B Montrabu
- **id:** `e9be622d-ad05-4827-aef3-3ffdcfb2a7f2`
- **source:** onboarding
- **slug:** `b-b-montrabu-capoterra`
- **città:** Capoterra
- **indirizzo:** Traversa di Via della Vittoria, 09, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-montrabu-capoterra
- **sito:** http://www.bnbmontrabu.it/
- **Google Maps:** https://maps.google.com/?cid=9007512331947393297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-montrabu-capoterra.it.html

### 4. B&B Villa Chederina
- **id:** `e659410a-b4cb-4ccf-ba5f-609923ac0184`
- **source:** onboarding
- **slug:** `b-b-villa-chederina-capoterra`
- **città:** Capoterra
- **indirizzo:** Via Regina Margherita, 54, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-chederina-capoterra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11730091668601926834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-chederina-capoterra.it.html

### 5. Bed & Breakfast Il Vecchio Ginepro
- **id:** `8e3667f5-de87-4676-9b12-a60a717d6eae`
- **source:** onboarding
- **slug:** `bed-breakfast-il-vecchio-ginepro-capoterra`
- **città:** Capoterra
- **indirizzo:** Via Bologna, 78, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-il-vecchio-ginepro-capoterra
- **sito:** http://bnbilvecchiocapoterra.com.es/
- **Google Maps:** https://maps.google.com/?cid=3890992923504003598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-il-vecchio-ginepro-capoterra.it.html

### 6. Bed and breakfast SU PRESCIU
- **id:** `e363678c-26fb-42c7-a579-eb575e3cfd6a`
- **source:** onboarding
- **slug:** `bed-and-breakfast-su-presciu-capoterra`
- **città:** Capoterra
- **indirizzo:** Via Armando Diaz, 25, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-su-presciu-capoterra
- **sito:** https://www.booking.com/Share-k0uEBQ
- **Google Maps:** https://maps.google.com/?cid=16619718924949467378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-su-presciu-capoterra.it.html

### 7. Casa Corona
- **id:** `48ed8bc1-5fc0-43fa-86e2-a45887b9905a`
- **source:** onboarding
- **slug:** `casa-corona-capoterra`
- **città:** Capoterra
- **indirizzo:** Via Matteotti, 20, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-corona-capoterra
- **sito:** http://capoterra.com.es/
- **Google Maps:** https://maps.google.com/?cid=5983395676185858713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-corona-capoterra.it.html

### 8. Casa Cristina
- **id:** `187a1830-674c-4548-823c-74efcf489649`
- **source:** onboarding
- **slug:** `casa-cristina-capoterra`
- **città:** Capoterra
- **indirizzo:** 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-cristina-capoterra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2858963448785582711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-cristina-capoterra.it.html

### 9. Corte Maddalena
- **id:** `c1f01db2-2834-45e2-b4d5-00961a4c27ed`
- **source:** onboarding
- **slug:** `corte-maddalena-capoterra`
- **città:** Capoterra
- **indirizzo:** S.da Statale 195 Sulcitana, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-maddalena-capoterra
- **sito:** http://www.cortemaddalena.com/
- **Google Maps:** https://maps.google.com/?cid=2662519211452349917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-maddalena-capoterra.it.html

### 10. HOTEL ROSA
- **id:** `9f04cfc5-8995-401c-82ec-acbfc265bf3e`
- **source:** onboarding
- **slug:** `hotel-rosa-capoterra`
- **città:** Capoterra
- **indirizzo:** Via Venezia, 47, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rosa-capoterra
- **sito:** http://www.rosahotel.com/
- **Google Maps:** https://maps.google.com/?cid=11011060911624432940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rosa-capoterra.it.html

### 11. Hotel Santa Gilla
- **id:** `602aef01-123d-426f-8998-622ae4df3628`
- **source:** onboarding
- **slug:** `hotel-santa-gilla-capoterra`
- **città:** Capoterra
- **indirizzo:** Via Ustica, 13, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-gilla-capoterra
- **sito:** http://www.hotelsantagilla.it/
- **Google Maps:** https://maps.google.com/?cid=685592989844236633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-gilla-capoterra.it.html

### 12. Hotel Tanca Irde
- **id:** `8405b4d3-856a-46f7-8675-7246c457c089`
- **source:** onboarding
- **slug:** `hotel-tanca-irde-capoterra`
- **città:** Capoterra
- **indirizzo:** Località Fra Giuanni, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tanca-irde-capoterra
- **sito:** http://www.tancairde.it/
- **Google Maps:** https://maps.google.com/?cid=4960135719619658050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tanca-irde-capoterra.it.html

### 13. S'Imbragu B&B
- **id:** `9b7e0c02-db60-4964-95d9-09667436f596`
- **source:** onboarding
- **slug:** `s-imbragu-b-b-capoterra`
- **città:** Capoterra
- **indirizzo:** Via Santa Barbara, 13, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/s-imbragu-b-b-capoterra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11944394029437742823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/s-imbragu-b-b-capoterra.it.html

### 14. Villa Donna Maria
- **id:** `74e25aa8-8bd7-4bf0-af62-20e2a4dfc432`
- **source:** onboarding
- **slug:** `villa-donna-maria-capoterra`
- **città:** Capoterra
- **indirizzo:** Corso A.Gramsci, 23, 09012 Capoterra CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-donna-maria-capoterra
- **sito:** http://www.villadonnamaria.it/
- **Google Maps:** https://maps.google.com/?cid=15336901977503822839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-donna-maria-capoterra.it.html

### 15. B&B La Casa di Barbara
- **id:** `596544bf-dd13-4a8a-879b-7bba62bada79`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-barbara-capovalle`
- **città:** Capovalle
- **indirizzo:** Via Balotello, 3, 25074 Crone BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-barbara-capovalle
- **sito:** https://beblacasadibarbaraidro.it/
- **Google Maps:** https://maps.google.com/?cid=10178080953583419482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-barbara-capovalle.it.html

### 16. Hotel, Bar, Gelateria Alpino
- **id:** `652ff200-f57b-4b5c-83ca-f51786b2d5a5`
- **source:** onboarding
- **slug:** `hotel-bar-gelateria-alpino-capovalle`
- **città:** Capovalle
- **indirizzo:** Via Lungo Lago Vittoria, 14, 25074 Crone BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bar-gelateria-alpino-capovalle
- **sito:** http://www.hotelalpino.net/
- **Google Maps:** https://maps.google.com/?cid=13624324259375187230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bar-gelateria-alpino-capovalle.it.html

### 17. Agriturismo Lemire
- **id:** `4436af9d-5a60-452c-97a2-1cbd9c3bbe9d`
- **source:** onboarding
- **slug:** `agriturismo-lemire-cappella-maggiore`
- **città:** Cappella Maggiore
- **indirizzo:** Via Maset, 55, 31020 San Pietro di Feletto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-lemire-cappella-maggiore
- **sito:** https://www.lemire.it/
- **Google Maps:** https://maps.google.com/?cid=2452663682986597760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-lemire-cappella-maggiore.it.html

### 18. Alice Relais nelle Vigne
- **id:** `c8ff32d9-148d-4970-90ea-5797ec79b9f4`
- **source:** onboarding
- **slug:** `alice-relais-nelle-vigne-cappella-maggiore`
- **città:** Cappella Maggiore
- **indirizzo:** Via G. Giardino, 94, 31029 Carpesica TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alice-relais-nelle-vigne-cappella-maggiore
- **sito:** https://alice-relais.com/
- **Google Maps:** https://maps.google.com/?cid=15478285166518773478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alice-relais-nelle-vigne-cappella-maggiore.it.html

### 19. B&B Villa Carli
- **id:** `4808944f-daa0-4f6f-bcb7-0b382f76a85b`
- **source:** onboarding
- **slug:** `b-b-villa-carli-cappella-maggiore`
- **città:** Cappella Maggiore
- **indirizzo:** di caneva, Via Carmine, 6, 33070 Stevenà PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-carli-cappella-maggiore
- **sito:** https://timrecommends.eu/b-amp-b-villa-carli-italy
- **Google Maps:** https://maps.google.com/?cid=220137456037594235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-carli-cappella-maggiore.it.html

### 20. Casa del nonno Leone
- **id:** `c3aac24f-6ecf-4f1e-982f-ca05132ce7ce`
- **source:** onboarding
- **slug:** `casa-del-nonno-leone-cappella-maggiore`
- **città:** Cappella Maggiore
- **indirizzo:** Località Colmaggiore di Sopra, 54, 31020 Colmaggiore TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-nonno-leone-cappella-maggiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3415566717306449976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-nonno-leone-cappella-maggiore.it.html

### 21. Hotel Cappella
- **id:** `ad0051d4-8449-4f79-b20d-d28e9be6628f`
- **source:** onboarding
- **slug:** `hotel-cappella-cappella-maggiore`
- **città:** Cappella Maggiore
- **indirizzo:** Str. Pecëi, 17, 39033 Colfosco BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cappella-cappella-maggiore
- **sito:** http://www.hotelcappella.com/
- **Google Maps:** https://maps.google.com/?cid=11491023087454878575&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cappella-cappella-maggiore.it.html

### 22. Mani Sagge - Cantina Locanda Agriturismo Wine Bar
- **id:** `091e9859-a17d-438b-9886-6a6dca873f82`
- **source:** onboarding
- **slug:** `mani-sagge-cantina-locanda-agriturismo-wine-bar-cappella-maggiore`
- **città:** Cappella Maggiore
- **indirizzo:** Via Manzana, 46, 31020 San Pietro di Feletto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mani-sagge-cantina-locanda-agriturismo-wine-bar-cappella-maggiore
- **sito:** http://www.manisagge.com/
- **Google Maps:** https://maps.google.com/?cid=3104994637992724315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mani-sagge-cantina-locanda-agriturismo-wine-bar-cappella-maggiore.it.html

### 23. B&B Il Paradiso
- **id:** `44adc7b6-2be3-4770-bac9-98f77366c150`
- **source:** onboarding
- **slug:** `b-b-il-paradiso-cappelle-sul-tavo`
- **città:** Cappelle sul Tavo
- **indirizzo:** Contrada Barbone, 20, 65010 Cappelle sul Tavo PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-paradiso-cappelle-sul-tavo
- **sito:** https://www.bed-and-breakfast.it/it/abruzzo/bb-il-paradiso-cappelle-sul-tavo/57920?refresh
- **Google Maps:** https://maps.google.com/?cid=6305894011049380435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-paradiso-cappelle-sul-tavo.it.html

### 24. B&B Villa Grace
- **id:** `2c61ec56-d487-428e-905d-8b74894db2a6`
- **source:** onboarding
- **slug:** `b-b-villa-grace-cappelle-sul-tavo`
- **città:** Cappelle sul Tavo
- **indirizzo:** Via Matrino, 96, 65013 Città Sant'Angelo PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-grace-cappelle-sul-tavo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=914904025798489817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-grace-cappelle-sul-tavo.it.html

### 25. Giardino dei Principi d'Abruzzo
- **id:** `dbf1325f-faca-400e-8287-bb1cb1dfd205`
- **source:** onboarding
- **slug:** `giardino-dei-principi-d-abruzzo-cappelle-sul-tavo`
- **città:** Cappelle sul Tavo
- **indirizzo:** Via Leonardo Petruzzi, 30, 65013 Città Sant'Angelo PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardino-dei-principi-d-abruzzo-cappelle-sul-tavo
- **sito:** https://giardinodeiprincipiabruzzo.it/
- **Google Maps:** https://maps.google.com/?cid=2601404531229456273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardino-dei-principi-d-abruzzo-cappelle-sul-tavo.it.html

### 26. Hotel La Fonte a 300m uscita A14 Pescara Nord
- **id:** `57d477bf-7b38-43e0-ab89-4da064c4dad7`
- **source:** onboarding
- **slug:** `hotel-la-fonte-a-300m-uscita-a14-pescara-nord-cappelle-sul-tavo`
- **città:** Cappelle sul Tavo
- **indirizzo:** V.le L. Petruzzi, snc, 65013 Città Sant'Angelo (PE) PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-fonte-a-300m-uscita-a14-pescara-nord-cappelle-sul-tavo
- **sito:** http://www.lafonte.it/
- **Google Maps:** https://maps.google.com/?cid=2682398739638292602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-fonte-a-300m-uscita-a14-pescara-nord-cappelle-sul-tavo.it.html

### 27. LA VILLA IN CAMPAGNA
- **id:** `afea41aa-20ae-48a9-8c1c-b42bd6bd1dee`
- **source:** onboarding
- **slug:** `la-villa-in-campagna-cappelle-sul-tavo`
- **città:** Cappelle sul Tavo
- **indirizzo:** Via Crocifisso, 17, 65013 Città Sant'Angelo PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villa-in-campagna-cappelle-sul-tavo
- **sito:** https://www.facebook.com/lavillaincampagnaa/
- **Google Maps:** https://maps.google.com/?cid=7035246794934885027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villa-in-campagna-cappelle-sul-tavo.it.html

### 28. Leoni Hotel & Private Spa
- **id:** `7469c56d-7d12-469c-8990-0f28031103bb`
- **source:** onboarding
- **slug:** `leoni-hotel-private-spa-cappelle-sul-tavo`
- **città:** Cappelle sul Tavo
- **indirizzo:** Via Giuseppe di Vittorio, Viale Colle delle More, 30, 65013 Città Sant'Angelo PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leoni-hotel-private-spa-cappelle-sul-tavo
- **sito:** http://www.leonihotelprivatespa.it/
- **Google Maps:** https://maps.google.com/?cid=8363575098057884723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leoni-hotel-private-spa-cappelle-sul-tavo.it.html

### 29. Agriturismo Guado Cannavina
- **id:** `5aa63db4-8a77-4c77-9dc4-f67b25cfb6eb`
- **source:** onboarding
- **slug:** `agriturismo-guado-cannavina-capracotta`
- **città:** Capracotta
- **indirizzo:** Contrada Macchia, 11, 86082 Capracotta IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-guado-cannavina-capracotta
- **sito:** https://www.agriturismoguadocannavina.it/
- **Google Maps:** https://maps.google.com/?cid=6881130525958469291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-guado-cannavina-capracotta.it.html

### 30. Albergo Conte Max
- **id:** `dc6190d0-a1f3-4454-86de-703aac9877fc`
- **source:** onboarding
- **slug:** `albergo-conte-max-capracotta`
- **città:** Capracotta
- **indirizzo:** via Vallesorda, 86082 Capracotta IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-conte-max-capracotta
- **sito:** https://albergocontemax.com/
- **Google Maps:** https://maps.google.com/?cid=817703135535660583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-conte-max-capracotta.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

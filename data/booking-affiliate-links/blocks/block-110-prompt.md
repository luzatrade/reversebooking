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

## Batch 110 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La dimora di Vituccio B&B
- **id:** `ee208a7c-0b64-409a-a8ce-412e1c4d20e5`
- **source:** onboarding
- **slug:** `la-dimora-di-vituccio-b-b-avetrana`
- **città:** Avetrana
- **indirizzo:** Via XXIV Maggio, 49, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-di-vituccio-b-b-avetrana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=440309108811225760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-di-vituccio-b-b-avetrana.it.html

### 2. La Gemma del Sud
- **id:** `b01ef0ce-debd-42b8-8bae-a75d09eae844`
- **source:** onboarding
- **slug:** `la-gemma-del-sud-avetrana`
- **città:** Avetrana
- **indirizzo:** Via Vincenzo Gioberti, 10, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-gemma-del-sud-avetrana
- **sito:** http://www.lagemmadelsud.it/
- **Google Maps:** https://maps.google.com/?cid=8227741666172446720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-gemma-del-sud-avetrana.it.html

### 3. La Vetrana Rooms | JD Vacanze
- **id:** `5b766b53-91ae-444a-b7e6-946e54b0e1c1`
- **source:** onboarding
- **slug:** `la-vetrana-rooms-jd-vacanze-avetrana`
- **città:** Avetrana
- **indirizzo:** Piazzetta Chiesa, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vetrana-rooms-jd-vacanze-avetrana
- **sito:** https://jdvacanze.it/la-vetrana-rooms/
- **Google Maps:** https://maps.google.com/?cid=2500032318096208911&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vetrana-rooms-jd-vacanze-avetrana.it.html

### 4. Li Caseddi ti lu Cesarinu
- **id:** `537ec541-2431-42fc-a7f2-0a5ad917d6d1`
- **source:** onboarding
- **slug:** `li-caseddi-ti-lu-cesarinu-avetrana`
- **città:** Avetrana
- **indirizzo:** Via Cairoli, 7, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/li-caseddi-ti-lu-cesarinu-avetrana
- **sito:** https://roomreserve.eu/li-caseddi-ti-lu-casarinu-avetrana
- **Google Maps:** https://maps.google.com/?cid=3578906267763551116&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/li-caseddi-ti-lu-cesarinu-avetrana.it.html

### 5. Masseria Grottella
- **id:** `275d5ee5-56b9-4e77-afcf-2b049b928566`
- **source:** onboarding
- **slug:** `masseria-grottella-avetrana`
- **città:** Avetrana
- **indirizzo:** Via Ludovico Ariosto, 42, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-grottella-avetrana
- **sito:** https://www.masseriagrottella.com/
- **Google Maps:** https://maps.google.com/?cid=8229056878783324437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-grottella-avetrana.it.html

### 6. Masseria La Porticella
- **id:** `b44f1c6a-8d99-4ab8-ae19-06d26ed1b0d8`
- **source:** onboarding
- **slug:** `masseria-la-porticella-avetrana`
- **città:** Avetrana
- **indirizzo:** Via Porticella, 94, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-la-porticella-avetrana
- **sito:** http://www.masserialaporticella.it/
- **Google Maps:** https://maps.google.com/?cid=17724281968640119563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-la-porticella-avetrana.it.html

### 7. Palazzo Mancini
- **id:** `0c83cd86-7337-4688-92f2-ac0e8b26e624`
- **source:** onboarding
- **slug:** `palazzo-mancini-avetrana`
- **città:** Avetrana
- **indirizzo:** Via Langellotti, 4, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-mancini-avetrana
- **sito:** https://www.palazzomancini.it/
- **Google Maps:** https://maps.google.com/?cid=17959311613185864908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-mancini-avetrana.it.html

### 8. Sunflower
- **id:** `80e592e6-7091-4e1d-a3a5-e08658d92a08`
- **source:** onboarding
- **slug:** `sunflower-avetrana`
- **città:** Avetrana
- **indirizzo:** Via Goffredo Mameli, 7, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sunflower-avetrana
- **sito:** https://alisastraveltips.com/sunflower-avetrana-italy
- **Google Maps:** https://maps.google.com/?cid=5216217650772131503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sunflower-avetrana.it.html

### 9. Vento del Salento
- **id:** `09822299-0224-417b-bf50-3f1ac02f6ab0`
- **source:** onboarding
- **slug:** `vento-del-salento-avetrana`
- **città:** Avetrana
- **indirizzo:** Via A. De Gasperi, 128, 74020 Avetrana TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vento-del-salento-avetrana
- **sito:** https://hotelsit.cyou/vento-del-salento-b1ztgf
- **Google Maps:** https://maps.google.com/?cid=1156737476733642439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vento-del-salento-avetrana.it.html

### 10. Albergo Creati
- **id:** `adae9aad-f5d0-4b9d-891f-0d9931a4db84`
- **source:** onboarding
- **slug:** `albergo-creati-avezzano`
- **città:** Avezzano
- **indirizzo:** Via XX Settembre, 297, 67051 Avezzano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-creati-avezzano
- **sito:** https://albergo-creati.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=5503065720833236886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-creati-avezzano.it.html

### 11. Albergo Motel Belvedere
- **id:** `be0afccd-af0d-4b67-ba5f-c38ef65151e8`
- **source:** onboarding
- **slug:** `albergo-motel-belvedere-avezzano`
- **città:** Avezzano
- **indirizzo:** Via XX Settembre, 484, 67051 Avezzano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-motel-belvedere-avezzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12552307146354752002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-motel-belvedere-avezzano.it.html

### 12. B&B Relais Marlene
- **id:** `1723bd4d-e8d9-48ab-8cd1-929d93ad3cc5`
- **source:** onboarding
- **slug:** `b-b-relais-marlene-avezzano`
- **città:** Avezzano
- **indirizzo:** Via Cardinale Mazzarino, 46, 67051 Avezzano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-relais-marlene-avezzano
- **sito:** http://www.relaismarlene.it/
- **Google Maps:** https://maps.google.com/?cid=11279709420738294652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-relais-marlene-avezzano.it.html

### 13. B&B' Tra i due Parchi'
- **id:** `50f647d7-8183-4d41-b098-476c2c51bf66`
- **source:** onboarding
- **slug:** `b-b-tra-i-due-parchi-avezzano`
- **città:** Avezzano
- **indirizzo:** Via Celano, 28, 67051 Avezzano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tra-i-due-parchi-avezzano
- **sito:** https://sites.google.com/view/bb-tra-i-due-parchi/home-page
- **Google Maps:** https://maps.google.com/?cid=17562212966226415200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tra-i-due-parchi-avezzano.it.html

### 14. Hotel Della Piana
- **id:** `5110c4b6-a755-4f01-b9f2-adb998312031`
- **source:** onboarding
- **slug:** `hotel-della-piana-avezzano`
- **città:** Avezzano
- **indirizzo:** Via Tiburtina Valeria, KM 112/700, 67051 Avezzano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-della-piana-avezzano
- **sito:** https://www.dellapianahotel.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=16389926032082840266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-della-piana-avezzano.it.html

### 15. Hotel Holiday
- **id:** `09dddc72-6425-4e2a-980c-a6d9737813ec`
- **source:** onboarding
- **slug:** `hotel-holiday-avezzano`
- **città:** Avezzano
- **indirizzo:** Via Massa d'Albe, 11, 67062 Magliano de' Marsi AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-holiday-avezzano
- **sito:** https://www.holidaymagliano.it/
- **Google Maps:** https://maps.google.com/?cid=17202597587404566530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-holiday-avezzano.it.html

### 16. Hotel Olimpia
- **id:** `f1ab3ff4-06c6-4b24-850c-7dd4e686c366`
- **source:** onboarding
- **slug:** `hotel-olimpia-avezzano`
- **città:** Avezzano
- **indirizzo:** Via Avezzano, 91, 67068 Cappelle AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-olimpia-avezzano
- **sito:** http://www.hotelolimpia.it/
- **Google Maps:** https://maps.google.com/?cid=8384572893393161667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-olimpia-avezzano.it.html

### 17. Hotel Velino
- **id:** `d9988417-30ae-435a-aff9-a1eaa6393196`
- **source:** onboarding
- **slug:** `hotel-velino-avezzano`
- **città:** Avezzano
- **indirizzo:** Via Montello, 9, 67051 Avezzano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-velino-avezzano
- **sito:** http://www.hotelvelino.it/
- **Google Maps:** https://maps.google.com/?cid=16382516302592922087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-velino-avezzano.it.html

### 18. Il Risorgimento Avezzano
- **id:** `d73e2102-0728-4a95-a9bc-f06bebf5e1af`
- **source:** onboarding
- **slug:** `il-risorgimento-avezzano-avezzano`
- **città:** Avezzano
- **indirizzo:** Via Guglielmo Marconi, 46, 67051 Avezzano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-risorgimento-avezzano-avezzano
- **sito:** https://directy.eu/risorgimento-avezzano
- **Google Maps:** https://maps.google.com/?cid=14056383184479334071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-risorgimento-avezzano-avezzano.it.html

### 19. La Chimera dei Marsi
- **id:** `81fbe825-0a8c-4668-8c3d-9d9d6ae67bd4`
- **source:** onboarding
- **slug:** `la-chimera-dei-marsi-avezzano`
- **città:** Avezzano
- **indirizzo:** Via Guglielmo Marconi, 46, 67051 Avezzano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-chimera-dei-marsi-avezzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5418559750392147504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-chimera-dei-marsi-avezzano.it.html

### 20. Locanda Corte Dé Guasconi
- **id:** `73cc74bb-fe84-4b73-a11a-d42979a51345`
- **source:** onboarding
- **slug:** `locanda-corte-de-guasconi-avezzano`
- **città:** Avezzano
- **indirizzo:** Via da Monte, 23, 67051 Antrosano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-corte-de-guasconi-avezzano
- **sito:** http://www.ristorantecortedeguasconi.com/
- **Google Maps:** https://maps.google.com/?cid=9088270083835680056&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-corte-de-guasconi-avezzano.it.html

### 21. Residenza Avezzano
- **id:** `12666199-2867-454c-9e33-4233423a3bdc`
- **source:** onboarding
- **slug:** `residenza-avezzano-avezzano`
- **città:** Avezzano
- **indirizzo:** Via Garibaldi, 26, 67051 Avezzano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-avezzano-avezzano
- **sito:** http://residenzaavezzano.it/
- **Google Maps:** https://maps.google.com/?cid=5101504630210915515&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-avezzano-avezzano.it.html

### 22. Villa Olga
- **id:** `a43c159c-3130-42b6-b4e2-5a83a0f24dba`
- **source:** onboarding
- **slug:** `villa-olga-avezzano`
- **città:** Avezzano
- **indirizzo:** Via Paolo Marso, 67051 Avezzano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-olga-avezzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14482509463994706059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-olga-avezzano.it.html

### 23. Albergo La Locanda
- **id:** `8368c27f-902a-4cff-9eca-be77c07c04aa`
- **source:** onboarding
- **slug:** `albergo-la-locanda-aviano`
- **città:** Aviano
- **indirizzo:** Via Pordenone, 10, 33081 Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-locanda-aviano
- **sito:** http://la-locanda-aviano.com.es/
- **Google Maps:** https://maps.google.com/?cid=11669317774800668338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-locanda-aviano.it.html

### 24. Aviano Palace Hotel
- **id:** `eaeaad07-ff4e-42e8-8d4e-8ba61232269a`
- **source:** onboarding
- **slug:** `aviano-palace-hotel-aviano`
- **città:** Aviano
- **indirizzo:** Via Sacile, 21, 33081 Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aviano-palace-hotel-aviano
- **sito:** http://aviano-palace-hotel.com.es/
- **Google Maps:** https://maps.google.com/?cid=15815141838617936465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aviano-palace-hotel-aviano.it.html

### 25. Avianresidenze
- **id:** `5a8e7bce-f1ab-4ad9-8282-304fd3afb0a0`
- **source:** onboarding
- **slug:** `avianresidenze-aviano`
- **città:** Aviano
- **indirizzo:** Via Dante Alighieri, 30, 33081 Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/avianresidenze-aviano
- **sito:** http://avianresidenze.com/
- **Google Maps:** https://maps.google.com/?cid=9711221996012043030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/avianresidenze-aviano.it.html

### 26. Bed & Breakfast Villa Orsolina
- **id:** `6e522aad-df65-49aa-9387-b9ffb457c380`
- **source:** onboarding
- **slug:** `bed-breakfast-villa-orsolina-aviano`
- **città:** Aviano
- **indirizzo:** Viale per Costa, 32, 33081 Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-villa-orsolina-aviano
- **sito:** http://villaorsolina.com/
- **Google Maps:** https://maps.google.com/?cid=17207973486518196713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-villa-orsolina-aviano.it.html

### 27. Hotel 1301 Inn
- **id:** `aa61ad21-eb6e-4eeb-8c83-98498afeb26a`
- **source:** onboarding
- **slug:** `hotel-1301-inn-alpago`
- **città:** Aviano
- **indirizzo:** Via Barcis, 5, 33081 Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-1301-inn-alpago
- **sito:** http://www.1301inn.it/
- **Google Maps:** https://maps.google.com/?cid=10298405265725121925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-1301-inn-alpago.it.html

### 28. Hotel Bella Italia Piancavallo
- **id:** `b5160dab-49c1-48b4-b73d-f824050b4ac5`
- **source:** onboarding
- **slug:** `hotel-bella-italia-piancavallo-alpago`
- **città:** Aviano
- **indirizzo:** Via Barcis, 24, 33081 Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bella-italia-piancavallo-alpago
- **sito:** http://www.hotelbellitaliapiancavallo.it/
- **Google Maps:** https://maps.google.com/?cid=5910774959915661266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bella-italia-piancavallo-alpago.it.html

### 29. Hotel Oliva
- **id:** `14d36b8b-ca0b-4438-83be-dd865f4ec16c`
- **source:** onboarding
- **slug:** `hotel-oliva-arba`
- **città:** Aviano
- **indirizzo:** Via Luigi Longo, 2, 33081 Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-oliva-arba
- **sito:** https://www.hoteloliva.com/
- **Google Maps:** https://maps.google.com/?cid=3593987561506539851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-oliva-arba.it.html

### 30. Hotel Residence Desiree
- **id:** `86022e83-364b-4067-b61a-0b4b3e7f4e0e`
- **source:** onboarding
- **slug:** `hotel-residence-desiree-aviano`
- **città:** Aviano
- **indirizzo:** V. Roma, 73, 33081 Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-desiree-aviano
- **sito:** http://www.desiree-aviano.eu/
- **Google Maps:** https://maps.google.com/?cid=3436335793228408759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-desiree-aviano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

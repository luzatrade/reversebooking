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

## Batch 528 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Villa Tavallini Biella
- **id:** `16477639-cb82-4fc1-b6b2-b78f77ebe875`
- **source:** onboarding
- **slug:** `b-b-villa-tavallini-biella-andrate`
- **città:** Pollone
- **indirizzo:** Via Benedetto Croce, 32, 13814 Pollone BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-tavallini-biella-andrate
- **sito:** http://www.villatavallini.it/
- **Google Maps:** https://maps.google.com/?cid=12973593493873546087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-tavallini-biella-andrate.it.html

### 2. B&B Alexander
- **id:** `4cf14afb-53e3-48ab-9bdc-6b8f6777155f`
- **source:** onboarding
- **slug:** `b-b-alexander-pollutri`
- **città:** Pollutri
- **indirizzo:** Piazza Papa Giovanni Paolo I, 66020 Pollutri CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alexander-pollutri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16841935077381201000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alexander-pollutri.it.html

### 3. B&B La Ciammaruca
- **id:** `66f9178e-b918-4b96-8262-1f800cd6f32f`
- **source:** onboarding
- **slug:** `b-b-la-ciammaruca-pollutri`
- **città:** Pollutri
- **indirizzo:** Via Coste D'uschio, 19, 66020 Pollutri CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-ciammaruca-pollutri
- **sito:** https://www.facebook.com/bnbciammaruca
- **Google Maps:** https://maps.google.com/?cid=16160052136930546304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-ciammaruca-pollutri.it.html

### 4. B&B Cinque Terre tra il Filo di Arianna
- **id:** `b8de8e1a-cc48-448b-9ba0-e83639faeb93`
- **source:** onboarding
- **slug:** `b-b-cinque-terre-tra-il-filo-di-arianna-calice-al-cornoviglio`
- **città:** Polverara
- **indirizzo:** Via Valle, 111, 19020 Polverara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cinque-terre-tra-il-filo-di-arianna-calice-al-cornoviglio
- **sito:** http://www.bbcinqueterre.it/
- **Google Maps:** https://maps.google.com/?cid=14709511395181579543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cinque-terre-tra-il-filo-di-arianna-calice-al-cornoviglio.it.html

### 5. Bed & Breakfast La Fontanella
- **id:** `3c326314-a297-4a80-a8dd-6fe220a286d0`
- **source:** onboarding
- **slug:** `bed-breakfast-la-fontanella-beverino`
- **città:** Polverara
- **indirizzo:** Via Valle, 57, 19020 Polverara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-fontanella-beverino
- **sito:** https://www.beblafontanella.net/
- **Google Maps:** https://maps.google.com/?cid=12216818576859405649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-fontanella-beverino.it.html

### 6. B&B Il Duca
- **id:** `ed736704-ac90-4910-985a-bad07af73fdd`
- **source:** onboarding
- **slug:** `b-b-il-duca-polverigi`
- **città:** Polverigi
- **indirizzo:** G9CQ+M3, VIa Acquasalata, 13, 60020 Polverigi AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-duca-polverigi
- **sito:** https://www.bebilduca.it/
- **Google Maps:** https://maps.google.com/?cid=14828739649220446247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-duca-polverigi.it.html

### 7. B&B Timeout- Polverigi - Bed and Breakfast CIN: IT042038 B459 SOVWOD
- **id:** `3f4ef195-ea66-4774-a4e2-d1421d39e764`
- **source:** onboarding
- **slug:** `b-b-timeout-polverigi-bed-and-breakfast-cin-it04-polverigi`
- **città:** Polverigi
- **indirizzo:** Via della Baviera, 21, 60020 Polverigi AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-timeout-polverigi-bed-and-breakfast-cin-it04-polverigi
- **sito:** https://bb-timeout.it/
- **Google Maps:** https://maps.google.com/?cid=8576111499434187858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-timeout-polverigi-bed-and-breakfast-cin-it04-polverigi.it.html

### 8. B&B Villa LeMarche
- **id:** `c34f473d-7893-4953-b410-17ce736523e5`
- **source:** onboarding
- **slug:** `b-b-villa-lemarche-polverigi`
- **città:** Polverigi
- **indirizzo:** Via Mulino di S. Filippo, 22, 60020 Polverigi AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-lemarche-polverigi
- **sito:** http://www.bblemarche.com/
- **Google Maps:** https://maps.google.com/?cid=8856085170263080542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-lemarche-polverigi.it.html

### 9. Hotel duranti
- **id:** `e63c3d5e-9415-4cdf-8a66-e9dad2e84a2a`
- **source:** onboarding
- **slug:** `hotel-duranti-polverigi`
- **città:** Polverigi
- **indirizzo:** Via S. Giovanni, 10, 60020 Polverigi AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-duranti-polverigi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15037730072991102764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-duranti-polverigi.it.html

### 10. Agriturismo La Chabranda
- **id:** `926eca9f-ba21-4613-b380-698470be8cd1`
- **source:** onboarding
- **slug:** `agriturismo-la-chabranda-pomaretto`
- **città:** Pomaretto
- **indirizzo:** Via Long Erminio, 28, 10063 Pomaretto TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-chabranda-pomaretto
- **sito:** http://www.agriturismolachabranda.it/
- **Google Maps:** https://maps.google.com/?cid=589190998088789451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-chabranda-pomaretto.it.html

### 11. Hotel Ristorante Chiabriera
- **id:** `81586d00-73b8-413b-9445-7600eb46b0a8`
- **source:** onboarding
- **slug:** `hotel-ristorante-chiabriera-pomaretto`
- **città:** Pomaretto
- **indirizzo:** Borgo Chiabriera, 2, 10063 Pomaretto TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-chiabriera-pomaretto
- **sito:** http://www.hotelchiabriera.it/
- **Google Maps:** https://maps.google.com/?cid=17124222930841177479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-chiabriera-pomaretto.it.html

### 12. Antica Casa Santa Maria Giardino
- **id:** `5d4c1abb-a4df-4438-8c80-cb9cbaf74e94`
- **source:** onboarding
- **slug:** `antica-casa-santa-maria-giardino-pomaro-monferrato`
- **città:** Pomaro Monferrato
- **indirizzo:** Str. Monte Valenza, 6, 15040 Pomaro Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-casa-santa-maria-giardino-pomaro-monferrato
- **sito:** https://www.booking.com/hotel/it/antica-casa-santa-maria-pomaro-monferrato.it.html
- **Google Maps:** https://maps.google.com/?cid=8643234397013079792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-casa-santa-maria-giardino-pomaro-monferrato.it.html

### 13. Bed and Breakfast La finestra sul cortile
- **id:** `3897b2bc-5f05-41b8-b4aa-5d9e9a8afb08`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-finestra-sul-cortile-pomezia`
- **città:** Pomezia
- **indirizzo:** Via delle Gaggie, 14, 00071 Pomezia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-finestra-sul-cortile-pomezia
- **sito:** http://www.finestrasulcortile.it/
- **Google Maps:** https://maps.google.com/?cid=14537543352929325682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-finestra-sul-cortile-pomezia.it.html

### 14. Hotel Facioni
- **id:** `6f54c476-34da-4482-a1d7-1472cf85238c`
- **source:** onboarding
- **slug:** `hotel-facioni-pomezia`
- **città:** Pomezia
- **indirizzo:** Via Palladio Rutilio, 9, 00071 Pomezia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-facioni-pomezia
- **sito:** http://www.hotelfacionipomezia.com/
- **Google Maps:** https://maps.google.com/?cid=16217857060205777823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-facioni-pomezia.it.html

### 15. Hotel Palace 2000
- **id:** `73e89593-e020-4eba-a8ad-5f3468e8811b`
- **source:** onboarding
- **slug:** `hotel-palace-2000-pomezia`
- **città:** Pomezia
- **indirizzo:** Via Campobello, 37, 00040 Pomezia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-2000-pomezia
- **sito:** http://www.hotelpalace2000pomezia.com/
- **Google Maps:** https://maps.google.com/?cid=1619570896626793963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-2000-pomezia.it.html

### 16. SHG Hotel Antonella
- **id:** `76fe5206-f8f1-444f-ac2e-5721cfff4755`
- **source:** onboarding
- **slug:** `shg-hotel-antonella-pomezia`
- **città:** Pomezia
- **indirizzo:** Via Pontina, km 28, 00071 Pomezia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/shg-hotel-antonella-pomezia
- **sito:** https://www.shghotelantonella.com/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=3884616965839852394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/shg-hotel-antonella-pomezia.it.html

### 17. Hotel Buona Luna
- **id:** `e1632b61-4cb9-45bc-95cd-bbabc6017cd3`
- **source:** onboarding
- **slug:** `hotel-buona-luna-pomigliano-d-arco`
- **città:** Pomigliano d'Arco
- **indirizzo:** vico Marisa bellisario, 4/6, 80038 Pomigliano d'Arco NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-buona-luna-pomigliano-d-arco
- **sito:** https://l.instagram.com/?u=http%3A%2F%2Fhotelbuonaluna.business.site%2F%3Ffbclid%3DIwAR0pA3u0so3NF1eqw8bRWBpdXSv2o5SrGB8ZVhplDKlRe3r-6YKSQg4XI-M&e=AT3Www-AsAWZW2DQWhK_4gm5fYnHtQzOEbwRnoKukAZe2aJsx_YJeW_Ow8zmr8jGFwI_fHrSvAKlKBYu9mLL5vbwfSUgThHFXc9byg
- **Google Maps:** https://maps.google.com/?cid=13913129129561815098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-buona-luna-pomigliano-d-arco.it.html

### 18. Pietrabianca Resort
- **id:** `9a508406-b45a-4f3b-9617-a6d1414b8f2c`
- **source:** onboarding
- **slug:** `pietrabianca-resort-pomigliano-d-arco`
- **città:** Pomigliano d'Arco
- **indirizzo:** Via Pratola, 80, 80038 Pomigliano d'Arco NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pietrabianca-resort-pomigliano-d-arco
- **sito:** https://www.resortpietrabianca.it/
- **Google Maps:** https://maps.google.com/?cid=15715113226713403569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pietrabianca-resort-pomigliano-d-arco.it.html

### 19. B&B Pompeii Luxury
- **id:** `29cb2b5a-aa38-4b39-a9b3-18f00a278a6e`
- **source:** onboarding
- **slug:** `b-b-pompeii-luxury-pompei`
- **città:** Pompei
- **indirizzo:** Viale Unità d'Italia, 3/4 piano, 80045 Pompei NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pompeii-luxury-pompei
- **sito:** https://www.bbpompeiiluxury.it/
- **Google Maps:** https://maps.google.com/?cid=8971075902196489667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pompeii-luxury-pompei.it.html

### 20. Bosco De' Medici Hotel & Resort
- **id:** `f0121eee-35a6-4880-863a-5ff04cf48dc9`
- **source:** onboarding
- **slug:** `bosco-de-medici-hotel-resort-pompei`
- **città:** Pompei
- **indirizzo:** Via Antonio Segni, 43, 80045 Pompei NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bosco-de-medici-hotel-resort-pompei
- **sito:** http://www.boscodemedici.it/resort
- **Google Maps:** https://maps.google.com/?cid=17042189006167517428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bosco-de-medici-hotel-resort-pompei.it.html

### 21. Hotel Ristorante Amitrano
- **id:** `3351b90b-c843-45a8-ae3b-8e5785e23794`
- **source:** onboarding
- **slug:** `hotel-ristorante-amitrano-pompei`
- **città:** Pompei
- **indirizzo:** Via Lepanto, 97, 80045 Pompei NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-amitrano-pompei
- **sito:** https://www.hotelscheck-in.com/hotelamitranonapoli/it/
- **Google Maps:** https://maps.google.com/?cid=11881062214529630640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-amitrano-pompei.it.html

### 22. Pompei Valley Boutique Hotel
- **id:** `2bf27395-c7e7-4449-b928-2ad64dbe5e38`
- **source:** onboarding
- **slug:** `pompei-valley-boutique-hotel-pompei`
- **città:** Pompei
- **indirizzo:** Via Fossa di Valle, 29, 80045 Pompei NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pompei-valley-boutique-hotel-pompei
- **sito:** http://www.albergopompeivalley.it/
- **Google Maps:** https://maps.google.com/?cid=15800327698768860829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pompei-valley-boutique-hotel-pompei.it.html

### 23. Relais Country House Pompei Apartments
- **id:** `6542d1b6-e579-4324-8fb5-ca878d7b0a20`
- **source:** onboarding
- **slug:** `relais-country-house-pompei-apartments-pompei`
- **città:** Pompei
- **indirizzo:** Trav, Tv.Andolfi, 15, 80045 Pompei NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-country-house-pompei-apartments-pompei
- **sito:** http://www.pompeiiapartments.com/
- **Google Maps:** https://maps.google.com/?cid=645152674340113518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-country-house-pompei-apartments-pompei.it.html

### 24. Villa Porpora
- **id:** `d73865bb-e064-4d11-b308-6207704988ca`
- **source:** onboarding
- **slug:** `villa-porpora-pompei`
- **città:** Pompei
- **indirizzo:** Tv.Andolfi, 25, 80045 Pompei NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-porpora-pompei
- **sito:** https://villaporporapompei.it/
- **Google Maps:** https://maps.google.com/?cid=3429890526321636841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-porpora-pompei.it.html

### 25. Vitiello Maria's home
- **id:** `94e23990-2a88-4433-b1f8-c4d5d6f3feef`
- **source:** onboarding
- **slug:** `vitiello-maria-s-home-pompei`
- **città:** Pompei
- **indirizzo:** Via Nolana, 455, 80045 Pompei NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vitiello-maria-s-home-pompei
- **sito:** https://casapompei.wixsite.com/pompei
- **Google Maps:** https://maps.google.com/?cid=894142133999565394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vitiello-maria-s-home-pompei.it.html

### 26. Bed And Breakfast Catherina
- **id:** `48f8c2c0-247e-4e96-b85e-dae15ab9fcdc`
- **source:** onboarding
- **slug:** `bed-and-breakfast-catherina-ponsacco`
- **città:** Ponsacco
- **indirizzo:** Via Raffaello Sanzio, 64, 56038 Ponsacco PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-catherina-ponsacco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4338411255955078558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-catherina-ponsacco.it.html

### 27. Casolare isabella
- **id:** `f8fb869d-8761-4b3b-b308-f8426561247d`
- **source:** onboarding
- **slug:** `casolare-isabella-ponsacco`
- **città:** Ponsacco
- **indirizzo:** Via Valdera Capannoli, 204, 56038 Ponsacco PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casolare-isabella-ponsacco
- **sito:** https://ical.booking.com/v1/export?t=d3fa37f9-3d65-4b88-980a-462dbd8319aa
- **Google Maps:** https://maps.google.com/?cid=10564354572159732915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casolare-isabella-ponsacco.it.html

### 28. Villa Casanova
- **id:** `2e8491b0-fcfd-4815-a2b0-d9449c57a42b`
- **source:** onboarding
- **slug:** `villa-casanova-ponsacco`
- **città:** Ponsacco
- **indirizzo:** Via Camugliano, 18, 56038 Ponsacco PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-casanova-ponsacco
- **sito:** http://www.camugliano.com/
- **Google Maps:** https://maps.google.com/?cid=6404372988451738201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-casanova-ponsacco.it.html

### 29. Albergo Ristorante Bergagna
- **id:** `5948615f-ef48-4c5d-bf2a-b9136b182bb4`
- **source:** onboarding
- **slug:** `albergo-ristorante-bergagna-pont-canavese`
- **città:** Pont Canavese
- **indirizzo:** V. Guglielmo Marconi, 19, 10085 Pont Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-bergagna-pont-canavese
- **sito:** https://staidhotel.com/albergo-bergagna-pont-canavese-italy
- **Google Maps:** https://maps.google.com/?cid=11250528851794172320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-bergagna-pont-canavese.it.html

### 30. B&B Al Castel
- **id:** `4f7ec84e-5080-4dc6-bae0-a9f678d0a4a4`
- **source:** onboarding
- **slug:** `b-b-al-castel-carema`
- **città:** Pont-Saint-Martin
- **indirizzo:** Via Castello, 8, 11026 Pont-Saint-Martin AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-castel-carema
- **sito:** http://www.alcastel.it/
- **Google Maps:** https://maps.google.com/?cid=1488842183119057620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-castel-carema.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

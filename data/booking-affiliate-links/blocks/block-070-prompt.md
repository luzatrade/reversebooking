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

## Batch 070 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ristorante Casalta
- **id:** `c32d9fa3-062c-4651-9208-f7648b9bb581`
- **source:** onboarding
- **slug:** `hotel-ristorante-casalta-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Calnova, 170, 30020 Noventa di Piave VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-casalta-annone-veneto
- **sito:** http://www.hotelcasalta.eu/
- **Google Maps:** https://maps.google.com/?cid=11695850918553179264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-casalta-annone-veneto.it.html

### 2. Hotel Ristorante da Gigi
- **id:** `a53d7964-2eaf-457a-9e33-7acd777b31e4`
- **source:** onboarding
- **slug:** `hotel-ristorante-da-gigi-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Fosson, 30, 30029 San Stino di Livenza VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-da-gigi-annone-veneto
- **sito:** https://www.hoteldagigi.it/it/
- **Google Maps:** https://maps.google.com/?cid=9127352031135924285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-da-gigi-annone-veneto.it.html

### 3. Hotel Ristorante Villa Monica
- **id:** `b0a10737-8ac2-4415-b3c5-a5908bd3a63c`
- **source:** onboarding
- **slug:** `hotel-ristorante-villa-monica-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Angelo Dino de Carli, 26, 33080 Prata di Pordenone PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-villa-monica-annone-veneto
- **sito:** https://www.hotelvillamonica.com/
- **Google Maps:** https://maps.google.com/?cid=3227895427073732499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-villa-monica-annone-veneto.it.html

### 4. Il Cecchini Hotel
- **id:** `4ad6f0db-d836-4c9e-a997-c2843c4c8541`
- **source:** onboarding
- **slug:** `il-cecchini-hotel-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Sant' Antonio, 9, 33087 Pasiano di Pordenone PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cecchini-hotel-annone-veneto
- **sito:** http://www.ilcecchini.it/
- **Google Maps:** https://maps.google.com/?cid=10675172581746031440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cecchini-hotel-annone-veneto.it.html

### 5. Omnia Hotel
- **id:** `4e807c47-3080-4a7a-87c4-e0945ffa5721`
- **source:** onboarding
- **slug:** `omnia-hotel-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Rialto, 1, 30020 Noventa di Piave VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/omnia-hotel-annone-veneto
- **sito:** https://omniahotel.com/?utm_source=google&utm_medium=mybusiness&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=17971143120733814338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/omnia-hotel-annone-veneto.it.html

### 6. Palazzo Paradiso Hotel
- **id:** `89c5e425-d6ba-4a33-8ed2-95c90e58de10`
- **source:** onboarding
- **slug:** `palazzo-paradiso-hotel-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Piazza Umberto I, 39, 31040 Meduna di Livenza TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-paradiso-hotel-annone-veneto
- **sito:** https://www.palazzoparadiso.it/
- **Google Maps:** https://maps.google.com/?cid=8815895595246395504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-paradiso-hotel-annone-veneto.it.html

### 7. Park Hotel Villa Leon d'Oro
- **id:** `62c65b82-17c3-4f91-9367-28e0bf958ccf`
- **source:** onboarding
- **slug:** `park-hotel-villa-leon-d-oro-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Romanziol, 5/7, 30020 Venezia - Noventa di Piave VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-villa-leon-d-oro-annone-veneto
- **sito:** http://www.leondorohotel.com/
- **Google Maps:** https://maps.google.com/?cid=8050952588392103882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-villa-leon-d-oro-annone-veneto.it.html

### 8. Villa Foscarini Cornaro
- **id:** `22b74bd6-1342-4f9f-a2ac-fceee9755f12`
- **source:** onboarding
- **slug:** `villa-foscarini-cornaro-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Palazzi, 10, 31040 Gorgo al Monticano TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-foscarini-cornaro-annone-veneto
- **sito:** https://www.villafoscarinicornaro.net/
- **Google Maps:** https://maps.google.com/?cid=11594302308836157815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-foscarini-cornaro-annone-veneto.it.html

### 9. Hotel Ristorante Antica Marina
- **id:** `4e7c04a6-d2ec-416f-9ca9-e7ee00952648`
- **source:** onboarding
- **slug:** `hotel-ristorante-antica-marina-anoia`
- **città:** Anoia
- **indirizzo:** Corso Giuseppe Garibaldi, 9, 89844 Nicotera Marina VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-antica-marina-anoia
- **sito:** https://www.anticamarina.com/
- **Google Maps:** https://maps.google.com/?cid=6014879107495175178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-antica-marina-anoia.it.html

### 10. Bes Hotel La Muratella
- **id:** `377569f2-f79b-4fc0-8f05-860be65c3c44`
- **source:** onboarding
- **slug:** `bes-hotel-la-muratella-antegnate`
- **città:** Antegnate
- **indirizzo:** Via del Cassinello, 1, 24055 Cologno al Serio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bes-hotel-la-muratella-antegnate
- **sito:** https://besgroup.it/
- **Google Maps:** https://maps.google.com/?cid=3163629076426637516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bes-hotel-la-muratella-antegnate.it.html

### 11. Giuly’s Home
- **id:** `7ca0f221-2b99-4e7e-8e1d-112a0204045c`
- **source:** onboarding
- **slug:** `giuly-s-home-antegnate`
- **città:** Antegnate
- **indirizzo:** Via E. Schivardi, 42, 24058 Romano di Lombardia BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giuly-s-home-antegnate
- **sito:** https://giulyshome.it/
- **Google Maps:** https://maps.google.com/?cid=18218757481084451612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giuly-s-home-antegnate.it.html

### 12. Hotel Mariet
- **id:** `f65d6e16-d1eb-4db8-974b-f98f5c8f4a72`
- **source:** onboarding
- **slug:** `hotel-mariet-antegnate`
- **città:** Antegnate
- **indirizzo:** Piazza M. D. Antonio Locatelli, 20, 24058 Romano di Lombardia BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mariet-antegnate
- **sito:** https://www.hotelmariet.it/
- **Google Maps:** https://maps.google.com/?cid=123654457842074535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mariet-antegnate.it.html

### 13. Hotel Verri
- **id:** `283745db-a067-4b8c-8b98-d8b1606cd50c`
- **source:** onboarding
- **slug:** `hotel-verri-antegnate`
- **città:** Antegnate
- **indirizzo:** Via Beata Vergine, 4, 24040 Misano di Gera d'Adda BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-verri-antegnate
- **sito:** https://s-hotels.it/s-hotel-verri/
- **Google Maps:** https://maps.google.com/?cid=14455145197706686483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-verri-antegnate.it.html

### 14. OSTELLO MOLINO DI BASSO
- **id:** `4ecd0a73-1f70-4d51-b927-58dbec4ca99e`
- **source:** onboarding
- **slug:** `ostello-molino-di-basso-antegnate`
- **città:** Antegnate
- **indirizzo:** Via Madonna di Loreto Località, 24050 Molino Di Basso BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-molino-di-basso-antegnate
- **sito:** https://www.hotelsitalic.com/ostello-molino-di-basso/
- **Google Maps:** https://maps.google.com/?cid=6469378317828529432&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-molino-di-basso-antegnate.it.html

### 15. Ristorante - Hotel La Conchiglia
- **id:** `e5875c90-a67d-4e39-a384-854ef9c515ff`
- **source:** onboarding
- **slug:** `ristorante-hotel-la-conchiglia-antegnate`
- **città:** Antegnate
- **indirizzo:** Via del Commercio, 2, 24058 Romano di Lombardia BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-la-conchiglia-antegnate
- **sito:** https://booking.slope.it/e938b341-e293-4d93-9cce-8eb46c5ad62a
- **Google Maps:** https://maps.google.com/?cid=6535456681340265840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-la-conchiglia-antegnate.it.html

### 16. Albergo Pensione Serenetta
- **id:** `d430c077-c83b-4883-9534-4adfd4f6cc9b`
- **source:** onboarding
- **slug:** `albergo-pensione-serenetta-anterivo-altrei`
- **città:** Anterivo/Altrei
- **indirizzo:** Via Mercato, 22, 38099 Ville di Fiemme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-pensione-serenetta-anterivo-altrei
- **sito:** https://www.pensioneserenetta.it/
- **Google Maps:** https://maps.google.com/?cid=5090401746991662954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-pensione-serenetta-anterivo-altrei.it.html

### 17. Hotel Italia
- **id:** `02abb0c7-3003-467e-9fd7-1f3e8a868ac2`
- **source:** onboarding
- **slug:** `hotel-italia-anterivo-altrei`
- **città:** Anterivo/Altrei
- **indirizzo:** Via Segherie, 80, 38030 Castello di Fiemme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-anterivo-altrei
- **sito:** http://www.hotelitalia-dolomiti.com/
- **Google Maps:** https://maps.google.com/?cid=10829518273931821102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-anterivo-altrei.it.html

### 18. Hotel Langeshof
- **id:** `7fcc2a0c-ec9c-4620-921d-f7d720e8e41e`
- **source:** onboarding
- **slug:** `hotel-langeshof-anterivo-altrei`
- **città:** Anterivo/Altrei
- **indirizzo:** Via Katharina Lanz, 3, 39040 Anterivo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-langeshof-anterivo-altrei
- **sito:** https://www.langeshof.com/
- **Google Maps:** https://maps.google.com/?cid=15757104681309060601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-langeshof-anterivo-altrei.it.html

### 19. Hotel Latemar - Dolomites Living - Val di Fiemme
- **id:** `f1cb547a-7548-4546-9a3d-83bd2ce2494c`
- **source:** onboarding
- **slug:** `hotel-latemar-dolomites-living-val-di-fiemme-anterivo-altrei`
- **città:** Anterivo/Altrei
- **indirizzo:** Via Latemar, 16, 38030 Castello di Fiemme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-latemar-dolomites-living-val-di-fiemme-anterivo-altrei
- **sito:** http://www.latemar-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=7420227865237458771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-latemar-dolomites-living-val-di-fiemme-anterivo-altrei.it.html

### 20. Hotel Schönwies
- **id:** `920221f0-8306-45e7-8377-ae434f4f34eb`
- **source:** onboarding
- **slug:** `hotel-schonwies-anterivo-altrei`
- **città:** Anterivo/Altrei
- **indirizzo:** Via Principale, 19, 39040 Trodena nel parco naturale BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-schonwies-anterivo-altrei
- **sito:** https://www.schoenwies.it/
- **Google Maps:** https://maps.google.com/?cid=17761800989005124149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-schonwies-anterivo-altrei.it.html

### 21. Hotel Schwarzhorn
- **id:** `ac482884-a966-4428-9f80-6e342a21abb6`
- **source:** onboarding
- **slug:** `hotel-schwarzhorn-anterivo-altrei`
- **città:** Anterivo/Altrei
- **indirizzo:** Oclini, 2, 39040 Aldino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-schwarzhorn-anterivo-altrei
- **sito:** http://www.schwarzhorn.com/
- **Google Maps:** https://maps.google.com/?cid=4524217077152722412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-schwarzhorn-anterivo-altrei.it.html

### 22. Locanda Alpina Dorfner
- **id:** `d1f4a750-8c71-467d-babd-45621f4e0401`
- **source:** onboarding
- **slug:** `locanda-alpina-dorfner-anterivo-altrei`
- **città:** Anterivo/Altrei
- **indirizzo:** Casignano, 5, 39040 Montagna BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-alpina-dorfner-anterivo-altrei
- **sito:** http://www.dorfner.it/
- **Google Maps:** https://maps.google.com/?cid=17590898711910694610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-alpina-dorfner-anterivo-altrei.it.html

### 23. Manna Resort
- **id:** `b0677479-9ee4-4349-85f9-8df3b34277e4`
- **source:** onboarding
- **slug:** `manna-resort-anterivo-altrei`
- **città:** Anterivo/Altrei
- **indirizzo:** Doladizza, Vicolo Klamm, 3, 39040 Montagna BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/manna-resort-anterivo-altrei
- **sito:** https://www.mannaresort.it/
- **Google Maps:** https://maps.google.com/?cid=5400943570829262910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/manna-resort-anterivo-altrei.it.html

### 24. Naturhotel Waldheim
- **id:** `356a88c4-8ba9-49f6-acb2-82bc20acc338`
- **source:** onboarding
- **slug:** `naturhotel-waldheim-anterivo-altrei`
- **città:** Anterivo/Altrei
- **indirizzo:** Via Gottschalk, 5, 39040 Anterivo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/naturhotel-waldheim-anterivo-altrei
- **sito:** https://naturhotel-waldheim.com/it/anterivo-val-di-fiemme/
- **Google Maps:** https://maps.google.com/?cid=8465285497157951750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/naturhotel-waldheim-anterivo-altrei.it.html

### 25. Pensione Lochmann
- **id:** `d4440255-7f9d-436f-8eeb-444e6c120d0a`
- **source:** onboarding
- **slug:** `pensione-lochmann-anterivo-altrei`
- **città:** Anterivo/Altrei
- **indirizzo:** Frazione Guggal, 4, 39040 Anterivo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-lochmann-anterivo-altrei
- **sito:** http://www.pension-lochmann.it/
- **Google Maps:** https://maps.google.com/?cid=5641833258806703187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-lochmann-anterivo-altrei.it.html

### 26. Residence Zum Rössl | Appartamenti vacanze
- **id:** `e834e254-e276-4f91-a743-ddb886641804`
- **source:** onboarding
- **slug:** `residence-zum-rossl-appartamenti-vacanze-anterivo-altrei`
- **città:** Anterivo/Altrei
- **indirizzo:** Via Dottor Josef Noldin, 3, 39040 Anterivo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-zum-rossl-appartamenti-vacanze-anterivo-altrei
- **sito:** https://www.residencezumroessl.it/
- **Google Maps:** https://maps.google.com/?cid=15663129047639752242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-zum-rossl-appartamenti-vacanze-anterivo-altrei.it.html

### 27. Agriturismo Au Jardin Fleuri
- **id:** `f7b74e6e-ac1b-4ba8-bb29-bb8a241fab43`
- **source:** onboarding
- **slug:** `agriturismo-au-jardin-fleuri-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Frazione, Località Bourg, 7, 11020 Antey-Saint-André AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-au-jardin-fleuri-antey-saint-andr
- **sito:** http://aujardinfleuri.it/
- **Google Maps:** https://maps.google.com/?cid=1498787456120831308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-au-jardin-fleuri-antey-saint-andr.it.html

### 28. Albergo la Grolla, ristorante, pizzeria bar
- **id:** `b09d6857-91b1-4cc0-a5c6-992d8fd2d45d`
- **source:** onboarding
- **slug:** `albergo-la-grolla-ristorante-pizzeria-bar-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** frazione filey 41 frazione filey, Località Filey, 41A, 11020 Antey-Saint-André AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-grolla-ristorante-pizzeria-bar-antey-saint-andr
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17302276782187140260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-grolla-ristorante-pizzeria-bar-antey-saint-andr.it.html

### 29. Albergo Maison Tissiere
- **id:** `e3d27233-1f46-4961-b271-cdbccdc77b88`
- **source:** onboarding
- **slug:** `albergo-maison-tissiere-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Frazione Petit Antey, 9, Località Petit Antey, 9, 11020 Antey-Saint-André AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-maison-tissiere-antey-saint-andr
- **sito:** http://www.hoteltissiere.it/
- **Google Maps:** https://maps.google.com/?cid=1798918856297759855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-maison-tissiere-antey-saint-andr.it.html

### 30. B&B Miravalle
- **id:** `5ee6bc19-80ca-42b4-babc-4006d457257d`
- **source:** onboarding
- **slug:** `b-b-miravalle-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Località Lillaz, 1a, 11020 Antey-Saint-André AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-miravalle-antey-saint-andr
- **sito:** http://www.miravallecervino.it/
- **Google Maps:** https://maps.google.com/?cid=31058111095911676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-miravalle-antey-saint-andr.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

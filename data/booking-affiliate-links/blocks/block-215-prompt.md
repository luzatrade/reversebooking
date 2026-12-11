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

## Batch 215 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Fozia Ayurveda & Benessere
- **id:** `1396e4a2-06c7-4f39-a5c5-93e9695fc672`
- **source:** onboarding
- **slug:** `fozia-ayurveda-benessere-brescia`
- **città:** Brescia
- **indirizzo:** Via dell'Argine, 52, 25126 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fozia-ayurveda-benessere-brescia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15508923267316570315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fozia-ayurveda-benessere-brescia.it.html

### 2. Hotel Ai Ronchi - Ristorante e Parcheggio
- **id:** `1a381718-b24b-4b41-a939-8a9ac65c976f`
- **source:** onboarding
- **slug:** `hotel-ai-ronchi-ristorante-e-parcheggio-brescia`
- **città:** Brescia
- **indirizzo:** Viale della Bornata, 22, 25123 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ai-ronchi-ristorante-e-parcheggio-brescia
- **sito:** https://www.hotelairmbrescia.it/
- **Google Maps:** https://maps.google.com/?cid=15607403145888468433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ai-ronchi-ristorante-e-parcheggio-brescia.it.html

### 3. Hotel Antica Fonte
- **id:** `8beb937a-b56d-4783-b91c-0992d8e986cc`
- **source:** onboarding
- **slug:** `hotel-antica-fonte-brescia`
- **città:** Brescia
- **indirizzo:** Via Fornaci, 34, 25131 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antica-fonte-brescia
- **sito:** https://www.anticafonte.com/
- **Google Maps:** https://maps.google.com/?cid=3211165984007774519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antica-fonte-brescia.it.html

### 4. Hotel Battisti 31
- **id:** `7d057cdf-f5d3-47ee-a95b-12f1073d9f7c`
- **source:** onboarding
- **slug:** `hotel-battisti-31-brescia`
- **città:** Brescia
- **indirizzo:** Piazza Cesare Battisti, 31, 25128 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-battisti-31-brescia
- **sito:** https://www.hotelbattisti31.com/
- **Google Maps:** https://maps.google.com/?cid=5292621227097149669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-battisti-31-brescia.it.html

### 5. Hotel Colombera Rossa
- **id:** `3f7103ae-7b5e-4d57-81a7-4f22a92107be`
- **source:** onboarding
- **slug:** `hotel-colombera-rossa-brescia`
- **città:** Brescia
- **indirizzo:** Via S. Zeno, 197, 25124 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-colombera-rossa-brescia
- **sito:** https://www.colomberarossa.it/it/hotel-brescia
- **Google Maps:** https://maps.google.com/?cid=9484767656515923368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-colombera-rossa-brescia.it.html

### 6. Hotel Cristallo
- **id:** `761c16ef-0e78-415c-875f-12061ec77411`
- **source:** onboarding
- **slug:** `hotel-cristallo-brescia`
- **città:** Brescia
- **indirizzo:** Viale della Stazione, 12A, 25122 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristallo-brescia
- **sito:** http://www.hotelcristallobrescia.com/
- **Google Maps:** https://maps.google.com/?cid=11389878389414888603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristallo-brescia.it.html

### 7. Hotel Della Volta
- **id:** `e9e541b3-1c89-4b78-8723-2c68773828b6`
- **source:** onboarding
- **slug:** `hotel-della-volta-brescia`
- **città:** Brescia
- **indirizzo:** Via della Volta, 101, 25124 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-della-volta-brescia
- **sito:** http://www.hoteldellavolta.com/
- **Google Maps:** https://maps.google.com/?cid=17889806715970454218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-della-volta-brescia.it.html

### 8. Hotel Fiera di Brescia
- **id:** `b48932c6-4d61-4875-b3c9-6519ee44d8d5`
- **source:** onboarding
- **slug:** `hotel-fiera-di-brescia-brescia`
- **città:** Brescia
- **indirizzo:** Via Orzinuovi, 135/139, 25125 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fiera-di-brescia-brescia
- **sito:** https://www.hotelfieradibrescia.it/
- **Google Maps:** https://maps.google.com/?cid=14069596300819453960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fiera-di-brescia-brescia.it.html

### 9. Hotel Igea
- **id:** `8ea0d130-9d37-45ed-992f-29262555adff`
- **source:** onboarding
- **slug:** `hotel-igea-brescia`
- **città:** Brescia
- **indirizzo:** Viale della Stazione, 15, 25122 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-igea-brescia
- **sito:** http://www.hoteligea.net/
- **Google Maps:** https://maps.google.com/?cid=16765402218815560722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-igea-brescia.it.html

### 10. Hotel Impero
- **id:** `ecf2aabb-7edd-41b8-a249-1df2021c9a04`
- **source:** onboarding
- **slug:** `hotel-impero-brescia`
- **città:** Brescia
- **indirizzo:** Via Triumplina, 6, 25123 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-impero-brescia
- **sito:** http://www.hotelimpero.it/
- **Google Maps:** https://maps.google.com/?cid=9988145508149365352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-impero-brescia.it.html

### 11. Hotel Industria
- **id:** `c329fb96-140d-4cb3-a3e1-44814a776bec`
- **source:** onboarding
- **slug:** `hotel-industria-brescia`
- **città:** Brescia
- **indirizzo:** Via Orzinuovi, 58, 25125 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-industria-brescia
- **sito:** http://www.lavelabs.it/
- **Google Maps:** https://maps.google.com/?cid=8289482563460728537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-industria-brescia.it.html

### 12. Hotel Leonessa Brescia
- **id:** `4b50a0ed-9257-4ae8-ba19-7df5a3ad6114`
- **source:** onboarding
- **slug:** `hotel-leonessa-brescia-brescia`
- **città:** Brescia
- **indirizzo:** Via Sostegno, 7 A, 25124 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-leonessa-brescia-brescia
- **sito:** https://www.leonessahotel.com/
- **Google Maps:** https://maps.google.com/?cid=3263873443762973251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-leonessa-brescia-brescia.it.html

### 13. Hotel Master
- **id:** `15b0923e-7b9e-4afa-9fb6-ffac3d221710`
- **source:** onboarding
- **slug:** `hotel-master-brescia`
- **città:** Brescia
- **indirizzo:** Via Luigi Apollonio, 72, 25128 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-master-brescia
- **sito:** http://www.hotelmaster.net/
- **Google Maps:** https://maps.google.com/?cid=3970466555420362669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-master-brescia.it.html

### 14. Hotel Noce
- **id:** `370a0fc5-0de9-4e53-9348-d6cc286425ab`
- **source:** onboarding
- **slug:** `hotel-noce-brescia`
- **città:** Brescia
- **indirizzo:** Via dei Gelsi, 5, 25125 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-noce-brescia
- **sito:** http://www.hotelnoce.com/
- **Google Maps:** https://maps.google.com/?cid=10575383513765635921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-noce-brescia.it.html

### 15. Hotel PriMotel
- **id:** `3e07a996-f14b-4be0-a788-431990163e6a`
- **source:** onboarding
- **slug:** `hotel-primotel-brescia`
- **città:** Brescia
- **indirizzo:** Via Borgosatollo, 30, 25124 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-primotel-brescia
- **sito:** https://www.primotelbrescia.it/
- **Google Maps:** https://maps.google.com/?cid=11149884750638310934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-primotel-brescia.it.html

### 16. La casa di Daniele
- **id:** `d2a424a7-8001-47c5-b8f9-a0f1f35656ab`
- **source:** onboarding
- **slug:** `la-casa-di-daniele-brescia`
- **città:** Brescia
- **indirizzo:** Vicolo delle Stelle, 6, 25122 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-daniele-brescia
- **sito:** https://francescastraveltips.com/la-casa-di-daniele-italy
- **Google Maps:** https://maps.google.com/?cid=5755747553454289295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-daniele-brescia.it.html

### 17. La Casa di Olga
- **id:** `18cc1d63-4fb0-4e37-9abb-ed792020f437`
- **source:** onboarding
- **slug:** `la-casa-di-olga-brescia`
- **città:** Brescia
- **indirizzo:** Via Donatello, 269, 25124 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-olga-brescia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1637733358966979571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-olga-brescia.it.html

### 18. La Chiocciola di Moriana
- **id:** `1ba817c8-9085-48cd-9699-83c81f14acc6`
- **source:** onboarding
- **slug:** `la-chiocciola-di-moriana-brescia`
- **città:** Brescia
- **indirizzo:** Via Ancona, 48, 25125 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-chiocciola-di-moriana-brescia
- **sito:** http://www.lachioccioladimoriana.it/
- **Google Maps:** https://maps.google.com/?cid=5422641582332178466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-chiocciola-di-moriana-brescia.it.html

### 19. La Filanda
- **id:** `85306b8a-dab0-4fd6-9940-fdbffa8ec5c0`
- **source:** onboarding
- **slug:** `la-filanda-brescia`
- **città:** Brescia
- **indirizzo:** Vicolo delle Cossere, 6, 25122 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-filanda-brescia
- **sito:** http://www.lafilandadibrescia.it/
- **Google Maps:** https://maps.google.com/?cid=742136690110689472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-filanda-brescia.it.html

### 20. La Valle B&B
- **id:** `5c79a36b-fb67-42aa-99e4-eb285a4f95dc`
- **source:** onboarding
- **slug:** `la-valle-b-b-brescia`
- **città:** Brescia
- **indirizzo:** Via Ottaviano Montini, 119, 25133 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-valle-b-b-brescia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10308758646400272163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-valle-b-b-brescia.it.html

### 21. Le Camere Di Linda
- **id:** `44abe284-152a-4203-a10d-343938c5ab49`
- **source:** onboarding
- **slug:** `le-camere-di-linda-brescia`
- **città:** Brescia
- **indirizzo:** Via Pier Paolo Gorini, 6, 25123 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-di-linda-brescia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3462771933063897733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-di-linda-brescia.it.html

### 22. Le Muse Bed and Breakfast
- **id:** `ee352628-2ba7-499f-baa9-903d6b31a641`
- **source:** onboarding
- **slug:** `le-muse-bed-and-breakfast-brescia`
- **città:** Brescia
- **indirizzo:** Via dei Musei, 26, 25121 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-muse-bed-and-breakfast-brescia
- **sito:** https://www.lemusebrescia.it/
- **Google Maps:** https://maps.google.com/?cid=3306676646613998681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-muse-bed-and-breakfast-brescia.it.html

### 23. Locanda Delle Mercanzie
- **id:** `4ae75252-727f-4c44-ad03-ac90b6401286`
- **source:** onboarding
- **slug:** `locanda-delle-mercanzie-brescia`
- **città:** Brescia
- **indirizzo:** Corso Goffredo Mameli, 26, 25122 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-delle-mercanzie-brescia
- **sito:** https://www.locandadellemercanzie.com/
- **Google Maps:** https://maps.google.com/?cid=8287688360114109489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-delle-mercanzie-brescia.it.html

### 24. Mich&Letti
- **id:** `fde2c491-4140-4415-b3fa-d78e407a6276`
- **source:** onboarding
- **slug:** `mich-letti-brescia`
- **città:** Brescia
- **indirizzo:** Vicolo Lungo, 13, 25121 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mich-letti-brescia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1357208201364810626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mich-letti-brescia.it.html

### 25. Regal Hotel & Apartments
- **id:** `c238b690-4a40-4c79-8a0d-ef2ccb929800`
- **source:** onboarding
- **slug:** `regal-hotel-apartments-brescia`
- **città:** Brescia
- **indirizzo:** Viale Europa, 2/b, 25124 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/regal-hotel-apartments-brescia
- **sito:** http://www.regalhotel.it/
- **Google Maps:** https://maps.google.com/?cid=6860918312906739864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/regal-hotel-apartments-brescia.it.html

### 26. Sullivan Ristorante & Hotel
- **id:** `bc446fd5-afb2-4258-8c90-6b1b9650d03f`
- **source:** onboarding
- **slug:** `sullivan-ristorante-hotel-brescia`
- **città:** Brescia
- **indirizzo:** Via Statale 11, 135 Ponte San Marco di, 25011 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sullivan-ristorante-hotel-brescia
- **sito:** https://www.sullivanristorantehotel.it/
- **Google Maps:** https://maps.google.com/?cid=2397728935466660305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sullivan-ristorante-hotel-brescia.it.html

### 27. Villa Beatrice Bed&Breakfast
- **id:** `a5bd065c-a7cc-4d36-873a-02fbb2486d02`
- **source:** onboarding
- **slug:** `villa-beatrice-bed-breakfast-brescia`
- **città:** Brescia
- **indirizzo:** Via Val di Fiemme, 29, 25123 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-beatrice-bed-breakfast-brescia
- **sito:** https://villa-beatrice-bedbreakfast.bellaitalia.top/
- **Google Maps:** https://maps.google.com/?cid=9486875849973740304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-beatrice-bed-breakfast-brescia.it.html

### 28. Villa Noce - Guest House
- **id:** `5d169926-ffda-4539-97fb-be00aee02048`
- **source:** onboarding
- **slug:** `villa-noce-guest-house-brescia`
- **città:** Brescia
- **indirizzo:** Via della Seta, 14, 25125 Brescia BS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-noce-guest-house-brescia
- **sito:** http://www.villanoce.eu/
- **Google Maps:** https://maps.google.com/?cid=5804954988626656425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-noce-guest-house-brescia.it.html

### 29. Villa Valeria
- **id:** `c7ebec4c-f2ab-4437-802a-f724a6dc706c`
- **source:** onboarding
- **slug:** `villa-valeria-brescia`
- **città:** Brescia
- **indirizzo:** Via Massimo d'Azeglio, 16, 25128 Brescia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-valeria-brescia
- **sito:** http://www.villav.it/
- **Google Maps:** https://maps.google.com/?cid=11139275498671800988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-valeria-brescia.it.html

### 30. Agritur Malga Bordolona Trento – Agriturismo Trento, Punto Ristoro Trento, Prodotti Tipici Trento
- **id:** `277a3933-3c4a-4127-92af-e83a5df53ccb`
- **source:** onboarding
- **slug:** `agritur-malga-bordolona-trento-agriturismo-trent-bresimo`
- **città:** Bresimo
- **indirizzo:** Località Bresimo snc, 38020 Bresimo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-malga-bordolona-trento-agriturismo-trent-bresimo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10489050746360499362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-malga-bordolona-trento-agriturismo-trent-bresimo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

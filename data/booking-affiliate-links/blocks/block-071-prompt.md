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

## Batch 071 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. DalaiLama Village
- **id:** `dbe8c270-e0c2-45b9-a41f-d88287e58447`
- **source:** onboarding
- **slug:** `dalailama-village-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Località Promiod, 1B, 11024 Châtillon AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dalailama-village-antey-saint-andr
- **sito:** http://www.dalailamavillage.it/
- **Google Maps:** https://maps.google.com/?cid=13050659866009608904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dalailama-village-antey-saint-andr.it.html

### 2. Hotel des Roses
- **id:** `84cff40e-0f66-43aa-a057-a74dbb5ce4b5`
- **source:** onboarding
- **slug:** `hotel-des-roses-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Localita' Poutaz, 5, 11020 Antey-Saint-André AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-des-roses-antey-saint-andr
- **sito:** https://www.hoteldesroses.com/
- **Google Maps:** https://maps.google.com/?cid=15071422048195926010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-des-roses-antey-saint-andr.it.html

### 3. Hotel du Soleil
- **id:** `2208d75f-988b-429c-8b17-2fdcfcfc7418`
- **source:** onboarding
- **slug:** `hotel-du-soleil-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Piazza Frutaz, 30, 11020 Mongnod AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-du-soleil-antey-saint-andr
- **sito:** https://www.hotel-du-soleil.it/
- **Google Maps:** https://maps.google.com/?cid=14132331487068358713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-du-soleil-antey-saint-andr.it.html

### 4. Hotel Filey
- **id:** `b9afbd1e-bbdb-440f-a04f-575557802320`
- **source:** onboarding
- **slug:** `hotel-filey-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Località Filey, 4, 11020 Antey-Saint-André AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-filey-antey-saint-andr
- **sito:** http://www.hotelfiley.com/
- **Google Maps:** https://maps.google.com/?cid=7089906133683622339&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-filey-antey-saint-andr.it.html

### 5. La Gran Becca Residence
- **id:** `fdd0f2b6-2a4a-4a76-94ce-301e76c4f0c7`
- **source:** onboarding
- **slug:** `la-gran-becca-residence-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Loc, Località Champagne, 20, 11020 Antey-Saint-André AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-gran-becca-residence-antey-saint-andr
- **sito:** http://lagranbeccacervinia.it/search
- **Google Maps:** https://maps.google.com/?cid=13382761060338864747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-gran-becca-residence-antey-saint-andr.it.html

### 6. Lo Barba
- **id:** `0c90f43c-6ccb-4622-aad9-85d6463fecbd`
- **source:** onboarding
- **slug:** `lo-barba-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Località Lillaz, 8, 11020 Antey-Saint-André AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-barba-antey-saint-andr
- **sito:** http://www.lobarba.it/
- **Google Maps:** https://maps.google.com/?cid=14042481173135181855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-barba-antey-saint-andr.it.html

### 7. Maison du Tatà
- **id:** `b7bab521-6e3d-46ba-91c5-bba94dc75d62`
- **source:** onboarding
- **slug:** `maison-du-tata-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Località Ruvère, 22, 11020 Antey-Saint-André AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-du-tata-antey-saint-andr
- **sito:** https://maisondutata.it/
- **Google Maps:** https://maps.google.com/?cid=13110039223048513779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-du-tata-antey-saint-andr.it.html

### 8. Pensione Monte Cervino
- **id:** `273cbb5c-187d-461e-b286-79fda739efab`
- **source:** onboarding
- **slug:** `pensione-monte-cervino-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Località Ruvère, 3, 11020 Antey-Saint-André AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-monte-cervino-antey-saint-andr
- **sito:** https://www.pensionemontecervino.it/
- **Google Maps:** https://maps.google.com/?cid=12107246753577296460&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-monte-cervino-antey-saint-andr.it.html

### 9. Relais du Foyer
- **id:** `563d5e1d-b7ef-47e1-a44e-3f44725585aa`
- **source:** onboarding
- **slug:** `relais-du-foyer-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Località Panorama, 37, 11024 Châtillon AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-du-foyer-antey-saint-andr
- **sito:** http://www.relaisdufoyer.it/
- **Google Maps:** https://maps.google.com/?cid=3578587107919904013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-du-foyer-antey-saint-andr.it.html

### 10. Residence Beau Séjour
- **id:** `275d2284-1b60-43cf-9a69-95b1938527fc`
- **source:** onboarding
- **slug:** `residence-beau-sejour-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Località Champagne, 25, 11020 Antey-Saint-André AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-beau-sejour-antey-saint-andr
- **sito:** http://www.bsej.com/
- **Google Maps:** https://maps.google.com/?cid=16375449495650797113&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-beau-sejour-antey-saint-andr.it.html

### 11. Residence Bellevue
- **id:** `fab6f6d7-4899-48bb-ab6e-6f23ab866fde`
- **source:** onboarding
- **slug:** `residence-bellevue-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Località Fiernaz, 27, 11020 Fiernaz AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-bellevue-antey-saint-andr
- **sito:** http://www.residencebellevue.net/
- **Google Maps:** https://maps.google.com/?cid=6692494395890958071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-bellevue-antey-saint-andr.it.html

### 12. Residence Covalou
- **id:** `f9ccdabd-3065-4602-afa7-d044b198bb14`
- **source:** onboarding
- **slug:** `residence-covalou-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Località Covalou, SR 46 della Valtournenche, 11020 Antey-Saint-Andrè AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-covalou-antey-saint-andr
- **sito:** http://www.residencecovalou.com/
- **Google Maps:** https://maps.google.com/?cid=9136605015340916209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-covalou-antey-saint-andr.it.html

### 13. Villaggio Turistico Camping Cervino
- **id:** `4ae061b0-28e7-4bfb-9abc-c96994b57aaa`
- **source:** onboarding
- **slug:** `villaggio-turistico-camping-cervino-antey-saint-andr`
- **città:** Antey-Saint-André
- **indirizzo:** Località Nuarsaz, 26, 11020 Antey-Saint-André AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-turistico-camping-cervino-antey-saint-andr
- **sito:** http://www.campingcervino.com/
- **Google Maps:** https://maps.google.com/?cid=14598885882312237658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-turistico-camping-cervino-antey-saint-andr.it.html

### 14. Antico Tralcio Bed and Breakfast e Home Restaurant
- **id:** `27064d8d-902b-429b-8ffc-582178894a0f`
- **source:** onboarding
- **slug:** `antico-tralcio-bed-and-breakfast-e-home-restaura-antignano`
- **città:** Antignano
- **indirizzo:** Via Malabaila, 1, 14010 Antignano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-tralcio-bed-and-breakfast-e-home-restaura-antignano
- **sito:** http://www.anticotralcio.it/
- **Google Maps:** https://maps.google.com/?cid=8487289596510044411&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-tralcio-bed-and-breakfast-e-home-restaura-antignano.it.html

### 15. Ca' Nadin
- **id:** `fabb27e6-51cf-425c-84df-e4057d950476`
- **source:** onboarding
- **slug:** `ca-nadin-antignano`
- **città:** Antignano
- **indirizzo:** Frazione Gorzano, 11, 14015 Gorzano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-nadin-antignano
- **sito:** http://www.agriturismocanadin.it/
- **Google Maps:** https://maps.google.com/?cid=635841237030351608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-nadin-antignano.it.html

### 16. Hotel&SPA Stella delle Langhe
- **id:** `dbe4b64d-cd47-4c73-8643-c2c4bb76e839`
- **source:** onboarding
- **slug:** `hotel-spa-stella-delle-langhe-antignano`
- **città:** Antignano
- **indirizzo:** Via Giuseppe Romita, 8a, 12040 Canove CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-spa-stella-delle-langhe-antignano
- **sito:** http://www.stelladellelanghe.com/
- **Google Maps:** https://maps.google.com/?cid=3344916076524215962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-spa-stella-delle-langhe-antignano.it.html

### 17. La Valle Bed and breakfast Asti
- **id:** `cece268e-ff1c-47ae-acce-27a1d6b611bc`
- **source:** onboarding
- **slug:** `la-valle-bed-and-breakfast-asti-antignano`
- **città:** Antignano
- **indirizzo:** Strada Lascaris, FRAZIONE, 61/62, 14100 Valleandona AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-valle-bed-and-breakfast-asti-antignano
- **sito:** http://www.bedandbreakfastlavalle.asti.it/
- **Google Maps:** https://maps.google.com/?cid=12548858086643103810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-valle-bed-and-breakfast-asti-antignano.it.html

### 18. Moonfrà
- **id:** `e73deb5f-5217-437b-bc44-3b9c40e533d0`
- **source:** onboarding
- **slug:** `moonfra-antignano`
- **città:** Antignano
- **indirizzo:** Via Malabaila, 8, 14010 Antignano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/moonfra-antignano
- **sito:** http://www.moonfra.it/
- **Google Maps:** https://maps.google.com/?cid=17904764652576160984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/moonfra-antignano.it.html

### 19. Stanza di 'Nonna Giovanna'
- **id:** `3aab4ef6-871b-44ba-9a87-ac4d757fff8d`
- **source:** onboarding
- **slug:** `stanza-di-nonna-giovanna-antignano`
- **città:** Antignano
- **indirizzo:** d'Asti, Strada Morgnano, 1, 14010 Morgnano AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stanza-di-nonna-giovanna-antignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11345974192040966389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stanza-di-nonna-giovanna-antignano.it.html

### 20. Agriturismo Pilato - Antillo
- **id:** `d618ec90-e1bc-476c-8970-2e3e54bdb40d`
- **source:** onboarding
- **slug:** `agriturismo-pilato-antillo-antillo`
- **città:** Antillo
- **indirizzo:** Contrada Pilato, 98030 Antillo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pilato-antillo-antillo
- **sito:** https://agriturismo-pilato-antillo.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=15044347406403790612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pilato-antillo-antillo.it.html

### 21. B&B La Dolce Mela
- **id:** `e4324bf7-3850-4b51-9016-d1b36bc33f16`
- **source:** onboarding
- **slug:** `b-b-la-dolce-mela-antillo`
- **città:** Antillo
- **indirizzo:** Via Manganelli, 3, 98034 Francavilla di Sicilia ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-dolce-mela-antillo
- **sito:** https://hotel-details.eu/b-amp-b-la-dolce-mela-italy
- **Google Maps:** https://maps.google.com/?cid=10433890772421370741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-dolce-mela-antillo.it.html

### 22. B&B Quattro Torri
- **id:** `69e6d344-4c68-41ff-a8ce-e92dc66911bd`
- **source:** onboarding
- **slug:** `b-b-quattro-torri-antillo`
- **città:** Antillo
- **indirizzo:** Via Regina Margherita, 338, 98028 Santa Teresa di Riva ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-quattro-torri-antillo
- **sito:** http://www.bbquattrotorri.com/
- **Google Maps:** https://maps.google.com/?cid=14579197526058094012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-quattro-torri-antillo.it.html

### 23. Hotel Agostiniana
- **id:** `b08a0e63-a181-4b7f-8bac-7849bf468524`
- **source:** onboarding
- **slug:** `hotel-agostiniana-antillo`
- **città:** Antillo
- **indirizzo:** Via Alcide de Gasperi, 98030 Forza d'Agrò ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-agostiniana-antillo
- **sito:** https://www.agostinianahotel.it/
- **Google Maps:** https://maps.google.com/?cid=9060494258581040617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-agostiniana-antillo.it.html

### 24. VERDE MARE
- **id:** `4dcd0005-c905-4fe3-bdd5-21944b634bcd`
- **source:** onboarding
- **slug:** `verde-mare-antillo`
- **città:** Antillo
- **indirizzo:** Via F. Crispi, n° 70, 98028 Santa Teresa di Riva ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/verde-mare-antillo
- **sito:** https://beb.it/verdemaresantateresa
- **Google Maps:** https://maps.google.com/?cid=16821900983898354222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/verde-mare-antillo.it.html

### 25. Il Giardino degli Aranci
- **id:** `34fb81ba-6ec9-4b8f-bd08-749032b21919`
- **source:** onboarding
- **slug:** `il-giardino-degli-aranci-antonimina`
- **città:** Antonimina
- **indirizzo:** Via Regina Margherita, 9, 89040 Antonimina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-degli-aranci-antonimina
- **sito:** http://www.ilgiardinodegliaranci.rc.it/
- **Google Maps:** https://maps.google.com/?cid=13080594292084026488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-degli-aranci-antonimina.it.html

### 26. Magia dell’Aspromonte
- **id:** `73ec2cc9-1d06-44f0-a9ae-bdc4f14d241b`
- **source:** onboarding
- **slug:** `magia-dell-aspromonte-antonimina`
- **città:** Antonimina
- **indirizzo:** Località Acquafredda, SNC, 89040 Ciminà RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/magia-dell-aspromonte-antonimina
- **sito:** https://www.magiadellaspromonte.com/
- **Google Maps:** https://maps.google.com/?cid=2034954625857073601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/magia-dell-aspromonte-antonimina.it.html

### 27. Visit.Antonimina | Affittacamere & Home
- **id:** `6f86360c-dfcc-416e-9890-5ef16b8704ab`
- **source:** onboarding
- **slug:** `visit-antonimina-affittacamere-home-antonimina`
- **città:** Antonimina
- **indirizzo:** Via Roma, 44/46, 89040 Antonimina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/visit-antonimina-affittacamere-home-antonimina
- **sito:** http://visitantonimina.it/
- **Google Maps:** https://maps.google.com/?cid=17359668688680323155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/visit-antonimina-affittacamere-home-antonimina.it.html

### 28. B&B la casetta
- **id:** `f5e0de82-ac9a-4bf1-9833-21a815fe9657`
- **source:** onboarding
- **slug:** `b-b-la-casetta-antrodoco`
- **città:** Antrodoco
- **indirizzo:** Via del Castello, 30, 02013 Antrodoco RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casetta-antrodoco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13228770660833636858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casetta-antrodoco.it.html

### 29. La Casa della Rocca
- **id:** `676e6a52-a08d-4138-a54f-8131dbd6af3c`
- **source:** onboarding
- **slug:** `la-casa-della-rocca-antrodoco`
- **città:** Antrodoco
- **indirizzo:** Piazza Santa Maria Assunta, 3, 02013 Antrodoco RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-della-rocca-antrodoco
- **sito:** https://www.lacasadellarocca.it/
- **Google Maps:** https://maps.google.com/?cid=17037997448956451603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-della-rocca-antrodoco.it.html

### 30. Ostello Il Castagno
- **id:** `09c3b599-3472-4737-aff0-f28292c0660e`
- **source:** onboarding
- **slug:** `ostello-il-castagno-antrodoco`
- **città:** Antrodoco
- **indirizzo:** Via Fossi, 15, 02013 Antrodoco RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-il-castagno-antrodoco
- **sito:** https://www.ostelloilcastagno.com/
- **Google Maps:** https://maps.google.com/?cid=11653260530721539646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-il-castagno-antrodoco.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

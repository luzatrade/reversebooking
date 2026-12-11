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

## Batch 324 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Novotel Milano Malpensa Airport
- **id:** `39973cb8-471e-42d2-8143-d3475c92af30`
- **source:** onboarding
- **slug:** `novotel-milano-malpensa-airport-casorate-sempione`
- **città:** Casorate Sempione
- **indirizzo:** Via Al Campo, 99, 21010 Cardano al Campo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/novotel-milano-malpensa-airport-casorate-sempione
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=3458&merchantid=seo-maps-IT-3458&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=4829897043783219179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/novotel-milano-malpensa-airport-casorate-sempione.it.html

### 2. B&B La Filanda di Francesca Meneghin
- **id:** `d7bbe234-f5fc-47ef-b13f-43be89744f37`
- **source:** onboarding
- **slug:** `b-b-la-filanda-di-francesca-meneghin-casorezzo`
- **città:** Casorezzo
- **indirizzo:** Via Europa, 14, 20010 Casorezzo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-filanda-di-francesca-meneghin-casorezzo
- **sito:** http://www.beblafilanda.it/
- **Google Maps:** https://maps.google.com/?cid=13554999020537706174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-filanda-di-francesca-meneghin-casorezzo.it.html

### 3. BED & BREAKFAST IL CALIMUN
- **id:** `07cb6150-fd84-4182-b9dc-26a32ebc9c24`
- **source:** onboarding
- **slug:** `bed-breakfast-il-calimun-casorezzo`
- **città:** Casorezzo
- **indirizzo:** Via dell'Asilo, 25, 20003 Casorezzo MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-il-calimun-casorezzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17958474251883163872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-il-calimun-casorezzo.it.html

### 4. Capri SPA Hotel
- **id:** `ed8cd9cb-1e3e-48af-9c96-0ac07fb3ff48`
- **source:** onboarding
- **slug:** `capri-spa-hotel-casoria`
- **città:** Casoria
- **indirizzo:** Via Lipari, 12, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capri-spa-hotel-casoria
- **sito:** http://www.caprispahotel.it/
- **Google Maps:** https://maps.google.com/?cid=17705787080039056401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capri-spa-hotel-casoria.it.html

### 5. City Hotel
- **id:** `d5168339-0d09-4a5c-be24-302714fa083d`
- **source:** onboarding
- **slug:** `city-hotel-casoria`
- **città:** Casoria
- **indirizzo:** Via Capri, 34, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/city-hotel-casoria
- **sito:** http://cityhotelbusiness.com/
- **Google Maps:** https://maps.google.com/?cid=2734610243745477491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/city-hotel-casoria.it.html

### 6. Hotel Blanc
- **id:** `9fc42f53-46bc-44eb-a671-cedd20b56f31`
- **source:** onboarding
- **slug:** `hotel-blanc-casoria`
- **città:** Casoria
- **indirizzo:** Via S. Salvatore, 20, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-blanc-casoria
- **sito:** https://sites.google.com/view/hotel-blanc/
- **Google Maps:** https://maps.google.com/?cid=4190447944607258369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-blanc-casoria.it.html

### 7. Hotel Business
- **id:** `86d8684f-8a51-4ec2-8070-d901b9844f1f`
- **source:** onboarding
- **slug:** `hotel-business-casoria`
- **città:** Casoria
- **indirizzo:** Strada Statale Sannitica 87 Km. 7.800, Strada Statale Sannitica 87, Km. 7.350, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-business-casoria
- **sito:** http://hotelbusinesscafe.it/
- **Google Maps:** https://maps.google.com/?cid=4322100147579768144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-business-casoria.it.html

### 8. Hotel Clinton
- **id:** `b17e8ccf-ac28-4d68-b8f2-b443fbeddfb1`
- **source:** onboarding
- **slug:** `hotel-clinton-casoria`
- **città:** Casoria
- **indirizzo:** Via Nazionale delle Puglie, 245, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-clinton-casoria
- **sito:** http://www.hotelclinton.it/
- **Google Maps:** https://maps.google.com/?cid=6221949690646216035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-clinton-casoria.it.html

### 9. Hotel Daytona
- **id:** `4daae8ad-2554-4e7b-99de-8e465f86db71`
- **source:** onboarding
- **slug:** `hotel-daytona-casoria`
- **città:** Casoria
- **indirizzo:** Via Romeo Nicola, 10, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-daytona-casoria
- **sito:** http://www.hoteldaytona.it/
- **Google Maps:** https://maps.google.com/?cid=17305770410236524218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-daytona-casoria.it.html

### 10. Hotel Fly
- **id:** `805d1131-54ee-452c-a5df-53326f182bb4`
- **source:** onboarding
- **slug:** `hotel-fly-casoria`
- **città:** Casoria
- **indirizzo:** Via Giovanni Amato, 14, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fly-casoria
- **sito:** https://hotel-fly.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=18037214066993918737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fly-casoria.it.html

### 11. Hotel Futura
- **id:** `b645bb75-b043-4e66-a41f-8d7e82f0d70a`
- **source:** onboarding
- **slug:** `hotel-futura-casoria`
- **città:** Casoria
- **indirizzo:** Via Nazionale delle Puglie, 195, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-futura-casoria
- **sito:** http://www.hotelfutura.it/
- **Google Maps:** https://maps.google.com/?cid=18145529496614618341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-futura-casoria.it.html

### 12. Hotel Masaniello
- **id:** `86f2320c-4325-4f94-b748-82442c8f4e65`
- **source:** onboarding
- **slug:** `hotel-masaniello-casoria`
- **città:** Casoria
- **indirizzo:** Via Circumvallazione Esterna, Via Vincenzo Gemito, snc, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-masaniello-casoria
- **sito:** http://www.hotelmasaniello.com/
- **Google Maps:** https://maps.google.com/?cid=3617473796330156213&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-masaniello-casoria.it.html

### 13. Hotel Meeting
- **id:** `7ebafe6d-1f95-4763-9526-669da239b9af`
- **source:** onboarding
- **slug:** `hotel-meeting-casoria`
- **città:** Casoria
- **indirizzo:** Via Circumvallazione Esterna, 85, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-meeting-casoria
- **sito:** http://www.hotelmeeting-na.com/
- **Google Maps:** https://maps.google.com/?cid=17055570256885706971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-meeting-casoria.it.html

### 14. Hotel Movida
- **id:** `338eb483-05fb-474c-bc68-2ac9d5d734b7`
- **source:** onboarding
- **slug:** `hotel-movida-casoria`
- **città:** Casoria
- **indirizzo:** Via Pignatelli Ferdinando, 4, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-movida-casoria
- **sito:** https://www.hotelmovida.it/
- **Google Maps:** https://maps.google.com/?cid=772701166599148661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-movida-casoria.it.html

### 15. Hotel Sannita
- **id:** `2729ff3f-b0c5-4551-9bb2-2a89ca89d104`
- **source:** onboarding
- **slug:** `hotel-sannita-casoria`
- **città:** Casoria
- **indirizzo:** Via Indipendenza, 23, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sannita-casoria
- **sito:** https://hotelsannita.top/
- **Google Maps:** https://maps.google.com/?cid=10999156261211363569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sannita-casoria.it.html

### 16. Living Bed and Breakfast
- **id:** `99427a6e-c2df-4d94-b438-0106661b6c75`
- **source:** onboarding
- **slug:** `living-bed-and-breakfast-casoria`
- **città:** Casoria
- **indirizzo:** Via Francesco Ferraro, 1, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/living-bed-and-breakfast-casoria
- **sito:** https://www.livingbedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=16796390204832278911&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/living-bed-and-breakfast-casoria.it.html

### 17. Luxor Hotel
- **id:** `f933720c-a03c-4db6-9c1c-bfee341a47e1`
- **source:** onboarding
- **slug:** `luxor-hotel-casoria`
- **città:** Casoria
- **indirizzo:** Via Luigi D'Anna, 80144 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxor-hotel-casoria
- **sito:** http://www.luxorhotel.it/
- **Google Maps:** https://maps.google.com/?cid=8216736867495049719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxor-hotel-casoria.it.html

### 18. SUITE CELESTIA CASORIA BY SUITE
- **id:** `a135990a-ca87-4de3-9e57-62ce0a84f149`
- **source:** onboarding
- **slug:** `suite-celestia-casoria-by-suite-casoria`
- **città:** Casoria
- **indirizzo:** Via Armando Diaz, 32, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-celestia-casoria-by-suite-casoria
- **sito:** http://suiteconceptitaly.it/
- **Google Maps:** https://maps.google.com/?cid=2783508126359647579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-celestia-casoria-by-suite-casoria.it.html

### 19. Suite concept Italy
- **id:** `614abfae-93c4-44d2-af70-abf6d4304cb1`
- **source:** onboarding
- **slug:** `suite-concept-italy-casoria`
- **città:** Casoria
- **indirizzo:** Via Armando Diaz, 32, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-concept-italy-casoria
- **sito:** https://www.suiteconceptitaly.it/
- **Google Maps:** https://maps.google.com/?cid=17406308383412289753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-concept-italy-casoria.it.html

### 20. Sunrise Hotel
- **id:** `1d4d75b3-0546-44b6-a5ee-d613906b175e`
- **source:** onboarding
- **slug:** `sunrise-hotel-casoria`
- **città:** Casoria
- **indirizzo:** Via Giacinto Gigante, 124, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sunrise-hotel-casoria
- **sito:** https://www.sunrisehotelna.it/
- **Google Maps:** https://maps.google.com/?cid=11415069684148570505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sunrise-hotel-casoria.it.html

### 21. Vertigo B&B
- **id:** `1a304149-3d41-4a09-b957-edf698ae1715`
- **source:** onboarding
- **slug:** `vertigo-b-b-casoria`
- **città:** Casoria
- **indirizzo:** Via Lago Patria, 13, 80026 Casoria NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vertigo-b-b-casoria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13060067033091445074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vertigo-b-b-casoria.it.html

### 22. B&B La Sergiunga del Monferrato
- **id:** `c1cbe91b-c904-45fe-8b4f-3256c291b2ca`
- **source:** onboarding
- **slug:** `b-b-la-sergiunga-del-monferrato-casorzo-monferrato`
- **città:** Casorzo Monferrato
- **indirizzo:** Via Prato Casale, 37, 14032 Casorzo AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-sergiunga-del-monferrato-casorzo-monferrato
- **sito:** https://lasergiunga.it/
- **Google Maps:** https://maps.google.com/?cid=15005560742306814308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-sergiunga-del-monferrato-casorzo-monferrato.it.html

### 23. Agriturismo Caprareccia Bianca Holiday Apartments
- **id:** `15d96221-697c-4620-bd3a-0536c3058280`
- **source:** onboarding
- **slug:** `agriturismo-caprareccia-bianca-holiday-apartment-casperia`
- **città:** Casperia
- **indirizzo:** Via Santa Maria, 02041 Casperia RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-caprareccia-bianca-holiday-apartment-casperia
- **sito:** http://www.caprarecciabianca.it/
- **Google Maps:** https://maps.google.com/?cid=17085112264927795707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-caprareccia-bianca-holiday-apartment-casperia.it.html

### 24. B&B Colle Perrini Country House
- **id:** `1541f355-0216-42b7-9ddd-2b7331dcb142`
- **source:** onboarding
- **slug:** `b-b-colle-perrini-country-house-casperia`
- **città:** Casperia
- **indirizzo:** Via Meleta, 24, 02041 Casperia RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-colle-perrini-country-house-casperia
- **sito:** https://colle-perrini-country-house.com.es/
- **Google Maps:** https://maps.google.com/?cid=6359714885941283967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-colle-perrini-country-house-casperia.it.html

### 25. La Torretta Boutique Guest House
- **id:** `756f99be-bab4-4757-a8ae-1a1d0af6349f`
- **source:** onboarding
- **slug:** `la-torretta-boutique-guest-house-casperia`
- **città:** Casperia
- **indirizzo:** Via Mazzini, 7, 02041 Casperia RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torretta-boutique-guest-house-casperia
- **sito:** http://www.latorrettabandb.com/
- **Google Maps:** https://maps.google.com/?cid=2560139226297976755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torretta-boutique-guest-house-casperia.it.html

### 26. Ristorante Degli Angeli
- **id:** `42b5bd05-7ea5-4c9a-8dc2-14fbf8a16066`
- **source:** onboarding
- **slug:** `ristorante-degli-angeli-casperia`
- **città:** Casperia
- **indirizzo:** Vocabolo Madonna degli Angeli, 1, 02046 Madonna degli Angeli RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-degli-angeli-casperia
- **sito:** https://ristorantedegliangeli.com/
- **Google Maps:** https://maps.google.com/?cid=14844649127878022905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-degli-angeli-casperia.it.html

### 27. Agarthi Suites
- **id:** `6c7f2787-8e68-42af-b8ca-7705c50c5406`
- **source:** onboarding
- **slug:** `agarthi-suites-caspoggio`
- **città:** Caspoggio
- **indirizzo:** Via Fiorenza, 28, 23020 Boffetto SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agarthi-suites-caspoggio
- **sito:** https://www.agarthisuites.com/
- **Google Maps:** https://maps.google.com/?cid=15941800479341411273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agarthi-suites-caspoggio.it.html

### 28. Albergo Palu'
- **id:** `865a40ae-272e-42d3-85a4-cc0d9c6cd2ae`
- **source:** onboarding
- **slug:** `albergo-palu-caspoggio`
- **città:** Caspoggio
- **indirizzo:** Via Roma, 22/24, 23023 Chiesa in Valmalenco SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-palu-caspoggio
- **sito:** http://www.hotelpalu.it/
- **Google Maps:** https://maps.google.com/?cid=8305009638232674626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-palu-caspoggio.it.html

### 29. B&B Valmalencoalpina
- **id:** `bb6e22b4-9922-4fb9-9eb7-8c1bfb97dc9f`
- **source:** onboarding
- **slug:** `b-b-valmalencoalpina-caspoggio`
- **città:** Caspoggio
- **indirizzo:** Via Erminio Dioli, 17, 23020 Caspoggio SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-valmalencoalpina-caspoggio
- **sito:** https://www.valmalencoalpina.com/bed-breakfats.html
- **Google Maps:** https://maps.google.com/?cid=5645287549109543068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-valmalencoalpina-caspoggio.it.html

### 30. Hotel Chalet Rezia
- **id:** `33bca5a6-04e2-4722-9941-4b4364e1ed18`
- **source:** onboarding
- **slug:** `hotel-chalet-rezia-caspoggio`
- **città:** Caspoggio
- **indirizzo:** Via Guglielmo Marconi, 27, 23023 Chiesa in Valmalenco SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-chalet-rezia-caspoggio
- **sito:** http://www.hotelreziavalmalenco.it/
- **Google Maps:** https://maps.google.com/?cid=15162446924536688987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-chalet-rezia-caspoggio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

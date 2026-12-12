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

## Batch 111 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Residence Tower
- **id:** `5c253669-7724-4950-94a4-b6a4d32019f3`
- **source:** onboarding
- **slug:** `hotel-residence-tower-aviano`
- **città:** Aviano
- **indirizzo:** Via Giuseppe Garibaldi, 1/a, 33081 Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-tower-aviano
- **sito:** https://hotel-residence-tower.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=14487547064846357810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-tower-aviano.it.html

### 2. Palazzo Policreti Negrelli
- **id:** `0de169ec-c8bf-4e11-af7b-ff6a97c4b851`
- **source:** onboarding
- **slug:** `palazzo-policreti-negrelli-aviano`
- **città:** Aviano
- **indirizzo:** Piazza Duomo, 15, 33081 Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-policreti-negrelli-aviano
- **sito:** https://www.airbnb.it/manage-your-space/20921037/details
- **Google Maps:** https://maps.google.com/?cid=8520238212363144642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-policreti-negrelli-aviano.it.html

### 3. Residence Elite
- **id:** `9ce2f50a-ffae-431a-930b-7e81073ee217`
- **source:** onboarding
- **slug:** `residence-elite-aviano`
- **città:** Aviano
- **indirizzo:** Via Riccardo Pitteri, 1/A, 33081 Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-elite-aviano
- **sito:** http://www.residenceelite.it/
- **Google Maps:** https://maps.google.com/?cid=12910696169825867156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-elite-aviano.it.html

### 4. Residence Magnolia
- **id:** `f98bccdb-eea6-449f-b374-0dc68dd6f492`
- **source:** onboarding
- **slug:** `residence-magnolia-aviano`
- **città:** Aviano
- **indirizzo:** Via Dante Alighieri, 9, 33081 Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-magnolia-aviano
- **sito:** http://www.residencemagnolia.com/
- **Google Maps:** https://maps.google.com/?cid=15197211456576329663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-magnolia-aviano.it.html

### 5. Smart Residence Aviano
- **id:** `fa5b843b-70f8-4696-8ada-522f5fbe3735`
- **source:** onboarding
- **slug:** `smart-residence-aviano-aviano`
- **città:** Aviano
- **indirizzo:** Via Stretta, 9, 33081 Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/smart-residence-aviano-aviano
- **sito:** http://www.smartresidenceaviano.it/
- **Google Maps:** https://maps.google.com/?cid=5645699419110884644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/smart-residence-aviano-aviano.it.html

### 6. Villa Marini Trevisan Hotel
- **id:** `26e54845-92fc-4a94-85d5-24349fcabd71`
- **source:** onboarding
- **slug:** `villa-marini-trevisan-hotel-aviano`
- **città:** Aviano
- **indirizzo:** Viale Guglielmo Marconi, 8, 33081 Castello d'Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-marini-trevisan-hotel-aviano
- **sito:** http://www.villamarinitrevisan.it/
- **Google Maps:** https://maps.google.com/?cid=7002553114062845992&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-marini-trevisan-hotel-aviano.it.html

### 7. Villa Policreti
- **id:** `96a70139-73ae-496e-9e60-d4af25f783cd`
- **source:** onboarding
- **slug:** `villa-policreti-aviano`
- **città:** Aviano
- **indirizzo:** Via IV Novembre, 13, 33081 Castello d'Aviano PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-policreti-aviano
- **sito:** http://www.villapolicreti.com/
- **Google Maps:** https://maps.google.com/?cid=11456044582795483132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-policreti-aviano.it.html

### 8. Agriturismo La Fontana
- **id:** `f0d4549e-2295-4619-b913-159a19601925`
- **source:** onboarding
- **slug:** `agriturismo-la-fontana-aviatico`
- **città:** Aviatico
- **indirizzo:** Via S. Salvatore, 35, 24019 Frazione Miragolo San Salvatore, Zogno BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fontana-aviatico
- **sito:** http://www.agriturismolafontanabg.it/
- **Google Maps:** https://maps.google.com/?cid=14546409771029103168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fontana-aviatico.it.html

### 9. B&B COME UN TEMPO
- **id:** `4bc6577e-4f69-49e9-96ba-035dd1e5e1a8`
- **source:** onboarding
- **slug:** `b-b-come-un-tempo-aviatico`
- **città:** Aviatico
- **indirizzo:** Via Chiesa, 9, 24010 Ascensione BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-come-un-tempo-aviatico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6860260237391778044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-come-un-tempo-aviatico.it.html

### 10. Hotel Belvedere
- **id:** `ac0719d9-0251-4b69-a0b1-ef0b47cf14c0`
- **source:** onboarding
- **slug:** `hotel-belvedere-aviatico`
- **città:** Aviatico
- **indirizzo:** Via Cantul, 46, 24020 Aviatico BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-aviatico
- **sito:** http://www.hotelbelvedereaviaticoselvino.it/
- **Google Maps:** https://maps.google.com/?cid=13427219154561597467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-aviatico.it.html

### 11. SOL Y LUNA B&B
- **id:** `7e00ed7e-1c4f-452c-b1fa-be0c5d9da632`
- **source:** onboarding
- **slug:** `sol-y-luna-b-b-aviatico`
- **città:** Aviatico
- **indirizzo:** Via Milano, 6, 24020 Aviatico BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sol-y-luna-b-b-aviatico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11980425650067956440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sol-y-luna-b-b-aviatico.it.html

### 12. B&B Certosa 1515
- **id:** `3941821c-16cb-4bcf-b97c-fde85a0587fb`
- **source:** onboarding
- **slug:** `b-b-certosa-1515-avigliana`
- **città:** Avigliana
- **indirizzo:** Via Sacra di San Michele, 51, 10051 Avigliana TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-certosa-1515-avigliana
- **sito:** http://www.certosa1515.org/
- **Google Maps:** https://maps.google.com/?cid=11212976788634312063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-certosa-1515-avigliana.it.html

### 13. B&B In Riva al Lago
- **id:** `f0e80d4a-7a27-4709-81cc-a5088eef6a54`
- **source:** onboarding
- **slug:** `b-b-in-riva-al-lago-avigliana`
- **città:** Avigliana
- **indirizzo:** Via Monginevro, 2, 10051 Avigliana TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-in-riva-al-lago-avigliana
- **sito:** http://bnbinrivaallago.it/
- **Google Maps:** https://maps.google.com/?cid=9228204230697618732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-in-riva-al-lago-avigliana.it.html

### 14. B&B Le Maddalene - Boutique Hotel
- **id:** `afb6afaa-97c5-45af-ba36-ddcff263ce4e`
- **source:** onboarding
- **slug:** `b-b-le-maddalene-boutique-hotel-avigliana`
- **città:** Avigliana
- **indirizzo:** Via delle Maddalene, 13, 10051 Avigliana TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-maddalene-boutique-hotel-avigliana
- **sito:** https://sites.google.com/view/lemaddalene-bedandbreakfast/home-page
- **Google Maps:** https://maps.google.com/?cid=8034354119059129833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-maddalene-boutique-hotel-avigliana.it.html

### 15. B&B Novecento
- **id:** `95377273-c9b2-4fb0-8f91-da5683dae411`
- **source:** onboarding
- **slug:** `b-b-novecento-avigliana`
- **città:** Avigliana
- **indirizzo:** Corso Laghi, 42, 10051 Avigliana TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-novecento-avigliana
- **sito:** https://sites.google.com/view/novecento-bb
- **Google Maps:** https://maps.google.com/?cid=15520736526006201472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-novecento-avigliana.it.html

### 16. Casa Conte Rosso
- **id:** `fdd9cb48-f62e-48bd-94ed-8cfcaf90fd30`
- **source:** onboarding
- **slug:** `casa-conte-rosso-avigliana`
- **città:** Avigliana
- **indirizzo:** Piazza Conte Rosso, 20, 10051 Avigliana TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-conte-rosso-avigliana
- **sito:** https://www.casaconterosso.it/
- **Google Maps:** https://maps.google.com/?cid=12566846481627688896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-conte-rosso-avigliana.it.html

### 17. Hotel Caprice
- **id:** `08bd1017-18f8-4058-8444-e3b6f00037db`
- **source:** onboarding
- **slug:** `hotel-caprice-avigliana`
- **città:** Avigliana
- **indirizzo:** Via Pinerolo, 1, 10051 Avigliana TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-caprice-avigliana
- **sito:** http://www.capricehotel.it/
- **Google Maps:** https://maps.google.com/?cid=1454848252659281503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-caprice-avigliana.it.html

### 18. Hotel Chalet del Lago Avigliana
- **id:** `b9c40fa0-b10b-4b22-a20e-08000aaa6e00`
- **source:** onboarding
- **slug:** `hotel-chalet-del-lago-avigliana-avigliana`
- **città:** Avigliana
- **indirizzo:** Via Monginevro, 26, 10051 Avigliana TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-chalet-del-lago-avigliana-avigliana
- **sito:** https://hotelchaletdellago.it/
- **Google Maps:** https://maps.google.com/?cid=17483165785123526047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-chalet-del-lago-avigliana-avigliana.it.html

### 19. Hotel Ninfa
- **id:** `8021d854-9740-4b97-9dde-3564624a972d`
- **source:** onboarding
- **slug:** `hotel-ninfa-avigliana`
- **città:** Avigliana
- **indirizzo:** Viale M. Gandhi, 9, 10051 Avigliana TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ninfa-avigliana
- **sito:** https://www.hotelninfa.com/
- **Google Maps:** https://maps.google.com/?cid=9663445122032314148&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ninfa-avigliana.it.html

### 20. Hotel Vittoria
- **id:** `90acd33a-eeab-42fe-b423-71ab3d33c13a`
- **source:** onboarding
- **slug:** `hotel-vittoria-avigliana`
- **città:** Avigliana
- **indirizzo:** Corso Torino, 90/a, 10051 Avigliana TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vittoria-avigliana
- **sito:** https://hotel-vittoria.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=8666131161972090647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vittoria-avigliana.it.html

### 21. B&B "La Dimora di Federico" di Canestrini Vitina
- **id:** `802798d2-c851-4092-b5ec-e84258cec744`
- **source:** onboarding
- **slug:** `b-b-la-dimora-di-federico-di-canestrini-vitina-avigliano`
- **città:** Avigliano
- **indirizzo:** Via Dante Alighieri, 85021 Lagopesole PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-dimora-di-federico-di-canestrini-vitina-avigliano
- **sito:** http://www.ladimoradifederico.eu/
- **Google Maps:** https://maps.google.com/?cid=18226253259843746729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-dimora-di-federico-di-canestrini-vitina-avigliano.it.html

### 22. B&B Le Gemme
- **id:** `e3478e6d-cfda-4832-935d-dfe11fab1104`
- **source:** onboarding
- **slug:** `b-b-le-gemme-avigliano`
- **città:** Avigliano
- **indirizzo:** Via Lucania, 2, 85021 Lagopesole PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-gemme-avigliano
- **sito:** http://www.legemmelagopesole.it/
- **Google Maps:** https://maps.google.com/?cid=18325774164062246996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-gemme-avigliano.it.html

### 23. Borgo Lamurese
- **id:** `4c3ce3db-4c8d-4398-a438-e57fb814aacf`
- **source:** onboarding
- **slug:** `borgo-lamurese-avigliano`
- **città:** Avigliano
- **indirizzo:** Contrada Cefalo, 19, 85021 Avigliano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-lamurese-avigliano
- **sito:** https://borgolamurese.it/
- **Google Maps:** https://maps.google.com/?cid=11114658542851002484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-lamurese-avigliano.it.html

### 24. Gianturco Bed & Breakfast
- **id:** `d9d56497-8664-441f-a581-7149a3ff908a`
- **source:** onboarding
- **slug:** `gianturco-bed-breakfast-avigliano`
- **città:** Avigliano
- **indirizzo:** Piazza Gianturco, 35, 85021 Avigliano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gianturco-bed-breakfast-avigliano
- **sito:** https://www.bebgianturco.it/
- **Google Maps:** https://maps.google.com/?cid=16285052283776261649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gianturco-bed-breakfast-avigliano.it.html

### 25. Hotel Ristorante Summa
- **id:** `9a9346a9-e62f-4e99-891f-9bbcd54f2687`
- **source:** onboarding
- **slug:** `hotel-ristorante-summa-avigliano`
- **città:** Avigliano
- **indirizzo:** Via delle Ginestre, 6, 85021 Avigliano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-summa-avigliano
- **sito:** https://hotel-ristorante-summa.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=7349961246669353412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-summa-avigliano.it.html

### 26. Juppi bed
- **id:** `55f08bce-f48a-494a-a8de-4ef57e3745aa`
- **source:** onboarding
- **slug:** `juppi-bed-avigliano`
- **città:** Avigliano
- **indirizzo:** Via Nazionale, 85021 Possidente PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/juppi-bed-avigliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16032495890740728587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/juppi-bed-avigliano.it.html

### 27. L’Arco Bed&Breakfast
- **id:** `724d8f92-5661-40a2-9713-d68abc566cdd`
- **source:** onboarding
- **slug:** `l-arco-bed-breakfast-avigliano`
- **città:** Avigliano
- **indirizzo:** via libertà, 13, 85021 Avigliano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-arco-bed-breakfast-avigliano
- **sito:** http://www.arcobb.it/
- **Google Maps:** https://maps.google.com/?cid=9212751443909635282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-arco-bed-breakfast-avigliano.it.html

### 28. Agriturismo Cerqueti
- **id:** `05c93393-bd13-4e80-a2ba-bbd9a1765c01`
- **source:** onboarding
- **slug:** `agriturismo-cerqueti-avigliano-umbro`
- **città:** Avigliano Umbro
- **indirizzo:** Vocabolo cerqueti, 05023 Morre TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cerqueti-avigliano-umbro
- **sito:** https://www.cerqueti.it/
- **Google Maps:** https://maps.google.com/?cid=11983280093242886357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cerqueti-avigliano-umbro.it.html

### 29. Agriturismo Pian delle Rose
- **id:** `64363037-47b7-460f-907a-aeac29c3b89a`
- **source:** onboarding
- **slug:** `agriturismo-pian-delle-rose-avigliano-umbro`
- **città:** Avigliano Umbro
- **indirizzo:** Via Madonna delle Grazie, 8F, 05020 Avigliano Umbro TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pian-delle-rose-avigliano-umbro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3602325847816862507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pian-delle-rose-avigliano-umbro.it.html

### 30. Agriturismo Piano Grande
- **id:** `be2fd7b6-b2ff-45e6-b303-47f84be4c481`
- **source:** onboarding
- **slug:** `agriturismo-piano-grande-avigliano-umbro`
- **città:** Avigliano Umbro
- **indirizzo:** Via S. Egidio, 44, 05020 Avigliano Umbro TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-piano-grande-avigliano-umbro
- **sito:** http://agriturismopianogrande.com/
- **Google Maps:** https://maps.google.com/?cid=8924778222444429398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-piano-grande-avigliano-umbro.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

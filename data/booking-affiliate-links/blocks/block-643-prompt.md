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

## Batch 643 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Locazione Turistica Cittadella
- **id:** `b4c797fc-66eb-4d76-bb9d-b527d56c0558`
- **source:** onboarding
- **slug:** `locazione-turistica-cittadella-verona`
- **città:** Verona
- **indirizzo:** Vicolo Volto Cittadella, 16, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locazione-turistica-cittadella-verona
- **sito:** http://www.cittadellaverona.com/
- **Google Maps:** https://maps.google.com/?cid=6504627961029446927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locazione-turistica-cittadella-verona.it.html

### 2. Massimago - Wine Suites
- **id:** `844f4530-e9b5-4399-838b-38d13a3e7bc2`
- **source:** onboarding
- **slug:** `massimago-wine-suites-verona`
- **città:** Verona
- **indirizzo:** Stradone S. Fermo, 24, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/massimago-wine-suites-verona
- **sito:** http://www.massimago.com/
- **Google Maps:** https://maps.google.com/?cid=14722449389500559062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/massimago-wine-suites-verona.it.html

### 3. Naboo B&B Verona
- **id:** `4a8fc022-caf5-4960-bb57-bc9729f8d597`
- **source:** onboarding
- **slug:** `naboo-b-b-verona-verona`
- **città:** Verona
- **indirizzo:** Via Mentana, 29, 37128 Verona VR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/naboo-b-b-verona-verona
- **sito:** https://naboovr.it/
- **Google Maps:** https://maps.google.com/?cid=12456046218992348314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/naboo-b-b-verona-verona.it.html

### 4. Nicchia
- **id:** `9c32cc20-aa62-4e8b-b564-8bc31af84d33`
- **source:** onboarding
- **slug:** `nicchia-verona`
- **città:** Verona
- **indirizzo:** Via Tre Marchetti, 6, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nicchia-verona
- **sito:** http://www.nicchiaverona.it/
- **Google Maps:** https://maps.google.com/?cid=4487858495986103819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nicchia-verona.it.html

### 5. Novo Hotel Rossi
- **id:** `e0edb491-99d5-4aaf-8ec1-19a6a458e946`
- **source:** onboarding
- **slug:** `novo-hotel-rossi-verona`
- **città:** Verona
- **indirizzo:** Via delle Coste, 2, 37138 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/novo-hotel-rossi-verona
- **sito:** http://www.novohotelrossi.it/
- **Google Maps:** https://maps.google.com/?cid=12622440681993619081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/novo-hotel-rossi-verona.it.html

### 6. Opera Et Love | B&B a Verona Centro
- **id:** `31505786-8a25-4af5-abec-306d98d1ab92`
- **source:** onboarding
- **slug:** `opera-et-love-b-b-a-verona-centro-verona`
- **città:** Verona
- **indirizzo:** Via dei Mutilati, 5, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/opera-et-love-b-b-a-verona-centro-verona
- **sito:** http://www.operaetlove.it/
- **Google Maps:** https://maps.google.com/?cid=16652682757984369984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/opera-et-love-b-b-a-verona-centro-verona.it.html

### 7. Opera Relais de Charme
- **id:** `5be73cb1-b730-4505-8730-1a16e65dc585`
- **source:** onboarding
- **slug:** `opera-relais-de-charme-verona`
- **città:** Verona
- **indirizzo:** Via Valerio Catullo, 1, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/opera-relais-de-charme-verona
- **sito:** http://www.operarelais.it/
- **Google Maps:** https://maps.google.com/?cid=2866503679475353648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/opera-relais-de-charme-verona.it.html

### 8. Oriana Homèl Verona
- **id:** `24e80030-4ec8-412a-a748-4c31d7dae851`
- **source:** onboarding
- **slug:** `oriana-homel-verona-verona`
- **città:** Verona
- **indirizzo:** Via Guglielmo Oberdan, 9, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oriana-homel-verona-verona
- **sito:** https://www.orianahomelverona.com/?utm_source=google&utm_medium=mybusiness&utm_campaign=mybusiness&utm_content=gmb_site_link
- **Google Maps:** https://maps.google.com/?cid=4227411980360472792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oriana-homel-verona-verona.it.html

### 9. Palazzo Trezza
- **id:** `bc7c96fd-e7c6-45c8-aaa4-99d8a8438f00`
- **source:** onboarding
- **slug:** `palazzo-trezza-verona`
- **città:** Verona
- **indirizzo:** Via Carlo Cattaneo, 26A, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-trezza-verona
- **sito:** http://www.palazzotrezza.com/
- **Google Maps:** https://maps.google.com/?cid=779140096481117918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-trezza-verona.it.html

### 10. Pepita Lodge
- **id:** `17beb6ed-f2d1-4583-a90b-8f35295a84b9`
- **source:** onboarding
- **slug:** `pepita-lodge-verona`
- **città:** Verona
- **indirizzo:** Corso Porta Nuova, 103, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pepita-lodge-verona
- **sito:** http://pepitalodge.it/
- **Google Maps:** https://maps.google.com/?cid=7164928811378875123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pepita-lodge-verona.it.html

### 11. Piazzetta Residence Verona
- **id:** `e2e21468-731f-4bda-a050-76b17703b50e`
- **source:** onboarding
- **slug:** `piazzetta-residence-verona-verona`
- **città:** Verona
- **indirizzo:** Via Caserma Ospital Vecchio, 13, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piazzetta-residence-verona-verona
- **sito:** https://tripingguide.com/view-hotel?hotel=b-amp-b-alla-piazzetta-italy
- **Google Maps:** https://maps.google.com/?cid=209082176059247121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piazzetta-residence-verona-verona.it.html

### 12. Re Lear Apartments
- **id:** `644941f8-79e3-40e5-863d-b3e797247076`
- **source:** onboarding
- **slug:** `re-lear-apartments-verona`
- **città:** Verona
- **indirizzo:** Vicolo Volto S. Luca, 19, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/re-lear-apartments-verona
- **sito:** https://www.relear.it/
- **Google Maps:** https://maps.google.com/?cid=11591505856793517851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/re-lear-apartments-verona.it.html

### 13. Relais Balcone di Giulietta
- **id:** `f0a3ad24-c0b6-4875-ab2a-e741839e0682`
- **source:** onboarding
- **slug:** `relais-balcone-di-giulietta-verona`
- **città:** Verona
- **indirizzo:** Via Cappello, 23, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-balcone-di-giulietta-verona
- **sito:** https://www.balconedigiulietta.com/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=1268743064307043982&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-balcone-di-giulietta-verona.it.html

### 14. Relais Empire Verona
- **id:** `9f130259-0bae-4ac0-afa7-dc8097bde49d`
- **source:** onboarding
- **slug:** `relais-empire-verona-verona`
- **città:** Verona
- **indirizzo:** Corso Porta Nuova, 22, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-empire-verona-verona
- **sito:** https://empireverona.com/
- **Google Maps:** https://maps.google.com/?cid=7685613903733193320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-empire-verona-verona.it.html

### 15. Residence all'Adige
- **id:** `dea1a755-80f6-41d3-b3d5-578f2fee9b20`
- **source:** onboarding
- **slug:** `residence-all-adige-verona`
- **città:** Verona
- **indirizzo:** Via Magellano, 28, 37138 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-all-adige-verona
- **sito:** http://www.residenceadige.it/
- **Google Maps:** https://maps.google.com/?cid=11391063302743104378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-all-adige-verona.it.html

### 16. Residence Antico San Zeno
- **id:** `6dcb340b-3590-4d73-aca0-10395a5072b3`
- **source:** onboarding
- **slug:** `residence-antico-san-zeno-verona`
- **città:** Verona
- **indirizzo:** Via Antonio Rosmini, 15, 37123 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-antico-san-zeno-verona
- **sito:** http://residenceanticosanzeno.it/
- **Google Maps:** https://maps.google.com/?cid=4671087959460369550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-antico-san-zeno-verona.it.html

### 17. RESIDENCE VILLA VINCO
- **id:** `d9f70b6b-38f0-4c02-832d-6f3cf4b76176`
- **source:** onboarding
- **slug:** `residence-villa-vinco-verona`
- **città:** Verona
- **indirizzo:** Via Roma, 27, 37039 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-villa-vinco-verona
- **sito:** http://www.villavinco.it/
- **Google Maps:** https://maps.google.com/?cid=11287505772922476372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-villa-vinco-verona.it.html

### 18. Residenza al Castello
- **id:** `9dde1800-6595-4f27-8091-0c718aa814c8`
- **source:** onboarding
- **slug:** `residenza-al-castello-verona`
- **città:** Verona
- **indirizzo:** Stradone Porta Palio, 37, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-al-castello-verona
- **sito:** http://www.residenzaalcastello.it/
- **Google Maps:** https://maps.google.com/?cid=7622512471789453989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-al-castello-verona.it.html

### 19. Residenza Bonifacio
- **id:** `a0cdfae9-9e95-426c-ae88-f11d97ab8371`
- **source:** onboarding
- **slug:** `residenza-bonifacio-verona`
- **città:** Verona
- **indirizzo:** Vicolo Samaritana, 14A, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-bonifacio-verona
- **sito:** http://www.residenzabonifacio.it/
- **Google Maps:** https://maps.google.com/?cid=1754385321443538355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-bonifacio-verona.it.html

### 20. Residenza Elisabetta
- **id:** `ca71eb79-e0a5-413b-be10-c5db1ac8441e`
- **source:** onboarding
- **slug:** `residenza-elisabetta-verona`
- **città:** Verona
- **indirizzo:** Via Amanti, 9, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-elisabetta-verona
- **sito:** https://residenzaelisabetta.it/
- **Google Maps:** https://maps.google.com/?cid=9108425780059463109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-elisabetta-verona.it.html

### 21. Residenza Montecchi
- **id:** `df7bcdf9-f9f9-41d7-94c3-c77c562d3eb9`
- **source:** onboarding
- **slug:** `residenza-montecchi-verona`
- **città:** Verona
- **indirizzo:** Interrato dell'Acqua Morta, 80, 37129 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-montecchi-verona
- **sito:** https://beb.it/residencemontecchi
- **Google Maps:** https://maps.google.com/?cid=7211002503366049963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-montecchi-verona.it.html

### 22. Residenza Palazzo Brenzoni
- **id:** `bde39210-8482-4578-9e79-05563f15f841`
- **source:** onboarding
- **slug:** `residenza-palazzo-brenzoni-verona`
- **città:** Verona
- **indirizzo:** Via Duomo, 13, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-palazzo-brenzoni-verona
- **sito:** http://palazzobrenzoni.it/
- **Google Maps:** https://maps.google.com/?cid=15064308995394147719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-palazzo-brenzoni-verona.it.html

### 23. Residenza Pietra di Verona
- **id:** `572316f7-2502-40c6-a674-106c6a7e7868`
- **source:** onboarding
- **slug:** `residenza-pietra-di-verona-verona`
- **città:** Verona
- **indirizzo:** Via Madonna del Terraglio, 8/B -10, 37129 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-pietra-di-verona-verona
- **sito:** https://www.pietradiverona.it/
- **Google Maps:** https://maps.google.com/?cid=16398389917635768799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-pietra-di-verona-verona.it.html

### 24. Residenza Roccamaggiore
- **id:** `5e77dfe6-dbfa-4a16-9ab5-cb956be3bf7d`
- **source:** onboarding
- **slug:** `residenza-roccamaggiore-verona`
- **città:** Verona
- **indirizzo:** Via Santa Maria Rocca Maggiore, 23, 37129 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-roccamaggiore-verona
- **sito:** http://www.roccamaggiore.it/
- **Google Maps:** https://maps.google.com/?cid=15106854864963923190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-roccamaggiore-verona.it.html

### 25. Residenza San Faustino | B&B Verona
- **id:** `56e4e493-ce01-462a-a652-72d32883f30a`
- **source:** onboarding
- **slug:** `residenza-san-faustino-b-b-verona-verona`
- **città:** Verona
- **indirizzo:** Corticella San Faustino, 7, 37129 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-san-faustino-b-b-verona-verona
- **sito:** http://www.residenzasanfaustino.it/
- **Google Maps:** https://maps.google.com/?cid=16123120482177327958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-san-faustino-b-b-verona-verona.it.html

### 26. Residenza Stazione
- **id:** `3acdbd74-03f5-4e8e-9620-20793abb8d18`
- **source:** onboarding
- **slug:** `residenza-stazione-verona`
- **città:** Verona
- **indirizzo:** Via G. Oberdan, 30, 37060 Verona, VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-stazione-verona
- **sito:** http://residenzastazione.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=18191071215354918128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-stazione-verona.it.html

### 27. Residenza Wega - Luxury Apartments Verona
- **id:** `d393abd3-a283-451e-ae87-d4e9a2c3444d`
- **source:** onboarding
- **slug:** `residenza-wega-luxury-apartments-verona-verona`
- **città:** Verona
- **indirizzo:** Via Leoncino, 44, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-wega-luxury-apartments-verona-verona
- **sito:** https://www.residenzawega.com/
- **Google Maps:** https://maps.google.com/?cid=14980897745115959469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-wega-luxury-apartments-verona-verona.it.html

### 28. Rigoletto Rental Rooms
- **id:** `c59831f0-c284-4f8c-a327-db525c774b92`
- **source:** onboarding
- **slug:** `rigoletto-rental-rooms-verona`
- **città:** Verona
- **indirizzo:** Via Amatore Sciesa, 9, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rigoletto-rental-rooms-verona
- **sito:** http://www.rentalroomsgroup.it/
- **Google Maps:** https://maps.google.com/?cid=3061372254977097679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rigoletto-rental-rooms-verona.it.html

### 29. San Nicolò 3
- **id:** `d724a218-4a11-49dd-995a-e9db26194d0d`
- **source:** onboarding
- **slug:** `san-nicolo-3-verona`
- **città:** Verona
- **indirizzo:** Via S. Nicolò, 3, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-nicolo-3-verona
- **sito:** https://www.sannicolo3.com/
- **Google Maps:** https://maps.google.com/?cid=7596210825801099423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-nicolo-3-verona.it.html

### 30. Sole Hotel
- **id:** `ec9f6ac5-ed8b-463e-ba19-030ad554100b`
- **source:** onboarding
- **slug:** `sole-hotel-verona`
- **città:** Verona
- **indirizzo:** Piazzale XXV Aprile, 4/B, 37138 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sole-hotel-verona
- **sito:** http://www.solehotelverona.com/
- **Google Maps:** https://maps.google.com/?cid=448134482602409534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sole-hotel-verona.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

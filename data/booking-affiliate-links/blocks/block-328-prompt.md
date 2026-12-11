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

## Batch 328 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Glamour - Buongiorno! Hotels
- **id:** `a42d4d31-7128-4d68-b245-e9136b1c1753`
- **source:** onboarding
- **slug:** `hotel-glamour-buongiorno-hotels-cassola`
- **città:** Cassola
- **indirizzo:** SS47, 90, 36022 Cassola VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-glamour-buongiorno-hotels-cassola
- **sito:** http://www.hotelglamour.it/
- **Google Maps:** https://maps.google.com/?cid=7754479808551476807&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-glamour-buongiorno-hotels-cassola.it.html

### 2. Hotel Volpara
- **id:** `46c43dc9-8c4a-4662-8652-af00e69b225c`
- **source:** onboarding
- **slug:** `hotel-volpara-cassola`
- **città:** Cassola
- **indirizzo:** Via Carlo Eger, 8, 31020 Liedolo di San Zenone degli Ezzellini TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-volpara-cassola
- **sito:** http://www.volparahotel.it/
- **Google Maps:** https://maps.google.com/?cid=5741893026366393547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-volpara-cassola.it.html

### 3. Villa Tiziano Residence
- **id:** `a2f63ca4-7187-40e9-a14e-4801b6f199a9`
- **source:** onboarding
- **slug:** `villa-tiziano-residence-cassola`
- **città:** Cassola
- **indirizzo:** Viale dei Tigli, 53, 36067 Rosà VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-tiziano-residence-cassola
- **sito:** http://www.villatizianoresidence.it/
- **Google Maps:** https://maps.google.com/?cid=1540011085506187184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-tiziano-residence-cassola.it.html

### 4. N'UOVO Agriturismo
- **id:** `dc763568-7405-440f-82ee-e79a05706684`
- **source:** onboarding
- **slug:** `n-uovo-agriturismo-cassolnovo`
- **città:** Cassolnovo
- **indirizzo:** Via Cascina del Pozzo, 1, 27023 Cassolnovo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/n-uovo-agriturismo-cassolnovo
- **sito:** http://www.nuovoagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=1782824763572886699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/n-uovo-agriturismo-cassolnovo.it.html

### 5. Agricamping La Gallinella
- **id:** `9ae9a453-8a20-4fbe-9293-7d8ec204f963`
- **source:** onboarding
- **slug:** `agricamping-la-gallinella-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** b, Strada Comunale di Segalari, 101b, 57022 Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agricamping-la-gallinella-castagneto-carducci
- **sito:** http://www.gallinellaglamping.it/
- **Google Maps:** https://maps.google.com/?cid=1372558661493943174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agricamping-la-gallinella-castagneto-carducci.it.html

### 6. Agriturismo Podere Carducci
- **id:** `9c942795-8ce0-41b7-a87d-4fe4a24733e9`
- **source:** onboarding
- **slug:** `agriturismo-podere-carducci-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Strada Comunale di Segalari, 152, 57022 Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-carducci-castagneto-carducci
- **sito:** http://www.poderecarducci.it/
- **Google Maps:** https://maps.google.com/?cid=7898191401709340033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-carducci-castagneto-carducci.it.html

### 7. Boutique Carolina - Hotel Di Nardo Group
- **id:** `c00ee213-d6cb-4568-8f9d-36956defd987`
- **source:** onboarding
- **slug:** `boutique-carolina-hotel-di-nardo-group-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Via Marco Polo, 57022 Marina di Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-carolina-hotel-di-nardo-group-castagneto-carducci
- **sito:** https://www.hoteldinardogroup.com/hotel-boutique-carolina/?utm_source=GMB_Carolina&utm_medium=referral&utm_campaign=GoogleMyBusinessCTA
- **Google Maps:** https://maps.google.com/?cid=2099841426468782867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-carolina-hotel-di-nardo-group-castagneto-carducci.it.html

### 8. Campastrello Sport Hotel & Residence
- **id:** `5e6c8934-036d-4def-ab8b-469fdfe841e0`
- **source:** onboarding
- **slug:** `campastrello-sport-hotel-residence-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Via Campastrello, 1, 57022 Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campastrello-sport-hotel-residence-castagneto-carducci
- **sito:** http://www.campastrellosport.it/
- **Google Maps:** https://maps.google.com/?cid=10704113505793815720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campastrello-sport-hotel-residence-castagneto-carducci.it.html

### 9. Canado Family Hotel
- **id:** `05af0602-4d38-44ea-995c-63c9f2fce96b`
- **source:** onboarding
- **slug:** `canado-family-hotel-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Località Villa Emilia, 361, 57022 Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/canado-family-hotel-castagneto-carducci
- **sito:** https://www.canadofamilyhotel.it/?utm_source=googlemybusiness&utm_campaign=localmarketing&utm_medium=localrecord
- **Google Maps:** https://maps.google.com/?cid=2561602487649593940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/canado-family-hotel-castagneto-carducci.it.html

### 10. Casone Ugolino | Hotel con appartamenti e camere | Ristorante pizzeria
- **id:** `3d2c9d06-0803-4d60-aa0e-3edb2de413fd`
- **source:** onboarding
- **slug:** `casone-ugolino-hotel-con-appartamenti-e-camere-r-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Via del Casone Ugolino, 24/24/32, 57022 Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casone-ugolino-hotel-con-appartamenti-e-camere-r-castagneto-carducci
- **sito:** https://www.casoneugolino.it/
- **Google Maps:** https://maps.google.com/?cid=4101578366109383407&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casone-ugolino-hotel-con-appartamenti-e-camere-r-castagneto-carducci.it.html

### 11. Country Hotel Zi Martino
- **id:** `bca331b5-645a-4f3b-a1a3-1aa9631c04c3`
- **source:** onboarding
- **slug:** `country-hotel-zi-martino-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Strada Provinciale Bolgherese, 262, 57022 San Giusto LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-hotel-zi-martino-castagneto-carducci
- **sito:** https://www.zimartino.com/
- **Google Maps:** https://maps.google.com/?cid=13478316919832134023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-hotel-zi-martino-castagneto-carducci.it.html

### 12. Etrusconia Hotel Castagneto Carducci
- **id:** `242648d4-8965-4673-ba74-559843b832f9`
- **source:** onboarding
- **slug:** `etrusconia-hotel-castagneto-carducci-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Via Walfredo della Gherardesca, 2, 57022 Marina di Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/etrusconia-hotel-castagneto-carducci-castagneto-carducci
- **sito:** http://www.etrusconia.it/
- **Google Maps:** https://maps.google.com/?cid=16479802288000338344&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/etrusconia-hotel-castagneto-carducci-castagneto-carducci.it.html

### 13. Hotel Carlo's
- **id:** `059859bc-3db2-4cf4-a104-bd67a6d91966`
- **source:** onboarding
- **slug:** `hotel-carlo-s-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** SP 329 Passo di Bocca di Valle, 266, 57022 Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-carlo-s-castagneto-carducci
- **sito:** https://www.hotelcarlos.it/
- **Google Maps:** https://maps.google.com/?cid=7891243629163946390&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-carlo-s-castagneto-carducci.it.html

### 14. Hotel Cucciolo
- **id:** `3bffafb6-61a5-4b1c-be67-2edecb25071d`
- **source:** onboarding
- **slug:** `hotel-cucciolo-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Via Vecchia Aurelia, 161, 57022 Donoratico LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cucciolo-castagneto-carducci
- **sito:** https://www.hotelcucciolo.com/
- **Google Maps:** https://maps.google.com/?cid=7540863729500708523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cucciolo-castagneto-carducci.it.html

### 15. Hotel i Ginepri
- **id:** `f582d5b9-bfbb-4f9b-86f4-f2f5b98fbc91`
- **source:** onboarding
- **slug:** `hotel-i-ginepri-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Viale Italia, 13, 57022 Marina di Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-i-ginepri-castagneto-carducci
- **sito:** http://www.hoteliginepri.it/
- **Google Maps:** https://maps.google.com/?cid=14555008320367132136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-i-ginepri-castagneto-carducci.it.html

### 16. Hotel Villa Bolgheri - Hotel di Nardo Group
- **id:** `9b974d39-ef12-4e49-9bce-bbd4e744816f`
- **source:** onboarding
- **slug:** `hotel-villa-bolgheri-hotel-di-nardo-group-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Via della Triglia, 4, 57022 Marina di Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-bolgheri-hotel-di-nardo-group-castagneto-carducci
- **sito:** https://www.hoteldinardogroup.com/hotel-villa-tirreno/
- **Google Maps:** https://maps.google.com/?cid=10854094559536037602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-bolgheri-hotel-di-nardo-group-castagneto-carducci.it.html

### 17. Hotel Villa Tirreno
- **id:** `b37327b7-cdbd-4d8d-90fe-8c461cf72074`
- **source:** onboarding
- **slug:** `hotel-villa-tirreno-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Via della Triglia, 4, 57022 Marina di Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-tirreno-castagneto-carducci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=697362776148238229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-tirreno-castagneto-carducci.it.html

### 18. LOCANDA ROMA sleep & food
- **id:** `90e96606-16df-4c99-a6a5-189f2af35dbc`
- **source:** onboarding
- **slug:** `locanda-roma-sleep-food-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Via Vecchia Aurelia, 183, 57024 Donoratico LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-roma-sleep-food-castagneto-carducci
- **sito:** https://www.lalocandaroma.com/
- **Google Maps:** https://maps.google.com/?cid=5191138316844395856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-roma-sleep-food-castagneto-carducci.it.html

### 19. Marina Di Castagneto Carducci
- **id:** `50ea2334-f4ff-45ee-8c7a-a42c1bd4eda0`
- **source:** onboarding
- **slug:** `marina-di-castagneto-carducci-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Via del Corallo, 3, 57022 Marina di Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marina-di-castagneto-carducci-castagneto-carducci
- **sito:** https://www.acaciamare.it/percorso-stradale-stabilimento-balneare-castagneto-carducci
- **Google Maps:** https://maps.google.com/?cid=4375141486327819684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marina-di-castagneto-carducci-castagneto-carducci.it.html

### 20. Paradú EcoVillage & Resort
- **id:** `1ff1d33b-a7bd-48bc-93ce-ec7c398b6fd9`
- **source:** onboarding
- **slug:** `paradu-ecovillage-resort-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Località Paradù, 383, 57022 Donoratico LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paradu-ecovillage-resort-castagneto-carducci
- **sito:** https://www.paraduresort.com/?utm_source=googlelocal&utm_medium=organic&utm_campaign=localtab
- **Google Maps:** https://maps.google.com/?cid=7680127320192030560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paradu-ecovillage-resort-castagneto-carducci.it.html

### 21. Relais Le Fornacelle
- **id:** `386707cb-cf50-4664-93b4-6fdf31dcb9d1`
- **source:** onboarding
- **slug:** `relais-le-fornacelle-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Loc. Le Fornacelle, 231, 57022 Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-le-fornacelle-castagneto-carducci
- **sito:** https://www.relaislefornacelle.com/
- **Google Maps:** https://maps.google.com/?cid=15962704292764058986&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-le-fornacelle-castagneto-carducci.it.html

### 22. Tombolo Talasso Resort
- **id:** `f657d68c-522d-4d18-aa19-63aabdbbf54d`
- **source:** onboarding
- **slug:** `tombolo-talasso-resort-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Via del Corallo, 3, 57022 Marina di Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tombolo-talasso-resort-castagneto-carducci
- **sito:** https://www.chgroup.eu/tombolo/
- **Google Maps:** https://maps.google.com/?cid=3709684220099713852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tombolo-talasso-resort-castagneto-carducci.it.html

### 23. Tuscany Hotel Alle Dune
- **id:** `b5132402-a513-47fc-b1e7-468dd7db228c`
- **source:** onboarding
- **slug:** `tuscany-hotel-alle-dune-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Via Milano, 14, 57022 Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tuscany-hotel-alle-dune-castagneto-carducci
- **sito:** https://www.alledune.com/?utm_source=google&utm_medium=mybusiness&utm_campaign=mybusiness&utm_content=gmb_site_link
- **Google Maps:** https://maps.google.com/?cid=14730577869445498312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tuscany-hotel-alle-dune-castagneto-carducci.it.html

### 24. Villa Curiel
- **id:** `a98be3bc-38bf-45d2-ac77-d13ae82a226c`
- **source:** onboarding
- **slug:** `villa-curiel-castagneto-carducci`
- **città:** Castagneto Carducci
- **indirizzo:** Via Antonio Gramsci, 4/C, 57022 Castagneto Carducci LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-curiel-castagneto-carducci
- **sito:** http://villacuriel.it/
- **Google Maps:** https://maps.google.com/?cid=7883783891634181226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-curiel-castagneto-carducci.it.html

### 25. Relais Castello di San Sebastiano Po
- **id:** `893c16b9-a924-4cbb-b52c-34d301e66238`
- **source:** onboarding
- **slug:** `relais-castello-di-san-sebastiano-po-castagneto-po`
- **città:** Castagneto Po
- **indirizzo:** Via Novarina, 9, 10020 San Sebastiano Da Po TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-castello-di-san-sebastiano-po-castagneto-po
- **sito:** http://www.castellosansebastiano.it/
- **Google Maps:** https://maps.google.com/?cid=10780430192761915759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-castello-di-san-sebastiano-po-castagneto-po.it.html

### 26. Agriturismo Cascina Varìe
- **id:** `d1aea460-453b-46e5-97d7-54a07cdaf307`
- **source:** onboarding
- **slug:** `agriturismo-cascina-varie-castagnito`
- **città:** Castagnito
- **indirizzo:** Via Variglie, 3, 12050 San Giuseppe CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-varie-castagnito
- **sito:** http://www.agriturismovarie.it/
- **Google Maps:** https://maps.google.com/?cid=15904593225808068649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-varie-castagnito.it.html

### 27. Agriturismo Costa Catterina
- **id:** `043eb4fa-34c7-4c04-8af5-6dbc46f0911d`
- **source:** onboarding
- **slug:** `agriturismo-costa-catterina-castagnito`
- **città:** Castagnito
- **indirizzo:** Via Castellinaldo, 14, 12050 Castagnito CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-costa-catterina-castagnito
- **sito:** https://costacatterina.com/
- **Google Maps:** https://maps.google.com/?cid=7672969689555390484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-costa-catterina-castagnito.it.html

### 28. Bed & Breakfast I Pini
- **id:** `46beb2b3-5d1f-44b4-aa62-761f6a21ad4c`
- **source:** onboarding
- **slug:** `bed-breakfast-i-pini-castagnito`
- **città:** Castagnito
- **indirizzo:** Via Alba, 28A, 12050 Castagnito CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-i-pini-castagnito
- **sito:** https://mitchell-recomends-you.eu/i-pini-bb-italy
- **Google Maps:** https://maps.google.com/?cid=15917491414872162023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-i-pini-castagnito.it.html

### 29. Bed and Breakfast MADERA
- **id:** `299f7353-9fbf-4b12-b5b7-ab6e938f59c2`
- **source:** onboarding
- **slug:** `bed-and-breakfast-madera-castagnito`
- **città:** Castagnito
- **indirizzo:** Frazione Bassi, 10, 12050 Bassi CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-madera-castagnito
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8491298109195835220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-madera-castagnito.it.html

### 30. Ca' dei Vini d'Alba
- **id:** `65f729d2-9e16-4a60-b1f1-1ab7b5f80441`
- **source:** onboarding
- **slug:** `ca-dei-vini-d-alba-castagnito`
- **città:** Castagnito
- **indirizzo:** Via Roma, 18, 12050 Castagnito CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-dei-vini-d-alba-castagnito
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4907686420952751586&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-dei-vini-d-alba-castagnito.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

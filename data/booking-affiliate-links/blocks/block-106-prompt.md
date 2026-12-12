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

## Batch 106 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Venus Sea Garden Hotel
- **id:** `0ed18f84-4930-470a-9137-5ae5c78767dd`
- **source:** onboarding
- **slug:** `venus-sea-garden-hotel-augusta`
- **città:** Augusta
- **indirizzo:** Via Pantelleria, 22, 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/venus-sea-garden-hotel-augusta
- **sito:** https://www.hotelscheck-in.com/venus-sea-garden-hotel/it/
- **Google Maps:** https://maps.google.com/?cid=14122629074700140488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/venus-sea-garden-hotel-augusta.it.html

### 2. Villa Dei Cesari
- **id:** `28dd5802-6003-497d-a6a6-3171d2fef22a`
- **source:** onboarding
- **slug:** `villa-dei-cesari-augusta`
- **città:** Augusta
- **indirizzo:** Via Barone Zuppello, 84, 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-dei-cesari-augusta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12763832791471525598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-dei-cesari-augusta.it.html

### 3. Villa Sant'Antonio
- **id:** `67ba04fd-214e-4633-92dc-716898d0c394`
- **source:** onboarding
- **slug:** `villa-sant-antonio-augusta`
- **città:** Augusta
- **indirizzo:** 96011 Augusta SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sant-antonio-augusta
- **sito:** https://sant-antonio.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=10673422010567119875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sant-antonio-augusta.it.html

### 4. B&B L'Oasi
- **id:** `0f7e80d3-97af-482c-80ff-e73873e9960a`
- **source:** onboarding
- **slug:** `b-b-l-oasi-auletta`
- **città:** Auletta
- **indirizzo:** Strada Regionale 94a, 84031 Auletta SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-oasi-auletta
- **sito:** https://oasi.itahotel.top/
- **Google Maps:** https://maps.google.com/?cid=14421570436604835487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-oasi-auletta.it.html

### 5. Hotel Terme Capasso
- **id:** `cfe99c5c-8efc-4fa3-960a-5fd573a3407e`
- **source:** onboarding
- **slug:** `hotel-terme-capasso-auletta`
- **città:** Auletta
- **indirizzo:** Via Nazionale Bagni, 100/2 km, 84024 Sa SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-capasso-auletta
- **sito:** http://www.termecapasso.it/it
- **Google Maps:** https://maps.google.com/?cid=2304713039095840188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-capasso-auletta.it.html

### 6. Palazzo Gentilizio de Maffutiis
- **id:** `aaeab21a-d460-4533-97c8-0c9f83ec1f12`
- **source:** onboarding
- **slug:** `palazzo-gentilizio-de-maffutiis-auletta`
- **città:** Auletta
- **indirizzo:** Via Luca Beatrice, 84031 Auletta SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-gentilizio-de-maffutiis-auletta
- **sito:** http://www.palazzodemaffutiis.com/index.php/home/
- **Google Maps:** https://maps.google.com/?cid=3845451757034722530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-gentilizio-de-maffutiis-auletta.it.html

### 7. A Casa Di Marilù
- **id:** `7a188068-ed8b-4bdc-8e5a-05808b4879ca`
- **source:** onboarding
- **slug:** `a-casa-di-marilu-aulla`
- **città:** Aulla
- **indirizzo:** Via San Rocco, 32, 54035 Pulica MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-marilu-aulla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11033408669988096758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-marilu-aulla.it.html

### 8. B&B Aulla Torre di San Caprasio
- **id:** `efd5134a-9c92-4aa0-98dc-abcf1b79a3bd`
- **source:** onboarding
- **slug:** `b-b-aulla-torre-di-san-caprasio-aulla`
- **città:** Aulla
- **indirizzo:** Piazza L. Corbani, 6, 54011 Aulla MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aulla-torre-di-san-caprasio-aulla
- **sito:** https://bnbsancaprasio.com/
- **Google Maps:** https://maps.google.com/?cid=2745137220746465931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aulla-torre-di-san-caprasio-aulla.it.html

### 9. B&B Ca' di Megoto
- **id:** `3b83c35f-13c4-4c52-95de-6af4d0004138`
- **source:** onboarding
- **slug:** `b-b-ca-di-megoto-aulla`
- **città:** Aulla
- **indirizzo:** Via Collina, 8, 54011 Aulla MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-di-megoto-aulla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17247024247328148129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-di-megoto-aulla.it.html

### 10. B&B Tenuta CampoMagliano
- **id:** `33a8a066-f8cc-45b4-a658-4273e679d813`
- **source:** onboarding
- **slug:** `b-b-tenuta-campomagliano-aulla`
- **città:** Aulla
- **indirizzo:** Via Pratomedici, 13, 54011 Bigliolo MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tenuta-campomagliano-aulla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2358670717869428445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tenuta-campomagliano-aulla.it.html

### 11. Bed & Bike aulla
- **id:** `5cc69fc5-19ea-4cd5-a042-48acdec2c5a0`
- **source:** onboarding
- **slug:** `bed-bike-aulla-aulla`
- **città:** Aulla
- **indirizzo:** Via Cerri, 71/73, 54011 Aulla MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-bike-aulla-aulla
- **sito:** https://bedebike.it/
- **Google Maps:** https://maps.google.com/?cid=5610591187382537168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-bike-aulla-aulla.it.html

### 12. Casa dolce casa
- **id:** `6e295b5d-a923-43b9-9822-d1a727485c3c`
- **source:** onboarding
- **slug:** `casa-dolce-casa-aulla`
- **città:** Aulla
- **indirizzo:** Via I Maggio, 147, 54028 Villafranca in Lunigiana MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dolce-casa-aulla
- **sito:** https://www.bed-and-breakfast.it/ar/
- **Google Maps:** https://maps.google.com/?cid=4095725655112873483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dolce-casa-aulla.it.html

### 13. Dalla Gina e Paolino B&B
- **id:** `11ce024c-da26-413a-ad8a-6ddf88d52598`
- **source:** onboarding
- **slug:** `dalla-gina-e-paolino-b-b-aulla`
- **città:** Aulla
- **indirizzo:** Via selva, 6, 54011 Aulla MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dalla-gina-e-paolino-b-b-aulla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4343352272397180504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dalla-gina-e-paolino-b-b-aulla.it.html

### 14. Demy Hotel
- **id:** `2005f751-cdc5-4c72-9f73-5606c7463476`
- **source:** onboarding
- **slug:** `demy-hotel-aulla`
- **città:** Aulla
- **indirizzo:** Via A. Salucci, 9, 54011 Aulla MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/demy-hotel-aulla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5498585980529322776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/demy-hotel-aulla.it.html

### 15. La Casa di Manù
- **id:** `21b96658-3f29-495c-ac9c-bfbf370a3bae`
- **source:** onboarding
- **slug:** `la-casa-di-manu-aulla`
- **città:** Aulla
- **indirizzo:** Via Stadano, 45, 54010 Aulla MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-manu-aulla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4847966328325242311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-manu-aulla.it.html

### 16. Locanda da Marì
- **id:** `e88d04f8-3b13-4435-8db6-ef4212a2b8ea`
- **source:** onboarding
- **slug:** `locanda-da-mari-aulla`
- **città:** Aulla
- **indirizzo:** Via Malacosta, 2B, 54011 Aulla MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-da-mari-aulla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12165392874074007272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-da-mari-aulla.it.html

### 17. Lunezia Resort
- **id:** `23babbee-5781-4db2-a9b7-75c9f388495a`
- **source:** onboarding
- **slug:** `lunezia-resort-aulla`
- **città:** Aulla
- **indirizzo:** 54011 Aulla MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lunezia-resort-aulla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8095910086654644014&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lunezia-resort-aulla.it.html

### 18. Relais San Filippo in Sogaglia
- **id:** `9bc1c5a2-7644-40e8-a6b6-04308387c038`
- **source:** onboarding
- **slug:** `relais-san-filippo-in-sogaglia-aulla`
- **città:** Aulla
- **indirizzo:** Località Sogaglia, 6, 54026 Pieve MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-san-filippo-in-sogaglia-aulla
- **sito:** http://www.sogaglia.com/
- **Google Maps:** https://maps.google.com/?cid=1011343634254821180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-san-filippo-in-sogaglia-aulla.it.html

### 19. Villa Borgo degli artisti boutique rooms
- **id:** `02698f9c-8b2b-4174-a917-403f3da43c46`
- **source:** onboarding
- **slug:** `villa-borgo-degli-artisti-boutique-rooms-aulla`
- **città:** Aulla
- **indirizzo:** Via Colletto, 12, 54011 Canova MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-borgo-degli-artisti-boutique-rooms-aulla
- **sito:** https://www.eremodeipoeti.com/
- **Google Maps:** https://maps.google.com/?cid=6852812034640464309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-borgo-degli-artisti-boutique-rooms-aulla.it.html

### 20. B&B La Locanda del Cinghiale
- **id:** `2d803e7e-0f6a-42a4-91f9-4e5008d458df`
- **source:** onboarding
- **slug:** `b-b-la-locanda-del-cinghiale-aurano`
- **città:** Aurano
- **indirizzo:** Via Roma, 11, 28812 Aurano VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-locanda-del-cinghiale-aurano
- **sito:** https://www.lalocandadelcinghiale.it/
- **Google Maps:** https://maps.google.com/?cid=9451484132593981680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-locanda-del-cinghiale-aurano.it.html

### 21. Bed & Breakfast CA' DEL PITUR di Cicogna
- **id:** `40301513-aee5-4636-aec9-f7f6035234cc`
- **source:** onboarding
- **slug:** `bed-breakfast-ca-del-pitur-di-cicogna-aurano`
- **città:** Aurano
- **indirizzo:** Via Borgonuovo, 1, 28801 Cicogna VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-ca-del-pitur-di-cicogna-aurano
- **sito:** http://www.cadelpitur.it/
- **Google Maps:** https://maps.google.com/?cid=9372841234148572883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-ca-del-pitur-di-cicogna-aurano.it.html

### 22. Luxury Italy Apartments
- **id:** `240c5cd1-b284-4ab5-bcac-87c0e461a30b`
- **source:** onboarding
- **slug:** `luxury-italy-apartments-aurano`
- **città:** Aurano
- **indirizzo:** Vicolo Jacchini, 6, 28921 Intra VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-italy-apartments-aurano
- **sito:** http://www.luxuryitalyapartments.com/
- **Google Maps:** https://maps.google.com/?cid=8418454551100070216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-italy-apartments-aurano.it.html

### 23. Ostello Val Grande
- **id:** `6698ff10-cfc7-4744-8f03-59a05c4142f2`
- **source:** onboarding
- **slug:** `ostello-val-grande-aurano`
- **città:** Aurano
- **indirizzo:** Via Borgonuovo, 2, 28801 Cicogna VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-val-grande-aurano
- **sito:** http://visitvalgrande.it/
- **Google Maps:** https://maps.google.com/?cid=2255621471101300877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-val-grande-aurano.it.html

### 24. Agriturismo Agagin
- **id:** `fc0b2225-5146-4ab9-9383-8ff644a52a60`
- **source:** onboarding
- **slug:** `agriturismo-agagin-aurigo`
- **città:** Aurigo
- **indirizzo:** Via Regina Margherita, 62, 18010 Agaggio Inferiore IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-agagin-aurigo
- **sito:** http://agriturismo-agagin.org.es/
- **Google Maps:** https://maps.google.com/?cid=1766333788932141833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-agagin-aurigo.it.html

### 25. Hotel Ristorante La Pineta
- **id:** `d85a3a11-38b7-4743-88ee-b36ee08e5072`
- **source:** onboarding
- **slug:** `hotel-ristorante-la-pineta-aurigo`
- **città:** Aurigo
- **indirizzo:** Via Torino, 1, 18026 Colle San Bartolomeo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-la-pineta-aurigo
- **sito:** https://hotel-ristorante-la-pineta.viaggiareconstile.top/
- **Google Maps:** https://maps.google.com/?cid=9772660967502553765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-la-pineta-aurigo.it.html

### 26. A casa di Ada B&B
- **id:** `98569be3-f2d3-4cae-b942-62331997c487`
- **source:** onboarding
- **slug:** `a-casa-di-ada-b-b-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Noà, 44, 32045 Santo Stefano di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-ada-b-b-auronzo-di-cadore
- **sito:** https://detailhotel.eu/a-casa-di-ada-italy
- **Google Maps:** https://maps.google.com/?cid=967220443383888969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-ada-b-b-auronzo-di-cadore.it.html

### 27. Affittacamere Al Rucksack
- **id:** `74bf9b4a-eca4-4034-983c-7fbd08fb18a4`
- **source:** onboarding
- **slug:** `affittacamere-al-rucksack-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Prof. Carlo Pais, 16, 32041 Auronzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-al-rucksack-auronzo-di-cadore
- **sito:** http://www.alrucksack.com/
- **Google Maps:** https://maps.google.com/?cid=14765429339209161795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-al-rucksack-auronzo-di-cadore.it.html

### 28. Agriturismo Moiè
- **id:** `38cac0f8-144d-431b-999c-fe36fedcf576`
- **source:** onboarding
- **slug:** `agriturismo-moie-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Valgrande, 52, 32040 Padola BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-moie-auronzo-di-cadore
- **sito:** http://www.agriturismomoie.it/
- **Google Maps:** https://maps.google.com/?cid=16298101073248162247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-moie-auronzo-di-cadore.it.html

### 29. Albergo Juventus
- **id:** `3c2861ea-54ff-4d94-a948-3f7d17c87cd0`
- **source:** onboarding
- **slug:** `albergo-juventus-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Padova, 26, 32041 Auronzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-juventus-auronzo-di-cadore
- **sito:** http://www.dolomitihotel.it/
- **Google Maps:** https://maps.google.com/?cid=16390302530822723570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-juventus-auronzo-di-cadore.it.html

### 30. B&B Abete Bianco
- **id:** `316930b0-0c69-4675-89d6-fdb2914a43db`
- **source:** onboarding
- **slug:** `b-b-abete-bianco-auronzo-di-cadore`
- **città:** Auronzo di Cadore
- **indirizzo:** Via Cima Gogna, 17, 32041 Auronzo di Cadore BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-abete-bianco-auronzo-di-cadore
- **sito:** https://bandb-abete-bianco.jimdosite.com/
- **Google Maps:** https://maps.google.com/?cid=15984593791330325970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-abete-bianco-auronzo-di-cadore.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

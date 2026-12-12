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

## Batch 249 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Bar Albergo Ristorante Mantovani
- **id:** `42300b02-5aba-4560-95a9-32d4d28e8fdf`
- **source:** onboarding
- **slug:** `bar-albergo-ristorante-mantovani-calestano`
- **città:** Calestano
- **indirizzo:** V. Giuseppe Mazzini, 2, 43030 Calestano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bar-albergo-ristorante-mantovani-calestano
- **sito:** https://bar-albergo-ristorante-mantovani.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=16652482567744288421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bar-albergo-ristorante-mantovani-calestano.it.html

### 2. BB Cancabaia Parma
- **id:** `d67a5cc6-8ac6-4d39-8a40-b3429bc4072d`
- **source:** onboarding
- **slug:** `bb-cancabaia-parma-calestano`
- **città:** Calestano
- **indirizzo:** Via Martiri della Libertà, 70, 43037 Lesignano de' Bagni PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-cancabaia-parma-calestano
- **sito:** https://www.cancabaia.com/
- **Google Maps:** https://maps.google.com/?cid=2938699646576896585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-cancabaia-parma-calestano.it.html

### 3. La Rasora
- **id:** `fc5cde06-b85c-4402-a80f-d56903f0c7c2`
- **source:** onboarding
- **slug:** `la-rasora-calestano`
- **città:** Calestano
- **indirizzo:** Str. Val Sporzana, 1, 43045 Fornovo di Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rasora-calestano
- **sito:** http://www.larasora.com/
- **Google Maps:** https://maps.google.com/?cid=6605057348992005844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rasora-calestano.it.html

### 4. La Stanza dei Ventagli
- **id:** `d18575dc-4f71-4f78-9b19-019f173e5501`
- **source:** onboarding
- **slug:** `la-stanza-dei-ventagli-calestano`
- **città:** Calestano
- **indirizzo:** Via Pascoli, 3, 43030 Calestano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-stanza-dei-ventagli-calestano
- **sito:** https://beb.it/lastanzadeiventagli
- **Google Maps:** https://maps.google.com/?cid=10575507944385119199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-stanza-dei-ventagli-calestano.it.html

### 5. Le Spine B&B
- **id:** `53a4a6a8-ac04-4347-bb7b-02d3f599ddf0`
- **source:** onboarding
- **slug:** `le-spine-b-b-calestano`
- **città:** Calestano
- **indirizzo:** Loc, 43042 Cavazzola PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-spine-b-b-calestano
- **sito:** https://lespineberceto.it/
- **Google Maps:** https://maps.google.com/?cid=10408753806963147471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-spine-b-b-calestano.it.html

### 6. Liudmila BB Viazzano
- **id:** `04955253-ee15-4b28-9935-30c634e6941e`
- **source:** onboarding
- **slug:** `liudmila-bb-viazzano-calestano`
- **città:** Calestano
- **indirizzo:** Str. del Pagano, 99, 43040 Varano de' Melegari PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/liudmila-bb-viazzano-calestano
- **sito:** https://www.liudmilabbviazzano.com/
- **Google Maps:** https://maps.google.com/?cid=14689505056380424410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/liudmila-bb-viazzano-calestano.it.html

### 7. Agriturismo della Barcareccia
- **id:** `34adcfc2-db64-467c-92d0-215124d72419`
- **source:** onboarding
- **slug:** `agriturismo-della-barcareccia-calice-al-cornoviglio`
- **città:** Calice al Cornoviglio
- **indirizzo:** Loc. Borra di Cuccaro, 19020 Calice Al Cornoviglio SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-della-barcareccia-calice-al-cornoviglio
- **sito:** https://agriturismo-della-barcareccia.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=3803460224172494967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-della-barcareccia-calice-al-cornoviglio.it.html

### 8. Agriturismo I Due Ghiri - 5 Terre - Calice al Cornoviglio
- **id:** `08d3ec75-eaec-49ab-98a2-a6f6d4e61ecd`
- **source:** onboarding
- **slug:** `agriturismo-i-due-ghiri-5-terre-calice-al-cornov-calice-al-cornoviglio`
- **città:** Calice al Cornoviglio
- **indirizzo:** Località Usurana, 1, 19020 Usurana SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-due-ghiri-5-terre-calice-al-cornov-calice-al-cornoviglio
- **sito:** https://agriturismoidueghiri.com/
- **Google Maps:** https://maps.google.com/?cid=12800816045657466009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-due-ghiri-5-terre-calice-al-cornov-calice-al-cornoviglio.it.html

### 9. Agriturismo La Debbia Ranch
- **id:** `8f54fc94-0d83-4061-a543-379b45a94df5`
- **source:** onboarding
- **slug:** `agriturismo-la-debbia-ranch-calice-al-cornoviglio`
- **città:** Calice al Cornoviglio
- **indirizzo:** 19020, località la debbia, di, 19020 Rocchetta di Vara SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-debbia-ranch-calice-al-cornoviglio
- **sito:** https://agriturismo-la-debbia-ranch.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=12755508623252646615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-debbia-ranch-calice-al-cornoviglio.it.html

### 10. Albergo " La Greppia " IT045013A1DAL7ET9C
- **id:** `5b9ecbb9-ca2d-4fd3-af6c-220253fa4e26`
- **source:** onboarding
- **slug:** `albergo-la-greppia-it045013a1dal7et9c-calice-al-cornoviglio`
- **città:** Calice al Cornoviglio
- **indirizzo:** V. Provinciale, 3, 54010 Montedivalli-chiesa MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-greppia-it045013a1dal7et9c-calice-al-cornoviglio
- **sito:** http://www.lagreppia.it/
- **Google Maps:** https://maps.google.com/?cid=10488667249330581226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-greppia-it045013a1dal7et9c-calice-al-cornoviglio.it.html

### 11. Albergo Manganelli
- **id:** `10f0f5f9-bd40-4d5d-b790-2a2aa37f38cc`
- **source:** onboarding
- **slug:** `albergo-manganelli-calice-al-cornoviglio`
- **città:** Calice al Cornoviglio
- **indirizzo:** P.za S. Nicolò, 5, 54028 Villafranca in Lunigiana MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-manganelli-calice-al-cornoviglio
- **sito:** http://www.albergomanganelli.com/
- **Google Maps:** https://maps.google.com/?cid=11022035766610734596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-manganelli-calice-al-cornoviglio.it.html

### 12. B&B Impronte nel bosco
- **id:** `9291b742-8bbc-4168-8540-7b691b554f92`
- **source:** onboarding
- **slug:** `b-b-impronte-nel-bosco-calice-al-cornoviglio`
- **città:** Calice al Cornoviglio
- **indirizzo:** Località Pantanelli, 14, 19020 Calice al Cornoviglio SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-impronte-nel-bosco-calice-al-cornoviglio
- **sito:** https://www.improntenelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=5028988531077760444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-impronte-nel-bosco-calice-al-cornoviglio.it.html

### 13. Hotel La Trigola
- **id:** `469770ee-598c-4756-88c7-1969039acd0d`
- **source:** onboarding
- **slug:** `hotel-la-trigola-calice-al-cornoviglio`
- **città:** Calice al Cornoviglio
- **indirizzo:** Via Antonio Gramsci, 65, 19037 Santo Stefano di Magra SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-trigola-calice-al-cornoviglio
- **sito:** http://hotellatrigola.it/
- **Google Maps:** https://maps.google.com/?cid=15882946055410966261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-trigola-calice-al-cornoviglio.it.html

### 14. Locanda l'Aia di Piero
- **id:** `edc16a87-8548-49f7-acce-7d2933543786`
- **source:** onboarding
- **slug:** `locanda-l-aia-di-piero-calice-al-cornoviglio`
- **città:** Calice al Cornoviglio
- **indirizzo:** Via Provinciale, 8, 19020 Valdonica SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-l-aia-di-piero-calice-al-cornoviglio
- **sito:** http://www.locandadapiero.it/
- **Google Maps:** https://maps.google.com/?cid=1431251759372262165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-l-aia-di-piero-calice-al-cornoviglio.it.html

### 15. BeB Diavolo Furbetto
- **id:** `f2b1ecbc-3685-4f43-83a6-2ebff4f99508`
- **source:** onboarding
- **slug:** `beb-diavolo-furbetto-calice-ligure`
- **città:** Calice Ligure
- **indirizzo:** Via Guglielmo Marconi, 25, 17020 Feglino SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-diavolo-furbetto-calice-ligure
- **sito:** http://www.bebdiavolofurbetto.it/
- **Google Maps:** https://maps.google.com/?cid=9277162023200414274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-diavolo-furbetto-calice-ligure.it.html

### 16. Casa Viola dimora di campagna
- **id:** `c19533fc-3408-474e-83a1-8fd3a05437e6`
- **source:** onboarding
- **slug:** `casa-viola-dimora-di-campagna-calice-ligure`
- **città:** Calice Ligure
- **indirizzo:** Via Bricco, Via Emilio Scanavino, 2, 17020 Calice Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-viola-dimora-di-campagna-calice-ligure
- **sito:** https://bebcasaviola.com/
- **Google Maps:** https://maps.google.com/?cid=17139611861775723601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-viola-dimora-di-campagna-calice-ligure.it.html

### 17. L'erica
- **id:** `830a3f6e-541f-4d1b-98dd-8252df3737ab`
- **source:** onboarding
- **slug:** `l-erica-calice-ligure`
- **città:** Calice Ligure
- **indirizzo:** Piazza Annunziata, 3, 17024 Gorra SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-erica-calice-ligure
- **sito:** http://lericagorra.it/
- **Google Maps:** https://maps.google.com/?cid=17069351497939410499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-erica-calice-ligure.it.html

### 18. La Rocca di Campogrande
- **id:** `d9f06c78-4d66-48ed-bf3a-7fa136871a4f`
- **source:** onboarding
- **slug:** `la-rocca-di-campogrande-calice-ligure`
- **città:** Calice Ligure
- **indirizzo:** Via Campogrande, 25, 17020 Calice Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rocca-di-campogrande-calice-ligure
- **sito:** http://www.laroccadicampogrande.com/
- **Google Maps:** https://maps.google.com/?cid=15580281189495429894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rocca-di-campogrande-calice-ligure.it.html

### 19. Nelly G
- **id:** `282d3ff6-0e30-4e92-8e93-4fdcdd1af2fd`
- **source:** onboarding
- **slug:** `nelly-g-altare`
- **città:** Calice Ligure
- **indirizzo:** Via Canto di Sopra, 26, 17020 Calice Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nelly-g-altare
- **sito:** http://www.bbnellyg.com/
- **Google Maps:** https://maps.google.com/?cid=12386961939621364240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nelly-g-altare.it.html

### 20. Trattoria Locanda Piemontese
- **id:** `1a5e8917-de18-4eb8-bb14-3524614c0a8e`
- **source:** onboarding
- **slug:** `trattoria-locanda-piemontese-calice-ligure`
- **città:** Calice Ligure
- **indirizzo:** Piazza Massa, 4, 17020 Calice Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-locanda-piemontese-calice-ligure
- **sito:** https://www.locandaviola.it/
- **Google Maps:** https://maps.google.com/?cid=18061512573029139557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-locanda-piemontese-calice-ligure.it.html

### 21. Azzurra Aparthotel
- **id:** `505b26bb-bfcd-4129-a77d-4651b0d489b9`
- **source:** onboarding
- **slug:** `azzurra-aparthotel-calimera`
- **città:** Calimera
- **indirizzo:** Viale Virgilio, 94, 73021 Calimera LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azzurra-aparthotel-calimera
- **sito:** https://www.azzurraaparthotel.it/
- **Google Maps:** https://maps.google.com/?cid=814797449271740093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azzurra-aparthotel-calimera.it.html

### 22. Casa Calasso B&B
- **id:** `58b3c84f-af74-4c91-88ba-fbd9559ec70e`
- **source:** onboarding
- **slug:** `casa-calasso-b-b-calimera`
- **città:** Calimera
- **indirizzo:** Via Giorgio Castriota 136, 73021 Calimera LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-calasso-b-b-calimera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7345642127361563229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-calasso-b-b-calimera.it.html

### 23. Il Geranio B&B
- **id:** `86564761-9ec1-411c-9cf6-0c6d7ccdba60`
- **source:** onboarding
- **slug:** `il-geranio-b-b-calimera`
- **città:** Calimera
- **indirizzo:** Via Santa Lucia, 23, 73020 Calimera LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-geranio-b-b-calimera
- **sito:** https://casa-del-geranio.guideditalia.top/
- **Google Maps:** https://maps.google.com/?cid=17535912757164083469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-geranio-b-b-calimera.it.html

### 24. Il Giardino dei Gelsi
- **id:** `6bbc4727-4dfb-4387-8d5e-e53cf6bed499`
- **source:** onboarding
- **slug:** `il-giardino-dei-gelsi-calimera`
- **città:** Calimera
- **indirizzo:** Via Calimera, 73010 Caprarica di Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-dei-gelsi-calimera
- **sito:** http://www.giardinodeigelsi.it/
- **Google Maps:** https://maps.google.com/?cid=2183702241617323850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-dei-gelsi-calimera.it.html

### 25. Masseria Rifisa Agriresort
- **id:** `e65b3d1d-8a5c-4f42-b1a5-903fa7c85340`
- **source:** onboarding
- **slug:** `masseria-rifisa-agriresort-calimera`
- **città:** Calimera
- **indirizzo:** Via Martiri D'Otranto, 73010 Caprarica di Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-rifisa-agriresort-calimera
- **sito:** https://www.masseriarifisa.it/
- **Google Maps:** https://maps.google.com/?cid=14347958429747720010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-rifisa-agriresort-calimera.it.html

### 26. Ospiti di Mimma B&B
- **id:** `a91724aa-e2f3-4c5a-8026-0652ee8f87d5`
- **source:** onboarding
- **slug:** `ospiti-di-mimma-b-b-calimera`
- **città:** Calimera
- **indirizzo:** Via Vittorio Veneto, 46, 73021 Calimera LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ospiti-di-mimma-b-b-calimera
- **sito:** https://beb.it/ospitidimimma
- **Google Maps:** https://maps.google.com/?cid=7328497222953271514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ospiti-di-mimma-b-b-calimera.it.html

### 27. Sea & Blue Sky 1A
- **id:** `3ec75ac9-0c9d-4c34-ac8a-20f178c33a66`
- **source:** onboarding
- **slug:** `sea-blue-sky-1a-calimera`
- **città:** Calimera
- **indirizzo:** Via Brizio Marra, 24/int. 1A, 73021 Calimera LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sea-blue-sky-1a-calimera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14539884079152620003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sea-blue-sky-1a-calimera.it.html

### 28. Tenuta Masseria Del Gallo
- **id:** `16a17747-308d-4fce-9621-3d0c9576b177`
- **source:** onboarding
- **slug:** `tenuta-masseria-del-gallo-calimera`
- **città:** Calimera
- **indirizzo:** Via Europa, 162, 73021 Calimera LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-masseria-del-gallo-calimera
- **sito:** http://www.tenutamasseriadelgallo.it/
- **Google Maps:** https://maps.google.com/?cid=5206332176877038760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-masseria-del-gallo-calimera.it.html

### 29. Zia Cesaria
- **id:** `48171033-5d67-44f0-b1d0-011c41bb2c70`
- **source:** onboarding
- **slug:** `zia-cesaria-calimera`
- **città:** Calimera
- **indirizzo:** Via Costantinopoli, 56, 73021 Calimera LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zia-cesaria-calimera
- **sito:** http://www.ziacesaria.it/
- **Google Maps:** https://maps.google.com/?cid=1656553325780881248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zia-cesaria-calimera.it.html

### 30. Agriturismo "A un tiro di schioppo"
- **id:** `51afced0-037b-4d2b-99b2-5feef8be872e`
- **source:** onboarding
- **slug:** `agriturismo-a-un-tiro-di-schioppo-calitri`
- **città:** Calitri
- **indirizzo:** Contrada Valle Santa Maria, 83045 Calitri AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-a-un-tiro-di-schioppo-calitri
- **sito:** https://ruralis.com/
- **Google Maps:** https://maps.google.com/?cid=12907096322195922035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-a-un-tiro-di-schioppo-calitri.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

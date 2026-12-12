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

## Batch 144 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Locanda 2 Camini - hotel b&b
- **id:** `053285c5-0a4b-4bae-8da7-4d60cbb8b567`
- **source:** onboarding
- **slug:** `locanda-2-camini-hotel-b-b-baselga-di-pin`
- **città:** Baselga di Pinè
- **indirizzo:** Via del 26 Maggio, 38042 Baselga di Pinè TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-2-camini-hotel-b-b-baselga-di-pin
- **sito:** http://www.locanda2camini.it/
- **Google Maps:** https://maps.google.com/?cid=6098479890925815573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-2-camini-hotel-b-b-baselga-di-pin.it.html

### 2. Agriturismo Castello
- **id:** `2f9a91d4-dbe4-441f-b226-0d9aeae58f35`
- **source:** onboarding
- **slug:** `agriturismo-castello-baselice`
- **città:** Baselice
- **indirizzo:** Contrada Castello, 9, 82020 San Giorgio La Molara BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-castello-baselice
- **sito:** http://www.agriturismocastello.it/
- **Google Maps:** https://maps.google.com/?cid=14579918093477450071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-castello-baselice.it.html

### 3. Agriturismo Regio Tratturo
- **id:** `064d6416-39b8-477c-9771-97d2e760d5fc`
- **source:** onboarding
- **slug:** `agriturismo-regio-tratturo-alberona`
- **città:** Baselice
- **indirizzo:** Strada Provinciale 30, Baselice, BN, 82020 Baselice BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-regio-tratturo-alberona
- **sito:** http://www.ilregiotratturo.it/
- **Google Maps:** https://maps.google.com/?cid=14490481374753799264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-regio-tratturo-alberona.it.html

### 4. B&b Borgo Sciugolo
- **id:** `f7c9f959-6cbf-4323-bb79-16c325a4124b`
- **source:** onboarding
- **slug:** `b-b-borgo-sciugolo-alberona`
- **città:** Baselice
- **indirizzo:** Via Sciugolo, 2b, 82020 Baselice BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-sciugolo-alberona
- **sito:** https://beb.it/borgosciugolo
- **Google Maps:** https://maps.google.com/?cid=9002480625191005507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-sciugolo-alberona.it.html

### 5. Hotel Motel Daniel
- **id:** `88fa6c11-a890-4dd4-94ef-69f578440d6b`
- **source:** onboarding
- **slug:** `hotel-motel-daniel-basiano`
- **città:** Basiano
- **indirizzo:** Vle delle Industrie, 6, 20060 Basiano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-daniel-basiano
- **sito:** https://www.hoteldaniel-basiano.it/
- **Google Maps:** https://maps.google.com/?cid=2761465638516781673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-daniel-basiano.it.html

### 6. BB Marilena affittacamere - Basic Triple Room with Shared Bathroom
- **id:** `08e306c7-0fb2-49af-ba6d-670aaf8f3179`
- **source:** onboarding
- **slug:** `bb-marilena-affittacamere-basic-triple-room-with-basic`
- **città:** Basicò
- **indirizzo:** 87074 Rocca Imperiale Marina CS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-marilena-affittacamere-basic-triple-room-with-basic
- **sito:** https://www.bluepillow.it/search/61eeede5113b0ba9fb93eb98/342743002?dest=bkng&cat=House&lat=40.10185&lng=16.61583&language=it
- **Google Maps:** https://maps.google.com/?cid=5172659347922401270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-marilena-affittacamere-basic-triple-room-with-basic.it.html

### 7. BED & BREAKFAST PL PALACE
- **id:** `73623ff1-3e30-42f6-81e5-361d53427533`
- **source:** onboarding
- **slug:** `bed-breakfast-pl-palace-basic`
- **città:** Basicò
- **indirizzo:** Largo Guglielmo Marconi, 15, 70010 Sammichele di Bari BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-pl-palace-basic
- **sito:** https://bedbreakfastplpalace.traveleto.com/
- **Google Maps:** https://maps.google.com/?cid=17611970978195981292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-pl-palace-basic.it.html

### 8. A Casa di Grace
- **id:** `eae785bc-0c02-4e10-9b23-a9f091801a8d`
- **source:** onboarding
- **slug:** `a-casa-di-grace-basiglio`
- **città:** Basiglio
- **indirizzo:** Residenza Golfo, Via Giotto, 2, 20079 Basiglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-grace-basiglio
- **sito:** https://stayedhotel.eu/a-casa-di-grace-milano-3-basiglio-italy
- **Google Maps:** https://maps.google.com/?cid=17135110840427681167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-grace-basiglio.it.html

### 9. Agriturismo Le Risaie
- **id:** `98c94fe0-d13a-4822-80ab-9df6e9b6cae5`
- **source:** onboarding
- **slug:** `agriturismo-le-risaie-basiglio`
- **città:** Basiglio
- **indirizzo:** Piazza Monsignor Rossi, 2, 20079 Basiglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-risaie-basiglio
- **sito:** http://agriturismolerisaie.it/
- **Google Maps:** https://maps.google.com/?cid=929634534436145850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-risaie-basiglio.it.html

### 10. B&B Botton d'Oro
- **id:** `373851f6-6fb3-40c1-8e1d-5a983d5dfb28`
- **source:** onboarding
- **slug:** `b-b-botton-d-oro-basiglio`
- **città:** Basiglio
- **indirizzo:** Via Giuseppe Verdi, 5D, 20079 Basiglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-botton-d-oro-basiglio
- **sito:** http://www.bottondorobasiglio.com/
- **Google Maps:** https://maps.google.com/?cid=16421814409199882884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-botton-d-oro-basiglio.it.html

### 11. B&B Botton D’Oro 2
- **id:** `acde08a1-6135-41c6-9a30-d03e4f15c8db`
- **source:** onboarding
- **slug:** `b-b-botton-d-oro-2-basiglio`
- **città:** Basiglio
- **indirizzo:** Via G. Verdi, Residenza Ontani, 212, 20080 Basiglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-botton-d-oro-2-basiglio
- **sito:** http://www.bottondorodue.it/
- **Google Maps:** https://maps.google.com/?cid=12540024987104605949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-botton-d-oro-2-basiglio.it.html

### 12. B&B La Dimora di Charme
- **id:** `a1475656-0805-4287-bc90-5467d6e959de`
- **source:** onboarding
- **slug:** `b-b-la-dimora-di-charme-basiglio`
- **città:** Basiglio
- **indirizzo:** Via Cristoforo Colombo, 20079 Basiglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-dimora-di-charme-basiglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9255569173356519870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-dimora-di-charme-basiglio.it.html

### 13. BB I Salici
- **id:** `91f7dac3-c3a4-4d6a-ac11-340268aeb9ae`
- **source:** onboarding
- **slug:** `bb-i-salici-basiglio`
- **città:** Basiglio
- **indirizzo:** Via Giuseppe Verdi, Salici 132, 20079 Basiglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-i-salici-basiglio
- **sito:** http://www.bbisalici.it/
- **Google Maps:** https://maps.google.com/?cid=4964066067489829296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-i-salici-basiglio.it.html

### 14. Corte Basiglio
- **id:** `364cc552-d14d-4533-89e7-56f3c5f3bbe1`
- **source:** onboarding
- **slug:** `corte-basiglio-basiglio`
- **città:** Basiglio
- **indirizzo:** Via Privata Gennari, 1, 20079 Basiglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-basiglio-basiglio
- **sito:** https://www.cortebasiglio.com/
- **Google Maps:** https://maps.google.com/?cid=10176531961195725855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-basiglio-basiglio.it.html

### 15. Ristorante La Pergola
- **id:** `2f17cc40-671b-4ff5-97a8-84688e98c5ba`
- **source:** onboarding
- **slug:** `ristorante-la-pergola-basiglio`
- **città:** Basiglio
- **indirizzo:** Strada Statale dei Giovi, 23 20058, 20058 Badile MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-la-pergola-basiglio
- **sito:** https://www.lapergolazibido.com/
- **Google Maps:** https://maps.google.com/?cid=10104083312774496095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-la-pergola-basiglio.it.html

### 16. Corte Degli OstiNati
- **id:** `3b125819-8815-4ad7-8737-1b30d8f0db9a`
- **source:** onboarding
- **slug:** `corte-degli-ostinati-basiliano`
- **città:** Basiliano
- **indirizzo:** Via G. Oberdan, 11, 33031 Variano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-degli-ostinati-basiliano
- **sito:** https://cortedegliostinati.it/
- **Google Maps:** https://maps.google.com/?cid=1526850267578001420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-degli-ostinati-basiliano.it.html

### 17. Friulmarangon
- **id:** `3dc42471-77c7-4c63-b515-07cf904a60cc`
- **source:** onboarding
- **slug:** `friulmarangon-basiliano`
- **città:** Basiliano
- **indirizzo:** Via Montenero, 4, 33031 Basiliano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/friulmarangon-basiliano
- **sito:** https://www.friulmarangon.it/#
- **Google Maps:** https://maps.google.com/?cid=738057014985832975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/friulmarangon-basiliano.it.html

### 18. Guest House Italo & Anna
- **id:** `a86a56fd-80e4-4286-aceb-55458cd7ab3c`
- **source:** onboarding
- **slug:** `guest-house-italo-anna-basiliano`
- **città:** Basiliano
- **indirizzo:** Via Selvis, 41, 33037 Pasian di Prato UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-italo-anna-basiliano
- **sito:** https://www.italoeanna.com/
- **Google Maps:** https://maps.google.com/?cid=6095006401584068434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-italo-anna-basiliano.it.html

### 19. Alla Favorita Hotel
- **id:** `b7cfe781-42e4-47ab-b218-f608ec4fc89e`
- **source:** onboarding
- **slug:** `alla-favorita-hotel-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Contrà S. Giorgio, 49, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-favorita-hotel-bassano-del-grappa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11309810360146798646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-favorita-hotel-bassano-del-grappa.it.html

### 20. Bacaria
- **id:** `a29c867a-f4dd-466f-a261-1a6cc21a308f`
- **source:** onboarding
- **slug:** `bacaria-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Strada Travettore, 48, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bacaria-bassano-del-grappa
- **sito:** http://bacariabedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=9541998504248215646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bacaria-bassano-del-grappa.it.html

### 21. Beb brekfast sinfonia
- **id:** `1ab13366-3b80-482a-a0d5-a13095510c0e`
- **source:** onboarding
- **slug:** `beb-brekfast-sinfonia-cartigliano`
- **città:** Bassano del Grappa
- **indirizzo:** Via A. Magnasco, 19, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-brekfast-sinfonia-cartigliano
- **sito:** https://www.bbsinfonia.it/
- **Google Maps:** https://maps.google.com/?cid=10478190551127960985&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-brekfast-sinfonia-cartigliano.it.html

### 22. Bed & Breakfast Rezzonico
- **id:** `f3d133f6-aaf7-4300-81ad-5c67f19a4712`
- **source:** onboarding
- **slug:** `bed-breakfast-rezzonico-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Via C. Goldoni, 8, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-rezzonico-bassano-del-grappa
- **sito:** https://bbrezzonicobassano.com/
- **Google Maps:** https://maps.google.com/?cid=5295701834776055649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-rezzonico-bassano-del-grappa.it.html

### 23. Bonotto Hotel Belvedere
- **id:** `53b51301-a1f6-42c7-809c-0b3498e6ef5b`
- **source:** onboarding
- **slug:** `bonotto-hotel-belvedere-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Viale delle Fosse, 3, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bonotto-hotel-belvedere-bassano-del-grappa
- **sito:** https://www.hotelbelvederebassano.com/
- **Google Maps:** https://maps.google.com/?cid=2997045866064201817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bonotto-hotel-belvedere-bassano-del-grappa.it.html

### 24. Bonotto Hotel Palladio
- **id:** `bf58ff03-155f-441b-81db-46e402f420cd`
- **source:** onboarding
- **slug:** `bonotto-hotel-palladio-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Via A. Gramsci, 2/4, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bonotto-hotel-palladio-bassano-del-grappa
- **sito:** http://www.hotelpalladiobassano.com/
- **Google Maps:** https://maps.google.com/?cid=2182041865435438271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bonotto-hotel-palladio-bassano-del-grappa.it.html

### 25. Ca' Baracca & Bellavista
- **id:** `e6a20fca-75d3-4fae-be19-6c75a04469c1`
- **source:** onboarding
- **slug:** `ca-baracca-bellavista-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Via Contrà Gaggion Alto, 52, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-baracca-bellavista-bassano-del-grappa
- **sito:** https://www.cabaracca.it/
- **Google Maps:** https://maps.google.com/?cid=15148813169469511872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-baracca-bellavista-bassano-del-grappa.it.html

### 26. CA' BASSANO Bed & Breakfast
- **id:** `fde0b3b0-f164-4876-aa82-7da48ee14d84`
- **source:** onboarding
- **slug:** `ca-bassano-bed-breakfast-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Via Croceron, 48/A 36022 - Bassano del Grappa VI IT, 36022 San Zeno VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-bassano-bed-breakfast-bassano-del-grappa
- **sito:** https://www.cabassano.it/
- **Google Maps:** https://maps.google.com/?cid=4790848532408716944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-bassano-bed-breakfast-bassano-del-grappa.it.html

### 27. Hotel Al Castello
- **id:** `f79c2307-98d9-43f1-81b6-9d6ffa4c8215`
- **source:** onboarding
- **slug:** `hotel-al-castello-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Via Lazzaro Bonamigo, 19, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-castello-bassano-del-grappa
- **sito:** http://www.hotelalcastello.it/
- **Google Maps:** https://maps.google.com/?cid=4332760970428389669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-castello-bassano-del-grappa.it.html

### 28. Hotel Alla Corte Spa & Wellness Relax
- **id:** `f0c4c969-b1bb-4bd3-8b8b-2abeba9c3b4d`
- **source:** onboarding
- **slug:** `hotel-alla-corte-spa-wellness-relax-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Contrà Corte, 54, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alla-corte-spa-wellness-relax-bassano-del-grappa
- **sito:** http://www.hotelallacorte.it/
- **Google Maps:** https://maps.google.com/?cid=1833954967482747343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alla-corte-spa-wellness-relax-bassano-del-grappa.it.html

### 29. Hotel Brennero
- **id:** `b5b97cc4-768c-40e5-bb27-47d606702547`
- **source:** onboarding
- **slug:** `hotel-brennero-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Via Torino, 7, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-brennero-bassano-del-grappa
- **sito:** http://www.hotelbrennero.com/
- **Google Maps:** https://maps.google.com/?cid=9160370018974164981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-brennero-bassano-del-grappa.it.html

### 30. Hotel Dal Ponte
- **id:** `e824eeae-bb60-4695-9fe8-3aff88a06598`
- **source:** onboarding
- **slug:** `hotel-dal-ponte-bassano-del-grappa`
- **città:** Bassano del Grappa
- **indirizzo:** Viale A. De Gasperi, 2, 36061 Bassano del Grappa VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dal-ponte-bassano-del-grappa
- **sito:** http://www.hoteldalponte.it/
- **Google Maps:** https://maps.google.com/?cid=1208630640723458598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dal-ponte-bassano-del-grappa.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

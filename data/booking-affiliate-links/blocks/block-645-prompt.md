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

## Batch 645 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Affittacamere Araba Fenice
- **id:** `d3ea0bb3-37bd-4cff-b5b6-7f39fd7ea39f`
- **source:** onboarding
- **slug:** `affittacamere-araba-fenice-aulla`
- **città:** Vezzano Ligure
- **indirizzo:** Via Umberto Maddalena, 103, 19020 Vezzano Ligure SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-araba-fenice-aulla
- **sito:** https://affittacamerearabafenice.gohotel.com.es/
- **Google Maps:** https://maps.google.com/?cid=1030613204837086386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-araba-fenice-aulla.it.html

### 2. Agriturismo Ca' del Ciuco
- **id:** `33e4b271-11d8-402d-b925-105bdbb122bb`
- **source:** onboarding
- **slug:** `agriturismo-ca-del-ciuco-vezzano-sul-crostolo`
- **città:** Vezzano sul Crostolo
- **indirizzo:** Via Case Martini, 6, 42030 Vezzano sul Crostolo RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-del-ciuco-vezzano-sul-crostolo
- **sito:** http://www.cadelciuco.it/
- **Google Maps:** https://maps.google.com/?cid=7896862373628140356&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-del-ciuco-vezzano-sul-crostolo.it.html

### 3. B&B Casa della Musica
- **id:** `f5e38d17-f62d-41e6-a439-940bedc6cc79`
- **source:** onboarding
- **slug:** `b-b-casa-della-musica-vezzano-sul-crostolo`
- **città:** Vezzano sul Crostolo
- **indirizzo:** Via Monte, Loc.Casola di Mezzo, 30, 42030 Vezzano sul Crostolo RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-della-musica-vezzano-sul-crostolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6949050804645070642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-della-musica-vezzano-sul-crostolo.it.html

### 4. Le Ruote
- **id:** `03c6ba48-562b-4703-9fdf-0d6af3c9c7fd`
- **source:** onboarding
- **slug:** `le-ruote-vezzano-sul-crostolo`
- **città:** Vezzano Sul Crostolo
- **indirizzo:** Via della Volta, 9, 42030 Vezzano Sul Crostolo RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-ruote-vezzano-sul-crostolo
- **sito:** http://leruote-vezzano.com.es/
- **Google Maps:** https://maps.google.com/?cid=5475659395033546456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-ruote-vezzano-sul-crostolo.it.html

### 5. Agriturismo Corte Belfiore Elio Bresciani
- **id:** `2e3bb92f-262d-41d2-b2dd-849d71a32499`
- **source:** onboarding
- **slug:** `agriturismo-corte-belfiore-elio-bresciani-belfiore`
- **città:** Viadana
- **indirizzo:** Via Podiola, 8, 46019 Viadana MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-belfiore-elio-bresciani-belfiore
- **sito:** http://www.cortebelfiore.it/
- **Google Maps:** https://maps.google.com/?cid=6906886691679747900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-belfiore-elio-bresciani-belfiore.it.html

### 6. CONFIDENCE HOTEL VIADANA (Ex Motel Giglio)
- **id:** `59848e33-304f-408f-9f22-d43379c67139`
- **source:** onboarding
- **slug:** `confidence-hotel-viadana-ex-motel-giglio-viadana`
- **città:** Viadana
- **indirizzo:** Via Gerbolina, 1/H, 46019 Viadana MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/confidence-hotel-viadana-ex-motel-giglio-viadana
- **sito:** https://confidencehotelviadana.it/
- **Google Maps:** https://maps.google.com/?cid=18268441422620872943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/confidence-hotel-viadana-ex-motel-giglio-viadana.it.html

### 7. B&B ALBA
- **id:** `b1318d34-2871-4a7b-9f32-4a22ebb2725d`
- **source:** onboarding
- **slug:** `b-b-alba-viagrande`
- **città:** Viagrande
- **indirizzo:** Via Rosario Scuderi, 95029 Viagrande CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alba-viagrande
- **sito:** https://bebalbaholiday.it/
- **Google Maps:** https://maps.google.com/?cid=3827669295862809598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alba-viagrande.it.html

### 8. B&B suite
- **id:** `8d04dd21-e915-4e8d-b03e-281559db5dff`
- **source:** onboarding
- **slug:** `b-b-suite-viagrande`
- **città:** Viagrande
- **indirizzo:** Viale della Regione, 75, 95029 Viagrande CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-suite-viagrande
- **sito:** http://www.bbsuite.it/
- **Google Maps:** https://maps.google.com/?cid=16192511338003869866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-suite-viagrande.it.html

### 9. Bed and Breakfast Mariclà - Viagrande
- **id:** `46fa5de7-a687-46f0-993c-af3ce26dbd58`
- **source:** onboarding
- **slug:** `bed-and-breakfast-maricla-viagrande-viagrande`
- **città:** Viagrande
- **indirizzo:** Via A. Cabane', 10, 95029 Viagrande CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-maricla-viagrande-viagrande
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18028023211294277272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-maricla-viagrande-viagrande.it.html

### 10. Grand Hotel Villa Itria
- **id:** `d0f24a16-837f-4287-a411-6ef4aafa79e1`
- **source:** onboarding
- **slug:** `grand-hotel-villa-itria-viagrande`
- **città:** Viagrande
- **indirizzo:** Via Antonio, Via Aniante, 3, 95029 Viagrande CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-villa-itria-viagrande
- **sito:** https://grandhotelvillaitria.com/
- **Google Maps:** https://maps.google.com/?cid=14583531102883676909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-villa-itria-viagrande.it.html

### 11. Il Tiglio
- **id:** `18458439-bd0c-42b9-8431-2f9dae82d4fa`
- **source:** onboarding
- **slug:** `il-tiglio-viagrande`
- **città:** Viagrande
- **indirizzo:** Via Petrone, 55, 95029 Viagrande CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tiglio-viagrande
- **sito:** http://www.iltigliocasavacanze.it/
- **Google Maps:** https://maps.google.com/?cid=11485604794656810155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tiglio-viagrande.it.html

### 12. Relais San Giuliano Boutique Hotel De Charme
- **id:** `ac5cb66d-bb03-4f1d-a8cc-6f8fb87695fd`
- **source:** onboarding
- **slug:** `relais-san-giuliano-boutique-hotel-de-charme-viagrande`
- **città:** Viagrande
- **indirizzo:** Via Giuseppe Garibaldi, 280, Via Antonello da Messina, 3, 95029 Viagrande CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-san-giuliano-boutique-hotel-de-charme-viagrande
- **sito:** https://www.relais-sangiuliano.it/
- **Google Maps:** https://maps.google.com/?cid=17098604774181056024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-san-giuliano-boutique-hotel-de-charme-viagrande.it.html

### 13. Sikelia Rooms
- **id:** `c3db3b98-a088-4adc-b8cf-e01803c68189`
- **source:** onboarding
- **slug:** `sikelia-rooms-viagrande`
- **città:** Viagrande
- **indirizzo:** Via Giuseppe Garibaldi, 128, 95029 Viagrande CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sikelia-rooms-viagrande
- **sito:** http://www.sikeliarooms.it/
- **Google Maps:** https://maps.google.com/?cid=17682868182228751137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sikelia-rooms-viagrande.it.html

### 14. Villa Di Leo Borgo Viscalori
- **id:** `419f06aa-09d8-4885-a97d-adebb762e84d`
- **source:** onboarding
- **slug:** `villa-di-leo-borgo-viscalori-viagrande`
- **città:** Viagrande
- **indirizzo:** Piazza S. Biagio, 2, 95029 Viagrande CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-di-leo-borgo-viscalori-viagrande
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3458941634821663651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-di-leo-borgo-viscalori-viagrande.it.html

### 15. Azienda Agricola e Agrituristica Cavazzone
- **id:** `ee640a50-0838-4a11-8a70-8f9529feab58`
- **source:** onboarding
- **slug:** `azienda-agricola-e-agrituristica-cavazzone-viano`
- **città:** Viano
- **indirizzo:** Via Cavazzone, 4, 42030 Viano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-e-agrituristica-cavazzone-viano
- **sito:** http://www.cavazzone.it
- **Google Maps:** https://maps.google.com/?cid=9005440109580974987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-e-agrituristica-cavazzone-viano.it.html

### 16. Borgo Cadonega Relais & Spa
- **id:** `b5e0107b-d741-486b-adae-0513166a0e9f`
- **source:** onboarding
- **slug:** `borgo-cadonega-relais-spa-viano`
- **città:** Viano
- **indirizzo:** Via Cadonega, 7, 42030 Viano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-cadonega-relais-spa-viano
- **sito:** http://www.cadonega.it/
- **Google Maps:** https://maps.google.com/?cid=17346613947179409567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-cadonega-relais-spa-viano.it.html

### 17. Castello di Viano - Ristorante - Room & Suite
- **id:** `da659f2c-81e6-4272-ad01-4cc5cf0d9e63`
- **source:** onboarding
- **slug:** `castello-di-viano-ristorante-room-suite-viano`
- **città:** Viano
- **indirizzo:** Via Castello, 9, 42030 Viano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-viano-ristorante-room-suite-viano
- **sito:** https://www.castellodiviano.it/
- **Google Maps:** https://maps.google.com/?cid=17137183968206887855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-viano-ristorante-room-suite-viano.it.html

### 18. Locanda SottolaLuna
- **id:** `3f4dc540-9ba8-4309-8138-f494001dd02d`
- **source:** onboarding
- **slug:** `locanda-sottolaluna-viano`
- **città:** Viano
- **indirizzo:** Via S. Polo, 4, 42030 Viano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-sottolaluna-viano
- **sito:** https://www.locandasottolaluna.it/
- **Google Maps:** https://maps.google.com/?cid=5533382603926404480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-sottolaluna-viano.it.html

### 19. Prà de Mandè
- **id:** `ee4da2bb-216b-4be8-a63b-3f2bb8d367f9`
- **source:** onboarding
- **slug:** `pra-de-mande-viano`
- **città:** Viano
- **indirizzo:** Via Prato Mandeto, 4, 42030 Viano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pra-de-mande-viano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11407626568354403278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pra-de-mande-viano.it.html

### 20. Hotel Bali
- **id:** `a56f912f-3f32-4a0e-8d90-e6d63603dc7d`
- **source:** onboarding
- **slug:** `hotel-bali-agli`
- **città:** Viareggio
- **indirizzo:** Via Leonardo Da Vinci, 41, 55049 Viareggio LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bali-agli
- **sito:** http://www.hotelbaliviareggio.it/
- **Google Maps:** https://maps.google.com/?cid=6768664313004381530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bali-agli.it.html

### 21. 501 Hotel
- **id:** `153a2a83-c914-460d-bc5b-2234684e2b19`
- **source:** onboarding
- **slug:** `501-hotel-vibo-valentia`
- **città:** Vibo Valentia
- **indirizzo:** Vle Emanuele Bucciarelli, 14, 89900 Vibo Valentia VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/501-hotel-vibo-valentia
- **sito:** https://hotel501.com/
- **Google Maps:** https://maps.google.com/?cid=9155113247093126279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/501-hotel-vibo-valentia.it.html

### 22. B&B Il Girasole
- **id:** `19496fc7-262d-43e3-8676-68033e08bf53`
- **source:** onboarding
- **slug:** `b-b-il-girasole-vibo-valentia`
- **città:** Vibo Valentia
- **indirizzo:** Viale Affaccio, 55, 89900 Vibo Valentia VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-girasole-vibo-valentia
- **sito:** http://vibo-valentia.com.es/
- **Google Maps:** https://maps.google.com/?cid=14023671018420969608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-girasole-vibo-valentia.it.html

### 23. B&B stella d'oro
- **id:** `c6a0dff9-b114-4800-b631-4f4a0f2d25ec`
- **source:** onboarding
- **slug:** `b-b-stella-d-oro-vibo-valentia`
- **città:** Vibo Valentia
- **indirizzo:** SS 18 Tirrena Inferiore, 18, 89900 Vibo Valentia VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stella-d-oro-vibo-valentia
- **sito:** https://stelladoropizzo.it/
- **Google Maps:** https://maps.google.com/?cid=12390325766634002851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stella-d-oro-vibo-valentia.it.html

### 24. In centro
- **id:** `abdeb276-0650-469f-bcfe-feebacb63909`
- **source:** onboarding
- **slug:** `in-centro-vibo-valentia`
- **città:** Vibo Valentia
- **indirizzo:** Via Milite Ignoto, 64, 89900 Vibo Valentia VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/in-centro-vibo-valentia
- **sito:** http://www.viboincentro.com/
- **Google Maps:** https://maps.google.com/?cid=9818673445035376742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/in-centro-vibo-valentia.it.html

### 25. The Maze
- **id:** `d9222bf1-4ad0-453e-8ff1-8de0ae74e251`
- **source:** onboarding
- **slug:** `the-maze-vibo-valentia`
- **città:** Vibo Valentia
- **indirizzo:** Via Scesa del Gesù, 89900 Vibo Valentia VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-maze-vibo-valentia
- **sito:** https://beb.it/preview/index.cfm?ids=63021&tipos=bbit&lingua=it
- **Google Maps:** https://maps.google.com/?cid=18094921342655200985&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-maze-vibo-valentia.it.html

### 26. Tenuta Le Tre Rose
- **id:** `d56b8a5e-5d6e-4e27-9bbc-42d05542bc42`
- **source:** onboarding
- **slug:** `tenuta-le-tre-rose-vibonati`
- **città:** Vibonati
- **indirizzo:** Via grizzosa, 9, 84079 Vibonati SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-le-tre-rose-vibonati
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7799821453354607564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-le-tre-rose-vibonati.it.html

### 27. Agriturismo Ristorante Stazione di Monta
- **id:** `7ba7355c-1437-4322-b992-0857a03d5bcc`
- **source:** onboarding
- **slug:** `agriturismo-ristorante-stazione-di-monta-vicchio`
- **città:** Vicchio
- **indirizzo:** Località Rupecanina, 32, 50039 Vicchio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ristorante-stazione-di-monta-vicchio
- **sito:** https://www.agriturismostazionedimonta.net/
- **Google Maps:** https://maps.google.com/?cid=1017318302315876126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ristorante-stazione-di-monta-vicchio.it.html

### 28. Agriturismo Maddalene 101
- **id:** `aa0a4ae3-05e1-42e1-aeca-8cf90b8946ff`
- **source:** onboarding
- **slug:** `agriturismo-maddalene-101-vicenza`
- **città:** Vicenza
- **indirizzo:** Str. Maddalene, 101, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-maddalene-101-vicenza
- **sito:** https://www.maddalene101.it/
- **Google Maps:** https://maps.google.com/?cid=2534302291861030050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-maddalene-101-vicenza.it.html

### 29. Agriturismo San Michele
- **id:** `39f28120-e031-48d3-af7f-e02f2111a01f`
- **source:** onboarding
- **slug:** `agriturismo-san-michele-vicenza`
- **città:** Vicenza
- **indirizzo:** Str. Pergoletta, 118, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-michele-vicenza
- **sito:** https://agrismichele.it/
- **Google Maps:** https://maps.google.com/?cid=10371493205381382897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-michele-vicenza.it.html

### 30. Antico Hotel Vicenza
- **id:** `b39a3f51-8ff5-409e-bc73-bcc1bfec3b74`
- **source:** onboarding
- **slug:** `antico-hotel-vicenza-vicenza`
- **città:** Vicenza
- **indirizzo:** Stradella dei Nodari, 5, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-hotel-vicenza-vicenza
- **sito:** https://www.anticohotelvicenza.com/it/index.html
- **Google Maps:** https://maps.google.com/?cid=2004969221543432648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-hotel-vicenza-vicenza.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 044 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Soleado
- **id:** `067abebe-f9d3-475d-869b-c2e05fefafdb`
- **source:** onboarding
- **slug:** `hotel-soleado-alghero`
- **città:** Alghero
- **indirizzo:** Via Lido, 19, 07041 Alghero SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-soleado-alghero
- **sito:** http://www.hotelsoleado.it/
- **Google Maps:** https://maps.google.com/?cid=1640678638031231633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-soleado-alghero.it.html

### 2. Leolù Alghero Guesthouse Bed & Breakfast
- **id:** `fe9f4c59-1eab-4b45-bc79-f4e682752030`
- **source:** onboarding
- **slug:** `leolu-alghero-guesthouse-bed-breakfast-alghero`
- **città:** Alghero
- **indirizzo:** Via Rodolfo Morandi, 14, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leolu-alghero-guesthouse-bed-breakfast-alghero
- **sito:** http://www.leolualghero.it/
- **Google Maps:** https://maps.google.com/?cid=8521683731640078973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leolu-alghero-guesthouse-bed-breakfast-alghero.it.html

### 3. Monti Guest House Alghero
- **id:** `d83383ee-1fac-4fb1-ab33-6b4e62f45319`
- **source:** onboarding
- **slug:** `monti-guest-house-alghero-alghero`
- **città:** Alghero
- **indirizzo:** Via Rodolfo Morandi, n 2, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monti-guest-house-alghero-alghero
- **sito:** https://alistraveltips.com/b-amp-b-monti-italy
- **Google Maps:** https://maps.google.com/?cid=12215450345148602122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monti-guest-house-alghero-alghero.it.html

### 4. Ottocento Guest House
- **id:** `c3afc13b-4440-4f62-b711-0e54c0aa6b2d`
- **source:** onboarding
- **slug:** `ottocento-guest-house-alghero`
- **città:** Alghero
- **indirizzo:** Via Santa Barbara, 20, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ottocento-guest-house-alghero
- **sito:** https://www.ottocentoguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=14696667629007857845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ottocento-guest-house-alghero.it.html

### 5. R & D Bed and Breakfast
- **id:** `d96eb856-9352-4c31-8b90-a7e31a2bac69`
- **source:** onboarding
- **slug:** `r-d-bed-and-breakfast-alghero`
- **città:** Alghero
- **indirizzo:** Via Oristano, 50, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/r-d-bed-and-breakfast-alghero
- **sito:** http://www.thesmerald.it/
- **Google Maps:** https://maps.google.com/?cid=1204008289769941259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/r-d-bed-and-breakfast-alghero.it.html

### 6. Sophora Guest House Alghero
- **id:** `e7914cb6-448f-4fcf-84fb-6d2e02a033a4`
- **source:** onboarding
- **slug:** `sophora-guest-house-alghero-alghero`
- **città:** Alghero
- **indirizzo:** Via Alberto La Marmora, 86, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sophora-guest-house-alghero-alghero
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13148175926268955296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sophora-guest-house-alghero-alghero.it.html

### 7. Tidu's home B&B
- **id:** `db7e9bba-1a73-44b8-a3e7-ad851d43c950`
- **source:** onboarding
- **slug:** `tidu-s-home-b-b-alghero`
- **città:** Alghero
- **indirizzo:** Via Pasquale Paoli, 103, 07041 Alghero SS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tidu-s-home-b-b-alghero
- **sito:** https://tidu-home.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=12216811772937747077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tidu-s-home-b-b-alghero.it.html

### 8. B&B CENTRALE
- **id:** `923ecb7d-1c0d-4aad-bb14-66eeb754f3e5`
- **source:** onboarding
- **slug:** `b-b-centrale-algua`
- **città:** Algua
- **indirizzo:** Via IV Novembre, 11, 24050 Orio al Serio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-centrale-algua
- **sito:** http://www.bbcentraleorio.com/
- **Google Maps:** https://maps.google.com/?cid=18257830828120531068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-centrale-algua.it.html

### 9. B&B LEO
- **id:** `c69f819f-ea93-4262-9c50-662e1528a98e`
- **source:** onboarding
- **slug:** `b-b-leo-algua`
- **città:** Algua
- **indirizzo:** Frazione Rigosa, 49, 24010 Algua BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-leo-algua
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17573435596760557454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-leo-algua.it.html

### 10. Baita nel Bosco | BnB Rigosa
- **id:** `3eb1600b-ee3b-4ef5-b531-a174620f81c8`
- **source:** onboarding
- **slug:** `baita-nel-bosco-bnb-rigosa-algua`
- **città:** Algua
- **indirizzo:** località Piazzol de Fopp, 3, 24010 Algua BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baita-nel-bosco-bnb-rigosa-algua
- **sito:** https://www.baitanelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=16288237031361026319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baita-nel-bosco-bnb-rigosa-algua.it.html

### 11. BGY Airport Guesthouse
- **id:** `b33e2bf3-6dd3-469a-8c38-47ed54180a7f`
- **source:** onboarding
- **slug:** `bgy-airport-guesthouse-algua`
- **città:** Algua
- **indirizzo:** Via Aldo Moro, 10, 24050 Nuova Betosca BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bgy-airport-guesthouse-algua
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1847929261627024354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bgy-airport-guesthouse-algua.it.html

### 12. Sotto l'Alben
- **id:** `70e3bf78-9a4d-4ee9-9e3d-8db454a59c5b`
- **source:** onboarding
- **slug:** `sotto-l-alben-algua`
- **città:** Algua
- **indirizzo:** Via Roma, 697, 24013 Oltre il Colle BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sotto-l-alben-algua
- **sito:** https://www.bbsottolalben.it/
- **Google Maps:** https://maps.google.com/?cid=12381555388831671584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sotto-l-alben-algua.it.html

### 13. Bed & Breakfast "Mille e una notte"
- **id:** `0ff56925-bba3-4d7c-9eee-8dedbbaec219`
- **source:** onboarding
- **slug:** `bed-breakfast-mille-e-una-notte-al`
- **città:** Alì
- **indirizzo:** Via Maratea, 26, 72015 Torre Canne BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-mille-e-una-notte-al
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6253949483338333756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-mille-e-una-notte-al.it.html

### 14. Agrolea Hotel Ristorante
- **id:** `9c73dd89-0199-43c8-b145-a9aee004b417`
- **source:** onboarding
- **slug:** `agrolea-hotel-ristorante-al-terme`
- **città:** Alì Terme
- **indirizzo:** Contrada Calvano, 98059 Rodì Milici ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrolea-hotel-ristorante-al-terme
- **sito:** https://agroleaboutiquehotelristorante.it/
- **Google Maps:** https://maps.google.com/?cid=15675728643812614338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrolea-hotel-ristorante-al-terme.it.html

### 15. B&B Borgo Camicia IN
- **id:** `76cf7e06-8b20-4179-853a-bca8b30d20d7`
- **source:** onboarding
- **slug:** `b-b-borgo-camicia-in-al-terme`
- **città:** Alì Terme
- **indirizzo:** Via, Stretto Crocevia, 27, 98040 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-camicia-in-al-terme
- **sito:** http://borgocamiciain.it/
- **Google Maps:** https://maps.google.com/?cid=16735875230305044917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-camicia-in-al-terme.it.html

### 16. B&B Il Gelso Rooms
- **id:** `a09fd055-7942-42b6-8d89-f7f49afa72d3`
- **source:** onboarding
- **slug:** `b-b-il-gelso-rooms-al-terme`
- **città:** Alì Terme
- **indirizzo:** Via Stretto Badia, 26, 98050 Terme ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-gelso-rooms-al-terme
- **sito:** http://www.ilgelsorooms.it/
- **Google Maps:** https://maps.google.com/?cid=16656030872488106761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-gelso-rooms-al-terme.it.html

### 17. B&B Torreforte
- **id:** `35bdea95-8622-4105-8b70-70da2bc3fa2e`
- **source:** onboarding
- **slug:** `b-b-torreforte-al-terme`
- **città:** Alì Terme
- **indirizzo:** Via della Campana, 20, 98054 Tonnarella ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-torreforte-al-terme
- **sito:** http://www.bbtorreforte.com/
- **Google Maps:** https://maps.google.com/?cid=16401984917580210624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-torreforte-al-terme.it.html

### 18. BAARIA House Hotel
- **id:** `875c9327-e562-4a61-8929-32b6e76701af`
- **source:** onboarding
- **slug:** `baaria-house-hotel-al-terme`
- **città:** Alì Terme
- **indirizzo:** Via Regina Margherita, 106, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baaria-house-hotel-al-terme
- **sito:** https://www.baariahousehotel.com/it
- **Google Maps:** https://maps.google.com/?cid=10887074903388677218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baaria-house-hotel-al-terme.it.html

### 19. Bed&Breakfast Terme Vigliatore
- **id:** `cca6c5c4-5e99-4116-a258-90191249a130`
- **source:** onboarding
- **slug:** `bed-breakfast-terme-vigliatore-al-terme`
- **città:** Alì Terme
- **indirizzo:** Via Stretto Marro, 7, 98050 Terme ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-terme-vigliatore-al-terme
- **sito:** http://www.bbtermevigliatore.it/
- **Google Maps:** https://maps.google.com/?cid=16039831052536099150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-terme-vigliatore-al-terme.it.html

### 20. Grand Hotel La Rosa Dei Venti
- **id:** `f84dea70-2309-457c-94dc-fb35014fa29d`
- **source:** onboarding
- **slug:** `grand-hotel-la-rosa-dei-venti-al-terme`
- **città:** Alì Terme
- **indirizzo:** Via Giuseppe Garibaldi, 1, 98060 Campogrande ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-la-rosa-dei-venti-al-terme
- **sito:** http://www.larosadeiventihotel.it/
- **Google Maps:** https://maps.google.com/?cid=13903073140255714031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-la-rosa-dei-venti-al-terme.it.html

### 21. Hotel IL Gabbiano Beach
- **id:** `ea2da1f3-7826-48f8-9f9c-55a189691a57`
- **source:** onboarding
- **slug:** `hotel-il-gabbiano-beach-al-terme`
- **città:** Alì Terme
- **indirizzo:** Via Lungomare Marchesana, 4, 98050 Terme ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-gabbiano-beach-al-terme
- **sito:** http://www.gabbianohotel.com/
- **Google Maps:** https://maps.google.com/?cid=6523697285107076518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-gabbiano-beach-al-terme.it.html

### 22. Hotel Terme Acqua Grazia
- **id:** `85c20dbb-6249-4a9d-b9a9-fce575ad0204`
- **source:** onboarding
- **slug:** `hotel-terme-acqua-grazia-al-terme`
- **città:** Alì Terme
- **indirizzo:** Via Francesco Crispi, 187, 98021 Alì Terme ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-acqua-grazia-al-terme
- **sito:** http://www.hoteltermeacquagrazia.com/
- **Google Maps:** https://maps.google.com/?cid=2776654108119602530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-acqua-grazia-al-terme.it.html

### 23. Hotel Terme Marino
- **id:** `6cb69d41-6837-4cf9-998e-9127a3372952`
- **source:** onboarding
- **slug:** `hotel-terme-marino-al-terme`
- **città:** Alì Terme
- **indirizzo:** Via Roma, 25, 98020 Alì Terme ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-terme-marino-al-terme
- **sito:** http://www.termemarino.it/
- **Google Maps:** https://maps.google.com/?cid=15152358822898997539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-terme-marino-al-terme.it.html

### 24. Il Limoneto Rooms
- **id:** `93ceb431-ded7-4904-9be6-b6a6ece0d318`
- **source:** onboarding
- **slug:** `il-limoneto-rooms-al-terme`
- **città:** Alì Terme
- **indirizzo:** Via Abadia, 98050 Terme ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-limoneto-rooms-al-terme
- **sito:** http://campagnano-di-roma.com.es/
- **Google Maps:** https://maps.google.com/?cid=16774479139988437513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-limoneto-rooms-al-terme.it.html

### 25. La rosa dei venti
- **id:** `029ab794-bec0-410c-998f-8cb9560259b1`
- **source:** onboarding
- **slug:** `la-rosa-dei-venti-al-terme`
- **città:** Alì Terme
- **indirizzo:** 98060 Campogrande ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-dei-venti-al-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10331520061544639160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-dei-venti-al-terme.it.html

### 26. Sait Hotel
- **id:** `9fc12475-2221-48b1-b96b-087f33d8da9f`
- **source:** onboarding
- **slug:** `sait-hotel-al-terme`
- **città:** Alì Terme
- **indirizzo:** Via Nazionale Terme, 309, 98050 Terme ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sait-hotel-al-terme
- **sito:** http://www.saithotel.it/
- **Google Maps:** https://maps.google.com/?cid=15378554258976136654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sait-hotel-al-terme.it.html

### 27. Agriturismo Lago Verde srl società agricola
- **id:** `92001d5f-2437-4e1d-b58b-9bd9e3e02426`
- **source:** onboarding
- **slug:** `agriturismo-lago-verde-srl-societa-agricola-cammarata`
- **città:** Alia
- **indirizzo:** Contrada Timpi, 90021 Alia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-lago-verde-srl-societa-agricola-cammarata
- **sito:** http://www.lagoverdeagriturismo.com/
- **Google Maps:** https://maps.google.com/?cid=4146521051181219915&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-lago-verde-srl-societa-agricola-cammarata.it.html

### 28. Le Camere dell’Emiro
- **id:** `b77e41ea-f686-4642-a7b1-334512983fed`
- **source:** onboarding
- **slug:** `le-camere-dell-emiro-alia`
- **città:** Alia
- **indirizzo:** Via Bagnati, 8, 90030 Castronovo di Sicilia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-dell-emiro-alia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14899596217184867070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-dell-emiro-alia.it.html

### 29. Sutta L'Archi
- **id:** `e03ba9cd-3429-47f1-ad7a-44a68f65fe20`
- **source:** onboarding
- **slug:** `sutta-l-archi-alia`
- **città:** Alia
- **indirizzo:** Via Archi, 23, 90021 Alia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sutta-l-archi-alia
- **sito:** https://gratis-4585688.webadorsite.com/
- **Google Maps:** https://maps.google.com/?cid=10832243311271190679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sutta-l-archi-alia.it.html

### 30. Villa Dafne
- **id:** `60fca801-2d11-4b18-bc1d-350498a520ae`
- **source:** onboarding
- **slug:** `villa-dafne-alia`
- **città:** Alia
- **indirizzo:** Contrada Cozzo di Cicero, 90021 Alia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-dafne-alia
- **sito:** http://www.villadafne.it/
- **Google Maps:** https://maps.google.com/?cid=15714688884413731895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-dafne-alia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 292 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Masseria Stali, The Originals Relais
- **id:** `f4800202-529d-483c-a10b-fb94c7a3522e`
- **source:** onboarding
- **slug:** `masseria-stali-the-originals-relais-caprarica-di-lecce`
- **città:** Caprarica di Lecce
- **indirizzo:** Via vicinale, Via Cisterna Vecchia, 8, 73010 Caprarica di Lecce LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-stali-the-originals-relais-caprarica-di-lecce
- **sito:** https://www.masseriastali.it/?utm_campaign=uberall&utm_medium=organic&utm_source=googlelisting
- **Google Maps:** https://maps.google.com/?cid=9770061403290592332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-stali-the-originals-relais-caprarica-di-lecce.it.html

### 2. B&B Buongiorno Caprarola
- **id:** `ca6865fd-3c0b-4ce5-a78a-7a64a9a2a023`
- **source:** onboarding
- **slug:** `b-b-buongiorno-caprarola-caprarola`
- **città:** Caprarola
- **indirizzo:** Via Nicola Borgna e Giacomo Loppi, 5, 01032 Caprarola VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-buongiorno-caprarola-caprarola
- **sito:** https://www.facebook.com/profile.php?id=61566431010253
- **Google Maps:** https://maps.google.com/?cid=5872123598500693696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-buongiorno-caprarola-caprarola.it.html

### 3. Bed & Breakfast LA ROCCA
- **id:** `5f8c88e1-d88f-4ef9-80f7-5a1fe4e24f66`
- **source:** onboarding
- **slug:** `bed-breakfast-la-rocca-caprarola`
- **città:** Caprarola
- **indirizzo:** Piazza Romeo Romei, 8, 01032 Caprarola VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-rocca-caprarola
- **sito:** http://www.bblarocca.it/
- **Google Maps:** https://maps.google.com/?cid=14779169307776638049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-rocca-caprarola.it.html

### 4. Bed & Breakfast Le Bacette
- **id:** `551acc1e-f9c7-4a59-9483-d88cb0dff772`
- **source:** onboarding
- **slug:** `bed-breakfast-le-bacette-caprarola`
- **città:** Caprarola
- **indirizzo:** Località Cucciale, snc, 01032 Caprarola VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-le-bacette-caprarola
- **sito:** https://www.mytuscia.com/bed-breakfast-le-bacette-caprarola.html
- **Google Maps:** https://maps.google.com/?cid=14268727484759211023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-le-bacette-caprarola.it.html

### 5. il Caravaggio b&b
- **id:** `785c74aa-31a0-4ed6-88e9-1c9c4c5a4950`
- **source:** onboarding
- **slug:** `il-caravaggio-b-b-caprarola`
- **città:** Caprarola
- **indirizzo:** Via Nino Bixio, 4, 01032 Caprarola VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-caravaggio-b-b-caprarola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3378229933088729966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-caravaggio-b-b-caprarola.it.html

### 6. Il Vicolo bed and breakfast
- **id:** `f5169986-ad4f-49df-acc6-a83fd7ce1f69`
- **source:** onboarding
- **slug:** `il-vicolo-bed-and-breakfast-caprarola`
- **città:** Caprarola
- **indirizzo:** Via S. Egidio, 3, 01032 Caprarola VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vicolo-bed-and-breakfast-caprarola
- **sito:** https://lacasadelgustocaprarola.it/ilvicolo/
- **Google Maps:** https://maps.google.com/?cid=1550354785928875426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vicolo-bed-and-breakfast-caprarola.it.html

### 7. La Bella Venere - Lake Resort
- **id:** `3a2fc6ce-c1b4-4939-bfe7-440db8e9c33f`
- **source:** onboarding
- **slug:** `la-bella-venere-lake-resort-caprarola`
- **città:** Caprarola
- **indirizzo:** Localita' Scardenato, 01032 Caprarola VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bella-venere-lake-resort-caprarola
- **sito:** http://www.labellavenere.it/
- **Google Maps:** https://maps.google.com/?cid=16490947484885761605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bella-venere-lake-resort-caprarola.it.html

### 8. La Valle di Vico | Agriturismo - Bed and Breakfast
- **id:** `4c5780f6-d22a-4e0b-8092-28afdf6f7fff`
- **source:** onboarding
- **slug:** `la-valle-di-vico-agriturismo-bed-and-breakfast-caprarola`
- **città:** Caprarola
- **indirizzo:** Strada Comunale Caproceca, 01032 Caprarola VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-valle-di-vico-agriturismo-bed-and-breakfast-caprarola
- **sito:** https://www.lavalledivico.it/
- **Google Maps:** https://maps.google.com/?cid=1715889183662062123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-valle-di-vico-agriturismo-bed-and-breakfast-caprarola.it.html

### 9. Rifugio Pian dell'Arma
- **id:** `089b19f3-6de2-4544-8ccf-89fb97708cd6`
- **source:** onboarding
- **slug:** `rifugio-pian-dell-arma-caprauna`
- **città:** Caprauna
- **indirizzo:** SP216, 12070 Caprauna CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-pian-dell-arma-caprauna
- **sito:** http://www.rifugiopiandellarma.it/
- **Google Maps:** https://maps.google.com/?cid=4442603143647215740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-pian-dell-arma-caprauna.it.html

### 10. Agriturismo La Casina
- **id:** `b641b154-bab8-402b-a228-b9137612c2c1`
- **source:** onboarding
- **slug:** `agriturismo-la-casina-caprese-michelangelo`
- **città:** Caprese Michelangelo
- **indirizzo:** Via Casina Silvani, 171, 52033 Caprese Michelangelo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-casina-caprese-michelangelo
- **sito:** https://www.agriturismolacasina.it/
- **Google Maps:** https://maps.google.com/?cid=13355470650196018816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-casina-caprese-michelangelo.it.html

### 11. Agriturismo Priello
- **id:** `f4eb3fa6-52f8-4f82-850c-5481b324d163`
- **source:** onboarding
- **slug:** `agriturismo-priello-caprese-michelangelo`
- **città:** Caprese Michelangelo
- **indirizzo:** Localita' Priello, 244, 52033 Caprese Michelangelo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-priello-caprese-michelangelo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7364648201627505919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-priello-caprese-michelangelo.it.html

### 12. Agriturismo Selvadonica
- **id:** `dd92dd27-171e-4034-85e7-b886cbd77ae6`
- **source:** onboarding
- **slug:** `agriturismo-selvadonica-caprese-michelangelo`
- **città:** Caprese Michelangelo
- **indirizzo:** Selvadonica, 151, 52033 Caprese Michelangelo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-selvadonica-caprese-michelangelo
- **sito:** http://www.selvadonica.it/
- **Google Maps:** https://maps.google.com/?cid=17400240308700137434&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-selvadonica-caprese-michelangelo.it.html

### 13. Bio Agriturismo Il Vigno
- **id:** `542a9ddd-c840-4d94-ab39-6161678b37f3`
- **source:** onboarding
- **slug:** `bio-agriturismo-il-vigno-caprese-michelangelo`
- **città:** Caprese Michelangelo
- **indirizzo:** Localita' Il Vigno 262, 52033 Caprese Michelangelo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bio-agriturismo-il-vigno-caprese-michelangelo
- **sito:** https://www.ilvigno.com/
- **Google Maps:** https://maps.google.com/?cid=14274541548272952389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bio-agriturismo-il-vigno-caprese-michelangelo.it.html

### 14. Borgo Faeta Country Relais
- **id:** `74b4ffd2-7b93-47a0-a62e-76cb2547c1ea`
- **source:** onboarding
- **slug:** `borgo-faeta-country-relais-caprese-michelangelo`
- **città:** Caprese Michelangelo
- **indirizzo:** Via Strapolino, 109, 52033 Caprese Michelangelo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-faeta-country-relais-caprese-michelangelo
- **sito:** http://www.borgofaeta.com/
- **Google Maps:** https://maps.google.com/?cid=5688567592878394988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-faeta-country-relais-caprese-michelangelo.it.html

### 15. Casa Cappellino
- **id:** `dacdc630-0589-45a0-b140-f15374bcbc66`
- **source:** onboarding
- **slug:** `casa-cappellino-caprese-michelangelo`
- **città:** Caprese Michelangelo
- **indirizzo:** Via Lama, 4, 52033 Lama AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-cappellino-caprese-michelangelo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6789297461097500902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-cappellino-caprese-michelangelo.it.html

### 16. Hotel Cristallo
- **id:** `82169d97-9cf3-47b9-9af5-064922e6ca1f`
- **source:** onboarding
- **slug:** `hotel-cristallo-caprese-michelangelo`
- **città:** Caprese Michelangelo
- **indirizzo:** Via Pratolino, 289A, 52033 Caprese Michelangelo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristallo-caprese-michelangelo
- **sito:** https://hotel-cristallo.exploreitaly.top/
- **Google Maps:** https://maps.google.com/?cid=18346167167867868870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristallo-caprese-michelangelo.it.html

### 17. La pecora e l agnello
- **id:** `067bb4bb-8476-4e3f-aaef-093fedcb5a30`
- **source:** onboarding
- **slug:** `la-pecora-e-l-agnello-caprese-michelangelo`
- **città:** Caprese Michelangelo
- **indirizzo:** Via Capoluogo, 72, 52033 Caprese Michelangelo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pecora-e-l-agnello-caprese-michelangelo
- **sito:** https://jirirecommends.eu/la-pecora-e-l-agnello-italy
- **Google Maps:** https://maps.google.com/?cid=2345361380851952900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pecora-e-l-agnello-caprese-michelangelo.it.html

### 18. Locanda del Viandante Apartments&Pool - Valle di Mezzo
- **id:** `5e59b7a6-6680-4266-a675-1578a6c0eebb`
- **source:** onboarding
- **slug:** `locanda-del-viandante-apartments-pool-valle-di-m-caprese-michelangelo`
- **città:** Caprese Michelangelo
- **indirizzo:** Località Valle di Mezzo, 70, 52031 Ponte alla Piera, AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-viandante-apartments-pool-valle-di-m-caprese-michelangelo
- **sito:** http://www.locandadelviandante.com/
- **Google Maps:** https://maps.google.com/?cid=12787110754153633187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-viandante-apartments-pool-valle-di-m-caprese-michelangelo.it.html

### 19. Ristorante Albergo La Buca di Michelangelo
- **id:** `611631c2-21ed-45f2-8fdd-84d1ab941b07`
- **source:** onboarding
- **slug:** `ristorante-albergo-la-buca-di-michelangelo-caprese-michelangelo`
- **città:** Caprese Michelangelo
- **indirizzo:** Via Capoluogo, 51, 52033 Caprese Michelangelo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-la-buca-di-michelangelo-caprese-michelangelo
- **sito:** https://www.bucadimichelangelo.it/
- **Google Maps:** https://maps.google.com/?cid=7580224377607284661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-la-buca-di-michelangelo-caprese-michelangelo.it.html

### 20. Terra Di Michelangelo
- **id:** `440f69e8-03e4-43f8-8a0c-6dde4f4f88dc`
- **source:** onboarding
- **slug:** `terra-di-michelangelo-caprese-michelangelo`
- **città:** Caprese Michelangelo
- **indirizzo:** Loc, Via S. Polo, 70, 52033 Caprese Michelangelo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terra-di-michelangelo-caprese-michelangelo
- **sito:** http://www.terradimichelangelo.com/
- **Google Maps:** https://maps.google.com/?cid=5340846131632773209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terra-di-michelangelo-caprese-michelangelo.it.html

### 21. Tuscany Villa Resort
- **id:** `4fb30691-3c5b-4eb0-ad23-8a6c3f2e5658`
- **source:** onboarding
- **slug:** `tuscany-villa-resort-caprese-michelangelo`
- **città:** Caprese Michelangelo
- **indirizzo:** Via Marcena, 52033 Caprese Michelangelo AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tuscany-villa-resort-caprese-michelangelo
- **sito:** http://www.tuscanyvillaresort.com/
- **Google Maps:** https://maps.google.com/?cid=3832301317453685001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tuscany-villa-resort-caprese-michelangelo.it.html

### 22. Albergo Italia
- **id:** `580ceee8-0e65-4bc0-9b62-1354d930052e`
- **source:** onboarding
- **slug:** `albergo-italia-capri`
- **città:** Capri
- **indirizzo:** Via Marina Grande, 204, 80073 Capri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-italia-capri
- **sito:** https://hotelscheck-in.com/pensioneitaliacapri/it/
- **Google Maps:** https://maps.google.com/?cid=17942208580404737570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-italia-capri.it.html

### 23. B&B Aiano
- **id:** `2ed2a171-e0d5-4b27-b2f0-133f4506dcdf`
- **source:** onboarding
- **slug:** `b-b-aiano-capri`
- **città:** Capri
- **indirizzo:** Via Aiano di Sopra, 10, 80073 Capri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aiano-capri
- **sito:** http://www.aiano.it/
- **Google Maps:** https://maps.google.com/?cid=10769291236170960717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aiano-capri.it.html

### 24. B&B Casa Silvana
- **id:** `3d32b97f-1da9-497f-a343-453bef1569bd`
- **source:** onboarding
- **slug:** `b-b-casa-silvana-capri`
- **città:** Capri
- **indirizzo:** Via Marina Grande, 129, 80073 Capri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-silvana-capri
- **sito:** https://aliastraveltips.com/b-amp-b-casa-silvana-italy
- **Google Maps:** https://maps.google.com/?cid=1868461038931997663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-silvana-capri.it.html

### 25. Capri Inn
- **id:** `14dbdbe8-b2ec-4875-a671-db96432c1624`
- **source:** onboarding
- **slug:** `capri-inn-capri`
- **città:** Capri
- **indirizzo:** Via Marina Grande, 222, 80073 Capri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capri-inn-capri
- **sito:** http://www.capriinn.it/
- **Google Maps:** https://maps.google.com/?cid=5760356718283381190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capri-inn-capri.it.html

### 26. Grand Hotel Quisisana
- **id:** `32a0ae38-f201-4285-a039-280c3396be59`
- **source:** onboarding
- **slug:** `grand-hotel-quisisana-capri`
- **città:** Capri
- **indirizzo:** Via Tommaso de Tommaso 1, 80073 Capri (NA), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-quisisana-capri
- **sito:** https://www.quisisana.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Grand%20Hotel%20Quisisana%2040.5502%2014.2425
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-quisisana-capri.it.html

### 27. Guest House La Piazzetta Capri
- **id:** `41703c72-1803-40f3-9f90-e3cc0413f078`
- **source:** onboarding
- **slug:** `guest-house-la-piazzetta-capri-capri`
- **città:** Capri
- **indirizzo:** Via Longano, 14, 80073 Capri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-la-piazzetta-capri-capri
- **sito:** http://lapiazzettacapri.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=4812488939287306017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-la-piazzetta-capri-capri.it.html

### 28. Hotel Belvedere e Tre Re
- **id:** `653aa52d-9ce9-4c1f-aef4-a2c4cb63eb67`
- **source:** onboarding
- **slug:** `hotel-belvedere-e-tre-re-capri`
- **città:** Capri
- **indirizzo:** Via Marina Grande, 264, 80073 Capri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-e-tre-re-capri
- **sito:** http://www.belvedere-tre-re.com/
- **Google Maps:** https://maps.google.com/?cid=9249825417216226517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-e-tre-re-capri.it.html

### 29. J.K. Place Capri
- **id:** `a2b457e7-b5fc-4a4d-92e8-03f9aaa3bade`
- **source:** onboarding
- **slug:** `jk-place-capri`
- **città:** Capri
- **indirizzo:** Via Provinciale Marina Grande, 225, 80073 Capri (NA), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jk-place-capri
- **sito:** https://www.jkcapri.com
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=J.K.%20Place%20Capri%2040.556667%2014.238611
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jk-place-capri.it.html

### 30. Residenza L'Isola Capri
- **id:** `1184e3bb-840c-4926-87ac-09e6e3a11c28`
- **source:** onboarding
- **slug:** `residenza-l-isola-capri-capri`
- **città:** Capri
- **indirizzo:** Via Lo Palazzo, 12, 80073 Capri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-l-isola-capri-capri
- **sito:** https://hotelscheck-in.com/residenzalisolacapri/en/
- **Google Maps:** https://maps.google.com/?cid=7125522399306785675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-l-isola-capri-capri.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

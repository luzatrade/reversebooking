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

## Batch 112 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B IL PINO CEDRO
- **id:** `3c3f438e-185c-4a3f-8a28-38897e737e3f`
- **source:** onboarding
- **slug:** `b-b-il-pino-cedro-avigliano-umbro`
- **città:** Avigliano Umbro
- **indirizzo:** Voc. Fontanamaio, 19, 05020 Avigliano Umbro TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-pino-cedro-avigliano-umbro
- **sito:** https://santiagorecommends.eu/b-amp-b-pino-cedro-italy
- **Google Maps:** https://maps.google.com/?cid=6819178510054531149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-pino-cedro-avigliano-umbro.it.html

### 2. Borgo Callauzzo Country House
- **id:** `e26e226a-0f69-42ca-9649-b9974bdcd390`
- **source:** onboarding
- **slug:** `borgo-callauzzo-country-house-avigliano-umbro`
- **città:** Avigliano Umbro
- **indirizzo:** Vocabolo Callauzzo, 05020 Sismano TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-callauzzo-country-house-avigliano-umbro
- **sito:** https://veniit.cyou/borgo-callauzzo-country-nicr0y
- **Google Maps:** https://maps.google.com/?cid=6229020601079959747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-callauzzo-country-house-avigliano-umbro.it.html

### 3. La Fortezza Alta
- **id:** `b3b89292-5727-498b-951d-5da58b4320eb`
- **source:** onboarding
- **slug:** `la-fortezza-alta-avigliano-umbro`
- **città:** Avigliano Umbro
- **indirizzo:** Località Fortezza Alta, 05020 Avigliano Umbro TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fortezza-alta-avigliano-umbro
- **sito:** https://www.lafortezzaalta.it/
- **Google Maps:** https://maps.google.com/?cid=2167657931729796437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fortezza-alta-avigliano-umbro.it.html

### 4. La Lanterna struttura extralberghiera
- **id:** `46f88f92-9e89-4c94-bf62-96a1bffb8cae`
- **source:** onboarding
- **slug:** `la-lanterna-struttura-extralberghiera-avigliano-umbro`
- **città:** Avigliano Umbro
- **indirizzo:** Via Giacomo Matteotti, 86, 05020 Avigliano Umbro TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-lanterna-struttura-extralberghiera-avigliano-umbro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9895449482854946858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-lanterna-struttura-extralberghiera-avigliano-umbro.it.html

### 5. LaZita B&B
- **id:** `859f49aa-ea45-4fd2-95ca-a172e8491abf`
- **source:** onboarding
- **slug:** `lazita-b-b-avigliano-umbro`
- **città:** Avigliano Umbro
- **indirizzo:** SP38, Via San Giuseppe, 4, 05026 Castel dell'Aquila TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lazita-b-b-avigliano-umbro
- **sito:** https://www.lazita.it/
- **Google Maps:** https://maps.google.com/?cid=9788620540342339494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lazita-b-b-avigliano-umbro.it.html

### 6. Agriturismo Al Palazzo
- **id:** `b4280650-57ff-4c26-9fdd-586dc4a7d3dd`
- **source:** onboarding
- **slug:** `agriturismo-al-palazzo-avio`
- **città:** Avio
- **indirizzo:** Piazza Marconi, 37020 Brentino VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-palazzo-avio
- **sito:** http://www.al-palazzo.it/
- **Google Maps:** https://maps.google.com/?cid=2794494439216451684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-palazzo-avio.it.html

### 7. Albergo Avio
- **id:** `66263444-0873-4d61-8760-a5ace24dd5e6`
- **source:** onboarding
- **slug:** `albergo-avio-avio`
- **città:** Avio
- **indirizzo:** Via Roma, 26, 25050 Temù BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-avio-avio
- **sito:** http://www.hotelaviotemu.it/
- **Google Maps:** https://maps.google.com/?cid=16604820112797870462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-avio-avio.it.html

### 8. Albergo Ristorante Alpino "Da Tullio"
- **id:** `deca9913-5afa-4026-ab63-db179ec81250`
- **source:** onboarding
- **slug:** `albergo-ristorante-alpino-da-tullio-avio`
- **città:** Avio
- **indirizzo:** Localita Madonna della Neve, 38063 Avio TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-alpino-da-tullio-avio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9267764532716486066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-alpino-da-tullio-avio.it.html

### 9. Hotel Corona
- **id:** `72d386b3-e84b-4e28-81fa-a75da2dd4554`
- **source:** onboarding
- **slug:** `hotel-corona-avio`
- **città:** Avio
- **indirizzo:** Via Centro, 1, 37013 Spiazzi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corona-avio
- **sito:** http://hotelcorona-spiazzi.it/
- **Google Maps:** https://maps.google.com/?cid=9422538739335996722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corona-avio.it.html

### 10. Perotti Mario e C. - Piccolo Fiore
- **id:** `b8145a11-5103-458d-93dd-c3af16f360a7`
- **source:** onboarding
- **slug:** `perotti-mario-e-c-piccolo-fiore-avio`
- **città:** Avio
- **indirizzo:** Viale Alcide Degasperi, 13, 38063 Avio TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/perotti-mario-e-c-piccolo-fiore-avio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2389989266130547278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/perotti-mario-e-c-piccolo-fiore-avio.it.html

### 11. B&B da Stefano
- **id:** `f0f1b9e5-d85d-4cb6-b5a9-1643f73f0aab`
- **source:** onboarding
- **slug:** `b-b-da-stefano-avise`
- **città:** Avise
- **indirizzo:** fraz. Runaz 70, 11010 Avise AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-stefano-avise
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15820215164693935541&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-stefano-avise.it.html

### 12. B&B Luca76
- **id:** `f4eb6193-36cb-46cc-a37d-67dae43d1e7c`
- **source:** onboarding
- **slug:** `b-b-luca76-avise`
- **città:** Avise
- **indirizzo:** Frazione Cerellaz, 5, 11010 Avise AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-luca76-avise
- **sito:** http://bebluca76.com/
- **Google Maps:** https://maps.google.com/?cid=16764994577572703143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-luca76-avise.it.html

### 13. Hotel Des Alpes
- **id:** `931a8ea7-a390-49f1-ae21-842f56a19c97`
- **source:** onboarding
- **slug:** `hotel-des-alpes-avise`
- **città:** Avise
- **indirizzo:** Frazione Cerellaz, 54, 11010 Avise AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-des-alpes-avise
- **sito:** https://des-alpes.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=9012585391979623980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-des-alpes-avise.it.html

### 14. B&B Ermes
- **id:** `b06543d0-4029-4e93-ac98-55daf7c4913b`
- **source:** onboarding
- **slug:** `b-b-ermes-avola`
- **città:** Avola
- **indirizzo:** via De Pretis 10, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ermes-avola
- **sito:** http://www.ermesicilia.it/
- **Google Maps:** https://maps.google.com/?cid=16037169348981386394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ermes-avola.it.html

### 15. B&B Meliora Rooms
- **id:** `7ac140c9-5750-44e3-ac30-b28a51925d76`
- **source:** onboarding
- **slug:** `b-b-meliora-rooms-avola`
- **città:** Avola
- **indirizzo:** Via Rattazzi, 86, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-meliora-rooms-avola
- **sito:** https://www.meliorarooms.it/
- **Google Maps:** https://maps.google.com/?cid=17100382250215201447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-meliora-rooms-avola.it.html

### 16. B&B Nonna Nina
- **id:** `400c1468-a6f6-4d89-aa7a-aa4007a76831`
- **source:** onboarding
- **slug:** `b-b-nonna-nina-avola`
- **città:** Avola
- **indirizzo:** Via Resistenza Partigiani, 14, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nonna-nina-avola
- **sito:** http://www.bedandbreakfast-avola.it/
- **Google Maps:** https://maps.google.com/?cid=8916078957735954976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nonna-nina-avola.it.html

### 17. B&B Pantanello Rooms
- **id:** `ddbe5e19-328b-4b38-adb4-9f176487cc1e`
- **source:** onboarding
- **slug:** `b-b-pantanello-rooms-avola`
- **città:** Avola
- **indirizzo:** Di fronte alla spiaggia di Pantanello, Via G. Fortunato, 3, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pantanello-rooms-avola
- **sito:** https://pantanelloroomsavola.com/
- **Google Maps:** https://maps.google.com/?cid=4486989811617018558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pantanello-rooms-avola.it.html

### 18. B&B Salvo e Terry
- **id:** `82d3d054-6987-4a48-aae4-da56d6418794`
- **source:** onboarding
- **slug:** `b-b-salvo-e-terry-avola`
- **città:** Avola
- **indirizzo:** Via Sandro Pertini, 19, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-salvo-e-terry-avola
- **sito:** https://www.salvoeterry.it/
- **Google Maps:** https://maps.google.com/?cid=16927040090536311936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-salvo-e-terry-avola.it.html

### 19. Green House
- **id:** `376a50df-85aa-497e-976c-b6ca8c9a2c80`
- **source:** onboarding
- **slug:** `green-house-avola`
- **città:** Avola
- **indirizzo:** Via Mario d'Aleo, 7, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-house-avola
- **sito:** https://green-house-avola.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=14486237047725484439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-house-avola.it.html

### 20. Hotel Don Giovanni 1943
- **id:** `1685cc53-27bc-4097-b655-51f408de7788`
- **source:** onboarding
- **slug:** `hotel-don-giovanni-1943-avola`
- **città:** Avola
- **indirizzo:** Via Aldo Moro, 4, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-don-giovanni-1943-avola
- **sito:** https://my-stay-experience.com/don-giovanni-avola-italy
- **Google Maps:** https://maps.google.com/?cid=10788752379605255826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-don-giovanni-1943-avola.it.html

### 21. Hotel Merlino
- **id:** `66826853-4835-4a2b-8875-577b40fd0689`
- **source:** onboarding
- **slug:** `hotel-merlino-avola`
- **città:** Avola
- **indirizzo:** Viale Papa Giovanni Paolo II, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-merlino-avola
- **sito:** https://hotel-merlino.jimdosite.com/
- **Google Maps:** https://maps.google.com/?cid=783096197155503494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-merlino-avola.it.html

### 22. Hotel Paclà
- **id:** `91fd17ee-ba28-4716-9416-efac263adfb3`
- **source:** onboarding
- **slug:** `hotel-pacla-avola`
- **città:** Avola
- **indirizzo:** Contrada Zuccara, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pacla-avola
- **sito:** http://www.avolahotelpacla.com/
- **Google Maps:** https://maps.google.com/?cid=14610491751911302207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pacla-avola.it.html

### 23. Hotel Villa Ionia
- **id:** `12f0d094-52f2-45af-8529-d637ce204153`
- **source:** onboarding
- **slug:** `hotel-villa-ionia-avola`
- **città:** Avola
- **indirizzo:** Via Sandro Pertini, 18, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-ionia-avola
- **sito:** http://www.hotelvillaionia.it/
- **Google Maps:** https://maps.google.com/?cid=358043106509924130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-ionia-avola.it.html

### 24. Hybla Major B&B
- **id:** `450ccc30-07bd-4168-a949-a82b54fbf65d`
- **source:** onboarding
- **slug:** `hybla-major-b-b-avola`
- **città:** Avola
- **indirizzo:** Via Baracca, 8, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hybla-major-b-b-avola
- **sito:** http://www.hyblamajor.com/
- **Google Maps:** https://maps.google.com/?cid=16038630892364208017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hybla-major-b-b-avola.it.html

### 25. Il cortiletto
- **id:** `eca38281-c2b4-465e-a256-7024a1eb8ba4`
- **source:** onboarding
- **slug:** `il-cortiletto-avola`
- **città:** Avola
- **indirizzo:** Cortile Sortino, 7, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortiletto-avola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4984256138632946864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortiletto-avola.it.html

### 26. Il Moro Charming Rooms
- **id:** `3eb891b9-3564-4d98-9bbf-14eaedd6fb80`
- **source:** onboarding
- **slug:** `il-moro-charming-rooms-avola`
- **città:** Avola
- **indirizzo:** Via Benedetto Croce, 11, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-moro-charming-rooms-avola
- **sito:** https://www.touristicavaldinotorooms.com/
- **Google Maps:** https://maps.google.com/?cid=3461996694784203477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-moro-charming-rooms-avola.it.html

### 27. Le Torrette rooms
- **id:** `b6dcdca5-bd8b-4885-a8f4-c56bd4a630bb`
- **source:** onboarding
- **slug:** `le-torrette-rooms-avola`
- **città:** Avola
- **indirizzo:** Viale Lido, 66, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-torrette-rooms-avola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16210972628653471974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-torrette-rooms-avola.it.html

### 28. Le Tre Punte B&B
- **id:** `c61fbb3d-6a5d-4628-9823-b1e40b71e7b0`
- **source:** onboarding
- **slug:** `le-tre-punte-b-b-avola`
- **città:** Avola
- **indirizzo:** Via 1° Maggio, 2, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-tre-punte-b-b-avola
- **sito:** https://www.booking.com/hotel/it/le-tre-punte-b-amp-b.it.html?aid=304142&label=gen173nr-1FCAsocUIUbGUtdHJlLXB1bnRlLWItYW1wLWJIFFgEaHGIAQGYARS4ARjIAQ3YAQHoAQH4AQOIAgGoAgS4Avfj6J8GwAIB0gIkMTFiMjc2YmUtYzRjNy00MjNmLTlhNjUtMzE0ODBlYzUwOTll2AIF4AIB&sid=03597c83005c79bff89300c7781b7beb&all_sr_blocks=967638802_369210537_2_1_0;checkin=2023-08-15;checkout=2023-08-18;dest_id=-110936;dest_type=city;dist=0;group_adults=2;group_children=0;hapos=1;highlighted_blocks=967638802_369210537_2_1_0;hpos=1;matching_block_id=967638802_369210537_2_1_0;no_rooms=1;req_adults=2;req_children=0;room1=A%2CA;sb_price_type=total;sr_order=popularity;sr_pri_blocks=967638802_369210537_2_1_0__25920;srepoch=1677341296;srpvid=3c397177888b0196;type=total;ucfs=1&#hotelTmpl
- **Google Maps:** https://maps.google.com/?cid=6615221940450887961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-tre-punte-b-b-avola.it.html

### 29. Marricriu BeB Rooms and Pool Avola
- **id:** `9f194d8b-8d71-4442-9999-571a5f0e11c1`
- **source:** onboarding
- **slug:** `marricriu-beb-rooms-and-pool-avola-avola`
- **città:** Avola
- **indirizzo:** Via Vespri Siciliani, 2, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marricriu-beb-rooms-and-pool-avola-avola
- **sito:** http://www.marricriu.it/
- **Google Maps:** https://maps.google.com/?cid=17956739527705129834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marricriu-beb-rooms-and-pool-avola-avola.it.html

### 30. Miramare Rooms
- **id:** `bdaa965e-d187-45b3-bef0-1bfee46f5740`
- **source:** onboarding
- **slug:** `miramare-rooms-avola`
- **città:** Avola
- **indirizzo:** Via Miramare, 3, 96012 Avola SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/miramare-rooms-avola
- **sito:** http://www.miramarerooms.it/
- **Google Maps:** https://maps.google.com/?cid=15288931738213915162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/miramare-rooms-avola.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

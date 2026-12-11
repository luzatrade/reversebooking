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

## Batch 398 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Teodora
- **id:** `8eef84d6-2cf6-4755-a2ed-213817b3e950`
- **source:** onboarding
- **slug:** `b-b-teodora-fondachelli-fantina`
- **città:** Fondachelli-Fantina
- **indirizzo:** Contrada, n, 8, 98036 Muscianò-cupparo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-teodora-fondachelli-fantina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5356064969201787210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-teodora-fondachelli-fantina.it.html

### 2. Affittacamere le Benedettine
- **id:** `1103b41a-0296-4e83-b4f2-b99254f4458b`
- **source:** onboarding
- **slug:** `affittacamere-le-benedettine-fondi`
- **città:** Fondi
- **indirizzo:** Via Alessandro Manzoni, 53, 04022 Fondi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-le-benedettine-fondi
- **sito:** https://beblebenedettine.it/
- **Google Maps:** https://maps.google.com/?cid=5664808152221151372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-le-benedettine-fondi.it.html

### 3. Al Chiaro di Luna
- **id:** `bc150514-f9e2-46ac-9b0f-c05f010bab2b`
- **source:** onboarding
- **slug:** `al-chiaro-di-luna-amaseno`
- **città:** Fondi
- **indirizzo:** Via Vitulli Longobardi, 4b, 04022 Fondi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-chiaro-di-luna-amaseno
- **sito:** http://www.alchiarodilunafondibb.it/
- **Google Maps:** https://maps.google.com/?cid=17443092585459559874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-chiaro-di-luna-amaseno.it.html

### 4. B&B "Da Gabry"
- **id:** `948025a1-672e-4010-a58b-5bf04ccbd8ac`
- **source:** onboarding
- **slug:** `b-b-da-gabry-amaseno`
- **città:** Fondi
- **indirizzo:** Via Monte delle Fate, 04022 Fondi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-gabry-amaseno
- **sito:** https://www.bebdagabry.it/
- **Google Maps:** https://maps.google.com/?cid=1316995318687977837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-gabry-amaseno.it.html

### 5. B&B CITY
- **id:** `0b3fcd98-511f-4654-b0a6-8c80a5f55652`
- **source:** onboarding
- **slug:** `b-b-city-fondi`
- **città:** Fondi
- **indirizzo:** Via Roma, 78, 04022 Fondi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-city-fondi
- **sito:** http://www.solerosa.it/
- **Google Maps:** https://maps.google.com/?cid=237802115890747577&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-city-fondi.it.html

### 6. B&B Il Cantuccio
- **id:** `25a96513-634d-4cc3-aa6a-18b65e22824e`
- **source:** onboarding
- **slug:** `b-b-il-cantuccio-fondi`
- **città:** Fondi
- **indirizzo:** Via Cristoforo Colombo, 43, 04022 Fondi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cantuccio-fondi
- **sito:** https://www.bebilcantuccio.it/
- **Google Maps:** https://maps.google.com/?cid=10062834414030863348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cantuccio-fondi.it.html

### 7. B&B Oro Puro
- **id:** `fe077539-d4fc-4c2e-ba7c-7c74f7998b9a`
- **source:** onboarding
- **slug:** `b-b-oro-puro-amaseno`
- **città:** Fondi
- **indirizzo:** Via Giordano Luca, 15, 04022 Fondi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-oro-puro-amaseno
- **sito:** http://www.beboropuro.it/
- **Google Maps:** https://maps.google.com/?cid=8851038028901200994&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-oro-puro-amaseno.it.html

### 8. Bed & Breakfast Mblò
- **id:** `53a043c0-6306-4fd6-8258-2073cbe83f29`
- **source:** onboarding
- **slug:** `bed-breakfast-mblo-fondi`
- **città:** Fondi
- **indirizzo:** Largo Luigi Fortunato, 9, 04022 Fondi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-mblo-fondi
- **sito:** http://www.mblo.it/
- **Google Maps:** https://maps.google.com/?cid=8580398914981531726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-mblo-fondi.it.html

### 9. BedAndBreakfast Camere Primavera
- **id:** `49818638-8530-4fee-9157-e0d1d23ec946`
- **source:** onboarding
- **slug:** `bedandbreakfast-camere-primavera-fondi`
- **città:** Fondi
- **indirizzo:** Via S. Gaetano, 11, 04022 Fondi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bedandbreakfast-camere-primavera-fondi
- **sito:** http://www.camereprimavera.it/
- **Google Maps:** https://maps.google.com/?cid=16575142333278484422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bedandbreakfast-camere-primavera-fondi.it.html

### 10. Il Beccaria Relais B&B
- **id:** `e35d3de2-9c70-4623-af57-2d5642bd744d`
- **source:** onboarding
- **slug:** `il-beccaria-relais-b-b-fondi`
- **città:** Fondi
- **indirizzo:** Piazza Cesare Beccaria, 7, 04022 Fondi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-beccaria-relais-b-b-fondi
- **sito:** http://www.ilbeccariarelais.it/
- **Google Maps:** https://maps.google.com/?cid=5141021517003210255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-beccaria-relais-b-b-fondi.it.html

### 11. Imperatrice Livia
- **id:** `313d9fef-26f1-44dd-b398-80b027a3990c`
- **source:** onboarding
- **slug:** `imperatrice-livia-amaseno`
- **città:** Fondi
- **indirizzo:** Via Imperatrice Livia, 17, 04022 Fondi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/imperatrice-livia-amaseno
- **sito:** https://www.booking.com/hotel/it/imperatrice-livia.it.html
- **Google Maps:** https://maps.google.com/?cid=10473431582578440193&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/imperatrice-livia-amaseno.it.html

### 12. La rezztella
- **id:** `a503c758-9121-4c45-a8cf-4415a1a8626f`
- **source:** onboarding
- **slug:** `la-rezztella-amaseno`
- **città:** Fondi
- **indirizzo:** Via di Ponsano, 26, 04022 Fondi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rezztella-amaseno
- **sito:** https://bencerecommends.eu/la-rezztella-italy
- **Google Maps:** https://maps.google.com/?cid=894532162869866975&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rezztella-amaseno.it.html

### 13. La Vie En Rose
- **id:** `ab0e9002-35ac-42d4-bdf6-d386c31155f5`
- **source:** onboarding
- **slug:** `la-vie-en-rose-amaseno`
- **città:** Fondi
- **indirizzo:** Via Giovanni Pascoli, 16, 04022 Fondi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vie-en-rose-amaseno
- **sito:** https://lavie-enrose.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=14982441257420220289&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vie-en-rose-amaseno.it.html

### 14. VILLA REGINA - Sperlonga Vertice Rooms
- **id:** `c33c4805-ab0a-4039-91d0-4d398105326e`
- **source:** onboarding
- **slug:** `villa-regina-sperlonga-vertice-rooms-fondi`
- **città:** Fondi
- **indirizzo:** Via Chiarastella, 26, 04022 Fondi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-regina-sperlonga-vertice-rooms-fondi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7072564393069877798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-regina-sperlonga-vertice-rooms-fondi.it.html

### 15. B&B Santu Giuvanni Un Tuffo nel Passato
- **id:** `4c4a3f69-9fb9-4244-8d79-8533cc47fb43`
- **source:** onboarding
- **slug:** `b-b-santu-giuvanni-un-tuffo-nel-passato-fonni`
- **città:** Fonni
- **indirizzo:** Via Monte Spada, 18, Campanello in, Via Monte Spada, 16, 08023 Fonni NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santu-giuvanni-un-tuffo-nel-passato-fonni
- **sito:** http://santu-giuvanni-un-tuffo-nel-passato.com.es/
- **Google Maps:** https://maps.google.com/?cid=11397840190096686199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santu-giuvanni-un-tuffo-nel-passato-fonni.it.html

### 16. Bed and Breakfast Casa Masini Fonni
- **id:** `95d2ad72-3ba2-449d-9c25-7a746f68716d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-casa-masini-fonni-fonni`
- **città:** Fonni
- **indirizzo:** Via Alfonso Lamarmora, 4, 08023 Fonni NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-casa-masini-fonni-fonni
- **sito:** http://www.casamasini.it/
- **Google Maps:** https://maps.google.com/?cid=9700485539606895007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-casa-masini-fonni-fonni.it.html

### 17. B&B MONT MARS
- **id:** `3f7de460-b82f-4a90-afa4-5ab637a1f537`
- **source:** onboarding
- **slug:** `b-b-mont-mars-campiglia-cervo`
- **città:** Fontainemore
- **indirizzo:** Località Thea Inf, n° 5, 11020 Fontainemore AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mont-mars-campiglia-cervo
- **sito:** http://www.bb-montmars.com/
- **Google Maps:** https://maps.google.com/?cid=12749848433162098920&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mont-mars-campiglia-cervo.it.html

### 18. Hotel Luna_hotel pordenone
- **id:** `00e5f4c4-496c-485c-9588-6edd9bb4df90`
- **source:** onboarding
- **slug:** `hotel-luna-hotel-pordenone-fontanafredda`
- **città:** Fontanafredda
- **indirizzo:** Via B. Osoppo, 127, 33074 Fontanafredda PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-luna-hotel-pordenone-fontanafredda
- **sito:** https://www.hoteluna.net/
- **Google Maps:** https://maps.google.com/?cid=10527304571324699957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-luna-hotel-pordenone-fontanafredda.it.html

### 19. Il Rifugio del Principe
- **id:** `5ed8259e-cdb8-4e3e-9dcd-4ef5122140ab`
- **source:** onboarding
- **slug:** `il-rifugio-del-principe-fontanarosa`
- **città:** Fontanarosa
- **indirizzo:** Via Pozzo del Principe, 83040 Fontanarosa AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-rifugio-del-principe-fontanarosa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=493605775748831974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-rifugio-del-principe-fontanarosa.it.html

### 20. Agriturismo Corte Ghiara
- **id:** `9c725d28-8b5c-47ab-801a-f742a5030e09`
- **source:** onboarding
- **slug:** `agriturismo-corte-ghiara-fontanellato`
- **città:** Fontanellato
- **indirizzo:** Str. Ghiara-Sabbioni, 68, 43012 Fontanellato PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-ghiara-fontanellato
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5669141107774498741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-ghiara-fontanellato.it.html

### 21. Emotional Grand Motel
- **id:** `4e032280-d3ce-4915-b240-629ebdaad852`
- **source:** onboarding
- **slug:** `emotional-grand-motel-fontaneto-d-agogna`
- **città:** Fontaneto d'Agogna
- **indirizzo:** Via della Fontana, 41, 28010 Fontaneto d'Agogna NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/emotional-grand-motel-fontaneto-d-agogna
- **sito:** https://www.emotionalgrandmotel.it/
- **Google Maps:** https://maps.google.com/?cid=8992011934664681636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/emotional-grand-motel-fontaneto-d-agogna.it.html

### 22. Viaggio della Vita BnB
- **id:** `ca64543f-8b20-4863-bab5-d713699bea1f`
- **source:** onboarding
- **slug:** `viaggio-della-vita-bnb-alice-bel-colle`
- **città:** Fontanile
- **indirizzo:** Via Roma, 82, 14044 Fontanile AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/viaggio-della-vita-bnb-alice-bel-colle
- **sito:** https://www.viaggiodellavitabnb.com/
- **Google Maps:** https://maps.google.com/?cid=1140381276023045270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/viaggio-della-vita-bnb-alice-bel-colle.it.html

### 23. albergo ristorante europa
- **id:** `f8f467d3-9cd0-4354-977a-a717e65f5092`
- **source:** onboarding
- **slug:** `albergo-ristorante-europa-fontaniva`
- **città:** Fontaniva
- **indirizzo:** Via Angelo Velo, 49, 35014 Fontaniva PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-europa-fontaniva
- **sito:** http://www.albergoeuropa.it/
- **Google Maps:** https://maps.google.com/?cid=4122709758459744079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-europa-fontaniva.it.html

### 24. B&B La Fabbrica delle Idee
- **id:** `6d9ac0a9-5cfd-4c4d-8bc1-9e75386871f6`
- **source:** onboarding
- **slug:** `b-b-la-fabbrica-delle-idee-fonte`
- **città:** Fonte
- **indirizzo:** Via Menegoni, 43, 31010 Fonte TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-fabbrica-delle-idee-fonte
- **sito:** https://bnblafabbricadelleidee.it/
- **Google Maps:** https://maps.google.com/?cid=3172515864132037084&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-fabbrica-delle-idee-fonte.it.html

### 25. B&B Zia Maria
- **id:** `f88a71a4-270a-4fd7-af25-c6ea351c207d`
- **source:** onboarding
- **slug:** `b-b-zia-maria-fonte`
- **città:** Fonte
- **indirizzo:** Via Carpenedo, 18, 31010 Fonte TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-zia-maria-fonte
- **sito:** http://www.bebziamaria.it/
- **Google Maps:** https://maps.google.com/?cid=1935903784714156888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-zia-maria-fonte.it.html

### 26. Il Borgo
- **id:** `ad6a73ff-f45f-4534-bab5-9fc3db374e05`
- **source:** onboarding
- **slug:** `il-borgo-fontecchio`
- **città:** Fontecchio
- **indirizzo:** Via della Cesa, 67020 Fontecchio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-fontecchio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4378412508667438865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-fontecchio.it.html

### 27. Casa Marianna B&B
- **id:** `af67c215-be1d-42f7-882a-35a4697e9679`
- **source:** onboarding
- **slug:** `casa-marianna-b-b-fontechiari`
- **città:** Fontechiari
- **indirizzo:** Vico Tramontana, 3, 03030 Fontechiari FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-marianna-b-b-fontechiari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7071699217375692496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-marianna-b-b-fontechiari.it.html

### 28. Fons Clara Domus et Eventi
- **id:** `5ad1f943-fbf6-48ef-bf80-4005f77634fc`
- **source:** onboarding
- **slug:** `fons-clara-domus-et-eventi-fontechiari`
- **città:** Fontechiari
- **indirizzo:** Via Colle Laturo, s.n.c, 03030 Fontechiari FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fons-clara-domus-et-eventi-fontechiari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4327816196010359702&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fons-clara-domus-et-eventi-fontechiari.it.html

### 29. Agriturismo Colle Bralle
- **id:** `4029ede9-1af0-4273-9da4-185d2feffa30`
- **source:** onboarding
- **slug:** `agriturismo-colle-bralle-fontegreca`
- **città:** Fontegreca
- **indirizzo:** Via Colle Bralle, 1, 81014 Fontegreca CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-colle-bralle-fontegreca
- **sito:** https://www.agriturismocollebrallece.com/
- **Google Maps:** https://maps.google.com/?cid=2935411977008639703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-colle-bralle-fontegreca.it.html

### 30. Hotel Adler
- **id:** `e5858cdf-8595-4b6e-89f0-c870c14f071b`
- **source:** onboarding
- **slug:** `hotel-adler-foppolo`
- **città:** Foppolo
- **indirizzo:** Via Ronchi, 65, 24010 Foppolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adler-foppolo
- **sito:** https://www.hoteladler-foppolo.it/
- **Google Maps:** https://maps.google.com/?cid=13119199946689032791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adler-foppolo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

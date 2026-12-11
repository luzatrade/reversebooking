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

## Batch 404 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Stura River Village RAFTING
- **id:** `823ac1ff-6ff3-441a-9700-1ced84966fe4`
- **source:** onboarding
- **slug:** `stura-river-village-rafting-gaiola`
- **città:** Gaiola
- **indirizzo:** Regione, Via Stiera, 6, 12010 Gaiola CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stura-river-village-rafting-gaiola
- **sito:** https://www.sturarivervillage.it/
- **Google Maps:** https://maps.google.com/?cid=1674619477031768438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stura-river-village-rafting-gaiola.it.html

### 2. Casa di Marco
- **id:** `0dd502af-ca58-4c77-9c02-1797e68d226b`
- **source:** onboarding
- **slug:** `casa-di-marco-galatina`
- **città:** Galatina
- **indirizzo:** Via Varese, 59, 73013 Galatina LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-marco-galatina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2464619706394828151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-marco-galatina.it.html

### 3. Corte Baldi Antica Dimora
- **id:** `50e58723-5016-41df-a37a-ae2c4288fcb1`
- **source:** onboarding
- **slug:** `corte-baldi-antica-dimora-galatina`
- **città:** Galatina
- **indirizzo:** Corte Baldi, 6, 73013 Galatina LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-baldi-antica-dimora-galatina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=95632447038482731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-baldi-antica-dimora-galatina.it.html

### 4. Il Torrino
- **id:** `c95ed7eb-5adb-42cd-abdc-82e7bf8cca74`
- **source:** onboarding
- **slug:** `il-torrino-galatina`
- **città:** Galatina
- **indirizzo:** Viale Jonio, 23, 73013 Galatina LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-torrino-galatina
- **sito:** http://www.iltorrinogalatina.it/
- **Google Maps:** https://maps.google.com/?cid=1975085427506636496&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-torrino-galatina.it.html

### 5. Villa delle Rose
- **id:** `b94dd51d-c2ba-49ea-bd7e-9b78d4c5180b`
- **source:** onboarding
- **slug:** `villa-delle-rose-galatina`
- **città:** Galatina
- **indirizzo:** Strada Provinciale Galatina - Galatone, km 4/5, 73013 Galatina LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-delle-rose-galatina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16073089010317987566&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-delle-rose-galatina.it.html

### 6. B&B La Seta Rossa
- **id:** `2ff24abf-cec8-4757-9a03-0ffc47bcec9c`
- **source:** onboarding
- **slug:** `b-b-la-seta-rossa-galatone`
- **città:** Galatone
- **indirizzo:** Contrada Pennella, 73044 Galatone LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-seta-rossa-galatone
- **sito:** http://www.lasetarossaapartments.com/
- **Google Maps:** https://maps.google.com/?cid=11980698430269096394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-seta-rossa-galatone.it.html

### 7. DIMORA CASTELLO casa vacanze
- **id:** `bc2da140-5c7d-4f65-af21-c3389730e9d6`
- **source:** onboarding
- **slug:** `dimora-castello-casa-vacanze-galatone`
- **città:** Galatone
- **indirizzo:** Strada comunale castello di Forcignano, 5, 73044 Galatone LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-castello-casa-vacanze-galatone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=694388516698641574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-castello-casa-vacanze-galatone.it.html

### 8. Palazzo Donna Chicchi
- **id:** `a569daf0-6b20-48be-ab3b-8f6248057193`
- **source:** onboarding
- **slug:** `palazzo-donna-chicchi-galatone`
- **città:** Galatone
- **indirizzo:** Via Vittorio Emanuele III, 13, 73044 Galatone LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-donna-chicchi-galatone
- **sito:** http://www.palazzodonnachicchi.it/
- **Google Maps:** https://maps.google.com/?cid=12780933532158887986&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-donna-chicchi-galatone.it.html

### 9. Residenza Santa Lucia
- **id:** `007868e0-ce51-4ee0-a37c-05a02213845b`
- **source:** onboarding
- **slug:** `residenza-santa-lucia-galatone`
- **città:** Galatone
- **indirizzo:** Via Santa Lucia, 1, 73044 Galatone LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-santa-lucia-galatone
- **sito:** http://www.bbresidenzasantalucia.it/
- **Google Maps:** https://maps.google.com/?cid=17359517518021913608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-santa-lucia-galatone.it.html

### 10. B&B Civico 6
- **id:** `d25c93c4-5ee7-4e38-867c-3b61570479df`
- **source:** onboarding
- **slug:** `b-b-civico-6-acquaro`
- **città:** Galatro
- **indirizzo:** Via S. Nicola, 89054 Galatro RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-civico-6-acquaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11600983375598909642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-civico-6-acquaro.it.html

### 11. Elpidios Galatro Terme
- **id:** `b93b2395-b66a-41e6-b950-105bcdcd8a64`
- **source:** onboarding
- **slug:** `elpidios-galatro-terme-galatro`
- **città:** Galatro
- **indirizzo:** Via Madonna, 77, 89054 Galatro RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elpidios-galatro-terme-galatro
- **sito:** https://www.elpidios.it/
- **Google Maps:** https://maps.google.com/?cid=18218354531384060982&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elpidios-galatro-terme-galatro.it.html

### 12. B&B Le Magnolie
- **id:** `135f4f2e-29d2-4b34-ba65-461dc59c9605`
- **source:** onboarding
- **slug:** `b-b-le-magnolie-gallarate`
- **città:** Gallarate
- **indirizzo:** Via Giovanni Segantini, 2, 21013 Gallarate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-magnolie-gallarate
- **sito:** http://www.bblemagnolie.com/
- **Google Maps:** https://maps.google.com/?cid=11682358683830267689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-magnolie-gallarate.it.html

### 13. B&B MC FLY ROOMS (Malpensa airport)
- **id:** `e2080827-e887-4c8c-a54b-33d67a0fccfd`
- **source:** onboarding
- **slug:** `b-b-mc-fly-rooms-malpensa-airport-gallarate`
- **città:** Gallarate
- **indirizzo:** Via C. Menotti, 7, 21013 Gallarate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mc-fly-rooms-malpensa-airport-gallarate
- **sito:** http://www.mcflyrooms.com/
- **Google Maps:** https://maps.google.com/?cid=16497729821513036503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mc-fly-rooms-malpensa-airport-gallarate.it.html

### 14. Jet Hotel, Sure Hotel Collection by Best Western
- **id:** `96979e32-9218-4ee2-9cb7-9d44a52e57c4`
- **source:** onboarding
- **slug:** `jet-hotel-sure-hotel-collection-by-best-western-gallarate`
- **città:** Gallarate
- **indirizzo:** Via Tiro a Segno, 22, 21013 Gallarate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jet-hotel-sure-hotel-collection-by-best-western-gallarate
- **sito:** http://www.jethotel.com/
- **Google Maps:** https://maps.google.com/?cid=9887910690669965081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jet-hotel-sure-hotel-collection-by-best-western-gallarate.it.html

### 15. La Corte Del Gallo
- **id:** `95679dfc-312e-4025-8579-e3b52a4e3e02`
- **source:** onboarding
- **slug:** `la-corte-del-gallo-gallarate`
- **città:** Gallarate
- **indirizzo:** Via Don G. Frippo, 8, 21013 Gallarate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-del-gallo-gallarate
- **sito:** http://www.lacortedelgallo.it/
- **Google Maps:** https://maps.google.com/?cid=11340301089222996519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-del-gallo-gallarate.it.html

### 16. Maura's b&b
- **id:** `e33c5daa-5cfc-4a9d-9950-796fa82e1ad7`
- **source:** onboarding
- **slug:** `maura-s-b-b-gallarate`
- **città:** Gallarate
- **indirizzo:** Via Giacomo Leopardi, 3, 21013 Gallarate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maura-s-b-b-gallarate
- **sito:** https://maurasbandb.top/
- **Google Maps:** https://maps.google.com/?cid=5426613593160802841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maura-s-b-b-gallarate.it.html

### 17. Villa Lidya Malpensa
- **id:** `8e32a473-072f-4aeb-a079-feba940d2148`
- **source:** onboarding
- **slug:** `villa-lidya-malpensa-gallarate`
- **città:** Gallarate
- **indirizzo:** Via Marche, 2, 21013 Gallarate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lidya-malpensa-gallarate
- **sito:** https://www.villalidyamalpensa.com/
- **Google Maps:** https://maps.google.com/?cid=5920158708644469755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lidya-malpensa-gallarate.it.html

### 18. B&B Il Rosmarino
- **id:** `f0763e43-0837-413a-a65d-a5ce637d7966`
- **source:** onboarding
- **slug:** `b-b-il-rosmarino-galliate`
- **città:** Galliate
- **indirizzo:** Via Adamello, 8, 28066 Galliate NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-rosmarino-galliate
- **sito:** https://ilrosmarinogalliate.com/
- **Google Maps:** https://maps.google.com/?cid=18213641182771152247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-rosmarino-galliate.it.html

### 19. The Residence Galliate
- **id:** `68e718bf-dc19-4690-a02a-ee4b9b5883ea`
- **source:** onboarding
- **slug:** `the-residence-galliate-galliate`
- **città:** Galliate
- **indirizzo:** Via Monte Nero, 73, 28066 Galliate NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-residence-galliate-galliate
- **sito:** https://www.theresidence.eu/appartamenti/
- **Google Maps:** https://maps.google.com/?cid=15706360803449964169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-residence-galliate-galliate.it.html

### 20. In Castello
- **id:** `926af905-d355-42bc-8243-81c7156d9ed3`
- **source:** onboarding
- **slug:** `in-castello-gallicano`
- **città:** Gallicano
- **indirizzo:** Via Castello, 9, 55027 Gallicano LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/in-castello-gallicano
- **sito:** http://www.incastello.com/
- **Google Maps:** https://maps.google.com/?cid=13876357186460830232&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/in-castello-gallicano.it.html

### 21. Al Bosco delle Api
- **id:** `cb567dcc-f7bb-407d-910f-fc73cf9e854c`
- **source:** onboarding
- **slug:** `al-bosco-delle-api-aliano`
- **città:** Gallicchio
- **indirizzo:** Contrada Parriello, snc, 85010 Gallicchio PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-bosco-delle-api-aliano
- **sito:** http://www.alboscodelleapi.it/
- **Google Maps:** https://maps.google.com/?cid=10921206931950722232&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-bosco-delle-api-aliano.it.html

### 22. Terra d'Oriente - Affittacamere Gallicchio
- **id:** `ddf9f9f5-f4d8-4470-bba0-b66090c3d23b`
- **source:** onboarding
- **slug:** `terra-d-oriente-affittacamere-gallicchio-aliano`
- **città:** Gallicchio
- **indirizzo:** Contrada S. Nicola, 85010 Gallicchio PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terra-d-oriente-affittacamere-gallicchio-aliano
- **sito:** http://www.terradoriente.eu/
- **Google Maps:** https://maps.google.com/?cid=78090458472159548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terra-d-oriente-affittacamere-gallicchio-aliano.it.html

### 23. B&B ARMONIE DI CAMPAGNA
- **id:** `3a7dfe44-e1b3-4681-964a-1671ad8633a2`
- **source:** onboarding
- **slug:** `b-b-armonie-di-campagna-galliera-veneta`
- **città:** Galliera Veneta
- **indirizzo:** Via Campagna, 97, 35015 Galliera Veneta PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-armonie-di-campagna-galliera-veneta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4127278692060358332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-armonie-di-campagna-galliera-veneta.it.html

### 24. The Wishing Well
- **id:** `a546cb50-3c07-4531-9a47-705e77dce2f5`
- **source:** onboarding
- **slug:** `the-wishing-well-gallinaro`
- **città:** Gallinaro
- **indirizzo:** Via Piana, 03040 Gallinaro FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-wishing-well-gallinaro
- **sito:** https://the-wishing-well.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=1689540810252949316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-wishing-well-gallinaro.it.html

### 25. VICTORIA Affitti Brevi
- **id:** `222aa531-331d-4fc5-8d8f-8d5e72255952`
- **source:** onboarding
- **slug:** `victoria-affitti-brevi-gallinaro`
- **città:** Gallinaro
- **indirizzo:** Via Maggiore Galliano, 30, 03040 Gallinaro FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/victoria-affitti-brevi-gallinaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1013734649114243716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/victoria-affitti-brevi-gallinaro.it.html

### 26. Albergo Ristorante Valbella
- **id:** `c06d0d99-2376-45a0-a0b6-6a22236c5f92`
- **source:** onboarding
- **slug:** `albergo-ristorante-valbella-gallio`
- **città:** Gallio
- **indirizzo:** Via Monte Valbella, 38, 36032 Gallio VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-valbella-gallio
- **sito:** http://www.albergovalbella.com/
- **Google Maps:** https://maps.google.com/?cid=17465875608382531945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-valbella-gallio.it.html

### 27. B&B Sant'Antonio Gallipoli
- **id:** `75efebca-0b16-4775-a085-4f9d9141312f`
- **source:** onboarding
- **slug:** `b-b-sant-antonio-gallipoli-gallipoli`
- **città:** Gallipoli
- **indirizzo:** SP361, 73014 Gallipoli LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sant-antonio-gallipoli-gallipoli
- **sito:** https://www.madeturismo.it/bb-santantonio/
- **Google Maps:** https://maps.google.com/?cid=4881855815362070340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sant-antonio-gallipoli-gallipoli.it.html

### 28. Masseria l'Antico Frantoio
- **id:** `83763116-4cf7-4838-8619-f9624f3b5aab`
- **source:** onboarding
- **slug:** `masseria-l-antico-frantoio-gallipoli`
- **città:** Gallipoli
- **indirizzo:** SP52, 73014 Gallipoli LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-l-antico-frantoio-gallipoli
- **sito:** http://www.masserialanticofrantoio.it/
- **Google Maps:** https://maps.google.com/?cid=648633404462876481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-l-antico-frantoio-gallipoli.it.html

### 29. Tenuta La Siesta
- **id:** `2967cf6a-ec05-4fd7-b6a9-ca4ef409e4a2`
- **source:** onboarding
- **slug:** `tenuta-la-siesta-gallipoli`
- **città:** Gallipoli
- **indirizzo:** Contrada Alizza, Santo, Via Stefano Catalano, 73014 Gallipoli LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-la-siesta-gallipoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17412636599437700746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-la-siesta-gallipoli.it.html

### 30. Albergo Diffuso Borgo Gallodoro
- **id:** `03adab1c-35a0-45ca-841e-bc09695ff567`
- **source:** onboarding
- **slug:** `albergo-diffuso-borgo-gallodoro-gallodoro`
- **città:** Gallodoro
- **indirizzo:** Via Gioiello, 2, 98030 Gallodoro ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-borgo-gallodoro-gallodoro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13672586694395359358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-borgo-gallodoro-gallodoro.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

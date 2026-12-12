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

## Batch 356 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Magaggiari Hotel Resort
- **id:** `cc9a919c-cc94-4a1f-9b68-e2a4ded39e8e`
- **source:** onboarding
- **slug:** `magaggiari-hotel-resort-cinisi`
- **città:** Cinisi
- **indirizzo:** Via Impastato Peppino, 7, 90045 Cinisi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/magaggiari-hotel-resort-cinisi
- **sito:** http://www.hotelmagaggiari.com/
- **Google Maps:** https://maps.google.com/?cid=8559075584274776974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/magaggiari-hotel-resort-cinisi.it.html

### 2. Residence Villa Rosa dei Venti
- **id:** `e5cdf5cd-e419-4244-adb3-f6f7a6ee3ab7`
- **source:** onboarding
- **slug:** `residence-villa-rosa-dei-venti-cinisi`
- **città:** Cinisi
- **indirizzo:** Via Paolo Borsellino, 107, 90045 Cinisi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-villa-rosa-dei-venti-cinisi
- **sito:** http://www.villarosadeiventi.eu/
- **Google Maps:** https://maps.google.com/?cid=1703712282302243960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-villa-rosa-dei-venti-cinisi.it.html

### 3. Settegrana
- **id:** `96e35b07-724d-4a0f-b524-604d7565d8bd`
- **source:** onboarding
- **slug:** `settegrana-cinisi`
- **città:** Cinisi
- **indirizzo:** Via Salvatore Badalamenti, 26, 90045 Cinisi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/settegrana-cinisi
- **sito:** http://www.settegrana.it/
- **Google Maps:** https://maps.google.com/?cid=9073078814454711117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/settegrana-cinisi.it.html

### 4. VOI Florio Resort
- **id:** `142aad71-3132-4864-bf8a-596d5d988551`
- **source:** onboarding
- **slug:** `voi-florio-resort-cinisi`
- **città:** Cinisi
- **indirizzo:** Via Impastato Peppino, 41, 90045 Cinisi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/voi-florio-resort-cinisi
- **sito:** https://www.voihotels.com/resort/voi-florio-resort
- **Google Maps:** https://maps.google.com/?cid=12617809428537340520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/voi-florio-resort-cinisi.it.html

### 5. Albergo Al Carugio (CIN:IT011019A1F9RJLJHZ)
- **id:** `3c07ffa4-7b29-4a24-89ee-20a02c38122f`
- **source:** onboarding
- **slug:** `albergo-al-carugio-cin-it011019a1f9rjljhz-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Via Roma, 100, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-carugio-cin-it011019a1f9rjljhz-cinque-terre
- **sito:** https://www.alcarugio.it/
- **Google Maps:** https://maps.google.com/?cid=18042593239549861559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-carugio-cin-it011019a1f9rjljhz-cinque-terre.it.html

### 6. Albergo Baia
- **id:** `8f277cee-2df7-44b8-a2cb-1b5a02dccfbd`
- **source:** onboarding
- **slug:** `albergo-baia-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Via Fegina, 88, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-baia-cinque-terre
- **sito:** http://www.baiahotel.it/
- **Google Maps:** https://maps.google.com/?cid=17546968040791352093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-baia-cinque-terre.it.html

### 7. Albergo la Colonnina
- **id:** `9502f5f1-6f1c-4953-9d64-7d1de9e7fffd`
- **source:** onboarding
- **slug:** `albergo-la-colonnina-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Via Zuecca, 6, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-colonnina-cinque-terre
- **sito:** http://www.lacolonninacinqueterre.it/
- **Google Maps:** https://maps.google.com/?cid=7055376325286926489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-colonnina-cinque-terre.it.html

### 8. Albergo Punta Mesco
- **id:** `3d6476f7-8a6b-4051-889c-2c2d16e56c36`
- **source:** onboarding
- **slug:** `albergo-punta-mesco-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Via Molinelli, 35, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-punta-mesco-cinque-terre
- **sito:** https://www.hotelpuntamesco.it/it/hotel.php
- **Google Maps:** https://maps.google.com/?cid=7478381464600066346&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-punta-mesco-cinque-terre.it.html

### 9. Albergo Stella della Marina
- **id:** `a6314755-8573-4cbc-854c-7487adf11f28`
- **source:** onboarding
- **slug:** `albergo-stella-della-marina-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Via XX Settembre, 11, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-stella-della-marina-cinque-terre
- **sito:** http://www.stelladellamarina.com/
- **Google Maps:** https://maps.google.com/?cid=2962090520166304858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-stella-della-marina-cinque-terre.it.html

### 10. Hotel 5 Terre
- **id:** `ad8ed544-32b3-48a8-956f-11f66730ed69`
- **source:** onboarding
- **slug:** `hotel-5-terre-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Via IV Novembre, 21, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-5-terre-cinque-terre
- **sito:** https://www.hotel5terre-monterossoalmare.it/
- **Google Maps:** https://maps.google.com/?cid=14931872208856165152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-5-terre-cinque-terre.it.html

### 11. Hotel la Spiaggia
- **id:** `26df755b-726d-49e6-9166-246f6cd49024`
- **source:** onboarding
- **slug:** `hotel-la-spiaggia-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Via Fegina, 96, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-spiaggia-cinque-terre
- **sito:** https://www.laspiaggiamonterosso.com/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=6521296704035282058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-spiaggia-cinque-terre.it.html

### 12. Hotel Margherita
- **id:** `0eb36933-3604-40af-a6cb-708f62b5cb7a`
- **source:** onboarding
- **slug:** `hotel-margherita-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Via Roma, 72, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-margherita-cinque-terre
- **sito:** http://www.hotelmonterosso.it/
- **Google Maps:** https://maps.google.com/?cid=140254121483834045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-margherita-cinque-terre.it.html

### 13. Hotel Marina
- **id:** `ab9b7209-97c2-4304-925f-efb4340d66ce`
- **source:** onboarding
- **slug:** `hotel-marina-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** zona traffico limitato, parcheggio su prenotazione, https://maps.app.goo.gl/YUHSc3yBjd2KFGh67?g_st=com.google.maps.preview, Via Buranco, 40, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marina-cinque-terre
- **sito:** http://www.hotelmarina5terre.com/
- **Google Maps:** https://maps.google.com/?cid=6693617135869554310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marina-cinque-terre.it.html

### 14. Hotel Palme
- **id:** `6a83dcb1-79d4-4810-bd8a-d366b05fe948`
- **source:** onboarding
- **slug:** `hotel-palme-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Via IV Novembre, 18, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palme-cinque-terre
- **sito:** https://www.hotelpalme.eu/
- **Google Maps:** https://maps.google.com/?cid=2094430925796001968&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palme-cinque-terre.it.html

### 15. Hotel Pasquale
- **id:** `e27fecb1-9b7f-4f51-a7c9-121b25735773`
- **source:** onboarding
- **slug:** `hotel-pasquale-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Via Fegina, 4, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pasquale-cinque-terre
- **sito:** http://www.hotelpasquale.it/
- **Google Maps:** https://maps.google.com/?cid=10366103914981122348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pasquale-cinque-terre.it.html

### 16. Hotel Ristorante Porto Roca
- **id:** `000b011f-2e09-481b-ab61-2b945ed19392`
- **source:** onboarding
- **slug:** `hotel-ristorante-porto-roca-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Via Corone, 1, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-porto-roca-cinque-terre
- **sito:** http://www.portoroca.it/
- **Google Maps:** https://maps.google.com/?cid=16385062975835928559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-porto-roca-cinque-terre.it.html

### 17. Hotel Souvenir
- **id:** `8af4d720-aa04-4e8f-9eb8-304bb69417ab`
- **source:** onboarding
- **slug:** `hotel-souvenir-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Via Vincenzo Gioberti, 24, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-souvenir-cinque-terre
- **sito:** https://www.hotelsouvenirmonterosso.it/
- **Google Maps:** https://maps.google.com/?cid=7431220005051075462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-souvenir-cinque-terre.it.html

### 18. La Cabana Rooms
- **id:** `517d5cea-9363-4cc8-8524-c135f9ceffa5`
- **source:** onboarding
- **slug:** `la-cabana-rooms-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Loc. La Cabana, 2, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cabana-rooms-cinque-terre
- **sito:** https://www.lacabanacinqueterre.com/
- **Google Maps:** https://maps.google.com/?cid=3223865377027213813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cabana-rooms-cinque-terre.it.html

### 19. Villino Wanda
- **id:** `82f20e92-1fdd-4eb3-b33f-93a400f24a2e`
- **source:** onboarding
- **slug:** `villino-wanda-cinque-terre`
- **città:** Cinque Terre
- **indirizzo:** Via IV Novembre, 72, 19016 Monterosso al Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villino-wanda-cinque-terre
- **sito:** https://www.villinowanda.it/
- **Google Maps:** https://maps.google.com/?cid=3982790303474478749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villino-wanda-cinque-terre.it.html

### 20. B&B la libellula
- **id:** `694a6012-52d2-4ba0-8f59-7965e6f44334`
- **source:** onboarding
- **slug:** `b-b-la-libellula-cintano`
- **città:** Cintano
- **indirizzo:** Via Santuario, 10, 10080 Cintano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-libellula-cintano
- **sito:** https://www.lalibellulabb.it/
- **Google Maps:** https://maps.google.com/?cid=15873582274915619503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-libellula-cintano.it.html

### 21. Hôtellerie Valle Sacra B&B Centro benessere e spa
- **id:** `baf540fd-659a-4bdd-b9b2-f0b5925b9c97`
- **source:** onboarding
- **slug:** `hotellerie-valle-sacra-b-b-centro-benessere-e-sp-cintano`
- **città:** Cintano
- **indirizzo:** Via Prato Domenica, 3, 10080 Cintano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotellerie-valle-sacra-b-b-centro-benessere-e-sp-cintano
- **sito:** https://www.hotellerievallesacra.it/
- **Google Maps:** https://maps.google.com/?cid=10503656599695686156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotellerie-valle-sacra-b-b-centro-benessere-e-sp-cintano.it.html

### 22. Il Vecchio Comune B&B
- **id:** `24f2c22a-fcfd-4b85-beef-ffec279f6efb`
- **source:** onboarding
- **slug:** `il-vecchio-comune-b-b-cintano`
- **città:** Cintano
- **indirizzo:** Via Chiuminatto, 14, 10080 Cintano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vecchio-comune-b-b-cintano
- **sito:** http://www.ilvecchiocomune.it/
- **Google Maps:** https://maps.google.com/?cid=10211870042697808771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vecchio-comune-b-b-cintano.it.html

### 23. B&B Contarine
- **id:** `5428f525-ba28-48b7-9107-fec4f418b8dd`
- **source:** onboarding
- **slug:** `b-b-contarine-campiglia-dei-berici`
- **città:** Cinto Euganeo
- **indirizzo:** Via Doge Contarini, 9, 35030 Cinto Euganeo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-contarine-campiglia-dei-berici
- **sito:** https://bb-contarine.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=12253200129002763186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-contarine-campiglia-dei-berici.it.html

### 24. Tenuta Gambalonga Residence
- **id:** `62fa9878-304d-4c9d-a886-b7a6acba8039`
- **source:** onboarding
- **slug:** `tenuta-gambalonga-residence-agugliaro`
- **città:** Cinto Euganeo
- **indirizzo:** Via Cavalcaressa, 12, 35030 Cinto Euganeo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-gambalonga-residence-agugliaro
- **sito:** https://residencegambalonga.it/
- **Google Maps:** https://maps.google.com/?cid=2875593171895006548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-gambalonga-residence-agugliaro.it.html

### 25. I Conti della Serva
- **id:** `685bce13-5a3d-44fa-87b5-aa4ae30cb783`
- **source:** onboarding
- **slug:** `i-conti-della-serva-cinzano`
- **città:** Cinzano
- **indirizzo:** Via Regione Aprà, 7, 10090 Cinzano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-conti-della-serva-cinzano
- **sito:** http://www.icontidellaserva.it/
- **Google Maps:** https://maps.google.com/?cid=7875777919555772722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-conti-della-serva-cinzano.it.html

### 26. Da Nonna Pasqualina
- **id:** `174128e8-94ed-4e68-ad02-0835a8c02ec4`
- **source:** onboarding
- **slug:** `da-nonna-pasqualina-ciorlano`
- **città:** Ciorlano
- **indirizzo:** Via Chiesa, 81010 Ciorlano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-nonna-pasqualina-ciorlano
- **sito:** http://da-nonna-pasqualina.com.es/
- **Google Maps:** https://maps.google.com/?cid=11013520118671133655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-nonna-pasqualina-ciorlano.it.html

### 27. Agritur Due Valli
- **id:** `10652ef0-4756-4eeb-a397-c024566c07b1`
- **source:** onboarding
- **slug:** `agritur-due-valli-cis`
- **città:** Cis
- **indirizzo:** Via Plan, 15, 38020 Cis TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-due-valli-cis
- **sito:** http://www.agriturduevalli.it/
- **Google Maps:** https://maps.google.com/?cid=18314099788628532259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-due-valli-cis.it.html

### 28. BeB Mirella
- **id:** `ad12cfac-7a07-4fcd-a7f3-f6c2060e31e6`
- **source:** onboarding
- **slug:** `beb-mirella-cisano-bergamasco`
- **città:** Cisano Bergamasco
- **indirizzo:** Via Don Luigi Palazzolo, n°2, 24034 Cisano Bergamasco BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-mirella-cisano-bergamasco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17998627531320228146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-mirella-cisano-bergamasco.it.html

### 29. Hotel Ristorante Fatur Srl
- **id:** `83786be0-001a-407f-8913-77c6f5d6fb8b`
- **source:** onboarding
- **slug:** `hotel-ristorante-fatur-srl-airuno`
- **città:** Cisano Bergamasco
- **indirizzo:** Via Roma, 2, 24034 Cisano Bergamasco BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-fatur-srl-airuno
- **sito:** http://www.fatur.it/
- **Google Maps:** https://maps.google.com/?cid=979233174801772556&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-fatur-srl-airuno.it.html

### 30. La Paladina Foresteria Lombarda
- **id:** `c5e3ea4e-7876-4b95-90e6-930dab0bb995`
- **source:** onboarding
- **slug:** `la-paladina-foresteria-lombarda-cisano-bergamasco`
- **città:** Cisano Bergamasco
- **indirizzo:** Via Molino Sotto il Castello, 5, 24034 Cisano Bergamasco BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-paladina-foresteria-lombarda-cisano-bergamasco
- **sito:** https://www.foresterialapaladina.it/
- **Google Maps:** https://maps.google.com/?cid=10014419697042179689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-paladina-foresteria-lombarda-cisano-bergamasco.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

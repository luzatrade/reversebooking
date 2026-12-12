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

## Batch 530 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Il Falchetto
- **id:** `30bf8097-fb0d-47f2-8a04-f50159bc333b`
- **source:** onboarding
- **slug:** `hotel-il-falchetto-pontedera`
- **città:** Pontedera
- **indirizzo:** Piazza Caduti Divisione Acqui Cefalonia Corfù, 3, 56025 Pontedera PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-falchetto-pontedera
- **sito:** http://www.hotelfalchetto.it/
- **Google Maps:** https://maps.google.com/?cid=6439226008294396949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-falchetto-pontedera.it.html

### 2. Hotel la Pace Pontedera
- **id:** `66f6d616-1f14-4f43-8fbc-34889856f7ed`
- **source:** onboarding
- **slug:** `hotel-la-pace-pontedera-pontedera`
- **città:** Pontedera
- **indirizzo:** Via Belfiore, 4, 56025 Pontedera PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-pace-pontedera-pontedera
- **sito:** http://www.albergolapacepontedera.it/
- **Google Maps:** https://maps.google.com/?cid=11784125423543475135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-pace-pontedera-pontedera.it.html

### 3. Il Chiesino camere monolocali
- **id:** `e3c1b4f8-4c89-4d31-80c4-b20432f1078f`
- **source:** onboarding
- **slug:** `il-chiesino-camere-monolocali-pontedera`
- **città:** Pontedera
- **indirizzo:** Via Salvo D'Acquisto, 38i, 56025 Pontedera PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-chiesino-camere-monolocali-pontedera
- **sito:** http://www.ilchiesino.it/
- **Google Maps:** https://maps.google.com/?cid=4382198456927722363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-chiesino-camere-monolocali-pontedera.it.html

### 4. Stanza Bellaria
- **id:** `b7adbbb0-55d0-4992-b2c5-edae466cb217`
- **source:** onboarding
- **slug:** `stanza-bellaria-pontedera`
- **città:** Pontedera
- **indirizzo:** Via U. della Bianca, 16, 56025 Pontedera PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stanza-bellaria-pontedera
- **sito:** https://stanza-bellaria.bb-floridiataormina.com/
- **Google Maps:** https://maps.google.com/?cid=7930510537595270482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stanza-bellaria-pontedera.it.html

### 5. Agriturismo Borgo Cerquelle
- **id:** `e1644a43-57b0-4a63-98be-b0d5499efa9d`
- **source:** onboarding
- **slug:** `agriturismo-borgo-cerquelle-pontelandolfo`
- **città:** Pontelandolfo
- **indirizzo:** C.da Cerquelle, 166, 82027 Pontelandolfo BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-cerquelle-pontelandolfo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3775954449388249440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-cerquelle-pontelandolfo.it.html

### 6. B&B Al Castello
- **id:** `74020f80-8075-43d1-a482-c1ed6604350e`
- **source:** onboarding
- **slug:** `b-b-al-castello-pontelandolfo`
- **città:** Pontelandolfo
- **indirizzo:** Corso Vittorio Emanuele, 6, 82027 Pontelandolfo BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-castello-pontelandolfo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15825174018061449510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-castello-pontelandolfo.it.html

### 7. B&B Villa Cristina
- **id:** `ee281fdc-75fd-4f84-8740-5777ddce6b47`
- **source:** onboarding
- **slug:** `b-b-villa-cristina-pontelatone`
- **città:** Pontelatone
- **indirizzo:** Strada provinciale 107 II, n 68 B, 81040 Pontelatone CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-cristina-pontelatone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8200911028738733403&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-cristina-pontelatone.it.html

### 8. Country House Campofiore
- **id:** `b796841c-6e27-490a-a5eb-5144ac52260a`
- **source:** onboarding
- **slug:** `country-house-campofiore-pontelongo`
- **città:** Pontelongo
- **indirizzo:** Via Isola di, Via Isola Terranova, 60, 35029 Pontelongo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-campofiore-pontelongo
- **sito:** http://www.campofiore.eu/
- **Google Maps:** https://maps.google.com/?cid=3084450973676556253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-campofiore-pontelongo.it.html

### 9. Hotel Trieste
- **id:** `4ac83979-722e-438f-8bf6-f647c171e6e1`
- **source:** onboarding
- **slug:** `hotel-trieste-pontelongo`
- **città:** Pontelongo
- **indirizzo:** Via Roma, 24, 35029 Pontelongo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-trieste-pontelongo
- **sito:** https://hoteltriestepontelongo.top/
- **Google Maps:** https://maps.google.com/?cid=13629818315392539943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-trieste-pontelongo.it.html

### 10. Hotel Business Ristopub
- **id:** `e0331a97-f518-4abd-8d60-d832e1eeab2c`
- **source:** onboarding
- **slug:** `hotel-business-ristopub-pontenure`
- **città:** Pontenure
- **indirizzo:** Piazza Tre Martiri, 9/10, 29010 Pontenure PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-business-ristopub-pontenure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16543485647512633454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-business-ristopub-pontenure.it.html

### 11. Villa Costanza Hotel & Gourmet Restaurant
- **id:** `104c1639-ead8-4dc9-b95f-1885bcd52357`
- **source:** onboarding
- **slug:** `villa-costanza-hotel-gourmet-restaurant-pontenure`
- **città:** Pontenure
- **indirizzo:** Strada Ponteriglio, 27, 29010 Pontenure PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-costanza-hotel-gourmet-restaurant-pontenure
- **sito:** https://www.villacostanzahotel.it/
- **Google Maps:** https://maps.google.com/?cid=15428282716845861810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-costanza-hotel-gourmet-restaurant-pontenure.it.html

### 12. Agriturismo L'Incanto
- **id:** `2804401a-833c-4d18-b567-02c59c958026`
- **source:** onboarding
- **slug:** `agriturismo-l-incanto-ponteranica`
- **città:** Ponteranica
- **indirizzo:** Via Castello, 79/a, 24010 Ponteranica BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-incanto-ponteranica
- **sito:** https://agriturismolincanto.it/
- **Google Maps:** https://maps.google.com/?cid=12131866033099730351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-incanto-ponteranica.it.html

### 13. B & B Ametista Bergamo
- **id:** `925ada00-ba1c-4d6c-b54a-b065afd154ba`
- **source:** onboarding
- **slug:** `b-b-ametista-bergamo-ponteranica`
- **città:** Ponteranica
- **indirizzo:** Via IV Novembre, 54, 24010 Ponteranica BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ametista-bergamo-ponteranica
- **sito:** http://www.ametistabergamo.com/
- **Google Maps:** https://maps.google.com/?cid=8135246329482390430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ametista-bergamo-ponteranica.it.html

### 14. Albergo Dell'angelo
- **id:** `6e47cce4-601d-43fa-b35a-ab072c3a14c7`
- **source:** onboarding
- **slug:** `albergo-dell-angelo-pontevico`
- **città:** Pontevico
- **indirizzo:** Via Guglielmo Marconi, 7, 25026 Pontevico BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dell-angelo-pontevico
- **sito:** http://www.trattoriadellangelo.com/
- **Google Maps:** https://maps.google.com/?cid=4680906574441111831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dell-angelo-pontevico.it.html

### 15. Hotel Al Veliero
- **id:** `344325b7-4ad9-420c-b77a-92e2989869c3`
- **source:** onboarding
- **slug:** `hotel-al-veliero-pontevico`
- **città:** Pontevico
- **indirizzo:** Via Vincenzo Foppa, 27, 25026 Pontevico BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-veliero-pontevico
- **sito:** https://www.alvelieropontevico.com/it/?utm_source=GoogleMyBusiness&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=7704321756565400743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-veliero-pontevico.it.html

### 16. Polisena L'Altro Agriturismo
- **id:** `fe075a96-7028-4c1d-a6e2-ed768a233720`
- **source:** onboarding
- **slug:** `polisena-l-altro-agriturismo-pontida`
- **città:** Pontida
- **indirizzo:** via Ca' di Maggio, 333, 24030 Pontida BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/polisena-l-altro-agriturismo-pontida
- **sito:** https://www.agriturismopolisena.it/
- **Google Maps:** https://maps.google.com/?cid=14653867472977762732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/polisena-l-altro-agriturismo-pontida.it.html

### 17. Ristorante e Residence La Marina
- **id:** `68dacde4-e68c-4ce4-9911-b752cd21cd25`
- **source:** onboarding
- **slug:** `ristorante-e-residence-la-marina-pontida`
- **città:** Pontida
- **indirizzo:** Via Don A. Bonanomi, 283, 24030 Pontida BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-e-residence-la-marina-pontida
- **sito:** https://www.lamarinaresort.it/
- **Google Maps:** https://maps.google.com/?cid=6047603117263637676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-e-residence-la-marina-pontida.it.html

### 18. Spicchio di Luna
- **id:** `04a9dcf4-8ea5-4bfe-8dec-3f8bff6982be`
- **source:** onboarding
- **slug:** `spicchio-di-luna-pontinia`
- **città:** Pontinia
- **indirizzo:** Via Alessandro Manzoni, 14, 04014 Pontinia LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/spicchio-di-luna-pontinia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17944524712053891795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/spicchio-di-luna-pontinia.it.html

### 19. B&B da Girometta
- **id:** `acca60df-4742-4070-a9c0-271e401df85a`
- **source:** onboarding
- **slug:** `b-b-da-girometta-pontirolo-nuovo`
- **città:** Pontirolo Nuovo
- **indirizzo:** In fondo al cortile, Via G. Pascoli, 38, 24040 Pontirolo Nuovo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-girometta-pontirolo-nuovo
- **sito:** https://bb-da-girometta.italydreams.top/
- **Google Maps:** https://maps.google.com/?cid=6842092978167505125&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-girometta-pontirolo-nuovo.it.html

### 20. Agriturismo Costa d'Orsola
- **id:** `f01158ec-f546-4a98-b331-981637c62b08`
- **source:** onboarding
- **slug:** `agriturismo-costa-d-orsola-albareto`
- **città:** Pontremoli
- **indirizzo:** Località Orsola, 54027, 54027 Pontremoli MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-costa-d-orsola-albareto
- **sito:** http://www.costadorsola.it/
- **Google Maps:** https://maps.google.com/?cid=16311719175633540290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-costa-d-orsola-albareto.it.html

### 21. Az. Agr. Il Paradiso - agriturismo
- **id:** `b719ae40-6a50-4df6-a071-e6d8659bd92d`
- **source:** onboarding
- **slug:** `az-agr-il-paradiso-agriturismo-berceto`
- **città:** Pontremoli
- **indirizzo:** Via Borgo Vecchio, 54027 Pontremoli MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/az-agr-il-paradiso-agriturismo-berceto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1729719874457002357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/az-agr-il-paradiso-agriturismo-berceto.it.html

### 22. B&b Casa Florida
- **id:** `cadc4000-f128-4ce3-9935-84d083b69097`
- **source:** onboarding
- **slug:** `b-b-casa-florida-berceto`
- **città:** Pontremoli
- **indirizzo:** Via poderi, 35, 54027 Pontremoli MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-florida-berceto
- **sito:** https://casafloridablog.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=11135552629954473428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-florida-berceto.it.html

### 23. Ca' del Moro Resort
- **id:** `3a7c8624-205b-46a2-bd1f-d4b9770e9840`
- **source:** onboarding
- **slug:** `ca-del-moro-resort-berceto`
- **città:** Pontremoli
- **indirizzo:** Via Giovanni Bellotti, 2, 54027 Pontremoli MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-del-moro-resort-berceto
- **sito:** https://www.cadelmororesort.it/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=14998557573489093972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-del-moro-resort-berceto.it.html

### 24. La Casa del Sarto - FedericoFarm
- **id:** `f2bb80af-8456-49f5-b8b8-9bff11214a08`
- **source:** onboarding
- **slug:** `la-casa-del-sarto-federicofarm-albareto`
- **città:** Pontremoli
- **indirizzo:** Località Grondola Strada Provinciale del Brattello km 8, 54027 Pontremoli MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-sarto-federicofarm-albareto
- **sito:** http://www.federicofarm.com/
- **Google Maps:** https://maps.google.com/?cid=2577671206484196233&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-sarto-federicofarm-albareto.it.html

### 25. Agriturismo le Mandriacce
- **id:** `fb50c164-8697-48fa-94d0-87388f11c89f`
- **source:** onboarding
- **slug:** `agriturismo-le-mandriacce-casperia`
- **città:** Ponzano Romano
- **indirizzo:** Via Piana, 11, 00060 Ponzano Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-mandriacce-casperia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10153312403077433379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-mandriacce-casperia.it.html

### 26. Agriturismo Monterone
- **id:** `0bfe8910-d91d-48a0-9fa1-55bb0c6afcab`
- **source:** onboarding
- **slug:** `agriturismo-monterone-cantalupo-in-sabina`
- **città:** Ponzano Romano
- **indirizzo:** Contrada Monterone, 00060 Ponzano Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-monterone-cantalupo-in-sabina
- **sito:** http://www.agriturismomonterone.it/
- **Google Maps:** https://maps.google.com/?cid=16526839947877649772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-monterone-cantalupo-in-sabina.it.html

### 27. Agriturismo Le Piagge - Via dei Cascinali, 257 - 15010 PONZONE AL
- **id:** `7c174dfe-691e-4ccb-bca5-a477c7c1869e`
- **source:** onboarding
- **slug:** `agriturismo-le-piagge-via-dei-cascinali-257-1501-ponzone`
- **città:** Ponzone
- **indirizzo:** Via Cascinali, 257, 15010 Ponzone AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-piagge-via-dei-cascinali-257-1501-ponzone
- **sito:** http://www.agriturismo-lepiagge.com/
- **Google Maps:** https://maps.google.com/?cid=2356126022917015417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-piagge-via-dei-cascinali-257-1501-ponzone.it.html

### 28. B&B La Civetta
- **id:** `8220d4ee-dce2-439e-9000-98c3ecd23010`
- **source:** onboarding
- **slug:** `b-b-la-civetta-ponzone`
- **città:** Ponzone
- **indirizzo:** Via Cascinali, 209, 15010 Ponzone AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-civetta-ponzone
- **sito:** http://www.bblacivetta.com/
- **Google Maps:** https://maps.google.com/?cid=9074846013807845005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-civetta-ponzone.it.html

### 29. La Casa dei Pensanti
- **id:** `8cfde6f2-70f9-4aa1-bdc9-336f5ef9fde3`
- **source:** onboarding
- **slug:** `la-casa-dei-pensanti-ponzone`
- **città:** Ponzone
- **indirizzo:** Str. Valle Berrino, 237, 15010 Ponzone AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-pensanti-ponzone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3394422677580284376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-pensanti-ponzone.it.html

### 30. Albergo San Lorenzo
- **id:** `f7f116cb-08a1-49bf-9cca-529ea4089594`
- **source:** onboarding
- **slug:** `albergo-san-lorenzo-poppi`
- **città:** Poppi
- **indirizzo:** Piazza Jacopo Bordoni, 2, 52014 Poppi AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-san-lorenzo-poppi
- **sito:** http://www.sanlorenzopoppi.com/
- **Google Maps:** https://maps.google.com/?cid=16702711520979273722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-san-lorenzo-poppi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

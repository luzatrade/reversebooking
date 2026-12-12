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

## Batch 415 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Da Concettina
- **id:** `3a972b3b-6fc4-43ba-a733-f997ff5f081e`
- **source:** onboarding
- **slug:** `da-concettina-gratteri`
- **città:** Gratteri
- **indirizzo:** Salita Orologio, 6, 90010 Gratteri PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-concettina-gratteri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9543281725231617584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-concettina-gratteri.it.html

### 2. Wundergarten Dimora dei frati
- **id:** `41841680-170d-42a4-929d-8ef967472496`
- **source:** onboarding
- **slug:** `wundergarten-dimora-dei-frati-gratteri`
- **città:** Gratteri
- **indirizzo:** Via Borgognone, 22, 90010 Gratteri PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wundergarten-dimora-dei-frati-gratteri
- **sito:** http://www.wundergarten.it/
- **Google Maps:** https://maps.google.com/?cid=18433453938223541948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wundergarten-dimora-dei-frati-gratteri.it.html

### 3. Yamabushi Bed & Breakfast
- **id:** `44aa5735-abc3-4f66-a36b-40a3f6e41d31`
- **source:** onboarding
- **slug:** `yamabushi-bed-breakfast-gravere`
- **città:** Gravere
- **indirizzo:** Via Cresta Fiorita, 10, 10050 Gravere TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/yamabushi-bed-breakfast-gravere
- **sito:** http://yamabushibedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=11838047434501409411&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/yamabushi-bed-breakfast-gravere.it.html

### 4. Lilelo - Little Leisure Lodge
- **id:** `02da8dca-7b29-491b-92e3-932bb464d07f`
- **source:** onboarding
- **slug:** `lilelo-little-leisure-lodge-camino`
- **città:** Grazzano Badoglio
- **indirizzo:** Viale Pininfarina, 40, 14035 Grazzano Badoglio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lilelo-little-leisure-lodge-camino
- **sito:** https://www.lilelo.it/
- **Google Maps:** https://maps.google.com/?cid=4863002084355743685&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lilelo-little-leisure-lodge-camino.it.html

### 5. Relais di Tenuta Santa Caterina
- **id:** `b0ca86b3-fa67-4c66-9244-68765ae60a72`
- **source:** onboarding
- **slug:** `relais-di-tenuta-santa-caterina-grazzano-badoglio`
- **città:** Grazzano Badoglio
- **indirizzo:** Via Guglielmo Marconi, 23, 14035 Grazzano Badoglio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-di-tenuta-santa-caterina-grazzano-badoglio
- **sito:** https://www.tenuta-santa-caterina.it/it/relais
- **Google Maps:** https://maps.google.com/?cid=9995697610291339509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-di-tenuta-santa-caterina-grazzano-badoglio.it.html

### 6. Agriturismo Malvista Gremiasco
- **id:** `53be9efe-f19c-4c8a-bc14-604c9dd5a46f`
- **source:** onboarding
- **slug:** `agriturismo-malvista-gremiasco-bagnaria`
- **città:** Gremiasco
- **indirizzo:** Cascina Malvista 1, 15056 Gremiasco AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-malvista-gremiasco-bagnaria
- **sito:** http://www.agriturismomalvista.it/
- **Google Maps:** https://maps.google.com/?cid=11520536247472896291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-malvista-gremiasco-bagnaria.it.html

### 7. Chacaril • Albergo • Ristorante
- **id:** `fd2e14fa-8691-410b-817b-97e9eb766a80`
- **source:** onboarding
- **slug:** `chacaril-albergo-ristorante-gressan`
- **città:** Gressan
- **indirizzo:** Frazione Pila, 8, 11020 Gressan AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chacaril-albergo-ristorante-gressan
- **sito:** http://www.chacaril.com/
- **Google Maps:** https://maps.google.com/?cid=2100448104180077546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chacaril-albergo-ristorante-gressan.it.html

### 8. Hotel Printemps
- **id:** `28d8281c-3c04-42c7-903b-6fe2ef537ead`
- **source:** onboarding
- **slug:** `hotel-printemps-gressan`
- **città:** Gressan
- **indirizzo:** Frazione Pila, 92, 11020 Gressan AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-printemps-gressan
- **sito:** https://lakesit.cyou/printemps-place-xaduki
- **Google Maps:** https://maps.google.com/?cid=2332398022830002752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-printemps-gressan.it.html

### 9. B&B Villa Carolina
- **id:** `9c96383a-346f-4c9d-ad34-05c7c2159d17`
- **source:** onboarding
- **slug:** `b-b-villa-carolina-aicurzio`
- **città:** Grezzago
- **indirizzo:** Via Europa, 2, 20056 Grezzago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-carolina-aicurzio
- **sito:** https://bebvillacarolina.wixsite.com/villa-carolina
- **Google Maps:** https://maps.google.com/?cid=13689286612890457555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-carolina-aicurzio.it.html

### 10. Bed And Breakfast Gemma
- **id:** `5991e162-e46c-42bb-a8a8-976b8b036882`
- **source:** onboarding
- **slug:** `bed-and-breakfast-gemma-grezzana`
- **città:** Grezzana
- **indirizzo:** V. Catena, 5, 37023 Grezzana VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-gemma-grezzana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4605515977157641370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-gemma-grezzana.it.html

### 11. Bed and Breakfast Casa Pini
- **id:** `1215d818-bd4c-4f09-b3f5-6b930b12e409`
- **source:** onboarding
- **slug:** `bed-and-breakfast-casa-pini-griante`
- **città:** Griante
- **indirizzo:** Via Brentano, 12 F, 22011 Griante CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-casa-pini-griante
- **sito:** http://www.casapini.com/
- **Google Maps:** https://maps.google.com/?cid=2850754512554671819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-casa-pini-griante.it.html

### 12. Albergo Aurora
- **id:** `60d042a2-6e4e-4d21-b636-f7b633d83b5a`
- **source:** onboarding
- **slug:** `albergo-aurora-grignasco`
- **città:** Grignasco
- **indirizzo:** Via IV Novembre, 8, 28075 Grignasco NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-aurora-grignasco
- **sito:** http://www.albergoaurora.biz/
- **Google Maps:** https://maps.google.com/?cid=14782444306410983066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-aurora-grignasco.it.html

### 13. B&B Le Coccinelle Grignasco
- **id:** `20273583-cd7e-475e-9f45-ff7328612ffc`
- **source:** onboarding
- **slug:** `b-b-le-coccinelle-grignasco-grignasco`
- **città:** Grignasco
- **indirizzo:** Via Alessandro Volta, 47, 28075 Grignasco NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-coccinelle-grignasco-grignasco
- **sito:** http://lecoccinellegrignasco.it/
- **Google Maps:** https://maps.google.com/?cid=9045627402876586382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-coccinelle-grignasco-grignasco.it.html

### 14. Borgo Antico B&B
- **id:** `dd18c3e3-e934-49d0-a536-a9f1720af012`
- **source:** onboarding
- **slug:** `borgo-antico-b-b-grimaldi`
- **città:** Grimaldi
- **indirizzo:** via 4 novembre n. 27 piano primo, 87034 Grimaldi CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-antico-b-b-grimaldi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17584660130455030537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-antico-b-b-grimaldi.it.html

### 15. Georgerock
- **id:** `da48c263-51a0-414f-9071-28512a0431c5`
- **source:** onboarding
- **slug:** `georgerock-grimaldi`
- **città:** Grimaldi
- **indirizzo:** via pietragiorgi, 8, 87034 Grimaldi CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/georgerock-grimaldi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8818166690948806770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/georgerock-grimaldi.it.html

### 16. Eco Ostello - Grisolia (Parco del Pollino)
- **id:** `67006d8c-2219-46bf-9205-5d02c82b5920`
- **source:** onboarding
- **slug:** `eco-ostello-grisolia-parco-del-pollino-grisolia`
- **città:** Grisolia
- **indirizzo:** Via Annunziata, 87020 Grisolia CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eco-ostello-grisolia-parco-del-pollino-grisolia
- **sito:** https://www.ostelliaccoglienti.it/Territori/ecostello/
- **Google Maps:** https://maps.google.com/?cid=10128301730586177159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eco-ostello-grisolia-parco-del-pollino-grisolia.it.html

### 17. Hotel Il Crinale
- **id:** `8faaae85-2a1d-4821-968c-bb34cf9b152f`
- **source:** onboarding
- **slug:** `hotel-il-crinale-grizzana-morandi`
- **città:** Grizzana Morandi
- **indirizzo:** Via Pietrafitta, 28, 40030 Grizzana Morandi BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-crinale-grizzana-morandi
- **sito:** http://www.ilcrinalehotel.com/
- **Google Maps:** https://maps.google.com/?cid=2049568573112688954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-crinale-grizzana-morandi.it.html

### 18. Cascina Ciosse
- **id:** `a1be56e5-fdd1-47b0-8c1a-8e9758139a4b`
- **source:** onboarding
- **slug:** `cascina-ciosse-grognardo`
- **città:** Grognardo
- **indirizzo:** Località Ciosse, 1, 15010 Grognardo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-ciosse-grognardo
- **sito:** http://www.cascinaciosse.it/
- **Google Maps:** https://maps.google.com/?cid=7471564443182544868&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-ciosse-grognardo.it.html

### 19. Hotel Spiazzi
- **id:** `a89595ba-cf33-4b02-9210-1510b6fa2db0`
- **source:** onboarding
- **slug:** `hotel-spiazzi-gromo`
- **città:** Gromo
- **indirizzo:** Piazzale Avert, 1, 24020 Gromo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-spiazzi-gromo
- **sito:** https://www.hotelspiazzi.it/
- **Google Maps:** https://maps.google.com/?cid=2127822287580805569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-spiazzi-gromo.it.html

### 20. Locanda del Cacciatore
- **id:** `11c71db3-4a3c-4cf8-bcd6-6056de444aaa`
- **source:** onboarding
- **slug:** `locanda-del-cacciatore-gromo`
- **città:** Gromo
- **indirizzo:** Via Roma, 9, 24020 Gromo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-cacciatore-gromo
- **sito:** http://www.locandadelcacciatore.it/
- **Google Maps:** https://maps.google.com/?cid=7225795232444541219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-cacciatore-gromo.it.html

### 21. Cascina Formighezzo
- **id:** `22a0fca5-1b1e-4f35-a9b9-0f4e7d557e88`
- **source:** onboarding
- **slug:** `cascina-formighezzo-grondona`
- **città:** Grondona
- **indirizzo:** Località Formighezzo, 5, 15060 Grondona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-formighezzo-grondona
- **sito:** http://www.cascinaformighezzo.it/
- **Google Maps:** https://maps.google.com/?cid=11109107128632789677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-formighezzo-grondona.it.html

### 22. Locanda Del Daino #casadicaccia
- **id:** `4ad33555-aefc-4d62-abbe-d5edb5691b7f`
- **source:** onboarding
- **slug:** `locanda-del-daino-casadicaccia-grondona`
- **città:** Grondona
- **indirizzo:** Via Oratorio, 33, 15060 Grondona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-daino-casadicaccia-grondona
- **sito:** http://locandadeldaino.com/
- **Google Maps:** https://maps.google.com/?cid=4709331442911578494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-daino-casadicaccia-grondona.it.html

### 23. B&B Mirabilia
- **id:** `dcfecb08-6c5d-4119-96e2-c8508e276460`
- **source:** onboarding
- **slug:** `b-b-mirabilia-grone`
- **città:** Grone
- **indirizzo:** Via S. Fermo, 28, 24060 Grone BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mirabilia-grone
- **sito:** http://www.bbmirabilia.it/
- **Google Maps:** https://maps.google.com/?cid=1765462733937462309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mirabilia-grone.it.html

### 24. Narciso Home
- **id:** `46b8faf7-4dc5-4f79-9e4c-8eff73755865`
- **source:** onboarding
- **slug:** `narciso-home-grone`
- **città:** Grone
- **indirizzo:** Via dei Narcisi, 10, 24060 Grone BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/narciso-home-grone
- **sito:** https://narciso-home.it/
- **Google Maps:** https://maps.google.com/?cid=3820032760716181351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/narciso-home-grone.it.html

### 25. Agriturismo Cascina San Carlo
- **id:** `d77aa3a7-8425-43e4-afbc-d4c94663d2ed`
- **source:** onboarding
- **slug:** `agriturismo-cascina-san-carlo-gropello-cairoli`
- **città:** Gropello Cairoli
- **indirizzo:** 527F+X2 Cascina San Carlo Loc. S. Spirito, Cascina Santo Spirito, 27027 Gropello Cairoli PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-san-carlo-gropello-cairoli
- **sito:** https://agriturismocascinasancarlo.com/
- **Google Maps:** https://maps.google.com/?cid=7632866819102058454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-san-carlo-gropello-cairoli.it.html

### 26. Corte Cairoli B&B
- **id:** `d4d25295-e196-4537-ae4e-2c3a508049aa`
- **source:** onboarding
- **slug:** `corte-cairoli-b-b-gropello-cairoli`
- **città:** Gropello Cairoli
- **indirizzo:** Via Cairoli, 13, 27027 Gropello Cairoli PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-cairoli-b-b-gropello-cairoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15734131924529446924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-cairoli-b-b-gropello-cairoli.it.html

### 27. Hotel Motel Flower
- **id:** `0cdd48c0-121b-46f1-8a9a-2492a00cf262`
- **source:** onboarding
- **slug:** `hotel-motel-flower-gropello-cairoli`
- **città:** Gropello Cairoli
- **indirizzo:** Via Lecco, 14, 27027 Gropello Cairoli PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-flower-gropello-cairoli
- **sito:** http://www.hotelmotelflower.it/
- **Google Maps:** https://maps.google.com/?cid=16948147817711262530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-flower-gropello-cairoli.it.html

### 28. Villa Cantoni
- **id:** `dadf805c-2a83-4b21-972e-89eda1fa2294`
- **source:** onboarding
- **slug:** `villa-cantoni-gropello-cairoli`
- **città:** Gropello Cairoli
- **indirizzo:** V. della Libertà, 110, 27027 Gropello Cairoli PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cantoni-gropello-cairoli
- **sito:** http://www.villacantoni.it/
- **Google Maps:** https://maps.google.com/?cid=10286547709381741621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cantoni-gropello-cairoli.it.html

### 29. Albergo Pialpetta
- **id:** `1f9b337a-a7c3-490b-b82f-b6e88fca2254`
- **source:** onboarding
- **slug:** `albergo-pialpetta-groscavallo`
- **città:** Groscavallo
- **indirizzo:** Piazza San Lorenzo, 1, 10070 Groscavallo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-pialpetta-groscavallo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15467337054644161804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-pialpetta-groscavallo.it.html

### 30. HOTEL ALBERGO LEA
- **id:** `f77a3dc1-f8ce-4e8b-9e27-128407d58d3f`
- **source:** onboarding
- **slug:** `hotel-albergo-lea-grosseto`
- **città:** Grosseto
- **indirizzo:** Via Batignanese, 113, 58100 Grosseto GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-lea-grosseto
- **sito:** http://www.albergolea.it/
- **Google Maps:** https://maps.google.com/?cid=15197659572734283194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-lea-grosseto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

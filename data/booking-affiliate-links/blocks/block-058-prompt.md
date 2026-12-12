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

## Batch 058 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. LVRESIDENCE
- **id:** `09ed2142-99fd-4fe5-910f-b8bde9751dfb`
- **source:** onboarding
- **slug:** `lvresidence-amaroni`
- **città:** Amaroni
- **indirizzo:** Viale Nausicaa, 21, 88021 Roccelletta CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lvresidence-amaroni
- **sito:** https://www.lvresidence.com/contatti
- **Google Maps:** https://maps.google.com/?cid=8361198785351342388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lvresidence-amaroni.it.html

### 2. Rada Siri Hotel
- **id:** `88343718-77ae-472e-9128-93a785f719e1`
- **source:** onboarding
- **slug:** `rada-siri-hotel-amaroni`
- **città:** Amaroni
- **indirizzo:** Via Nazionale, 249, 88060 Montepaone Lido CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rada-siri-hotel-amaroni
- **sito:** http://www.radasiri.it/
- **Google Maps:** https://maps.google.com/?cid=13607416425217711756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rada-siri-hotel-amaroni.it.html

### 3. Bed and Breakfast La Coccinella
- **id:** `319ad5f5-6c48-4193-8d25-3b221979d905`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-coccinella-amaseno`
- **città:** Amaseno
- **indirizzo:** Località Spinetti, 18, 03021 Amaseno FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-coccinella-amaseno
- **sito:** https://bed-and-breakfast-la-coccinella.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=12167411203249711753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-coccinella-amaseno.it.html

### 4. Medievalia
- **id:** `23c96f4d-1ed4-4725-a1e6-450c21b3c862`
- **source:** onboarding
- **slug:** `medievalia-amaseno`
- **città:** Amaseno
- **indirizzo:** Piazza Castello, 03021 Amaseno FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/medievalia-amaseno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11088934642061791198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/medievalia-amaseno.it.html

### 5. b&b amato
- **id:** `83e6fae4-2012-416e-9e24-c6923c445886`
- **source:** onboarding
- **slug:** `b-b-amato-amato`
- **città:** Amato
- **indirizzo:** Corso A. Mauro, 3, 88040 Amato CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-amato-amato
- **sito:** https://bbamato.top/
- **Google Maps:** https://maps.google.com/?cid=10885288174727397210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-amato-amato.it.html

### 6. Polifunzionale Germaneto
- **id:** `4a6595d0-1a41-4e0b-8972-8dcb12d02d59`
- **source:** onboarding
- **slug:** `polifunzionale-germaneto-amato`
- **città:** Amato
- **indirizzo:** Contrada Difesa, Via Ravenna, 7, 88050 Caraffa di Catanzaro CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/polifunzionale-germaneto-amato
- **sito:** http://www.grandhotelcatanzaro.it/
- **Google Maps:** https://maps.google.com/?cid=17870732598257345364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/polifunzionale-germaneto-amato.it.html

### 7. Agricamping Amatrice
- **id:** `360f3349-c557-4f16-8de3-958285f1a27f`
- **source:** onboarding
- **slug:** `agricamping-amatrice-amatrice`
- **città:** Amatrice
- **indirizzo:** Frazione Retrosi, 57, 02012 Retrosi RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agricamping-amatrice-amatrice
- **sito:** http://www.agricamperamatrice.it/
- **Google Maps:** https://maps.google.com/?cid=8175388722206930743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agricamping-amatrice-amatrice.it.html

### 8. Agriturismo Amatrice
- **id:** `d82d0346-0c8a-4f53-92b1-16fdae6fa37a`
- **source:** onboarding
- **slug:** `agriturismo-amatrice-amatrice`
- **città:** Amatrice
- **indirizzo:** Frazione S. Cipriano, 158, 02012 Amatrice RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-amatrice-amatrice
- **sito:** https://www.agriturismoamatrice.com/
- **Google Maps:** https://maps.google.com/?cid=6497575236768283888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-amatrice-amatrice.it.html

### 9. Agriturismo L.D.L Amatrice
- **id:** `776e14a0-31d4-41ea-ad38-df3824c95c23`
- **source:** onboarding
- **slug:** `agriturismo-l-d-l-amatrice-amatrice`
- **città:** Amatrice
- **indirizzo:** Frazione Cornelle Di Sopra, Snc, 02012 Amatrice RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-d-l-amatrice-amatrice
- **sito:** http://www.agriturismoldl.it/
- **Google Maps:** https://maps.google.com/?cid=4387897037973685492&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-d-l-amatrice-amatrice.it.html

### 10. Albergo Diffuso Amatrice
- **id:** `1d35f19b-76d4-4647-a5e1-e682387e5121`
- **source:** onboarding
- **slug:** `albergo-diffuso-amatrice-amatrice`
- **città:** Amatrice
- **indirizzo:** SS260, 35, 02012 Amatrice RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-amatrice-amatrice
- **sito:** http://www.albergodiffusoamatrice.it/
- **Google Maps:** https://maps.google.com/?cid=2299047757013658690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-amatrice-amatrice.it.html

### 11. ALBERGO DIFFUSO BORGO RETROSI di AMATRICE
- **id:** `2df9b0d5-1b2f-4704-8aef-f03784d1c1ac`
- **source:** onboarding
- **slug:** `albergo-diffuso-borgo-retrosi-di-amatrice-amatrice`
- **città:** Amatrice
- **indirizzo:** SP, 20, 02012 Retrosi RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-borgo-retrosi-di-amatrice-amatrice
- **sito:** https://www.amatricealbergodiffusoretrosi.it/
- **Google Maps:** https://maps.google.com/?cid=17482550480154877238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-borgo-retrosi-di-amatrice-amatrice.it.html

### 12. Albergo Ristorante da Tonino
- **id:** `28e19780-fa40-4925-9290-b744845be585`
- **source:** onboarding
- **slug:** `albergo-ristorante-da-tonino-amatrice`
- **città:** Amatrice
- **indirizzo:** Frazione Albaneto, 02016 Albaneto RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-da-tonino-amatrice
- **sito:** http://www.datonino.com/
- **Google Maps:** https://maps.google.com/?cid=12529009975801818858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-da-tonino-amatrice.it.html

### 13. Hotel Bar “da Giovannino”
- **id:** `d9576728-4866-4957-b3c0-3b245a30f674`
- **source:** onboarding
- **slug:** `hotel-bar-da-giovannino-amatrice`
- **città:** Amatrice
- **indirizzo:** Frazione S. Cipriano, 10, 02012 Amatrice RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bar-da-giovannino-amatrice
- **sito:** https://www.albergoristorantedagiovanninoamatrice.com/
- **Google Maps:** https://maps.google.com/?cid=4225263470608128448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bar-da-giovannino-amatrice.it.html

### 14. Hotel Ristorante Il Castagneto
- **id:** `91cf7a1f-7d2d-4bac-974c-0efd46123972`
- **source:** onboarding
- **slug:** `hotel-ristorante-il-castagneto-amatrice`
- **città:** Amatrice
- **indirizzo:** V. del Castagneto, 35, 02012 Amatrice RI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-il-castagneto-amatrice
- **sito:** http://www.hotelilcastagneto.com/
- **Google Maps:** https://maps.google.com/?cid=2400083036587459103&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-il-castagneto-amatrice.it.html

### 15. Al-Colle
- **id:** `11913112-3af5-4c74-b395-dfa3208057aa`
- **source:** onboarding
- **slug:** `al-colle-ambivere`
- **città:** Ambivere
- **indirizzo:** giovanni XXlll, Via Fontanella, 15, 24039 Sotto il Monte Giovanni XXIII BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-colle-ambivere
- **sito:** http://al-colle.it/
- **Google Maps:** https://maps.google.com/?cid=16490657013362372603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-colle-ambivere.it.html

### 16. Bellavista Ristorante Hotel
- **id:** `99eff43a-a289-48ec-a392-bc1db2d2a1fb`
- **source:** onboarding
- **slug:** `bellavista-ristorante-hotel-ambivere`
- **città:** Ambivere
- **indirizzo:** Via Roncola Alta, 1, 24030 Roncola Alta BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellavista-ristorante-hotel-ambivere
- **sito:** https://bellavista-ristorante-hotel.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=4896741485739774472&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellavista-ristorante-hotel-ambivere.it.html

### 17. Albergo Stella Alpina
- **id:** `49dabbbe-3751-4711-93b5-4dbad54421d0`
- **source:** onboarding
- **slug:** `albergo-stella-alpina-amblar-don`
- **città:** Amblar-Don
- **indirizzo:** Via ai Masi, 1, 38011 Amblar TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-stella-alpina-amblar-don
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12553385527218377846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-stella-alpina-amblar-don.it.html

### 18. B&B Claudia
- **id:** `4c3b375a-56fc-40ed-888d-e739e228ccfa`
- **source:** onboarding
- **slug:** `b-b-claudia-amblar-don`
- **città:** Amblar-Don
- **indirizzo:** V. Alla Malga, 18, 38011 Don TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-claudia-amblar-don
- **sito:** https://casadon.net/
- **Google Maps:** https://maps.google.com/?cid=7746291999538721409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-claudia-amblar-don.it.html

### 19. B&B Lupo
- **id:** `fbf9d264-89e1-48c2-acef-7ec2d91e3ca3`
- **source:** onboarding
- **slug:** `b-b-lupo-amblar-don`
- **città:** Amblar-Don
- **indirizzo:** Via Roen, 37, 38011 Amblar-Don TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lupo-amblar-don
- **sito:** http://www.bblupo.it/
- **Google Maps:** https://maps.google.com/?cid=17963805989360479079&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lupo-amblar-don.it.html

### 20. Hotel Lady Maria
- **id:** `11a53ded-5544-4e32-b73f-6ef771850a73`
- **source:** onboarding
- **slug:** `hotel-lady-maria-amblar-don`
- **città:** Amblar-Don
- **indirizzo:** Via Giuseppe Garibaldi, 20, 38013 Fondo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lady-maria-amblar-don
- **sito:** https://www.ladymariahotel.com/it/
- **Google Maps:** https://maps.google.com/?cid=17503201079993454294&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lady-maria-amblar-don.it.html

### 21. Hotel Tannhof
- **id:** `3d0a5d2f-1bdd-4b0b-811c-fe63f1df8661`
- **source:** onboarding
- **slug:** `hotel-tannhof-amblar-don`
- **città:** Amblar-Don
- **indirizzo:** Pianizza di Sopra, 78, 39052 Caldaro BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tannhof-amblar-don
- **sito:** http://www.tannhof.it/
- **Google Maps:** https://maps.google.com/?cid=16900459573153760746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tannhof-amblar-don.it.html

### 22. Hotel Waldheim Wellness & Restaurant
- **id:** `cdee876f-2775-440b-bac7-9ecf2310f01e`
- **source:** onboarding
- **slug:** `hotel-waldheim-wellness-restaurant-amblar-don`
- **città:** Amblar-Don
- **indirizzo:** Bivio di Ruffrè, 1, 38010 Ruffrè-Mendola TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-waldheim-wellness-restaurant-amblar-don
- **sito:** https://www.hotelwaldheim.it/
- **Google Maps:** https://maps.google.com/?cid=1610502061068918331&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-waldheim-wellness-restaurant-amblar-don.it.html

### 23. Panorama Designhotel
- **id:** `71553813-3847-4e23-8924-a1426ef9a5e5`
- **source:** onboarding
- **slug:** `panorama-designhotel-amblar-don`
- **città:** Amblar-Don
- **indirizzo:** Via Penegal, 21, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/panorama-designhotel-amblar-don
- **sito:** http://www.designhotel-panorama.com/
- **Google Maps:** https://maps.google.com/?cid=7802824825764465413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/panorama-designhotel-amblar-don.it.html

### 24. Pension Brunnenhof
- **id:** `def0e94d-80f0-4cdb-a314-e405dc45b64d`
- **source:** onboarding
- **slug:** `pension-brunnenhof-amblar-don`
- **città:** Amblar-Don
- **indirizzo:** Via delle Vigne, 15, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-brunnenhof-amblar-don
- **sito:** http://www.brunnenhof.it/
- **Google Maps:** https://maps.google.com/?cid=12382327978259808593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-brunnenhof-amblar-don.it.html

### 25. Residence Conca Verde
- **id:** `d6f9911f-362d-49b3-8f9f-365e0e9753b3`
- **source:** onboarding
- **slug:** `residence-conca-verde-amblar-don`
- **città:** Amblar-Don
- **indirizzo:** Via Roen, 11, 38011 Amblar TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-conca-verde-amblar-don
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4272436203740888857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-conca-verde-amblar-don.it.html

### 26. Abitatt
- **id:** `c5a46fc4-68f3-470b-9727-95715022e79b`
- **source:** onboarding
- **slug:** `abitatt-ameglia`
- **città:** Ameglia
- **indirizzo:** Via Melara, 29, 54035 Borghetto-melara MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abitatt-ameglia
- **sito:** http://www.abitatt.it/
- **Google Maps:** https://maps.google.com/?cid=6506710644095171828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abitatt-ameglia.it.html

### 27. Ala Bianca
- **id:** `fcbc6080-9389-407a-9583-bb17f5db78f0`
- **source:** onboarding
- **slug:** `ala-bianca-ameglia`
- **città:** Ameglia
- **indirizzo:** Via Camisano, 94, 19031 Ameglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ala-bianca-ameglia
- **sito:** http://www.hotelalabianca.com/
- **Google Maps:** https://maps.google.com/?cid=16503655683774885863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ala-bianca-ameglia.it.html

### 28. Albergo - Ristorante Gori
- **id:** `f8588b36-1676-4a2b-9752-17015f4670f9`
- **source:** onboarding
- **slug:** `albergo-ristorante-gori-ameglia`
- **città:** Ameglia
- **indirizzo:** Via XXV Aprile, 32, 19031 Ameglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-gori-ameglia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16768190324043762732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-gori-ameglia.it.html

### 29. Altera House
- **id:** `893b0910-0146-4488-ae70-5cac200c9bff`
- **source:** onboarding
- **slug:** `altera-house-ameglia`
- **città:** Ameglia
- **indirizzo:** Via Circonvallazione, 3, 19031 Ameglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/altera-house-ameglia
- **sito:** https://alterahouse.carrd.co/
- **Google Maps:** https://maps.google.com/?cid=12728881424238450141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/altera-house-ameglia.it.html

### 30. Alveari e Nidi Affittacamere
- **id:** `f3b8d210-04c8-4d47-bf53-34af39b9ce19`
- **source:** onboarding
- **slug:** `alveari-e-nidi-affittacamere-ameglia`
- **città:** Ameglia
- **indirizzo:** Via Pisanello, 142, 19031 Ameglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alveari-e-nidi-affittacamere-ameglia
- **sito:** https://centralstay.eu/alveari-e-nidi-ameglia/
- **Google Maps:** https://maps.google.com/?cid=18223992138289507060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alveari-e-nidi-affittacamere-ameglia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

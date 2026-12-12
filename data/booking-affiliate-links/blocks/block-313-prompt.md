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

## Batch 313 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Pensione Zio Attilio
- **id:** `0d12b554-c887-43d2-aff6-9f28e07e20bd`
- **source:** onboarding
- **slug:** `pensione-zio-attilio-casal-velino`
- **città:** Casal Velino
- **indirizzo:** Località Dominella, 84040 Casal Velino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-zio-attilio-casal-velino
- **sito:** http://www.pensionezioattilio.com/
- **Google Maps:** https://maps.google.com/?cid=13990796102295186883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-zio-attilio-casal-velino.it.html

### 2. Victoria Resort
- **id:** `2c818261-b9e7-4303-9ed6-5076b90b537d`
- **source:** onboarding
- **slug:** `victoria-resort-casal-velino`
- **città:** Casal Velino
- **indirizzo:** Via Porta Rosa, 49, 84046 Marina di Ascea SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/victoria-resort-casal-velino
- **sito:** http://www.victoriaresort.it/
- **Google Maps:** https://maps.google.com/?cid=5189737277093529683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/victoria-resort-casal-velino.it.html

### 3. B&B dal Barbarossa
- **id:** `2beda1f4-3ecb-466f-9b8d-ece6637cc935`
- **source:** onboarding
- **slug:** `b-b-dal-barbarossa-casalanguida`
- **città:** Casalanguida
- **indirizzo:** Via Difenza, 37 zona, 66054 Roselli CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dal-barbarossa-casalanguida
- **sito:** https://beb.it/dalbarbarossavasto
- **Google Maps:** https://maps.google.com/?cid=2068876766084355798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dal-barbarossa-casalanguida.it.html

### 4. Agriturismo Santo Stefano in Rivo Maris Casalbordino lido
- **id:** `14c24b26-b7a9-4d46-8120-40ff39ce96de`
- **source:** onboarding
- **slug:** `agriturismo-santo-stefano-in-rivo-maris-casalbor-casalbordino`
- **città:** Casalbordino
- **indirizzo:** Contrada Santo Stefano, 8, 66021 Casalbordino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-santo-stefano-in-rivo-maris-casalbor-casalbordino
- **sito:** http://www.agriturismosantostefanoinrivomaris.it/
- **Google Maps:** https://maps.google.com/?cid=17690434732676097219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-santo-stefano-in-rivo-maris-casalbor-casalbordino.it.html

### 5. B&B Corte Rossetti Relax Assoluto | Luxury Urban Spa
- **id:** `9ae065cf-bfbd-414c-bae5-054b244bbf64`
- **source:** onboarding
- **slug:** `b-b-corte-rossetti-relax-assoluto-luxury-urban-s-casalbordino`
- **città:** Casalbordino
- **indirizzo:** Vicolo III Roma, 1, 66021 Casalbordino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-rossetti-relax-assoluto-luxury-urban-s-casalbordino
- **sito:** https://www.relaxassoluto.it/
- **Google Maps:** https://maps.google.com/?cid=3163761688106085452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-rossetti-relax-assoluto-luxury-urban-s-casalbordino.it.html

### 6. B&B da Nic e Ste
- **id:** `603165d9-af73-45c6-91e7-3ca541659093`
- **source:** onboarding
- **slug:** `b-b-da-nic-e-ste-casalbordino`
- **città:** Casalbordino
- **indirizzo:** Contrada Boragna Lunga 13 Incrocio Contrada Costa d’Annunzio, 66021 Casalbordino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-nic-e-ste-casalbordino
- **sito:** https://www.daniceste.it/
- **Google Maps:** https://maps.google.com/?cid=2691473096472746987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-nic-e-ste-casalbordino.it.html

### 7. B&B Dimora Portanuova
- **id:** `8f82ca51-7386-420a-a229-cf1a2b44dcde`
- **source:** onboarding
- **slug:** `b-b-dimora-portanuova-casalbordino`
- **città:** Casalbordino
- **indirizzo:** Via Porta Nuova, 16, 66021 Casalbordino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-portanuova-casalbordino
- **sito:** http://dimoraportanuova.it/
- **Google Maps:** https://maps.google.com/?cid=12062043249028626085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-portanuova-casalbordino.it.html

### 8. B&B Don Peppe
- **id:** `4258d795-d2fc-45fd-b483-e65d4c1a2398`
- **source:** onboarding
- **slug:** `b-b-don-peppe-casalbordino`
- **città:** Casalbordino
- **indirizzo:** Piazza Garibaldi, 41, 66021 Miracoli CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-don-peppe-casalbordino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6115974365771419661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-don-peppe-casalbordino.it.html

### 9. B&B Il respiro del mare
- **id:** `fa9de2fd-6489-439c-8dca-d82143a7df26`
- **source:** onboarding
- **slug:** `b-b-il-respiro-del-mare-casalbordino`
- **città:** Casalbordino
- **indirizzo:** via Emilio Alessandrini, 63, 66021 Lido di Casalbordino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-respiro-del-mare-casalbordino
- **sito:** https://www.facebook.com/ilrespirodelmarebb
- **Google Maps:** https://maps.google.com/?cid=15728237558098559480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-respiro-del-mare-casalbordino.it.html

### 10. Borgo Sabelli
- **id:** `d274aed4-f696-489a-9182-4b0e69a58f2e`
- **source:** onboarding
- **slug:** `borgo-sabelli-casalbordino`
- **città:** Casalbordino
- **indirizzo:** Contrada Piana Sabelli, 22, 66021 Casalbordino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-sabelli-casalbordino
- **sito:** https://borgosabelli.wixsite.com/borgosabelli
- **Google Maps:** https://maps.google.com/?cid=16776045746908107771&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-sabelli-casalbordino.it.html

### 11. Hotel Calgary
- **id:** `1faf94f0-539a-4c33-b88b-1d11ec6d0303`
- **source:** onboarding
- **slug:** `hotel-calgary-casalbordino`
- **città:** Casalbordino
- **indirizzo:** Via Vittorio Bachelet, 70, 66021 Casalbordino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-calgary-casalbordino
- **sito:** http://www.hotelcalgary.it/
- **Google Maps:** https://maps.google.com/?cid=5613279218914541873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-calgary-casalbordino.it.html

### 12. Hotel Solaris
- **id:** `d0bfd001-8246-41dd-aff1-a1f44239d778`
- **source:** onboarding
- **slug:** `hotel-solaris-casalbordino`
- **città:** Casalbordino
- **indirizzo:** Contrada Termine, 1, 66021 Casalbordino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-solaris-casalbordino
- **sito:** http://www.hotelsolaris.it/
- **Google Maps:** https://maps.google.com/?cid=16554375691188480758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-solaris-casalbordino.it.html

### 13. Hotel Sporting Casalbordino
- **id:** `e340d5d6-87d8-41b0-8a25-94da437d4712`
- **source:** onboarding
- **slug:** `hotel-sporting-casalbordino-casalbordino`
- **città:** Casalbordino
- **indirizzo:** Via Alessandrini, 55, 66021 Casalbordino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sporting-casalbordino-casalbordino
- **sito:** https://www.hotelsportingcasalbordino.it/
- **Google Maps:** https://maps.google.com/?cid=13330232841098357754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sporting-casalbordino-casalbordino.it.html

### 14. Il Tremolar della Marina
- **id:** `2fa4e1f0-67c0-4a51-b16e-dc2a701b7c25`
- **source:** onboarding
- **slug:** `il-tremolar-della-marina-casalbordino`
- **città:** Casalbordino
- **indirizzo:** Contrada Termini, 40, 66021 Casalbordino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-tremolar-della-marina-casalbordino
- **sito:** https://www.iltremolardellamarina.it/
- **Google Maps:** https://maps.google.com/?cid=6350038847248489038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-tremolar-della-marina-casalbordino.it.html

### 15. La Torre Del Casale
- **id:** `96df3f48-cc47-4558-9f46-cb9fda69f5c5`
- **source:** onboarding
- **slug:** `la-torre-del-casale-casalbordino`
- **città:** Casalbordino
- **indirizzo:** PIAZZA UMBERTO PRIMO, Largo della Chiesa Madre, 66021 Casalbordino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-torre-del-casale-casalbordino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17812612199665150351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-torre-del-casale-casalbordino.it.html

### 16. Selene B&B
- **id:** `34202cb6-2476-4e22-90c7-2d5b1cb5d86b`
- **source:** onboarding
- **slug:** `selene-b-b-casalbordino`
- **città:** Casalbordino
- **indirizzo:** Via Raffaello, 1, 66021 Casalbordino CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/selene-b-b-casalbordino
- **sito:** http://www.selenebeb.it/
- **Google Maps:** https://maps.google.com/?cid=7002195828879918512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/selene-b-b-casalbordino.it.html

### 17. Aia di Lazzaro | Agriturismo a Casalbore in Irpinia
- **id:** `c51538c6-6107-440d-9d5a-ba9a058e47fe`
- **source:** onboarding
- **slug:** `aia-di-lazzaro-agriturismo-a-casalbore-in-irpini-buonalbergo`
- **città:** Casalbore
- **indirizzo:** Sant'Elia, 16, 83034 Casalbore AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aia-di-lazzaro-agriturismo-a-casalbore-in-irpini-buonalbergo
- **sito:** http://www.aiadilazzaro.it/
- **Google Maps:** https://maps.google.com/?cid=10909856593822112009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aia-di-lazzaro-agriturismo-a-casalbore-in-irpini-buonalbergo.it.html

### 18. Oasi Masseria Sant'Elia eco agriturismo Casalbore Cucina Contadina
- **id:** `bddf6d7b-820c-4b0a-af61-070ff642bb67`
- **source:** onboarding
- **slug:** `oasi-masseria-sant-elia-eco-agriturismo-casalbor-casalbore`
- **città:** Casalbore
- **indirizzo:** Contrada Sant'Elia Necropoli, 24, 83034 Casalbore AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-masseria-sant-elia-eco-agriturismo-casalbor-casalbore
- **sito:** http://www.agrisantelia.it/%20-%20email%20info@agrisantelia.it
- **Google Maps:** https://maps.google.com/?cid=14092111046108929855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-masseria-sant-elia-eco-agriturismo-casalbor-casalbore.it.html

### 19. Agriturismo Il Ristoro dei Folletti - Ristorazione, Azienda Agricola e Bed&Breakfast
- **id:** `f091b1e4-f30f-4f3c-94a4-12d7762c2d4b`
- **source:** onboarding
- **slug:** `agriturismo-il-ristoro-dei-folletti-ristorazione-casalborgone`
- **città:** Casalborgone
- **indirizzo:** Str. Ceriaglio, 7, 10020 Casalborgone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-ristoro-dei-folletti-ristorazione-casalborgone
- **sito:** https://www.agriturismoristorodeifolletti.it/
- **Google Maps:** https://maps.google.com/?cid=8618813030927095981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-ristoro-dei-folletti-ristorazione-casalborgone.it.html

### 20. Bed and breakfast - b&b Viavai
- **id:** `51265066-f4e5-4838-84f7-f378b5c776f1`
- **source:** onboarding
- **slug:** `bed-and-breakfast-b-b-viavai-casalborgone`
- **città:** Casalborgone
- **indirizzo:** Via Valfrè, 7, 10020 Casalborgone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-b-b-viavai-casalborgone
- **sito:** https://www.viavai.to.it/
- **Google Maps:** https://maps.google.com/?cid=1071417915775907898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-b-b-viavai-casalborgone.it.html

### 21. Ca'diFra b&b
- **id:** `ddeb4071-ef48-4f70-83a4-fe79ae3092f9`
- **source:** onboarding
- **slug:** `ca-difra-b-b-casalborgone`
- **città:** Casalborgone
- **indirizzo:** Via Regina Elena, 3, 10020 Casalborgone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-difra-b-b-casalborgone
- **sito:** https://ca-di-fra.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=18078828277769456861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-difra-b-b-casalborgone.it.html

### 22. Castello di Casalborgone
- **id:** `9ba06f14-9336-4747-bed2-c9224367a198`
- **source:** onboarding
- **slug:** `castello-di-casalborgone-casalborgone`
- **città:** Casalborgone
- **indirizzo:** Via Broglia, 3, 10020 Casalborgone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-casalborgone-casalborgone
- **sito:** https://www.castellodicasalborgone.com/
- **Google Maps:** https://maps.google.com/?cid=3151650387505764790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-casalborgone-casalborgone.it.html

### 23. Emeroteca del 900
- **id:** `089e744e-2adf-4add-800d-0d34a63e0b07`
- **source:** onboarding
- **slug:** `emeroteca-del-900-casalborgone`
- **città:** Casalborgone
- **indirizzo:** Strada Cerro, 35, 10020 Casalborgone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/emeroteca-del-900-casalborgone
- **sito:** http://www.emerotecadelnovecento.com/
- **Google Maps:** https://maps.google.com/?cid=2990990732820390725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/emeroteca-del-900-casalborgone.it.html

### 24. Freedom Reins fattoria e B&B
- **id:** `98fdfa03-1a3f-42e9-ba02-49878ba6cd04`
- **source:** onboarding
- **slug:** `freedom-reins-fattoria-e-b-b-casalborgone`
- **città:** Casalborgone
- **indirizzo:** Str. Nin, 18, 10020 Casalborgone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/freedom-reins-fattoria-e-b-b-casalborgone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15795213971945934181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/freedom-reins-fattoria-e-b-b-casalborgone.it.html

### 25. La Civignola - Agriturismo Resort
- **id:** `02f3088d-c552-4097-8687-13686e57127e`
- **source:** onboarding
- **slug:** `la-civignola-agriturismo-resort-aramengo`
- **città:** Casalborgone
- **indirizzo:** Str. Civignola, 20, 10020 Casalborgone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-civignola-agriturismo-resort-aramengo
- **sito:** https://www.lacivignola.com/
- **Google Maps:** https://maps.google.com/?cid=2750175957358222102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-civignola-agriturismo-resort-aramengo.it.html

### 26. Villa Giordana
- **id:** `71deacdf-39a9-4d40-ac12-6fae16a24094`
- **source:** onboarding
- **slug:** `villa-giordana-casalborgone`
- **città:** Casalborgone
- **indirizzo:** Str. Ceriaglio, 13, 10020 Casalborgone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-giordana-casalborgone
- **sito:** http://www.villagiordana.com/
- **Google Maps:** https://maps.google.com/?cid=3689501352816567198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-giordana-casalborgone.it.html

### 27. B&B L'Arco Antico
- **id:** `8714e19d-5ec6-49e3-836c-3c59b0e5663d`
- **source:** onboarding
- **slug:** `b-b-l-arco-antico-casalbuono`
- **città:** Casalbuono
- **indirizzo:** Via Papa Giovanni XXIII, 84030 Casalbuono SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-arco-antico-casalbuono
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3722485548566608171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-arco-antico-casalbuono.it.html

### 28. Barbanterra
- **id:** `825660df-fe7d-4ccd-9da2-e39c2bb9d39d`
- **source:** onboarding
- **slug:** `barbanterra-casalbuono`
- **città:** Casalbuono
- **indirizzo:** Strada 19 delle Calabrie, 84030 Casalbuono SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/barbanterra-casalbuono
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16022960681111031700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/barbanterra-casalbuono.it.html

### 29. Tenuta Le Cascine agriturismo di Petrosino Teresa
- **id:** `da0afcc4-0569-4ec1-b19e-6f0d3f7ce514`
- **source:** onboarding
- **slug:** `tenuta-le-cascine-agriturismo-di-petrosino-teres-casalbuono`
- **città:** Casalbuono
- **indirizzo:** 84030 Vallonsecco SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-le-cascine-agriturismo-di-petrosino-teres-casalbuono
- **sito:** http://www.tenutalecascine.it/
- **Google Maps:** https://maps.google.com/?cid=6591945410463851385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-le-cascine-agriturismo-di-petrosino-teres-casalbuono.it.html

### 30. Pensione S.Giorgio
- **id:** `6e9661c4-15ff-48a5-b409-4a39f469650e`
- **source:** onboarding
- **slug:** `pensione-s-giorgio-casalbuttano-ed-uniti`
- **città:** Casalbuttano ed Uniti
- **indirizzo:** Via Felice Cavallotti, 44, 26011 Casalbuttano CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-s-giorgio-casalbuttano-ed-uniti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12882652777870984610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-s-giorgio-casalbuttano-ed-uniti.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

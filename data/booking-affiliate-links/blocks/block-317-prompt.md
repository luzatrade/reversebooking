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

## Batch 317 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo delle industrie
- **id:** `0cdc8e92-fec1-4495-8f97-bad5fd215e34`
- **source:** onboarding
- **slug:** `albergo-delle-industrie-boretto`
- **città:** Casalmaggiore
- **indirizzo:** Via delle Industrie, 2, 26041 Casalmaggiore CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-delle-industrie-boretto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4073032207482865318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-delle-industrie-boretto.it.html

### 2. B&B il Bijou
- **id:** `7fceff4c-b9b2-49bd-bd21-c32fc79ad03e`
- **source:** onboarding
- **slug:** `b-b-il-bijou-casalmaggiore`
- **città:** Casalmaggiore
- **indirizzo:** Via Azzo Porzio, 59, 26041 Casalmaggiore CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-bijou-casalmaggiore
- **sito:** https://bb-bijou.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=6651584904781258234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-bijou-casalmaggiore.it.html

### 3. Castramajora Alloggi
- **id:** `ad3a50b8-b7db-4a71-8d55-f58ea429efe7`
- **source:** onboarding
- **slug:** `castramajora-alloggi-casalmaggiore`
- **città:** Casalmaggiore
- **indirizzo:** Via Camillo Benso Conte di Cavour, 52, 26041 Casalmaggiore CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castramajora-alloggi-casalmaggiore
- **sito:** http://www.nourapartments.com/
- **Google Maps:** https://maps.google.com/?cid=17772430668544161141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castramajora-alloggi-casalmaggiore.it.html

### 4. Hotel Bifi
- **id:** `8673991c-07f4-47f9-90c7-5a2e33d1c5eb`
- **source:** onboarding
- **slug:** `hotel-bifi-canneto-sull-oglio`
- **città:** Casalmaggiore
- **indirizzo:** S.S. Sabbionetana 420 km 36, Via Monte Sabotino, 420, 26041 Casalmaggiore CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bifi-canneto-sull-oglio
- **sito:** http://www.bifihotel.it/
- **Google Maps:** https://maps.google.com/?cid=7401268954129247637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bifi-canneto-sull-oglio.it.html

### 5. Hotel Motel Padus Meublè Parma
- **id:** `62e5f01d-6886-4051-97f3-17736bb47960`
- **source:** onboarding
- **slug:** `hotel-motel-padus-meuble-parma-casalmaggiore`
- **città:** Casalmaggiore
- **indirizzo:** Piazzale del lavoro, 2, 43018 Trecasali PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-padus-meuble-parma-casalmaggiore
- **sito:** http://www.hotelpadus.com/
- **Google Maps:** https://maps.google.com/?cid=12420228377431172874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-padus-meuble-parma-casalmaggiore.it.html

### 6. Hotel Trattoria Contini
- **id:** `b69baa56-7333-4e5d-b807-fb776aa12ecb`
- **source:** onboarding
- **slug:** `hotel-trattoria-contini-casalmaggiore`
- **città:** Casalmaggiore
- **indirizzo:** Via G. Marconi, 85, 43058 Sorbolo PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-trattoria-contini-casalmaggiore
- **sito:** http://www.hotelcontini.it/
- **Google Maps:** https://maps.google.com/?cid=16326721122115984530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-trattoria-contini-casalmaggiore.it.html

### 7. Luna Residence Hotel
- **id:** `6e003750-8451-4d42-b4b3-704d2554f7f9`
- **source:** onboarding
- **slug:** `luna-residence-hotel-boretto`
- **città:** Casalmaggiore
- **indirizzo:** Via Antonio Maria Molossi, 14, 26041 Casalmaggiore CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luna-residence-hotel-boretto
- **sito:** https://secure.kosmosol.it/booking/check-availability.php?h=lunaresidence-casalmaggiore
- **Google Maps:** https://maps.google.com/?cid=11682423212914674785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luna-residence-hotel-boretto.it.html

### 8. B&B La Casa delle Rondini
- **id:** `3d2e81b6-484a-41d5-b2bb-c48187fe57e3`
- **source:** onboarding
- **slug:** `b-b-la-casa-delle-rondini-casalmoro`
- **città:** Casalmoro
- **indirizzo:** Strada Ostigliese, 302, 46037 Governolo MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-delle-rondini-casalmoro
- **sito:** http://www.lacasadellerondini-mn.it/
- **Google Maps:** https://maps.google.com/?cid=12110504878147530253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-delle-rondini-casalmoro.it.html

### 9. Fairies apt
- **id:** `06af29f0-e766-42dc-97c9-7cb407bd913a`
- **source:** onboarding
- **slug:** `fairies-apt-casalmoro`
- **città:** Casalmoro
- **indirizzo:** Via Mantova, 1/4, 46040 Casalmoro MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fairies-apt-casalmoro
- **sito:** http://www.fairiesapt.it/
- **Google Maps:** https://maps.google.com/?cid=9359653598985201477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fairies-apt-casalmoro.it.html

### 10. M Four S.r.l.
- **id:** `c353a515-1bc5-4894-bedb-51447c491e60`
- **source:** onboarding
- **slug:** `m-four-s-r-l-casalmoro`
- **città:** Casalmoro
- **indirizzo:** Via Asola, 1, 46040 Casalmoro MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/m-four-s-r-l-casalmoro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13341471900961115657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/m-four-s-r-l-casalmoro.it.html

### 11. Park Hotel Ristorante Pizzeria
- **id:** `8c354bcf-becd-42f0-84b5-5b1cca4cda69`
- **source:** onboarding
- **slug:** `park-hotel-ristorante-pizzeria-acquafredda`
- **città:** Casalmoro
- **indirizzo:** 46040 Casalmoro MN, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-ristorante-pizzeria-acquafredda
- **sito:** http://www.parkhotel.mantova.it/
- **Google Maps:** https://maps.google.com/?cid=14216932769356693641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-ristorante-pizzeria-acquafredda.it.html

### 12. Agriturismo Casa Garello
- **id:** `7ee017b3-59ed-4c8b-844f-81789040a32a`
- **source:** onboarding
- **slug:** `agriturismo-casa-garello-casalnoceto`
- **città:** Casalnoceto
- **indirizzo:** Località Casa Garello, 30, 27052 Salice Terme PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-garello-casalnoceto
- **sito:** http://www.agricolacasagarello.it/
- **Google Maps:** https://maps.google.com/?cid=14906723052524085040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-garello-casalnoceto.it.html

### 13. B&B Casa Surì
- **id:** `3bb917f6-9da3-4ed2-bd9e-51aa3949d223`
- **source:** onboarding
- **slug:** `b-b-casa-suri-casalnoceto`
- **città:** Casalnoceto
- **indirizzo:** Località Ercolina, 3, 15052 Casalnoceto AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-suri-casalnoceto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7897196225803552338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-suri-casalnoceto.it.html

### 14. Hotel Milano
- **id:** `9714ee69-89ed-4f74-8c3a-f958dd0ecfe4`
- **source:** onboarding
- **slug:** `hotel-milano-casalnoceto`
- **città:** Casalnoceto
- **indirizzo:** Via delle Terme, 62, 27052 Salice Terme PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-casalnoceto
- **sito:** http://www.hotelmilanosaliceterme.it/
- **Google Maps:** https://maps.google.com/?cid=17319201828977723655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-casalnoceto.it.html

### 15. Rama Palace hotel
- **id:** `5fcd4e23-c40b-4127-a3e3-6c36985495f7`
- **source:** onboarding
- **slug:** `rama-palace-hotel-casalnuovo-di-napoli`
- **città:** Casalnuovo di Napoli
- **indirizzo:** Viale dei Tigli, 78, 80013 Casalnuovo di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rama-palace-hotel-casalnuovo-di-napoli
- **sito:** http://www.ramahotel.it/
- **Google Maps:** https://maps.google.com/?cid=11049137879853701703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rama-palace-hotel-casalnuovo-di-napoli.it.html

### 16. Casa Iacovelli - AFFITTACAMERE
- **id:** `bf5000a2-72b7-430b-9f61-0ad9b655017e`
- **source:** onboarding
- **slug:** `casa-iacovelli-affittacamere-casalnuovo-monterotaro`
- **città:** Casalnuovo Monterotaro
- **indirizzo:** corso skanderbeg 15, Via Guglielmo Oberdan, 4, 71030 Casalvecchio di Puglia FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-iacovelli-affittacamere-casalnuovo-monterotaro
- **sito:** https://www.facebook.com/radassao.tabacchi/
- **Google Maps:** https://maps.google.com/?cid=12120492783213506379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-iacovelli-affittacamere-casalnuovo-monterotaro.it.html

### 17. l'Oasi di Rosi - Affittacamere
- **id:** `04e3d960-c20a-4ee1-b0c4-566160e8c3e0`
- **source:** onboarding
- **slug:** `l-oasi-di-rosi-affittacamere-casalnuovo-monterotaro`
- **città:** Casalnuovo Monterotaro
- **indirizzo:** Contrada Purgatorio, 71033 Casalnuovo Monterotaro FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-oasi-di-rosi-affittacamere-casalnuovo-monterotaro
- **sito:** http://oasidirosi.it/
- **Google Maps:** https://maps.google.com/?cid=13596955234327556693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-oasi-di-rosi-affittacamere-casalnuovo-monterotaro.it.html

### 18. Albergo Ristorante Agriturismo "Al Ciliegio" di Filippini Angela
- **id:** `4282d89e-a50d-4f79-a014-7b14fa9ebc7c`
- **source:** onboarding
- **slug:** `albergo-ristorante-agriturismo-al-ciliegio-di-fi-acquafredda`
- **città:** Casaloldo
- **indirizzo:** Via Mantova, 2, 46040 Casaloldo MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-agriturismo-al-ciliegio-di-fi-acquafredda
- **sito:** https://www.locandailciliegio.it/
- **Google Maps:** https://maps.google.com/?cid=13200662828041562712&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-agriturismo-al-ciliegio-di-fi-acquafredda.it.html

### 19. Corte Pomgrana' Bed and Breakfast
- **id:** `3386709a-2be6-400a-8569-d80ee35a3241`
- **source:** onboarding
- **slug:** `corte-pomgrana-bed-and-breakfast-casaloldo`
- **città:** Casaloldo
- **indirizzo:** Via Travagliati, 10, 46040 Casaloldo MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-pomgrana-bed-and-breakfast-casaloldo
- **sito:** http://www.cortepomgrana.it/
- **Google Maps:** https://maps.google.com/?cid=9181792578761518037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-pomgrana-bed-and-breakfast-casaloldo.it.html

### 20. B&B La Borasca
- **id:** `73d9d7f9-db9b-46d2-be9d-408330e40a0b`
- **source:** onboarding
- **slug:** `b-b-la-borasca-abbadia-cerreto`
- **città:** Casalpusterlengo
- **indirizzo:** Cascina Borasca, 4, 26841 Casalpusterlengo (LO)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-borasca-abbadia-cerreto
- **sito:** http://www.borasca.eu/
- **Google Maps:** https://maps.google.com/?cid=10171231577182923250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-borasca-abbadia-cerreto.it.html

### 21. Hotel Due Fontane
- **id:** `681ac739-f9a6-4edc-82e7-1e07f51b7da4`
- **source:** onboarding
- **slug:** `hotel-due-fontane-abbadia-cerreto`
- **città:** Casalpusterlengo
- **indirizzo:** Via Lever Gibbs, 1, 26841 Casalpusterlengo (LO)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-due-fontane-abbadia-cerreto
- **sito:** https://hotelduefontane.it/
- **Google Maps:** https://maps.google.com/?cid=3211818618969720831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-due-fontane-abbadia-cerreto.it.html

### 22. Agriturismo Villa Greggio Di Greggio Liana & C. S.S. Agricola
- **id:** `e3bb69fa-fbdb-4dfe-8bf8-8650b5b44226`
- **source:** onboarding
- **slug:** `agriturismo-villa-greggio-di-greggio-liana-c-s-s-casalserugo`
- **città:** Casalserugo
- **indirizzo:** Via S. Martino, 9, 35020 Casalserugo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-greggio-di-greggio-liana-c-s-s-casalserugo
- **sito:** http://www.agriturismovillagreggio.com/
- **Google Maps:** https://maps.google.com/?cid=9435847807223154964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-greggio-di-greggio-liana-c-s-s-casalserugo.it.html

### 23. Al Casale B&B
- **id:** `1200a239-fb2f-40e1-8f1b-7290f122ebbd`
- **source:** onboarding
- **slug:** `al-casale-b-b-casalserugo`
- **città:** Casalserugo
- **indirizzo:** Via Don Maniero, 7, 35020 Casalserugo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-casale-b-b-casalserugo
- **sito:** http://www.bb-alcasale.it/
- **Google Maps:** https://maps.google.com/?cid=14121379013401350731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-casale-b-b-casalserugo.it.html

### 24. The Meridien House
- **id:** `e117b518-7cb0-4b95-9ff1-d83e1d1110f7`
- **source:** onboarding
- **slug:** `the-meridien-house-casalserugo`
- **città:** Casalserugo
- **indirizzo:** Via Ca' Mazzoldi, 14, 35020 Casalserugo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-meridien-house-casalserugo
- **sito:** http://www.giniko.it/
- **Google Maps:** https://maps.google.com/?cid=13998681396815049754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-meridien-house-casalserugo.it.html

### 25. CasaBlanc b&b
- **id:** `d2917c09-7334-49cb-89a1-ddb5f1b23406`
- **source:** onboarding
- **slug:** `casablanc-b-b-casalvecchio-siculo`
- **città:** Casalvecchio Siculo
- **indirizzo:** Via Leonardo Sciascia, 44, 98028 Santa Teresa di Riva ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casablanc-b-b-casalvecchio-siculo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13001856023660536623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casablanc-b-b-casalvecchio-siculo.it.html

### 26. DOMUS MHYRIA SICILY
- **id:** `86ef5ec1-6bac-444c-8a69-beabbf7472b1`
- **source:** onboarding
- **slug:** `domus-mhyria-sicily-casalvecchio-siculo`
- **città:** Casalvecchio Siculo
- **indirizzo:** Via Petrazza, 1, 98032 Casalvecchio Siculo ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-mhyria-sicily-casalvecchio-siculo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17865567252381451203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-mhyria-sicily-casalvecchio-siculo.it.html

### 27. La Locanda degli amici
- **id:** `8fbb7d5e-5d9c-47f7-84bc-07fcf9543ffa`
- **source:** onboarding
- **slug:** `la-locanda-degli-amici-casalvecchio-siculo`
- **città:** Casalvecchio Siculo
- **indirizzo:** CONTRADA SAN GAETANO, 98028 Santa Teresa di Riva ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-degli-amici-casalvecchio-siculo
- **sito:** https://lalocandadegliamici.it/
- **Google Maps:** https://maps.google.com/?cid=17674469890374603634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-degli-amici-casalvecchio-siculo.it.html

### 28. La luce di Ambra
- **id:** `124004e4-effb-4266-9147-d2de0f556cf8`
- **source:** onboarding
- **slug:** `la-luce-di-ambra-casalvecchio-siculo`
- **città:** Casalvecchio Siculo
- **indirizzo:** Via Risorgimento, 59, 98020 Rocchenere ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-luce-di-ambra-casalvecchio-siculo
- **sito:** https://ambra.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=1130138495452722197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-luce-di-ambra-casalvecchio-siculo.it.html

### 29. Marranzanu Rooms
- **id:** `e7926687-836e-493b-8195-e0add1d06700`
- **source:** onboarding
- **slug:** `marranzanu-rooms-casalvecchio-siculo`
- **città:** Casalvecchio Siculo
- **indirizzo:** Piazzale Stazione, 20, 98028 Santa Teresa di Riva ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marranzanu-rooms-casalvecchio-siculo
- **sito:** https://www.bbmarranzanu.com/
- **Google Maps:** https://maps.google.com/?cid=12909052164943184769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marranzanu-rooms-casalvecchio-siculo.it.html

### 30. Agriturismo Il Fascinaro
- **id:** `a513bc99-dc6c-419b-9c9f-6d9dd2da71ef`
- **source:** onboarding
- **slug:** `agriturismo-il-fascinaro-casalvieri`
- **città:** Casalvieri
- **indirizzo:** Via San Pietro, 20, 03034 Casalvieri FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-fascinaro-casalvieri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5845800272771151592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-fascinaro-casalvieri.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

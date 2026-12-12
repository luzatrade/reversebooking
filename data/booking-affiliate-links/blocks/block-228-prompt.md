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

## Batch 228 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Stella Marina
- **id:** `c32c7851-6f31-4859-b655-68290c1028cf`
- **source:** onboarding
- **slug:** `stella-marina-budoni`
- **città:** Budoni
- **indirizzo:** Via dei Lidi, 80, 07051 Budoni OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-marina-budoni
- **sito:** https://www.stellamarinabudoni.com/it/
- **Google Maps:** https://maps.google.com/?cid=1760488583164490650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-marina-budoni.it.html

### 2. Tenuta Lu Baroni
- **id:** `583aa3c6-92bd-40af-a08c-3d4501cbfb79`
- **source:** onboarding
- **slug:** `tenuta-lu-baroni-budoni`
- **città:** Budoni
- **indirizzo:** Via dei Giacinti, 07051 Porto Ottiolu OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-lu-baroni-budoni
- **sito:** https://tenutalubaroni.com/
- **Google Maps:** https://maps.google.com/?cid=5997330710108348551&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-lu-baroni-budoni.it.html

### 3. TUI BLUE Budoni
- **id:** `3f95327d-4ab2-4569-a17a-88eab42a10a1`
- **source:** onboarding
- **slug:** `tui-blue-budoni-budoni`
- **città:** Budoni
- **indirizzo:** Via Cristoforo Colombo, 3, 07051 Agrustos GA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tui-blue-budoni-budoni
- **sito:** https://www.mangias.com/it/mclub/tui-blue-budoni-sardinia?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=gbp
- **Google Maps:** https://maps.google.com/?cid=4132458505195069692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tui-blue-budoni-budoni.it.html

### 4. Villa Lentischio - Domo Gallura e Domo Baronia - Budoni
- **id:** `97fafb68-2ab2-4867-9db1-f74b78743180`
- **source:** onboarding
- **slug:** `villa-lentischio-domo-gallura-e-domo-baronia-bud-budoni`
- **città:** Budoni
- **indirizzo:** Via Torquato Tasso, 200, 07051 Budoni OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-lentischio-domo-gallura-e-domo-baronia-bud-budoni
- **sito:** https://villalentischio.it/
- **Google Maps:** https://maps.google.com/?cid=3665003266077183501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-lentischio-domo-gallura-e-domo-baronia-bud-budoni.it.html

### 5. Villaggio Baia dei Pini
- **id:** `c200dad4-9d86-47e9-9dd3-6308f9e22cf8`
- **source:** onboarding
- **slug:** `villaggio-baia-dei-pini-budoni`
- **città:** Budoni
- **indirizzo:** Località Pedra e Cupa, 07051 Budoni NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-baia-dei-pini-budoni
- **sito:** http://www.villaggiobaiadeipini.it/
- **Google Maps:** https://maps.google.com/?cid=12866197702265187903&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-baia-dei-pini-budoni.it.html

### 6. A casa di Lella
- **id:** `798f81be-1263-4a52-8b74-fa18fa775316`
- **source:** onboarding
- **slug:** `a-casa-di-lella-budrio`
- **città:** Budrio
- **indirizzo:** Via E. Zanardi, 4, 40054 Budrio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-lella-budrio
- **sito:** https://acasadilella.it/
- **Google Maps:** https://maps.google.com/?cid=14579452903133461360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-lella-budrio.it.html

### 7. Agriturismo Country House Santa Maria Maddalena
- **id:** `c24e39ff-f46c-4d67-bdcd-a5ed4ba504fc`
- **source:** onboarding
- **slug:** `agriturismo-country-house-santa-maria-maddalena-budrio`
- **città:** Budrio
- **indirizzo:** Via Armiggia, 34, 40054 Budrio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-country-house-santa-maria-maddalena-budrio
- **sito:** https://www.santamariamaddalena.it/
- **Google Maps:** https://maps.google.com/?cid=15055525145378627589&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-country-house-santa-maria-maddalena-budrio.it.html

### 8. Agriturismo Flabeto
- **id:** `ea0cb24a-d762-4861-b200-e38a799ed4fb`
- **source:** onboarding
- **slug:** `agriturismo-flabeto-budrio`
- **città:** Budrio
- **indirizzo:** Via Bagnarola, 4, 40054 Budrio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-flabeto-budrio
- **sito:** https://agriturismo-flabeto.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=10253426605639063067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-flabeto-budrio.it.html

### 9. Agriturismo La Dondina
- **id:** `4ad64953-888c-4775-9ab5-ba9514d67b29`
- **source:** onboarding
- **slug:** `agriturismo-la-dondina-budrio`
- **città:** Budrio
- **indirizzo:** Via Dondina, 1, 40054 Budrio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-dondina-budrio
- **sito:** http://www.ladondina.com/
- **Google Maps:** https://maps.google.com/?cid=6581746221175829235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-dondina-budrio.it.html

### 10. Agriturismo La Riccardina
- **id:** `f002f61f-ec26-4468-8585-7002ba4e682a`
- **source:** onboarding
- **slug:** `agriturismo-la-riccardina-budrio`
- **città:** Budrio
- **indirizzo:** Via Cantapoiana, 2, 40054 Budrio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-riccardina-budrio
- **sito:** https://viewit.cyou/agriturismo-riccardina-9i04o0
- **Google Maps:** https://maps.google.com/?cid=7384823573875945428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-riccardina-budrio.it.html

### 11. Agriturismo Podere Amati
- **id:** `c09d281f-60cf-465e-97a1-2e7662965b06`
- **source:** onboarding
- **slug:** `agriturismo-podere-amati-budrio`
- **città:** Budrio
- **indirizzo:** Via Fornace, 3, 40054 Budrio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-amati-budrio
- **sito:** http://www.podereamati.it/
- **Google Maps:** https://maps.google.com/?cid=15659356868788721669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-amati-budrio.it.html

### 12. B&B House Bellaria
- **id:** `4fe69bab-8438-4c76-ad11-b28d596f8f50`
- **source:** onboarding
- **slug:** `b-b-house-bellaria-budrio`
- **città:** Budrio
- **indirizzo:** Via Renato Torreggiani, 71, 40068 San Lazzaro di Savena BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-house-bellaria-budrio
- **sito:** https://www.housebellaria.it/
- **Google Maps:** https://maps.google.com/?cid=8651742715374888562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-house-bellaria-budrio.it.html

### 13. B&B L'Alberone
- **id:** `4f80d938-d3b2-48f2-a460-922699613f56`
- **source:** onboarding
- **slug:** `b-b-l-alberone-budrio`
- **città:** Budrio
- **indirizzo:** Via Mingarano, 23, 40054 Budrio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-alberone-budrio
- **sito:** https://www.alberone.net/
- **Google Maps:** https://maps.google.com/?cid=10321393800521757525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-alberone-budrio.it.html

### 14. B&B La Torre
- **id:** `e316fcb2-d7d3-41bc-ba9e-fa1047a452cd`
- **source:** onboarding
- **slug:** `b-b-la-torre-budrio`
- **città:** Budrio
- **indirizzo:** Via Viazza in Destra, 25, 40054 Budrio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-torre-budrio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5325141777984727948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-torre-budrio.it.html

### 15. B&B Mo va là
- **id:** `a9f80c25-dd49-4446-bee1-02fea268508a`
- **source:** onboarding
- **slug:** `b-b-mo-va-la-budrio`
- **città:** Budrio
- **indirizzo:** Via Zenzalino Sud, 25A, 40054 Budrio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mo-va-la-budrio
- **sito:** https://abnb.me/OIsU6K4d7U
- **Google Maps:** https://maps.google.com/?cid=13847021786698474045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mo-va-la-budrio.it.html

### 16. Colibrì Art b&b
- **id:** `89281726-cea5-4575-b6fd-2cb0eef6d4e8`
- **source:** onboarding
- **slug:** `colibri-art-b-b-budrio`
- **città:** Budrio
- **indirizzo:** Via Provinciale Superiore, 211, 40062 San Martino In Argine BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colibri-art-b-b-budrio
- **sito:** https://newstay.eu/colibri-art-bnb-san-martino-in-argine/
- **Google Maps:** https://maps.google.com/?cid=1689040640214278598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colibri-art-b-b-budrio.it.html

### 17. Hotel San Francesco
- **id:** `77ad14b6-22de-4a63-be89-5204325aa745`
- **source:** onboarding
- **slug:** `hotel-san-francesco-budrio`
- **città:** Budrio
- **indirizzo:** Via Frati Cappuccini, 3, 40054 Budrio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-francesco-budrio
- **sito:** http://www.hotel-sanfrancesco.com/
- **Google Maps:** https://maps.google.com/?cid=14843363272412890039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-francesco-budrio.it.html

### 18. La dimora di Amélie __parcheggio gratuito
- **id:** `f9bde2ca-2441-46a9-a75e-28690c4b22ae`
- **source:** onboarding
- **slug:** `la-dimora-di-amelie-parcheggio-gratuito-budrio`
- **città:** Budrio
- **indirizzo:** CIN: IT037054C2C82OEI2T, Via Cà Bassa, 1B, 40068 San Lazzaro di Savena BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-di-amelie-parcheggio-gratuito-budrio
- **sito:** https://la-dimora-di-amlie.amolitalia.top/
- **Google Maps:** https://maps.google.com/?cid=5724621844314000525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-di-amelie-parcheggio-gratuito-budrio.it.html

### 19. QuieOra B&B DADUDU'
- **id:** `843176e7-e9cf-4510-80b0-16e7fa412d5d`
- **source:** onboarding
- **slug:** `quieora-b-b-dadudu-budrio`
- **città:** Budrio
- **indirizzo:** Via Loris Fortuna, 73, 40054 Budrio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/quieora-b-b-dadudu-budrio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8452986187402872547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/quieora-b-b-dadudu-budrio.it.html

### 20. Societa' Agricola Le More
- **id:** `df155add-9184-44bc-a36a-eb3faf7ff179`
- **source:** onboarding
- **slug:** `societa-agricola-le-more-budrio`
- **città:** Budrio
- **indirizzo:** Via Dondina, 1, 40054 Budrio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/societa-agricola-le-more-budrio
- **sito:** http://www.ladondina.com/
- **Google Maps:** https://maps.google.com/?cid=7548260024677320363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/societa-agricola-le-more-budrio.it.html

### 21. Alelca Domo B&B
- **id:** `200d7d6c-c9ac-4c7d-80aa-5512be5cfc2c`
- **source:** onboarding
- **slug:** `alelca-domo-b-b-buggerru`
- **città:** Buggerru
- **indirizzo:** Località, Str. delle dune di S. Nicolò, 4, 09010 Buggerru CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alelca-domo-b-b-buggerru
- **sito:** http://www.alelca.it/
- **Google Maps:** https://maps.google.com/?cid=7982280341415268028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alelca-domo-b-b-buggerru.it.html

### 22. B&B Casa di Chia
- **id:** `f4992b5a-5776-4c81-a6d9-da6166821c1b`
- **source:** onboarding
- **slug:** `b-b-casa-di-chia-buggerru`
- **città:** Buggerru
- **indirizzo:** Via Marina, 33, 09010 Buggerru CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-di-chia-buggerru
- **sito:** https://www.casadichiabuggerru.it/
- **Google Maps:** https://maps.google.com/?cid=17797986332361303772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-di-chia-buggerru.it.html

### 23. Bella Posada B&B
- **id:** `6d9f8a71-9602-4b6e-ae0d-15fed345b1a8`
- **source:** onboarding
- **slug:** `bella-posada-b-b-buggerru`
- **città:** Buggerru
- **indirizzo:** Via Roma, 58, 09010 Buggerru CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bella-posada-b-b-buggerru
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12559122676570273665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bella-posada-b-b-buggerru.it.html

### 24. Buggerru a Mare Residence
- **id:** `0048cbc5-c10f-4cdc-90bf-b9d1b318c7b9`
- **source:** onboarding
- **slug:** `buggerru-a-mare-residence-buggerru`
- **città:** Buggerru
- **indirizzo:** Via Monte Rosmarino, 197, 09010 Buggerru CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/buggerru-a-mare-residence-buggerru
- **sito:** https://www.buggerruamare.com/
- **Google Maps:** https://maps.google.com/?cid=4390376779938106645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/buggerru-a-mare-residence-buggerru.it.html

### 25. Guest House Bellavista Nebida
- **id:** `00966b2b-ee2d-46ed-8ce0-e050f62303b8`
- **source:** onboarding
- **slug:** `guest-house-bellavista-nebida-buggerru`
- **città:** Buggerru
- **indirizzo:** Via Borgo Umberto, 30, 09016 Nebida CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-bellavista-nebida-buggerru
- **sito:** https://www.guesthousebellavistanebida.com/
- **Google Maps:** https://maps.google.com/?cid=9984847621179675229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-bellavista-nebida-buggerru.it.html

### 26. HOTEL '904
- **id:** `ed494521-1563-4ed3-9bd5-38ad359be24f`
- **source:** onboarding
- **slug:** `hotel-904-buggerru`
- **città:** Buggerru
- **indirizzo:** Via Roma, n.59, 09010 Buggerru CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-904-buggerru
- **sito:** http://www.buggerrugreentourism.com/
- **Google Maps:** https://maps.google.com/?cid=16123725818973786533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-904-buggerru.it.html

### 27. Hotel Ristorante Sardus Pater -
- **id:** `f247bc09-beee-4145-88fc-1ee51bbfd4aa`
- **source:** onboarding
- **slug:** `hotel-ristorante-sardus-pater-buggerru`
- **città:** Buggerru
- **indirizzo:** Loc, 09010 Portixeddu CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-sardus-pater-buggerru
- **sito:** http://www.hotelsarduspater.it/
- **Google Maps:** https://maps.google.com/?cid=4704988171283614695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-sardus-pater-buggerru.it.html

### 28. Il Timone B&B Buggerru
- **id:** `137348fe-d384-4e39-8288-1bdc47e7a3ff`
- **source:** onboarding
- **slug:** `il-timone-b-b-buggerru-buggerru`
- **città:** Buggerru
- **indirizzo:** Via Pietro Nenni, 28, 09010 Buggerru CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-timone-b-b-buggerru-buggerru
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17400802891047456921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-timone-b-b-buggerru-buggerru.it.html

### 29. LVG Hotel Collection - La Rosa dei Venti
- **id:** `aef0f719-2d56-464a-b0d2-e54a17b26470`
- **source:** onboarding
- **slug:** `lvg-hotel-collection-la-rosa-dei-venti-buggerru`
- **città:** Buggerru
- **indirizzo:** Via Roma, 11, 09010 Buggerru CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lvg-hotel-collection-la-rosa-dei-venti-buggerru
- **sito:** https://www.lvghotelcollection.com/portfolio/hotel-la-rosa-dei-venti-buggerru/
- **Google Maps:** https://maps.google.com/?cid=5927751196037928247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lvg-hotel-collection-la-rosa-dei-venti-buggerru.it.html

### 30. Ostello Henry Buggerru
- **id:** `0d61136c-648a-4c5f-ad93-43a7451311bd`
- **source:** onboarding
- **slug:** `ostello-henry-buggerru-buggerru`
- **città:** Buggerru
- **indirizzo:** Via del Minatore, 71, 09010 Buggerru CI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-henry-buggerru-buggerru
- **sito:** http://buggerru.com.es/
- **Google Maps:** https://maps.google.com/?cid=4115873764467595388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-henry-buggerru-buggerru.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

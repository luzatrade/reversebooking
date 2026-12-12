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

## Batch 403 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Corallo Residence Portorosa
- **id:** `df62ed06-5625-4760-bb93-6434d8912502`
- **source:** onboarding
- **slug:** `corallo-residence-portorosa-furnari`
- **città:** Furnari
- **indirizzo:** Complesso turistico Portorosa, Via Prestipaolo, 98054 Furnari ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corallo-residence-portorosa-furnari
- **sito:** http://www.coralloresidence.eu/
- **Google Maps:** https://maps.google.com/?cid=9279186057073517755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corallo-residence-portorosa-furnari.it.html

### 2. Home and Relax
- **id:** `5e838472-423e-46af-b048-290172eced3c`
- **source:** onboarding
- **slug:** `home-and-relax-furnari`
- **città:** Furnari
- **indirizzo:** Via Risorgimento, 98054 Furnari ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/home-and-relax-furnari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13321972784742147776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/home-and-relax-furnari.it.html

### 3. Hotel Atlantis
- **id:** `6af2ecdd-8cb6-429f-9e9c-056f3fe3fb90`
- **source:** onboarding
- **slug:** `hotel-atlantis-furnari`
- **città:** Furnari
- **indirizzo:** Via Prestipaolo, 1, 98054 Furnari ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-atlantis-furnari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8770937144997826785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-atlantis-furnari.it.html

### 4. La Casa di Mariù
- **id:** `bf31791e-14bc-4fdf-8de7-84e1ed2e3911`
- **source:** onboarding
- **slug:** `la-casa-di-mariu-furnari`
- **città:** Furnari
- **indirizzo:** Contrada S. Filippo, 1, 98054 Furnari ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-mariu-furnari
- **sito:** https://la-casa-di-mariu.miglioriviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=9680455240925526419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-mariu-furnari.it.html

### 5. Laguna Azzurra Portorosa
- **id:** `9778843e-1b13-4426-a0f9-cd3c2151cc4d`
- **source:** onboarding
- **slug:** `laguna-azzurra-portorosa-furnari`
- **città:** Furnari
- **indirizzo:** Via Prestipaolo, 98054 Porto Rosa, ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/laguna-azzurra-portorosa-furnari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5590221776876217173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/laguna-azzurra-portorosa-furnari.it.html

### 6. Portorosa Village
- **id:** `b95ce27f-9ff9-4b26-8617-776f97d16a31`
- **source:** onboarding
- **slug:** `portorosa-village-furnari`
- **città:** Furnari
- **indirizzo:** Via Prestipaolo, 27, 98054 Tonnarella ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/portorosa-village-furnari
- **sito:** http://www.portorosavillage.com/
- **Google Maps:** https://maps.google.com/?cid=5148126609632698939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/portorosa-village-furnari.it.html

### 7. Residence Baia dei Delfini
- **id:** `e7a8543a-54da-4e99-bace-356b8290843a`
- **source:** onboarding
- **slug:** `residence-baia-dei-delfini-furnari`
- **città:** Furnari
- **indirizzo:** Via Prestipaolo, 98054 Tonnarella ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-baia-dei-delfini-furnari
- **sito:** http://www.residencebaiadeidelfini.it/
- **Google Maps:** https://maps.google.com/?cid=10541872651392046463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-baia-dei-delfini-furnari.it.html

### 8. Tindari Resort
- **id:** `8cdeab70-29a0-4f9e-bde9-8971809e8056`
- **source:** onboarding
- **slug:** `tindari-resort-furnari`
- **città:** Furnari
- **indirizzo:** Via Prestipaolo, 27, 98054 Furnari ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tindari-resort-furnari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1234927612053422719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tindari-resort-furnari.it.html

### 9. VOI Baia di Tindari Resort
- **id:** `106a183e-1838-42c0-a99d-d43e531ee22e`
- **source:** onboarding
- **slug:** `voi-baia-di-tindari-resort-furnari`
- **città:** Furnari
- **indirizzo:** Via Vespri Siciliani, 98054 Furnari ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/voi-baia-di-tindari-resort-furnari
- **sito:** https://www.voihotels.com/resort/voi-baia-di-tindari?utm_source=google&utm_medium=organic&utm_campaign=google_business_profile&utm_content=baia_di_tindari
- **Google Maps:** https://maps.google.com/?cid=16312760343920865456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/voi-baia-di-tindari-resort-furnari.it.html

### 10. Furore Grand Hotel
- **id:** `1dcb0ca9-7c5a-492c-982b-6b4f306c5d47`
- **source:** onboarding
- **slug:** `furore-grand-hotel-agerola`
- **città:** Furore
- **indirizzo:** Via Dell'Amore, 2, 84010 Furore SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/furore-grand-hotel-agerola
- **sito:** http://www.furoregrandhotel.com/
- **Google Maps:** https://maps.google.com/?cid=15172498456091265501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/furore-grand-hotel-agerola.it.html

### 11. Ca Villa Club Agriturismo
- **id:** `850d3815-c39d-48aa-b012-520d3a99576c`
- **source:** onboarding
- **slug:** `ca-villa-club-agriturismo-gabiano`
- **città:** Gabiano
- **indirizzo:** Via Santo Stefano, 19, 15020 Gabiano AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-villa-club-agriturismo-gabiano
- **sito:** http://www.ca-villa.it/
- **Google Maps:** https://maps.google.com/?cid=6793713094243056108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-villa-club-agriturismo-gabiano.it.html

### 12. Resort Castello di Gabiano
- **id:** `4062e928-712e-4030-9a7b-312dac06490f`
- **source:** onboarding
- **slug:** `resort-castello-di-gabiano-gabiano`
- **città:** Gabiano
- **indirizzo:** Via S. Defendente, 15020 Gabiano AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-castello-di-gabiano-gabiano
- **sito:** https://www.castellodigabiano.it/
- **Google Maps:** https://maps.google.com/?cid=10480416619460661810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-castello-di-gabiano-gabiano.it.html

### 13. Hotel Fior di Roccia
- **id:** `d4c1ba73-fa4c-45b8-b069-a1d7772babf6`
- **source:** onboarding
- **slug:** `hotel-fior-di-roccia-campiglia-cervo`
- **città:** Gaby
- **indirizzo:** Fraz. Gattinery, 3, 11020 Gaby AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fior-di-roccia-campiglia-cervo
- **sito:** http://www.hotelfiordiroccia.it/
- **Google Maps:** https://maps.google.com/?cid=13866669376786631492&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fior-di-roccia-campiglia-cervo.it.html

### 14. Le Camere di Naturalys - ospitalità in azienda agricola
- **id:** `96e9aca2-022d-4845-9d9c-cc6a4107efe0`
- **source:** onboarding
- **slug:** `le-camere-di-naturalys-ospitalita-in-azienda-agr-campiglia-cervo`
- **città:** Gaby
- **indirizzo:** frazione Zuino 16, 11020 Gaby AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-di-naturalys-ospitalita-in-azienda-agr-campiglia-cervo
- **sito:** https://www.naturalys.it/camere/
- **Google Maps:** https://maps.google.com/?cid=12132419492219378018&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-di-naturalys-ospitalita-in-azienda-agr-campiglia-cervo.it.html

### 15. Le Relais du Boucher
- **id:** `5c6654d7-81ed-4ae4-98ff-53c5674d8837`
- **source:** onboarding
- **slug:** `le-relais-du-boucher-campertogno`
- **città:** Gaby
- **indirizzo:** Località Kiamourseyra, 24, 11020 Gaby AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-relais-du-boucher-campertogno
- **sito:** http://www.lerelais.it/
- **Google Maps:** https://maps.google.com/?cid=12442096214739246378&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-relais-du-boucher-campertogno.it.html

### 16. Motel Cuore Cremona
- **id:** `465031ad-167f-4a53-b9d0-f80939cdde24`
- **source:** onboarding
- **slug:** `motel-cuore-cremona-alfianello`
- **città:** Gadesco-Pieve Delmona
- **indirizzo:** Via Arti e Mestieri, 5, 26030 Gadesco-Pieve Delmona CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-cuore-cremona-alfianello
- **sito:** http://www.motelcuore.it/
- **Google Maps:** https://maps.google.com/?cid=5310162052346895755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-cuore-cremona-alfianello.it.html

### 17. Sa Stiddiosa Guesthouse
- **id:** `fb9a133d-467f-41e1-bee0-867d577f108c`
- **source:** onboarding
- **slug:** `sa-stiddiosa-guesthouse-gadoni`
- **città:** Gadoni
- **indirizzo:** Via Umberto I, 17, 08030 Gadoni NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-stiddiosa-guesthouse-gadoni
- **sito:** https://www.gadoniturismo.it/contattaci/
- **Google Maps:** https://maps.google.com/?cid=4711324366870285247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-stiddiosa-guesthouse-gadoni.it.html

### 18. Alcantara Resort di Charme Adults Only Hotel
- **id:** `73a8290c-95ff-411b-81cc-51bbeb115a31`
- **source:** onboarding
- **slug:** `alcantara-resort-di-charme-adults-only-hotel-gaggi`
- **città:** Gaggi
- **indirizzo:** Via Colonnello F. Mannino 7, 98030 Gaggi ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alcantara-resort-di-charme-adults-only-hotel-gaggi
- **sito:** http://www.alcantararesort.it/
- **Google Maps:** https://maps.google.com/?cid=7243060714924770313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alcantara-resort-di-charme-adults-only-hotel-gaggi.it.html

### 19. B&B Civico 115 - Gaggi (ME)
- **id:** `ace064d4-4259-479b-96d3-de45659f8cb5`
- **source:** onboarding
- **slug:** `b-b-civico-115-gaggi-me-gaggi`
- **città:** Gaggi
- **indirizzo:** Via Umberto, 115, 98030 Gaggi ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-civico-115-gaggi-me-gaggi
- **sito:** https://beb.it/civico115/it/
- **Google Maps:** https://maps.google.com/?cid=3209593678123942494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-civico-115-gaggi-me-gaggi.it.html

### 20. Hotel Eliseo
- **id:** `da3fe432-4b71-42d9-a9c9-9ec54809565e`
- **source:** onboarding
- **slug:** `hotel-eliseo-gaggi`
- **città:** Gaggi
- **indirizzo:** Via Consolare Valeria, 1, 98035 Giardini Naxos ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eliseo-gaggi
- **sito:** http://www.hoteleliseo.biz/
- **Google Maps:** https://maps.google.com/?cid=8410019201854431972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eliseo-gaggi.it.html

### 21. Il Borgo Alcantara
- **id:** `5e5916f8-b242-460c-88a6-23eeb433a505`
- **source:** onboarding
- **slug:** `il-borgo-alcantara-gaggi`
- **città:** Gaggi
- **indirizzo:** SP81, 95012 Mitogio CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-alcantara-gaggi
- **sito:** https://www.ilborgoalcantara.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=18130837466563453684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-alcantara-gaggi.it.html

### 22. La Porta dell'Alcantara
- **id:** `ca4aaf37-85da-4704-a3a6-45e36f151dab`
- **source:** onboarding
- **slug:** `la-porta-dell-alcantara-gaggi`
- **città:** Gaggi
- **indirizzo:** Via Provinciale, 12, 98030 Gaggi ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-porta-dell-alcantara-gaggi
- **sito:** https://francescorecommends.eu/la-porta-dell-39-alcantara-italy
- **Google Maps:** https://maps.google.com/?cid=6174526500034712515&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-porta-dell-alcantara-gaggi.it.html

### 23. Lucia & Giovanni B&b
- **id:** `32ff3cb9-c528-4f0f-a232-ac8a903779da`
- **source:** onboarding
- **slug:** `lucia-giovanni-b-b-gaggi`
- **città:** Gaggi
- **indirizzo:** Via Montello,21 angolo, Via Regina Margherita, 98035 Giardini Naxos ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lucia-giovanni-b-b-gaggi
- **sito:** https://napolit.cyou/lucia-giovanni-qwklws
- **Google Maps:** https://maps.google.com/?cid=3619651206293760629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lucia-giovanni-b-b-gaggi.it.html

### 24. Villa Seta Bed & Breakfast
- **id:** `aa328edf-f5c3-40dc-8d21-0271e5c25e65`
- **source:** onboarding
- **slug:** `villa-seta-bed-breakfast-gaggi`
- **città:** Gaggi
- **indirizzo:** Via della Seta, 2, 98035 Chianchitta-pallio ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-seta-bed-breakfast-gaggi
- **sito:** https://www.villaseta.com/
- **Google Maps:** https://maps.google.com/?cid=18422835413134319608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-seta-bed-breakfast-gaggi.it.html

### 25. ANTICA LOCANDA LA POSTA
- **id:** `c126f59f-4c3a-4aa3-9040-7b09245af230`
- **source:** onboarding
- **slug:** `antica-locanda-la-posta-gaggio-montano`
- **città:** Gaggio Montano
- **indirizzo:** Via Roma, 95, 40041 Gaggio Montano BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-locanda-la-posta-gaggio-montano
- **sito:** http://www.lapostagaggio.it/
- **Google Maps:** https://maps.google.com/?cid=13960456619057420943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-locanda-la-posta-gaggio-montano.it.html

### 26. Albergo Cala Luna
- **id:** `8533c36c-fb84-44b1-bf53-0fea15295685`
- **source:** onboarding
- **slug:** `albergo-cala-luna-gaglianico`
- **città:** Gaglianico
- **indirizzo:** Via Antonio Gramsci, 145, 13894 Gaglianico BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cala-luna-gaglianico
- **sito:** https://www.hotelcalaluna.it/contact.php
- **Google Maps:** https://maps.google.com/?cid=9424310954457795901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cala-luna-gaglianico.it.html

### 27. il Vecchio Olmo
- **id:** `bc389f21-9e78-4513-a97b-679bb410bf58`
- **source:** onboarding
- **slug:** `il-vecchio-olmo-gagliano-aterno`
- **città:** Gagliano Aterno
- **indirizzo:** Via Lugnano, 67020 Gagliano Aterno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vecchio-olmo-gagliano-aterno
- **sito:** https://ivanrecommends.eu/il-vecchio-olmo-italy
- **Google Maps:** https://maps.google.com/?cid=7498940725213746391&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vecchio-olmo-gagliano-aterno.it.html

### 28. La Casa di Angizia
- **id:** `5e29f0d8-85d9-48aa-b02c-776380022b30`
- **source:** onboarding
- **slug:** `la-casa-di-angizia-gagliano-aterno`
- **città:** Gagliano Aterno
- **indirizzo:** Via Fara, 33, 67020 Gagliano Aterno AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-angizia-gagliano-aterno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6723244582716074881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-angizia-gagliano-aterno.it.html

### 29. B&B RB
- **id:** `6011da95-5b2b-4eed-9aa2-bcc541ba3480`
- **source:** onboarding
- **slug:** `b-b-rb-gaiba`
- **città:** Gaiba
- **indirizzo:** Via Giovecca, 65, 45030 Gaiba RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rb-gaiba
- **sito:** https://www.beb-rb.it/
- **Google Maps:** https://maps.google.com/?cid=14721314415955090123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rb-gaiba.it.html

### 30. Il Nocciolo
- **id:** `39bb74f9-7a1f-4a79-80e7-2c35a9cf7f2c`
- **source:** onboarding
- **slug:** `il-nocciolo-gaiola`
- **città:** Gaiola
- **indirizzo:** frazione Bedoira, 17, 12010 Gaiola CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-nocciolo-gaiola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8248102730532520761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-nocciolo-gaiola.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 559 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Casa Linda Affitta Camere Rozzano
- **id:** `58d1b649-64ed-49e4-9f67-d738ef161c8d`
- **source:** onboarding
- **slug:** `casa-linda-affitta-camere-rozzano-rozzano`
- **città:** Rozzano
- **indirizzo:** Viale Palmiro Togliatti, 140, 20089 Rozzano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-linda-affitta-camere-rozzano-rozzano
- **sito:** https://linda.affittacamererozzano.com/
- **Google Maps:** https://maps.google.com/?cid=8818255506262000295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-linda-affitta-camere-rozzano-rozzano.it.html

### 2. Corte Milano
- **id:** `56797a24-824e-4844-9fe1-d502ca7af754`
- **source:** onboarding
- **slug:** `corte-milano-rozzano`
- **città:** Rozzano
- **indirizzo:** Via Alessandro Manzoni, 7/A, 20089 Rozzano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-milano-rozzano
- **sito:** http://www.cortemilano.it/
- **Google Maps:** https://maps.google.com/?cid=5798564506732514768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-milano-rozzano.it.html

### 3. CR B&B Rozzano (CR GROUP)
- **id:** `07eac8cd-3247-4d6b-ad14-c232e9f6e786`
- **source:** onboarding
- **slug:** `cr-b-b-rozzano-cr-group-rozzano`
- **città:** Rozzano
- **indirizzo:** Viale Monte Amiata, 51, 20089 Rozzano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cr-b-b-rozzano-cr-group-rozzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15738327662110938723&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cr-b-b-rozzano-cr-group-rozzano.it.html

### 4. Hotel Forum
- **id:** `09f8482d-12ee-4c9d-baa6-cb29934e817c`
- **source:** onboarding
- **slug:** `hotel-forum-rozzano`
- **città:** Rozzano
- **indirizzo:** Viale Lombardia, 64, 20089 Rozzano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-forum-rozzano
- **sito:** http://www.forumhotelrozzano.it/
- **Google Maps:** https://maps.google.com/?cid=16242645491284499170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-forum-rozzano.it.html

### 5. Hotel Ristorante Sbranetta S.R.L.
- **id:** `58d8fd97-e629-4cd3-86b0-72c2b35e624d`
- **source:** onboarding
- **slug:** `hotel-ristorante-sbranetta-s-r-l-rozzano`
- **città:** Rozzano
- **indirizzo:** Via Mincio, 24/26, 20089 Rozzano MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-sbranetta-s-r-l-rozzano
- **sito:** http://www.hotelsbranetta.com/
- **Google Maps:** https://maps.google.com/?cid=13136558629132452428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-sbranetta-s-r-l-rozzano.it.html

### 6. Borgo Borromeo
- **id:** `f5e562bc-7cef-49fd-9df5-e08cc6b608e0`
- **source:** onboarding
- **slug:** `borgo-borromeo-rubano`
- **città:** Rubano
- **indirizzo:** Via Borromeo, 91, 35030 Rubano PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-borromeo-rubano
- **sito:** http://www.borgoborromeo.it/
- **Google Maps:** https://maps.google.com/?cid=5114065817269410767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-borromeo-rubano.it.html

### 7. Dimora di Bosco room & breakfast
- **id:** `04351d20-ab19-48c6-a9fe-a7343f37eaaf`
- **source:** onboarding
- **slug:** `dimora-di-bosco-room-breakfast-rubano`
- **città:** Rubano
- **indirizzo:** via d. manin, 5, 35030 Rubano PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-di-bosco-room-breakfast-rubano
- **sito:** http://www.dimoradibosco.it/
- **Google Maps:** https://maps.google.com/?cid=4641601825676561101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-di-bosco-room-breakfast-rubano.it.html

### 8. Albergo Aqvila D'Oro
- **id:** `d34bf356-5b2f-4a30-9edf-1cb35fd15cea`
- **source:** onboarding
- **slug:** `albergo-aqvila-d-oro-campogalliano`
- **città:** Rubiera
- **indirizzo:** Piazza Ventiquattro Maggio, 3, 42048 Rubiera RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-aqvila-d-oro-campogalliano
- **sito:** http://www.arnaldoaquiladoro.com/
- **Google Maps:** https://maps.google.com/?cid=3302491080493227066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-aqvila-d-oro-campogalliano.it.html

### 9. Hotel Fontana
- **id:** `40b640cc-0312-407c-bf81-473a39b54218`
- **source:** onboarding
- **slug:** `hotel-fontana-campogalliano`
- **città:** Rubiera
- **indirizzo:** VIA MULINO DELLA VALLE, 1, 42048 Rubiera RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fontana-campogalliano
- **sito:** https://hotel-fontana.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=11286915910417869111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fontana-campogalliano.it.html

### 10. la Brunita
- **id:** `318e41a9-f3e2-48f3-88e5-eedb64b433b4`
- **source:** onboarding
- **slug:** `la-brunita-campogalliano`
- **città:** Rubiera
- **indirizzo:** Via Secchia, 2, 42048 Rubiera RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-brunita-campogalliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3938739869474428952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-brunita-campogalliano.it.html

### 11. Sun Hotel
- **id:** `b01372bc-ac64-4f18-8baf-741d44fec191`
- **source:** onboarding
- **slug:** `sun-hotel-campogalliano`
- **città:** Rubiera
- **indirizzo:** Via Palmiro Togliatti, 1 H, 42048 Rubiera RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sun-hotel-campogalliano
- **sito:** http://www.sunhotel.it/
- **Google Maps:** https://maps.google.com/?cid=10034703350034917760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sun-hotel-campogalliano.it.html

### 12. Agriturismo Pelos
- **id:** `08972286-96ee-4d7d-bd98-ac674c5ea67d`
- **source:** onboarding
- **slug:** `agriturismo-pelos-ruda`
- **città:** Ruda
- **indirizzo:** Via Udine, 38, 33050 Ruda UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-pelos-ruda
- **sito:** http://www.agriturismopelos.it/
- **Google Maps:** https://maps.google.com/?cid=15436696848313906738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-pelos-ruda.it.html

### 13. Sard Paradise
- **id:** `662fa693-e4b1-4582-9986-407afbb94834`
- **source:** onboarding
- **slug:** `sard-paradise-ruinas`
- **città:** Ruinas
- **indirizzo:** Via Gallistru, 25, 09085 Ruinas OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sard-paradise-ruinas
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18173296150864769714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sard-paradise-ruinas.it.html

### 14. Agriroom
- **id:** `08d31513-5494-4a59-8895-9c0eeade3f4b`
- **source:** onboarding
- **slug:** `agriroom-rumo`
- **città:** Rumo
- **indirizzo:** Mocenigo di Rumo, via san Vigilio 12 Via san Vigilio 12, Mocenigo di, 38020 Rumo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriroom-rumo
- **sito:** http://www.agriroom.it/
- **Google Maps:** https://maps.google.com/?cid=14088193914736781850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriroom-rumo.it.html

### 15. Bed and breakfast Ruoti 1885
- **id:** `b7f0d415-1072-4516-a000-9ab045ed3efd`
- **source:** onboarding
- **slug:** `bed-and-breakfast-ruoti-1885-ruoti`
- **città:** Ruoti
- **indirizzo:** Str. Ponte, 7, 85056 Ruoti PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-ruoti-1885-ruoti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14605207470186815712&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-ruoti-1885-ruoti.it.html

### 16. Hotel Natura
- **id:** `dbe182ef-4dfb-47ba-ace7-febbd87caa74`
- **source:** onboarding
- **slug:** `hotel-natura-ruoti`
- **città:** Ruoti
- **indirizzo:** CONTRADA ABETINA, 2, 85056 Ruoti PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-natura-ruoti
- **sito:** http://www.hotelnatura.it/
- **Google Maps:** https://maps.google.com/?cid=11220404948642391263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-natura-ruoti.it.html

### 17. San Lorenzo B&B
- **id:** `34cb3b58-f1fe-45a1-95fa-b635e49520c9`
- **source:** onboarding
- **slug:** `san-lorenzo-b-b-ruoti`
- **città:** Ruoti
- **indirizzo:** Str. Taverna Penta, 8, 85056 Ruoti PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-lorenzo-b-b-ruoti
- **sito:** https://www.facebook.com/share/1BTRR9Me3w/?mibextid=wwXIfr
- **Google Maps:** https://maps.google.com/?cid=12578226557747584919&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-lorenzo-b-b-ruoti.it.html

### 18. White Room
- **id:** `98c438b9-f726-4f7b-af1f-9345706f02ff`
- **source:** onboarding
- **slug:** `white-room-ruoti`
- **città:** Ruoti
- **indirizzo:** C/da Costa Del Canneto, snc, 85056 Ruoti PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/white-room-ruoti
- **sito:** https://www.whiteroom.name/
- **Google Maps:** https://maps.google.com/?cid=13034506052879952211&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/white-room-ruoti.it.html

### 19. B&B La Palazza
- **id:** `6022e5de-bbcc-44ba-9990-2931fa7edc98`
- **source:** onboarding
- **slug:** `b-b-la-palazza-russi`
- **città:** Russi
- **indirizzo:** Via Palazza, 9, 48026 Russi RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-palazza-russi
- **sito:** http://www.la-palazza.it/
- **Google Maps:** https://maps.google.com/?cid=2515121352025162533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-palazza-russi.it.html

### 20. Dimora Storica Palazzo Didonna
- **id:** `ff313017-436e-403b-9cd5-1af23affc2f4`
- **source:** onboarding
- **slug:** `dimora-storica-palazzo-didonna-rutigliano`
- **città:** Rutigliano
- **indirizzo:** Via Diego Martinelli, 24, 70018 Rutigliano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-storica-palazzo-didonna-rutigliano
- **sito:** http://www.palazzodidonna.it/
- **Google Maps:** https://maps.google.com/?cid=12894968520813321610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-storica-palazzo-didonna-rutigliano.it.html

### 21. Masseria Agrituristica Lama San Giorgio
- **id:** `4816898f-7fc0-4610-89d8-ab978bb8f9f0`
- **source:** onboarding
- **slug:** `masseria-agrituristica-lama-san-giorgio-barzan`
- **città:** Rutigliano
- **indirizzo:** SP84, km 8.700, 70018 Rutigliano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-agrituristica-lama-san-giorgio-barzan
- **sito:** https://lamasangiorgio.it/
- **Google Maps:** https://maps.google.com/?cid=502837200436096724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-agrituristica-lama-san-giorgio-barzan.it.html

### 22. Via del Mare Apulia B&B Spa Suite
- **id:** `ee475e3c-9f70-440c-889f-5f1226b22a75`
- **source:** onboarding
- **slug:** `via-del-mare-apulia-b-b-spa-suite-al`
- **città:** Rutigliano
- **indirizzo:** SP111, 70018 Rutigliano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-del-mare-apulia-b-b-spa-suite-al
- **sito:** https://www.viadelmareapuliabnb.com/
- **Google Maps:** https://maps.google.com/?cid=14160397694396652939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-del-mare-apulia-b-b-spa-suite-al.it.html

### 23. A' Vadera
- **id:** `3ba91117-bc61-4a82-a713-61ca271a59bf`
- **source:** onboarding
- **slug:** `a-vadera-ruviano`
- **città:** Ruviano
- **indirizzo:** Via castello, 24, 81010 Ruviano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-vadera-ruviano
- **sito:** https://a-vadera.italiaholiday.top/
- **Google Maps:** https://maps.google.com/?cid=10782647283984289040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-vadera-ruviano.it.html

### 24. La Dimora di Euterpe
- **id:** `eaf189b8-87d5-4098-804c-0fccbd6c0ea6`
- **source:** onboarding
- **slug:** `la-dimora-di-euterpe-ruviano`
- **città:** Ruviano
- **indirizzo:** Via Orientale, 22, 81010 Ruviano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-di-euterpe-ruviano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4863607561916523296&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-di-euterpe-ruviano.it.html

### 25. La terrazza sul Volturno B&B
- **id:** `f28afaaf-2f77-43dc-9eeb-0ee31eb57bbc`
- **source:** onboarding
- **slug:** `la-terrazza-sul-volturno-b-b-amorosi`
- **città:** Ruviano
- **indirizzo:** SP49, 151, 81010 Ruviano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-sul-volturno-b-b-amorosi
- **sito:** https://www.laterrazzasulvolturno.it/
- **Google Maps:** https://maps.google.com/?cid=9190620428368103162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-sul-volturno-b-b-amorosi.it.html

### 26. Ruviano La Torre
- **id:** `48e0a1ad-e25b-4260-9ac0-583721485b8e`
- **source:** onboarding
- **slug:** `ruviano-la-torre-ruviano`
- **città:** Ruviano
- **indirizzo:** Via Orientale, 1, 81010 Ruviano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ruviano-la-torre-ruviano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4710037498182051240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ruviano-la-torre-ruviano.it.html

### 27. B&B La Torre
- **id:** `78accece-b4e7-4120-b1f6-24f0da596e5d`
- **source:** onboarding
- **slug:** `b-b-la-torre-ruvo-del-monte`
- **città:** Ruvo del Monte
- **indirizzo:** Piazza Cavour, 10, 85020 Ruvo del Monte PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-torre-ruvo-del-monte
- **sito:** https://ruvolatorre.it/
- **Google Maps:** https://maps.google.com/?cid=6428403051105082864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-torre-ruvo-del-monte.it.html

### 28. Locanda al Giglio d' Oro
- **id:** `3e73b04f-8461-43f1-acfd-38678eb5be2c`
- **source:** onboarding
- **slug:** `locanda-al-giglio-d-oro-ruvo-del-monte`
- **città:** Ruvo del Monte
- **indirizzo:** Contrada Serra S. Andrea, 2, 85020 Ruvo del Monte PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-al-giglio-d-oro-ruvo-del-monte
- **sito:** http://www.locandaalgigliodoro.it/
- **Google Maps:** https://maps.google.com/?cid=10888698190981624213&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-al-giglio-d-oro-ruvo-del-monte.it.html

### 29. Agriturismo Rocca dei Marchesi Brescia
- **id:** `fc2dfba1-20d9-4a76-9e27-d3b6b0d1bee6`
- **source:** onboarding
- **slug:** `agriturismo-rocca-dei-marchesi-brescia-sabbio-chiese`
- **città:** Sabbio Chiese
- **indirizzo:** Via Silvio Moretti, 86, 25070 Sabbio Chiese BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-rocca-dei-marchesi-brescia-sabbio-chiese
- **sito:** http://www.roccadeimarchesi.com/
- **Google Maps:** https://maps.google.com/?cid=7329259374277010364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-rocca-dei-marchesi-brescia-sabbio-chiese.it.html

### 30. B&B Casa di Stella
- **id:** `e4533b98-9f05-46aa-8b15-bbad0349c778`
- **source:** onboarding
- **slug:** `b-b-casa-di-stella-sabbio-chiese`
- **città:** Sabbio Chiese
- **indirizzo:** Via S. Martino, 118, 25070 Sabbio Chiese BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-di-stella-sabbio-chiese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13360204434963870535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-di-stella-sabbio-chiese.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 087 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B del Villaggio
- **id:** `a0e6c781-abbc-4af0-8ad7-4bebbfea5f5b`
- **source:** onboarding
- **slug:** `b-b-del-villaggio-argentera`
- **città:** Argentera
- **indirizzo:** Via Nazionale, 1, 12010 Villaggio Primavera CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-villaggio-argentera
- **sito:** https://passaggioalpino.it/alloggi/bnb-del-villaggio/
- **Google Maps:** https://maps.google.com/?cid=6784996638844792924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-villaggio-argentera.it.html

### 2. Rifugio della Pace
- **id:** `55167e85-277f-4031-a5a0-97560b3a2a06`
- **source:** onboarding
- **slug:** `rifugio-della-pace-argentera`
- **città:** Argentera
- **indirizzo:** SS21 - Colle della maddalena, 12010 Val d'Oronaye, Francia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-della-pace-argentera
- **sito:** http://www.rifugivallestura.it/i-rifugi/rifugio-della-pace
- **Google Maps:** https://maps.google.com/?cid=6766775050517095160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-della-pace-argentera.it.html

### 3. Azienda Agricola Il Casale
- **id:** `360169af-4d18-4a6f-8dbe-972f18f54c29`
- **source:** onboarding
- **slug:** `azienda-agricola-il-casale-argusto`
- **città:** Argusto
- **indirizzo:** SP144, 88060 Argusto CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-il-casale-argusto
- **sito:** https://www.airbnb.com/h/azienda-agricola-ilcasale
- **Google Maps:** https://maps.google.com/?cid=1148591956537393431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-il-casale-argusto.it.html

### 4. Hotel La Ginestra
- **id:** `49ef89bc-c1c2-4128-bfcb-b445b52b5fb1`
- **source:** onboarding
- **slug:** `hotel-la-ginestra-argusto`
- **città:** Argusto
- **indirizzo:** Via Don Luigi Sturzo, 11, 88060 Montepaone Lido CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-ginestra-argusto
- **sito:** http://www.laginestrahotel.it/
- **Google Maps:** https://maps.google.com/?cid=14856093241008216042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-ginestra-argusto.it.html

### 5. Hotel Residence Ristorante Baia dell’est
- **id:** `899ccf75-b7b2-40e9-a0d2-69ff944781d1`
- **source:** onboarding
- **slug:** `hotel-residence-ristorante-baia-dell-est-argusto`
- **città:** Argusto
- **indirizzo:** Località Caminia, 88069 Stalettì CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-ristorante-baia-dell-est-argusto
- **sito:** https://www.baiadellest.com/
- **Google Maps:** https://maps.google.com/?cid=3660846558749303039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-ristorante-baia-dell-est-argusto.it.html

### 6. Hotel Ristorante Villa Susy
- **id:** `df769e9b-74d3-4c81-a3e3-793e5a8d776d`
- **source:** onboarding
- **slug:** `hotel-ristorante-villa-susy-argusto`
- **città:** Argusto
- **indirizzo:** Viale J.F. Kennedy, 35, 88060 Marina di Davoli CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-villa-susy-argusto
- **sito:** http://www.villa-susy.com/
- **Google Maps:** https://maps.google.com/?cid=15617255133598027758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-villa-susy-argusto.it.html

### 7. Le Vie Mediterranee
- **id:** `f6fe56b5-e855-4954-8938-16e3470597af`
- **source:** onboarding
- **slug:** `le-vie-mediterranee-argusto`
- **città:** Argusto
- **indirizzo:** Corso Vittorio Emanuele III, Via Regina Margherita, 2, 88060 Torre di Ruggiero CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-vie-mediterranee-argusto
- **sito:** https://fernandostravelexperience.eu/le-vie-mediterranee-italy
- **Google Maps:** https://maps.google.com/?cid=10506319712672271765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-vie-mediterranee-argusto.it.html

### 8. Tenuta CRETA ROSSA
- **id:** `eb7c46fc-a5e2-424f-b466-d549b23f0f80`
- **source:** onboarding
- **slug:** `tenuta-creta-rossa-argusto`
- **città:** Argusto
- **indirizzo:** Contrada Giantomasi, snc, 88060 Torre di Ruggiero CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-creta-rossa-argusto
- **sito:** https://www.instagram.com/tenuta_creta_rossa?igsh=Y3ByenFpZnZpZ2ox
- **Google Maps:** https://maps.google.com/?cid=11231378712738427813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-creta-rossa-argusto.it.html

### 9. B&b La Noce
- **id:** `27790bb0-f3e4-4835-a455-ff940e91a5f7`
- **source:** onboarding
- **slug:** `b-b-la-noce-ari`
- **città:** Ari
- **indirizzo:** Str. dell'Acquedotto, 12, 66100 Chieti Scalo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-noce-ari
- **sito:** http://m.bb30.it/str.asp?id=20757
- **Google Maps:** https://maps.google.com/?cid=7848715210238743412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-noce-ari.it.html

### 10. Mé Besito
- **id:** `ff76ae61-caa6-439c-8c9e-8ebe98a53ad9`
- **source:** onboarding
- **slug:** `me-besito-ari`
- **città:** Ari
- **indirizzo:** Via S. Maria, 130, 66010 Ari CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/me-besito-ari
- **sito:** http://www.mebesito.com/
- **Google Maps:** https://maps.google.com/?cid=2359248258238289949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/me-besito-ari.it.html

### 11. Affitta Camere La Casa di Ninna
- **id:** `a9584b11-1153-4d3d-bf73-c8ac2a228caa`
- **source:** onboarding
- **slug:** `affitta-camere-la-casa-di-ninna-ariano-irpino`
- **città:** Ariano Irpino
- **indirizzo:** Contrada Foresta, 33, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affitta-camere-la-casa-di-ninna-ariano-irpino
- **sito:** http://lacasadi-ninna.com.es/
- **Google Maps:** https://maps.google.com/?cid=17646737617297674016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affitta-camere-la-casa-di-ninna-ariano-irpino.it.html

### 12. Agriturismo Antica Masseria Lo Conte B&B, sala eventi
- **id:** `8371ab5f-dc6f-458c-8579-34703a23c3fc`
- **source:** onboarding
- **slug:** `agriturismo-antica-masseria-lo-conte-b-b-sala-ev-accadia`
- **città:** Ariano Irpino
- **indirizzo:** Via Torreamando, 99, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-antica-masseria-lo-conte-b-b-sala-ev-accadia
- **sito:** https://www.masserialoconte.it/
- **Google Maps:** https://maps.google.com/?cid=8885419218831077872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-antica-masseria-lo-conte-b-b-sala-ev-accadia.it.html

### 13. Agriturismo San Tommaso
- **id:** `892af540-8281-44d0-9712-b61222214ba7`
- **source:** onboarding
- **slug:** `agriturismo-san-tommaso-ariano-irpino`
- **città:** Ariano Irpino
- **indirizzo:** Contrada S. Tommaso, 12, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-tommaso-ariano-irpino
- **sito:** https://www.agriturismosantommaso.it/
- **Google Maps:** https://maps.google.com/?cid=8351423081004915662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-tommaso-ariano-irpino.it.html

### 14. B&B Dimora Peluso - Melito Irpino AV - Irpinia
- **id:** `dab535fe-7d23-4810-a48c-6ddf78b79d55`
- **source:** onboarding
- **slug:** `b-b-dimora-peluso-melito-irpino-av-irpinia-ariano-irpino`
- **città:** Ariano Irpino
- **indirizzo:** 83030 Cozza AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-peluso-melito-irpino-av-irpinia-ariano-irpino
- **sito:** http://www.bebdimorapeluso.it/
- **Google Maps:** https://maps.google.com/?cid=10456516916585263418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-peluso-melito-irpino-av-irpinia-ariano-irpino.it.html

### 15. B&B La Reggia
- **id:** `449e50cc-33f9-4386-b680-75c50cc0d028`
- **source:** onboarding
- **slug:** `b-b-la-reggia-ariano-irpino`
- **città:** Ariano Irpino
- **indirizzo:** C.da Centovie, 20, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-reggia-ariano-irpino
- **sito:** http://www.lareggiabeb.it/
- **Google Maps:** https://maps.google.com/?cid=14053097332904594499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-reggia-ariano-irpino.it.html

### 16. B&B Villa Milena
- **id:** `a47e336c-404a-468d-97a0-acf82f39db3b`
- **source:** onboarding
- **slug:** `b-b-villa-milena-accadia`
- **città:** Ariano Irpino
- **indirizzo:** Contrada Stratola, 1 /B/2° piano, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-milena-accadia
- **sito:** https://bbvillamilena.com/
- **Google Maps:** https://maps.google.com/?cid=7319209773900401133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-milena-accadia.it.html

### 17. Casa Giò
- **id:** `c2a1a122-9793-4fce-8a20-48ea2049ce1a`
- **source:** onboarding
- **slug:** `casa-gio-accadia`
- **città:** Ariano Irpino
- **indirizzo:** Contrada Scarnecchia, 42, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-gio-accadia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4702782746135476641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-gio-accadia.it.html

### 18. Contedoro Living - Affittacamere
- **id:** `1bd954bb-e4fd-4832-9fa3-1aa7a5148d0e`
- **source:** onboarding
- **slug:** `contedoro-living-affittacamere-anzano-di-puglia`
- **città:** Ariano Irpino
- **indirizzo:** Via Brecceto, 1, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/contedoro-living-affittacamere-anzano-di-puglia
- **sito:** http://contedoroliving.it/
- **Google Maps:** https://maps.google.com/?cid=17848029289510191053&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/contedoro-living-affittacamere-anzano-di-puglia.it.html

### 19. Grand Hotel Biffy
- **id:** `eb3f8505-93a2-46c8-a792-6388e18639d8`
- **source:** onboarding
- **slug:** `grand-hotel-biffy-ariano-irpino`
- **città:** Ariano Irpino
- **indirizzo:** Via Cardito, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-biffy-ariano-irpino
- **sito:** http://www.grandhotelbiffy.it/
- **Google Maps:** https://maps.google.com/?cid=10751899638768289143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-biffy-ariano-irpino.it.html

### 20. hospitality
- **id:** `90f35271-0e8d-4bb0-a7a0-7e10ace88e09`
- **source:** onboarding
- **slug:** `hospitality-ariano-irpino`
- **città:** Ariano Irpino
- **indirizzo:** Via Giacomo Matteotti, 48, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hospitality-ariano-irpino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6856035045146901028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hospitality-ariano-irpino.it.html

### 21. Hotel Fontana Del Re
- **id:** `c38170e8-75a7-41a4-94a0-44ab173aad00`
- **source:** onboarding
- **slug:** `hotel-fontana-del-re-ariano-irpino`
- **città:** Ariano Irpino
- **indirizzo:** Corso Vittorio Emanuele, 1, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fontana-del-re-ariano-irpino
- **sito:** http://www.fontanadelre.it/
- **Google Maps:** https://maps.google.com/?cid=3627056918516038329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fontana-del-re-ariano-irpino.it.html

### 22. Hotel Incontro
- **id:** `2c2dfc82-c1f9-4d60-8890-37650087eebb`
- **source:** onboarding
- **slug:** `hotel-incontro-apice`
- **città:** Ariano Irpino
- **indirizzo:** Via Nazionale Manna, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-incontro-apice
- **sito:** http://www.hotelincontro.it/
- **Google Maps:** https://maps.google.com/?cid=17377686952353292966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-incontro-apice.it.html

### 23. LIFE HOTEL
- **id:** `d0819ef3-2bcb-4b24-baa0-07c2edbe44e5`
- **source:** onboarding
- **slug:** `life-hotel-ariano-irpino`
- **città:** Ariano Irpino
- **indirizzo:** Via Santa Barbara N 3, SS90, 120, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/life-hotel-ariano-irpino
- **sito:** http://www.lifehotel.it/home.html
- **Google Maps:** https://maps.google.com/?cid=9139263514774358570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/life-hotel-ariano-irpino.it.html

### 24. Roomsfree!!
- **id:** `052b39eb-7772-4caa-9cef-84228c5c0cb3`
- **source:** onboarding
- **slug:** `roomsfree-ariano-irpino`
- **città:** Ariano Irpino
- **indirizzo:** Contrada Festola, 12, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/roomsfree-ariano-irpino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9661155927439386291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/roomsfree-ariano-irpino.it.html

### 25. Villa Antico Mulino | Eventi e Ricevimenti ad Ariano Irpino
- **id:** `efcf5132-1c8b-45ea-bbc2-534b27c02d73`
- **source:** onboarding
- **slug:** `villa-antico-mulino-eventi-e-ricevimenti-ad-aria-ariano-irpino`
- **città:** Ariano Irpino
- **indirizzo:** Contrada Ficucelle, 2/A, 83031 Trimonti AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-antico-mulino-eventi-e-ricevimenti-ad-aria-ariano-irpino
- **sito:** https://www.villanticomulino.com/
- **Google Maps:** https://maps.google.com/?cid=8590309493279855788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-antico-mulino-eventi-e-ricevimenti-ad-aria-ariano-irpino.it.html

### 26. Villa Santoro
- **id:** `fb1cb137-74dc-4ad5-96b5-dad816c8a01b`
- **source:** onboarding
- **slug:** `villa-santoro-ariano-irpino`
- **città:** Ariano Irpino
- **indirizzo:** SS90, 83031 Serralonga AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-santoro-ariano-irpino
- **sito:** http://villasantoro.it/
- **Google Maps:** https://maps.google.com/?cid=3195819062401860996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-santoro-ariano-irpino.it.html

### 27. Villa Sorriso Hotel Ristorante
- **id:** `cced8a31-cdbe-4881-847b-daae1ad5fee6`
- **source:** onboarding
- **slug:** `villa-sorriso-hotel-ristorante-ariano-irpino`
- **città:** Ariano Irpino
- **indirizzo:** Via Nazionale, SS90, Km. 18, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sorriso-hotel-ristorante-ariano-irpino
- **sito:** http://www.villasorrisohotel.it/
- **Google Maps:** https://maps.google.com/?cid=3429777256164023836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sorriso-hotel-ristorante-ariano-irpino.it.html

### 28. Villa Tre Colli Agriturismo B&b
- **id:** `65d28966-554f-44dd-b6bb-bb0aca8aaf86`
- **source:** onboarding
- **slug:** `villa-tre-colli-agriturismo-b-b-ariano-irpino`
- **città:** Ariano Irpino
- **indirizzo:** Via Turchiciello, 19, 83031 Ariano Irpino AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-tre-colli-agriturismo-b-b-ariano-irpino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18080750892076226372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-tre-colli-agriturismo-b-b-ariano-irpino.it.html

### 29. Agriturismo Bertilla
- **id:** `ed66adb6-9268-4c30-8aad-dcbdd5d9a73f`
- **source:** onboarding
- **slug:** `agriturismo-bertilla-ariano-nel-polesine`
- **città:** Ariano nel Polesine
- **indirizzo:** Via Veneto Ariano, 1, 45012 Ariano nel Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bertilla-ariano-nel-polesine
- **sito:** http://www.agriturismobertilla.it/
- **Google Maps:** https://maps.google.com/?cid=18300837334790693381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bertilla-ariano-nel-polesine.it.html

### 30. Agriturismo Casa Ramello
- **id:** `9361b2b4-e605-4004-86ff-9f7376ab2d39`
- **source:** onboarding
- **slug:** `agriturismo-casa-ramello-ariano-nel-polesine`
- **città:** Ariano nel Polesine
- **indirizzo:** Via Bighette, 945012, 45012 Ariano nel Polesine RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-ramello-ariano-nel-polesine
- **sito:** http://www.agriturismoramello.it/
- **Google Maps:** https://maps.google.com/?cid=12360007911326408429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-ramello-ariano-nel-polesine.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 063 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Pantorano rooms
- **id:** `b976b729-c7bd-49ea-a0a7-6f40f0b479a3`
- **source:** onboarding
- **slug:** `pantorano-rooms-ancarano`
- **città:** Ancarano
- **indirizzo:** Piazzetta delle Volte, 6, 63078 Pagliare del Tronto AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pantorano-rooms-ancarano
- **sito:** http://www.pantorano.it/
- **Google Maps:** https://maps.google.com/?cid=81708008492016287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pantorano-rooms-ancarano.it.html

### 2. Villa9cento
- **id:** `99ac2dd6-0ac7-4f77-91a6-de021bb2d6f3`
- **source:** onboarding
- **slug:** `villa9cento-ancarano`
- **città:** Ancarano
- **indirizzo:** Via dei Fossi, 5, 63082 Castel di Lama AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa9cento-ancarano
- **sito:** http://www.villa9cento.com/
- **Google Maps:** https://maps.google.com/?cid=12002263984256125025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa9cento-ancarano.it.html

### 3. Albergo Cantiani
- **id:** `55a144de-d965-4140-a652-d31aa01381a3`
- **source:** onboarding
- **slug:** `albergo-cantiani-ancona`
- **città:** Ancona
- **indirizzo:** Via Lorenzo Lotto, 22, 60127 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cantiani-ancona
- **sito:** http://albergocantiani.it/
- **Google Maps:** https://maps.google.com/?cid=5830002738914021353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cantiani-ancona.it.html

### 4. B&B Glicine
- **id:** `66d34ebf-0a8e-448e-9ab4-c34eeada7893`
- **source:** onboarding
- **slug:** `b-b-glicine-ancona`
- **città:** Ancona
- **indirizzo:** Frazione Montesicuro, 211, 60131 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-glicine-ancona
- **sito:** https://www.glicineancona.it/
- **Google Maps:** https://maps.google.com/?cid=12293494846597573500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-glicine-ancona.it.html

### 5. B&B Lillac Cottage
- **id:** `2769d583-d122-48d0-90e9-ddd21a44b0ea`
- **source:** onboarding
- **slug:** `b-b-lillac-cottage-ancona`
- **città:** Ancona
- **indirizzo:** Frazione Montesicuro, 114, 60131 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lillac-cottage-ancona
- **sito:** https://lillacottageancona.it/
- **Google Maps:** https://maps.google.com/?cid=13959745253883996542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lillac-cottage-ancona.it.html

### 6. Ego Hotel Ancona
- **id:** `4a61f6b5-0475-454a-8765-2f0a88f1d7b3`
- **source:** onboarding
- **slug:** `ego-hotel-ancona-ancona`
- **città:** Ancona
- **indirizzo:** Via Flaminia, 220, 60126 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ego-hotel-ancona-ancona
- **sito:** http://www.egohotelancona.it/
- **Google Maps:** https://maps.google.com/?cid=4622188527498537874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ego-hotel-ancona-ancona.it.html

### 7. Grand Hotel Palace
- **id:** `be5cd73b-0afb-48a1-a61f-8a86e0e435da`
- **source:** onboarding
- **slug:** `grand-hotel-palace-ancona`
- **città:** Ancona
- **indirizzo:** Lungomare Luigi Vanvitelli, 24, 60121 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-palace-ancona
- **sito:** https://www.grandhotelpalaceancona.com/
- **Google Maps:** https://maps.google.com/?cid=15882552265438036214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-palace-ancona.it.html

### 8. Grand Hotel Passetto
- **id:** `0a825168-2cee-4b11-a34f-0b701efb9bcf`
- **source:** onboarding
- **slug:** `grand-hotel-passetto-ancona`
- **città:** Ancona
- **indirizzo:** Via Thaon de Revel, 1, 60124 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-passetto-ancona
- **sito:** http://www.grandhotelpassetto.com/
- **Google Maps:** https://maps.google.com/?cid=7951933323861917697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-passetto-ancona.it.html

### 9. Hotel Ankon
- **id:** `72bc6539-8c8e-4fd8-a013-0df1e0c308da`
- **source:** onboarding
- **slug:** `hotel-ankon-ancona`
- **città:** Ancona
- **indirizzo:** Via Loreto, 13/a, 60126 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ankon-ancona
- **sito:** http://www.ankonhotel.com/
- **Google Maps:** https://maps.google.com/?cid=8083274111360676658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ankon-ancona.it.html

### 10. Hotel della Rosa
- **id:** `f9721158-bc7d-403f-a353-569eea347534`
- **source:** onboarding
- **slug:** `hotel-della-rosa-ancona`
- **città:** Ancona
- **indirizzo:** Piazza Fratelli Rosselli, 3, 60126 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-della-rosa-ancona
- **sito:** http://hoteldellarosa.com/
- **Google Maps:** https://maps.google.com/?cid=14658002991093684059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-della-rosa-ancona.it.html

### 11. Hotel della Vittoria
- **id:** `74a29388-d794-4986-8f33-c356970c323e`
- **source:** onboarding
- **slug:** `hotel-della-vittoria-ancona`
- **città:** Ancona
- **indirizzo:** Via Fabio Filzi, 2, 60123 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-della-vittoria-ancona
- **sito:** http://www.hoteldellavittoria.com/
- **Google Maps:** https://maps.google.com/?cid=16204984360860771743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-della-vittoria-ancona.it.html

### 12. Hotel Dorico
- **id:** `432d8aff-53d5-4528-8a23-ef599bb67584`
- **source:** onboarding
- **slug:** `hotel-dorico-ancona`
- **città:** Ancona
- **indirizzo:** Via Flaminia, 8, 60126 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dorico-ancona
- **sito:** http://www.albergodorico.com/
- **Google Maps:** https://maps.google.com/?cid=18014577822228856816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dorico-ancona.it.html

### 13. Hotel Emilia
- **id:** `c35869b6-a847-4eb9-8075-e337971439fc`
- **source:** onboarding
- **slug:** `hotel-emilia-ancona`
- **città:** Ancona
- **indirizzo:** Via Collina di Portonovo, 149/A, 60129 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-emilia-ancona
- **sito:** http://www.hotelemilia.com/
- **Google Maps:** https://maps.google.com/?cid=15541283631198855677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-emilia-ancona.it.html

### 14. Hotel Europa
- **id:** `12493069-2996-4503-8a70-e6e5a17340fc`
- **source:** onboarding
- **slug:** `hotel-europa-ancona`
- **città:** Ancona
- **indirizzo:** Via Sentino, 3, 60126 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-ancona
- **sito:** http://hoteleuropa-ancona.com/
- **Google Maps:** https://maps.google.com/?cid=15991950535645287901&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-ancona.it.html

### 15. Hotel Fortuna
- **id:** `d0aebf2a-040f-42d6-a3ed-43053a076808`
- **source:** onboarding
- **slug:** `hotel-fortuna-ancona`
- **città:** Ancona
- **indirizzo:** Piazza Rosselli, 15, 60126 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fortuna-ancona
- **sito:** https://www.ericsoft.biz/BookingEngine/Book?idh=E537C8263F7A20DC&beta=true
- **Google Maps:** https://maps.google.com/?cid=11078416985655578884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fortuna-ancona.it.html

### 16. Hotel Italia - ANCONA
- **id:** `863af18e-600e-44e4-98fc-98a5988f382e`
- **source:** onboarding
- **slug:** `hotel-italia-ancona-ancona`
- **città:** Ancona
- **indirizzo:** Piazza Rosselli, 9, 60126 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-ancona-ancona
- **sito:** https://www.albergoitaliaancona.it/
- **Google Maps:** https://maps.google.com/?cid=1802530503741551198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-ancona-ancona.it.html

### 17. Hotel Milano
- **id:** `e12181b2-5d1e-46f3-8f04-a4da664d5c8e`
- **source:** onboarding
- **slug:** `hotel-milano-ancona`
- **città:** Ancona
- **indirizzo:** Via Montebello, 1A, 60122 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-ancona
- **sito:** https://sites.google.com/view/hotel-milano/
- **Google Maps:** https://maps.google.com/?cid=15467533085571746598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-ancona.it.html

### 18. Hotel NH Ancona
- **id:** `d29de151-ff0d-48c9-b0cd-3c57b20c34dc`
- **source:** onboarding
- **slug:** `hotel-nh-ancona-ancona`
- **città:** Ancona
- **indirizzo:** Via Rupi di Via XXIX Settembre, 14, 60122 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-ancona-ancona
- **sito:** https://www.nh-hotels.com/en/hotel/nh-ancona?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=3294039871827966531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-ancona-ancona.it.html

### 19. Hotel Palace del Conero
- **id:** `48c80769-d5f8-45e6-a12b-47a8d758e6fe`
- **source:** onboarding
- **slug:** `hotel-palace-del-conero-ancona`
- **città:** Ancona
- **indirizzo:** Via Grandi, 6, 60027 Aspio Terme AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-del-conero-ancona
- **sito:** https://hotelanconapalacedelconero.it/
- **Google Maps:** https://maps.google.com/?cid=14967837604663635075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-del-conero-ancona.it.html

### 20. La Casa del Sole e della Luna
- **id:** `d95ddffd-0ac1-474c-8203-5fcda152a0b4`
- **source:** onboarding
- **slug:** `la-casa-del-sole-e-della-luna-ancona`
- **città:** Ancona
- **indirizzo:** Str. Castellano Montacuto, 43a, 60129 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-del-sole-e-della-luna-ancona
- **sito:** https://www.beb.it/casa-del-sole-e-della-luna/it/
- **Google Maps:** https://maps.google.com/?cid=5028979156700196328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-del-sole-e-della-luna-ancona.it.html

### 21. La Casina b&b
- **id:** `517eba8f-5583-4535-9144-03afb183bba5`
- **source:** onboarding
- **slug:** `la-casina-b-b-ancona`
- **città:** Ancona
- **indirizzo:** Via di Pontelungo, 60, 60131 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casina-b-b-ancona
- **sito:** https://la-casina.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=11417382685731853383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casina-b-b-ancona.it.html

### 22. Metropolitan Suites Ancona
- **id:** `31f8f24d-49a5-4e29-a0ed-28a0f6f2ff41`
- **source:** onboarding
- **slug:** `metropolitan-suites-ancona-ancona`
- **città:** Ancona
- **indirizzo:** Corso Giuseppe Mazzini, 156b, 60121 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/metropolitan-suites-ancona-ancona
- **sito:** https://www.metropolitansuiteancona.it/
- **Google Maps:** https://maps.google.com/?cid=3975624546494491453&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/metropolitan-suites-ancona-ancona.it.html

### 23. SeePort Hotel
- **id:** `b68ca537-ec8b-4fcc-b593-690a87a1584d`
- **source:** onboarding
- **slug:** `seeport-hotel-ancona`
- **città:** Ancona
- **indirizzo:** Via Rupi di Via XXIX Settembre, 12, 60122 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/seeport-hotel-ancona
- **sito:** https://www.seeporthotel.com/
- **Google Maps:** https://maps.google.com/?cid=15399665020723463144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/seeport-hotel-ancona.it.html

### 24. The City Hotel Ancona
- **id:** `419057a3-794b-486a-babc-19b31a426373`
- **source:** onboarding
- **slug:** `the-city-hotel-ancona-ancona`
- **città:** Ancona
- **indirizzo:** Via Giacomo Matteotti, 112/114, 60121 Ancona AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-city-hotel-ancona-ancona
- **sito:** https://www.thecityancona.it/
- **Google Maps:** https://maps.google.com/?cid=9145664516812697847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-city-hotel-ancona-ancona.it.html

### 25. Hotel Ristorante L'Orizzonte
- **id:** `52087714-7914-4d51-9b00-9a7742375fc3`
- **source:** onboarding
- **slug:** `hotel-ristorante-l-orizzonte-andali`
- **città:** Andali
- **indirizzo:** Contrada Campolongo, 88841 Le Castella KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-l-orizzonte-andali
- **sito:** http://www.hotellorizzonte.it/
- **Google Maps:** https://maps.google.com/?cid=5372212702163381249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-l-orizzonte-andali.it.html

### 26. ADLER MERYEM wellness hotel
- **id:** `aad28940-5d15-41b6-9b00-d68697adce2c`
- **source:** onboarding
- **slug:** `adler-meryem-wellness-hotel-andalo`
- **città:** Andalo
- **indirizzo:** Piazza Centrale, 2, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/adler-meryem-wellness-hotel-andalo
- **sito:** http://www.adlerhotel.it/
- **Google Maps:** https://maps.google.com/?cid=2694909462007933598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/adler-meryem-wellness-hotel-andalo.it.html

### 27. Alphotel Milano Andalo
- **id:** `f5402ec3-84fa-4d1e-bcbf-b905bc1ca6d7`
- **source:** onboarding
- **slug:** `alphotel-milano-andalo-andalo`
- **città:** Andalo
- **indirizzo:** Via Dossi, 8, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alphotel-milano-andalo-andalo
- **sito:** https://www.alphotelmilano.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=7999238090691973573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alphotel-milano-andalo-andalo.it.html

### 28. Alpino Baby Family Hotel
- **id:** `9fa154c9-b8dd-46bb-a8b4-c2496ad8af39`
- **source:** onboarding
- **slug:** `alpino-baby-family-hotel-andalo`
- **città:** Andalo
- **indirizzo:** Via Priori, 17, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alpino-baby-family-hotel-andalo
- **sito:** https://www.alpinofamily.it/
- **Google Maps:** https://maps.google.com/?cid=13067970989374047200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alpino-baby-family-hotel-andalo.it.html

### 29. Appartamenti - Residence Cima Tosa - Andalo
- **id:** `c98d2950-861f-4508-8a15-c270777bd851`
- **source:** onboarding
- **slug:** `appartamenti-residence-cima-tosa-andalo-andalo`
- **città:** Andalo
- **indirizzo:** Via S. Rocco, 8, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-residence-cima-tosa-andalo-andalo
- **sito:** https://www.cimatosa.it/
- **Google Maps:** https://maps.google.com/?cid=10862182431821825648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-residence-cima-tosa-andalo-andalo.it.html

### 30. Astoria Comfort Hotel Andalo
- **id:** `45a61d01-698b-43d0-94c9-a14f8e3d2fb9`
- **source:** onboarding
- **slug:** `astoria-comfort-hotel-andalo-andalo`
- **città:** Andalo
- **indirizzo:** Via Crosare, 7, 38010 Andalo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/astoria-comfort-hotel-andalo-andalo
- **sito:** https://www.astoria-andalo.com/?utm_source=googlelocal&utm_medium=organic&utm_campaign=localtab
- **Google Maps:** https://maps.google.com/?cid=5111557916268568223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/astoria-comfort-hotel-andalo-andalo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

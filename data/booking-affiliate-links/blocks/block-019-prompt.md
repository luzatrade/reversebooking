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

## Batch 019 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. LA GASTALDIA
- **id:** `401eb9a5-fb41-4824-8c9b-fbab9f050bfd`
- **source:** onboarding
- **slug:** `la-gastaldia-agna`
- **città:** Agna
- **indirizzo:** Via Conapadovana, 8, 35021 Agna PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-gastaldia-agna
- **sito:** http://lecortibenedettine.it/
- **Google Maps:** https://maps.google.com/?cid=10644571577242949804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-gastaldia-agna.it.html

### 2. LA REBOSOLA
- **id:** `638962fd-f045-4b87-a769-7d9e8ee0dadc`
- **source:** onboarding
- **slug:** `la-rebosola-agna`
- **città:** Agna
- **indirizzo:** Via Rebosola, 36 35020, 35020 Cive' PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rebosola-agna
- **sito:** https://www.larebosola.it/
- **Google Maps:** https://maps.google.com/?cid=17604080066687318545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rebosola-agna.it.html

### 3. B&B Cremona | La casa del nonno
- **id:** `648101dd-fe68-46f5-ab40-1665e52f2d94`
- **source:** onboarding
- **slug:** `b-b-cremona-la-casa-del-nonno-agnadello`
- **città:** Agnadello
- **indirizzo:** Via Battaglione, 71, 26100 Battaglione-bagnara CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cremona-la-casa-del-nonno-agnadello
- **sito:** https://www.bed-and-breakfast.it/it/lombardia/la-casa-del-nonno-cremona/52572
- **Google Maps:** https://maps.google.com/?cid=2447025436941851097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cremona-la-casa-del-nonno-agnadello.it.html

### 4. Il Feudo di Agnadello Hotel & Eventi
- **id:** `e9fd2180-fec9-4def-a938-88bb2196043c`
- **source:** onboarding
- **slug:** `il-feudo-di-agnadello-hotel-eventi-agnadello`
- **città:** Agnadello
- **indirizzo:** Via Rivolta, 1, 26020 Agnadello CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-feudo-di-agnadello-hotel-eventi-agnadello
- **sito:** http://www.ilfeudoresort.it/
- **Google Maps:** https://maps.google.com/?cid=7653774201406874944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-feudo-di-agnadello-hotel-eventi-agnadello.it.html

### 5. Albergo Ristorante da Rocco
- **id:** `0b335a51-fabe-4c00-9471-be11f67f4062`
- **source:** onboarding
- **slug:** `albergo-ristorante-da-rocco-agnana-calabra`
- **città:** Agnana Calabra
- **indirizzo:** Via Primo Maggio, 21, 89046 Marina di Gioiosa Ionica RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-da-rocco-agnana-calabra
- **sito:** https://www.hotelscheck-in.com/hoteldarocco-rc/it/
- **Google Maps:** https://maps.google.com/?cid=7778150004932391669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-da-rocco-agnana-calabra.it.html

### 6. Country House Paola
- **id:** `076df91f-faad-42eb-9fbf-49b37ac4afaa`
- **source:** onboarding
- **slug:** `country-house-paola-agnana-calabra`
- **città:** Agnana Calabra
- **indirizzo:** Via dei Giardini, 101, 89046 Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-paola-agnana-calabra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1040389354656498751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-paola-agnana-calabra.it.html

### 7. Fontanella Hotel
- **id:** `f37ffd76-2526-4344-8f42-30cc811310a5`
- **source:** onboarding
- **slug:** `fontanella-hotel-agnana-calabra`
- **città:** Agnana Calabra
- **indirizzo:** Contrada Moschetta, 89044 Moschetta RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fontanella-hotel-agnana-calabra
- **sito:** https://lakesit.cyou/fontanella-villa-esc5i3
- **Google Maps:** https://maps.google.com/?cid=11023733797986461961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fontanella-hotel-agnana-calabra.it.html

### 8. Hotel Ristorante Casa del Gourmet
- **id:** `8367d87b-2cc7-45f9-b8f9-a7521a930f7c`
- **source:** onboarding
- **slug:** `hotel-ristorante-casa-del-gourmet-agnana-calabra`
- **città:** Agnana Calabra
- **indirizzo:** Contrada Pantaleo, Snc, 89048 Pantaleo RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-casa-del-gourmet-agnana-calabra
- **sito:** http://www.hotelgourmet.it/
- **Google Maps:** https://maps.google.com/?cid=13069785672256937918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-casa-del-gourmet-agnana-calabra.it.html

### 9. Hotel Ristorante Miramare
- **id:** `7c813bab-7edb-4e7b-95c0-12eb231a1337`
- **source:** onboarding
- **slug:** `hotel-ristorante-miramare-agnana-calabra`
- **città:** Agnana Calabra
- **indirizzo:** Via Cristoforo Colombo, 2A, 89046 Marina di Gioiosa Ionica RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-miramare-agnana-calabra
- **sito:** https://www.hotelscheck-in.com/hotelmiramaregioiosa/it/
- **Google Maps:** https://maps.google.com/?cid=353292666666732350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-miramare-agnana-calabra.it.html

### 10. Agriturismo Masseria Santa Lucia
- **id:** `e2410ee8-c1a1-44ff-9f45-a09139596be7`
- **source:** onboarding
- **slug:** `agriturismo-masseria-santa-lucia-agnone`
- **città:** Agnone
- **indirizzo:** Contrada Fonte Sambuco, 23a, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-masseria-santa-lucia-agnone
- **sito:** http://www.santaluciaagnone.com/
- **Google Maps:** https://maps.google.com/?cid=5072251203968567952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-masseria-santa-lucia-agnone.it.html

### 11. Albergo Italia
- **id:** `07819a2a-df0a-4e2c-a59d-37f2c1f7d757`
- **source:** onboarding
- **slug:** `albergo-italia-agnone`
- **città:** Agnone
- **indirizzo:** Piazza XX Settembre, 11, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-italia-agnone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4607724505484376833&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-italia-agnone.it.html

### 12. B & B L'ABBRACCIO AGNONE
- **id:** `21b39d65-d66b-454e-a407-fc1e2e09a81d`
- **source:** onboarding
- **slug:** `b-b-l-abbraccio-agnone-agnone`
- **città:** Agnone
- **indirizzo:** Corso Vittorio Emanuele, 185, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-abbraccio-agnone-agnone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7505561061439840622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-abbraccio-agnone-agnone.it.html

### 13. B&B Il Tomolo
- **id:** `ca9e12fc-0654-48e0-acb6-8c18adbef8a0`
- **source:** onboarding
- **slug:** `b-b-il-tomolo-agnone`
- **città:** Agnone
- **indirizzo:** Via Beato Antonio Lucci, 36, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-tomolo-agnone
- **sito:** https://www.iltomoloagnone.it/BampB.htm
- **Google Maps:** https://maps.google.com/?cid=17650656071618419244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-tomolo-agnone.it.html

### 14. B&B Ivan
- **id:** `190b5703-894a-42be-baac-daad59d3a816`
- **source:** onboarding
- **slug:** `b-b-ivan-agnone`
- **città:** Agnone
- **indirizzo:** Contrada, Viale Castelnuovo, 91, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ivan-agnone
- **sito:** https://homeit.cyou/ivan-suites-xmfobw
- **Google Maps:** https://maps.google.com/?cid=8472501698979977132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ivan-agnone.it.html

### 15. B&B La Marella
- **id:** `e5c04f0b-0cac-426d-a546-c6d6a2525c3f`
- **source:** onboarding
- **slug:** `b-b-la-marella-agnone`
- **città:** Agnone
- **indirizzo:** C.da Rigaini 79 - Località Marella, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-marella-agnone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14889772020729294273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-marella-agnone.it.html

### 16. B&B Largo Alighieri
- **id:** `a066f693-471e-4c42-b893-8dc78a9ae5a3`
- **source:** onboarding
- **slug:** `b-b-largo-alighieri-agnone`
- **città:** Agnone
- **indirizzo:** Via Alighieri, 6, 66045 Schiavi di Abruzzo CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-largo-alighieri-agnone
- **sito:** http://www.largoalighieri.it/
- **Google Maps:** https://maps.google.com/?cid=3921254549283606110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-largo-alighieri-agnone.it.html

### 17. B&B Tirassegno
- **id:** `df63f551-1fd3-4606-92f9-4029d50a05e1`
- **source:** onboarding
- **slug:** `b-b-tirassegno-agnone`
- **città:** Agnone
- **indirizzo:** Via Pasquale e Ettore Marinelli, 11, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tirassegno-agnone
- **sito:** https://hotelsit.cyou/tirassegno-hotel-5hbkg9
- **Google Maps:** https://maps.google.com/?cid=13037586767532744799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tirassegno-agnone.it.html

### 18. Borgo San Pietro
- **id:** `34850b2f-b293-4b1a-8bf8-6a8a03b65bb5`
- **source:** onboarding
- **slug:** `borgo-san-pietro-agnone`
- **città:** Agnone
- **indirizzo:** Via Montebello, 54, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-san-pietro-agnone
- **sito:** http://www.santaluciaagnone.com/
- **Google Maps:** https://maps.google.com/?cid=10620854115994988258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-san-pietro-agnone.it.html

### 19. chevalier claudio
- **id:** `513c9770-b8b4-4913-873d-a55f136c753a`
- **source:** onboarding
- **slug:** `chevalier-claudio-agnone`
- **città:** Agnone
- **indirizzo:** Contrada S. Onofrio, 196, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chevalier-claudio-agnone
- **sito:** https://timothylovestotravel.com/chevalier-claudio-italy
- **Google Maps:** https://maps.google.com/?cid=4293614700951645482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chevalier-claudio-agnone.it.html

### 20. Hotel Il Duca del Sannio
- **id:** `352c6c6a-352a-453a-866a-800a3dd1d9fb`
- **source:** onboarding
- **slug:** `hotel-il-duca-del-sannio-agnone`
- **città:** Agnone
- **indirizzo:** Via Marconi, 26, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-duca-del-sannio-agnone
- **sito:** http://www.ilducadelsannio.it/
- **Google Maps:** https://maps.google.com/?cid=353239746618568076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-duca-del-sannio-agnone.it.html

### 21. Hotel La Rampa
- **id:** `0eeb6fd7-ec7e-46ce-bfe0-4b0149be54fa`
- **source:** onboarding
- **slug:** `hotel-la-rampa-agnone`
- **città:** Agnone
- **indirizzo:** Via Marina Nuova, 7, 84060 Agnone Cilento SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-rampa-agnone
- **sito:** http://www.larampahotel.com/
- **Google Maps:** https://maps.google.com/?cid=13470699894756159885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-rampa-agnone.it.html

### 22. Locanda La Campana
- **id:** `c7175a03-c960-462d-96ae-a95e17f11ebc`
- **source:** onboarding
- **slug:** `locanda-la-campana-agnone`
- **città:** Agnone
- **indirizzo:** Vico Polito, 15, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-campana-agnone
- **sito:** http://www.locandalacampana.com/
- **Google Maps:** https://maps.google.com/?cid=16551760759388749757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-campana-agnone.it.html

### 23. Locanda Mammì
- **id:** `30e0dd1a-8534-41e1-b7f7-7defdb46c5bb`
- **source:** onboarding
- **slug:** `locanda-mammi-agnone`
- **città:** Agnone
- **indirizzo:** Contrada Castelnuovo, 86, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-mammi-agnone
- **sito:** https://www.locandamammi.it/
- **Google Maps:** https://maps.google.com/?cid=14851197849048615258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-mammi-agnone.it.html

### 24. Masseria Acquasalsa
- **id:** `1f1d84bc-57fe-4484-a477-101cbae63bdc`
- **source:** onboarding
- **slug:** `masseria-acquasalsa-agnone`
- **città:** Agnone
- **indirizzo:** Contrada Rigaini, 33, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-acquasalsa-agnone
- **sito:** http://www.acquasalsa.it/
- **Google Maps:** https://maps.google.com/?cid=17788469159292315132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-acquasalsa-agnone.it.html

### 25. Palazzo Della Città
- **id:** `3ddc3356-e06b-407f-b7cf-82c94ab3cd55`
- **source:** onboarding
- **slug:** `palazzo-della-citta-agnone`
- **città:** Agnone
- **indirizzo:** CIN: IT094002B4TRNA6EQU, Via Vittorio Alfieri, 1, 86081 Agnone IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-della-citta-agnone
- **sito:** https://palazzodellacitta.it/
- **Google Maps:** https://maps.google.com/?cid=15107078395404107249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-della-citta-agnone.it.html

### 26. Corte Torchio B&B
- **id:** `c773a60c-7839-4f5e-8f26-aed8496fb4ac`
- **source:** onboarding
- **slug:** `corte-torchio-b-b-agnosine`
- **città:** Agnosine
- **indirizzo:** Via Odorici, 21, 25077 Trobiolo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-torchio-b-b-agnosine
- **sito:** http://cortetorchio.com/
- **Google Maps:** https://maps.google.com/?cid=1034461880011961712&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-torchio-b-b-agnosine.it.html

### 27. Agordo Cerbiatto
- **id:** `b28470b4-3405-434e-9967-f01cdcb12dbc`
- **source:** onboarding
- **slug:** `agordo-cerbiatto-agordo`
- **città:** Agordo
- **indirizzo:** Via Campo dei Fiori, 11, 32021 Agordo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agordo-cerbiatto-agordo
- **sito:** http://www.bbdolomiti.it/
- **Google Maps:** https://maps.google.com/?cid=1357928654430886571&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agordo-cerbiatto-agordo.it.html

### 28. Agordo Suite
- **id:** `6f4fbe0b-7c42-41de-b236-6a2bb388a871`
- **source:** onboarding
- **slug:** `agordo-suite-agordo`
- **città:** Agordo
- **indirizzo:** Viale Sommariva, 28, 32021 Agordo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agordo-suite-agordo
- **sito:** http://www.agordosuite.it/
- **Google Maps:** https://maps.google.com/?cid=8966343036441383570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agordo-suite-agordo.it.html

### 29. Albergo Pensione 2 Angeli
- **id:** `52768e84-4f27-4d3a-ad58-ef1e3365adb4`
- **source:** onboarding
- **slug:** `albergo-pensione-2-angeli-agordo`
- **città:** Agordo
- **indirizzo:** Via Carrera, 6, 32021 Agordo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-pensione-2-angeli-agordo
- **sito:** https://albergo-pensione-2-angeli.metadaesplorare.top/
- **Google Maps:** https://maps.google.com/?cid=2037222118388531241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-pensione-2-angeli-agordo.it.html

### 30. Bed and Breakfast Montagna Antica
- **id:** `bd9da4f7-f497-4acd-823e-0d46d186bde8`
- **source:** onboarding
- **slug:** `bed-and-breakfast-montagna-antica-agordo`
- **città:** Agordo
- **indirizzo:** vicolo San Pietro, 2, 32021 Agordo BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-montagna-antica-agordo
- **sito:** http://www.montagnaantica.it/
- **Google Maps:** https://maps.google.com/?cid=14734933944013714824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-montagna-antica-agordo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

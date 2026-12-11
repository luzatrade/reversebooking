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

## Batch 226 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Mondo
- **id:** `37cc817b-b04f-452d-b870-0778509e9aec`
- **source:** onboarding
- **slug:** `agriturismo-mondo-bubbio`
- **città:** Bubbio
- **indirizzo:** Regione Stropeta, 100, 14051 Bubbio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-mondo-bubbio
- **sito:** https://stayedhotel.com/agriturismo-mondo-italy
- **Google Maps:** https://maps.google.com/?cid=8611709022762904384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-mondo-bubbio.it.html

### 2. Agriturismo Tre colline in langa
- **id:** `5c7214d3-a379-404d-be1b-8447529bc9c8`
- **source:** onboarding
- **slug:** `agriturismo-tre-colline-in-langa-bubbio`
- **città:** Bubbio
- **indirizzo:** SP25, 157, 14051 Bubbio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tre-colline-in-langa-bubbio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7749568965902632197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tre-colline-in-langa-bubbio.it.html

### 3. B&B Cascina Sant'Elena
- **id:** `8d4883bc-5686-4cc5-afca-a7ce336fca12`
- **source:** onboarding
- **slug:** `b-b-cascina-sant-elena-bubbio`
- **città:** Bubbio
- **indirizzo:** Regione Tatorba, 70, 14051 Bubbio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-sant-elena-bubbio
- **sito:** https://www.cascinasantelena.it/
- **Google Maps:** https://maps.google.com/?cid=4975561822811326674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-sant-elena-bubbio.it.html

### 4. Ca d' Becon di Cresta Rita
- **id:** `46f09830-b3e6-444b-a4b9-b1825cadccb3`
- **source:** onboarding
- **slug:** `ca-d-becon-di-cresta-rita-bubbio`
- **città:** Bubbio
- **indirizzo:** Via Giarone, N. 11, 14051 Bubbio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-d-becon-di-cresta-rita-bubbio
- **sito:** https://www.dormireinpiemonte.com/
- **Google Maps:** https://maps.google.com/?cid=6239357489191425364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-d-becon-di-cresta-rita-bubbio.it.html

### 5. Il Castello di Bubbio Hotel Ristorante
- **id:** `c65cad22-4c32-47f7-bfcf-abc5c9d6575f`
- **source:** onboarding
- **slug:** `il-castello-di-bubbio-hotel-ristorante-bubbio`
- **città:** Bubbio
- **indirizzo:** Piazza del Castello, 1, 14051 Bubbio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-castello-di-bubbio-hotel-ristorante-bubbio
- **sito:** https://www.castellobubbio.com/
- **Google Maps:** https://maps.google.com/?cid=1390887539779925865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-castello-di-bubbio-hotel-ristorante-bubbio.it.html

### 6. La Casa dei Caprioli
- **id:** `d3750cc3-e4b3-43cc-8d36-f17f78d7b817`
- **source:** onboarding
- **slug:** `la-casa-dei-caprioli-bubbio`
- **città:** Bubbio
- **indirizzo:** Regione Sant Antonio, 83, 14051 Bubbio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-caprioli-bubbio
- **sito:** https://casacaprioli.com/
- **Google Maps:** https://maps.google.com/?cid=12864494970640822920&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-caprioli-bubbio.it.html

### 7. Rifugio Escursionistico ex-scuola Grassi, Bubbio
- **id:** `50bc02d8-b3bc-4eb9-8849-dc517d23762f`
- **source:** onboarding
- **slug:** `rifugio-escursionistico-ex-scuola-grassi-bubbio-cassinasco`
- **città:** Bubbio
- **indirizzo:** Regione, Cascina Grassi, 38, 14051 Bubbio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-escursionistico-ex-scuola-grassi-bubbio-cassinasco
- **sito:** https://rifugiobubbio.wixsite.com/grassi
- **Google Maps:** https://maps.google.com/?cid=8098190103091061676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-escursionistico-ex-scuola-grassi-bubbio-cassinasco.it.html

### 8. Ristorante hotel "La Magnolia"
- **id:** `d8ce1283-6ac9-4271-9944-5c65ffebc3f0`
- **source:** onboarding
- **slug:** `ristorante-hotel-la-magnolia-bubbio`
- **città:** Bubbio
- **indirizzo:** Regione grassi, 48, 14051 Bubbio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-la-magnolia-bubbio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17178596088433482451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-la-magnolia-bubbio.it.html

### 9. Villa Sibilla - Agriturismo di Charme
- **id:** `f2a106aa-96d1-430b-bcaa-46e09a1bc023`
- **source:** onboarding
- **slug:** `villa-sibilla-agriturismo-di-charme-bubbio`
- **città:** Bubbio
- **indirizzo:** Via S. Giuseppe, 12, 14051 Bubbio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sibilla-agriturismo-di-charme-bubbio
- **sito:** https://francescastraveltips.com/villa-sibilla-bubbio1-italy
- **Google Maps:** https://maps.google.com/?cid=8638570944651734467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sibilla-agriturismo-di-charme-bubbio.it.html

### 10. Le case di Sant'Andrea - no swimming pool
- **id:** `02eda74a-68e0-4847-8cf1-46a7b104569b`
- **source:** onboarding
- **slug:** `le-case-di-sant-andrea-no-swimming-pool-buccheri`
- **città:** Buccheri
- **indirizzo:** Strada Provinciale 5 Lentini, 96010 Buccheri SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-case-di-sant-andrea-no-swimming-pool-buccheri
- **sito:** http://www.casedisantandrea.it/
- **Google Maps:** https://maps.google.com/?cid=12163105587387213066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-case-di-sant-andrea-no-swimming-pool-buccheri.it.html

### 11. Lo Zafferaneto hotel, ristorante & spa
- **id:** `f58847bb-c5f6-40cb-b743-ec3320baf500`
- **source:** onboarding
- **slug:** `lo-zafferaneto-hotel-ristorante-spa-buccheri`
- **città:** Buccheri
- **indirizzo:** SP5 Buccheri-San Giovanni, 96015 Buccheri SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-zafferaneto-hotel-ristorante-spa-buccheri
- **sito:** https://www.lozafferaneto.it/
- **Google Maps:** https://maps.google.com/?cid=2054486612548824987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-zafferaneto-hotel-ristorante-spa-buccheri.it.html

### 12. Southeast Hotel
- **id:** `2c6088e8-4b98-4943-a6ea-f3f5faa4186d`
- **source:** onboarding
- **slug:** `southeast-hotel-buccheri`
- **città:** Buccheri
- **indirizzo:** s/n, 97012 Coffa RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/southeast-hotel-buccheri
- **sito:** http://southeasthotel.it/
- **Google Maps:** https://maps.google.com/?cid=4151401075909467386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/southeast-hotel-buccheri.it.html

### 13. Hotel Morante
- **id:** `2a0ca320-b502-4a0e-9a1c-ff5515f744a4`
- **source:** onboarding
- **slug:** `hotel-morante-bucchianico`
- **città:** Bucchianico
- **indirizzo:** Via Elsa Morante, 7, 65012 Villareia PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-morante-bucchianico
- **sito:** https://www.facebook.com/profile.php?viewas=100000686899395&id=61569275801909
- **Google Maps:** https://maps.google.com/?cid=3125162937116153333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-morante-bucchianico.it.html

### 14. La locanda degli asinelli
- **id:** `7a17a83c-0140-4db2-845b-7f67ad15f265`
- **source:** onboarding
- **slug:** `la-locanda-degli-asinelli-bucchianico`
- **città:** Bucchianico
- **indirizzo:** Contrada Cese, 39, 66011 Bucchianico CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-degli-asinelli-bucchianico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6972889714769409720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-degli-asinelli-bucchianico.it.html

### 15. LACASETTADILINA
- **id:** `0b07a387-0c5d-4132-9bb3-d4057b16b766`
- **source:** onboarding
- **slug:** `lacasettadilina-bucchianico`
- **città:** Bucchianico
- **indirizzo:** Via Grazia Deledda, 24, 65012 Villareia PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lacasettadilina-bucchianico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1061127287150663762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lacasettadilina-bucchianico.it.html

### 16. Agriturismo A Casa di Samuele
- **id:** `edea347e-ae5b-4a7b-b85a-24111c6dbde6`
- **source:** onboarding
- **slug:** `agriturismo-a-casa-di-samuele-bucciano`
- **città:** Bucciano
- **indirizzo:** Via Rotabile, 48, 81010 Squille CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-a-casa-di-samuele-bucciano
- **sito:** https://agriturismoacasadisamuele.com/
- **Google Maps:** https://maps.google.com/?cid=4571028937489304280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-a-casa-di-samuele-bucciano.it.html

### 17. Villa Verde Eventi e Ricevimenti - Hotel Acquapark Ristorante
- **id:** `871333b7-4da9-478e-a8e2-367c148b05c6`
- **source:** onboarding
- **slug:** `villa-verde-eventi-e-ricevimenti-hotel-acquapark-bucciano`
- **città:** Bucciano
- **indirizzo:** Luzzano di Moiano, Via S. Giacomo, 82010 Luzzano di Moiano, Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-verde-eventi-e-ricevimenti-hotel-acquapark-bucciano
- **sito:** http://www.villaverdemoiano.it/
- **Google Maps:** https://maps.google.com/?cid=13768157622984350162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-verde-eventi-e-ricevimenti-hotel-acquapark-bucciano.it.html

### 18. Blu Hotel 4+4 Buccinasco
- **id:** `444431df-45d6-4856-b22d-ede6881dc312`
- **source:** onboarding
- **slug:** `blu-hotel-4-4-buccinasco-buccinasco`
- **città:** Buccinasco
- **indirizzo:** Via della Resistenza, 44, 20090 Buccinasco MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blu-hotel-4-4-buccinasco-buccinasco
- **sito:** https://www.bluhotelbuccinasco.it/
- **Google Maps:** https://maps.google.com/?cid=14079005525440398742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blu-hotel-4-4-buccinasco-buccinasco.it.html

### 19. B&B Anastasia
- **id:** `797cc250-1226-45b1-b21c-7d633f01350f`
- **source:** onboarding
- **slug:** `b-b-anastasia-buccino`
- **città:** Buccino
- **indirizzo:** Corso Giuseppe Garibaldi, 40, 84021 Buccino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-anastasia-buccino
- **sito:** https://beb.it/anastasia/it/
- **Google Maps:** https://maps.google.com/?cid=3968268062728560151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-anastasia-buccino.it.html

### 20. Elia Hotel
- **id:** `d80a5923-bf61-4e29-84f5-289dd758bbae`
- **source:** onboarding
- **slug:** `elia-hotel-buccino`
- **città:** Buccino
- **indirizzo:** Localita' Frascineta, 84021 Buccino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elia-hotel-buccino
- **sito:** https://www.eliahotel.it/
- **Google Maps:** https://maps.google.com/?cid=1806779449649627615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elia-hotel-buccino.it.html

### 21. Eliceto Resort & SPA
- **id:** `04dd0fb3-0e0b-40f4-a654-053e45b5905c`
- **source:** onboarding
- **slug:** `eliceto-resort-spa-buccino`
- **città:** Buccino
- **indirizzo:** Località Eliceto, 84021 Buccino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eliceto-resort-spa-buccino
- **sito:** https://www.elicetoresort.it/
- **Google Maps:** https://maps.google.com/?cid=7135642069429538826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eliceto-resort-spa-buccino.it.html

### 22. Agriturismo Antiche Dimore di Poggianto
- **id:** `206467da-11f6-41fb-97fc-e4601402e154`
- **source:** onboarding
- **slug:** `agriturismo-antiche-dimore-di-poggianto-bucine`
- **città:** Bucine
- **indirizzo:** Pergine Valdarno (Arezzo), Località Poggiauto, 52019 Pergine Valdarno AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-antiche-dimore-di-poggianto-bucine
- **sito:** http://www.dimoredipoggianto.it/
- **Google Maps:** https://maps.google.com/?cid=13623925406344573585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-antiche-dimore-di-poggianto-bucine.it.html

### 23. Agriturismo Le Mura
- **id:** `c6998a14-11d4-46d2-b62f-97978a8d0c9e`
- **source:** onboarding
- **slug:** `agriturismo-le-mura-bucine`
- **città:** Bucine
- **indirizzo:** località Le Mura, 31, 52021 Bucine AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-mura-bucine
- **sito:** http://www.agrilemura.it/
- **Google Maps:** https://maps.google.com/?cid=18006418418174286041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-mura-bucine.it.html

### 24. Agriturismo Tenuta Lupinari
- **id:** `423a1633-7caa-485b-a24a-db7ba67378fa`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-lupinari-bucine`
- **città:** Bucine
- **indirizzo:** Località i Lupinari, 52021 Bucine AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-lupinari-bucine
- **sito:** https://www.lupinari.com/
- **Google Maps:** https://maps.google.com/?cid=18091965283932761337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-lupinari-bucine.it.html

### 25. Agriturismo Tontenano
- **id:** `8ff5e6f3-e4ba-49ca-91d8-87dbcc4a1b52`
- **source:** onboarding
- **slug:** `agriturismo-tontenano-bucine`
- **città:** Bucine
- **indirizzo:** Tontenano, 52021 Bucine AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tontenano-bucine
- **sito:** https://www.agriturismotontenano.com/
- **Google Maps:** https://maps.google.com/?cid=11282886521570790810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tontenano-bucine.it.html

### 26. Belvedere
- **id:** `76d4d00d-7b33-4608-ac9c-235d279135e6`
- **source:** onboarding
- **slug:** `belvedere-bucine`
- **città:** Bucine
- **indirizzo:** Località Frosini, 14, 52020 Bucine AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-bucine
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16951304997223284360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-bucine.it.html

### 27. BnB Casa le Rondini Toscana
- **id:** `c25e71fd-dfb0-4239-aef3-575c7820fa3b`
- **source:** onboarding
- **slug:** `bnb-casa-le-rondini-toscana-bucine`
- **città:** Bucine
- **indirizzo:** Localita Migliarina, 109, 52021 Bucine AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnb-casa-le-rondini-toscana-bucine
- **sito:** https://www.casalerondinitoscana.com/
- **Google Maps:** https://maps.google.com/?cid=8825111748198443466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnb-casa-le-rondini-toscana-bucine.it.html

### 28. Chianti La Collina
- **id:** `a5595e73-60db-4476-bc02-8b4eae6c2cdd`
- **source:** onboarding
- **slug:** `chianti-la-collina-bucine`
- **città:** Bucine
- **indirizzo:** Vepri, 52021 Bucine AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chianti-la-collina-bucine
- **sito:** http://www.chiantilacollina.it/
- **Google Maps:** https://maps.google.com/?cid=8447051546214038169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chianti-la-collina-bucine.it.html

### 29. FATTORIA CASABIANCA di Liquori Aldo
- **id:** `f28c6403-e680-4b22-a113-25033a7a4b1c`
- **source:** onboarding
- **slug:** `fattoria-casabianca-di-liquori-aldo-bucine`
- **città:** Bucine
- **indirizzo:** Località Frosini, 14, 52021 Bucine AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-casabianca-di-liquori-aldo-bucine
- **sito:** http://www.fattoria-casabianca.it/
- **Google Maps:** https://maps.google.com/?cid=10388599840061994516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-casabianca-di-liquori-aldo-bucine.it.html

### 30. I Salici Agriturismo
- **id:** `0573e30d-4247-4738-a750-72dede71fd0e`
- **source:** onboarding
- **slug:** `i-salici-agriturismo-bucine`
- **città:** Bucine
- **indirizzo:** via presciano, 17, 52020 Pergine Valdarno AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-salici-agriturismo-bucine
- **sito:** https://isaliciagriturismo.com/
- **Google Maps:** https://maps.google.com/?cid=12965106824739953827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-salici-agriturismo-bucine.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

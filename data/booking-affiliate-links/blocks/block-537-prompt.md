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

## Batch 537 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Rifugio Monte Zeus
- **id:** `23808bf6-f5ff-4ee1-bc90-ba806ba2466d`
- **source:** onboarding
- **slug:** `rifugio-monte-zeus-premia`
- **città:** Premia
- **indirizzo:** Frazione Crego, 6, 28866 Premia VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-monte-zeus-premia
- **sito:** https://www.viciniaziendaagricola.it/montezeus/
- **Google Maps:** https://maps.google.com/?cid=7994301741621199183&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-monte-zeus-premia.it.html

### 2. Boscotenso
- **id:** `51c8d7db-efb8-4c61-8b76-59c068175f05`
- **source:** onboarding
- **slug:** `boscotenso-premosello-chiovenda`
- **città:** Premosello-chiovenda
- **indirizzo:** Località Ravalle, 28803 Premosello-chiovenda VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boscotenso-premosello-chiovenda
- **sito:** https://sophierecommends.eu/bosco-tenso-italy
- **Google Maps:** https://maps.google.com/?cid=2384979795031304840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boscotenso-premosello-chiovenda.it.html

### 3. Circolo di Colloro
- **id:** `79c66c22-c19c-44d3-b2ec-5dead9401c93`
- **source:** onboarding
- **slug:** `circolo-di-colloro-premosello-chiovenda`
- **città:** Premosello-chiovenda
- **indirizzo:** Via premosello 16 frazione Colloro Premosello chiovenda Colloro, 28803 Premosello-chiovenda VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/circolo-di-colloro-premosello-chiovenda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=423420661970583222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/circolo-di-colloro-premosello-chiovenda.it.html

### 4. La Locanda di Colloro
- **id:** `e34813f7-b266-46c0-af87-2487c168a967`
- **source:** onboarding
- **slug:** `la-locanda-di-colloro-premosello-chiovenda`
- **città:** Premosello-chiovenda
- **indirizzo:** Via Premosello 16, Frazione Colloro, 28803 Premosello-chiovenda VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-di-colloro-premosello-chiovenda
- **sito:** https://la-locanda-di-colloro.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=4961973030667626266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-di-colloro-premosello-chiovenda.it.html

### 5. VILLA CHIOVENDA Residenza d'Epoca
- **id:** `310d4823-14d2-471d-9e09-f5a1c0979460`
- **source:** onboarding
- **slug:** `villa-chiovenda-residenza-d-epoca-premosello-chiovenda`
- **città:** Premosello-chiovenda
- **indirizzo:** Via Professor Giuseppe Chiovenda, 60, 28803 Premosello-chiovenda VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-chiovenda-residenza-d-epoca-premosello-chiovenda
- **sito:** https://villachiovenda.it/
- **Google Maps:** https://maps.google.com/?cid=1882807833910099373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-chiovenda-residenza-d-epoca-premosello-chiovenda.it.html

### 6. Jenny's House
- **id:** `f8e18bca-e5df-48c5-a940-d964923cfe0c`
- **source:** onboarding
- **slug:** `jenny-s-house-presenzano`
- **città:** Presenzano
- **indirizzo:** Via Casilina, 167, 81050 Presenzano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jenny-s-house-presenzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9533894506843489450&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jenny-s-house-presenzano.it.html

### 7. [SETTECENTO] Hotel
- **id:** `11b8b33c-c405-4f6b-8c39-9250f7e7a098`
- **source:** onboarding
- **slug:** `settecento-hotel-presezzo`
- **città:** Presezzo
- **indirizzo:** Via Milano, 3, 24030 Presezzo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/settecento-hotel-presezzo
- **sito:** https://www.settecentohotel.com/
- **Google Maps:** https://maps.google.com/?cid=12007822152313991550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/settecento-hotel-presezzo.it.html

### 8. La Colombara Camp&Lodge
- **id:** `4e90f201-c85b-42ad-8214-d184404a8ad4`
- **source:** onboarding
- **slug:** `la-colombara-camp-lodge-casale-di-scodosia`
- **città:** Pressana
- **indirizzo:** Via Crosare di Sotto, 50, 37040 Pressana VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-colombara-camp-lodge-casale-di-scodosia
- **sito:** http://www.lacolombaracampandlodge.it/
- **Google Maps:** https://maps.google.com/?cid=14728179554826814083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-colombara-camp-lodge-casale-di-scodosia.it.html

### 9. Hotel La Maielletta
- **id:** `39072710-491a-4bb0-9061-3a2297382530`
- **source:** onboarding
- **slug:** `hotel-la-maielletta-caramanico-terme`
- **città:** Pretoro
- **indirizzo:** Via Passo Lanciano, 1, 66010 Pretoro CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-maielletta-caramanico-terme
- **sito:** http://www.lamaielletta.it/
- **Google Maps:** https://maps.google.com/?cid=15201109119205625624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-maielletta-caramanico-terme.it.html

### 10. Residence Praetorium Maiella Park- CIN IT069069B45KOR2IPG
- **id:** `7399aa9a-651e-46b6-aa23-9c3fdd3421f6`
- **source:** onboarding
- **slug:** `residence-praetorium-maiella-park-cin-it069069b4-pretoro`
- **città:** Pretoro
- **indirizzo:** Via la Valle, 8, 66010 Pretoro CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-praetorium-maiella-park-cin-it069069b4-pretoro
- **sito:** https://www.facebook.com/ResidencePraetoriumMaiella
- **Google Maps:** https://maps.google.com/?cid=18151484974047369255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-praetorium-maiella-park-cin-it069069b4-pretoro.it.html

### 11. Bianco Hotel
- **id:** `2a96bbb9-ae83-44dd-99d0-027294770acc`
- **source:** onboarding
- **slug:** `bianco-hotel-primaluna`
- **città:** Primaluna
- **indirizzo:** Via Provinciale, 5, 23819 Primaluna LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bianco-hotel-primaluna
- **sito:** http://www.biancohotel.it/
- **Google Maps:** https://maps.google.com/?cid=6129532583888708879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bianco-hotel-primaluna.it.html

### 12. Agriturismo dei Magi
- **id:** `fa1eef25-8c95-4725-9f8a-d23fa3877159`
- **source:** onboarding
- **slug:** `agriturismo-dei-magi-priocca`
- **città:** Priocca
- **indirizzo:** Via Magliano, 3, 12040 Priocca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dei-magi-priocca
- **sito:** http://www.agrimagi.it/
- **Google Maps:** https://maps.google.com/?cid=9116528420794122519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dei-magi-priocca.it.html

### 13. Dimora Cordero - Camere di charme
- **id:** `23fbd53f-0f3a-4c6d-823e-a1d321e6a866`
- **source:** onboarding
- **slug:** `dimora-cordero-camere-di-charme-antignano`
- **città:** Priocca
- **indirizzo:** Via Roma, 41, 12040 Priocca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-cordero-camere-di-charme-antignano
- **sito:** https://www.dimoracordero.com/
- **Google Maps:** https://maps.google.com/?cid=6913767402433751074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-cordero-camere-di-charme-antignano.it.html

### 14. Lange Priocca B&B
- **id:** `1b8cb857-cc51-4f22-8c5e-f11d608b1190`
- **source:** onboarding
- **slug:** `lange-priocca-b-b-priocca`
- **città:** Priocca
- **indirizzo:** Strada Sabbione, 20, 12040 Priocca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lange-priocca-b-b-priocca
- **sito:** http://www.langepriocca.com/
- **Google Maps:** https://maps.google.com/?cid=3508182029257156564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lange-priocca-b-b-priocca.it.html

### 15. Albergo Trattoria del Sole
- **id:** `a6c628bc-d65d-4c0b-a3b5-baeeeabdc412`
- **source:** onboarding
- **slug:** `albergo-trattoria-del-sole-priolo-gargallo`
- **città:** Priolo Gargallo
- **indirizzo:** Via Trogilo, 11, 96010 Priolo Gargallo SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-trattoria-del-sole-priolo-gargallo
- **sito:** http://www.albergotrattoriadelsole.it/
- **Google Maps:** https://maps.google.com/?cid=9356838576613950353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-trattoria-del-sole-priolo-gargallo.it.html

### 16. Hotel La Bussola
- **id:** `4787aaa1-454f-4064-bb60-e2c5c7189485`
- **source:** onboarding
- **slug:** `hotel-la-bussola-priolo-gargallo`
- **città:** Priolo Gargallo
- **indirizzo:** SS 114 Orientale Sicula, 30, 96010 Priolo Gargallo SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-bussola-priolo-gargallo
- **sito:** http://www.labussolahotel.com/
- **Google Maps:** https://maps.google.com/?cid=14189492505314853162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-bussola-priolo-gargallo.it.html

### 17. B&B Domus Victoria
- **id:** `d27be47d-c6a5-4186-9445-6f8cfa1e9c83`
- **source:** onboarding
- **slug:** `b-b-domus-victoria-amaseno`
- **città:** Priverno
- **indirizzo:** Via Colle Pietroso, 4, 04015, 04015 Priverno LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-victoria-amaseno
- **sito:** https://www.domusvictoriapriverno.it/
- **Google Maps:** https://maps.google.com/?cid=7998328257940114083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-victoria-amaseno.it.html

### 18. Hotel Residence 11 Ponti
- **id:** `721ed8ac-d110-4b45-99f3-15d7495168b5`
- **source:** onboarding
- **slug:** `hotel-residence-11-ponti-alessandria-della-rocca`
- **città:** Prizzi
- **indirizzo:** Contrada Canalotto, 90038 Prizzi PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-11-ponti-alessandria-della-rocca
- **sito:** https://hotel-residence-11-ponti.italyexperience.top/
- **Google Maps:** https://maps.google.com/?cid=12434415241234916591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-11-ponti-alessandria-della-rocca.it.html

### 19. Agriturismo Le Spighe
- **id:** `52b7014c-b2e0-4ab5-b349-ae0e0b519f92`
- **source:** onboarding
- **slug:** `agriturismo-le-spighe-proceno`
- **città:** Proceno
- **indirizzo:** SS Cassia, km 140, 01020 Proceno VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-spighe-proceno
- **sito:** http://www.lespighe.it/
- **Google Maps:** https://maps.google.com/?cid=16726393437154928412&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-spighe-proceno.it.html

### 20. La Suite Hotel & Spa
- **id:** `1fe6295a-ae31-4b84-aaac-9cd9a28c4706`
- **source:** onboarding
- **slug:** `la-suite-hotel-spa-procida`
- **città:** Procida
- **indirizzo:** Via Flavio Gioia, 81, 80079 Procida NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-suite-hotel-spa-procida
- **sito:** http://www.lasuiteresort.com/
- **Google Maps:** https://maps.google.com/?cid=11371359733808676336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-suite-hotel-spa-procida.it.html

### 21. B&B ALTURA
- **id:** `c50c880f-7b25-4e1c-8af0-30155849bf43`
- **source:** onboarding
- **slug:** `b-b-altura-amaseno`
- **città:** Prossedi
- **indirizzo:** Via Principessa Augusta Gabrielli, 67, 04010 Prossedi LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-altura-amaseno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6946518911064439323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-altura-amaseno.it.html

### 22. Agriturismo Cascina Rossano
- **id:** `4d43ee40-ab8c-44aa-94d7-2895e94b7f28`
- **source:** onboarding
- **slug:** `agriturismo-cascina-rossano-provaglio-d-iseo`
- **città:** Provaglio d'Iseo
- **indirizzo:** Via Rossano, 2, 25050 Provaglio d'Iseo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-rossano-provaglio-d-iseo
- **sito:** http://www.cascinarossano.it/
- **Google Maps:** https://maps.google.com/?cid=17739378350182978620&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-rossano-provaglio-d-iseo.it.html

### 23. Hotel Villa San Giuseppe
- **id:** `8ae6f1c1-1cbd-46aa-ae31-13fd9efae370`
- **source:** onboarding
- **slug:** `hotel-villa-san-giuseppe-provaglio-d-iseo`
- **città:** Provaglio d'Iseo
- **indirizzo:** Via Nobile Osvaldo Fenaroli, 1, 25050 Provaglio d'Iseo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-san-giuseppe-provaglio-d-iseo
- **sito:** http://www.hotelvillasangiuseppe.it/
- **Google Maps:** https://maps.google.com/?cid=16913810671259554072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-san-giuseppe-provaglio-d-iseo.it.html

### 24. Rosa dei Venti
- **id:** `07c5a146-c806-45f3-bf6e-e04b55713db3`
- **source:** onboarding
- **slug:** `rosa-dei-venti-provaglio-d-iseo`
- **città:** Provaglio d'Iseo
- **indirizzo:** Via Stazione Vecchia, 97, 25050 Provaglio d'Iseo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosa-dei-venti-provaglio-d-iseo
- **sito:** https://www.rosadeiventiprovaglio.com/
- **Google Maps:** https://maps.google.com/?cid=15893435850103383845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosa-dei-venti-provaglio-d-iseo.it.html

### 25. Alla Vecchia Contrada B&B
- **id:** `a9621df2-d32e-462c-a388-3485d44653a3`
- **source:** onboarding
- **slug:** `alla-vecchia-contrada-b-b-provaglio-val-sabbia`
- **città:** Provaglio Val Sabbia
- **indirizzo:** Via Iᵒ Maggio, 6, 25070 Provaglio Val Sabbia BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-vecchia-contrada-b-b-provaglio-val-sabbia
- **sito:** https://www.booking.com/Share-26At92
- **Google Maps:** https://maps.google.com/?cid=10833703590687477750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-vecchia-contrada-b-b-provaglio-val-sabbia.it.html

### 26. Locanda del Borgo
- **id:** `9eb4dd3c-0f48-4ee5-968d-1531d372ddf3`
- **source:** onboarding
- **slug:** `locanda-del-borgo-prunetto`
- **città:** Prunetto
- **indirizzo:** Borgata Castello, 5, 12077 Prunetto CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-borgo-prunetto
- **sito:** http://locandaprunetto.com/it
- **Google Maps:** https://maps.google.com/?cid=14530215909712115163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-borgo-prunetto.it.html

### 27. Maeva Guesthouse Lake Garda
- **id:** `13136aa8-cc56-4e95-b34c-c764696ffb94`
- **source:** onboarding
- **slug:** `maeva-guesthouse-lake-garda-puegnago-del-garda`
- **città:** Puegnago del Garda
- **indirizzo:** Via Aldo Moro, 2, 25080 Puegnago del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maeva-guesthouse-lake-garda-puegnago-del-garda
- **sito:** https://maevagh.it/
- **Google Maps:** https://maps.google.com/?cid=14699586584180763161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maeva-guesthouse-lake-garda-puegnago-del-garda.it.html

### 28. A CASA DI ALICE
- **id:** `e6f0c9d1-6aa7-4597-9b81-755e2cbc30e7`
- **source:** onboarding
- **slug:** `a-casa-di-alice-pulsano`
- **città:** Pulsano
- **indirizzo:** Via Roma, 33, 74026 Pulsano TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-alice-pulsano
- **sito:** https://hotel-detail.com/a-casa-di-alice-pulsano-italy
- **Google Maps:** https://maps.google.com/?cid=11046296914979815868&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-alice-pulsano.it.html

### 29. B&B Le Stanze di Nonna Cecè
- **id:** `9fe2024a-779e-4bcd-816a-59c4bc80aa86`
- **source:** onboarding
- **slug:** `b-b-le-stanze-di-nonna-cece-pulsano`
- **città:** Pulsano
- **indirizzo:** via Vittorio Veneto, Piazza Maria Immacolata, 118, 74026 Pulsano TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-stanze-di-nonna-cece-pulsano
- **sito:** https://www.bblestanzedinonnacece.com/
- **Google Maps:** https://maps.google.com/?cid=937649206943665565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-stanze-di-nonna-cece-pulsano.it.html

### 30. La Locanda al Castello
- **id:** `c0db387c-c67e-4cc0-8e9f-2c43c4ffa000`
- **source:** onboarding
- **slug:** `la-locanda-al-castello-pulsano`
- **città:** Pulsano
- **indirizzo:** Piazza Castello, 3, 74026 Pulsano TA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-al-castello-pulsano
- **sito:** https://www.hotelitalian.com/la-locanda-al-castello/
- **Google Maps:** https://maps.google.com/?cid=980839646418175038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-al-castello-pulsano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

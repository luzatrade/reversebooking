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

## Batch 626 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Furnasa
- **id:** `fe79f374-6b9d-48f1-9788-c56474510fe9`
- **source:** onboarding
- **slug:** `albergo-furnasa-usseglio`
- **città:** Usseglio
- **indirizzo:** Via XXIV Maggio, 16, 10070 Usseglio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-furnasa-usseglio
- **sito:** http://www.ristorantehotelfurnasa.com/
- **Google Maps:** https://maps.google.com/?cid=14422312094413968630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-furnasa-usseglio.it.html

### 2. Albergo Grand'Usseglio
- **id:** `d5f8a3d4-b1a7-4c32-bc0b-7ea64cd14934`
- **source:** onboarding
- **slug:** `albergo-grand-usseglio-usseglio`
- **città:** Usseglio
- **indirizzo:** Via Roma, 21, 10070 Usseglio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-grand-usseglio-usseglio
- **sito:** https://www.hotelgrandusseglio.com/
- **Google Maps:** https://maps.google.com/?cid=3484265020976137738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-grand-usseglio-usseglio.it.html

### 3. Albergo Ristorante Pian Benot Nei e Soleil
- **id:** `e5d61947-a21b-479d-a7f8-9844bcb4b42a`
- **source:** onboarding
- **slug:** `albergo-ristorante-pian-benot-nei-e-soleil-usseglio`
- **città:** Usseglio
- **indirizzo:** Frazione, 10070 Usseglio TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-pian-benot-nei-e-soleil-usseglio
- **sito:** http://www.pianbenot.it/
- **Google Maps:** https://maps.google.com/?cid=12675964921146354741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-pian-benot-nei-e-soleil-usseglio.it.html

### 4. Hotel Crystal
- **id:** `3c58dacd-a136-4c4b-933f-e093dc151dca`
- **source:** onboarding
- **slug:** `hotel-crystal-ussita`
- **città:** Ussita
- **indirizzo:** Via Piè la Costa, 1/A, 62039 Ussita MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-crystal-ussita
- **sito:** https://hotel-crystal.mondoinviaggio.top/
- **Google Maps:** https://maps.google.com/?cid=17888202678941870344&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-crystal-ussita.it.html

### 5. Rifugio del Fargno
- **id:** `cf78bb0b-daf2-4440-929a-674dd851cb0b`
- **source:** onboarding
- **slug:** `rifugio-del-fargno-ussita`
- **città:** Ussita
- **indirizzo:** Forcella del Fargno, 62039 Ussita MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-del-fargno-ussita
- **sito:** http://www.rifugiofargno.it/
- **Google Maps:** https://maps.google.com/?cid=7261237702420972894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-del-fargno-ussita.it.html

### 6. Hotel Restaurant Diana
- **id:** `72076650-137a-48f9-874e-85e50d69350e`
- **source:** onboarding
- **slug:** `hotel-restaurant-diana-ustica`
- **città:** Ustica
- **indirizzo:** C/da San Paolo, snc, 90051 Ustica PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-restaurant-diana-ustica
- **sito:** http://www.hoteldiana-ustica.com/
- **Google Maps:** https://maps.google.com/?cid=8660260496162317202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-restaurant-diana-ustica.it.html

### 7. B&B Ramses
- **id:** `e0075b12-fbf5-4478-82e2-5113a5dd4970`
- **source:** onboarding
- **slug:** `b-b-ramses-barrali`
- **città:** Uta
- **indirizzo:** Via Stazione, 124/primo piano, 09068 Uta CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ramses-barrali
- **sito:** https://bb-ramses.hotelperiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=3929693669630572051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ramses-barrali.it.html

### 8. Corte Boero Bed&Breakfast - Eventi
- **id:** `ea1a2ea5-efac-42c9-a2d2-e087553cafc4`
- **source:** onboarding
- **slug:** `corte-boero-bed-breakfast-eventi-uta`
- **città:** Uta
- **indirizzo:** SP 1 Località Santa Lucia Uta, 09010, 09068 Uta CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-boero-bed-breakfast-eventi-uta
- **sito:** https://www.corteboero.com/
- **Google Maps:** https://maps.google.com/?cid=835948450543451873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-boero-bed-breakfast-eventi-uta.it.html

### 9. Domo San Leone
- **id:** `6e8a79f1-dc49-4447-8195-57d1dcfdef3c`
- **source:** onboarding
- **slug:** `domo-san-leone-barrali`
- **città:** Uta
- **indirizzo:** Via S. Leone, 27, 09068 Uta CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domo-san-leone-barrali
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7198959375077026281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domo-san-leone-barrali.it.html

### 10. Agriturismo - Azienda Agricola Bellandi
- **id:** `4b671346-345a-4906-957d-26743532e258`
- **source:** onboarding
- **slug:** `agriturismo-azienda-agricola-bellandi-uzzano`
- **città:** Uzzano
- **indirizzo:** Via Giacomo Matteotti, 48, 51010 Uzzano PT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-azienda-agricola-bellandi-uzzano
- **sito:** https://www.aziendabellandi.it/
- **Google Maps:** https://maps.google.com/?cid=2294898643729495089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-azienda-agricola-bellandi-uzzano.it.html

### 11. Mama Maja
- **id:** `3d6ca127-1aa3-4c6d-9740-9eb46b2ab5b0`
- **source:** onboarding
- **slug:** `mama-maja-vacri`
- **città:** Vacri
- **indirizzo:** Corso Umberto I, 4, 66010 Vacri CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mama-maja-vacri
- **sito:** https://mamamaja.it/
- **Google Maps:** https://maps.google.com/?cid=9429531672769822111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mama-maja-vacri.it.html

### 12. Sea Art Hotel
- **id:** `a883d4c2-757d-4d32-9ceb-6977a6aa7651`
- **source:** onboarding
- **slug:** `sea-art-hotel-vado-ligure`
- **città:** Vado Ligure
- **indirizzo:** SS1, Via Aurelia, 454, 17047 Vado Ligure SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sea-art-hotel-vado-ligure
- **sito:** https://seaarthotel.com/
- **Google Maps:** https://maps.google.com/?cid=3144634888515340479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sea-art-hotel-vado-ligure.it.html

### 13. B&B IL Vecchio Convento
- **id:** `a2d501fe-a5eb-4972-a185-c34d7cd0f489`
- **source:** onboarding
- **slug:** `b-b-il-vecchio-convento-vagli-sotto`
- **città:** Vagli Sotto
- **indirizzo:** Piazza del Convento, 1, 55030 Vagli Sotto LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vecchio-convento-vagli-sotto
- **sito:** https://centralstay.eu/il-vecchio-convento-vagli-di-sotto/
- **Google Maps:** https://maps.google.com/?cid=2366673144778227365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vecchio-convento-vagli-sotto.it.html

### 14. Agriturismo La Dimora dei Cavalieri
- **id:** `68bcac90-81c9-473c-afd4-01d1719bb610`
- **source:** onboarding
- **slug:** `agriturismo-la-dimora-dei-cavalieri-calitri`
- **città:** Vaglio Basilicata
- **indirizzo:** c.da Tataseppe, n, 1, 85010 Vaglio Basilicata PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-dimora-dei-cavalieri-calitri
- **sito:** http://www.dimoracavalieri.it/
- **Google Maps:** https://maps.google.com/?cid=6291220832763412933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-dimora-dei-cavalieri-calitri.it.html

### 15. L’Antica Quercia
- **id:** `b18452a9-7607-49ab-8c04-15e2c364b399`
- **source:** onboarding
- **slug:** `l-antica-quercia-vaglio-basilicata`
- **città:** Vaglio Basilicata
- **indirizzo:** Contrada Isca d’ecclesia 3, 85010 Vaglio Basilicata PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antica-quercia-vaglio-basilicata
- **sito:** https://www.lanticaquercia.com/
- **Google Maps:** https://maps.google.com/?cid=18257273650853586725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antica-quercia-vaglio-basilicata.it.html

### 16. Locanda Di Eolo
- **id:** `5baf3903-b552-4a70-b912-2eb15ccc5730`
- **source:** onboarding
- **slug:** `locanda-di-eolo-vaglio-basilicata`
- **città:** Vaglio Basilicata
- **indirizzo:** Localita' Rubavento, 85010 Vaglio Basilicata PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-di-eolo-vaglio-basilicata
- **sito:** https://locanda-di-eolo.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=8112373241608520050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-di-eolo-vaglio-basilicata.it.html

### 17. Residenza Balios
- **id:** `791ece83-715f-4e66-ab8c-119a5ed6facb`
- **source:** onboarding
- **slug:** `residenza-balios-vaglio-basilicata`
- **città:** Vaglio Basilicata
- **indirizzo:** Piazza dei Caduti, 12, 85010 Vaglio Basilicata PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-balios-vaglio-basilicata
- **sito:** https://residenzabalios.it/
- **Google Maps:** https://maps.google.com/?cid=14172646679824794820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-balios-vaglio-basilicata.it.html

### 18. B&B A Casa di Anna
- **id:** `a1e803e7-873d-4086-b73a-1bb0e408093d`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-anna-alice-bel-colle`
- **città:** Vaglio Serra
- **indirizzo:** Via Saborello, 27, 14049 Vaglio Serra AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-anna-alice-bel-colle
- **sito:** http://acasa-di-anna.it/
- **Google Maps:** https://maps.google.com/?cid=14581400818107019452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-anna-alice-bel-colle.it.html

### 19. B&B Locanda della Sesta Felicità
- **id:** `6d548475-ab7c-4c3b-a128-fec050b5c721`
- **source:** onboarding
- **slug:** `b-b-locanda-della-sesta-felicita-vaglio-serra`
- **città:** Vaglio Serra
- **indirizzo:** Via San Pancrazio, 3, 14049 Vaglio Serra AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-locanda-della-sesta-felicita-vaglio-serra
- **sito:** https://www.locandadellasestafelicita.com/
- **Google Maps:** https://maps.google.com/?cid=5885182341539081854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-locanda-della-sesta-felicita-vaglio-serra.it.html

### 20. Agriturismo il Ponticello
- **id:** `d1264efe-ec66-4d9b-9c4e-cd9ac5595be9`
- **source:** onboarding
- **slug:** `agriturismo-il-ponticello-vaiano`
- **città:** Vaiano
- **indirizzo:** Nucleo Fabio, località Fabio, 6, 59021 Vaiano PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-ponticello-vaiano
- **sito:** https://www.agriturismoilponticello.com/
- **Google Maps:** https://maps.google.com/?cid=9443610911379562567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-ponticello-vaiano.it.html

### 21. B&B Sanpancrazio
- **id:** `8a7bab0e-3a96-4e2c-87b2-28f535fde2f5`
- **source:** onboarding
- **slug:** `b-b-sanpancrazio-vaie`
- **città:** Vaie
- **indirizzo:** Via San Pancrazio, Passare da via Torino, Via S. Rocco, 24, 10050 Vaie TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sanpancrazio-vaie
- **sito:** http://www.sanpancrazio.net/
- **Google Maps:** https://maps.google.com/?cid=17392625946600549043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sanpancrazio-vaie.it.html

### 22. BED AND BREAKFAST CON BAGNO PRIVATO
- **id:** `ca8eae58-274d-442e-a1cf-a83737ac9be8`
- **source:** onboarding
- **slug:** `bed-and-breakfast-con-bagno-privato-arzago-d-adda`
- **città:** Vailate
- **indirizzo:** Via Martiri della Libertà, 41, 26019 Vailate CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-con-bagno-privato-arzago-d-adda
- **sito:** https://il-loto.com/
- **Google Maps:** https://maps.google.com/?cid=8969810074097152799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-con-bagno-privato-arzago-d-adda.it.html

### 23. LOCANDA I TAROCCHI RISTO ALLOGGI & PIZZA
- **id:** `894925b8-dc9e-424f-a505-964224e2f1ea`
- **source:** onboarding
- **slug:** `locanda-i-tarocchi-risto-alloggi-pizza-calvenzano`
- **città:** Vailate
- **indirizzo:** Via G. Verdi, 18, 26019 Vailate CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-i-tarocchi-risto-alloggi-pizza-calvenzano
- **sito:** https://pizzeria-locanda-tarocchi.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=18267333308472204111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-i-tarocchi-risto-alloggi-pizza-calvenzano.it.html

### 24. B&b I Greci
- **id:** `6519dd69-608c-413e-961a-8e58e7775ce2`
- **source:** onboarding
- **slug:** `b-b-i-greci-vairano-patenora`
- **città:** Vairano Patenora
- **indirizzo:** Via San Rocco, 81058 Vairano Patenora CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-greci-vairano-patenora
- **sito:** https://www.igreci.it/
- **Google Maps:** https://maps.google.com/?cid=15011765202599868169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-greci-vairano-patenora.it.html

### 25. TENUTA D'AUSILIO Event MIGLIORE HOTEL 4 STELLE VAIRANO PATENORA CAIANELLO
- **id:** `2e815843-de6d-4f9f-be1a-e232722a66ac`
- **source:** onboarding
- **slug:** `tenuta-d-ausilio-event-migliore-hotel-4-stelle-v-vairano-patenora`
- **città:** Vairano Patenora
- **indirizzo:** SS 85 Venafrana, 81058 Vairano Patenora CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-d-ausilio-event-migliore-hotel-4-stelle-v-vairano-patenora
- **sito:** http://www.tenutadausilio.it/
- **Google Maps:** https://maps.google.com/?cid=2290622903120583761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-d-ausilio-event-migliore-hotel-4-stelle-v-vairano-patenora.it.html

### 26. Hotel Vajont
- **id:** `4bc4b008-c567-446a-aad8-2bbcedd037f9`
- **source:** onboarding
- **slug:** `hotel-vajont-vajont`
- **città:** Vajont
- **indirizzo:** Piazza Monte Toc, 5, 33080 Vajont PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vajont-vajont
- **sito:** http://www.hotelvajont.com/
- **Google Maps:** https://maps.google.com/?cid=9960666654049584248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vajont-vajont.it.html

### 27. Albergo Ristorante La Rua
- **id:** `520d65b1-f20e-46ea-b465-2bf96efe71ea`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-rua-val-brembilla`
- **città:** Val Brembilla
- **indirizzo:** Via S. Gottardo, 49, 24012 Val Brembilla BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-rua-val-brembilla
- **sito:** https://albergo-ristorante-la-rua.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=17901790522568725444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-rua-val-brembilla.it.html

### 28. Bed & Breakfast “Castello Regina”
- **id:** `d1517e3b-003e-4847-8186-4b19386abecb`
- **source:** onboarding
- **slug:** `bed-breakfast-castello-regina-val-brembilla`
- **città:** Val Brembilla
- **indirizzo:** Via Cavaglia, 10, 24012 Val Brembilla BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-castello-regina-val-brembilla
- **sito:** http://www.bb-castelloregina-bergamo.it/
- **Google Maps:** https://maps.google.com/?cid=8403784327055407191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-castello-regina-val-brembilla.it.html

### 29. B&B Caterina.c
- **id:** `0ad97ece-aca5-4743-a8c8-c1ffcca9e032`
- **source:** onboarding
- **slug:** `b-b-caterina-c-val-della-torre`
- **città:** Val della Torre
- **indirizzo:** Via Betulle, 35, 10040 Val della Torre TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-caterina-c-val-della-torre
- **sito:** http://www.caterinapuntoc.it/
- **Google Maps:** https://maps.google.com/?cid=16575823598961455738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-caterina-c-val-della-torre.it.html

### 30. Vald Hotel
- **id:** `e1a566fa-3030-4fe7-b80c-15ebc165d4c4`
- **source:** onboarding
- **slug:** `vald-hotel-val-della-torre`
- **città:** Val della Torre
- **indirizzo:** Via Lanzo, 35, 10040 Val della Torre TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vald-hotel-val-della-torre
- **sito:** https://www.valdhotel.it/
- **Google Maps:** https://maps.google.com/?cid=10234042970253421120&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vald-hotel-val-della-torre.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

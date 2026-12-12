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

## Batch 031 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Loft 17
- **id:** `65b95f59-f161-4be6-a9f1-c9a2a196a14c`
- **source:** onboarding
- **slug:** `loft-17-albano-laziale`
- **città:** Albano Laziale
- **indirizzo:** Via della Vignetta, 17, 00041 Albano Laziale RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/loft-17-albano-laziale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15604625328250190290&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/loft-17-albano-laziale.it.html

### 2. Park Hotel Villamaria
- **id:** `0e48a18b-d49c-4368-98ae-acf2b2fb919b`
- **source:** onboarding
- **slug:** `park-hotel-villamaria-albano-laziale`
- **città:** Albano Laziale
- **indirizzo:** Via del Mare, 263, 00041 Albano Laziale RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-villamaria-albano-laziale
- **sito:** http://www.villamariaparkhotel.it/
- **Google Maps:** https://maps.google.com/?cid=14719209574403047954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-villamaria-albano-laziale.it.html

### 3. Villa dei Fantasmi
- **id:** `e9f6d8bc-4656-42d3-a344-8d04bcf13d92`
- **source:** onboarding
- **slug:** `villa-dei-fantasmi-albano-laziale`
- **città:** Albano Laziale
- **indirizzo:** Via dell'Osservatorio, 9, 00040 Rocca di Papa RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-dei-fantasmi-albano-laziale
- **sito:** http://www.villadeifantasmi.it/
- **Google Maps:** https://maps.google.com/?cid=10945206901242333863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-dei-fantasmi-albano-laziale.it.html

### 4. Villa Maximo in Albano
- **id:** `d222dd6b-b607-41ef-85bc-c06ce94311d5`
- **source:** onboarding
- **slug:** `villa-maximo-in-albano-albano-laziale`
- **città:** Albano Laziale
- **indirizzo:** Vicolo Olivella, 48, 00041 Albano Laziale RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maximo-in-albano-albano-laziale
- **sito:** https://alisastraveltips.com/villa-maximo-apartment-italy
- **Google Maps:** https://maps.google.com/?cid=10606601291932632688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maximo-in-albano-albano-laziale.it.html

### 5. B&B” La Tezza”
- **id:** `c54f5d06-598d-4f7f-ac5f-6d90b4159fa0`
- **source:** onboarding
- **slug:** `b-b-la-tezza-albano-sant-alessandro`
- **città:** Albano Sant'Alessandro
- **indirizzo:** Via Don Stefano Mangili, 5, 24060 Torre de' Roveri BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-tezza-albano-sant-alessandro
- **sito:** https://www.facebook.com/profile.php?id=100083898995223
- **Google Maps:** https://maps.google.com/?cid=11387921834045296912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-tezza-albano-sant-alessandro.it.html

### 6. G&G Giusy e Gabry
- **id:** `29d34042-09a0-4dc6-aca4-5c12f8a57b32`
- **source:** onboarding
- **slug:** `g-g-giusy-e-gabry-albano-vercellese`
- **città:** Albano Vercellese
- **indirizzo:** Via Ugo Foscolo, 7, 13048 Santhià VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/g-g-giusy-e-gabry-albano-vercellese
- **sito:** https://www.giusyegabry.it/
- **Google Maps:** https://maps.google.com/?cid=3403911518699770340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/g-g-giusy-e-gabry-albano-vercellese.it.html

### 7. Agriturismo Antica Corte Cason
- **id:** `a7acf5d7-ddfc-47a3-846c-ace44f00fd34`
- **source:** onboarding
- **slug:** `agriturismo-antica-corte-cason-albaredo-d-adige`
- **città:** Albaredo d'Adige
- **indirizzo:** Via Cason, 12/a, 37055 Tombazosana VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-antica-corte-cason-albaredo-d-adige
- **sito:** http://www.anticacortecason.it/
- **Google Maps:** https://maps.google.com/?cid=3648264823281397230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-antica-corte-cason-albaredo-d-adige.it.html

### 8. B&B Casetta 42
- **id:** `e363cc93-51a5-4149-b7b8-3b4c8fb186cb`
- **source:** onboarding
- **slug:** `b-b-casetta-42-albaredo-d-adige`
- **città:** Albaredo d'Adige
- **indirizzo:** Via Braggio, 133, 37040 Santo Stefano VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casetta-42-albaredo-d-adige
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5726842377242925996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casetta-42-albaredo-d-adige.it.html

### 9. BeB Il Conte
- **id:** `bb9f2f2f-b90a-4e14-aff9-da72ed3b3d9e`
- **source:** onboarding
- **slug:** `beb-il-conte-albaredo-d-adige`
- **città:** Albaredo d'Adige
- **indirizzo:** Piazza Gazzolo, 31, 37040 Gazzolo VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-il-conte-albaredo-d-adige
- **sito:** http://bbilconte.com/
- **Google Maps:** https://maps.google.com/?cid=12735674928587349295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-il-conte-albaredo-d-adige.it.html

### 10. Albergo Coira
- **id:** `91e44246-6d50-455a-a018-850b617d22aa`
- **source:** onboarding
- **slug:** `albergo-coira-albaredo-per-san-marco`
- **città:** Albaredo per San Marco
- **indirizzo:** Via Tavino, 24010 Colla-muggiasca BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-coira-albaredo-per-san-marco
- **sito:** https://www.albergocoira.com/
- **Google Maps:** https://maps.google.com/?cid=9285582173031714239&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-coira-albaredo-per-san-marco.it.html

### 11. Albergo Ristorante Pizzeria Miralago
- **id:** `982e6d81-aea6-4963-981c-fed4d9c528e1`
- **source:** onboarding
- **slug:** `albergo-ristorante-pizzeria-miralago-albaredo-per-san-marco`
- **città:** Albaredo per San Marco
- **indirizzo:** Via Ezio Vanoni, 4, 23010 Campo SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-pizzeria-miralago-albaredo-per-san-marco
- **sito:** https://www.miralago.net/
- **Google Maps:** https://maps.google.com/?cid=3964811635482057762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-pizzeria-miralago-albaredo-per-san-marco.it.html

### 12. CAsa Priula
- **id:** `40de8cb0-4610-49f3-b659-611978e21bca`
- **source:** onboarding
- **slug:** `casa-priula-albaredo-per-san-marco`
- **città:** Albaredo per San Marco
- **indirizzo:** Via Brasa, 14, 23010 Albaredo per San Marco SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-priula-albaredo-per-san-marco
- **sito:** http://www.casapriula.it/
- **Google Maps:** https://maps.google.com/?cid=17967919374083856795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-priula-albaredo-per-san-marco.it.html

### 13. Agriturismo Casa Delle Erbe
- **id:** `8f35c4ed-7f6e-4c1e-b87b-c9ff30f040ea`
- **source:** onboarding
- **slug:** `agriturismo-casa-delle-erbe-albareto`
- **città:** Albareto
- **indirizzo:** Località Pieve di Campi, 60A, 43051 Albareto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casa-delle-erbe-albareto
- **sito:** https://www.casadelleerbe.it/
- **Google Maps:** https://maps.google.com/?cid=9287531880453089655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casa-delle-erbe-albareto.it.html

### 14. Albergo Belvedere
- **id:** `a891657b-a608-4051-926f-7525d3347163`
- **source:** onboarding
- **slug:** `albergo-belvedere-albareto`
- **città:** Albareto
- **indirizzo:** SP52, 1, 19010 Ossegna SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-belvedere-albareto
- **sito:** http://hotel-belvedere.org.es/
- **Google Maps:** https://maps.google.com/?cid=1229232272442906957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-belvedere-albareto.it.html

### 15. Albergo Ristorante La Veranda
- **id:** `354b2252-efde-4c54-b251-564bed414aa7`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-veranda-albareto`
- **città:** Albareto
- **indirizzo:** Via Mario Padovani, 26, 19010 Tavarone SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-veranda-albareto
- **sito:** http://www.albergolaveranda.it/
- **Google Maps:** https://maps.google.com/?cid=4719455164702301026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-veranda-albareto.it.html

### 16. B&B Costalta
- **id:** `c3ed1206-aec5-4ad1-b4e9-d029a59029d5`
- **source:** onboarding
- **slug:** `b-b-costalta-albareto`
- **città:** Albareto
- **indirizzo:** Loc. Costalta, 67, Località Costalta, 67, 43053 Strela, Compiano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-costalta-albareto
- **sito:** http://www.costalta.com/
- **Google Maps:** https://maps.google.com/?cid=6832350631530132440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-costalta-albareto.it.html

### 17. B&B Il Casolare Bioenergetico : Seminari olistici, soggiorni per famiglie e gruppi.
- **id:** `e7528f49-1bbc-4a08-afc4-efb57de5b0f5`
- **source:** onboarding
- **slug:** `b-b-il-casolare-bioenergetico-seminari-olistici-albareto`
- **città:** Albareto
- **indirizzo:** Via Albareto, 402, 43051 Le Moie PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-casolare-bioenergetico-seminari-olistici-albareto
- **sito:** http://www.ilcasolarebioenergetico.it/
- **Google Maps:** https://maps.google.com/?cid=2634657393809725764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-casolare-bioenergetico-seminari-olistici-albareto.it.html

### 18. B&B Il Poggio di Traverde
- **id:** `2593796f-7448-4bab-921a-413d284e4ccd`
- **source:** onboarding
- **slug:** `b-b-il-poggio-di-traverde-albareto`
- **città:** Albareto
- **indirizzo:** Località Traverde, 15, 54027 Traverde MS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-poggio-di-traverde-albareto
- **sito:** https://ilpoggio-ditraverde.it/
- **Google Maps:** https://maps.google.com/?cid=7500166015938752244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-poggio-di-traverde-albareto.it.html

### 19. B&B New Arcobaleno Ossegna
- **id:** `72a09831-14c4-4dfb-b5c1-91c49a58dc9c`
- **source:** onboarding
- **slug:** `b-b-new-arcobaleno-ossegna-albareto`
- **città:** Albareto
- **indirizzo:** Via XXIV Maggio, 5, 19010 Ossegna SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-new-arcobaleno-ossegna-albareto
- **sito:** https://bb-new-arcobaleno-ossegna.mondoinviaggio.top/
- **Google Maps:** https://maps.google.com/?cid=10051287209689895150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-new-arcobaleno-ossegna-albareto.it.html

### 20. Borgo Casale
- **id:** `11e9b6cb-c33a-4dda-bf5d-198868d6aab4`
- **source:** onboarding
- **slug:** `borgo-casale-albareto`
- **città:** Albareto
- **indirizzo:** Località Casale, 43051 Albareto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-casale-albareto
- **sito:** http://www.borgocasale.it/
- **Google Maps:** https://maps.google.com/?cid=2921347264658563286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-casale-albareto.it.html

### 21. Casa del Gigi BnB
- **id:** `6ea9c25e-0eca-4a06-88fc-25ab117c2cf5`
- **source:** onboarding
- **slug:** `casa-del-gigi-bnb-albareto`
- **città:** Albareto
- **indirizzo:** Località Pieve di Campi, 41, 43051 Albareto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-gigi-bnb-albareto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6228390120060662551&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-gigi-bnb-albareto.it.html

### 22. Funghi e Fate
- **id:** `f079fef0-55f1-4415-9f7e-61ef434bfee9`
- **source:** onboarding
- **slug:** `funghi-e-fate-albareto`
- **città:** Albareto
- **indirizzo:** Gotra, 76, 43051 Albareto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/funghi-e-fate-albareto
- **sito:** http://www.funghiefate.com/
- **Google Maps:** https://maps.google.com/?cid=18146024235775939593&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/funghi-e-fate-albareto.it.html

### 23. Hotel Mistrello
- **id:** `e1866d3a-d59d-4764-b41f-9e89173ab4fc`
- **source:** onboarding
- **slug:** `hotel-mistrello-albareto`
- **città:** Albareto
- **indirizzo:** Via Europa, 2, 43043 Borgo Val di Taro PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mistrello-albareto
- **sito:** https://www.hotelmistrello.it/
- **Google Maps:** https://maps.google.com/?cid=3793303691354802545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mistrello-albareto.it.html

### 24. La Ca' Verde - Azienda Agricola e Bed and Breakfast Rurale
- **id:** `6c82bb02-8ac9-44c8-92d8-deb8aacad560`
- **source:** onboarding
- **slug:** `la-ca-verde-azienda-agricola-e-bed-and-breakfast-albareto`
- **città:** Albareto
- **indirizzo:** Via San Quirico, 65, 43051 Albareto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ca-verde-azienda-agricola-e-bed-and-breakfast-albareto
- **sito:** https://www.facebook.com/people/Azienda-Agricola-La-C%C3%A0-Verde/100070207481063/?paipv=0&eav=AfaDtcYk4NeZvuYYqhBqf8hMb--ecA6ERpbbBwaxseoLLrRKuHsWSWq6hqwOywR_lMU&_rdr
- **Google Maps:** https://maps.google.com/?cid=9957784714417958080&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ca-verde-azienda-agricola-e-bed-and-breakfast-albareto.it.html

### 25. La Castagna Matta
- **id:** `2e74437b-81a8-4637-b4b2-c9170a5384b5`
- **source:** onboarding
- **slug:** `la-castagna-matta-albareto`
- **città:** Albareto
- **indirizzo:** Località Case Mazzetta, 415/A, 43051 Case Mazzetta PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-castagna-matta-albareto
- **sito:** http://www.castagnamatta.it/
- **Google Maps:** https://maps.google.com/?cid=13389126648131678764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-castagna-matta-albareto.it.html

### 26. La Vecchia Colonia e La Castagna Matta
- **id:** `abe1765f-0253-4e6a-beba-d3a77d5ca3da`
- **source:** onboarding
- **slug:** `la-vecchia-colonia-e-la-castagna-matta-albareto`
- **città:** Albareto
- **indirizzo:** Località Case Mazzetta, 416, 43051 Case Mazzetta PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vecchia-colonia-e-la-castagna-matta-albareto
- **sito:** http://www.castagnamatta.it/
- **Google Maps:** https://maps.google.com/?cid=12460072873255603933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vecchia-colonia-e-la-castagna-matta-albareto.it.html

### 27. Al Brich
- **id:** `db9e18d5-7ba4-4391-97c8-f06ea68d25eb`
- **source:** onboarding
- **slug:** `al-brich-albaretto-della-torre`
- **città:** Albaretto della Torre
- **indirizzo:** Via S. Antonino, 1/A, 12050 Albaretto della Torre CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-brich-albaretto-della-torre
- **sito:** http://www.agriturismoalbrich.it/
- **Google Maps:** https://maps.google.com/?cid=9181147998060545394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-brich-albaretto-della-torre.it.html

### 28. B&B La Rola
- **id:** `02739ee6-9723-4590-a097-5140f09a0b7a`
- **source:** onboarding
- **slug:** `b-b-la-rola-albaretto-della-torre`
- **città:** Albaretto della Torre
- **indirizzo:** Via Umberto, 4, 12050 Albaretto della Torre CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-rola-albaretto-della-torre
- **sito:** http://bblarola.it/
- **Google Maps:** https://maps.google.com/?cid=13021011797889541757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-rola-albaretto-della-torre.it.html

### 29. Villa Moglietta Host in Langhe
- **id:** `bcd94a78-b12b-40d8-8076-f60733560e07`
- **source:** onboarding
- **slug:** `villa-moglietta-host-in-langhe-albaretto-della-torre`
- **città:** Albaretto della Torre
- **indirizzo:** Via S. Antonino, 9 a, 12050 Albaretto della Torre CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-moglietta-host-in-langhe-albaretto-della-torre
- **sito:** https://www.villamoglietta.it/
- **Google Maps:** https://maps.google.com/?cid=16068501349119086090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-moglietta-host-in-langhe-albaretto-della-torre.it.html

### 30. Agriturismo Alpe di Lemna
- **id:** `4d9ad0fa-3edb-4c4c-8b39-43e73bfb4561`
- **source:** onboarding
- **slug:** `agriturismo-alpe-di-lemna-albavilla`
- **città:** Albavilla
- **indirizzo:** Alpe di Lemna - Fraz, 22020 Lemna CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-alpe-di-lemna-albavilla
- **sito:** https://www.facebook.com/Alpe-di-Lemna-524851077640548/
- **Google Maps:** https://maps.google.com/?cid=860045308389593495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-alpe-di-lemna-albavilla.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

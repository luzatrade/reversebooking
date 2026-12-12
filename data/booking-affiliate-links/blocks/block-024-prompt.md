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

## Batch 024 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Ristorante Hotel Guerrinuccio
- **id:** `4ce53ef2-2bda-4ea7-a8d8-b33001ce6568`
- **source:** onboarding
- **slug:** `ristorante-hotel-guerrinuccio-aielli`
- **città:** Aielli
- **indirizzo:** Via Sardellino, 4, 67041 Aielli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-guerrinuccio-aielli
- **sito:** http://www.guerrinuccio.it/
- **Google Maps:** https://maps.google.com/?cid=4421038599346935809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-guerrinuccio-aielli.it.html

### 2. Agriturismo Fargani
- **id:** `24fa9ba4-37a6-4e89-876c-05e356dd79b5`
- **source:** onboarding
- **slug:** `agriturismo-fargani-aiello-calabro`
- **città:** Aiello Calabro
- **indirizzo:** Localita' Fargani, 7, 87031 Aiello Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fargani-aiello-calabro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7249667936170551722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fargani-aiello-calabro.it.html

### 3. B&B Benvenuti al Sud
- **id:** `4bcf3d24-1414-4098-887a-77731bd880e0`
- **source:** onboarding
- **slug:** `b-b-benvenuti-al-sud-aiello-calabro`
- **città:** Aiello Calabro
- **indirizzo:** Via Convento, 4, 87031 Aiello Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-benvenuti-al-sud-aiello-calabro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6326925089965493359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-benvenuti-al-sud-aiello-calabro.it.html

### 4. Hotel Ristorante Marechiaro
- **id:** `05269dc0-9bd5-43ca-bc71-09b0d300e31e`
- **source:** onboarding
- **slug:** `hotel-ristorante-marechiaro-aiello-calabro`
- **città:** Aiello Calabro
- **indirizzo:** Corso Europa, 62, 87032 Campora San Giovanni CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-marechiaro-aiello-calabro
- **sito:** http://www.hotelmarechiaro.eu/contatti/
- **Google Maps:** https://maps.google.com/?cid=4192790046572711865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-marechiaro-aiello-calabro.it.html

### 5. LIDO TIRRENO BEACH
- **id:** `896317fa-0e9a-4b3f-8ee0-250ee532bb2a`
- **source:** onboarding
- **slug:** `lido-tirreno-beach-aiello-calabro`
- **città:** Aiello Calabro
- **indirizzo:** Lungomare, 87032 Campora San Giovanni CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lido-tirreno-beach-aiello-calabro
- **sito:** http://www.lidotirreno.it/
- **Google Maps:** https://maps.google.com/?cid=4904824995771431176&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lido-tirreno-beach-aiello-calabro.it.html

### 6. Tillesia Affittacamere (MVM srls)
- **id:** `61bac591-7b24-4b89-b48e-e8b295f1d8ec`
- **source:** onboarding
- **slug:** `tillesia-affittacamere-mvm-srls-aiello-calabro`
- **città:** Aiello Calabro
- **indirizzo:** Corso Vittorio Emanuele II, 87031 Aiello Calabro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tillesia-affittacamere-mvm-srls-aiello-calabro
- **sito:** https://www.booking.com/Share-X2ZC64
- **Google Maps:** https://maps.google.com/?cid=17986835161906680028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tillesia-affittacamere-mvm-srls-aiello-calabro.it.html

### 7. VILLA G&G CALABRIA
- **id:** `880c6a51-fade-4b2f-8ce3-5eb5256a78f2`
- **source:** onboarding
- **slug:** `villa-g-g-calabria-aiello-calabro`
- **città:** Aiello Calabro
- **indirizzo:** Via Lungomare Tirreno, 87032 Campora San Giovanni CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-g-g-calabria-aiello-calabro
- **sito:** https://villa-gg.inn.fan/
- **Google Maps:** https://maps.google.com/?cid=13804054967461921411&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-g-g-calabria-aiello-calabro.it.html

### 8. Al Castello di Aiello - Casa Vacanze
- **id:** `0a0e6ae9-c7de-4ebf-84ac-264923a38f57`
- **source:** onboarding
- **slug:** `al-castello-di-aiello-casa-vacanze-aiello-del-friuli`
- **città:** Aiello del Friuli
- **indirizzo:** Via F. Petrarca, 20, 33041 Aiello del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-castello-di-aiello-casa-vacanze-aiello-del-friuli
- **sito:** https://www.alcastellodiaiello.com/
- **Google Maps:** https://maps.google.com/?cid=8534074927002606483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-castello-di-aiello-casa-vacanze-aiello-del-friuli.it.html

### 9. al Vecchio Confine Cervignano del Friuli
- **id:** `15812730-0917-47ae-8689-124901d3bd3d`
- **source:** onboarding
- **slug:** `al-vecchio-confine-cervignano-del-friuli-aiello-del-friuli`
- **città:** Aiello del Friuli
- **indirizzo:** Via Palmanova, 11, 33052 Strassoldo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-vecchio-confine-cervignano-del-friuli-aiello-del-friuli
- **sito:** http://www.alvecchioconfine.it/
- **Google Maps:** https://maps.google.com/?cid=10701192820067696995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-vecchio-confine-cervignano-del-friuli-aiello-del-friuli.it.html

### 10. Albergo Trattoria AL TAJ
- **id:** `055c6093-68fb-4c42-88ce-2b40c49461c6`
- **source:** onboarding
- **slug:** `albergo-trattoria-al-taj-aiello-del-friuli`
- **città:** Aiello del Friuli
- **indirizzo:** Via Julia, 25, 33050 Sevegliano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-trattoria-al-taj-aiello-del-friuli
- **sito:** https://www.albergotrattorialtaj.com/
- **Google Maps:** https://maps.google.com/?cid=1916246623189195608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-trattoria-al-taj-aiello-del-friuli.it.html

### 11. B&B "La meridiana"
- **id:** `a6961f0e-167b-4fbb-996c-fa0a3840204a`
- **source:** onboarding
- **slug:** `b-b-la-meridiana-aiello-del-friuli`
- **città:** Aiello del Friuli
- **indirizzo:** Via F. Petrarca, 1, 33041 Aiello del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-meridiana-aiello-del-friuli
- **sito:** http://www.bblameridiana.com/
- **Google Maps:** https://maps.google.com/?cid=14654254969874574942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-meridiana-aiello-del-friuli.it.html

### 12. Casa Barnaba-manin
- **id:** `05cafdd8-e5e2-4e26-8b24-b512080abcc2`
- **source:** onboarding
- **slug:** `casa-barnaba-manin-aiello-del-friuli`
- **città:** Aiello del Friuli
- **indirizzo:** Via Stretta, 1, 33050 Clauiano UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-barnaba-manin-aiello-del-friuli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12391731015484248883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-barnaba-manin-aiello-del-friuli.it.html

### 13. Hotel Villa Strassoldo "Ex Attianese Hotel"
- **id:** `61245f49-752e-4b49-9114-88d4c3577400`
- **source:** onboarding
- **slug:** `hotel-villa-strassoldo-ex-attianese-hotel-aiello-del-friuli`
- **città:** Aiello del Friuli
- **indirizzo:** Via Cisis, 31, 33052 Strassoldo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-strassoldo-ex-attianese-hotel-aiello-del-friuli
- **sito:** http://www.hotelvillastrassoldo.com/
- **Google Maps:** https://maps.google.com/?cid=10440532794331055534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-strassoldo-ex-attianese-hotel-aiello-del-friuli.it.html

### 14. Là di Cesar - affittacamere
- **id:** `d0cc4468-26bb-4d30-825e-b7e77c5ab050`
- **source:** onboarding
- **slug:** `la-di-cesar-affittacamere-cesar`
- **città:** Aiello del Friuli
- **indirizzo:** Via G. Mazzini, 15, 33041 Aiello del Friuli UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-di-cesar-affittacamere-cesar
- **sito:** https://ladicesar.com/
- **Google Maps:** https://maps.google.com/?cid=557658947022508946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-di-cesar-affittacamere-cesar.it.html

### 15. Hotel Don Lorenzo
- **id:** `f6c47d13-dde1-42a5-a724-2ef6a796ac57`
- **source:** onboarding
- **slug:** `hotel-don-lorenzo-aiello-del-sabato`
- **città:** Aiello del Sabato
- **indirizzo:** Via Terminio, 24, 83028 Sala AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-don-lorenzo-aiello-del-sabato
- **sito:** https://hotel-don-lorenzo.hotelpreferito.top/
- **Google Maps:** https://maps.google.com/?cid=5273154445796583656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-don-lorenzo-aiello-del-sabato.it.html

### 16. La Locandina Ristorante
- **id:** `d2623a71-42db-4e65-8c36-8ad3b79cbe89`
- **source:** onboarding
- **slug:** `la-locandina-ristorante-aiello-del-sabato`
- **città:** Aiello del Sabato
- **indirizzo:** Via Palazzo Parisi, 13, 83020 Aiello del Sabato AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locandina-ristorante-aiello-del-sabato
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10091206576029123995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locandina-ristorante-aiello-del-sabato.it.html

### 17. Villa Calvo Ricevimenti
- **id:** `951f3c9b-b100-45b4-8638-0a0564bed09b`
- **source:** onboarding
- **slug:** `villa-calvo-ricevimenti-aiello-del-sabato`
- **città:** Aiello del Sabato
- **indirizzo:** Via Palazzo Parisi, 13, 83020 Aiello del Sabato AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-calvo-ricevimenti-aiello-del-sabato
- **sito:** https://www.villacalvo.it/
- **Google Maps:** https://maps.google.com/?cid=12800700084167412962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-calvo-ricevimenti-aiello-del-sabato.it.html

### 18. Agriturismo Terre Rosse Di Massadita
- **id:** `9536ad46-9f33-4817-bece-c7d663c6d60b`
- **source:** onboarding
- **slug:** `agriturismo-terre-rosse-di-massadita-aieta`
- **città:** Aieta
- **indirizzo:** ctr. Massadita, 87020 Aieta CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terre-rosse-di-massadita-aieta
- **sito:** http://www.terrerossedimassadita.it/
- **Google Maps:** https://maps.google.com/?cid=1080933526810962738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terre-rosse-di-massadita-aieta.it.html

### 19. B&B " B&B Casa za CLARA"
- **id:** `e1349c26-0376-48b1-8757-0a174c481a98`
- **source:** onboarding
- **slug:** `b-b-b-b-casa-za-clara-aieta`
- **città:** Aieta
- **indirizzo:** Via Lomonaco Notar, 5, 87020 Aieta CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-b-b-casa-za-clara-aieta
- **sito:** http://casazaclara.it/
- **Google Maps:** https://maps.google.com/?cid=6660607543012478108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-b-b-casa-za-clara-aieta.it.html

### 20. B&B Biancaluna
- **id:** `ecdd8d60-ab06-439c-91bf-fa1b49e4ee1b`
- **source:** onboarding
- **slug:** `b-b-biancaluna-aieta`
- **città:** Aieta
- **indirizzo:** V. Cantogrande, 75, 87020 Aieta CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-biancaluna-aieta
- **sito:** https://plantostay.it/bb-biancaluna-aieta-italy
- **Google Maps:** https://maps.google.com/?cid=4275062160864511682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-biancaluna-aieta.it.html

### 21. B&B Li Gutti
- **id:** `044923e5-6f94-48cd-bca7-88d208158792`
- **source:** onboarding
- **slug:** `b-b-li-gutti-aieta`
- **città:** Aieta
- **indirizzo:** Discesa Pisano, 21, 87020 Aieta CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-li-gutti-aieta
- **sito:** https://airbnb.com/h/ligutti
- **Google Maps:** https://maps.google.com/?cid=17301521466060425976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-li-gutti-aieta.it.html

### 22. Harmony
- **id:** `87c6f694-5f9c-4f6e-91e0-dd6e519ce187`
- **source:** onboarding
- **slug:** `harmony-aieta`
- **città:** Aieta
- **indirizzo:** Lungomare Colonnello Francesco Sirimarco, 22, 87020 Tortora Marina CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/harmony-aieta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8466329365165765495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/harmony-aieta.it.html

### 23. Hotel Borgo La Tana - Maratea
- **id:** `71e5e601-fb52-46dd-b6e6-4085cb9cdd46`
- **source:** onboarding
- **slug:** `hotel-borgo-la-tana-maratea-aieta`
- **città:** Aieta
- **indirizzo:** Via dell'Amicizia, 22, 85046 Castrocucco di Maratea PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-borgo-la-tana-maratea-aieta
- **sito:** https://www.latanahotelmaratea.it/
- **Google Maps:** https://maps.google.com/?cid=7926775886476300514&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-borgo-la-tana-maratea-aieta.it.html

### 24. Hotel Napoleone
- **id:** `e534813f-2aa6-4ee9-9a14-ea3050e66e4c`
- **source:** onboarding
- **slug:** `hotel-napoleone-aieta`
- **città:** Aieta
- **indirizzo:** Viale A. Moro, 109, 87020 Tortora Marina CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-napoleone-aieta
- **sito:** http://www.hotelnapoleone.it/
- **Google Maps:** https://maps.google.com/?cid=5498857415938551236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-napoleone-aieta.it.html

### 25. Le Due Lanterne
- **id:** `8fd4ea5a-0a7b-4fec-afce-4630c640399c`
- **source:** onboarding
- **slug:** `le-due-lanterne-aieta`
- **città:** Aieta
- **indirizzo:** V. Cantogrande, 36, 87020 Aieta CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-due-lanterne-aieta
- **sito:** http://www.leduelanterne.it/
- **Google Maps:** https://maps.google.com/?cid=13941170234801475525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-due-lanterne-aieta.it.html

### 26. Hotel Ascot
- **id:** `aa873f32-8a16-4eea-b16b-fe23ca7fa095`
- **source:** onboarding
- **slug:** `hotel-ascot-ailano`
- **città:** Ailano
- **indirizzo:** Via Ceraselle, 55, 81059 Montano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ascot-ailano
- **sito:** https://direct-book.com/properties/HotelAscotCaianelloDirect
- **Google Maps:** https://maps.google.com/?cid=16184597349174135481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ascot-ailano.it.html

### 27. La Quercia di Aorivola
- **id:** `34d341a4-2059-47f5-abdb-9e80aae1eaec`
- **source:** onboarding
- **slug:** `la-quercia-di-aorivola-ailano`
- **città:** Ailano
- **indirizzo:** Via Teano, 3, 81059 Aorivola CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-quercia-di-aorivola-ailano
- **sito:** https://checkcalendar.eu/la-quercia-di-aorivola-caianello
- **Google Maps:** https://maps.google.com/?cid=2740965662439807622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-quercia-di-aorivola-ailano.it.html

### 28. Albergo & Ristorante della Posta
- **id:** `42c1a052-d52e-4998-b1a2-a0ee7fd2f7a4`
- **source:** onboarding
- **slug:** `albergo-ristorante-della-posta-ailoche`
- **città:** Ailoche
- **indirizzo:** Via Provinciale, 235, 13835 Trivero BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-della-posta-ailoche
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11226353080122631537&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-della-posta-ailoche.it.html

### 29. Azienda Agricola con Agriturismo Ca' nel Bosco
- **id:** `e8620e86-6969-4fc4-945c-f0a41f9cd40d`
- **source:** onboarding
- **slug:** `azienda-agricola-con-agriturismo-ca-nel-bosco-ailoche`
- **città:** Ailoche
- **indirizzo:** 13833, Frazione Gila, 25/b, 13833 Portula BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-con-agriturismo-ca-nel-bosco-ailoche
- **sito:** http://www.agricanelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=4941209576302158229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-con-agriturismo-ca-nel-bosco-ailoche.it.html

### 30. B&B La Biulla
- **id:** `eb60e5f6-5e2d-4a89-bc78-33b63e16ada0`
- **source:** onboarding
- **slug:** `b-b-la-biulla-ailoche`
- **città:** Ailoche
- **indirizzo:** Via G. Porta, 39, 13863 Biolla BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-biulla-ailoche
- **sito:** https://beb.it/labiulla
- **Google Maps:** https://maps.google.com/?cid=7030799044744471047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-biulla-ailoche.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

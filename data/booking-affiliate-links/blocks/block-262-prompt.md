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

## Batch 262 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Relais Al Convento
- **id:** `01ffc2c2-6ce0-4117-af38-8916bd628fc0`
- **source:** onboarding
- **slug:** `relais-al-convento-campello-sul-clitunno`
- **città:** Campello sul Clitunno
- **indirizzo:** Via Palazzetto, 3-5, 06042 Campello sul Clitunno PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-al-convento-campello-sul-clitunno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13097079154794235357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-al-convento-campello-sul-clitunno.it.html

### 2. Ca dal Cros
- **id:** `086667ac-be73-403f-9c6f-710a2f4a95c0`
- **source:** onboarding
- **slug:** `ca-dal-cros-campertogno`
- **città:** Campertogno
- **indirizzo:** Localita' Gabbio, 13023 Campertogno VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-dal-cros-campertogno
- **sito:** https://www.cadalcros.it/
- **Google Maps:** https://maps.google.com/?cid=1849433878108245240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-dal-cros-campertogno.it.html

### 3. Il Gatto e la Volpe Campeggio
- **id:** `0df9f127-b0cc-4efe-a5d1-ac2426866b2e`
- **source:** onboarding
- **slug:** `il-gatto-e-la-volpe-campeggio-campertogno`
- **città:** Campertogno
- **indirizzo:** Localita, 13023 Campertogno VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-gatto-e-la-volpe-campeggio-campertogno
- **sito:** https://ilgattoelavolpe.it/tariffe
- **Google Maps:** https://maps.google.com/?cid=14121963907844457543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-gatto-e-la-volpe-campeggio-campertogno.it.html

### 4. Villa Ottocento
- **id:** `e14931f7-7fbc-4bf5-9a37-6f0108c4e669`
- **source:** onboarding
- **slug:** `villa-ottocento-campertogno`
- **città:** Campertogno
- **indirizzo:** Via San Rocco, 2, 13023 Campertogno VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-ottocento-campertogno
- **sito:** http://www.villaottocento.it/
- **Google Maps:** https://maps.google.com/?cid=8208664428726801814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-ottocento-campertogno.it.html

### 5. Affittacamere Il Girasole
- **id:** `8a9b62b2-f331-4bbb-ae2b-4ba85fb56ac9`
- **source:** onboarding
- **slug:** `affittacamere-il-girasole-campi-bisenzio`
- **città:** Campi Bisenzio
- **indirizzo:** Via Francesco Petrarca, 20, 50013 Campi Bisenzio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-il-girasole-campi-bisenzio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14816064312681412521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-il-girasole-campi-bisenzio.it.html

### 6. Albergo Indicatore
- **id:** `ee7b4252-eb0f-465d-8c02-4f88fea757fd`
- **source:** onboarding
- **slug:** `albergo-indicatore-campi-bisenzio`
- **città:** Campi Bisenzio
- **indirizzo:** Via XIII Martiri, 282, 50013 Campi Bisenzio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-indicatore-campi-bisenzio
- **sito:** https://sites.google.com/hotelindicatorefirenze.com/hotelindicatore/home-page
- **Google Maps:** https://maps.google.com/?cid=1839854820129442125&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-indicatore-campi-bisenzio.it.html

### 7. Anda e Rianda Bed and Breakfast
- **id:** `697e3c2d-1540-4c3c-86a4-3e829955aca5`
- **source:** onboarding
- **slug:** `anda-e-rianda-bed-and-breakfast-campi-bisenzio`
- **città:** Campi Bisenzio
- **indirizzo:** Via Pistoiese, 79-81, 50013 San Donnino FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anda-e-rianda-bed-and-breakfast-campi-bisenzio
- **sito:** http://www.andaerianda.com/
- **Google Maps:** https://maps.google.com/?cid=4668264186930813247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anda-e-rianda-bed-and-breakfast-campi-bisenzio.it.html

### 8. Bed and Breakfast Le Makè
- **id:** `30372298-fc30-4491-838c-78d64df2f8eb`
- **source:** onboarding
- **slug:** `bed-and-breakfast-le-make-campi-bisenzio`
- **città:** Campi Bisenzio
- **indirizzo:** Via Castronella, 280, 50013 Campi Bisenzio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-le-make-campi-bisenzio
- **sito:** http://www.lemake.it/
- **Google Maps:** https://maps.google.com/?cid=1693594584521066342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-le-make-campi-bisenzio.it.html

### 9. Hotel 500 Firenze
- **id:** `b237a6ea-e8b5-445d-be1c-0e295a96329d`
- **source:** onboarding
- **slug:** `hotel-500-firenze-campi-bisenzio`
- **città:** Campi Bisenzio
- **indirizzo:** Via Tomerello, 1, 50013 Campi Bisenzio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-500-firenze-campi-bisenzio
- **sito:** http://www.hotel500firenze.com/
- **Google Maps:** https://maps.google.com/?cid=17358776286791576938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-500-firenze-campi-bisenzio.it.html

### 10. Hotel Bisenzio
- **id:** `90e381d0-4ee7-4cb8-82f4-3553bf95fd5c`
- **source:** onboarding
- **slug:** `hotel-bisenzio-campi-bisenzio`
- **città:** Campi Bisenzio
- **indirizzo:** Via dei Confini, 184, 50013 Campi Bisenzio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bisenzio-campi-bisenzio
- **sito:** http://www.hotelbisenzio.com/
- **Google Maps:** https://maps.google.com/?cid=10561831219620030750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bisenzio-campi-bisenzio.it.html

### 11. Hotel ibis Firenze Prato Est
- **id:** `9c2290ab-7bd8-4ba9-8fb5-80518852a56a`
- **source:** onboarding
- **slug:** `hotel-ibis-firenze-prato-est-campi-bisenzio`
- **città:** Campi Bisenzio
- **indirizzo:** Località Capalle, Via Fratelli Cervi, 50013 Campi Bisenzio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ibis-firenze-prato-est-campi-bisenzio
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=3305&merchantid=seo-maps-IT-3305&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=4876684009361208251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ibis-firenze-prato-est-campi-bisenzio.it.html

### 12. Hotel Primo
- **id:** `05898000-fc95-460e-bf4b-8077bbc3c201`
- **source:** onboarding
- **slug:** `hotel-primo-campi-bisenzio`
- **città:** Campi Bisenzio
- **indirizzo:** Via Barberinese, 109, 50013 Campi Bisenzio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-primo-campi-bisenzio
- **sito:** https://www.hotel-primo.it/
- **Google Maps:** https://maps.google.com/?cid=17973338817828005297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-primo-campi-bisenzio.it.html

### 13. M2 Hotel
- **id:** `05331749-05ae-4f37-a08c-38e0a8d7398c`
- **source:** onboarding
- **slug:** `m2-hotel-campi-bisenzio`
- **città:** Campi Bisenzio
- **indirizzo:** Via dei Confini, 207, 50013 Campi Bisenzio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/m2-hotel-campi-bisenzio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8088775014024380106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/m2-hotel-campi-bisenzio.it.html

### 14. Starhotels Vespucci
- **id:** `9d51116f-ef28-4237-a02c-1e13aa87e350`
- **source:** onboarding
- **slug:** `starhotels-vespucci-campi-bisenzio`
- **città:** Campi Bisenzio
- **indirizzo:** Via San Quirico, 292/A, 50010 Campi Bisenzio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/starhotels-vespucci-campi-bisenzio
- **sito:** http://www.starhotels.com/en/our-hotels/vespucci-florence/
- **Google Maps:** https://maps.google.com/?cid=11842649669848776487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/starhotels-vespucci-campi-bisenzio.it.html

### 15. Tenuta La Rosa B&B
- **id:** `cf70e830-c76e-478d-9877-c24613cb6907`
- **source:** onboarding
- **slug:** `tenuta-la-rosa-b-b-campi-bisenzio`
- **città:** Campi Bisenzio
- **indirizzo:** Via San Quirico, 85/interno 2, 50013 Campi Bisenzio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-la-rosa-b-b-campi-bisenzio
- **sito:** https://www.hotelitalian.com/tenuta-la-rosa-bb/
- **Google Maps:** https://maps.google.com/?cid=13576900851951420666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-la-rosa-b-b-campi-bisenzio.it.html

### 16. The Gate Hotel
- **id:** `be06e506-940f-466d-8a4f-f2ec8f3e2325`
- **source:** onboarding
- **slug:** `the-gate-hotel-campi-bisenzio`
- **città:** Campi Bisenzio
- **indirizzo:** Area di servizio Firenze Nord, 50019, Area Di Servizio Firenze Nord, 50019 Sesto Fiorentino FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-gate-hotel-campi-bisenzio
- **sito:** https://www.thegatehotel.it/?utm_medium=organic&utm_source=GB
- **Google Maps:** https://maps.google.com/?cid=9725510718366614795&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-gate-hotel-campi-bisenzio.it.html

### 17. West Florence Hotel
- **id:** `ce5f94ba-a374-4b9b-986f-a11d6a180bfe`
- **source:** onboarding
- **slug:** `west-florence-hotel-campi-bisenzio`
- **città:** Campi Bisenzio
- **indirizzo:** Via Guido Guinizelli, 15, 50013 Campi Bisenzio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/west-florence-hotel-campi-bisenzio
- **sito:** http://www.westflorencehotel.it/
- **Google Maps:** https://maps.google.com/?cid=18319250959585411315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/west-florence-hotel-campi-bisenzio.it.html

### 18. Agave Bed&Breakfast
- **id:** `becd1f05-daf1-4078-b0d2-e5c8c6e35650`
- **source:** onboarding
- **slug:** `agave-bed-breakfast-campi-salentina`
- **città:** Campi Salentina
- **indirizzo:** Via Filippo Turati, 19, 73012 Campi Salentina LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agave-bed-breakfast-campi-salentina
- **sito:** http://www.agavebb.it/
- **Google Maps:** https://maps.google.com/?cid=2631943051014237945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agave-bed-breakfast-campi-salentina.it.html

### 19. B&B Il Centro Storico
- **id:** `a352b7cc-b936-4269-b54b-8a667b039c62`
- **source:** onboarding
- **slug:** `b-b-il-centro-storico-campi-salentina`
- **città:** Campi Salentina
- **indirizzo:** Via S. Giovanni, 23, 73012 Campi Salentina LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-centro-storico-campi-salentina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12306975362125048572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-centro-storico-campi-salentina.it.html

### 20. Bed and Breakfast Villa Rita
- **id:** `8364fd60-9ae1-446c-9f36-7f3b5503e72d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-villa-rita-campi-salentina`
- **città:** Campi Salentina
- **indirizzo:** Strada vicinale cornolaro SNC, Contrada Cupa, 73012 Campi Salentina LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-villa-rita-campi-salentina
- **sito:** http://www.bebvillarita.com/
- **Google Maps:** https://maps.google.com/?cid=1282725989192343489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-villa-rita-campi-salentina.it.html

### 21. Fenisia Guest House
- **id:** `6fb9f9b7-78d7-4fb7-a143-7e1c5d33c9bd`
- **source:** onboarding
- **slug:** `fenisia-guest-house-campi-salentina`
- **città:** Campi Salentina
- **indirizzo:** Via Taranto, 10, 73012 Campi Salentina LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fenisia-guest-house-campi-salentina
- **sito:** http://www.airbnb.it/
- **Google Maps:** https://maps.google.com/?cid=9183735185132719785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fenisia-guest-house-campi-salentina.it.html

### 22. Guerrieri Suites & Spa
- **id:** `3923d8b7-6c86-48ac-8de8-5ab37d9fda49`
- **source:** onboarding
- **slug:** `guerrieri-suites-spa-campi-salentina`
- **città:** Campi Salentina
- **indirizzo:** Via Pirrotta, 31, 73012 Campi Salentina LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guerrieri-suites-spa-campi-salentina
- **sito:** http://www.guerrierisuites.com/
- **Google Maps:** https://maps.google.com/?cid=10051809530739013939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guerrieri-suites-spa-campi-salentina.it.html

### 23. Piccola Dimora Don Giovanni
- **id:** `861584f0-96b7-409b-9407-076cb0f6997d`
- **source:** onboarding
- **slug:** `piccola-dimora-don-giovanni-campi-salentina`
- **città:** Campi Salentina
- **indirizzo:** Via Santa Filomena, 73012 Campi Salentina LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccola-dimora-don-giovanni-campi-salentina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9554833055953669797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccola-dimora-don-giovanni-campi-salentina.it.html

### 24. Virò B&B
- **id:** `1ae18d96-48fb-4c52-959e-ab06ef5afc28`
- **source:** onboarding
- **slug:** `viro-b-b-campi-salentina`
- **città:** Campi Salentina
- **indirizzo:** Viale Stazione, 32, 73012 Campi Salentina LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/viro-b-b-campi-salentina
- **sito:** http://www.bebviro.it/contatti.html
- **Google Maps:** https://maps.google.com/?cid=9988917947751447557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/viro-b-b-campi-salentina.it.html

### 25. La Bursch Country House
- **id:** `ccc5deac-b43a-41dc-a360-188485f724d6`
- **source:** onboarding
- **slug:** `la-bursch-country-house-campiglia-cervo`
- **città:** Campiglia Cervo
- **indirizzo:** Frazione Oretto, 22, 13812 Campiglia Cervo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bursch-country-house-campiglia-cervo
- **sito:** https://labursch.com/
- **Google Maps:** https://maps.google.com/?cid=672845986165101610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bursch-country-house-campiglia-cervo.it.html

### 26. B&B Vecchia Fonte
- **id:** `cee5323e-1d8a-4da4-84f4-dce43ec62530`
- **source:** onboarding
- **slug:** `b-b-vecchia-fonte-campiglia-marittima`
- **città:** Campiglia Marittima
- **indirizzo:** Via di S. Vincenzo, 10, 57021 Campiglia Marittima LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vecchia-fonte-campiglia-marittima
- **sito:** http://www.vecchiafonte.it/
- **Google Maps:** https://maps.google.com/?cid=14353572926573709814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vecchia-fonte-campiglia-marittima.it.html

### 27. Calidario Terme Etrusche Resort & Spa
- **id:** `cb9726e1-1e7d-4c7f-aa38-66d3b98ba294`
- **source:** onboarding
- **slug:** `calidario-terme-etrusche-resort-spa-campiglia-marittima`
- **città:** Campiglia Marittima
- **indirizzo:** Via di Caldana, 6, 57021 Venturina Terme LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/calidario-terme-etrusche-resort-spa-campiglia-marittima
- **sito:** https://www.calidario.it/
- **Google Maps:** https://maps.google.com/?cid=1019458611871124619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/calidario-terme-etrusche-resort-spa-campiglia-marittima.it.html

### 28. Campeggio Blucamp Natural Village
- **id:** `72ed822b-80e0-43ae-a2c5-639a12efb901`
- **source:** onboarding
- **slug:** `campeggio-blucamp-natural-village-campiglia-marittima`
- **città:** Campiglia Marittima
- **indirizzo:** Via Tuttiventi, 18, 57021 Campiglia Marittima LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campeggio-blucamp-natural-village-campiglia-marittima
- **sito:** http://www.blucamp.it/
- **Google Maps:** https://maps.google.com/?cid=1993620187331327429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campeggio-blucamp-natural-village-campiglia-marittima.it.html

### 29. Castello Bonaria - Wine & SPA Resort Toscana
- **id:** `b7f599f9-9f3b-40ee-99dd-93934bb0299c`
- **source:** onboarding
- **slug:** `castello-bonaria-wine-spa-resort-toscana-campiglia-marittima`
- **città:** Campiglia Marittima
- **indirizzo:** Via di Venturina, 17, 57021 Campiglia Marittima LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-bonaria-wine-spa-resort-toscana-campiglia-marittima
- **sito:** https://www.castellobonaria.com/
- **Google Maps:** https://maps.google.com/?cid=673245691076362298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-bonaria-wine-spa-resort-toscana-campiglia-marittima.it.html

### 30. Civicouno Campiglia
- **id:** `1742c86d-3209-4e50-98b8-b6fa0d8e723e`
- **source:** onboarding
- **slug:** `civicouno-campiglia-campiglia-marittima`
- **città:** Campiglia Marittima
- **indirizzo:** Via 25 Luglio, 1, 57021 Campiglia Marittima LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civicouno-campiglia-campiglia-marittima
- **sito:** https://www.civicounocampiglia.it/
- **Google Maps:** https://maps.google.com/?cid=6583022095658406716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civicouno-campiglia-campiglia-marittima.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

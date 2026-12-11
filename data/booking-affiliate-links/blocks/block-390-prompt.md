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

## Batch 390 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo La Terzola 3.0
- **id:** `3a6c8025-aba9-491c-85de-79217abefc1a`
- **source:** onboarding
- **slug:** `agriturismo-la-terzola-3-0-fiorenzuola-d-arda`
- **città:** Fiorenzuola d'Arda
- **indirizzo:** località Terzola, Via S. Protaso, 29017 Fiorenzuola d'Arda PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-terzola-3-0-fiorenzuola-d-arda
- **sito:** https://www.laterzola.com/
- **Google Maps:** https://maps.google.com/?cid=15209790629172689217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-terzola-3-0-fiorenzuola-d-arda.it.html

### 2. Agriturismo Mascudiera
- **id:** `2eabf8e9-6a91-4f7c-8fb5-1b0b8691aa15`
- **source:** onboarding
- **slug:** `agriturismo-mascudiera-busseto`
- **città:** Fiorenzuola d'Arda
- **indirizzo:** Mascudiera, 29017 Fiorenzuola d'Arda PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-mascudiera-busseto
- **sito:** http://www.mascudiera.com/
- **Google Maps:** https://maps.google.com/?cid=6913120480290280266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-mascudiera-busseto.it.html

### 3. B&B Caminata 415
- **id:** `a03979df-8ea7-42cb-8ecd-23f868dc10ca`
- **source:** onboarding
- **slug:** `b-b-caminata-415-fiorenzuola-d-arda`
- **città:** Fiorenzuola d'Arda
- **indirizzo:** Loc. Caselle Caminata, 415, 29017 Fiorenzuola d'Arda PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-caminata-415-fiorenzuola-d-arda
- **sito:** https://www.hotelspretorian.com/caminata-415/
- **Google Maps:** https://maps.google.com/?cid=12531721209484953209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-caminata-415-fiorenzuola-d-arda.it.html

### 4. BNBIZ Coworking Hotel
- **id:** `4951743a-55a8-4dc7-98e6-d6d754dd4a18`
- **source:** onboarding
- **slug:** `bnbiz-coworking-hotel-fiorenzuola-d-arda`
- **città:** Fiorenzuola d'Arda
- **indirizzo:** Corso Giuseppe Garibaldi, 127, 29017 Fiorenzuola d'Arda PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnbiz-coworking-hotel-fiorenzuola-d-arda
- **sito:** http://www.bnbiz.it/
- **Google Maps:** https://maps.google.com/?cid=4238319462393810713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnbiz-coworking-hotel-fiorenzuola-d-arda.it.html

### 5. Hotel Arda - Ristorante - Pizzeria
- **id:** `e1c7da87-c048-4be5-9549-e88323af196d`
- **source:** onboarding
- **slug:** `hotel-arda-ristorante-pizzeria-busseto`
- **città:** Fiorenzuola d'Arda
- **indirizzo:** Via Luigi Scapuzzi, 35, 29017 Fiorenzuola d'Arda PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-arda-ristorante-pizzeria-busseto
- **sito:** https://www.hotelardafiorenzuola.it/
- **Google Maps:** https://maps.google.com/?cid=2565918660839242594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-arda-ristorante-pizzeria-busseto.it.html

### 6. HOTEL BASTIMENTO
- **id:** `adb43446-a164-4feb-addf-4088f1e1384f`
- **source:** onboarding
- **slug:** `hotel-bastimento-fiorenzuola-d-arda`
- **città:** Fiorenzuola d'Arda
- **indirizzo:** Via XX Settembre, 54, 29017 Fiorenzuola d'Arda PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bastimento-fiorenzuola-d-arda
- **sito:** http://www.hotelbastimento.com/
- **Google Maps:** https://maps.google.com/?cid=10108152704030160394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bastimento-fiorenzuola-d-arda.it.html

### 7. Hotel Motel Fiore
- **id:** `4148ef72-18d4-42e1-a3ee-927ad792be94`
- **source:** onboarding
- **slug:** `hotel-motel-fiore-fiorenzuola-d-arda`
- **città:** Fiorenzuola d'Arda
- **indirizzo:** Localita' Barabasca, 29017 Fiorenzuola d'Arda PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-fiore-fiorenzuola-d-arda
- **sito:** https://www.fiorehotel.it/
- **Google Maps:** https://maps.google.com/?cid=430121142312353913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-fiore-fiorenzuola-d-arda.it.html

### 8. 3B Bed and Breakfast Firenze Centro
- **id:** `c1f5dc5c-88e1-49b9-aa65-f7321a59108f`
- **source:** onboarding
- **slug:** `3b-bed-and-breakfast-firenze-centro-firenze`
- **città:** Firenze
- **indirizzo:** Via S. Gallo, 82 Nero, 50129 Firenze FI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/3b-bed-and-breakfast-firenze-centro-firenze
- **sito:** https://www.bebfirenzecentro.it/
- **Google Maps:** https://maps.google.com/?cid=10993292786181144442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/3b-bed-and-breakfast-firenze-centro-firenze.it.html

### 9. 4F Boutique Hotel Florence
- **id:** `4407753e-82f9-4d1b-b5c4-0835b35f1fb6`
- **source:** onboarding
- **slug:** `4f-boutique-hotel-florence-firenze`
- **città:** Firenze
- **indirizzo:** Lungarno Amerigo Vespucci, 58, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/4f-boutique-hotel-florence-firenze
- **sito:** https://4fboutiquehotelflorence.com/
- **Google Maps:** https://maps.google.com/?cid=9252940202870979493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/4f-boutique-hotel-florence-firenze.it.html

### 10. Al Consolato - Affittacamere
- **id:** `967c40f1-f3d9-4b18-8956-eadb52622a8a`
- **source:** onboarding
- **slug:** `al-consolato-affittacamere-firenze`
- **città:** Firenze
- **indirizzo:** Via Solferino, 10, 50123 Firenze FI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-consolato-affittacamere-firenze
- **sito:** https://www.alconsolato.it/
- **Google Maps:** https://maps.google.com/?cid=16285247540000476985&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-consolato-affittacamere-firenze.it.html

### 11. Albergo Balestri
- **id:** `552ef656-c35a-4a4f-9270-134640aed742`
- **source:** onboarding
- **slug:** `albergo-balestri-firenze`
- **città:** Firenze
- **indirizzo:** Piazza Mentana, 7, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-balestri-firenze
- **sito:** https://www.hotel-balestri.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=13092300017847110423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-balestri-firenze.it.html

### 12. Albergo Croce di Malta
- **id:** `1c9c44e4-2369-47b1-924e-422947b2d87c`
- **source:** onboarding
- **slug:** `albergo-croce-di-malta-firenze`
- **città:** Firenze
- **indirizzo:** Via della Scala, 7, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-croce-di-malta-firenze
- **sito:** https://www.crocedimaltaflorence.com/
- **Google Maps:** https://maps.google.com/?cid=12051355879365424229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-croce-di-malta-firenze.it.html

### 13. Axial Maxim
- **id:** `de33801c-17fe-4b71-a36b-f0e9257ba7ec`
- **source:** onboarding
- **slug:** `axial-maxim-firenze`
- **città:** Firenze
- **indirizzo:** Via dei Calzaiuoli, 11, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/axial-maxim-firenze
- **sito:** https://www.hotelmaximaxial.com/
- **Google Maps:** https://maps.google.com/?cid=17951717812522752169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/axial-maxim-firenze.it.html

### 14. B&B Beatrice di Burzagli Burzagli e Francesca snc
- **id:** `d8819caa-9ba2-4b41-9b99-c55f5b55354b`
- **source:** onboarding
- **slug:** `b-b-beatrice-di-burzagli-burzagli-e-francesca-sn-firenze`
- **città:** Firenze
- **indirizzo:** V. Maggio, 40, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-beatrice-di-burzagli-burzagli-e-francesca-sn-firenze
- **sito:** http://www.bbbeatrice.it/
- **Google Maps:** https://maps.google.com/?cid=11483145443955205278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-beatrice-di-burzagli-burzagli-e-francesca-sn-firenze.it.html

### 15. B&B HOTEL Firenze Novoli
- **id:** `40968809-6757-46cd-b6b5-5109499f4292`
- **source:** onboarding
- **slug:** `b-b-hotel-firenze-novoli-firenze`
- **città:** Firenze
- **indirizzo:** Viale Alessandro Guidoni, 101, 50127 Firenze FI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-firenze-novoli-firenze
- **sito:** https://www.hotel-bb.com/it/hotel/firenze-novoli?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=9851885892779389947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-firenze-novoli-firenze.it.html

### 16. B&B HOTEL Firenze Nuovo Palazzo di Giustizia
- **id:** `869d2f6b-3460-40d2-a1a7-380a6d1c4790`
- **source:** onboarding
- **slug:** `b-b-hotel-firenze-nuovo-palazzo-di-giustizia-firenze`
- **città:** Firenze
- **indirizzo:** Viale Alessandro Guidoni, 87, 50127 Firenze FI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-firenze-nuovo-palazzo-di-giustizia-firenze
- **sito:** https://www.hotel-bb.com/it/hotel/firenze-nuovo-palazzo-di-giustizia?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=6337490101412573237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-firenze-nuovo-palazzo-di-giustizia-firenze.it.html

### 17. B&B Il Tabernacolo
- **id:** `a0716dcb-0e94-4b10-b86c-de3c85533743`
- **source:** onboarding
- **slug:** `b-b-il-tabernacolo-firenze`
- **città:** Firenze
- **indirizzo:** Via Aretina, 45, 50136 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-tabernacolo-firenze
- **sito:** https://beb.it/iltabernacolo
- **Google Maps:** https://maps.google.com/?cid=15487431398020216431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-tabernacolo-firenze.it.html

### 18. Bed and Breakfast Badia Fiorentina
- **id:** `d9dba486-307f-4850-9474-480200515231`
- **source:** onboarding
- **slug:** `bed-and-breakfast-badia-fiorentina-firenze`
- **città:** Firenze
- **indirizzo:** Via Dante Alighieri, 12, 50122 Firenze FI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-badia-fiorentina-firenze
- **sito:** http://www.badiafiorentina.com/
- **Google Maps:** https://maps.google.com/?cid=11299707080263608107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-badia-fiorentina-firenze.it.html

### 19. Botticelli Hotel Florence city centre
- **id:** `b6ac2338-7d2d-485d-bd75-6e6043142db3`
- **source:** onboarding
- **slug:** `botticelli-hotel-florence-city-centre-firenze`
- **città:** Firenze
- **indirizzo:** Via Taddea, 8, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/botticelli-hotel-florence-city-centre-firenze
- **sito:** https://hotelbotticelli.it/?utm_source=google&utm_medium=referral&utm_campaign=PulsanteGMB
- **Google Maps:** https://maps.google.com/?cid=7507613285059892350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/botticelli-hotel-florence-city-centre-firenze.it.html

### 20. Boutique Hotel La Casa di Morfeo
- **id:** `fb5c91ab-59b0-447c-8425-b320689baf13`
- **source:** onboarding
- **slug:** `boutique-hotel-la-casa-di-morfeo-firenze`
- **città:** Firenze
- **indirizzo:** Via Ghibellina, 51, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-la-casa-di-morfeo-firenze
- **sito:** http://www.lacasadimorfeo.it/
- **Google Maps:** https://maps.google.com/?cid=1971652335059916859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-la-casa-di-morfeo-firenze.it.html

### 21. Brunelleschi Hotel
- **id:** `efb22209-7a52-4c63-ae2b-c53476bc5ab5`
- **source:** onboarding
- **slug:** `brunelleschi-hotel-firenze`
- **città:** Firenze
- **indirizzo:** Piazza Sant'Elisabetta, 3, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brunelleschi-hotel-firenze
- **sito:** https://www.hotelbrunelleschi.it/?utm_source=google&utm_medium=GMB&utm_campaign=link
- **Google Maps:** https://maps.google.com/?cid=4913150258540910582&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brunelleschi-hotel-firenze.it.html

### 22. Casa Botticelli in San Felice
- **id:** `ab4f5c58-72f3-4b12-8987-495778434a42`
- **source:** onboarding
- **slug:** `casa-botticelli-in-san-felice-firenze`
- **città:** Firenze
- **indirizzo:** Piazza San Felice, 8, 50125 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-botticelli-in-san-felice-firenze
- **sito:** https://www.casabotticelli.com/
- **Google Maps:** https://maps.google.com/?cid=9424367461226665755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-botticelli-in-san-felice-firenze.it.html

### 23. Casa Thiele alla Signoria
- **id:** `b7393484-6ff6-4e79-a45c-9215fe41c984`
- **source:** onboarding
- **slug:** `casa-thiele-alla-signoria-firenze`
- **città:** Firenze
- **indirizzo:** Via dei Calzaiuoli, 2, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-thiele-alla-signoria-firenze
- **sito:** https://www.casa-thiele.com/
- **Google Maps:** https://maps.google.com/?cid=9094916402092008811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-thiele-alla-signoria-firenze.it.html

### 24. Casual Rinascimento Firenze
- **id:** `76e562a0-4be3-4088-a1c2-bd1fd6650e91`
- **source:** onboarding
- **slug:** `casual-rinascimento-firenze-firenze`
- **città:** Firenze
- **indirizzo:** Via dell'Anguillara, 14, 50122 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casual-rinascimento-firenze-firenze
- **sito:** https://www.casualhoteles.com/casual-rinascimento-firenze.html?utm_source=gbp&utm_medium=organic&utm_term=sp&utm_id=casual-rinascimento-firenze
- **Google Maps:** https://maps.google.com/?cid=10953614334897585693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casual-rinascimento-firenze-firenze.it.html

### 25. Corte dei Sogni Boutique Hotel & spa
- **id:** `ffba4300-87f9-4a2b-b8c2-d7055430a499`
- **source:** onboarding
- **slug:** `corte-dei-sogni-boutique-hotel-spa-firenze`
- **città:** Firenze
- **indirizzo:** Via del Giglio, 13, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-dei-sogni-boutique-hotel-spa-firenze
- **sito:** https://cortedeisogni.com/
- **Google Maps:** https://maps.google.com/?cid=14753403258894832026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-dei-sogni-boutique-hotel-spa-firenze.it.html

### 26. Corte Guelfa
- **id:** `06208206-0ce3-4fd9-ae07-137b8e7f91b6`
- **source:** onboarding
- **slug:** `corte-guelfa-firenze`
- **città:** Firenze
- **indirizzo:** Via Guelfa, 36/38, 50129 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-guelfa-firenze
- **sito:** https://www.corteguelfa.com/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=7469874140299716772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-guelfa-firenze.it.html

### 27. Flom Boutique Hotel
- **id:** `e299b822-99a3-44b5-82dc-72f0b655b16f`
- **source:** onboarding
- **slug:** `flom-boutique-hotel-firenze`
- **città:** Firenze
- **indirizzo:** Via Guelfa, 41, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/flom-boutique-hotel-firenze
- **sito:** https://www.flomhotel.it/
- **Google Maps:** https://maps.google.com/?cid=10009089659551480953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/flom-boutique-hotel-firenze.it.html

### 28. Floren Luxury Hotel
- **id:** `e7f1c7fe-7ee2-4239-aede-741a77bb42f6`
- **source:** onboarding
- **slug:** `floren-luxury-hotel-firenze`
- **città:** Firenze
- **indirizzo:** Via Panzani, 17, 50123 Firenze FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/floren-luxury-hotel-firenze
- **sito:** https://www.florenhotel.com/
- **Google Maps:** https://maps.google.com/?cid=6826100778812257260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/floren-luxury-hotel-firenze.it.html

### 29. Florence Stadium B&B - Bed and Breakfast
- **id:** `58996fa4-3aff-4643-940f-b011bb69e214`
- **source:** onboarding
- **slug:** `florence-stadium-b-b-bed-and-breakfast-firenze`
- **città:** Firenze
- **indirizzo:** Via del Campo D'Arrigo, 15/A, 50131 Firenze FI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/florence-stadium-b-b-bed-and-breakfast-firenze
- **sito:** https://www.florencestadium.it/
- **Google Maps:** https://maps.google.com/?cid=10948993174801012257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/florence-stadium-b-b-bed-and-breakfast-firenze.it.html

### 30. Four Seasons Hotel Firenze
- **id:** `e2f7b1f1-709d-4bdf-b31d-4eecc70c0552`
- **source:** onboarding
- **slug:** `four-seasons-hotel-firenze`
- **città:** Firenze
- **indirizzo:** Borgo Pinti 99, 50121 Firenze (FI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/four-seasons-hotel-firenze
- **sito:** https://www.fourseasons.com/florence
- **Google Maps:** https://www.google.com/maps/place/?q=place_id:ChIJkYhXo_pQKhMRy9U1Q4-zY3k
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/four-seasons-hotel-firenze.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

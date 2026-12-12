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

## Batch 498 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Antica Dimora
- **id:** `1b24eb6c-b46a-452a-9b72-003e5df8d33e`
- **source:** onboarding
- **slug:** `antica-dimora-ostiglia`
- **città:** Ostiglia
- **indirizzo:** Piazza Giuseppe Mazzini, 24, 46035 Ostiglia MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-ostiglia
- **sito:** https://www.bbanticadimora.com/
- **Google Maps:** https://maps.google.com/?cid=9731154268737533616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-ostiglia.it.html

### 2. B&B La Magnolia
- **id:** `e0149979-6b9b-4815-b9e3-8b34761fcf2a`
- **source:** onboarding
- **slug:** `b-b-la-magnolia-ostiglia`
- **città:** Ostiglia
- **indirizzo:** Via Montegrappa, 11, 46035 Ostiglia MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-magnolia-ostiglia
- **sito:** http://bnb-la-magnolia.com.es/
- **Google Maps:** https://maps.google.com/?cid=6539097696093265804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-magnolia-ostiglia.it.html

### 3. Hostiliae Ciminiera Hotel
- **id:** `7b71abe6-0b48-4658-be37-5b3dae690b85`
- **source:** onboarding
- **slug:** `hostiliae-ciminiera-hotel-angiari`
- **città:** Ostiglia
- **indirizzo:** Piazza Mondadori Milano, 8, 46035 Ostiglia MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hostiliae-ciminiera-hotel-angiari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5806140001619222394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hostiliae-ciminiera-hotel-angiari.it.html

### 4. Hotel Cioè** gruppo Doria HotelS
- **id:** `3a80175d-0286-499b-a21b-9eb7a3078f81`
- **source:** onboarding
- **slug:** `hotel-cioe-gruppo-doria-hotels-ostiglia`
- **città:** Ostiglia
- **indirizzo:** Via Vittorio Veneto, 7, 46035 Ostiglia MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cioe-gruppo-doria-hotels-ostiglia
- **sito:** http://www.hoteldoriaostiglia.it/
- **Google Maps:** https://maps.google.com/?cid=15860630593707285718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cioe-gruppo-doria-hotels-ostiglia.it.html

### 5. Hotel Doria Ristorante
- **id:** `46789320-d886-4184-a427-ce5a6f0677a3`
- **source:** onboarding
- **slug:** `hotel-doria-ristorante-bergantino`
- **città:** Ostiglia
- **indirizzo:** Str. Abetone Brennero Est, 63, 46035 Ostiglia MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-doria-ristorante-bergantino
- **sito:** http://www.hoteldoriaostiglia.it/
- **Google Maps:** https://maps.google.com/?cid=10131895411027950897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-doria-ristorante-bergantino.it.html

### 6. Apis in tabula
- **id:** `2246562b-1f28-416b-b186-93cbfffb26f5`
- **source:** onboarding
- **slug:** `apis-in-tabula-ostra`
- **città:** Ostra
- **indirizzo:** V. San Bonaventura, 2, 60010 Ostra AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/apis-in-tabula-ostra
- **sito:** http://www.apisintabula.it/
- **Google Maps:** https://maps.google.com/?cid=12343569497675057775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/apis-in-tabula-ostra.it.html

### 7. B& B bread and fantasy
- **id:** `942b4560-2fa8-41e3-bce0-c86cdae95870`
- **source:** onboarding
- **slug:** `b-b-bread-and-fantasy-ostra`
- **città:** Ostra
- **indirizzo:** Via Santo Stefano, 1, 60010 Ostra AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bread-and-fantasy-ostra
- **sito:** https://fantasy.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=355872519423672279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bread-and-fantasy-ostra.it.html

### 8. Casa della Musica - Casali Marchigiani
- **id:** `2928cde7-111c-454e-a730-80c8ef39802d`
- **source:** onboarding
- **slug:** `casa-della-musica-casali-marchigiani-ostra`
- **città:** Ostra
- **indirizzo:** Via Loretello, 2, 60010 Ostra AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-della-musica-casali-marchigiani-ostra
- **sito:** http://www.casalimarchigiani.com/
- **Google Maps:** https://maps.google.com/?cid=5875936420002535408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-della-musica-casali-marchigiani-ostra.it.html

### 9. Hotel La Cantinella
- **id:** `6d45455f-f806-406c-b1bd-96c63a9c4734`
- **source:** onboarding
- **slug:** `hotel-la-cantinella-ostra`
- **città:** Ostra
- **indirizzo:** Via G. Amendola, 5, 60010 Ostra AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-cantinella-ostra
- **sito:** https://fastit.cyou/cantinella-retreat-nkcdgs
- **Google Maps:** https://maps.google.com/?cid=3094842021155743903&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-cantinella-ostra.it.html

### 10. La Cantinella Restaurant-Hotel
- **id:** `1fb076a1-84b1-477c-b8b8-9ee9e3c15e7f`
- **source:** onboarding
- **slug:** `la-cantinella-restaurant-hotel-ostra`
- **città:** Ostra
- **indirizzo:** Via G. Amendola, 5, 60010 Ostra AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cantinella-restaurant-hotel-ostra
- **sito:** http://www.lacantinella.net/
- **Google Maps:** https://maps.google.com/?cid=276564096775817596&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cantinella-restaurant-hotel-ostra.it.html

### 11. LA PRINCIPESSA NERA B&B
- **id:** `323bf705-3c49-4b5d-adf8-3a511f8101b9`
- **source:** onboarding
- **slug:** `la-principessa-nera-b-b-ostra`
- **città:** Ostra
- **indirizzo:** Via Taddeo Taddei, 60010 Ostra AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-principessa-nera-b-b-ostra
- **sito:** https://beblaprincipessanera.it/
- **Google Maps:** https://maps.google.com/?cid=16262422746183597187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-principessa-nera-b-b-ostra.it.html

### 12. Gaia
- **id:** `71a0ecb2-caf7-4ce5-9dd4-d171197a4eb6`
- **source:** onboarding
- **slug:** `gaia-ostra-vetere`
- **città:** Ostra Vetere
- **indirizzo:** Contrada Gambacane, 7, 60010 Ostra Vetere AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gaia-ostra-vetere
- **sito:** http://www.gaiabb.it/
- **Google Maps:** https://maps.google.com/?cid=15293903552340181164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gaia-ostra-vetere.it.html

### 13. MASSERIA Belfiore - Apartment with Garden View
- **id:** `a3559dd7-e20b-48df-98b5-11ad97992aeb`
- **source:** onboarding
- **slug:** `masseria-belfiore-apartment-with-garden-view-belfiore`
- **città:** Ostuni
- **indirizzo:** 72017 Ostuni BR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-belfiore-apartment-with-garden-view-belfiore
- **sito:** https://www.bluepillow.it/search/62deb47fba4544849388edb4?dest=bkng&cat=House&lat=40.66982&lng=17.59744&language=it
- **Google Maps:** https://maps.google.com/?cid=3054512829644293721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-belfiore-apartment-with-garden-view-belfiore.it.html

### 14. Masseria Belfiore - Junior Suite with Garden View
- **id:** `e19a532b-fd80-446c-b5b4-bb59a249a260`
- **source:** onboarding
- **slug:** `masseria-belfiore-junior-suite-with-garden-view-belfiore`
- **città:** Ostuni
- **indirizzo:** 72017 Ostuni BR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-belfiore-junior-suite-with-garden-view-belfiore
- **sito:** https://www.bluepillow.it/search/594383ca7c00cb0e643256b2/143004502?dest=bkng&cat=Villa&lat=40.66989&lng=17.59748&language=it
- **Google Maps:** https://maps.google.com/?cid=10498507755666074182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-belfiore-junior-suite-with-garden-view-belfiore.it.html

### 15. Masseria Belfiore - Superior Double Room
- **id:** `3de6c75e-8e21-49bc-af30-ea44dbe0e790`
- **source:** onboarding
- **slug:** `masseria-belfiore-superior-double-room-belfiore`
- **città:** Ostuni
- **indirizzo:** 72017 Ostuni BR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-belfiore-superior-double-room-belfiore
- **sito:** https://www.bluepillow.it/search/594383ca7c00cb0e643256b2?dest=bkng&cat=Villa&lat=40.66989&lng=17.59748&language=it
- **Google Maps:** https://maps.google.com/?cid=2454793929243388606&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-belfiore-superior-double-room-belfiore.it.html

### 16. Salento For Tourist Srl
- **id:** `41adef21-5a87-40da-87b7-d240edaa1797`
- **source:** onboarding
- **slug:** `salento-for-tourist-srl-otranto`
- **città:** Otranto
- **indirizzo:** Via Catona, 18, 73028 Otranto LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/salento-for-tourist-srl-otranto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15483864918565907062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/salento-for-tourist-srl-otranto.it.html

### 17. Albergo Umbria –ristorante Il Convento
- **id:** `3b34a009-b011-4112-9696-e52766687b25`
- **source:** onboarding
- **slug:** `albergo-umbria-ristorante-il-convento-otricoli`
- **città:** Otricoli
- **indirizzo:** Via Roma, 72, 05030 Otricoli TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-umbria-ristorante-il-convento-otricoli
- **sito:** https://albergoumbriaotricoli.it/
- **Google Maps:** https://maps.google.com/?cid=3606370686097701230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-umbria-ristorante-il-convento-otricoli.it.html

### 18. Bedroom da Zio Tore - Affitti Brevi
- **id:** `d43ba0a4-c64b-4c6a-b47f-29979bd9b168`
- **source:** onboarding
- **slug:** `bedroom-da-zio-tore-affitti-brevi-burgos`
- **città:** Ottana
- **indirizzo:** Via Mattei, 08020 Ottana NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bedroom-da-zio-tore-affitti-brevi-burgos
- **sito:** https://www.booking.com/hotel/it/bed-room-da-zio-tore.it.html
- **Google Maps:** https://maps.google.com/?cid=7071472497680283957&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bedroom-da-zio-tore-affitti-brevi-burgos.it.html

### 19. Hotel Funtana 'e Donne
- **id:** `6af2df0a-64ad-45e7-94df-cecf55c82f7e`
- **source:** onboarding
- **slug:** `hotel-funtana-e-donne-anela`
- **città:** Ottana
- **indirizzo:** località Funtana 'e Donne, 08020 Ottana NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-funtana-e-donne-anela
- **sito:** https://sites.google.com/view/hotel-funtana-e-donne/
- **Google Maps:** https://maps.google.com/?cid=1943635022007204546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-funtana-e-donne-anela.it.html

### 20. Hotel ristorante pizzeria Il Platano
- **id:** `e045ff37-f1a8-4015-b94c-20ad92af2176`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-il-platano-ottana`
- **città:** Ottana
- **indirizzo:** Viale Ghitti, 83, 08020 Ottana NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-il-platano-ottana
- **sito:** https://www.hotelilplatano.com/
- **Google Maps:** https://maps.google.com/?cid=505458622380368072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-il-platano-ottana.it.html

### 21. Country House Montessino
- **id:** `89f1f225-6f62-46df-af2c-e7ed4cf59a2c`
- **source:** onboarding
- **slug:** `country-house-montessino-casorzo-monferrato`
- **città:** Ottiglio
- **indirizzo:** Cascina Montessino, 20, 15038 Ottiglio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-montessino-casorzo-monferrato
- **sito:** http://countryhousemontessino.com/
- **Google Maps:** https://maps.google.com/?cid=13138034269423498565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-montessino-casorzo-monferrato.it.html

### 22. B&B dalLo Zio
- **id:** `213ca738-b080-4929-a0a9-c1eb7a0af78a`
- **source:** onboarding
- **slug:** `b-b-dallo-zio-ottobiano`
- **città:** Ottobiano
- **indirizzo:** Via Fornace, 15, 27030 Ottobiano PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dallo-zio-ottobiano
- **sito:** http://www.bebdallozio.it/
- **Google Maps:** https://maps.google.com/?cid=10591061523999443922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dallo-zio-ottobiano.it.html

### 23. Cicapuy
- **id:** `d8dc6ed0-1052-41e9-bb11-56105bad3648`
- **source:** onboarding
- **slug:** `cicapuy-oulx`
- **città:** Oulx
- **indirizzo:** Via Puy, 39, 10056 Oulx TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cicapuy-oulx
- **sito:** https://www.cicapuy.it/
- **Google Maps:** https://maps.google.com/?cid=14004587118338316480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cicapuy-oulx.it.html

### 24. Albergo Hotel Bellagio
- **id:** `8137e3b4-3719-4550-8695-e27ccb93542e`
- **source:** onboarding
- **slug:** `albergo-hotel-bellagio-ovada`
- **città:** Ovada
- **indirizzo:** Str. Voltri, 94, 15076 Ovada AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-bellagio-ovada
- **sito:** http://www.hotelbellagioovada.it/
- **Google Maps:** https://maps.google.com/?cid=9885913857155452375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-bellagio-ovada.it.html

### 25. Albergo Vittoria Ovada, Hotel Ovada
- **id:** `c3f7b75f-ed8c-488b-a18a-46951b27b65e`
- **source:** onboarding
- **slug:** `albergo-vittoria-ovada-hotel-ovada-ovada`
- **città:** Ovada
- **indirizzo:** Str. Voltri, 27, 15076 Ovada AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-vittoria-ovada-hotel-ovada-ovada
- **sito:** http://www.vittorialbergo.it/
- **Google Maps:** https://maps.google.com/?cid=11817988862746370824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-vittoria-ovada-hotel-ovada-ovada.it.html

### 26. B&B Cascina Galla
- **id:** `d9adef8e-500e-4496-8c1a-746345178721`
- **source:** onboarding
- **slug:** `b-b-cascina-galla-ovada`
- **città:** Ovada
- **indirizzo:** Str. S. Bernardo, 8, 15076 Ovada AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-galla-ovada
- **sito:** http://www.cascinagalla.it/
- **Google Maps:** https://maps.google.com/?cid=13278506481257109359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-galla-ovada.it.html

### 27. B&B La Diligenza
- **id:** `ae494b57-3b9b-45cc-b118-30c1eb358fa6`
- **source:** hotel
- **slug:** `b-b-la-diligenza-ovada`
- **città:** Ovada
- **indirizzo:** Str. Lercaro, 15, 15076 Ovada AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-diligenza-ovada
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16391791639567185632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-diligenza-ovada.it.html

### 28. La Dimora di B. Cairoli
- **id:** `abd4a5f2-0057-4666-aa60-71875af1f95c`
- **source:** onboarding
- **slug:** `la-dimora-di-b-cairoli-ovada`
- **città:** Ovada
- **indirizzo:** Via Cairoli, 100, 15076 Ovada AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-di-b-cairoli-ovada
- **sito:** https://beb.it/ladimoradibenedettocairoli
- **Google Maps:** https://maps.google.com/?cid=17576313656337905237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-di-b-cairoli-ovada.it.html

### 29. Albergo Ristorante "da Tunon" - Alessandria
- **id:** `3e6004da-5700-4412-8842-36e9e73cb54c`
- **source:** onboarding
- **slug:** `albergo-ristorante-da-tunon-alessandria-oviglio`
- **città:** Oviglio
- **indirizzo:** Via Dante Alighieri, 4, 15026 Oviglio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-da-tunon-alessandria-oviglio
- **sito:** http://www.datunon.it/
- **Google Maps:** https://maps.google.com/?cid=10126176112460774951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-da-tunon-alessandria-oviglio.it.html

### 30. Castello di Oviglio
- **id:** `36372f64-ce6e-47ff-bbc1-a1711ddf7907`
- **source:** onboarding
- **slug:** `castello-di-oviglio-oviglio`
- **città:** Oviglio
- **indirizzo:** Via XXIV Maggio, 1, 15026 Oviglio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-oviglio-oviglio
- **sito:** http://www.castellodioviglio.it/
- **Google Maps:** https://maps.google.com/?cid=14944016168993693193&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-oviglio-oviglio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

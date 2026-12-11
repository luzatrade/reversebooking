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

## Batch 635 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Lugano Torretta
- **id:** `d97308e9-0a7c-41bd-aed1-e6e2986df164`
- **source:** onboarding
- **slug:** `hotel-lugano-torretta-venezia`
- **città:** Venezia
- **indirizzo:** Via Giorgio Rizzardi, 11, 30175 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lugano-torretta-venezia
- **sito:** https://www.hotellugano.it/
- **Google Maps:** https://maps.google.com/?cid=16389315580985352523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lugano-torretta-venezia.it.html

### 2. Hotel Malibran
- **id:** `2490d883-5a5b-4710-812a-c14ca76941a3`
- **source:** onboarding
- **slug:** `hotel-malibran-venezia`
- **città:** Venezia
- **indirizzo:** Corte del Teatro Malibran, 5864, 30131 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-malibran-venezia
- **sito:** http://www.hotelmalibran.com/
- **Google Maps:** https://maps.google.com/?cid=12462893325195119348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-malibran-venezia.it.html

### 3. Hotel Marte , hotel a 3 stelle
- **id:** `863279be-ea48-4b78-869c-0a2de5edf01c`
- **source:** onboarding
- **slug:** `hotel-marte-hotel-a-3-stelle-venezia`
- **città:** Venezia
- **indirizzo:** Ponte delle Guglie, 338, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marte-hotel-a-3-stelle-venezia
- **sito:** http://www.hotelmartevenezia.com/
- **Google Maps:** https://maps.google.com/?cid=5453218765248901259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marte-hotel-a-3-stelle-venezia.it.html

### 4. Hotel Mercurio
- **id:** `2907b2f1-e730-4e64-b8d9-32d487362917`
- **source:** onboarding
- **slug:** `hotel-mercurio-venezia`
- **città:** Venezia
- **indirizzo:** C. Frutarol, 1848, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mercurio-venezia
- **sito:** http://www.hotelmercurio.com/
- **Google Maps:** https://maps.google.com/?cid=7809322569591529336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mercurio-venezia.it.html

### 5. Hotel Monaco e Grand Canal
- **id:** `15f7a48c-9cc9-42cc-88d2-fe18cb827fa3`
- **source:** onboarding
- **slug:** `hotel-monaco-e-grand-canal-venezia`
- **città:** Venezia
- **indirizzo:** P.za San Marco, 1332/1238, 30100 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monaco-e-grand-canal-venezia
- **sito:** https://www.hotelmonaco.it/
- **Google Maps:** https://maps.google.com/?cid=3878964286845600947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monaco-e-grand-canal-venezia.it.html

### 6. Hotel Montecarlo
- **id:** `2bea9da9-e889-4bbb-b8a6-d67945ae23b6`
- **source:** onboarding
- **slug:** `hotel-montecarlo-venezia`
- **città:** Venezia
- **indirizzo:** C. Specchieri, 463, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-montecarlo-venezia
- **sito:** http://www.venicehotelmontecarlo.com/
- **Google Maps:** https://maps.google.com/?cid=17311837641475480870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-montecarlo-venezia.it.html

### 7. Hotel Nani Mocenigo Palace
- **id:** `9b3420b0-c1c0-4f33-a2e0-c8c5c637313b`
- **source:** onboarding
- **slug:** `hotel-nani-mocenigo-palace-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Nani, 960, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nani-mocenigo-palace-venezia
- **sito:** http://www.hotelnanimocenigo.com/
- **Google Maps:** https://maps.google.com/?cid=7211632058153427063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nani-mocenigo-palace-venezia.it.html

### 8. Hotel NH Venezia Santa Lucia
- **id:** `8cfb1a0c-6ee8-40b5-8769-37bf79152054`
- **source:** onboarding
- **slug:** `hotel-nh-venezia-santa-lucia-venezia`
- **città:** Venezia
- **indirizzo:** Rio Terà Lista di Spagna, 116/A, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-venezia-santa-lucia-venezia
- **sito:** https://www.nh-hotels.com/en/hotel/nh-venezia-santa-lucia?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=6424417569194238629&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-venezia-santa-lucia-venezia.it.html

### 9. Hotel Olimpia
- **id:** `e7f267be-4109-4952-bea9-22d22a52d5cb`
- **source:** onboarding
- **slug:** `hotel-olimpia-venezia`
- **città:** Venezia
- **indirizzo:** Santa Croce, 395, 30135 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-olimpia-venezia
- **sito:** https://www.hotel-olimpia.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=14635968168434565166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-olimpia-venezia.it.html

### 10. Hotel Orion
- **id:** `f18983fa-3d71-4c55-b108-9675c8b6aadd`
- **source:** onboarding
- **slug:** `hotel-orion-venezia`
- **città:** Venezia
- **indirizzo:** Spadaria, 700/a, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-orion-venezia
- **sito:** https://www.hotelorion.it/
- **Google Maps:** https://maps.google.com/?cid=9687299723957387399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-orion-venezia.it.html

### 11. Hotel Paganelli
- **id:** `0e9d83ca-96f1-490b-b21b-c8a50913949d`
- **source:** onboarding
- **slug:** `hotel-paganelli-venezia`
- **città:** Venezia
- **indirizzo:** Riva degli Schiavoni, 4182, 30122 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paganelli-venezia
- **sito:** https://www.hotelpaganelli.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=2181724710759683971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paganelli-venezia.it.html

### 12. Hotel Palazzo Abadessa
- **id:** `6e4e9e76-5ee5-45fc-a73a-e550362994c1`
- **source:** onboarding
- **slug:** `hotel-palazzo-abadessa-venezia`
- **città:** Venezia
- **indirizzo:** Campiello Priuli, 4011, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-abadessa-venezia
- **sito:** http://www.abadessa.com/
- **Google Maps:** https://maps.google.com/?cid=1428076204423838926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-abadessa-venezia.it.html

### 13. Hotel Palazzo Keller
- **id:** `40c3c363-00f7-43d4-9495-3f437b32a26f`
- **source:** onboarding
- **slug:** `hotel-palazzo-keller-venezia`
- **città:** Venezia
- **indirizzo:** Calle del Pestrin, 3522, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-keller-venezia
- **sito:** http://www.palazzokeller.it/
- **Google Maps:** https://maps.google.com/?cid=11984530361480185285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-keller-venezia.it.html

### 14. Hotel Palazzo Paruta & Wellness Suites
- **id:** `175b4194-6a9d-495c-a090-e16118451f4f`
- **source:** onboarding
- **slug:** `hotel-palazzo-paruta-wellness-suites-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Narisi, 3824, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-paruta-wellness-suites-venezia
- **sito:** http://palazzoparuta.com/
- **Google Maps:** https://maps.google.com/?cid=6747251405567809137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-paruta-wellness-suites-venezia.it.html

### 15. Hotel Pantalon
- **id:** `f6df565c-aba7-4c26-ad06-786d43bbc727`
- **source:** onboarding
- **slug:** `hotel-pantalon-venezia`
- **città:** Venezia
- **indirizzo:** Sestiere Dorsoduro, 3941, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pantalon-venezia
- **sito:** http://www.hotelpantalon.com/
- **Google Maps:** https://maps.google.com/?cid=13715402267063676938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pantalon-venezia.it.html

### 16. Hotel Papadopoli Venezia - MGallery
- **id:** `e8c33470-998a-4df9-a5f3-01767f29f1f6`
- **source:** onboarding
- **slug:** `hotel-papadopoli-venezia-mgallery-venezia`
- **città:** Venezia
- **indirizzo:** Santa Croce 245, Giardini Papadopoli, 30135 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-papadopoli-venezia-mgallery-venezia
- **sito:** https://mgallery.accor.com/hotels/1313?merchantid=seo-maps-IT-1313&sourceid=aw-cen&utm_source=google+Maps&utm_medium=seo+maps&utm_campaign=seo+maps&utm_term=MGallery-Launch
- **Google Maps:** https://maps.google.com/?cid=3884493462071425798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-papadopoli-venezia-mgallery-venezia.it.html

### 17. Hotel Paris Venezia
- **id:** `d3aea066-9887-4a4e-b659-3a2413ec003d`
- **source:** onboarding
- **slug:** `hotel-paris-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Viale Venezia, 11, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paris-venezia-venezia
- **sito:** http://www.hotelparis.it/
- **Google Maps:** https://maps.google.com/?cid=9095688154295808142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paris-venezia-venezia.it.html

### 18. Hotel Pausania
- **id:** `82bec08d-06c0-47f7-8f03-1baa4a14fe79`
- **source:** onboarding
- **slug:** `hotel-pausania-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Gherardini, 2824, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pausania-venezia
- **sito:** http://www.hotelpausania.it/
- **Google Maps:** https://maps.google.com/?cid=7317459053484440226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pausania-venezia.it.html

### 19. Hotel Plaza Venice
- **id:** `ca180c71-2ee4-4586-bb2f-91f89e4b8009`
- **source:** onboarding
- **slug:** `hotel-plaza-venice-venezia`
- **città:** Venezia
- **indirizzo:** Viale Stazione, 36, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-plaza-venice-venezia
- **sito:** https://www.hotelplazavenice.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=6939142790573749544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-plaza-venice-venezia.it.html

### 20. Hotel President Venezia
- **id:** `6a357659-0ebc-4bd2-b9aa-6613dd8bc187`
- **source:** onboarding
- **slug:** `hotel-president-venezia-venezia`
- **città:** Venezia
- **indirizzo:** V. Forte Marghera, 99A, 30173 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-president-venezia-venezia
- **sito:** https://www.hotelpresidentvenezia.it/
- **Google Maps:** https://maps.google.com/?cid=11822617051669792683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-president-venezia-venezia.it.html

### 21. Hotel Regit
- **id:** `497d6dda-7bf0-4586-92f0-fd1d58cd5a99`
- **source:** onboarding
- **slug:** `hotel-regit-venezia`
- **città:** Venezia
- **indirizzo:** Via Cappuccina, 96, 30172 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-regit-venezia
- **sito:** http://www.hotelregit.com/
- **Google Maps:** https://maps.google.com/?cid=3768701757124010108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-regit-venezia.it.html

### 22. Hotel Residenza San Maurizio
- **id:** `fcf929b2-1306-458f-bdb3-3efd7419a13f`
- **source:** onboarding
- **slug:** `hotel-residenza-san-maurizio-venezia`
- **città:** Venezia
- **indirizzo:** Calle Zaguri, 2624, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residenza-san-maurizio-venezia
- **sito:** https://www.residenzasanmaurizio.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=11920201340576372297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residenza-san-maurizio-venezia.it.html

### 23. Hotel Rialto
- **id:** `0a3e52c2-e4ff-4a51-8ffa-8a37bfe4796c`
- **source:** onboarding
- **slug:** `hotel-rialto-venezia`
- **città:** Venezia
- **indirizzo:** Riva del Ferro, 5149, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rialto-venezia
- **sito:** https://www.rialtohotel.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=6341325749475575561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rialto-venezia.it.html

### 24. Hotel Rossi
- **id:** `80d2d16b-0373-4bde-8805-27e51d7ed9cb`
- **source:** onboarding
- **slug:** `hotel-rossi-venezia`
- **città:** Venezia
- **indirizzo:** Calle de le Procuratie, 262, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rossi-venezia
- **sito:** https://www.hostelsclub.com/en/hostel/hotel-rossi-venice
- **Google Maps:** https://maps.google.com/?cid=3000056190278401597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rossi-venezia.it.html

### 25. Hotel Royal San Marco
- **id:** `b6a45bd8-1503-4de5-9a2b-c1711b6bf2b3`
- **source:** onboarding
- **slug:** `hotel-royal-san-marco-venezia`
- **città:** Venezia
- **indirizzo:** Per S. Marco, 848, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-royal-san-marco-venezia
- **sito:** https://www.royalsanmarcovenice.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=12086883348409393640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-royal-san-marco-venezia.it.html

### 26. Hotel San Carlo
- **id:** `1e96cdea-89e5-4e39-8306-af27eb959000`
- **source:** onboarding
- **slug:** `hotel-san-carlo-venezia`
- **città:** Venezia
- **indirizzo:** V. Forte Marghera, 131, 30173 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-carlo-venezia
- **sito:** https://www.sancarlovenice.com/it/index.html
- **Google Maps:** https://maps.google.com/?cid=2750004601560046696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-carlo-venezia.it.html

### 27. Hotel San Cassiano Ca' Favretto
- **id:** `fa1034c9-08ca-496f-9179-2367bc309c59`
- **source:** onboarding
- **slug:** `hotel-san-cassiano-ca-favretto-venezia`
- **città:** Venezia
- **indirizzo:** Santa Croce, 2232, 30135 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-cassiano-ca-favretto-venezia
- **sito:** https://www.sancassiano.it/
- **Google Maps:** https://maps.google.com/?cid=14911645874222529024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-cassiano-ca-favretto-venezia.it.html

### 28. Hotel San Giuliano
- **id:** `dcc5f676-f5bf-405a-8e8c-4a5e9f9a7eaa`
- **source:** onboarding
- **slug:** `hotel-san-giuliano-venezia`
- **città:** Venezia
- **indirizzo:** V. Forte Marghera, 193/A, 30173 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giuliano-venezia
- **sito:** http://www.hotelsangiuliano.com/
- **Google Maps:** https://maps.google.com/?cid=16785454459892480014&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giuliano-venezia.it.html

### 29. Hotel San Luca Venezia
- **id:** `3ceb5ac0-69b1-43ae-a1df-c8fb093bc69e`
- **source:** onboarding
- **slug:** `hotel-san-luca-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Calle dei Fabbri, 4671, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-luca-venezia-venezia
- **sito:** http://www.hotelsanlucavenice.com/
- **Google Maps:** https://maps.google.com/?cid=9980920950018967328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-luca-venezia-venezia.it.html

### 30. Hotel San Moisè
- **id:** `4422c08a-8ea0-49f5-a00b-c0766a76f097`
- **source:** onboarding
- **slug:** `hotel-san-moise-venezia`
- **città:** Venezia
- **indirizzo:** P.za San Marco, 2058, 30173 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-moise-venezia
- **sito:** http://www.sanmoise.it/
- **Google Maps:** https://maps.google.com/?cid=12671190280889249654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-moise-venezia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

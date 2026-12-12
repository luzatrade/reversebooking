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

## Batch 314 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Casale Cipriani
- **id:** `cfab18fa-3ae0-43df-998e-8796d2351696`
- **source:** onboarding
- **slug:** `casale-cipriani-cantalupo-nel-sannio`
- **città:** Casalciprano
- **indirizzo:** Località Molinello, Contrada Cerri, 86010 Casalciprano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-cipriani-cantalupo-nel-sannio
- **sito:** http://www.casalecipriani.com/
- **Google Maps:** https://maps.google.com/?cid=3192821664497758129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-cipriani-cantalupo-nel-sannio.it.html

### 2. A.D.R Holiday Home
- **id:** `b3f4f80c-c41e-4dce-a58a-4feedd6f8f84`
- **source:** onboarding
- **slug:** `a-d-r-holiday-home-casale-corte-cerro`
- **città:** Casale Corte Cerro
- **indirizzo:** Via Roma, 1, 28881 Casale Corte Cerro VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-d-r-holiday-home-casale-corte-cerro
- **sito:** https://www.booking.com/Share-cXapii
- **Google Maps:** https://maps.google.com/?cid=15264931740596369376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-d-r-holiday-home-casale-corte-cerro.it.html

### 3. Albergo Ristorante Cicin
- **id:** `dde1172d-f392-4808-b2c2-28adc0a70d89`
- **source:** onboarding
- **slug:** `albergo-ristorante-cicin-casale-corte-cerro`
- **città:** Casale Corte Cerro
- **indirizzo:** Via Novara, 1/31, 28881 Casale Corte Cerro VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-cicin-casale-corte-cerro
- **sito:** http://www.hotelcicin.com/
- **Google Maps:** https://maps.google.com/?cid=13038148289794044160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-cicin-casale-corte-cerro.it.html

### 4. B&B Al Mutpron
- **id:** `3fad150c-f056-4235-9820-d9f974aa0fab`
- **source:** onboarding
- **slug:** `b-b-al-mutpron-casale-corte-cerro`
- **città:** Casale Corte Cerro
- **indirizzo:** Via Crebbia, 13, 28881 Casale Corte Cerro VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-mutpron-casale-corte-cerro
- **sito:** http://www.bbalmutpron.it/
- **Google Maps:** https://maps.google.com/?cid=16258664451128771277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-mutpron-casale-corte-cerro.it.html

### 5. B&B Tra i Laghi
- **id:** `e4f993ba-b3f5-43be-a108-43885303894a`
- **source:** onboarding
- **slug:** `b-b-tra-i-laghi-casale-corte-cerro`
- **città:** Casale Corte Cerro
- **indirizzo:** Via Guglielmo Marconi, 53, 28881 Casale Corte Cerro VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tra-i-laghi-casale-corte-cerro
- **sito:** http://bbtrailaghi.it/
- **Google Maps:** https://maps.google.com/?cid=2680228160475993758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tra-i-laghi-casale-corte-cerro.it.html

### 6. Il riccio di Ricciano
- **id:** `e63b4434-6fec-4df6-8a2f-fcec2eef23df`
- **source:** onboarding
- **slug:** `il-riccio-di-ricciano-casale-corte-cerro`
- **città:** Casale Corte Cerro
- **indirizzo:** Via Pedemonte, 1, 28881 Casale Corte Cerro VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-riccio-di-ricciano-casale-corte-cerro
- **sito:** http://www.ilricciodiricciano.it/
- **Google Maps:** https://maps.google.com/?cid=15839295291751824133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-riccio-di-ricciano-casale-corte-cerro.it.html

### 7. Agriturismo Fattoria Pasqué
- **id:** `4726f0ed-44d7-4354-bdb0-fc731275e18f`
- **source:** onboarding
- **slug:** `agriturismo-fattoria-pasque-bernate-ticino`
- **città:** Casale Litta
- **indirizzo:** Via I Maggio, 11, 21020 Casale Litta VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fattoria-pasque-bernate-ticino
- **sito:** http://www.pasque.it/
- **Google Maps:** https://maps.google.com/?cid=17275988005806618601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fattoria-pasque-bernate-ticino.it.html

### 8. Malpensa BeB al Castello | Casale Litta Varese
- **id:** `5307ccc1-9893-4ab6-8e25-871105aea0ad`
- **source:** onboarding
- **slug:** `malpensa-beb-al-castello-casale-litta-varese-casale-litta`
- **città:** Casale Litta
- **indirizzo:** Vicolo S. Francesco, 6, 21020 Casale Litta VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/malpensa-beb-al-castello-casale-litta-varese-casale-litta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8077524747945430126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/malpensa-beb-al-castello-casale-litta-varese-casale-litta.it.html

### 9. B&B Casa Cerboneschi
- **id:** `de89b001-3300-4538-9b45-8df8010e47f3`
- **source:** onboarding
- **slug:** `b-b-casa-cerboneschi-casale-marittimo`
- **città:** Casale Marittimo
- **indirizzo:** Via Roma, 10, 56040 Casale Marittimo PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-cerboneschi-casale-marittimo
- **sito:** http://www.casacerboneschi.it/
- **Google Maps:** https://maps.google.com/?cid=10203658893704880529&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-cerboneschi-casale-marittimo.it.html

### 10. Casale Vecchio
- **id:** `366faa8a-8c28-415a-a432-376910ec1334`
- **source:** onboarding
- **slug:** `casale-vecchio-casale-marittimo`
- **città:** Casale Marittimo
- **indirizzo:** 56040 Casale Marittimo PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-vecchio-casale-marittimo
- **sito:** http://casalevecchio.it/
- **Google Maps:** https://maps.google.com/?cid=1613183486659438179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-vecchio-casale-marittimo.it.html

### 11. Fattoria Podere i Luoghi
- **id:** `40dcff56-1af8-42b6-967b-34a92313574b`
- **source:** onboarding
- **slug:** `fattoria-podere-i-luoghi-casale-marittimo`
- **città:** Casale Marittimo
- **indirizzo:** Via dei Tre Comuni, 56040 Casale Marittimo PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-podere-i-luoghi-casale-marittimo
- **sito:** https://beb.it/fattoriapodereiluoghi
- **Google Maps:** https://maps.google.com/?cid=4537189359494745698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-podere-i-luoghi-casale-marittimo.it.html

### 12. Il Poggio
- **id:** `cc16fabc-e91b-4054-907a-208c3648050a`
- **source:** onboarding
- **slug:** `il-poggio-casale-marittimo`
- **città:** Casale Marittimo
- **indirizzo:** Via Vicinale Valicandoli, 56040 Casale Marittimo PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-poggio-casale-marittimo
- **sito:** http://www.ilpoggioagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=4322508816808476297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-poggio-casale-marittimo.it.html

### 13. Le Conche Srl
- **id:** `60769134-e8ad-42c9-91cf-11eb6ee83b97`
- **source:** onboarding
- **slug:** `le-conche-srl-casale-marittimo`
- **città:** Casale Marittimo
- **indirizzo:** Via Cecinese, 40, 56040 Casale Marittimo PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-conche-srl-casale-marittimo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2324317307707755956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-conche-srl-casale-marittimo.it.html

### 14. Ristorante Locanda Le Volte
- **id:** `20934ab9-96f9-498c-9233-32a110ba49b1`
- **source:** onboarding
- **slug:** `ristorante-locanda-le-volte-casale-marittimo`
- **città:** Casale Marittimo
- **indirizzo:** Via Roma, 61, 56040 Casale Marittimo PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-locanda-le-volte-casale-marittimo
- **sito:** http://www.locandalevolte.com/
- **Google Maps:** https://maps.google.com/?cid=2615911352353474288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-locanda-le-volte-casale-marittimo.it.html

### 15. THE LΛB™
- **id:** `e9252723-6b7a-4ae2-85a3-f02e3b37f983`
- **source:** onboarding
- **slug:** `the-l-b-casale-marittimo`
- **città:** Casale Marittimo
- **indirizzo:** Via Cecinese, 70, 56040 Casale Marittimo PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-l-b-casale-marittimo
- **sito:** http://www.thelabs.it/
- **Google Maps:** https://maps.google.com/?cid=5257025042963224889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-l-b-casale-marittimo.it.html

### 16. Vieni Via Con Me Home
- **id:** `c1da76f8-b306-4dfd-ac14-cae73507387b`
- **source:** onboarding
- **slug:** `vieni-via-con-me-home-casale-marittimo`
- **città:** Casale Marittimo
- **indirizzo:** Via della Madonna, 15, 56040 Casale Marittimo PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vieni-via-con-me-home-casale-marittimo
- **sito:** https://www.instagram.com/vieniviaconmehome?igsh=djZjYjdweHhuM3J6
- **Google Maps:** https://maps.google.com/?cid=1965565175980943138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vieni-via-con-me-home-casale-marittimo.it.html

### 17. B&B Casa della Sala Spada
- **id:** `481dd693-653d-480e-bc58-eba4a874245b`
- **source:** onboarding
- **slug:** `b-b-casa-della-sala-spada-casale-monferrato`
- **città:** Casale Monferrato
- **indirizzo:** Via D.B Salaspada, 15, 15033 Casale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-della-sala-spada-casale-monferrato
- **sito:** https://bb-casa-della-sala-spada.alberghiinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=14660914217404523644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-della-sala-spada-casale-monferrato.it.html

### 18. B&B Villa Mery guest house
- **id:** `9b86ffa3-8b87-4c69-9977-f88a570e73c3`
- **source:** onboarding
- **slug:** `b-b-villa-mery-guest-house-casale-monferrato`
- **città:** Casale Monferrato
- **indirizzo:** Corso Indipendenza, 65, 15033 Casale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-mery-guest-house-casale-monferrato
- **sito:** https://www.villameryguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=14698272740100526330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-mery-guest-house-casale-monferrato.it.html

### 19. Business Hotel
- **id:** `78039555-640a-4d95-bd1f-a90520709954`
- **source:** onboarding
- **slug:** `business-hotel-casale-monferrato`
- **città:** Casale Monferrato
- **indirizzo:** Strada Valenza, 4g, 15033 Casale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/business-hotel-casale-monferrato
- **sito:** https://business-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=4497326752118640636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/business-hotel-casale-monferrato.it.html

### 20. Casa Cristina
- **id:** `cb69136e-a675-4d5b-9996-a9a19ebf79ed`
- **source:** onboarding
- **slug:** `casa-cristina-casale-monferrato`
- **città:** Casale Monferrato
- **indirizzo:** Vicolo Salomone Olper, 28, 15033 Casale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-cristina-casale-monferrato
- **sito:** http://casa-cristina.org.es/
- **Google Maps:** https://maps.google.com/?cid=9167967050956685542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-cristina-casale-monferrato.it.html

### 21. Cascina Faletta - Ristorante - B&B - Wine Tasting
- **id:** `be9f43b1-037d-43f4-9e6b-79d022d5eb2a`
- **source:** onboarding
- **slug:** `cascina-faletta-ristorante-b-b-wine-tasting-casale-monferrato`
- **città:** Casale Monferrato
- **indirizzo:** Regione Mandoletta, 81, 15033 Casale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-faletta-ristorante-b-b-wine-tasting-casale-monferrato
- **sito:** http://www.faletta.it/
- **Google Maps:** https://maps.google.com/?cid=16080604633668995249&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-faletta-ristorante-b-b-wine-tasting-casale-monferrato.it.html

### 22. Gabanon Hostel
- **id:** `8117180f-2f2b-4313-a572-eb37f0cfbaff`
- **source:** onboarding
- **slug:** `gabanon-hostel-casale-monferrato`
- **città:** Casale Monferrato
- **indirizzo:** Via Aristide Oggero, 14, 15033 Casale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gabanon-hostel-casale-monferrato
- **sito:** https://gabanon.it/hostel
- **Google Maps:** https://maps.google.com/?cid=12994302421679889314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gabanon-hostel-casale-monferrato.it.html

### 23. Hotel Candiani
- **id:** `5244e5df-288a-4267-83f4-5b18748ca97f`
- **source:** onboarding
- **slug:** `hotel-candiani-casale-monferrato`
- **città:** Casale Monferrato
- **indirizzo:** Via Candiani d'Olivola, 36, 15033 Casale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-candiani-casale-monferrato
- **sito:** http://www.hotelcandiani.com/
- **Google Maps:** https://maps.google.com/?cid=877539878382515340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-candiani-casale-monferrato.it.html

### 24. Hotel Leon D'Oro Casale Monferrato
- **id:** `3143a72e-06cd-4c14-8707-4c9c1c92fb7f`
- **source:** onboarding
- **slug:** `hotel-leon-d-oro-casale-monferrato-casale-monferrato`
- **città:** Casale Monferrato
- **indirizzo:** Via Roma, 62, 15033 Casale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-leon-d-oro-casale-monferrato-casale-monferrato
- **sito:** https://www.hotelacasalemonferrato.com/
- **Google Maps:** https://maps.google.com/?cid=6057783457272672704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-leon-d-oro-casale-monferrato-casale-monferrato.it.html

### 25. Hotel Principe
- **id:** `4288d539-3d14-4eec-90db-655a94667843`
- **source:** onboarding
- **slug:** `hotel-principe-casale-monferrato`
- **città:** Casale Monferrato
- **indirizzo:** Via Camillo Benso Cavour, 55, 15033 Casale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-principe-casale-monferrato
- **sito:** http://www.hotelprincipe.eu/
- **Google Maps:** https://maps.google.com/?cid=3340482362200711024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-principe-casale-monferrato.it.html

### 26. Il Portico
- **id:** `ff51c4ad-6eb6-4542-82f1-350e4ee0a92f`
- **source:** onboarding
- **slug:** `il-portico-candia-lomellina`
- **città:** Casale Monferrato
- **indirizzo:** Strada Valenza, 2, 15033 Casale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-portico-candia-lomellina
- **sito:** http://ilporticodisorrentino.com/
- **Google Maps:** https://maps.google.com/?cid=16380601226686933816&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-portico-candia-lomellina.it.html

### 27. Magnolia
- **id:** `62819256-e300-4d72-adf9-013e60234977`
- **source:** onboarding
- **slug:** `magnolia-casale-monferrato`
- **città:** Casale Monferrato
- **indirizzo:** Via Benvenuto Sangiorgio, 22, 15033 Casale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/magnolia-casale-monferrato
- **sito:** https://ricardostravelexperience.eu/magnolia-casale-monferrato-italy
- **Google Maps:** https://maps.google.com/?cid=2384214784991951796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/magnolia-casale-monferrato.it.html

### 28. Agriturismo Porcaloca
- **id:** `03bdbf2d-a29f-4dae-95f7-1e09bb789a9a`
- **source:** onboarding
- **slug:** `agriturismo-porcaloca-casale-sul-sile`
- **città:** Casale sul Sile
- **indirizzo:** Vicolo Schiavonia, 22, 31032 Casale sul Sile TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-porcaloca-casale-sul-sile
- **sito:** http://www.agriturismoporcaloca.it/
- **Google Maps:** https://maps.google.com/?cid=1999213548212390013&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-porcaloca-casale-sul-sile.it.html

### 29. B&B Sile e Natura
- **id:** `21d06340-850c-4bfe-8cf6-f9cb6fcfbe29`
- **source:** onboarding
- **slug:** `b-b-sile-e-natura-casale-sul-sile`
- **città:** Casale sul Sile
- **indirizzo:** Via Nuova Trevigiana Lughignano, 43, 31032 Lughignano TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sile-e-natura-casale-sul-sile
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1658408675426492630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sile-e-natura-casale-sul-sile.it.html

### 30. Borgo Cà dei Sospiri
- **id:** `bb63f301-29e7-4944-987a-9186141ea092`
- **source:** onboarding
- **slug:** `borgo-ca-dei-sospiri-casale-sul-sile`
- **città:** Casale sul Sile
- **indirizzo:** Via Roma, 146, 30020 San Michele Vecchio VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-ca-dei-sospiri-casale-sul-sile
- **sito:** http://www.borgocadeisospiri.it/
- **Google Maps:** https://maps.google.com/?cid=4905367047143975765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-ca-dei-sospiri-casale-sul-sile.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

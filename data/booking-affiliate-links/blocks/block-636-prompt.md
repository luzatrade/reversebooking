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

## Batch 636 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel San Zulian
- **id:** `9fdabf1e-6bf9-461c-8336-d9af018849ab`
- **source:** onboarding
- **slug:** `hotel-san-zulian-venezia`
- **città:** Venezia
- **indirizzo:** S. Marco, 527, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-zulian-venezia
- **sito:** https://www.hotelsanzulian.it/
- **Google Maps:** https://maps.google.com/?cid=2434374680222950721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-zulian-venezia.it.html

### 2. Hotel Santa Chiara
- **id:** `b7a1d695-fd28-4f2c-a9ee-9579ef06c20c`
- **source:** onboarding
- **slug:** `hotel-santa-chiara-venezia`
- **città:** Venezia
- **indirizzo:** Santa Croce, 548, 30135 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-chiara-venezia
- **sito:** http://www.hotelsantachiara.it/
- **Google Maps:** https://maps.google.com/?cid=11293824192043073906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-chiara-venezia.it.html

### 3. Hotel Tintoretto
- **id:** `a5d54983-f606-477e-aab6-39a5fcb08cbe`
- **source:** onboarding
- **slug:** `hotel-tintoretto-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Trapolin, 2316, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tintoretto-venezia
- **sito:** http://www.hoteltintoretto.com/
- **Google Maps:** https://maps.google.com/?cid=7478591947600597785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tintoretto-venezia.it.html

### 4. Hotel Tivoli Albergo
- **id:** `93fb2c54-cf6a-481b-aff8-b53a01d4050b`
- **source:** onboarding
- **slug:** `hotel-tivoli-albergo-venezia`
- **città:** Venezia
- **indirizzo:** Sestiere Dorsoduro, 3838, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tivoli-albergo-venezia
- **sito:** http://www.hoteltivoli.it/
- **Google Maps:** https://maps.google.com/?cid=13256260234894662007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tivoli-albergo-venezia.it.html

### 5. Hotel Trieste
- **id:** `a5d2f664-6aac-4c11-8ffe-c410dc31423a`
- **source:** onboarding
- **slug:** `hotel-trieste-venezia`
- **città:** Venezia
- **indirizzo:** Via Trento, 2, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-trieste-venezia
- **sito:** https://booking.slope.it/c31d4d0f-64e7-40c3-a36c-e3a87933c076
- **Google Maps:** https://maps.google.com/?cid=16876589224025209052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-trieste-venezia.it.html

### 6. Hotel Venezia
- **id:** `924ea3c5-3d99-448d-a8a5-dd1bab6473ef`
- **source:** onboarding
- **slug:** `hotel-venezia-venezia`
- **città:** Venezia
- **indirizzo:** ⛉, P.za XXVII Ottobre, 91, 30172 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-venezia-venezia
- **sito:** http://www.hotel-venezia.com/
- **Google Maps:** https://maps.google.com/?cid=6037299670834702672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-venezia-venezia.it.html

### 7. Hotel Villa Rosa
- **id:** `4111a742-02ac-4f77-b841-40f2009b03fc`
- **source:** onboarding
- **slug:** `hotel-villa-rosa-venezia`
- **città:** Venezia
- **indirizzo:** Calle Pesaro, 389, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-rosa-venezia
- **sito:** http://www.villarosahotel.com/
- **Google Maps:** https://maps.google.com/?cid=12785943806192257640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-rosa-venezia.it.html

### 8. Hotel walter&canal
- **id:** `c8c4b1f0-207f-4bb5-8116-9a7532c9e7f2`
- **source:** onboarding
- **slug:** `hotel-walter-canal-venezia`
- **città:** Venezia
- **indirizzo:** Sestiere Santa Croce 553, 30135 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-walter-canal-venezia
- **sito:** https://www.hotelcanal.com/
- **Google Maps:** https://maps.google.com/?cid=15475590387764871991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-walter-canal-venezia.it.html

### 9. iH Hotels Venezia Salute Palace
- **id:** `4adedfb3-4938-47c6-bc15-4dd06d2593ff`
- **source:** onboarding
- **slug:** `ih-hotels-venezia-salute-palace-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Fornace, 222, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ih-hotels-venezia-salute-palace-venezia
- **sito:** https://ih-hotels.com/city-hotel/venezia/ih-hotels-venezia-salute-palace/
- **Google Maps:** https://maps.google.com/?cid=5957701267344961663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ih-hotels-venezia-salute-palace-venezia.it.html

### 10. Legrenzi Rooms
- **id:** `ebc1030f-af4b-4c85-adc7-026a52064eee`
- **source:** onboarding
- **slug:** `legrenzi-rooms-venezia`
- **città:** Venezia
- **indirizzo:** Calle Giovanni Legrenzi, 33/a, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/legrenzi-rooms-venezia
- **sito:** http://www.legrenzirooms.com/
- **Google Maps:** https://maps.google.com/?cid=4018829902452040072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/legrenzi-rooms-venezia.it.html

### 11. LH Hotel Sirio Venice
- **id:** `84adae2c-70d4-4847-968c-fb279e45263b`
- **source:** onboarding
- **slug:** `lh-hotel-sirio-venice-venezia`
- **città:** Venezia
- **indirizzo:** Via Circonvallazione, 109, 30174 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lh-hotel-sirio-venice-venezia
- **sito:** http://www.laminhotels.com/
- **Google Maps:** https://maps.google.com/?cid=15096996160305954452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lh-hotel-sirio-venice-venezia.it.html

### 12. Marconi House & Lodge
- **id:** `09dfdea3-0ede-4a4f-888e-f8c23068e7de`
- **source:** onboarding
- **slug:** `marconi-house-lodge-venezia`
- **città:** Venezia
- **indirizzo:** Via Sernaglia, 16, 30171 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marconi-house-lodge-venezia
- **sito:** https://www.marconihouse.it/
- **Google Maps:** https://maps.google.com/?cid=3126455015389004270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marconi-house-lodge-venezia.it.html

### 13. NH Collection Venezia
- **id:** `bf2eedea-b00f-4ab8-8c30-9f87bf3ce9e3`
- **source:** onboarding
- **slug:** `nh-collection-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Madona de l'Orto, 3500, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nh-collection-venezia-venezia
- **sito:** https://www.nh-hotels.com/en/hotel/nh-collection-venezia-grand-hotel-palazzo-dei-dogi?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=14864116592009467027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nh-collection-venezia-venezia.it.html

### 14. Ninfea Luxury Suites
- **id:** `f7d1a95f-a29d-4c70-ba69-29e6a640f5a8`
- **source:** onboarding
- **slug:** `ninfea-luxury-suites-venezia`
- **città:** Venezia
- **indirizzo:** San Marco 2593, Ramo III dei Callegheri, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ninfea-luxury-suites-venezia
- **sito:** http://www.ninfeavenice.com/
- **Google Maps:** https://maps.google.com/?cid=7368307934257645187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ninfea-luxury-suites-venezia.it.html

### 15. Nolinski Venezia - Evok Collection
- **id:** `d4cb366d-7766-4b6e-9c6e-0d5aa21b1c22`
- **source:** onboarding
- **slug:** `nolinski-venezia-evok-collection-venezia`
- **città:** Venezia
- **indirizzo:** Calle Larga XXII Marzo, 2032, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nolinski-venezia-evok-collection-venezia
- **sito:** https://www.evokcollection.com/nolinski-venezia/
- **Google Maps:** https://maps.google.com/?cid=10514738731369707229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nolinski-venezia-evok-collection-venezia.it.html

### 16. Novotel Venezia Mestre Castellana
- **id:** `7d21f25c-6962-4746-9ea2-aaafd10c3803`
- **source:** onboarding
- **slug:** `novotel-venezia-mestre-castellana-venezia`
- **città:** Venezia
- **indirizzo:** Via Alfredo Ceccherini, 21, 30174 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/novotel-venezia-mestre-castellana-venezia
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=3307&merchantid=seo-maps-IT-3307&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=17716152263567590092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/novotel-venezia-mestre-castellana-venezia.it.html

### 17. Oceano Mare B&B Venezia
- **id:** `c60994cf-67bc-4297-ac5e-04d5b832dd90`
- **source:** onboarding
- **slug:** `oceano-mare-b-b-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Calle Donà, 2703, 30122 Venezia VE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oceano-mare-b-b-venezia-venezia
- **sito:** https://www.oceanomarebb.com/
- **Google Maps:** https://maps.google.com/?cid=8648313502675529854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oceano-mare-b-b-venezia-venezia.it.html

### 18. Palazzetto Madonna
- **id:** `75a9d1e0-1218-4e69-b18c-9d950d7ad4e6`
- **source:** onboarding
- **slug:** `palazzetto-madonna-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta del Forner, 2902, 30125 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzetto-madonna-venezia
- **sito:** https://www.palazzettomadonna.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=13745782750083795477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzetto-madonna-venezia.it.html

### 19. Palazzina Grassi
- **id:** `3fd8fd01-8c44-4527-a0a1-e862db1dd70e`
- **source:** onboarding
- **slug:** `palazzina-grassi-venezia`
- **città:** Venezia
- **indirizzo:** Ramo Grassi, 3247, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzina-grassi-venezia
- **sito:** https://www.palazzinagrassi.com/?utm_campaign=GoogleMyBusiness&utm_medium=organic&utm_source=google
- **Google Maps:** https://maps.google.com/?cid=1210511663434278200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzina-grassi-venezia.it.html

### 20. Palazzo Bembo - Exclusive Accommodation
- **id:** `1192ba5e-1455-4c73-8e11-88fb901b64c2`
- **source:** onboarding
- **slug:** `palazzo-bembo-exclusive-accommodation-venezia`
- **città:** Venezia
- **indirizzo:** Riva del Carbon, 4793, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-bembo-exclusive-accommodation-venezia
- **sito:** http://www.palazzobembo.com/
- **Google Maps:** https://maps.google.com/?cid=11344886710795122565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-bembo-exclusive-accommodation-venezia.it.html

### 21. Palazzo Cendon - Residenze di Charme
- **id:** `dfdf0183-168b-45e3-81db-f47b86103a8d`
- **source:** onboarding
- **slug:** `palazzo-cendon-residenze-di-charme-venezia`
- **città:** Venezia
- **indirizzo:** Calle Cendon, 533, 30121 Venezia VE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-cendon-residenze-di-charme-venezia
- **sito:** http://www.palazzocendon.it/
- **Google Maps:** https://maps.google.com/?cid=8421907207082994063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-cendon-residenze-di-charme-venezia.it.html

### 22. Palazzo Del Giglio
- **id:** `5428c943-c718-4b55-818e-b0f1cf64cd3c`
- **source:** onboarding
- **slug:** `palazzo-del-giglio-venezia`
- **città:** Venezia
- **indirizzo:** Campiello Santa Maria Zobenigo, 2462, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-del-giglio-venezia
- **sito:** http://www.hotelgiglio.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=17572953826897734082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-del-giglio-venezia.it.html

### 23. Palazzo Guardi
- **id:** `00cfd1fe-8bc0-491e-a767-19c2323ed30c`
- **source:** onboarding
- **slug:** `palazzo-guardi-venezia`
- **città:** Venezia
- **indirizzo:** Calle del Pistor, 995, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-guardi-venezia
- **sito:** http://www.palazzoguardivenice.com/
- **Google Maps:** https://maps.google.com/?cid=10821111796094868427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-guardi-venezia.it.html

### 24. Palazzo Odoni Venezia
- **id:** `ea595ee3-7155-4dca-8847-0e616f1ca387`
- **source:** onboarding
- **slug:** `palazzo-odoni-venezia-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Minotto, 151, 30135 Venezia VE, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-odoni-venezia-venezia
- **sito:** http://www.palazzoodoni.com/
- **Google Maps:** https://maps.google.com/?cid=1128338968501349966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-odoni-venezia-venezia.it.html

### 25. PALAZZO PIANCA
- **id:** `8e8208a0-9585-4676-88b2-3434c8dee716`
- **source:** onboarding
- **slug:** `palazzo-pianca-venezia`
- **città:** Venezia
- **indirizzo:** Campiello Traghetto, 2475, 30124 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-pianca-venezia
- **sito:** https://www.palazzopianca.com/
- **Google Maps:** https://maps.google.com/?cid=955967831430055731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-pianca-venezia.it.html

### 26. Palazzo San Lorenzo
- **id:** `0f5adcea-9aeb-4db0-97db-81a46b8401e5`
- **source:** onboarding
- **slug:** `palazzo-san-lorenzo-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta de l'Osmarin, 4981/B, 30122 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-san-lorenzo-venezia
- **sito:** http://www.palazzosanlorenzovenezia.com/
- **Google Maps:** https://maps.google.com/?cid=3663666138358880612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-san-lorenzo-venezia.it.html

### 27. Palazzo Ti-tti Rialto Suites
- **id:** `730086fd-9c14-4ac1-8c79-f37cdf0dac79`
- **source:** onboarding
- **slug:** `palazzo-ti-tti-rialto-suites-venezia`
- **città:** Venezia
- **indirizzo:** Campiello dei Sansoni, 895, 30125 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-ti-tti-rialto-suites-venezia
- **sito:** http://www.palazzotittivenice.com/
- **Google Maps:** https://maps.google.com/?cid=6193881383039123983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-ti-tti-rialto-suites-venezia.it.html

### 28. Palazzo Veneziano - Venice Collection
- **id:** `ee03a4de-c50a-4a6e-951d-b8e0c6b80793`
- **source:** onboarding
- **slug:** `palazzo-veneziano-venice-collection-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Zattere Al Ponte Lungo, 1413, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-veneziano-venice-collection-venezia
- **sito:** https://www.palazzoveneziano.com/?utm_medium=organic&utm_source=GB
- **Google Maps:** https://maps.google.com/?cid=7996678306838116414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-veneziano-venice-collection-venezia.it.html

### 29. Pensione Accademia - Villa Maravege
- **id:** `7e522046-8a94-47e6-82f3-d3770d6a40bc`
- **source:** onboarding
- **slug:** `pensione-accademia-villa-maravege-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta Bollani, 1058, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-accademia-villa-maravege-venezia
- **sito:** http://www.pensioneaccademia.it/
- **Google Maps:** https://maps.google.com/?cid=16541488581346052217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-accademia-villa-maravege-venezia.it.html

### 30. Pensione Seguso
- **id:** `f93da8bf-40a1-4e9e-b877-3d11a78d1a19`
- **source:** onboarding
- **slug:** `pensione-seguso-venezia`
- **città:** Venezia
- **indirizzo:** Dorsoduro, 779, 30123 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-seguso-venezia
- **sito:** http://www.pensioneseguso.com/
- **Google Maps:** https://maps.google.com/?cid=5193310760213804799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-seguso-venezia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

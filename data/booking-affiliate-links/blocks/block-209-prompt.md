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

## Batch 209 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villa Clementina Hotel Spa & Ristorante Bracciano
- **id:** `ecd19e08-5467-4d48-a7fb-83e3e28a88fd`
- **source:** onboarding
- **slug:** `villa-clementina-hotel-spa-ristorante-bracciano-bracciano`
- **città:** Bracciano
- **indirizzo:** Traversa Quarto del Lago, 12, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-clementina-hotel-spa-ristorante-bracciano-bracciano
- **sito:** https://www.vclementina.com/
- **Google Maps:** https://maps.google.com/?cid=2458939534222790657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-clementina-hotel-spa-ristorante-bracciano-bracciano.it.html

### 2. Villa TOJI
- **id:** `fa4fb62a-79fb-4335-91ec-626251f3befc`
- **source:** onboarding
- **slug:** `villa-toji-canale-monterano`
- **città:** Bracciano
- **indirizzo:** Via del Pero, 1, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-toji-canale-monterano
- **sito:** https://www.villatoji.com/
- **Google Maps:** https://maps.google.com/?cid=12939463163094735192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-toji-canale-monterano.it.html

### 3. B&B Dea Guest House
- **id:** `55c5fc8e-85ec-4706-999e-d7364368d3b3`
- **source:** onboarding
- **slug:** `b-b-dea-guest-house-bracigliano`
- **città:** Bracigliano
- **indirizzo:** Via Mercatello, 115, 83025 Borgo AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dea-guest-house-bracigliano
- **sito:** https://go2stay.eu/bb-dea-montoro-inferiore/
- **Google Maps:** https://maps.google.com/?cid=11499062020827350976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dea-guest-house-bracigliano.it.html

### 4. borgo paradiso
- **id:** `e6a739a6-6693-4930-ae1f-ba7a394ad612`
- **source:** onboarding
- **slug:** `borgo-paradiso-bracigliano`
- **città:** Bracigliano
- **indirizzo:** Via F. D'Amato, 9, 84083 Lanzara SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-paradiso-bracigliano
- **sito:** http://facebook.com/borgoparadisocastelsangiorgio
- **Google Maps:** https://maps.google.com/?cid=16395160129902338562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-paradiso-bracigliano.it.html

### 5. Casa Vacanze Mercolino
- **id:** `1f058423-aa61-4ca7-988a-92f3add5e086`
- **source:** onboarding
- **slug:** `casa-vacanze-mercolino-bracigliano`
- **città:** Bracigliano
- **indirizzo:** Via Nazario Sauro, 87, 84082 Bracigliano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-mercolino-bracigliano
- **sito:** https://joshrecommends.eu/casa-vacanze-mercolino-italy
- **Google Maps:** https://maps.google.com/?cid=11600369373716174275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-mercolino-bracigliano.it.html

### 6. Dream Room
- **id:** `fed4c10b-5d5e-49e5-af2d-28214bcc410a`
- **source:** onboarding
- **slug:** `dream-room-bracigliano`
- **città:** Bracigliano
- **indirizzo:** Via S. Felice, 27, 84085 Piazza del Galdo-Sant'angelo SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dream-room-bracigliano
- **sito:** https://www.dreamroom.it/
- **Google Maps:** https://maps.google.com/?cid=5263166868898757334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dream-room-bracigliano.it.html

### 7. i milord
- **id:** `7f20bcc3-3c50-4c4f-a0bf-2de5bac8137b`
- **source:** onboarding
- **slug:** `i-milord-bracigliano`
- **città:** Bracigliano
- **indirizzo:** Via Domenico Alfieri, 19, 84083 Lanzara SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-milord-bracigliano
- **sito:** https://securestay.eu/i-milord-castel-san-giorgio
- **Google Maps:** https://maps.google.com/?cid=11632707886666926982&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-milord-bracigliano.it.html

### 8. InBloom-Angolo Nascosto
- **id:** `9c6d3cd2-750b-4790-bbd6-99e5a07a7b54`
- **source:** onboarding
- **slug:** `inbloom-angolo-nascosto-bracigliano`
- **città:** Bracigliano
- **indirizzo:** Via S. Felice, 513, 84085 Piazza del Galdo-Sant'angelo SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/inbloom-angolo-nascosto-bracigliano
- **sito:** https://www.facebook.com/angolonascosto.it/
- **Google Maps:** https://maps.google.com/?cid=16537391150743403948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/inbloom-angolo-nascosto-bracigliano.it.html

### 9. La casa di Francy
- **id:** `b6aed2c1-4064-49a6-8c0f-4f27c278358c`
- **source:** onboarding
- **slug:** `la-casa-di-francy-bracigliano`
- **città:** Bracigliano
- **indirizzo:** Via Vescovo Gabrie e Capaccio, 84082 Bracigliano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-francy-bracigliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10472613394522046093&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-francy-bracigliano.it.html

### 10. Albergo Huber
- **id:** `7bdebb12-537e-4758-99bc-fdc70695e6dc`
- **source:** onboarding
- **slug:** `albergo-huber-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Loc. Braies di Dentro, 6, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-huber-braies-prags
- **sito:** http://www.gasthof-huber.it/
- **Google Maps:** https://maps.google.com/?cid=14226256048170189533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-huber-braies-prags.it.html

### 11. Alpin Natur Hotel Brückele
- **id:** `ebdb2dfe-1880-4b11-bfd9-8e330b8f73cd`
- **source:** onboarding
- **slug:** `alpin-natur-hotel-bruckele-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Ausserprags, Frazione Braies di Fuori, 4, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alpin-natur-hotel-bruckele-braies-prags
- **sito:** https://www.hotel-brueckele.it/
- **Google Maps:** https://maps.google.com/?cid=7393002495614131227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alpin-natur-hotel-bruckele-braies-prags.it.html

### 12. Appartamenti Kameriot
- **id:** `43934693-c54b-4902-b82f-a64c57808f33`
- **source:** onboarding
- **slug:** `appartamenti-kameriot-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Frazione Braies di Fuori, 70, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-kameriot-braies-prags
- **sito:** https://www.appartements.bz/
- **Google Maps:** https://maps.google.com/?cid=14536937316321476755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-kameriot-braies-prags.it.html

### 13. Bruggerhof
- **id:** `930a0a00-4955-4774-b4fc-3cbdcbe4530f`
- **source:** onboarding
- **slug:** `bruggerhof-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Frazione Braies di Fuori, 34, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bruggerhof-braies-prags
- **sito:** https://www.bruggerhof.bz.it/
- **Google Maps:** https://maps.google.com/?cid=17238514796943444779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bruggerhof-braies-prags.it.html

### 14. Försterhaus
- **id:** `36eec801-fb4d-4432-b8c3-9e1c4d5627fb`
- **source:** onboarding
- **slug:** `forsterhaus-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Loc. Braies di Dentro, 12, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/forsterhaus-braies-prags
- **sito:** http://www.foersterhaus.eu/
- **Google Maps:** https://maps.google.com/?cid=9295741531672438108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/forsterhaus-braies-prags.it.html

### 15. Garni Bergblick
- **id:** `e01d64dd-110f-4e94-ae6f-c3b7e8a12c31`
- **source:** onboarding
- **slug:** `garni-bergblick-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Loc. Braies di Dentro, 2, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-bergblick-braies-prags
- **sito:** https://www.bergblick.bz/
- **Google Maps:** https://maps.google.com/?cid=4237878574850833635&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-bergblick-braies-prags.it.html

### 16. Gasthof Dolomiten
- **id:** `73b3f944-2f39-4c9f-abfb-a2245e48a110`
- **source:** onboarding
- **slug:** `gasthof-dolomiten-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Schmieden 39, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-dolomiten-braies-prags
- **sito:** https://www.gasthof-dolomiten.com/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=8069450322610801413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-dolomiten-braies-prags.it.html

### 17. Gasthof Tuscherhof
- **id:** `e5614ac6-883d-4cae-a2f3-d87172314fd2`
- **source:** onboarding
- **slug:** `gasthof-tuscherhof-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Frazione Braies di Fuori, 72, 39030 Segheria BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gasthof-tuscherhof-braies-prags
- **sito:** http://www.tuscherhof.it/
- **Google Maps:** https://maps.google.com/?cid=8666904076025093398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gasthof-tuscherhof-braies-prags.it.html

### 18. Hotel Asterbel
- **id:** `9ff76111-add7-4615-86f7-7b3e82badf96`
- **source:** onboarding
- **slug:** `hotel-asterbel-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Frazione Braies di Fuori, 88, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-asterbel-braies-prags
- **sito:** http://www.asterbel.it/
- **Google Maps:** https://maps.google.com/?cid=6873183712023450206&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-asterbel-braies-prags.it.html

### 19. Hotel Edel.Weiss
- **id:** `59b5be2f-91cd-4efd-90ab-49de260110d6`
- **source:** onboarding
- **slug:** `hotel-edel-weiss-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Frazione Braies di Fuori, 65, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-edel-weiss-braies-prags
- **sito:** http://www.hoteledelweiss.info/
- **Google Maps:** https://maps.google.com/?cid=4511976201847318535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-edel-weiss-braies-prags.it.html

### 20. Hotel Erika
- **id:** `f88c293d-1746-4d07-afb5-68eb0578f491`
- **source:** onboarding
- **slug:** `hotel-erika-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Frazione Braies di Fuori, 66, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-erika-braies-prags
- **sito:** http://www.hotelerika.net/
- **Google Maps:** https://maps.google.com/?cid=669138324423386961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-erika-braies-prags.it.html

### 21. Hotel Lago di Braies
- **id:** `648ed45a-e5b6-4940-a937-66d7424bcc37`
- **source:** onboarding
- **slug:** `hotel-lago-di-braies-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** St.Veit, 27, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lago-di-braies-braies-prags
- **sito:** https://www.lagodibraies.com/?utm_source=google&utm_medium=organic&utm_campaign=MyBusiness_HotelPragserWildsee
- **Google Maps:** https://maps.google.com/?cid=13237781770736247509&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lago-di-braies-braies-prags.it.html

### 22. Hotel Pragserhof
- **id:** `064e06c4-20de-405d-b4e5-6313ecec55e9`
- **source:** onboarding
- **slug:** `hotel-pragserhof-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** St. Veit 35, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pragserhof-braies-prags
- **sito:** https://www.pragserhof.com/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=17466947343740652490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pragserhof-braies-prags.it.html

### 23. Hotel Trenker
- **id:** `5bd0dee2-8690-4770-a274-52d65a265643`
- **source:** onboarding
- **slug:** `hotel-trenker-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** St.Veit, 13, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-trenker-braies-prags
- **sito:** https://www.trenker.it/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=12194974832882770495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-trenker-braies-prags.it.html

### 24. Moserhof Agriturismo Refugium
- **id:** `e574038e-cac5-4461-b959-0c3bf9f4880e`
- **source:** onboarding
- **slug:** `moserhof-agriturismo-refugium-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Loc. Braies di Dentro, 31, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/moserhof-agriturismo-refugium-braies-prags
- **sito:** https://www.moserhof-prags.com/
- **Google Maps:** https://maps.google.com/?cid=6044185314830994996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/moserhof-agriturismo-refugium-braies-prags.it.html

### 25. Pension Turmchalet
- **id:** `ea444715-8c47-47c6-aa9f-21e0f6b06690`
- **source:** onboarding
- **slug:** `pension-turmchalet-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Außerprags, 29, 39030 Prags, Autonome Provinz Bozen - Südtirol
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pension-turmchalet-braies-prags
- **sito:** https://turmchalet.com/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=3659803370315894441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pension-turmchalet-braies-prags.it.html

### 26. Residence Bergheim ***
- **id:** `b15cdb3d-4827-4455-a5d3-3af23cd1a46c`
- **source:** onboarding
- **slug:** `residence-bergheim-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Loc. Braies di Dentro, 37, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-bergheim-braies-prags
- **sito:** https://www.bergheim.bz/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=13006053408964867193&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-bergheim-braies-prags.it.html

### 27. romy`s b&b
- **id:** `a9485445-6e92-4c40-868a-a2467708967c`
- **source:** onboarding
- **slug:** `romy-s-b-b-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** Frazione Braies di Fuori, 28/B, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/romy-s-b-b-braies-prags
- **sito:** http://www.romys-bb.it/
- **Google Maps:** https://maps.google.com/?cid=2309565962686911398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/romy-s-b-b-braies-prags.it.html

### 28. Steinwandterhof
- **id:** `fe90b5fb-1366-4fa0-874d-cc76fe51604c`
- **source:** onboarding
- **slug:** `steinwandterhof-braies-prags`
- **città:** Braies/Prags
- **indirizzo:** St.Veit, 17, 39030 Braies BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/steinwandterhof-braies-prags
- **sito:** http://www.steinwandterhof.it/
- **Google Maps:** https://maps.google.com/?cid=7066528325450924199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/steinwandterhof-braies-prags.it.html

### 29. Agriturismo Sulla Via Del Sale
- **id:** `ad9a39b9-c539-4ce4-8184-f38d21e78096`
- **source:** onboarding
- **slug:** `agriturismo-sulla-via-del-sale-brallo-di-pregola`
- **città:** Brallo di Pregola
- **indirizzo:** Loc. Piani di Lesima, 27050 Prodongo PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sulla-via-del-sale-brallo-di-pregola
- **sito:** http://www.sullaviadelsale.it/
- **Google Maps:** https://maps.google.com/?cid=9782332749534201114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sulla-via-del-sale-brallo-di-pregola.it.html

### 30. Albergo Ristorante Alpegiani Piercarlo
- **id:** `dc92b6a6-c092-4080-886c-a9cab385bbd2`
- **source:** onboarding
- **slug:** `albergo-ristorante-alpegiani-piercarlo-brallo-di-pregola`
- **città:** Brallo di Pregola
- **indirizzo:** Frazione Bralello, 42, 27050 Brallo di Pregola PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-alpegiani-piercarlo-brallo-di-pregola
- **sito:** https://www.ristorantedapiercarlo.com/
- **Google Maps:** https://maps.google.com/?cid=1154842023810241741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-alpegiani-piercarlo-brallo-di-pregola.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 246 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Cascina San Fermo Calcio
- **id:** `432e81cb-28c8-40a2-abf1-ae1aebcd8133`
- **source:** onboarding
- **slug:** `agriturismo-cascina-san-fermo-calcio-bagnatica`
- **città:** Calcio
- **indirizzo:** Via S. Fermo, 1, 24054 Calcio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-san-fermo-calcio-bagnatica
- **sito:** https://agriturismosanfermo.it/
- **Google Maps:** https://maps.google.com/?cid=9762840245071449931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-san-fermo-calcio-bagnatica.it.html

### 2. Due Lanterne
- **id:** `2f030bea-1e57-4814-b0d8-af22f77e522c`
- **source:** onboarding
- **slug:** `due-lanterne-calcio`
- **città:** Calcio
- **indirizzo:** Viale della Vittoria, 13, 24054 Calcio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/due-lanterne-calcio
- **sito:** http://www.duelanterne.it/
- **Google Maps:** https://maps.google.com/?cid=11134509115754085773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/due-lanterne-calcio.it.html

### 3. B&B - Villa Cuten
- **id:** `8576e7d7-ccb5-4dd6-8064-de04751bafd6`
- **source:** onboarding
- **slug:** `b-b-villa-cuten-calco`
- **città:** Calco
- **indirizzo:** Via Italia, 17, 23885 Calco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-cuten-calco
- **sito:** https://www.villacuten.it/
- **Google Maps:** https://maps.google.com/?cid=11464028440183019457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-cuten-calco.it.html

### 4. B&B Al Roncaccio
- **id:** `e211e823-c1e9-49ab-8288-d32f8f83d8b5`
- **source:** onboarding
- **slug:** `b-b-al-roncaccio-calco`
- **città:** Calco
- **indirizzo:** Via per Roncaccio, 11, 23885 Calco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-roncaccio-calco
- **sito:** https://bb-al-roncaccio.miglioriviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=2868908050333237882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-roncaccio-calco.it.html

### 5. B&B Il Torchio
- **id:** `6feefefb-14bb-4d62-a462-3ad2b5de1259`
- **source:** onboarding
- **slug:** `b-b-il-torchio-calco`
- **città:** Calco
- **indirizzo:** Via Ghislanzoni, Località Vescogna, 24, 23885 Calco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-torchio-calco
- **sito:** http://iltorchiobrianza.com/
- **Google Maps:** https://maps.google.com/?cid=17225546843678519164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-torchio-calco.it.html

### 6. Locanda Al Bersò
- **id:** `b5bc29ca-7893-4e62-888b-ced2aba2954d`
- **source:** onboarding
- **slug:** `locanda-al-berso-calco`
- **città:** Calco
- **indirizzo:** Via Nazionale, 25, 23885 Calco LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-al-berso-calco
- **sito:** https://www.alberso.it/
- **Google Maps:** https://maps.google.com/?cid=7775411400740131117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-al-berso-calco.it.html

### 7. Das Badl Smart Retreat
- **id:** `aaf6d028-7c4b-41b5-afe2-cf9210c3d389`
- **source:** onboarding
- **slug:** `das-badl-smart-retreat-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Pozzo, 34, 39052 Caldaro BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/das-badl-smart-retreat-caldaro-sulla-strada-del-vino-ka
- **sito:** http://www.hotelbadl.com/
- **Google Maps:** https://maps.google.com/?cid=1058226307793748131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/das-badl-smart-retreat-caldaro-sulla-strada-del-vino-ka.it.html

### 8. Das Kaltern
- **id:** `a09ae2c0-150d-44ae-90bb-bd674ee0e6bb`
- **source:** onboarding
- **slug:** `das-kaltern-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Pianizza di Sopra, 65, 39052 Caldaro BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/das-kaltern-caldaro-sulla-strada-del-vino-ka
- **sito:** https://easyit.cyou/das-kaltern-wr76xk
- **Google Maps:** https://maps.google.com/?cid=6701722295100512280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/das-kaltern-caldaro-sulla-strada-del-vino-ka.it.html

### 9. Das Wanda - 4 Sterne B&B Adults Only Hotel
- **id:** `bff1a79f-f073-4dba-9729-b05eb92494b7`
- **source:** onboarding
- **slug:** `das-wanda-4-sterne-b-b-adults-only-hotel-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Via Garnellen, 18, 39052 Caldaro BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/das-wanda-4-sterne-b-b-adults-only-hotel-caldaro-sulla-strada-del-vino-ka
- **sito:** http://www.das-wanda.com/
- **Google Maps:** https://maps.google.com/?cid=12152581524694395548&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/das-wanda-4-sterne-b-b-adults-only-hotel-caldaro-sulla-strada-del-vino-ka.it.html

### 10. Designhotel Gius la Residenza
- **id:** `6dc779ad-0e9b-438c-9dfe-019fdb0e21b4`
- **source:** onboarding
- **slug:** `designhotel-gius-la-residenza-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Trutsch, 01, 39052 Caldaro BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/designhotel-gius-la-residenza-caldaro-sulla-strada-del-vino-ka
- **sito:** http://www.designhotel-kaltern.com/
- **Google Maps:** https://maps.google.com/?cid=16138286020652583392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/designhotel-gius-la-residenza-caldaro-sulla-strada-del-vino-ka.it.html

### 11. Frühstückspension Roter Adler
- **id:** `2d92601a-72b1-4029-a6e6-20bd9466f8b8`
- **source:** onboarding
- **slug:** `fruhstuckspension-roter-adler-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Via dell Oro, 4, 39052 Caldaro BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fruhstuckspension-roter-adler-caldaro-sulla-strada-del-vino-ka
- **sito:** http://www.roter-adler.com/
- **Google Maps:** https://maps.google.com/?cid=15691831049812960240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fruhstuckspension-roter-adler-caldaro-sulla-strada-del-vino-ka.it.html

### 12. Haus Marlene
- **id:** `0816376f-6f5d-47f2-8a02-914b0f2dca4c`
- **source:** onboarding
- **slug:** `haus-marlene-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Via Heppenheim, 42, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/haus-marlene-caldaro-sulla-strada-del-vino-ka
- **sito:** https://www.hausmarlene.it/de/kontakt.php
- **Google Maps:** https://maps.google.com/?cid=13877348168085946214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/haus-marlene-caldaro-sulla-strada-del-vino-ka.it.html

### 13. Hotel Goldener Stern
- **id:** `a0734908-050d-4204-a9aa-158dc94b8704`
- **source:** onboarding
- **slug:** `hotel-goldener-stern-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Via Andreas Hofer Strasse, 28, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-goldener-stern-caldaro-sulla-strada-del-vino-ka
- **sito:** http://www.goldener-stern.it/
- **Google Maps:** https://maps.google.com/?cid=12789256741390886966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-goldener-stern-caldaro-sulla-strada-del-vino-ka.it.html

### 14. Hotel Malga
- **id:** `c24b8e44-2b29-4cf5-b173-140613e763a8`
- **source:** onboarding
- **slug:** `hotel-malga-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Malga, 7/c, 39052 Caldaro BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-malga-caldaro-sulla-strada-del-vino-ka
- **sito:** https://www.hotel-malga.com/
- **Google Maps:** https://maps.google.com/?cid=12886153998424540613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-malga-caldaro-sulla-strada-del-vino-ka.it.html

### 15. Hotel Seegarten
- **id:** `2a63855c-c8f2-4e44-9eb4-fd50e0df7327`
- **source:** onboarding
- **slug:** `hotel-seegarten-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** St. Josef am See 17, 39052 Caldaro BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-seegarten-caldaro-sulla-strada-del-vino-ka
- **sito:** https://www.seegarten.it/en/hotel
- **Google Maps:** https://maps.google.com/?cid=10596949640943900223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-seegarten-caldaro-sulla-strada-del-vino-ka.it.html

### 16. Hotel Torgglhof Kaltern
- **id:** `b653864d-432d-4de0-8268-c363debc10f3`
- **source:** onboarding
- **slug:** `hotel-torgglhof-kaltern-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Via Saltner, 30, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torgglhof-kaltern-caldaro-sulla-strada-del-vino-ka
- **sito:** https://www.torgglhof.it/?utm_source=google&utm_medium=organic&utm_campaign=MyBusiness_Torgglhof
- **Google Maps:** https://maps.google.com/?cid=11110244481635381349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torgglhof-kaltern-caldaro-sulla-strada-del-vino-ka.it.html

### 17. Hotel Weingarten
- **id:** `65586f88-29f6-4096-9a41-a2add284220a`
- **source:** onboarding
- **slug:** `hotel-weingarten-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Località Pianizza di Sotto, 9, 39052 Caldaro BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-weingarten-caldaro-sulla-strada-del-vino-ka
- **sito:** http://www.hotel-weingarten.it/
- **Google Maps:** https://maps.google.com/?cid=387056718688063827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-weingarten-caldaro-sulla-strada-del-vino-ka.it.html

### 18. Im Zeitlauf - life with nature
- **id:** `4bd2f752-62d3-425e-821e-46e2206ec17a`
- **source:** onboarding
- **slug:** `im-zeitlauf-life-with-nature-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Via Santa Maria, 6D, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/im-zeitlauf-life-with-nature-caldaro-sulla-strada-del-vino-ka
- **sito:** https://imzeitlauf.com/
- **Google Maps:** https://maps.google.com/?cid=9522473281345413342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/im-zeitlauf-life-with-nature-caldaro-sulla-strada-del-vino-ka.it.html

### 19. Kalterer See Hof
- **id:** `f9d49c5d-f8e2-40f8-acbf-aaec0030bfd9`
- **source:** onboarding
- **slug:** `kalterer-see-hof-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** St. Josef am See 32b, S. Giuseppe al Lago, 32/b, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kalterer-see-hof-caldaro-sulla-strada-del-vino-ka
- **sito:** http://www.kaltererseehof.com/
- **Google Maps:** https://maps.google.com/?cid=12284971544960163565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kalterer-see-hof-caldaro-sulla-strada-del-vino-ka.it.html

### 20. Kaltern am See
- **id:** `75a1fbc5-eefa-427d-a06c-1d3d15948b81`
- **source:** onboarding
- **slug:** `kaltern-am-see-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Piazza Principale, 10, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kaltern-am-see-caldaro-sulla-strada-del-vino-ka
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15461024915748106797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kaltern-am-see-caldaro-sulla-strada-del-vino-ka.it.html

### 21. Pensione Latemar
- **id:** `88d18afd-4011-4fa2-8e64-b8720f83e1ed`
- **source:** onboarding
- **slug:** `pensione-latemar-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Via Europa, 18, 39052 Caldaro BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-latemar-caldaro-sulla-strada-del-vino-ka
- **sito:** http://www.pensionlatemar.com/
- **Google Maps:** https://maps.google.com/?cid=4324787913394226210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-latemar-caldaro-sulla-strada-del-vino-ka.it.html

### 22. Residence La Terrazza
- **id:** `58a5cc4f-8953-44d5-9bd6-11c8c6816884`
- **source:** onboarding
- **slug:** `residence-la-terrazza-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Barleiter Weg, 14/1. Stock, 39052 Kaltern an der Weinstraße., Autonome Provinz Bozen - Südtirol
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-la-terrazza-caldaro-sulla-strada-del-vino-ka
- **sito:** https://www.apartment-laterrazza.com/
- **Google Maps:** https://maps.google.com/?cid=1274418549935142086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-la-terrazza-caldaro-sulla-strada-del-vino-ka.it.html

### 23. Villa Weingarten
- **id:** `598c6ba6-4619-462b-816c-9cc68dffc5d7`
- **source:** onboarding
- **slug:** `villa-weingarten-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Vicolo di Sotto, 24, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-weingarten-caldaro-sulla-strada-del-vino-ka
- **sito:** https://www.villaweingarten.it/
- **Google Maps:** https://maps.google.com/?cid=1518217238402431776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-weingarten-caldaro-sulla-strada-del-vino-ka.it.html

### 24. WEINGUT GARNI HOTEL KLOSTERHOF@
- **id:** `2e536c3f-1b4a-43ab-a0c8-dc8d44bf0ab8`
- **source:** onboarding
- **slug:** `weingut-garni-hotel-klosterhof-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Via Klavenz, 40, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/weingut-garni-hotel-klosterhof-caldaro-sulla-strada-del-vino-ka
- **sito:** http://www.klosterhof.it/
- **Google Maps:** https://maps.google.com/?cid=3035171088525770177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/weingut-garni-hotel-klosterhof-caldaro-sulla-strada-del-vino-ka.it.html

### 25. Weisses Rössl Kaltern
- **id:** `d49a613b-90b5-40e8-ad15-9f01dd07f4e6`
- **source:** onboarding
- **slug:** `weisses-rossl-kaltern-caldaro-sulla-strada-del-vino-ka`
- **città:** Caldaro sulla strada del vino/Kaltern an der Weinstraße
- **indirizzo:** Piazza Principale, 11, 39052 Caldaro sulla strada del Vino BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/weisses-rossl-kaltern-caldaro-sulla-strada-del-vino-ka
- **sito:** http://www.weisses-roessl-kaltern.com/
- **Google Maps:** https://maps.google.com/?cid=321760260766244218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/weisses-rossl-kaltern-caldaro-sulla-strada-del-vino-ka.it.html

### 26. A Casa Del Contadino
- **id:** `3e3b6931-61a4-41b0-a404-d04f21982740`
- **source:** onboarding
- **slug:** `a-casa-del-contadino-caldarola`
- **città:** Caldarola
- **indirizzo:** Contrada San, Via Domenico Sbardellati, 62020 Caldarola MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-del-contadino-caldarola
- **sito:** http://www.acasadelcontadino.it/
- **Google Maps:** https://maps.google.com/?cid=5843107611023969039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-del-contadino-caldarola.it.html

### 27. Agriturismo Colle Casini Cortesi
- **id:** `2d0c3bcc-dac9-4335-8170-70d41d9e0cf3`
- **source:** onboarding
- **slug:** `agriturismo-colle-casini-cortesi-caldarola`
- **città:** Caldarola
- **indirizzo:** contrada Collarsone 10, 62020 Caldarola MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-colle-casini-cortesi-caldarola
- **sito:** https://www.agriturismocollecasinicortesi.it/
- **Google Maps:** https://maps.google.com/?cid=1250827015501816699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-colle-casini-cortesi-caldarola.it.html

### 28. Agriturismo Villa Ninetta
- **id:** `c65d268e-fc23-4013-99bd-98a628e21f30`
- **source:** onboarding
- **slug:** `agriturismo-villa-ninetta-caldarola`
- **città:** Caldarola
- **indirizzo:** Contrada San Pietro, 4, 62020 Caldarola MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-ninetta-caldarola
- **sito:** http://www.villaninetta.com/
- **Google Maps:** https://maps.google.com/?cid=8052744222444739546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-ninetta-caldarola.it.html

### 29. B&B Sole e Luna
- **id:** `c064e524-64cb-4a3c-a08f-f594dadb1faa`
- **source:** onboarding
- **slug:** `b-b-sole-e-luna-caldarola`
- **città:** Caldarola
- **indirizzo:** Via Case Sparse, 25, 62020 Caccamo sul Lago, MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sole-e-luna-caldarola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6364132017360384027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sole-e-luna-caldarola.it.html

### 30. La Locanda della Rocca
- **id:** `0087527b-23b3-452e-90d8-81beb048fd4f`
- **source:** onboarding
- **slug:** `la-locanda-della-rocca-caldarola`
- **città:** Caldarola
- **indirizzo:** 62026 Rocca Colonnalta MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-della-rocca-caldarola
- **sito:** https://www.facebook.com/LocandaDellaRocca
- **Google Maps:** https://maps.google.com/?cid=14924305318103304413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-della-rocca-caldarola.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

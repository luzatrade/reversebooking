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

## Batch 527 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Casa dell’Alma
- **id:** `ecd0164f-3c1f-41a3-a951-522296b71512`
- **source:** onboarding
- **slug:** `b-b-casa-dell-alma-polesella`
- **città:** Polesella
- **indirizzo:** Via Magarino, 359, 45038 Polesella RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-dell-alma-polesella
- **sito:** https://www.casadellalma.com/
- **Google Maps:** https://maps.google.com/?cid=13540347131640739721&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-dell-alma-polesella.it.html

### 2. B&B Morosini
- **id:** `cab58f0a-d77d-4160-9227-71b29ed3c2bf`
- **source:** onboarding
- **slug:** `b-b-morosini-polesella`
- **città:** Polesella
- **indirizzo:** Via Giuseppe Garibaldi, 353, 45038 Polesella RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-morosini-polesella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2806853757673509343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-morosini-polesella.it.html

### 3. Casa Alice
- **id:** `867757f2-d16b-4aaf-b4c1-9d13f2d6a05c`
- **source:** onboarding
- **slug:** `casa-alice-polesella`
- **città:** Polesella
- **indirizzo:** Via Raccano, 45030 Polesella RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-alice-polesella
- **sito:** https://centrelstay.eu/casa-alice-raccano/
- **Google Maps:** https://maps.google.com/?cid=871522755236262668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-alice-polesella.it.html

### 4. Hotel I Laghetti Snc
- **id:** `31b88f67-ee15-4b3c-ac39-9cd94ff112c0`
- **source:** onboarding
- **slug:** `hotel-i-laghetti-snc-polesella`
- **città:** Polesella
- **indirizzo:** SS16, 640, 45038 Polesella RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-i-laghetti-snc-polesella
- **sito:** https://www.hotellaghetti.com/
- **Google Maps:** https://maps.google.com/?cid=2007217281268736052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-i-laghetti-snc-polesella.it.html

### 5. B&B Casolare Fratina
- **id:** `5f83c264-f963-45f9-808f-45c1cf98dc28`
- **source:** onboarding
- **slug:** `b-b-casolare-fratina-besenzone`
- **città:** Polesine Zibello
- **indirizzo:** Vicolo Fratina, 3, 43016 Polesine Zibello PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casolare-fratina-besenzone
- **sito:** https://www.casolare-fratina.it/
- **Google Maps:** https://maps.google.com/?cid=17265724831458565171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casolare-fratina-besenzone.it.html

### 6. B&B A Pochi Passi
- **id:** `89bda82e-375c-413a-a678-b9434b6b1a88`
- **source:** onboarding
- **slug:** `b-b-a-pochi-passi-card`
- **città:** Polignano a Mare
- **indirizzo:** Via Fratelli Rosselli, 52, 70044 Polignano a Mare BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-pochi-passi-card
- **sito:** https://www.bbapochipassi.it/
- **Google Maps:** https://maps.google.com/?cid=10245705803372598126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-pochi-passi-card.it.html

### 7. B&B Alalama
- **id:** `5f9c8e82-73d1-42fc-acb7-2c6602cdf32d`
- **source:** onboarding
- **slug:** `b-b-alalama-alm`
- **città:** Polignano a Mare
- **indirizzo:** Via S. Vito, 103, 70044 Polignano a Mare BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alalama-alm
- **sito:** http://www.alalama.it/
- **Google Maps:** https://maps.google.com/?cid=1903622614266653954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alalama-alm.it.html

### 8. B&B Relais Del Senatore
- **id:** `390cfbfe-dc9c-4b56-b914-5394dad3a70e`
- **source:** onboarding
- **slug:** `b-b-relais-del-senatore-card`
- **città:** Polignano a Mare
- **indirizzo:** Via S Benedetto, 33, 70044 Polignano a Mare BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-relais-del-senatore-card
- **sito:** https://www.apuliaaccommodation.it/relais-del-senatore/
- **Google Maps:** https://maps.google.com/?cid=2464604381026954511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-relais-del-senatore-card.it.html

### 9. B&B You & Me
- **id:** `d7094e87-1c5b-4e0b-82d8-895c52a29a72`
- **source:** onboarding
- **slug:** `b-b-you-me-al`
- **città:** Polignano a Mare
- **indirizzo:** V. Sferra Cavalli, 13, 70044 Polignano a Mare BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-you-me-al
- **sito:** https://www.facebook.com/BB-You-Me-333498320364954/
- **Google Maps:** https://maps.google.com/?cid=4608077128996926598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-you-me-al.it.html

### 10. Cherry House B&B
- **id:** `88966847-bfce-4029-877e-02527688cbe9`
- **source:** onboarding
- **slug:** `cherry-house-b-b-baiso`
- **città:** Polinago
- **indirizzo:** Via Orazio Vecchi, 22, 41040 Polinago MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cherry-house-b-b-baiso
- **sito:** http://www.cherryhouseinitaly.com/
- **Google Maps:** https://maps.google.com/?cid=498829920882928406&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cherry-house-b-b-baiso.it.html

### 11. Casa Matilde b&b
- **id:** `c5134306-3e66-4cff-9e49-ea5e6457b27d`
- **source:** onboarding
- **slug:** `casa-matilde-b-b-polistena`
- **città:** Polistena
- **indirizzo:** Corso Giuseppe Mazzini, 18, 89024 Polistena RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-matilde-b-b-polistena
- **sito:** http://www.casamatildebb.it/
- **Google Maps:** https://maps.google.com/?cid=6767980546443544255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-matilde-b-b-polistena.it.html

### 12. Hotel Ristorante Mommo
- **id:** `3db61e5a-b7fa-46ed-a7ea-55894cfc399a`
- **source:** onboarding
- **slug:** `hotel-ristorante-mommo-polistena`
- **città:** Polistena
- **indirizzo:** Via Comm. Vincenzo Grio, 32, 89024 Polistena RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-mommo-polistena
- **sito:** https://www.hotelmommo.it/
- **Google Maps:** https://maps.google.com/?cid=4437317168596355952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-mommo-polistena.it.html

### 13. Le Corti Dimora Storica
- **id:** `180e1521-24e9-46d1-9cdc-0b23930d559b`
- **source:** onboarding
- **slug:** `le-corti-dimora-storica-polistena`
- **città:** Polistena
- **indirizzo:** Via M. Valensise, 36, 89024 Polistena RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-corti-dimora-storica-polistena
- **sito:** https://www.lecortidimorastorica.com/
- **Google Maps:** https://maps.google.com/?cid=2332847711365201034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-corti-dimora-storica-polistena.it.html

### 14. Le Suite Bed & Breakfast Holiday Home
- **id:** `e598fce8-f004-479d-ae9f-a9c7e38fdd3e`
- **source:** onboarding
- **slug:** `le-suite-bed-breakfast-holiday-home-polistena`
- **città:** Polistena
- **indirizzo:** Via Santa Marina, 193, 89024 Polistena RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-suite-bed-breakfast-holiday-home-polistena
- **sito:** https://www.lesuitepolistena.com/
- **Google Maps:** https://maps.google.com/?cid=7987213189481544774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-suite-bed-breakfast-holiday-home-polistena.it.html

### 15. mura 17 bed & breakfast
- **id:** `dacf0acd-76bf-4942-9d01-176bd93a532b`
- **source:** onboarding
- **slug:** `mura-17-bed-breakfast-polistena`
- **città:** Polistena
- **indirizzo:** Via Muraglie, 17, 89024 Polistena RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mura-17-bed-breakfast-polistena
- **sito:** https://www.bebmura17.it/
- **Google Maps:** https://maps.google.com/?cid=3042869343984297369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mura-17-bed-breakfast-polistena.it.html

### 16. Agriturismo Giardino Donna Lavia - Polizzi Generosa - Parco delle Madonie - Ristorante
- **id:** `ed70050b-feab-4bf8-a0b3-74e342d66ec3`
- **source:** onboarding
- **slug:** `agriturismo-giardino-donna-lavia-polizzi-generos-polizzi-generosa`
- **città:** Polizzi Generosa
- **indirizzo:** Contrada Donna Laura, SNC, 90028 Polizzi Generosa PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-giardino-donna-lavia-polizzi-generos-polizzi-generosa
- **sito:** http://www.giardinodonnalavia.com/
- **Google Maps:** https://maps.google.com/?cid=8246634371671385891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-giardino-donna-lavia-polizzi-generos-polizzi-generosa.it.html

### 17. Agriturismo L'Antico Casale
- **id:** `bbb92d28-cc0b-4b6e-8ff9-cd2e6e845f0d`
- **source:** onboarding
- **slug:** `agriturismo-l-antico-casale-polizzi-generosa`
- **città:** Polizzi Generosa
- **indirizzo:** 90028 Polizzi Generosa PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-antico-casale-polizzi-generosa
- **sito:** https://lantico-casale.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=11573258465523489155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-antico-casale-polizzi-generosa.it.html

### 18. Bed & Breakfast Sciabakè " Da Sissi "
- **id:** `a83e49ff-b774-4b2e-a813-9d8f1277dd51`
- **source:** onboarding
- **slug:** `bed-breakfast-sciabake-da-sissi-polizzi-generosa`
- **città:** Polizzi Generosa
- **indirizzo:** Via Dogana, 19, 90028 Polizzi Generosa PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-sciabake-da-sissi-polizzi-generosa
- **sito:** http://www.sciabake.it/
- **Google Maps:** https://maps.google.com/?cid=18101870134923462583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-sciabake-da-sissi-polizzi-generosa.it.html

### 19. Donna Giovanna
- **id:** `e6976015-eda3-4404-900c-d2aa78b1a832`
- **source:** onboarding
- **slug:** `donna-giovanna-polizzi-generosa`
- **città:** Polizzi Generosa
- **indirizzo:** Contrada Donna Giovanna, snc, 90028 Polizzi Generosa PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donna-giovanna-polizzi-generosa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13092200575470763604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donna-giovanna-polizzi-generosa.it.html

### 20. Susafa | A Member of Small Luxury Hotels of the World
- **id:** `d8d7ee3f-dc0f-410d-9f14-60bee2a69227`
- **source:** onboarding
- **slug:** `susafa-a-member-of-small-luxury-hotels-of-the-wo-acquaviva-platani`
- **città:** Polizzi Generosa
- **indirizzo:** Contrada Susafa, 90028 Polizzi Generosa PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/susafa-a-member-of-small-luxury-hotels-of-the-wo-acquaviva-platani
- **sito:** https://www.susafa.com/
- **Google Maps:** https://maps.google.com/?cid=14117073890009467148&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/susafa-a-member-of-small-luxury-hotels-of-the-wo-acquaviva-platani.it.html

### 21. Terrematte - Turismo Rurale
- **id:** `df99d3a8-32a5-4f8d-ba12-33964835ca77`
- **source:** onboarding
- **slug:** `terrematte-turismo-rurale-polizzi-generosa`
- **città:** Polizzi Generosa
- **indirizzo:** C/da Chiaretta, 90028 Polizzi Generosa PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrematte-turismo-rurale-polizzi-generosa
- **sito:** https://terrematte.com/
- **Google Maps:** https://maps.google.com/?cid=6412041703742733740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrematte-turismo-rurale-polizzi-generosa.it.html

### 22. Affittacamere “La Maison”
- **id:** `d026cb42-e1c5-46ed-a7ab-9e512275643c`
- **source:** onboarding
- **slug:** `affittacamere-la-maison-polla`
- **città:** Polla
- **indirizzo:** Via delle Grotte, 22, 84035 Polla SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-maison-polla
- **sito:** https://www.affittacamerelamaison.it/
- **Google Maps:** https://maps.google.com/?cid=3893901455509477318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-maison-polla.it.html

### 23. Family Center Hotel
- **id:** `bae003fd-ee8b-441d-832e-637099c249eb`
- **source:** onboarding
- **slug:** `family-center-hotel-polla`
- **città:** Polla
- **indirizzo:** Località Sant'Antuono,snc, 84035 Polla SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/family-center-hotel-polla
- **sito:** https://familyhotelpolla.it/
- **Google Maps:** https://maps.google.com/?cid=13324732779399201121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/family-center-hotel-polla.it.html

### 24. Hotel Belvedere
- **id:** `758ab31f-62eb-455e-ae3f-d4cdc06d2a63`
- **source:** onboarding
- **slug:** `hotel-belvedere-polla`
- **città:** Polla
- **indirizzo:** incrocio, Via del Belvedere, Via Annia, 84035 Polla SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-belvedere-polla
- **sito:** http://www.belvederepolla.it/
- **Google Maps:** https://maps.google.com/?cid=17059297433621760993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-belvedere-polla.it.html

### 25. Hotel Hermitage
- **id:** `3d3af594-1173-4e7f-a306-6f03cab777d1`
- **source:** onboarding
- **slug:** `hotel-hermitage-polla`
- **città:** Polla
- **indirizzo:** Località Tempio, 41, 84035 Polla SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-hermitage-polla
- **sito:** http://www.hotelhermitage-salerno.it/
- **Google Maps:** https://maps.google.com/?cid=7485621187783824831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-hermitage-polla.it.html

### 26. IQOS PARTNER - Motel Tempio, Polla
- **id:** `6b5d9fc0-f86f-44fe-b11e-0b7ddc804c57`
- **source:** onboarding
- **slug:** `iqos-partner-motel-tempio-polla-balvano`
- **città:** Polla
- **indirizzo:** Via Annia, 5, 84035 Polla SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/iqos-partner-motel-tempio-polla-balvano
- **sito:** https://it.iqos.com/it?utm_source=google&utm_medium=GMBSitelink&utm_campaign=GMBSitelink_Polla_POLLA-0008
- **Google Maps:** https://maps.google.com/?cid=15019657740606019171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/iqos-partner-motel-tempio-polla-balvano.it.html

### 27. Motel Forum Srl
- **id:** `8fa46964-a844-4553-adce-e40a42bc0930`
- **source:** onboarding
- **slug:** `motel-forum-srl-polla`
- **città:** Polla
- **indirizzo:** Uscita autostradale SA-RC, 84035 Polla SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-forum-srl-polla
- **sito:** https://www.motelforumpolla.it/
- **Google Maps:** https://maps.google.com/?cid=919127076048147180&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-forum-srl-polla.it.html

### 28. Ristorante Hotel Insteia
- **id:** `92ca7e6b-9a92-4b55-abf5-cb1e3e7c1792`
- **source:** onboarding
- **slug:** `ristorante-hotel-insteia-polla`
- **città:** Polla
- **indirizzo:** Via Annia, 2, 84035 Polla SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-insteia-polla
- **sito:** http://www.ristorantehotelinsteia.it/
- **Google Maps:** https://maps.google.com/?cid=4684529894699765907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-insteia-polla.it.html

### 29. Hotel Express Aosta
- **id:** `5ffcf88f-e266-46c7-9873-ccdf67eb1e74`
- **source:** onboarding
- **slug:** `hotel-express-aosta-pollein`
- **città:** Pollein
- **indirizzo:** L'Île-des-Lapins 33, Località Autoporto, 33, 11020 Pollein AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-express-aosta-pollein
- **sito:** http://www.hotelexpressaosta.it/
- **Google Maps:** https://maps.google.com/?cid=71758093089472656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-express-aosta-pollein.it.html

### 30. Il Profumo dei Sensi
- **id:** `9e7d118e-e9c6-42a7-a043-2cd958a951a3`
- **source:** onboarding
- **slug:** `il-profumo-dei-sensi-pollica`
- **città:** Pollica
- **indirizzo:** Via Umberto I, 80, 84068 Pollica SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-profumo-dei-sensi-pollica
- **sito:** http://www.ilprofumodeisensi.it/
- **Google Maps:** https://maps.google.com/?cid=4579623841067157428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-profumo-dei-sensi-pollica.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

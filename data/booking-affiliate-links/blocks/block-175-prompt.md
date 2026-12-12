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

## Batch 175 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Il Guscio
- **id:** `578a31ee-5a80-4738-8204-3f8e467c746c`
- **source:** onboarding
- **slug:** `il-guscio-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Damiano Chiesa, 12, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-guscio-bitritto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3310921118358753827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-guscio-bitritto.it.html

### 2. Palazzo Mimi
- **id:** `ed7a547e-4115-4921-bb6f-66d243394deb`
- **source:** onboarding
- **slug:** `palazzo-mimi-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Luigi Cadorna, 4, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-mimi-bitritto
- **sito:** https://www.palazzomimi.com/
- **Google Maps:** https://maps.google.com/?cid=9994346800302767977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-mimi-bitritto.it.html

### 3. Paradise Rooms Apartments
- **id:** `9911d2f4-ad8e-43e3-a528-ce696c62aca3`
- **source:** onboarding
- **slug:** `paradise-rooms-apartments-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Nicola Balenzano, 21, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paradise-rooms-apartments-bitritto
- **sito:** http://www.paradise-rooms.it/
- **Google Maps:** https://maps.google.com/?cid=15829951417500799705&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paradise-rooms-apartments-bitritto.it.html

### 4. Vetritte Luxury
- **id:** `4540837b-908f-4524-923e-4c071b271bcb`
- **source:** onboarding
- **slug:** `vetritte-luxury-bitritto`
- **città:** Bitritto
- **indirizzo:** Via Giusti Vescovo, 6, 70020 Bitritto BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vetritte-luxury-bitritto
- **sito:** https://www.facebook.com/profile.php?id=61566501609720&mibextid=wwXIfr
- **Google Maps:** https://maps.google.com/?cid=10550107280373781105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vetritte-luxury-bitritto.it.html

### 5. Agriturismo Dogolai
- **id:** `075e2c70-cc57-4ba3-b45f-8f38b384ea73`
- **source:** onboarding
- **slug:** `agriturismo-dogolai-bortigiadas`
- **città:** Bitti
- **indirizzo:** Località Dogolai SS 389 KM 70, 08021 Bitti NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dogolai-bortigiadas
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1840213874033029921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dogolai-bortigiadas.it.html

### 6. Albergo Antico Borgo
- **id:** `0e58ce4d-e3ec-4382-b0aa-f4269eb7d57e`
- **source:** onboarding
- **slug:** `albergo-antico-borgo-bitti`
- **città:** Bitti
- **indirizzo:** V. Canne al Vento, 7, 08020 Galtellì NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-antico-borgo-bitti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13955249956874817376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-antico-borgo-bitti.it.html

### 7. B&B Mes'Agustu
- **id:** `39286a5f-06b1-4c80-b0ee-49e79d9381d0`
- **source:** onboarding
- **slug:** `b-b-mes-agustu-bitti`
- **città:** Bitti
- **indirizzo:** Via Cedrino, 08020 Galtellì NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mes-agustu-bitti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1117151524963226186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mes-agustu-bitti.it.html

### 8. B&B Notte al Museo
- **id:** `f9c9f6cf-e30c-4083-b57c-107e6b2fc24e`
- **source:** onboarding
- **slug:** `b-b-notte-al-museo-bitti`
- **città:** Bitti
- **indirizzo:** Via Goffredo Mameli, 08021 Bitti NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-notte-al-museo-bitti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12863222122464657278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-notte-al-museo-bitti.it.html

### 9. B&B Oasi Tepilora
- **id:** `36864bc9-6588-470f-ac05-1024ef6318a1`
- **source:** onboarding
- **slug:** `b-b-oasi-tepilora-bitti`
- **città:** Bitti
- **indirizzo:** V. Nino Bixio, 95, 08021 Bitti NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-oasi-tepilora-bitti
- **sito:** https://www.facebook.com/bboasitepilora
- **Google Maps:** https://maps.google.com/?cid=18229899064613121573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-oasi-tepilora-bitti.it.html

### 10. B&B Roseddu
- **id:** `87a6e875-ad75-4e70-be28-2627931f7318`
- **source:** onboarding
- **slug:** `b-b-roseddu-bitti`
- **città:** Bitti
- **indirizzo:** Via Brigata Reggio, 6, 08021 Bitti NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-roseddu-bitti
- **sito:** http://booking.com/Share-oMLQscB
- **Google Maps:** https://maps.google.com/?cid=9301656349137856625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-roseddu-bitti.it.html

### 11. B&B Sa Domo de Diosa
- **id:** `3e2bc66d-9306-48b3-9023-4136a018a026`
- **source:** onboarding
- **slug:** `b-b-sa-domo-de-diosa-bitti`
- **città:** Bitti
- **indirizzo:** 08021 Bitti NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sa-domo-de-diosa-bitti
- **sito:** http://www.diosa.it/
- **Google Maps:** https://maps.google.com/?cid=3875807945863948284&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sa-domo-de-diosa-bitti.it.html

### 12. B&B Sa Zodia Guest House
- **id:** `cdcb161a-4b7d-478a-ac28-e7dd51ced32c`
- **source:** onboarding
- **slug:** `b-b-sa-zodia-guest-house-bitti`
- **città:** Bitti
- **indirizzo:** Via Brescia, 25, 08021 Bitti NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sa-zodia-guest-house-bitti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16639352656398797036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sa-zodia-guest-house-bitti.it.html

### 13. B&B Santu Tomas
- **id:** `ebff0920-b6db-4044-9875-396e6ab5a2fa`
- **source:** onboarding
- **slug:** `b-b-santu-tomas-bitti`
- **città:** Bitti
- **indirizzo:** Via S. Tommaso, 2, 08021 Bitti NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santu-tomas-bitti
- **sito:** https://www.facebook.com/profile.php?id=61578596263290&locale=it_IT
- **Google Maps:** https://maps.google.com/?cid=11973242577283795952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santu-tomas-bitti.it.html

### 14. Grazia Deledda
- **id:** `ce8b69c6-9656-4bb7-b3fa-60159111e593`
- **source:** onboarding
- **slug:** `grazia-deledda-bitti`
- **città:** Bitti
- **indirizzo:** Via Nazionale, 233, 08020 Galtellì NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grazia-deledda-bitti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9013713425188767968&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grazia-deledda-bitti.it.html

### 15. Hotel Ristorante su Lithu
- **id:** `91173d90-5a6d-4690-8e64-eee34e2d3a12`
- **source:** onboarding
- **slug:** `hotel-ristorante-su-lithu-benetutti`
- **città:** Bitti
- **indirizzo:** Strada Statale 389 di Buddusò e del Correboi, 08021 Bitti NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-su-lithu-benetutti
- **sito:** http://www.sulithu.it/
- **Google Maps:** https://maps.google.com/?cid=1780617158875331495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-su-lithu-benetutti.it.html

### 16. Rifugio di Galte
- **id:** `71b7a191-2061-4072-9397-0f9369b9135f`
- **source:** onboarding
- **slug:** `rifugio-di-galte-bitti`
- **città:** Bitti
- **indirizzo:** Via Cagliari, 20, 08020 Galtellì NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rifugio-di-galte-bitti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5568754389704612416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rifugio-di-galte-bitti.it.html

### 17. Albergo Terrazzino
- **id:** `d3555586-9ca9-49ca-b1e8-7ec1ec6add45`
- **source:** onboarding
- **slug:** `albergo-terrazzino-briatico`
- **città:** Bivona
- **indirizzo:** Piazza Marinella, Loc, n, 6, 89900 Bivona VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-terrazzino-briatico
- **sito:** https://www.hotelscheck-in.com/albergoterrazzino/it/
- **Google Maps:** https://maps.google.com/?cid=7430666439659570063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-terrazzino-briatico.it.html

### 18. B&B Da Francesca
- **id:** `d9fde3c6-511b-48e5-a6a2-5ad9a60544c3`
- **source:** onboarding
- **slug:** `b-b-da-francesca-bivona`
- **città:** Bivona
- **indirizzo:** Contrada Scaldamosche, Via Nazionale Sud, 72, 92010 Bivona AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-francesca-bivona
- **sito:** http://www.bedandbreakfastdafrancesca.it/
- **Google Maps:** https://maps.google.com/?cid=1673079752592149431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-francesca-bivona.it.html

### 19. Oasi del Borgo
- **id:** `8685d296-79b5-4c11-a4a2-c4abf8db6ad2`
- **source:** onboarding
- **slug:** `oasi-del-borgo-bivona`
- **città:** Bivona
- **indirizzo:** Piazza dei Pini, 9, 92016 Borgo Bonsignore AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oasi-del-borgo-bivona
- **sito:** https://oasidelborgo.it/
- **Google Maps:** https://maps.google.com/?cid=9767535986091361475&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oasi-del-borgo-bivona.it.html

### 20. B&B A due Passi dal Mare
- **id:** `24e27c50-7ab6-4596-8bbf-66741ee15aea`
- **source:** onboarding
- **slug:** `b-b-a-due-passi-dal-mare-bivongi`
- **città:** Bivongi
- **indirizzo:** Via Arlesiana, 2, 89041 Caulonia Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-due-passi-dal-mare-bivongi
- **sito:** http://aduepassidalmarebb.com/?utm_source=google&utm_medium=wix_google_business_profile&utm_campaign=4943148706435571372
- **Google Maps:** https://maps.google.com/?cid=2264088069970849666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-due-passi-dal-mare-bivongi.it.html

### 21. Borgo della Longevita' B&B
- **id:** `38a5415c-0e58-42e0-883d-9574207c62f4`
- **source:** onboarding
- **slug:** `borgo-della-longevita-b-b-bivongi`
- **città:** Bivongi
- **indirizzo:** Via Margherita, 23, 89040 Bivongi RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-della-longevita-b-b-bivongi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7909013054627310767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-della-longevita-b-b-bivongi.it.html

### 22. Le tre sorelle
- **id:** `fa33d46e-7a4d-4e1f-9ecf-ecd3be3bdf5d`
- **source:** onboarding
- **slug:** `le-tre-sorelle-bivongi`
- **città:** Bivongi
- **indirizzo:** Via del Progresso, 2, 89040 Bivongi RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-tre-sorelle-bivongi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6698936195212800746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-tre-sorelle-bivongi.it.html

### 23. Casabella
- **id:** `7846ab76-111c-45ca-a901-7b35c412dbb3`
- **source:** onboarding
- **slug:** `casabella-bizzarone`
- **città:** Bizzarone
- **indirizzo:** Via Milano, 11, 22020 Bizzarone CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casabella-bizzarone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6613458227429933671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casabella-bizzarone.it.html

### 24. Agriturismo B&B Casariga Poia Comano Terme
- **id:** `66510e07-6405-412a-afe3-01c97ba20275`
- **source:** onboarding
- **slug:** `agriturismo-b-b-casariga-poia-comano-terme-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** Località Col Longhe, 2, 38077 Poia TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-b-b-casariga-poia-comano-terme-bleggio-superiore
- **sito:** https://www.casariga.com/
- **Google Maps:** https://maps.google.com/?cid=10288559380397997188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-b-b-casariga-poia-comano-terme-bleggio-superiore.it.html

### 25. Agriturismo Maso Alle Rose
- **id:** `196a8510-81f8-4f3a-aa57-91adfb299f90`
- **source:** onboarding
- **slug:** `agriturismo-maso-alle-rose-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** località al canal, 1, 38071 Cavrasto TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-maso-alle-rose-bleggio-superiore
- **sito:** http://www.masoallerose.com/
- **Google Maps:** https://maps.google.com/?cid=15772161567897932770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-maso-alle-rose-bleggio-superiore.it.html

### 26. Albergo Bar Miravalle
- **id:** `d35b01ae-9fca-4b2e-81e8-09b2d539ff32`
- **source:** onboarding
- **slug:** `albergo-bar-miravalle-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** Frazione Cavrasto, n° 2, 38071 Bleggio Superiore TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bar-miravalle-bleggio-superiore
- **sito:** https://www.miravallerango.it/
- **Google Maps:** https://maps.google.com/?cid=7484232451851343947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bar-miravalle-bleggio-superiore.it.html

### 27. Albergo Genzianella S.N.C.
- **id:** `48757a97-3c97-4124-affc-8df6b33983b6`
- **source:** onboarding
- **slug:** `albergo-genzianella-s-n-c-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** Via Alcide Degasperi, 38075 Fiavè TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-genzianella-s-n-c-bleggio-superiore
- **sito:** http://www.genzianella.biz/
- **Google Maps:** https://maps.google.com/?cid=11523936762836842360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-genzianella-s-n-c-bleggio-superiore.it.html

### 28. Az. Agricola Agritur Maso Pra' Cavai
- **id:** `35f37690-c333-4f22-ab75-70e2be59e9ed`
- **source:** onboarding
- **slug:** `az-agricola-agritur-maso-pra-cavai-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** Località Maton, 1, 38071 Madice TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/az-agricola-agritur-maso-pra-cavai-bleggio-superiore
- **sito:** http://www.masopracavai.com/
- **Google Maps:** https://maps.google.com/?cid=5853599814832379437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/az-agricola-agritur-maso-pra-cavai-bleggio-superiore.it.html

### 29. B&B Cappeler
- **id:** `9ca38055-7865-459b-a02c-00d8823117c0`
- **source:** onboarding
- **slug:** `b-b-cappeler-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** Localita' Cappeler, 38079 Tione di Trento TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cappeler-bleggio-superiore
- **sito:** https://www.bbcappeler.it/
- **Google Maps:** https://maps.google.com/?cid=10311599587333632367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cappeler-bleggio-superiore.it.html

### 30. B&B Casa Gori
- **id:** `871dd887-ef8a-43f4-94f2-354170dd7702`
- **source:** onboarding
- **slug:** `b-b-casa-gori-bleggio-superiore`
- **città:** Bleggio Superiore
- **indirizzo:** Frazione Madice, 11, 38071 Madice TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-gori-bleggio-superiore
- **sito:** http://www.casa-gori.it/
- **Google Maps:** https://maps.google.com/?cid=10262823565941722694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-gori-bleggio-superiore.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

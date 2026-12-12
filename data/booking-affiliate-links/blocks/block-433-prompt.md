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

## Batch 433 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Eden Levico Terme
- **id:** `b9e7e98d-f560-4a78-8836-927407a0b15a`
- **source:** onboarding
- **slug:** `hotel-eden-levico-terme-levico-terme`
- **città:** Levico Terme
- **indirizzo:** Via Vittorio Emanuele, 14, 38056 Levico Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-levico-terme-levico-terme
- **sito:** http://www.eden-hotel.com/
- **Google Maps:** https://maps.google.com/?cid=15957566659712375971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-levico-terme-levico-terme.it.html

### 2. Hotel Garden Levico
- **id:** `f0038dd8-6d43-4bc4-bd3f-c5f6c0767bce`
- **source:** onboarding
- **slug:** `hotel-garden-levico-levico-terme`
- **città:** Levico Terme
- **indirizzo:** Via Vittorio Emanuele, 22, 38056 Levico Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garden-levico-levico-terme
- **sito:** https://hotelgardenlevico.it/
- **Google Maps:** https://maps.google.com/?cid=10728122375983964070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garden-levico-levico-terme.it.html

### 3. Hotel Sport
- **id:** `e91c094b-18ed-499d-bca8-e907a22a6b07`
- **source:** onboarding
- **slug:** `hotel-sport-levico-terme`
- **città:** Levico Terme
- **indirizzo:** Via Giovanni Segantini, 4, 38056 Levico Terme TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sport-levico-terme
- **sito:** http://www.hotelsport.it/
- **Google Maps:** https://maps.google.com/?cid=11187909480952329009&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sport-levico-terme.it.html

### 4. B&B Cherry en Rose
- **id:** `f0f41f1e-a5ab-480e-a42c-24741981df7a`
- **source:** onboarding
- **slug:** `b-b-cherry-en-rose-lezzeno`
- **città:** Lezzeno
- **indirizzo:** Località Cendraro Monte, 89, 22025 Lezzeno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cherry-en-rose-lezzeno
- **sito:** http://www.cherryenrose.com/
- **Google Maps:** https://maps.google.com/?cid=9175162347778726778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cherry-en-rose-lezzeno.it.html

### 5. B&B Nest On The Lake
- **id:** `9039806e-9ad2-4c08-8eea-c2558d677664`
- **source:** onboarding
- **slug:** `b-b-nest-on-the-lake-lezzeno`
- **città:** Lezzeno
- **indirizzo:** Località Sostra, 19/17, 22025 Lezzeno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nest-on-the-lake-lezzeno
- **sito:** http://www.nestonthelake.com/
- **Google Maps:** https://maps.google.com/?cid=74750768457852621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nest-on-the-lake-lezzeno.it.html

### 6. B&B Sosta Sul Lago
- **id:** `1d45bdfc-deb3-499f-b746-d320b2fbc7a8`
- **source:** onboarding
- **slug:** `b-b-sosta-sul-lago-lezzeno`
- **città:** Lezzeno
- **indirizzo:** Località Bagnana, 99, 22025 Lezzeno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sosta-sul-lago-lezzeno
- **sito:** http://www.sostasullago.it/
- **Google Maps:** https://maps.google.com/?cid=15961265536912464350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sosta-sul-lago-lezzeno.it.html

### 7. Crotto dei Pescatori
- **id:** `dc7c8cc9-595c-4337-b969-6f76b8de0857`
- **source:** onboarding
- **slug:** `crotto-dei-pescatori-lezzeno`
- **città:** Lezzeno
- **indirizzo:** Località Casate, 77, 22025 Lezzeno CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/crotto-dei-pescatori-lezzeno
- **sito:** http://www.crottodeipescatori.com/
- **Google Maps:** https://maps.google.com/?cid=14729611591936987922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/crotto-dei-pescatori-lezzeno.it.html

### 8. Antica Dimora San Girolamo
- **id:** `b7792f1f-e2c4-4fdd-9da2-6f314d41e56c`
- **source:** onboarding
- **slug:** `antica-dimora-san-girolamo-licata`
- **città:** Licata
- **indirizzo:** Via Piano S. Girolamo, 20, 92027 Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-san-girolamo-licata
- **sito:** http://www.dimorasangirolamo.it/
- **Google Maps:** https://maps.google.com/?cid=1593154436229105225&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-san-girolamo-licata.it.html

### 9. B&B Licata SottoLeStelle
- **id:** `eb18d903-7740-41ff-8ee8-15ba69ef70d7`
- **source:** onboarding
- **slug:** `b-b-licata-sottolestelle-licata`
- **città:** Licata
- **indirizzo:** Via Gaetano de pasquali, 16A, 92027 Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-licata-sottolestelle-licata
- **sito:** https://www.facebook.com/LicataSottoLeStelle/
- **Google Maps:** https://maps.google.com/?cid=8680676656165341033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-licata-sottolestelle-licata.it.html

### 10. Baia D'Oro Hotel
- **id:** `f1b0d676-30db-41e7-99ce-d3d5e38ff747`
- **source:** onboarding
- **slug:** `baia-d-oro-hotel-licata`
- **città:** Licata
- **indirizzo:** SS115, 92027 Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baia-d-oro-hotel-licata
- **sito:** https://www.baiadoro.net/
- **Google Maps:** https://maps.google.com/?cid=14284215946883909825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baia-d-oro-hotel-licata.it.html

### 11. Case Albergo Al Cortiletto
- **id:** `5c655397-799e-4092-9b26-ad9b986c52de`
- **source:** onboarding
- **slug:** `case-albergo-al-cortiletto-licata`
- **città:** Licata
- **indirizzo:** Via S. Maria, 46, 92027 Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/case-albergo-al-cortiletto-licata
- **sito:** http://licata.com.es/
- **Google Maps:** https://maps.google.com/?cid=14393195298461372914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/case-albergo-al-cortiletto-licata.it.html

### 12. Hotel Ristorante Pasticceria Sombrero Licata
- **id:** `1ba6e852-69d0-40cb-9eb4-0776f83a34d2`
- **source:** onboarding
- **slug:** `hotel-ristorante-pasticceria-sombrero-licata-butera`
- **città:** Licata
- **indirizzo:** SS115 c.da safarello, 92027 Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pasticceria-sombrero-licata-butera
- **sito:** https://www.hotelsombrero.it/web/
- **Google Maps:** https://maps.google.com/?cid=17415827253403410861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pasticceria-sombrero-licata-butera.it.html

### 13. Serenusa Resort
- **id:** `c32588b6-9990-4577-b34f-34e731b2f07d`
- **source:** onboarding
- **slug:** `serenusa-resort-butera`
- **città:** Licata
- **indirizzo:** SS115, 92027 Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/serenusa-resort-butera
- **sito:** https://www.bluserena.it/hotel-e-resort/serenusa-resort
- **Google Maps:** https://maps.google.com/?cid=10750553922082441904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/serenusa-resort-butera.it.html

### 14. Amecasa accoglienza diffusa
- **id:** `e688b015-7d00-49d8-ab64-1485c02e875d`
- **source:** onboarding
- **slug:** `amecasa-accoglienza-diffusa-buccheri`
- **città:** Licodia Eubea
- **indirizzo:** Corso Umberto I, 127, 95040 Licodia Eubea CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amecasa-accoglienza-diffusa-buccheri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14640549033554831445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amecasa-accoglienza-diffusa-buccheri.it.html

### 15. Loft
- **id:** `6cbadc3f-72b3-498b-b038-31c7f9dcf5a5`
- **source:** onboarding
- **slug:** `loft-francofonte`
- **città:** Licodia Eubea
- **indirizzo:** Via Gabriele D'Annunzio, 95040 Licodia Eubea CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/loft-francofonte
- **sito:** http://www.ilpaesino.it/
- **Google Maps:** https://maps.google.com/?cid=7406167255112186810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/loft-francofonte.it.html

### 16. B&B SIBI
- **id:** `b156cbc0-f0bb-48df-b9bf-899269fe4c3f`
- **source:** onboarding
- **slug:** `b-b-sibi-barni`
- **città:** Lierna
- **indirizzo:** Via Papa Giovanni XXIII, 16, 23827 Lierna LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sibi-barni
- **sito:** https://www.bbsibi.it/
- **Google Maps:** https://maps.google.com/?cid=3275917852301191694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sibi-barni.it.html

### 17. Hotel Adria
- **id:** `8c861d0a-2553-4529-8ac1-1cce5cea91e2`
- **source:** onboarding
- **slug:** `hotel-adria-lignano-sabbiadoro`
- **città:** Lignano Sabbiadoro
- **indirizzo:** Viale Centrale, 23, 33054 Lignano Sabbiadoro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adria-lignano-sabbiadoro
- **sito:** http://www.adrialignano.it/
- **Google Maps:** https://maps.google.com/?cid=4886459511796169572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adria-lignano-sabbiadoro.it.html

### 18. Hotel Ambra (FRONTE MARE)
- **id:** `4e08658a-3f2b-4dee-8eb7-dc2c74d11e76`
- **source:** onboarding
- **slug:** `hotel-ambra-fronte-mare-lignano-sabbiadoro`
- **città:** Lignano Sabbiadoro
- **indirizzo:** Lungomare Trieste, 124/A, 33054 Lignano Sabbiadoro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ambra-fronte-mare-lignano-sabbiadoro
- **sito:** https://www.hotelambralignano.com/
- **Google Maps:** https://maps.google.com/?cid=1468201758284931834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ambra-fronte-mare-lignano-sabbiadoro.it.html

### 19. Hotel Castiglione
- **id:** `57f9fdb7-1453-401a-a79d-f3d5c676d17c`
- **source:** onboarding
- **slug:** `hotel-castiglione-lignano-sabbiadoro`
- **città:** Lignano Sabbiadoro
- **indirizzo:** Lungomare Trieste, 126, 33054 Lignano Sabbiadoro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-castiglione-lignano-sabbiadoro
- **sito:** https://www.castiglionehotel.it/
- **Google Maps:** https://maps.google.com/?cid=11861225572544558229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-castiglione-lignano-sabbiadoro.it.html

### 20. Hotel Elvia
- **id:** `6701bb3e-ed6a-42f8-8a6a-2e93babe3474`
- **source:** onboarding
- **slug:** `hotel-elvia-lignano-sabbiadoro`
- **città:** Lignano Sabbiadoro
- **indirizzo:** Via Miramare, 2, 33054 Lignano Sabbiadoro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-elvia-lignano-sabbiadoro
- **sito:** http://www.hotelelvia.it/
- **Google Maps:** https://maps.google.com/?cid=14554217780145056511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-elvia-lignano-sabbiadoro.it.html

### 21. Hotel Italia Palace
- **id:** `7fc6ff1e-0d76-4c40-b977-b729097afa6a`
- **source:** onboarding
- **slug:** `hotel-italia-palace-lignano-sabbiadoro`
- **città:** Lignano Sabbiadoro
- **indirizzo:** Viale Italia, 7, 33054 Lignano Sabbiadoro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-palace-lignano-sabbiadoro
- **sito:** http://www.hotelitaliapalace.it/
- **Google Maps:** https://maps.google.com/?cid=4580872800735369420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-palace-lignano-sabbiadoro.it.html

### 22. Hotel Miramare
- **id:** `9ccaa9e5-d0ea-48f5-9d69-f01139660fc2`
- **source:** onboarding
- **slug:** `hotel-miramare-lignano-sabbiadoro`
- **città:** Lignano Sabbiadoro
- **indirizzo:** Via Aquileia, 49, 33054 Lignano Sabbiadoro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramare-lignano-sabbiadoro
- **sito:** http://www.miramare.com/
- **Google Maps:** https://maps.google.com/?cid=10621008177158213671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramare-lignano-sabbiadoro.it.html

### 23. Hotel Regina
- **id:** `fd05a7e0-defd-485d-8d79-a8d888141db8`
- **source:** onboarding
- **slug:** `hotel-regina-lignano-sabbiadoro`
- **città:** Lignano Sabbiadoro
- **indirizzo:** Via Lilienfeld, 4, 33054 Lignano Sabbiadoro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-regina-lignano-sabbiadoro
- **sito:** https://www.hotelreginalignano.it/
- **Google Maps:** https://maps.google.com/?cid=1975596881251579262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-regina-lignano-sabbiadoro.it.html

### 24. Hotel Villa Franca
- **id:** `f9807164-cebc-426b-8423-ba68f9f116c2`
- **source:** onboarding
- **slug:** `hotel-villa-franca-lignano-sabbiadoro`
- **città:** Lignano Sabbiadoro
- **indirizzo:** Lungomare Trieste, 118, 33054 Lignano Sabbiadoro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-franca-lignano-sabbiadoro
- **sito:** https://www.hotelvillafranca.it/
- **Google Maps:** https://maps.google.com/?cid=6228809128641156667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-franca-lignano-sabbiadoro.it.html

### 25. Pensione Imperia
- **id:** `89825011-ef90-4aeb-8e71-76c087abd6e6`
- **source:** onboarding
- **slug:** `pensione-imperia-lignano-sabbiadoro`
- **città:** Lignano Sabbiadoro
- **indirizzo:** Viale dei Platani, 80, 33054 Lignano Sabbiadoro UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-imperia-lignano-sabbiadoro
- **sito:** http://www.pensioneimperia.it/
- **Google Maps:** https://maps.google.com/?cid=11931657810731213036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-imperia-lignano-sabbiadoro.it.html

### 26. Ostello "Ou Crierel"
- **id:** `b8c09607-e7bc-48aa-b5a9-58b48de7b055`
- **source:** onboarding
- **slug:** `ostello-ou-crierel-lillianes`
- **città:** Lillianes
- **indirizzo:** Località Fey, 2, 11020 Lillianes AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-ou-crierel-lillianes
- **sito:** https://www.oucrierel.com/
- **Google Maps:** https://maps.google.com/?cid=5816463656550750720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-ou-crierel-lillianes.it.html

### 27. AS Hotel Limbiate Fiera
- **id:** `787d4485-c607-4cc1-b7d2-e8497cc587ae`
- **source:** onboarding
- **slug:** `as-hotel-limbiate-fiera-limbiate`
- **città:** Limbiate
- **indirizzo:** Corso Como, 52, 20812 Limbiate MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/as-hotel-limbiate-fiera-limbiate
- **sito:** http://www.ashotelimbiate.it/
- **Google Maps:** https://maps.google.com/?cid=12910744399280695160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/as-hotel-limbiate-fiera-limbiate.it.html

### 28. Agriturismo I 9 Filari
- **id:** `189d4a93-da10-4c05-ace3-a339b48f1f38`
- **source:** onboarding
- **slug:** `agriturismo-i-9-filari-limena`
- **città:** Limena
- **indirizzo:** Via Magarotto, 35, 35010 Limena PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-9-filari-limena
- **sito:** http://www.i9filari.it/
- **Google Maps:** https://maps.google.com/?cid=11634013776103357806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-9-filari-limena.it.html

### 29. Albergo Ristorante Edelweiss
- **id:** `88fe3433-6903-484a-a58a-3a7fc66688c1`
- **source:** onboarding
- **slug:** `albergo-ristorante-edelweiss-limone-piemonte`
- **città:** Limone Piemonte
- **indirizzo:** Frazione Panice Sottana, 10, 12015 Limone Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-edelweiss-limone-piemonte
- **sito:** http://www.edelweisslimone.it/
- **Google Maps:** https://maps.google.com/?cid=11995944251337507211&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-edelweiss-limone-piemonte.it.html

### 30. Fiocco Di Neve Relais & Spa 5L
- **id:** `117ae341-b35e-4526-b359-2a625d0e44f1`
- **source:** onboarding
- **slug:** `fiocco-di-neve-relais-spa-5l-limone-piemonte`
- **città:** Limone Piemonte
- **indirizzo:** Via Roma, 2/C, 12015 Limone Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fiocco-di-neve-relais-spa-5l-limone-piemonte
- **sito:** http://www.fioccodineverelais.com/
- **Google Maps:** https://maps.google.com/?cid=2750407249088839846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fiocco-di-neve-relais-spa-5l-limone-piemonte.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 482 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Romeo Hotel Napoli
- **id:** `015b627f-2b16-4c37-92bd-f4132ec49ad1`
- **source:** onboarding
- **slug:** `romeo-hotel-napoli-napoli`
- **città:** Napoli
- **indirizzo:** Via Cristoforo Colombo 45, 80133 Napoli (NA), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/romeo-hotel-napoli-napoli
- **sito:** https://www.romeohotels.com/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Romeo%20Hotel%20Napoli%20Via%20Cristoforo%20Colombo%2045%2C%2080133%20Napoli%20(NA)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/romeo-hotel-napoli-napoli.it.html

### 2. Royal Art House H. Duomo, Napoli Centro
- **id:** `75e3fba0-17e6-42d0-809a-4bf520cf6825`
- **source:** onboarding
- **slug:** `royal-art-house-h-duomo-napoli-centro-napoli`
- **città:** Napoli
- **indirizzo:** C.so Umberto I, 311, 80138 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/royal-art-house-h-duomo-napoli-centro-napoli
- **sito:** http://www.clapagroup.it/
- **Google Maps:** https://maps.google.com/?cid=10602812817154583137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/royal-art-house-h-duomo-napoli-centro-napoli.it.html

### 3. SAVIOR DELUXE ROOMS
- **id:** `90069d06-f08c-4d10-99e2-0276898fbfe0`
- **source:** onboarding
- **slug:** `savior-deluxe-rooms-napoli`
- **città:** Napoli
- **indirizzo:** Via Umberto Zanotti Bianco, 3, 80144 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/savior-deluxe-rooms-napoli
- **sito:** https://saviordeluxerooms.it/
- **Google Maps:** https://maps.google.com/?cid=6973325405184070004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/savior-deluxe-rooms-napoli.it.html

### 4. Smart Hotel Napoli
- **id:** `564f1acd-22e7-49e4-863c-6fd0af1c34b9`
- **source:** onboarding
- **slug:** `smart-hotel-napoli-napoli`
- **città:** Napoli
- **indirizzo:** Stazione Marittima, Molo Angioino, 80133 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/smart-hotel-napoli-napoli
- **sito:** http://www.smarthotelnapoli.com/
- **Google Maps:** https://maps.google.com/?cid=8373207725476834014&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/smart-hotel-napoli-napoli.it.html

### 5. Sole Luxury Bed and Breakfast
- **id:** `c7a1ab9c-a01a-45ec-8f89-12c68ede54e8`
- **source:** onboarding
- **slug:** `sole-luxury-bed-and-breakfast-napoli`
- **città:** Napoli
- **indirizzo:** C.so Umberto I, 74, 80133 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sole-luxury-bed-and-breakfast-napoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4230606272227877943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sole-luxury-bed-and-breakfast-napoli.it.html

### 6. Tenuta Don Alfonso
- **id:** `44ecd090-39e9-4652-8626-bacb1ee90eb5`
- **source:** onboarding
- **slug:** `tenuta-don-alfonso-aversa`
- **città:** Napoli
- **indirizzo:** Via Giovanni Antonio Campano, 65, 80145 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-don-alfonso-aversa
- **sito:** https://tenutadonalfonso.com/
- **Google Maps:** https://maps.google.com/?cid=17234595148342482806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-don-alfonso-aversa.it.html

### 7. Tenuta Monte Sant'Angelo
- **id:** `91556e5a-743e-4b80-9988-22e22a0a716b`
- **source:** onboarding
- **slug:** `tenuta-monte-sant-angelo-napoli`
- **città:** Napoli
- **indirizzo:** Via Ventilabro, 67, 80126 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-monte-sant-angelo-napoli
- **sito:** http://www.tenutamontesantangelo.it/
- **Google Maps:** https://maps.google.com/?cid=7694572539265669365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-monte-sant-angelo-napoli.it.html

### 8. U259 B&b
- **id:** `376a086a-44bd-418e-a2a0-f47e7ae86ff4`
- **source:** onboarding
- **slug:** `u259-b-b-napoli`
- **città:** Napoli
- **indirizzo:** C.so Umberto I, 259, 80138 Napoli NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/u259-b-b-napoli
- **sito:** https://u259.it/
- **Google Maps:** https://maps.google.com/?cid=6145979491126780654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/u259-b-b-napoli.it.html

### 9. Vama House
- **id:** `6a1a7066-9df6-44f9-bdf4-354b11cdd303`
- **source:** onboarding
- **slug:** `vama-house-napoli`
- **città:** Napoli
- **indirizzo:** Traversa II di Corso Secondigliano, 80144 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vama-house-napoli
- **sito:** https://directystay.eu/vama-house-napoli-italy
- **Google Maps:** https://maps.google.com/?cid=7514182047150472750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vama-house-napoli.it.html

### 10. Villa Chianese
- **id:** `aa575c3e-ac1e-4a11-89d6-672db342fe19`
- **source:** onboarding
- **slug:** `villa-chianese-napoli`
- **città:** Napoli
- **indirizzo:** Via XX Settembre, 24, 80145 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-chianese-napoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5257378870235980218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-chianese-napoli.it.html

### 11. Zia Bi Bed & Breakfast
- **id:** `0b819e9c-f717-429a-9e31-d1026e22be50`
- **source:** onboarding
- **slug:** `zia-bi-bed-breakfast-napoli`
- **città:** Napoli
- **indirizzo:** Via Ponti Rossi, 113, 80141 Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zia-bi-bed-breakfast-napoli
- **sito:** http://www.ziabi.it/
- **Google Maps:** https://maps.google.com/?cid=4786455373970574633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zia-bi-bed-breakfast-napoli.it.html

### 12. S'Ommu Ezza
- **id:** `7898426f-0161-4a19-9b38-8c6094338c69`
- **source:** onboarding
- **slug:** `s-ommu-ezza-narbolia`
- **città:** Narbolia
- **indirizzo:** Via Vittorio Emanuele III, 31, 09070 Narbolia OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/s-ommu-ezza-narbolia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16381673469705558725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/s-ommu-ezza-narbolia.it.html

### 13. AFFITTACAMERE B&B NONNA ANITA
- **id:** `a2c84198-4ea0-4c82-89c8-e31d03b02978`
- **source:** onboarding
- **slug:** `affittacamere-b-b-nonna-anita-narni`
- **città:** Narni
- **indirizzo:** Via Tuderte, 467, 05035 Narni TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-b-b-nonna-anita-narni
- **sito:** https://www.bebnonnaanita.com/
- **Google Maps:** https://maps.google.com/?cid=8427799491061409843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-b-b-nonna-anita-narni.it.html

### 14. Agriturismo Il Collicello
- **id:** `d4fed7d0-06cf-498a-a64f-a1fa86a9a61d`
- **source:** onboarding
- **slug:** `agriturismo-il-collicello-narni`
- **città:** Narni
- **indirizzo:** Strada di Calledro, 1/A, 05035 Narni TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-collicello-narni
- **sito:** http://www.ilcollicello.com/
- **Google Maps:** https://maps.google.com/?cid=8651639062372258367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-collicello-narni.it.html

### 15. Agriturismo Isola Verde
- **id:** `493b7703-2754-413b-99f1-fbc7360f49f5`
- **source:** onboarding
- **slug:** `agriturismo-isola-verde-narni`
- **città:** Narni
- **indirizzo:** Strada Narni Sant'Urbano, 89, 05035 Narni TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-isola-verde-narni
- **sito:** http://www.isolaverdenarni.com/
- **Google Maps:** https://maps.google.com/?cid=15451900690342244532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-isola-verde-narni.it.html

### 16. Agriturismo La Nocciolaia
- **id:** `080df558-fec3-4d6c-a8a7-16cf217dda3a`
- **source:** onboarding
- **slug:** `agriturismo-la-nocciolaia-narni`
- **città:** Narni
- **indirizzo:** Strada di Montini, 3, 05035 Narni TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-nocciolaia-narni
- **sito:** https://instagram.com/agriturismo_in_narni?igshid=MzNlNGNkZWQ4Mg==
- **Google Maps:** https://maps.google.com/?cid=17831806861124187070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-nocciolaia-narni.it.html

### 17. Albergo e Appartamenti Le Stanze del Giglio
- **id:** `842f5b25-792e-4c26-a423-b24735d92196`
- **source:** onboarding
- **slug:** `albergo-e-appartamenti-le-stanze-del-giglio-narni`
- **città:** Narni
- **indirizzo:** Via del Campanile, 2, 05035 Narni TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-e-appartamenti-le-stanze-del-giglio-narni
- **sito:** http://www.lestanzedelgiglio.it/
- **Google Maps:** https://maps.google.com/?cid=13539695232754211029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-e-appartamenti-le-stanze-del-giglio-narni.it.html

### 18. Casa Del Sole
- **id:** `019d280f-950e-4788-9024-4e9bb76086e6`
- **source:** onboarding
- **slug:** `casa-del-sole-narni`
- **città:** Narni
- **indirizzo:** Via Tiberina, 72, 05035 Narni TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-sole-narni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14421536262623344533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-sole-narni.it.html

### 19. Casale Malva
- **id:** `7dd2e12f-e33c-46d0-8d1c-7143e45aeafe`
- **source:** onboarding
- **slug:** `casale-malva-narni`
- **città:** Narni
- **indirizzo:** Strada dei Termini, 7, 05035 Narni TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-malva-narni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2598467791689655163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-malva-narni.it.html

### 20. Hotel Fina
- **id:** `55a23505-e3bf-4d31-aaea-29a52ab39f2c`
- **source:** onboarding
- **slug:** `hotel-fina-narni`
- **città:** Narni
- **indirizzo:** Via Tuderte, 419, 05035 Narni TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fina-narni
- **sito:** http://www.hotelfina.it/
- **Google Maps:** https://maps.google.com/?cid=7681175688127911737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fina-narni.it.html

### 21. Stella del Rio
- **id:** `6464e6c4-ba8b-4d05-8a12-703f44d6a462`
- **source:** onboarding
- **slug:** `stella-del-rio-naro`
- **città:** Naro
- **indirizzo:** Contrada Fontana di Rose, 92028 Naro AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stella-del-rio-naro
- **sito:** https://www.stelladelrio.it/
- **Google Maps:** https://maps.google.com/?cid=15912598863059658189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stella-del-rio-naro.it.html

### 22. B&B Amò le Langhe
- **id:** `4ef16aaa-10cf-4f55-97f1-69baf24ebb84`
- **source:** onboarding
- **slug:** `b-b-amo-le-langhe-narzole`
- **città:** Narzole
- **indirizzo:** Frazione Lucchi, 58, 12068 Narzole CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-amo-le-langhe-narzole
- **sito:** https://amolelanghe.com/
- **Google Maps:** https://maps.google.com/?cid=912416968847485735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-amo-le-langhe-narzole.it.html

### 23. Cortile Gancia Sweet House
- **id:** `5d92cd60-cc21-4732-894f-86dc4f1d7776`
- **source:** onboarding
- **slug:** `cortile-gancia-sweet-house-narzole`
- **città:** Narzole
- **indirizzo:** Via Pace, 25, 12068 Narzole CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cortile-gancia-sweet-house-narzole
- **sito:** https://www.cortilegancia.it/
- **Google Maps:** https://maps.google.com/?cid=847571167315878387&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cortile-gancia-sweet-house-narzole.it.html

### 24. La Cascina di Villa Due
- **id:** `8d4b38eb-e784-4725-ad8f-d7d17f21b2fd`
- **source:** onboarding
- **slug:** `la-cascina-di-villa-due-narzole`
- **città:** Narzole
- **indirizzo:** Strada Fondovalle, 16, 12068 Narzole CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cascina-di-villa-due-narzole
- **sito:** https://www.cascinadivilladue.it/index.php/it/
- **Google Maps:** https://maps.google.com/?cid=4569229040950273223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cascina-di-villa-due-narzole.it.html

### 25. Agriturismo Dai Marchesin
- **id:** `94bf349d-3dbe-4c67-822c-8f7a1d9e1cbc`
- **source:** onboarding
- **slug:** `agriturismo-dai-marchesin-alto`
- **città:** Nasino
- **indirizzo:** Via Roma, 21, 17030 Nasino SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dai-marchesin-alto
- **sito:** http://www.frantoiogarello.it/agriturismo/
- **Google Maps:** https://maps.google.com/?cid=14604592740759155161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dai-marchesin-alto.it.html

### 26. I TRE LADRONI
- **id:** `d465783c-2a63-4789-a20a-e3b400ab356b`
- **source:** onboarding
- **slug:** `i-tre-ladroni-alto`
- **città:** Nasino
- **indirizzo:** Via Roma, 22, 17030 Nasino SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-tre-ladroni-alto
- **sito:** https://vacationinspect.com/i-tre-ladroni-italy
- **Google Maps:** https://maps.google.com/?cid=2992131502648154080&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-tre-ladroni-alto.it.html

### 27. Lo Sporting
- **id:** `036e18ca-5323-42d3-9eef-6cb6dafc607a`
- **source:** onboarding
- **slug:** `lo-sporting-aquila-d-arroscia`
- **città:** Nasino
- **indirizzo:** Via Matteotti, 15, frazione Perati, 17030 Nasino SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-sporting-aquila-d-arroscia
- **sito:** http://www.bblosporting.it/
- **Google Maps:** https://maps.google.com/?cid=11749379038022438501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-sporting-aquila-d-arroscia.it.html

### 28. NonnAmelia
- **id:** `c95334d6-a498-443c-94a8-02a6ec85a830`
- **source:** onboarding
- **slug:** `nonnamelia-alto`
- **città:** Nasino
- **indirizzo:** Via Libertà, 2/b, 17030 Nasino SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nonnamelia-alto
- **sito:** https://www.agriturismononnamelia.it/it/
- **Google Maps:** https://maps.google.com/?cid=6098107456741630881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nonnamelia-alto.it.html

### 29. Agriturismo Fattoria San Pio
- **id:** `0ad35291-b774-46ca-8adf-62d7c346ebd1`
- **source:** onboarding
- **slug:** `agriturismo-fattoria-san-pio-naso`
- **città:** Naso
- **indirizzo:** Contrada Rocca San Pietro, 98074 Naso ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fattoria-san-pio-naso
- **sito:** https://fattoriasanpio.it/
- **Google Maps:** https://maps.google.com/?cid=12708415010653016854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fattoria-san-pio-naso.it.html

### 30. B&B Gàttina
- **id:** `3ce1ac37-5450-417a-a1ed-1926dfd8362b`
- **source:** onboarding
- **slug:** `b-b-gattina-naso`
- **città:** Naso
- **indirizzo:** Contrada Gàttina, 11/a, 98074 Naso ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gattina-naso
- **sito:** https://www.bbgattina.it/
- **Google Maps:** https://maps.google.com/?cid=7428620091761637363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gattina-naso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

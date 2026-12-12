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

## Batch 036 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Parco Fola
- **id:** `24dcada5-12f1-482c-8c7a-a563a7203504`
- **source:** onboarding
- **slug:** `hotel-parco-fola-albinea`
- **città:** Albinea
- **indirizzo:** Via Giuseppe Garibaldi, 17, 42020 Albinea RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parco-fola-albinea
- **sito:** http://www.hotelparcofola.it/
- **Google Maps:** https://maps.google.com/?cid=5593671613754676848&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parco-fola-albinea.it.html

### 2. La Maison Deux
- **id:** `100b4bd9-9ba1-4e26-a0dd-7ed85fc3d3af`
- **source:** onboarding
- **slug:** `la-maison-deux-albinea`
- **città:** Albinea
- **indirizzo:** Via G. Matteotti, 2, 42020 Albinea RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-maison-deux-albinea
- **sito:** http://www.lamaisondeux.it/
- **Google Maps:** https://maps.google.com/?cid=1547116438029068527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-maison-deux-albinea.it.html

### 3. VERDENOCE Agriturismo
- **id:** `df8fa109-1003-44fc-9b1a-fd88bc2c0395`
- **source:** onboarding
- **slug:** `verdenoce-agriturismo-albinea`
- **città:** Albinea
- **indirizzo:** Via Venturi, 9, 42020 Albinea RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/verdenoce-agriturismo-albinea
- **sito:** http://www.verdenoce.com/
- **Google Maps:** https://maps.google.com/?cid=7894952156050019611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/verdenoce-agriturismo-albinea.it.html

### 4. Albergo ristorante - Valle D' Oro
- **id:** `11aa0d85-a14d-407b-b488-34b61291acaa`
- **source:** onboarding
- **slug:** `albergo-ristorante-valle-d-oro-albino`
- **città:** Albino
- **indirizzo:** Via Provinciale, 68, 24021 Albino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-valle-d-oro-albino
- **sito:** https://albergoristorantevalledoro.it/
- **Google Maps:** https://maps.google.com/?cid=11594661019024415379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-valle-d-oro-albino.it.html

### 5. B&B Casa Dolce Casa
- **id:** `7276fc95-75df-4d53-b1d0-0467f5006a4f`
- **source:** onboarding
- **slug:** `b-b-casa-dolce-casa-albino`
- **città:** Albino
- **indirizzo:** Via Grimoldo, 222, 24013 Oltre il Colle BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-dolce-casa-albino
- **sito:** https://www.bebcasadolcecasa.eu/
- **Google Maps:** https://maps.google.com/?cid=15067848408367614603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-dolce-casa-albino.it.html

### 6. B&B Casaviva
- **id:** `4c305311-fc16-4e3a-b1e8-2d5b14fbcdae`
- **source:** onboarding
- **slug:** `b-b-casaviva-albino`
- **città:** Albino
- **indirizzo:** Via Provinciale, 41, 24021 Albino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casaviva-albino
- **sito:** http://www.casavivabeb.it/
- **Google Maps:** https://maps.google.com/?cid=3241884278464645535&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casaviva-albino.it.html

### 7. Bergamo BnB
- **id:** `7ce0e3f9-76c4-4e69-9eea-994bc4344ecf`
- **source:** onboarding
- **slug:** `bergamo-bnb-albino`
- **città:** Albino
- **indirizzo:** Via Pradelli, 14, 24020 Villa di Serio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bergamo-bnb-albino
- **sito:** https://www.bergamobnb.it/
- **Google Maps:** https://maps.google.com/?cid=14983643322535002584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bergamo-bnb-albino.it.html

### 8. Cà di Bonecc
- **id:** `57070573-3b4c-401e-8bef-cb56272cd457`
- **source:** onboarding
- **slug:** `ca-di-bonecc-albino`
- **città:** Albino
- **indirizzo:** Via Piazzo, 1 C, 24021 Albino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-di-bonecc-albino
- **sito:** https://cadibonecc.myportfolio.com/home
- **Google Maps:** https://maps.google.com/?cid=9812548350726064129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-di-bonecc-albino.it.html

### 9. Casa vacanze Nonna ITA
- **id:** `1e5fb217-b350-4815-b2ad-574f02fc8be6`
- **source:** onboarding
- **slug:** `casa-vacanze-nonna-ita-albino`
- **città:** Albino
- **indirizzo:** Via Loverini, 6, 24021 Albino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-nonna-ita-albino
- **sito:** https://www.nonnaita.it/
- **Google Maps:** https://maps.google.com/?cid=16867651094838048966&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-nonna-ita-albino.it.html

### 10. Hotel
- **id:** `b21aeea6-a83d-4c44-8f3a-ce61ae230919`
- **source:** onboarding
- **slug:** `hotel-albino`
- **città:** Albino
- **indirizzo:** Via Ripa, 12, 24021 Albino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15455474315084598152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albino.it.html

### 11. La Ripa Boutique Hotel
- **id:** `5f39baa7-da73-4587-98e6-6ff9f5bdb4ed`
- **source:** onboarding
- **slug:** `la-ripa-boutique-hotel-albino`
- **città:** Albino
- **indirizzo:** Via Ripa, 8, 24021 Albino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ripa-boutique-hotel-albino
- **sito:** http://www.la-ripa.it/
- **Google Maps:** https://maps.google.com/?cid=3732183408158156286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ripa-boutique-hotel-albino.it.html

### 12. Montecura Accoglienza e Ospitalità
- **id:** `d2851798-2d79-4958-b7ac-1bfa1b61ea7e`
- **source:** onboarding
- **slug:** `montecura-accoglienza-e-ospitalita-albino`
- **città:** Albino
- **indirizzo:** Via Monte Cura, 6, 24021 Albino BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/montecura-accoglienza-e-ospitalita-albino
- **sito:** http://www.montecura.it/
- **Google Maps:** https://maps.google.com/?cid=11724860994104096696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/montecura-accoglienza-e-ospitalita-albino.it.html

### 13. B&B Villa Verde Uggiate
- **id:** `8e4abefb-aa22-4d4e-a392-9ebbe7a5eb5c`
- **source:** onboarding
- **slug:** `b-b-villa-verde-uggiate-albiolo`
- **città:** Albiolo
- **indirizzo:** Via Mulini, 40, 22029 Mulini CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-verde-uggiate-albiolo
- **sito:** https://villa-verde-bed-and-breakfast.italypassion.top/
- **Google Maps:** https://maps.google.com/?cid=7743559834473018740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-verde-uggiate-albiolo.it.html

### 14. Bar Ristorante Gonzaga Hotel
- **id:** `7d68a2cc-ef3b-47a8-9d47-0058959382d0`
- **source:** onboarding
- **slug:** `bar-ristorante-gonzaga-hotel-albiolo`
- **città:** Albiolo
- **indirizzo:** Via dei Biancospini, 2, 21050 Gaggiolo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bar-ristorante-gonzaga-hotel-albiolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16526698155188931813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bar-ristorante-gonzaga-hotel-albiolo.it.html

### 15. Il Faggio Rosso
- **id:** `76e15f7c-a43d-411a-a1ef-93d342ee49a1`
- **source:** onboarding
- **slug:** `il-faggio-rosso-albiolo`
- **città:** Albiolo
- **indirizzo:** Via Camillo Benso Conte di Cavour, 21B, 22070 Albiolo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-faggio-rosso-albiolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3035354449249887468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-faggio-rosso-albiolo.it.html

### 16. Impero Hotel
- **id:** `c1c534e5-34f0-4345-bd8a-5dd7633c4f17`
- **source:** onboarding
- **slug:** `impero-hotel-albiolo`
- **città:** Albiolo
- **indirizzo:** Via dei Bucaneve, 1, 21050 Gaggiolo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/impero-hotel-albiolo
- **sito:** https://imperohotel.it/
- **Google Maps:** https://maps.google.com/?cid=6057431401095220376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/impero-hotel-albiolo.it.html

### 17. Mamma Mia B&B
- **id:** `cf504d14-4c0f-4ad6-9bec-ad9762ba48bd`
- **source:** onboarding
- **slug:** `mamma-mia-b-b-albiolo`
- **città:** Albiolo
- **indirizzo:** Via Roma, 28, 22020 Gaggino CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mamma-mia-b-b-albiolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13680012563727295102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mamma-mia-b-b-albiolo.it.html

### 18. Albergo Blue Fish
- **id:** `179203ca-5347-4245-bf36-cc0eb4d69eb4`
- **source:** onboarding
- **slug:** `albergo-blue-fish-albisola-superiore`
- **città:** Albisola Superiore
- **indirizzo:** Corso Filippo Ferrari, 152, 17013 Albisola Superiore SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-blue-fish-albisola-superiore
- **sito:** https://hotelbluefish.com/hotel/
- **Google Maps:** https://maps.google.com/?cid=13859629581111584611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-blue-fish-albisola-superiore.it.html

### 19. Albisola Bed&Breakfast anche per lavoratori | Casa Vacanze | B&B Albisola (SAVONA)
- **id:** `ec4f6b66-0471-4568-bbb5-16352a65beb7`
- **source:** onboarding
- **slug:** `albisola-bed-breakfast-anche-per-lavoratori-casa-albisola-superiore`
- **città:** Albisola Superiore
- **indirizzo:** Corso Italia, 3, 17013 Albisola Superiore SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albisola-bed-breakfast-anche-per-lavoratori-casa-albisola-superiore
- **sito:** http://albisola-superiore.com.es/
- **Google Maps:** https://maps.google.com/?cid=10034516097213368321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albisola-bed-breakfast-anche-per-lavoratori-casa-albisola-superiore.it.html

### 20. Antica Dimora Rooms
- **id:** `7cf8abc1-d0c7-45a0-83a5-c216a80c9d49`
- **source:** onboarding
- **slug:** `antica-dimora-rooms-albisola-superiore`
- **città:** Albisola Superiore
- **indirizzo:** Via della Rovere, 13, 17013 Albisola Superiore SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-rooms-albisola-superiore
- **sito:** https://completedstay.com/antica-dimora-rooms-albisola-superiore/
- **Google Maps:** https://maps.google.com/?cid=11513508302663849589&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-rooms-albisola-superiore.it.html

### 21. B&B Capo Torre Resort & SPA
- **id:** `588a8ac8-dcf3-4f0d-9da8-426c574997ea`
- **source:** onboarding
- **slug:** `b-b-capo-torre-resort-spa-albisola-superiore`
- **città:** Albisola Superiore
- **indirizzo:** Via Torre del Capo, 42, 17013 Albisola Superiore SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-capo-torre-resort-spa-albisola-superiore
- **sito:** http://www.capotorreresort.it/
- **Google Maps:** https://maps.google.com/?cid=5943675090546628665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-capo-torre-resort-spa-albisola-superiore.it.html

### 22. Cà du Praettu
- **id:** `22ee5260-e071-4d6e-a620-932ca503ddda`
- **source:** onboarding
- **slug:** `ca-du-praettu-albisola-superiore`
- **città:** Albisola Superiore
- **indirizzo:** Via alla Maddalena, 13, 17013 Ellera SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-du-praettu-albisola-superiore
- **sito:** https://cadupraettu.com/
- **Google Maps:** https://maps.google.com/?cid=16749048295764344783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-du-praettu-albisola-superiore.it.html

### 23. Campeggio Parco Vacanze Anita
- **id:** `dfc35487-3964-43de-8d66-5dda79cab269`
- **source:** onboarding
- **slug:** `campeggio-parco-vacanze-anita-albisola-superiore`
- **città:** Albisola Superiore
- **indirizzo:** Corso Filippo Ferrari, 206, 17011 Albisola Superiore SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campeggio-parco-vacanze-anita-albisola-superiore
- **sito:** http://www.parcoperlevacanzeanita.com/
- **Google Maps:** https://maps.google.com/?cid=1893199081052246505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campeggio-parco-vacanze-anita-albisola-superiore.it.html

### 24. Hotel Ristorante Onda Azzurra
- **id:** `e5fb2d4b-0f80-4635-811a-8510ba402a25`
- **source:** onboarding
- **slug:** `hotel-ristorante-onda-azzurra-albisola-superiore`
- **città:** Albisola Superiore
- **indirizzo:** Via Cesare Battisti, 8, 17013 Albisola Superiore SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-onda-azzurra-albisola-superiore
- **sito:** http://www.hotelondaazzurra.it/
- **Google Maps:** https://maps.google.com/?cid=2386678880351060614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-onda-azzurra-albisola-superiore.it.html

### 25. Hotel San Giorgio
- **id:** `4d374082-b4f7-49d8-942a-5cb6ddbe92fb`
- **source:** onboarding
- **slug:** `hotel-san-giorgio-albisola-superiore`
- **città:** Albisola Superiore
- **indirizzo:** Corso Giuseppe Mazzini, 24, 17013 Albisola Superiore SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giorgio-albisola-superiore
- **sito:** https://www.hotelsangiorgio.eu/
- **Google Maps:** https://maps.google.com/?cid=3433568070260190394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giorgio-albisola-superiore.it.html

### 26. House Las Sardinas
- **id:** `5a21adb8-ff50-4440-bb07-c179d06d5147`
- **source:** onboarding
- **slug:** `house-las-sardinas-albisola-superiore`
- **città:** Albisola Superiore
- **indirizzo:** Via Emilia, 18, 17013 Albisola Superiore SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/house-las-sardinas-albisola-superiore
- **sito:** https://www.booking.com/hotel/it/house-las-sardinas.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=16266038833057073231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/house-las-sardinas-albisola-superiore.it.html

### 27. Park Hotel
- **id:** `d61c1e89-021a-4f6d-81b7-ce87c4ce8c68`
- **source:** onboarding
- **slug:** `park-hotel-albisola-superiore`
- **città:** Albisola Superiore
- **indirizzo:** Via Alba Docilia, 3, 17013 Albisola Superiore SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-albisola-superiore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7465109395368676691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-albisola-superiore.it.html

### 28. Riobasco Guesthouse
- **id:** `7664bc52-709d-438a-afe6-75fab5e271a5`
- **source:** onboarding
- **slug:** `riobasco-guesthouse-albisola-superiore`
- **città:** Albisola Superiore
- **indirizzo:** Via della Rovere, 102, 17013 Albisola Superiore SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riobasco-guesthouse-albisola-superiore
- **sito:** https://www.riobasco.com/
- **Google Maps:** https://maps.google.com/?cid=9322405857306318714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riobasco-guesthouse-albisola-superiore.it.html

### 29. Albergo Belvedere
- **id:** `fc667626-157a-40d3-a517-ef7386d442b9`
- **source:** onboarding
- **slug:** `albergo-belvedere-albissola-marina`
- **città:** Albissola Marina
- **indirizzo:** Via F. Gentile, 62, 17012 Albissola Marina SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-belvedere-albissola-marina
- **sito:** http://www.belvederealbissola.it/
- **Google Maps:** https://maps.google.com/?cid=3973004020728542879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-belvedere-albissola-marina.it.html

### 30. Camera Asia
- **id:** `d4db39cd-acbe-4fe7-9b41-af237da7544d`
- **source:** onboarding
- **slug:** `camera-asia-albissola-marina`
- **città:** Albissola Marina
- **indirizzo:** Via Poggio dell'Orizzonte, 63, 17012 Albissola Marina SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camera-asia-albissola-marina
- **sito:** https://www.booking.com/hotel/it/camera-asia.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=4637672714664618236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camera-asia-albissola-marina.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

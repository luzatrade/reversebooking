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

## Batch 245 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. STANZA D'ARTISTA CALCATA
- **id:** `ea767a81-f8b7-4833-9b0c-b63380fa7100`
- **source:** onboarding
- **slug:** `stanza-d-artista-calcata-calcata`
- **città:** Calcata
- **indirizzo:** P.zza Roma, 8/piano terra, 01030 Calcata Vecchia VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stanza-d-artista-calcata-calcata
- **sito:** https://samanthastraveltips.com/stanza-d-39-artista-calcata-italy
- **Google Maps:** https://maps.google.com/?cid=4034844695853102488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stanza-d-artista-calcata-calcata.it.html

### 2. A un passo dal lago
- **id:** `24a7010a-537a-46f2-920f-055e212cdbfb`
- **source:** onboarding
- **slug:** `a-un-passo-dal-lago-calceranica-al-lago`
- **città:** Calceranica al Lago
- **indirizzo:** CIN IT022034C1D76JFWPK - CIR 17476, Via Andanta, 12, 38052 Caldonazzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-un-passo-dal-lago-calceranica-al-lago
- **sito:** https://www.aunpassodallago.com/
- **Google Maps:** https://maps.google.com/?cid=13951840135849108058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-un-passo-dal-lago-calceranica-al-lago.it.html

### 3. agriturismo la barberina
- **id:** `510952ac-0bb1-4eee-b2af-f52a6b0885df`
- **source:** onboarding
- **slug:** `agriturismo-la-barberina-calceranica-al-lago`
- **città:** Calceranica al Lago
- **indirizzo:** Piazza Sugarina, 8, 38050 Calceranica al Lago TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-barberina-calceranica-al-lago
- **sito:** https://labarberina.it/
- **Google Maps:** https://maps.google.com/?cid=9708069706628207832&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-barberina-calceranica-al-lago.it.html

### 4. Agriturismo Verdecrudo
- **id:** `702fe889-a8a2-43ec-8689-a39d66c71f7e`
- **source:** onboarding
- **slug:** `agriturismo-verdecrudo-calceranica-al-lago`
- **città:** Calceranica al Lago
- **indirizzo:** località Maso Murari, 1, 38050 Calceranica al Lago TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-verdecrudo-calceranica-al-lago
- **sito:** http://verdecrudo.it/
- **Google Maps:** https://maps.google.com/?cid=11775688169362026872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-verdecrudo-calceranica-al-lago.it.html

### 5. Albergo Micamada
- **id:** `b7a4986f-fd3f-4d2c-a61e-b1e8cc281dd0`
- **source:** onboarding
- **slug:** `albergo-micamada-calceranica-al-lago`
- **città:** Calceranica al Lago
- **indirizzo:** Via S. Pietro, 3, 38050 Calceranica al Lago TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-micamada-calceranica-al-lago
- **sito:** https://hotelmicamada.it/
- **Google Maps:** https://maps.google.com/?cid=14392937091328152574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-micamada-calceranica-al-lago.it.html

### 6. Alla Pieve
- **id:** `c8f4dcde-5c80-4a25-a3cd-239ee0602f0f`
- **source:** onboarding
- **slug:** `alla-pieve-calceranica-al-lago`
- **città:** Calceranica al Lago
- **indirizzo:** Via don Enrico Angeli, 38, 38050 Calceranica al Lago TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-pieve-calceranica-al-lago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9663485507217483623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-pieve-calceranica-al-lago.it.html

### 7. B&B Casa sul Lago
- **id:** `da8e47ba-8165-4c61-b8ef-deb4e38070d4`
- **source:** onboarding
- **slug:** `b-b-casa-sul-lago-calceranica-al-lago`
- **città:** Calceranica al Lago
- **indirizzo:** Via Lungo Lago, 42, 38050 Calceranica al Lago TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-sul-lago-calceranica-al-lago
- **sito:** http://www.bebcasasullago.it/
- **Google Maps:** https://maps.google.com/?cid=12272840929209745322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-sul-lago-calceranica-al-lago.it.html

### 8. Energy Hotel
- **id:** `1656f08d-4681-4eeb-9d1b-9648e58d2bef`
- **source:** onboarding
- **slug:** `energy-hotel-calceranica-al-lago`
- **città:** Calceranica al Lago
- **indirizzo:** Corso Alpini, 1, 38050 Calceranica al Lago TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/energy-hotel-calceranica-al-lago
- **sito:** http://www.energyhotel.it/
- **Google Maps:** https://maps.google.com/?cid=16601294509429317114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/energy-hotel-calceranica-al-lago.it.html

### 9. Hotel Dolomiti
- **id:** `8aef71e4-c741-45c7-9ec6-0b64af184d60`
- **source:** onboarding
- **slug:** `hotel-dolomiti-calceranica-al-lago-2`
- **città:** Calceranica al Lago
- **indirizzo:** Via Vicenza, 37, 38049 Vattaro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dolomiti-calceranica-al-lago-2
- **sito:** https://www.hoteldolomiti.eu/
- **Google Maps:** https://maps.google.com/?cid=13324319846186043353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dolomiti-calceranica-al-lago-2.it.html

### 10. Hotel Garnì Bellavista
- **id:** `c9a0e8ca-9329-4101-a5c3-b1726ec269a5`
- **source:** onboarding
- **slug:** `hotel-garni-bellavista-calceranica-al-lago`
- **città:** Calceranica al Lago
- **indirizzo:** Viale Venezia, 12, 38050 Calceranica al Lago TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-bellavista-calceranica-al-lago
- **sito:** http://www.garni-bellavista.net/
- **Google Maps:** https://maps.google.com/?cid=1684595764904346168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-bellavista-calceranica-al-lago.it.html

### 11. Hotel la Piroga
- **id:** `e9520e5d-677c-4218-a3a4-b55c3fe8047f`
- **source:** onboarding
- **slug:** `hotel-la-piroga-calceranica-al-lago`
- **città:** Calceranica al Lago
- **indirizzo:** Via Penisola Verde, 1, 38050 Calceranica al Lago TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-piroga-calceranica-al-lago
- **sito:** http://www.hotellapiroga.it/
- **Google Maps:** https://maps.google.com/?cid=9395438491897246114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-piroga-calceranica-al-lago.it.html

### 12. Hotel Tomei
- **id:** `8046a3ed-b9a1-407f-8e3a-82ec477dc130`
- **source:** onboarding
- **slug:** `hotel-tomei-calceranica-al-lago`
- **città:** Calceranica al Lago
- **indirizzo:** Via Dante Alighieri a VATTARO, 1, Via Dante Alighieri, 1, 38049 Vattaro TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tomei-calceranica-al-lago
- **sito:** http://www.hoteltomei.it/
- **Google Maps:** https://maps.google.com/?cid=847408052623767793&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tomei-calceranica-al-lago.it.html

### 13. Agriturismo Al Palazzaccio
- **id:** `1ab62119-407e-4697-8f9f-80e92064b2e6`
- **source:** onboarding
- **slug:** `agriturismo-al-palazzaccio-calci`
- **città:** Calci
- **indirizzo:** Via del Seminario, 11, 56011 Calci PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-palazzaccio-calci
- **sito:** http://www.alpalazzaccio.com/
- **Google Maps:** https://maps.google.com/?cid=2428740232049706474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-palazzaccio-calci.it.html

### 14. Agriturismo Rosselmini - Tuscany
- **id:** `a1b23360-0e2a-4c83-92fd-614ed645632a`
- **source:** onboarding
- **slug:** `agriturismo-rosselmini-tuscany-calci`
- **città:** Calci
- **indirizzo:** Via Rosselmini, 10, 56011 Calci PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-rosselmini-tuscany-calci
- **sito:** https://www.rosselmini.com/
- **Google Maps:** https://maps.google.com/?cid=10024751319654478199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-rosselmini-tuscany-calci.it.html

### 15. Azienda Agricola Podere del Pari srl
- **id:** `c32f1880-21ef-402c-80f0-06cb6c829fda`
- **source:** onboarding
- **slug:** `azienda-agricola-podere-del-pari-srl-calci`
- **città:** Calci
- **indirizzo:** Via di Pari, 6, 56011 Calci PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-podere-del-pari-srl-calci
- **sito:** https://poderedelpari.it/contatti/
- **Google Maps:** https://maps.google.com/?cid=5653618113527313778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-podere-del-pari-srl-calci.it.html

### 16. B&B Antica Toscana- Casa Vacanze - Appartamenti
- **id:** `ddabbce7-8d87-4a6c-9af8-2a7147710748`
- **source:** onboarding
- **slug:** `b-b-antica-toscana-casa-vacanze-appartamenti-calci`
- **città:** Calci
- **indirizzo:** Via Eugenio III, 5, 56011 Calci PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antica-toscana-casa-vacanze-appartamenti-calci
- **sito:** http://www.antica-toscana.it/
- **Google Maps:** https://maps.google.com/?cid=6561292072787753051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antica-toscana-casa-vacanze-appartamenti-calci.it.html

### 17. B&B Casa Martini
- **id:** `51cd0cb0-09aa-4dd5-a9e2-a0086e6bc28c`
- **source:** onboarding
- **slug:** `b-b-casa-martini-calci`
- **città:** Calci
- **indirizzo:** Via Don Minzoni, 55, 56011 Calci PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-martini-calci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17779245452495190967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-martini-calci.it.html

### 18. B&B Gli Olivi
- **id:** `4fb41b67-3d27-49ef-89ea-3920aea09509`
- **source:** onboarding
- **slug:** `b-b-gli-olivi-calci`
- **città:** Calci
- **indirizzo:** Via F. Ruschi, 174, 56011 Calci PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gli-olivi-calci
- **sito:** http://www.gliolivi.it/
- **Google Maps:** https://maps.google.com/?cid=15050619404281724282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gli-olivi-calci.it.html

### 19. Bed and Breakfast Zia
- **id:** `4eba5a83-17ad-4c40-a130-8ae57cd90aa8`
- **source:** onboarding
- **slug:** `bed-and-breakfast-zia-calci`
- **città:** Calci
- **indirizzo:** SP 30 del Lungomonte Pisano, 41Z, 56011 Calci PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-zia-calci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8211460336346016015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-zia-calci.it.html

### 20. La Fabbrica Calci
- **id:** `3c34653e-95f2-408f-b24f-74bacc4a0cfa`
- **source:** onboarding
- **slug:** `la-fabbrica-calci-calci`
- **città:** Calci
- **indirizzo:** Via Don Minzoni, 30, 56011 Calci PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fabbrica-calci-calci
- **sito:** https://www.lafabbricacalci.it/
- **Google Maps:** https://maps.google.com/?cid=5543460766138855767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fabbrica-calci-calci.it.html

### 21. Ninfeo dell' Arancera
- **id:** `081b68b7-b100-43da-a041-6d7a569d4f0a`
- **source:** onboarding
- **slug:** `ninfeo-dell-arancera-calci`
- **città:** Calci
- **indirizzo:** loc villa Scorzi, 4, 56011 Calci PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ninfeo-dell-arancera-calci
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=910062381384988587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ninfeo-dell-arancera-calci.it.html

### 22. Ristorante Bar Le Gemelle
- **id:** `c8b07930-4f64-4ec0-a680-4cfe1c6a1d37`
- **source:** onboarding
- **slug:** `ristorante-bar-le-gemelle-calci`
- **città:** Calci
- **indirizzo:** Via Roma, 30, 56011 Calci PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-bar-le-gemelle-calci
- **sito:** https://m.facebook.com/legemelleCALCI/
- **Google Maps:** https://maps.google.com/?cid=6705668174677089826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-bar-le-gemelle-calci.it.html

### 23. Villa Scorzi - Relais de Charme
- **id:** `73959122-f232-43bc-be6f-3a21df74bc79`
- **source:** onboarding
- **slug:** `villa-scorzi-relais-de-charme-calci`
- **città:** Calci
- **indirizzo:** Via del Lungomonte Pisano, 2, 56011 Calci PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-scorzi-relais-de-charme-calci
- **sito:** https://www.villascorzi.com/
- **Google Maps:** https://maps.google.com/?cid=9217122911479446504&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-scorzi-relais-de-charme-calci.it.html

### 24. B&B Villino Francesca
- **id:** `af0c2c76-3fe4-45fd-8cb1-be8cc119df49`
- **source:** onboarding
- **slug:** `b-b-villino-francesca-calciano`
- **città:** Calciano
- **indirizzo:** Contrada Serra delle Vigne, 75019 snc MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villino-francesca-calciano
- **sito:** http://villinofrancesca.wixsite.com/tricarico
- **Google Maps:** https://maps.google.com/?cid=14041632328846114191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villino-francesca-calciano.it.html

### 25. Calamidoro Hotel
- **id:** `3aa74e87-9527-4d12-9d5c-e948abbf5256`
- **source:** onboarding
- **slug:** `calamidoro-hotel-calcinaia`
- **città:** Calcinaia
- **indirizzo:** V. del Tiglio, 143, 56030 Calcinaia PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/calamidoro-hotel-calcinaia
- **sito:** https://roomit.cyou/calamidoro-retreat-uno93e
- **Google Maps:** https://maps.google.com/?cid=8753368746366345846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/calamidoro-hotel-calcinaia.it.html

### 26. Hotel Boccaccio
- **id:** `c1ca48d7-447d-4d6a-a1ac-903b124b7572`
- **source:** onboarding
- **slug:** `hotel-boccaccio-calcinaia`
- **città:** Calcinaia
- **indirizzo:** V. del Tiglio, 145, 56012 Calcinaia PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-boccaccio-calcinaia
- **sito:** https://www.hotelboccacciopontedera.com/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=1789029945195742834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-boccaccio-calcinaia.it.html

### 27. Hotel Motel Gold
- **id:** `fe7487cb-0bee-4dda-87c0-9ccdd934cdfb`
- **source:** onboarding
- **slug:** `hotel-motel-gold-calcinate`
- **città:** Calcinate
- **indirizzo:** Strada Statale 573 Ogliese, 24050 Calcinate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-gold-calcinate
- **sito:** http://www.motelgold.it/
- **Google Maps:** https://maps.google.com/?cid=2820353533757427281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-gold-calcinate.it.html

### 28. Motel Prince
- **id:** `2aad9fb6-8ebe-4897-a6c8-5de34f9971ba`
- **source:** onboarding
- **slug:** `motel-prince-calcinate`
- **città:** Calcinate
- **indirizzo:** Via Ninola, 16, 24050 Calcinate BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-prince-calcinate
- **sito:** https://www.motelprince.com/
- **Google Maps:** https://maps.google.com/?cid=5959165246341266926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-prince-calcinate.it.html

### 29. B&B Il Fienile
- **id:** `d92404a9-b3c8-482e-9289-a93874de3872`
- **source:** onboarding
- **slug:** `b-b-il-fienile-calcinato`
- **città:** Calcinato
- **indirizzo:** Via Fenil Salò, 4, 25011 Calcinato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-fienile-calcinato
- **sito:** https://bnbilfienile.it/
- **Google Maps:** https://maps.google.com/?cid=2824588442737967163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-fienile-calcinato.it.html

### 30. Hotel Della Torre 1850
- **id:** `1d850589-f02b-4ab8-a0d9-227a6faaa44f`
- **source:** onboarding
- **slug:** `hotel-della-torre-1850-calcinato`
- **città:** Calcinato
- **indirizzo:** Strada Statale 11 Padana Superiore, 33, 25011 Calcinato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-della-torre-1850-calcinato
- **sito:** http://www.hoteldellatorre1850.it/
- **Google Maps:** https://maps.google.com/?cid=9211962325938442052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-della-torre-1850-calcinato.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
